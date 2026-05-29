import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';

interface BlogCTAProps {
  variant: 'top' | 'middle' | 'bottom';
}

export const BlogCTA: React.FC<BlogCTAProps> = ({ variant }) => {
  if (variant === 'top') {
    return (
      <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">Generate your SaaS idea</div>
            <div className="text-xs text-zinc-500">Transform your vision into a blueprint in seconds.</div>
          </div>
        </div>
        <Link href="/auth/signup" className="w-full md:w-auto px-5 py-2 bg-zinc-100 hover:bg-white text-zinc-900 text-xs font-bold rounded-lg transition-colors text-center">
          Try Zero-Touch Engine
        </Link>
      </div>
    );
  }

  if (variant === 'middle') {
    return (
      <div className="my-12 p-8 rounded-3xl bg-gradient-to-br from-indigo-600/20 to-zinc-950 border border-indigo-500/30">
        <h4 className="text-xl font-bold text-white mb-2">Validate this idea instantly</h4>
        <p className="text-zinc-400 text-sm mb-6 max-w-md">
          Don't build in the dark. Use our AI validation engine to score your market opportunity.
        </p>
        <Link href="/auth/signup" className="inline-flex items-center gap-2 text-indigo-400 font-bold hover:text-indigo-300 transition-colors">
          Run Validation Scan <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="relative p-10 rounded-[2.5rem] bg-blue-600 overflow-hidden group shadow-2xl shadow-blue-500/20">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full -mr-32 -mt-32" />
      <div className="relative z-10 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h3 className="text-3xl font-bold text-white mb-2">Start building your SaaS</h3>
          <p className="text-blue-100 text-lg opacity-80">Join 5,000+ founders shipping with Zero-Touch.</p>
        </div>
        <Link href="/auth/signup" className="flex items-center gap-2 px-8 py-4 bg-white hover:bg-zinc-100 text-blue-600 font-bold rounded-2xl transition-all shadow-xl group-hover:scale-105">
          Get Started Free
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};
