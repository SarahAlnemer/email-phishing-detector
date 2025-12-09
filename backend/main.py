from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import pandas as pd
import re
from urllib.parse import urlparse
import numpy as np
import tldextract

# Load model & metadata
model = joblib.load("phishing_model.joblib")
feature_columns = joblib.load("feature_columns.joblib")  # list of column names

# Feature extraction

# URL features

URL_REGEX = r'(https?://[^\s]+)'

def extract_urls(text):
    if isinstance(text, float) and np.isnan(text):
        return []
    if text is None:
        return []
    return re.findall(URL_REGEX, str(text))

def get_domain(url):
    try:
        parsed = urlparse(url)
        host = parsed.netloc.lower()
        if host.startswith("www."):
            host = host[4:]
        return host
    except:
        return ""

SUSPICIOUS_TLDS = {".ru", ".xyz", ".top", ".tk", ".icu", ".click"}
HEX_PATTERN = re.compile(r'[0-9a-fA-F]{6,}') 

def url_features_from_text(text):
    urls = extract_urls(text)
    num_urls = len(urls)

    if num_urls == 0:
        return {
            "num_urls": 0,
            "max_url_length": 0,
            "has_ip_in_url": 0,
            "has_suspicious_tld": 0,
            "many_subdomains": 0,
            "has_at_symbol": 0,
            "has_dash_in_domain": 0,
            "has_hex_string": 0
        }

    max_len = 0
    has_ip = 0
    has_suspicious_tld = 0
    many_sub = 0
    has_at_symbol = 0
    has_dash = 0
    has_hex = 0

    for u in urls:
        u_str = str(u)
        max_len = max(max_len, len(u_str))

        if "@" in u_str:
            has_at_symbol = 1

        if HEX_PATTERN.search(u_str):
            has_hex = 1

        dom = get_domain(u_str)

        if re.match(r'^\d{1,3}(\.\d{1,3}){3}$', dom.split(":")[0]):
            has_ip = 1
            
        ext = tldextract.extract(u_str)
        tld = "." + ext.suffix if ext.suffix else ""
        subdomain = ext.subdomain

        if tld in SUSPICIOUS_TLDS:
            has_suspicious_tld = 1
            
        if subdomain and subdomain.count(".") >= 2:
            many_sub = 1

        if "-" in ext.domain:
            has_dash = 1

    return {
        "num_urls": num_urls,
        "max_url_length": max_len,
        "has_ip_in_url": has_ip,
        "has_suspicious_tld": has_suspicious_tld,
        "many_subdomains": many_sub,
        "has_at_symbol": has_at_symbol,
        "has_dash_in_domain": has_dash,
        "has_hex_string": has_hex
    }

# Header / sender features

FREE_EMAIL_PROVIDERS = {
    "gmail.com", "yahoo.com", "hotmail.com", "outlook.com",
    "aol.com", "live.com", "msn.com", "protonmail.com",
}

def extract_sender_domain(sender):
    sender = str(sender)

    match = re.search(r'<([^>]*)>', sender)
    if match:
        sender = match.group(1)

    sender = sender.strip()

    if "@" in sender:
        return sender.split("@")[1].lower().strip()
    return ""

def header_features_from_sender(sender):
    domain = extract_sender_domain(sender)

    return {
        "sender_is_free_provider": 1 if domain in FREE_EMAIL_PROVIDERS else 0,
        "sender_domain_length": len(domain),
        "sender_has_numbers": 1 if re.search(r"\d", domain) else 0,
        "sender_has_dash": 1 if "-" in domain else 0,
    }

# Text-based features

URGENT_WORDS = [
    "urgent", "immediately", "action required", "verify", "update",
    "password", "bank", "account", "suspended", "limited", "alert",
    "important", "warning",
]

def text_features_from_text(text):
    original = str(text)
    text_low = original.lower()

    urgent_count = sum(word in text_low for word in URGENT_WORDS)
    exclamation_count = text_low.count("!")
    upper_count = sum(c.isupper() for c in original)
    letter_count = sum(c.isalpha() for c in original)
    uppercase_ratio = (upper_count / letter_count) if letter_count > 0 else 0
    text_length = len(original)

    return {
        "urgent_word_count": urgent_count,
        "exclamation_count": exclamation_count,
        "uppercase_ratio": uppercase_ratio,
        "text_length": text_length,
    }

# FastAPI app

app = FastAPI()

# Allow Vite dev server to call this API

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class EmailRequest(BaseModel):
    sender: str
    text: str

class Threat(BaseModel):
    icon: str        # "Link", "Mail", "Clock", "Globe"
    text: str        # description
    severity: str    # "low", "medium", "high"


class EmailResponse(BaseModel):
    is_phishing: bool
    risk_score: int
    confidence: int
    threats: list[Threat]

@app.post("/predict", response_model=EmailResponse)
def predict_email(req: EmailRequest):
    # Build feature dicts
    url_feats = url_features_from_text(req.text)
    header_feats = header_features_from_sender(req.sender)
    text_feats = text_features_from_text(req.text)

    all_feats = {**url_feats, **header_feats, **text_feats}
    
    # Build human-readable threats list
    threats: list[Threat] = []

    # URL-related threats
    if url_feats["num_urls"] > 0:
        # basic URL presence
        text = f"{url_feats['num_urls']} URL(s) found"
        severity = "medium"
        # make it stronger if suspicious patterns appear
        if url_feats["has_suspicious_tld"] or url_feats["has_hex_string"]:
            text = f"{url_feats['num_urls']} suspicious URL(s) found"
            severity = "high"

        threats.append(Threat(
            icon="Link",
            text=text,
            severity=severity,
        ))

    # IP-based URL
    if url_feats["has_ip_in_url"]:
        threats.append(Threat(
            icon="Globe",
            text="Includes IP-based URL",
            severity="high",
        ))

    # Sender free provider (when you pass real sender)
    if header_feats["sender_is_free_provider"]:
        threats.append(Threat(
            icon="Mail",
            text="Sender uses free email provider",
            severity="medium",
        ))

    # Urgent wording in the email text
    if text_feats["urgent_word_count"] > 0:
        threats.append(Threat(
            icon="Clock",
            text="Urgent wording detected",
            severity="high",
        ))

    # Construct DataFrame with correct column order
    df = pd.DataFrame([all_feats])
    # Add any missing columns with 0
    for col in feature_columns:
        if col not in df.columns:
            df[col] = 0
    df = df[feature_columns]

    # Predict
    pred = model.predict(df)[0]
    proba = model.predict_proba(df)[0][1]  # probability of phishing class (1)

    risk_score = int(round(proba * 100))
    confidence = int(round(max(proba, 1 - proba) * 100))

    return EmailResponse(
        is_phishing=bool(pred),
        risk_score=risk_score,
        confidence=confidence,
        threats=threats,
    )
