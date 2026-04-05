import Link from "next/link";
import { Mic } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--background)]">
      <div className="relative flex flex-col items-center justify-center">
        {/* CSS-based animated dot ball */}
        <div className="dot-ball-container">
          <div className="dot-ball"></div>
        </div>

        <button className="mt-8 flex items-center justify-center gap-2 bg-[var(--primary)] text-white px-8 py-4 rounded-full text-lg font-medium shadow-md hover:bg-opacity-90 transition-all">
          <Mic className="w-5 h-5" />
          Report a problem
        </button>
        
        <div className="mt-6 w-full max-w-sm">
          <input 
            type="text" 
            placeholder="Type your issue..." 
            className="w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          />
        </div>

        <div className="mt-12">
          <Link href="/dashboard" className="text-gray-500 hover:text-[var(--primary)] text-sm">
            Go to Dashboard &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
