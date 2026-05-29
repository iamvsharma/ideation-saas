'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';

export const NewsletterSignup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulated API call (Integrate with Resend or ConvertKit here)
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <div className="relative mt-20 p-10 rounded-[3rem] bg-zinc-900/30 border border-zinc-800 overflow-hidden group">
      {/* Background Glow */}
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full group-hover:bg-blue-500/20 transition-all duration-700" />
      
      <div className="relative z-10 max-w-lg mx-auto text-center">
        <div className="w-16 h-16 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mx-auto mb-8 shadow-xl">
          <Mail className="w-8 h-8 text-blue-400" />
        </div>

        <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
          Join the founding circle.
        </h3>
        <p className="text-zinc-400 mb-10 text-lg leading-relaxed">
          Deep dives into SaaS engineering, market intelligence, and product strategy. 
          No spam, just signal.
        </p>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-2 py-4"
            >
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <CheckCircle className="w-5 h-5" />
                You're on the list!
              </div>
              <p className="text-zinc-500 text-sm">Check your inbox for a welcome surprise.</p>
            </motion.div>
          ) : (
            <motion.form 
              onSubmit={handleSubmit}
              className="relative group/form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-6 py-5 text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-blue-500/50 transition-all pr-40"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="absolute right-2 top-2 bottom-2 px-6 bg-zinc-100 hover:bg-white text-zinc-900 font-bold rounded-xl flex items-center gap-2 transition-all disabled:bg-zinc-800 disabled:text-zinc-500"
              >
                {status === 'loading' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Subscribe
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="mt-8 text-[10px] text-zinc-600 uppercase tracking-widest font-bold">
          Join 2,400+ founders & engineers
        </div>
      </div>
    </div>
  );
};
