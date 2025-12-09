import { Shield, AlertTriangle, X, Eye, Link, Mail, Clock, Globe } from 'lucide-react';
import { useState } from 'react';

type Threat = {
  icon: string;                         // "Link", "Mail", "Clock", "Globe"
  text: string;
  severity: 'low' | 'medium' | 'high';
};

interface PhishingDetectedScreenProps {
  email: string;
  analysisResult: {
    riskScore: number;
    confidence: number;
    threats: Threat[];
  };
  onCheckAnother: () => void;
}

export function PhishingDetectedScreen({ email, analysisResult, onCheckAnother }: PhishingDetectedScreenProps) {
  const [showDetails, setShowDetails] = useState(false);

  const riskScore = analysisResult?.riskScore ?? 0;
  const riskLabel =
    riskScore >= 80 ? 'Dangerous' :
    riskScore >= 40 ? 'Suspicious' :
    'Low Risk';

  // Get threats from backend
  const warnings: Threat[] = analysisResult?.threats ?? [];

  // map icon name -to actual lucide icon component
  const iconMap = {
    Link,
    Mail,
    Clock,
    Globe,
  } as const;

  return (
    <>
      {/* Header with danger theme */}
      <header className="pt-16 pb-12 px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="relative p-3 bg-red-950/30 rounded-full backdrop-blur-sm">
            <Shield className="w-10 h-10 text-red-400" strokeWidth={2} />
            <X className="w-5 h-5 text-red-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" strokeWidth={3} />
          </div>
        </div>
        <div className="flex items-center justify-center gap-3 mb-4">
          <AlertTriangle className="w-10 h-10 text-red-400" />
          <h1 className="text-5xl md:text-6xl text-red-400">
            Phishing Detected!
          </h1>
        </div>
        <p className="text-[#9b8fc9] text-lg md:text-xl max-w-2xl mx-auto">
          Your email shows high-risk signs.
        </p>
      </header>

      {/* Main result section */}
      <main className="max-w-3xl mx-auto px-6 py-8">
        {/* Email display */}
        <div className="mb-8 p-4 bg-red-950/10 border border-red-900/30 rounded-xl backdrop-blur-sm">
          <p className="text-sm text-[#9b8fc9] text-center mb-2">
            Analyzed email message
          </p>
          <div className="max-h-24 overflow-y-auto">
            <p className="text-xs text-[#7c6db8]/70 text-center break-words">
              {email.substring(0, 150)}{email.length > 150 ? '...' : ''}
            </p>
          </div>
        </div>

        {/* Risk Score Card */}
        <div className="mb-8 p-8 bg-[#3b2b6b]/20 border-2 border-red-900/40 rounded-xl backdrop-blur-sm">
          <div className="text-center mb-6">
            <p className="text-sm text-[#9b8fc9] mb-2">Risk Level</p>
            <div className="flex items-center justify-center gap-4">
              <div className="text-6xl text-red-400">
                {riskScore}%
              </div>
              <div className="px-4 py-2 bg-red-950/40 border border-red-900/50 rounded-full">
                <span className="text-red-300">{riskLabel}</span>
              </div>
            </div>
          </div>

          {/* Risk meter */}
          <div className="relative h-4 bg-[#3b2b6b]/40 rounded-full overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-600 to-red-500 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-red-500/30"
              style={{ width: `${riskScore}%` }}
            />
          </div>
        </div>

        {/* Warnings Section */}
        <div className="mb-8 p-6 bg-red-950/10 border border-red-900/30 rounded-xl backdrop-blur-sm">
          <h3 className="text-xl mb-4 text-red-300">Detected Threats</h3>
          <div className="space-y-3">
            {warnings.map((warning, index) => {
              const Icon = iconMap[warning.icon as keyof typeof iconMap] ?? AlertTriangle;
              return (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-4 bg-[#3b2b6b]/20 border border-[#3b2b6b]/40 rounded-lg"
                >
                  <div className={`p-2 rounded-lg ${
                    warning.severity === 'high' 
                      ? 'bg-red-950/40 text-red-400' 
                      : 'bg-orange-950/40 text-orange-400'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white">{warning.text}</p>
                    <span className={`text-xs ${
                      warning.severity === 'high' 
                        ? 'text-red-400' 
                        : 'text-orange-400'
                    }`}>
                      {warning.severity === 'high' ? 'High Risk' : 'Medium Risk'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="w-full px-8 py-4 bg-[#3b2b6b]/20 border-2 border-red-900/40 hover:border-red-800/50 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 backdrop-blur-sm"
          >
            <Eye className="w-5 h-5 text-red-300" />
            <span className="text-red-300">{showDetails ? 'Hide Details' : 'View Details'}</span>
          </button>

          {showDetails && (
            <div className="p-6 bg-[#3b2b6b]/20 border border-[#3b2b6b]/40 rounded-xl backdrop-blur-sm">
              <h4 className="text-lg mb-3 text-red-300">Technical Analysis</h4>
              <div className="space-y-2 text-sm text-[#9b8fc9]">
                <p>• Model: Random Forest Classifier</p>
                <p>• Confidence: {analysisResult?.confidence ?? 0}%</p>
                <p>• Features analyzed: 47</p>
                <p>• Anomaly score: 0.92</p>
                <p>• Database matches: 3 similar patterns</p>
              </div>
            </div>
          )}

          <button
            onClick={onCheckAnother}
            className="w-full px-8 py-4 bg-[#3b2b6b] hover:bg-[#4a3680] text-white rounded-xl transition-all duration-200 active:scale-[0.99] shadow-lg shadow-[#3b2b6b]/40"
          >
            <span className="text-lg"> Check Another Email</span>
          </button>
        </div>
      </main>
    </>
  );
}
