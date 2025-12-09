import { Shield, Lock, Wifi, Database, AlertTriangle, CheckCircle, X, Check, Eye } from 'lucide-react';
import { useState } from 'react';
import { LandingScreen } from './components/LandingScreen';
import { PhishingDetectedScreen } from './components/PhishingDetectedScreen';
import { SafeEmailScreen } from './components/SafeEmailScreen';
import { LoadingScreen } from './components/LoadingScreen';

type Screen = 'landing' | 'loading' | 'phishing-detected' | 'safe';

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [email, setEmail] = useState('');
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleCheckEmail = async (emailValue: string) => {
    setEmail(emailValue);
    setScreen('loading');

    try {
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: 'unknown@example.com', // later you can collect this from UI
          text: emailValue,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();

      console.log('API result:', result);

      const mappedResult = {
        isPhishing: result.is_phishing,      // boolean
        riskScore: result.risk_score,        // 0–100
        confidence: result.confidence,       // 0–100
        threats: result.threats ?? [],       // threats from backend
      };

      setAnalysisResult(mappedResult);
      setScreen(mappedResult.isPhishing ? 'phishing-detected' : 'safe');
    } catch (error) {
      console.error('Error analyzing email:', error);
      alert('Something went wrong while contacting the analysis server. Check the console for details.');
      setScreen('landing');
    }

  };

  const handleCheckAnother = () => {
    setEmail('');
    setAnalysisResult(null);
    setScreen('landing');
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex items-center justify-center">
      {/* Purple glow background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#3b2b6b]/20 via-transparent to-[#3b2b6b]/20 pointer-events-none" />
      <div className="fixed top-0 right-0 w-96 h-96 bg-[#3b2b6b]/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-[#3b2b6b]/30 blur-[120px] rounded-full pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full">
        {screen === 'landing' && (
          <LandingScreen onCheckEmail={handleCheckEmail} />
        )}

        {screen === 'loading' && (
          <LoadingScreen email={email} />
        )}

        {screen === 'phishing-detected' && (
          <PhishingDetectedScreen 
            email={email} 
            analysisResult={analysisResult}
            onCheckAnother={handleCheckAnother} 
          />
        )}

        {screen === 'safe' && (
          <SafeEmailScreen 
            email={email} 
            analysisResult={analysisResult}
            onCheckAnother={handleCheckAnother} 
          />
        )}
      </div>
    </div>
  );
}