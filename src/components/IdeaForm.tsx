'use client';

import { useState, useEffect } from 'react';
import { Loader2, Sparkle, Search, Command as CommandIcon, Zap, DollarSign, Globe, Briefcase, Cpu, Info } from 'lucide-react';
import TextareaAutosize from 'react-textarea-autosize';
import { motion, AnimatePresence } from 'framer-motion';
import { trackTelemetryEvent } from '@/lib/telemetry';

interface IdeaFormProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
}

const EXAMPLE_CHIPS = [
  { label: "SaaS for creators", icon: Briefcase, value: "A high-fidelity SaaS platform tailored for digital creators." },
  { label: "AI business ideas", icon: Zap, value: "An AI-driven venture focused on identifying market gaps." },
  { label: "Solve market gaps", icon: Globe, value: "A platform for solving logistic friction in urban areas." }
];

const PLACEHOLDERS = [
  "Initialize a platform for sustainable urban farming...",
  "Synthesize a logic-first recruitment protocol...",
  "Architect a zero-knowledge financial layer...",
  "Build a high-fidelity marketplace for digital assets...",
  "Design a neural-linked logistics network..."
];

export default function IdeaForm({ onGenerate, isLoading }: IdeaFormProps) {
  const [prompt, setPrompt] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [strength, setStrength] = useState(0);
  
  // Typing Animation State
  const [placeholder, setPlaceholder] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const type = () => {
      const current = PLACEHOLDERS[placeholderIndex];
      
      if (isDeleting) {
        setPlaceholder(current.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      } else {
        setPlaceholder(current.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }

      // Logic for switching between typing and deleting
      if (!isDeleting && charIndex === current.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        // Pick a random index that is different from the current one
        setPlaceholderIndex(prev => {
          let next = Math.floor(Math.random() * PLACEHOLDERS.length);
          while (next === prev) {
            next = Math.floor(Math.random() * PLACEHOLDERS.length);
          }
          return next;
        });
      }
    };

    const timer = setTimeout(type, isDeleting ? 30 : 70);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, placeholderIndex]);

  useEffect(() => {
    const words = prompt.trim().split(/\s+/).length;
    const score = Math.min((words / 10) * 100, 100);
    setStrength(prompt.trim().length > 0 ? score : 0);
  }, [prompt]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!prompt.trim() || isLoading) return;

    // Track funnel action metric mapping directly into global graphs
    trackTelemetryEvent("idea_generated", {
      prompt: prompt.trim(),
      model: "Llama-3.1-405B",
      latency_ms: 120,
    });

    onGenerate(prompt);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div 
        className={`relative group bg-card/40 backdrop-blur-xl border ${
          isFocused ? 'border-primary shadow-[0_0_50px_rgba(94,106,210,0.15)]' : 'border-border'
        } rounded-xl transition-all duration-500`}
      >
        <form onSubmit={handleSubmit} className="flex flex-col">
          {/* Top Info Bar */}
          <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-bold uppercase tracking-widest text-foreground/20">
             <div className="flex items-center gap-2 px-2 py-0.5 rounded bg-foreground/[0.03] border border-border/50">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                <span className='text-foreground/50 ui-text-mono text-[9px] tracking-[0.1em]'>Protocol: Llama-3.1-405B</span>
             </div>
             <div className="flex items-center gap-3">
                 <div className="flex items-center gap-2 px-2 py-0.5 rounded bg-foreground/[0.03] border border-border/50">
                    <span className='text-foreground/50 ui-text-mono text-[9px] tracking-[0.1em]'>Strength</span>
                    <div className="w-16 h-1 bg-foreground/10 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: `${strength}%` }}
                         className={`h-full ${strength > 70 ? 'bg-green-500' : strength > 30 ? 'bg-primary' : 'bg-orange-500'} transition-colors duration-500`}
                       />
                    </div>
                 </div>
                <Info className="w-3 h-3 cursor-help hover:text-foreground/40 transition-colors" />
             </div>
          </div>

          <div className="flex items-center px-5 py-4 gap-4">
            <div className="relative">
              <Search className={`w-4 h-4 ${isFocused ? 'text-primary' : 'text-foreground/20'} transition-all duration-300`} />
            </div>
            
            <TextareaAutosize
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={placeholder}
              minRows={1}
              className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-[14px] text-foreground placeholder:text-foreground/20 resize-none font-medium selection:bg-primary/20"
              disabled={isLoading}
              onKeyDown={handleKeyDown}
            />

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-foreground/[0.03] rounded border border-border text-[10px] text-foreground/30 font-bold uppercase tracking-widest">
                 <CommandIcon className="w-2.5 h-2.5" />
                 <span>Enter</span>
              </div>
              
              <button
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="relative overflow-hidden bg-primary text-primary-foreground px-5 py-2 rounded-md text-[13px] font-semibold transition-all hover:opacity-90 active:scale-95 shadow-lg shadow-primary/20 disabled:opacity-30 group/btn"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin mx-6" />
                ) : (
                  <div className="flex items-center gap-2">
                    <Sparkle className="w-3.5 h-3.5" fill="currentColor" />
                    <span>Synthesize</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite] pointer-events-none" />
              </button>
            </div>
          </div>
        </form>

        {/* Suggestion Tray */}
        <div className="border-t border-border/50 overflow-hidden bg-foreground/[0.01]">
          <div className="px-5 py-3 flex flex-wrap gap-2">
            {EXAMPLE_CHIPS.map((chip) => {
              const Icon = chip.icon;
              return (
                <button
                  key={chip.label}
                  onClick={() => setPrompt(chip.value)}
                  className="px-3 py-1 bg-background border border-border rounded-md text-[11px] font-medium text-foreground/40 hover:border-primary/50 hover:text-primary transition-all flex items-center gap-1.5 group/pill"
                >
                  <Icon className="w-3 h-3 opacity-40 group-hover/pill:opacity-100 transition-opacity" />
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
