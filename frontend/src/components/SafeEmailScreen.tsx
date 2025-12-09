import { Shield, Check, CheckCircle } from 'lucide-react';

interface SafeEmailScreenProps {
  email: string;
  analysisResult: any;
  onCheckAnother: () => void;
}

export function SafeEmailScreen({ email, analysisResult, onCheckAnother }: SafeEmailScreenProps) {
  return (
    <>
      {/* Header with success theme */}
      <header className="pt-16 pb-12 px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="relative p-3 bg-green-950/30 rounded-full backdrop-blur-sm">
            <Shield className="w-10 h-10 text-green-400" strokeWidth={2} />
            <Check className="w-5 h-5 text-green-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" strokeWidth={3} />
          </div>
        </div>
        <div className="flex items-center justify-center gap-3 mb-4">
          <CheckCircle className="w-10 h-10 text-green-400" />
          <h1 className="text-5xl md:text-6xl text-green-400">
            Email Appears Safe
          </h1>
        </div>
        <p className="text-[#9b8fc9] text-lg md:text-xl max-w-2xl mx-auto">
          No significant phishing indicators found.
        </p>
      </header>

      {/* Main result section */}
      <main className="max-w-3xl mx-auto px-6 py-8">
        {/* Email display */}
        <div className="mb-8 p-4 bg-green-950/10 border border-green-900/30 rounded-xl backdrop-blur-sm">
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
        <div className="mb-8 p-8 bg-[#3b2b6b]/20 border-2 border-green-900/40 rounded-xl backdrop-blur-sm">
          <div className="text-center mb-6">
            <p className="text-sm text-[#9b8fc9] mb-2">Risk Level</p>
            <div className="flex items-center justify-center gap-4">
              <div className="text-6xl text-green-400">8%</div>
              <div className="px-4 py-2 bg-green-950/40 border border-green-900/50 rounded-full">
                <span className="text-green-300">Low Risk</span>
              </div>
            </div>
          </div>

          {/* Risk meter */}
          <div className="relative h-4 bg-[#3b2b6b]/40 rounded-full overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-600 to-green-500 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-green-500/30"
              style={{ width: '8%' }}
            />
          </div>
        </div>

        {/* Safe indicators */}
        <div className="mb-8 p-6 bg-[#3b2b6b]/20 border border-[#3b2b6b]/40 rounded-xl backdrop-blur-sm">
          <h3 className="text-lg mb-4 text-green-300">Positive Indicators</h3>
          <div className="grid gap-3">
            <div className="flex items-center gap-3 text-white">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Sender domain verified</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>No suspicious URLs detected</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Natural language patterns</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>No urgency manipulation detected</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onCheckAnother}
          className="w-full px-8 py-4 bg-[#3b2b6b] hover:bg-[#4a3680] text-white rounded-xl transition-all duration-200 active:scale-[0.99] shadow-lg shadow-[#3b2b6b]/40"
        >
          <span className="text-lg">🔄 Check Another Email</span>
        </button>
      </main>
    </>
  );
}
