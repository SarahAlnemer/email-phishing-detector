import { Shield, Lock, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface LandingScreenProps {
  onCheckEmail: (email: string) => void;
}

export function LandingScreen({ onCheckEmail }: LandingScreenProps) {
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onCheckEmail(email);
    }
  };

  return (
    <>
      {/* Header */}
      <header className="pt-16 pb-12 px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Shield className="w-12 h-12 text-[#7c6db8]" strokeWidth={2} />
        </div>
        <h1 className="text-5xl md:text-6xl mb-4 text-white">
          Have I Been Phished?
        </h1>
        <p className="text-[#9b8fc9] text-lg md:text-xl max-w-2xl mx-auto">
          Check if your inbox is under attack using AI
        </p>
      </header>

      {/* Main interaction section */}
      <main className="max-w-3xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Input field */}
          <div className="relative">
            <textarea
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Paste your full email message here...&#10;&#10;Include everything: sender info, subject, body, links, and any suspicious content."
              required
              rows={12}
              className={`w-full px-6 py-4 bg-[#3b2b6b]/20 border-2 rounded-xl text-white placeholder-[#7c6db8]/50 transition-all duration-200 outline-none resize-none backdrop-blur-sm ${
                isFocused 
                  ? 'border-[#7c6db8] shadow-lg shadow-[#3b2b6b]/30' 
                  : 'border-[#3b2b6b]/40 hover:border-[#3b2b6b]/60'
              }`}
            />
            <Lock className="absolute right-5 top-5 w-5 h-5 text-[#7c6db8]/60" />
          </div>

          {/* CTA Button */}
          <button
            type="submit"
            className="w-full px-8 py-4 bg-[#3b2b6b] hover:bg-[#4a3680] text-white rounded-xl transition-all duration-200 active:scale-[0.99] shadow-lg shadow-[#3b2b6b]/40"
          >
            <span className="text-lg">Check Email Safety</span>
          </button>
        </form>

        {/* Accuracy badge */}
        <div className="mt-6 flex items-center justify-center gap-2 p-4 bg-[#3b2b6b]/20 border border-[#3b2b6b]/40 rounded-xl backdrop-blur-sm">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <p className="text-[#9b8fc9]">
            <span className="text-white">98.7% accuracy</span> in detecting phishing attempts
          </p>
        </div>
      </main>
    </>
  );
}