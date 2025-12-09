import { Shield, Scan, Activity } from 'lucide-react';

interface LoadingScreenProps {
  email: string;
}

export function LoadingScreen({ email }: LoadingScreenProps) {
  return (
    <>
      <header className="pt-16 pb-12 px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Shield className="w-12 h-12 text-[#7c6db8]" strokeWidth={2} />
        </div>
        <h1 className="text-5xl md:text-6xl mb-4 text-white">
          Analyzing Email...
        </h1>
        <p className="text-[#9b8fc9] text-lg md:text-xl max-w-2xl mx-auto">
          Running AI phishing detection on your email
        </p>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        {/* Email being analyzed */}
        <div className="mb-12 p-4 bg-[#3b2b6b]/20 border border-[#3b2b6b]/40 rounded-xl backdrop-blur-sm">
          <p className="text-sm text-[#9b8fc9] text-center mb-2">
            Analyzing email message...
          </p>
          <div className="max-h-32 overflow-y-auto">
            <p className="text-xs text-[#7c6db8]/70 text-center break-words line-clamp-6">
              {email.substring(0, 200)}{email.length > 200 ? '...' : ''}
            </p>
          </div>
        </div>

        {/* Loading animation */}
        <div className="mb-12">
          <div className="relative h-2 bg-[#3b2b6b]/30 rounded-full overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-[#7c6db8] via-[#9b8fc9] to-[#7c6db8] animate-pulse" />
          </div>
        </div>

        {/* Analysis steps */}
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-5 bg-[#3b2b6b]/20 border border-[#3b2b6b]/40 rounded-xl backdrop-blur-sm">
            <div className="p-2 bg-[#3b2b6b]/50 rounded-lg">
              <Scan className="w-6 h-6 text-[#9b8fc9]" />
            </div>
            <div className="flex-1">
              <p className="text-white">Scanning URLs and links</p>
              <div className="flex gap-1 mt-2">
                <div className="w-2 h-2 bg-[#7c6db8] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-[#7c6db8] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-[#7c6db8] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-[#3b2b6b]/20 border border-[#3b2b6b]/40 rounded-xl backdrop-blur-sm">
            <div className="p-2 bg-[#3b2b6b]/50 rounded-lg">
              <Activity className="w-6 h-6 text-[#9b8fc9]" />
            </div>
            <div className="flex-1">
              <p className="text-white">Analyzing sender domain</p>
              <div className="flex gap-1 mt-2">
                <div className="w-2 h-2 bg-[#7c6db8] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-[#7c6db8] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-[#7c6db8] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-[#3b2b6b]/20 border border-[#3b2b6b]/40 rounded-xl backdrop-blur-sm">
            <div className="p-2 bg-[#3b2b6b]/50 rounded-lg">
              <Shield className="w-6 h-6 text-[#9b8fc9]" />
            </div>
            <div className="flex-1">
              <p className="text-white">Detecting urgency signals</p>
              <div className="flex gap-1 mt-2">
                <div className="w-2 h-2 bg-[#7c6db8] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-[#7c6db8] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-[#7c6db8] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-[#7c6db8]/70">
            This may take a few moments...
          </p>
        </div>
      </main>
    </>
  );
}