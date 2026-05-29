'use client';

import { useState, cloneElement, useEffect, useRef } from 'react';
import Navbar from '@/components/navigation/Navbar';
import { authClient } from '@/lib/auth/client';
import { AuthModal } from '@/components/AuthModal';
import { ThemeProvider } from '@/components/ThemeProvider';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import IdeaForm from '@/components/IdeaForm';
import IdeaCard from '@/components/IdeaCard';
import { Idea } from '@/types';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Sparkle, ShieldCheck, Zap, ArrowRight, MousePointer2, TrendingUp, DollarSign, Rocket, Check, X, FileText, BarChart3 } from 'lucide-react';
import IdeaSparkSection from '@/components/landing/IdeaSparkSection';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 1.2, ease: [0.19, 1, 0.22, 1] }
  }
};

export default function Home() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  useEffect(() => {
    async function initSession() {
      try {
        const res = await authClient.getSession();
        if (res?.data?.user) {
          setIsAuthenticated(true);
        }
      } catch (e) {
        console.error("Session verification boundary execution context", e);
      }
    }
    initSession();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const handleGenerate = async (prompt: string) => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    setIsLoading(true);
    setIdeas([]);
    try {
      const response = await fetch('/api/generate-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed');
      setIdeas(data.ideas);
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30 overflow-x-hidden cursor-default font-sans">
      {/* SVG Gradients Definition */}
      <svg className="absolute w-0 h-0" width="0" height="0">
        <defs>
          <linearGradient id="grad-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#5e6ad2" />
          </linearGradient>
          <linearGradient id="grad-green" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <linearGradient id="grad-orange" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="grad-primary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5e6ad2" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
      </svg>

      {/* Interactive Cursor Glow */}
      <motion.div 
        className="fixed inset-0 z-[-1] pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${springX}px ${springY}px, rgba(94,106,210,0.06), transparent 80%)`
        }}
      />

      {/* Static Cosmic Lighting */}
      <div className="fixed inset-0 z-[-2] pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(circle_at_center,rgba(94,106,210,0.05)_0,transparent_70%)] blur-[120px]" />
      </div>

      {/* <Navbar /> */}

      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="pt-40 pb-20 space-y-60"
      >
        {/* Hero Section */}
        <section className="ui-container flex flex-col items-center gap-16 text-center relative">
          <div className="absolute inset-0 z-[-1] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]">
             <div className="absolute inset-0 bg-[radial-gradient(#5e6ad2_1px,transparent_1px)] [background-size:20px_20px]" />
          </div>

         

          {/* <motion.div variants={itemVariants} className="space-y-10 max-w-5xl z-10">
             <div className="relative inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold overflow-hidden group shadow-[0_0_30px_rgba(94,106,210,0.15)] uppercase tracking-[0.3em]">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_3s_infinite] pointer-events-none" />
                <Sparkle className="w-4 h-4" style={{ stroke: 'url(#grad-primary)' }} />
                <span className="relative z-10">Neural Ideation Protocol Active</span>
             </div>
             
             <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.05] max-w-4xl mx-auto">
                Build your next <br /> 
                startup idea in <span className="ui-serif italic font-normal text-primary/80">seconds</span>
             </h1>
             
             <p className="text-foreground/50 text-lg font-medium max-w-2xl mx-auto leading-relaxed tracking-tight opacity-80">
                Synthesize raw intent into high-fidelity startups. <br className="hidden md:block" />
                Validate and architect your next venture in seconds.
             </p>
          </motion.div> */}

          {/* <motion.div variants={itemVariants} className="w-full">
            <IdeaForm onGenerate={handleGenerate} isLoading={isLoading} />
          </motion.div> */}

          {/* <motion.div variants={itemVariants} className="flex items-center gap-12 text-[10px] font-black text-foreground/20 uppercase tracking-[0.4em] pt-8">
             <span className="flex items-center gap-2 hover:text-primary transition-colors cursor-help group"><ShieldCheck className="w-4 h-4 transition-colors group-hover:stroke-[url(#grad-primary)]" /> Encrypted Protocol</span>
             <span className="flex items-center gap-2 hover:text-primary transition-colors cursor-help group"><Zap className="w-4 h-4 transition-colors group-hover:stroke-[url(#grad-primary)]" /> Instant Logic</span>
             <span className="flex items-center gap-2 hover:text-primary transition-colors cursor-help group"><MousePointer2 className="w-4 h-4 transition-colors group-hover:stroke-[url(#grad-primary)]" /> Vector Mapping</span>
          </motion.div> */}
        </section>

        {/* Instant Value Section - Elite Premium Redesign */}
        {/* <motion.section variants={itemVariants} className="ui-container space-y-32">
          <div className="flex flex-col items-center gap-6 text-center">
             <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.6em] ui-text-mono">Intelligence Protocol</h2>
            <div className="space-y-4">
              <h3 className="text-4xl md:text-5xl font-bold text-foreground tracking-tighter uppercase leading-[0.9]">Architectural <br/> Venture Outputs</h3>
              <p className="text-foreground/40 text-sm font-medium max-w-xl mx-auto leading-relaxed tracking-tight">
                Synthesize weeks of manual research into high-fidelity, <br className="hidden md:block" />
                venture-ready logic delivered in milliseconds.
              </p>
            </div>
          </div>
          
        </motion.section> */}

        {/* Results Grid */}
        {/* <AnimatePresence>
          {ideas.length > 0 && (
            <motion.section 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="ui-container border-t border-border pt-40 relative"
              id="results"
            >
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-primary/50 to-transparent" />
               <div className="text-center mb-24 space-y-6">
                 <h2 className="text-[12px] font-black text-primary uppercase tracking-[0.6em]">Synthesis Complete</h2>
                 <h3 className="text-5xl font-bold text-foreground tracking-tight">Market Gap Voids</h3>
               </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {ideas.map((idea, index) => (
                  <IdeaCard key={index} idea={idea} />
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence> */}

        {/* Technical Showcase */}
        {/* <motion.section variants={itemVariants} className="ui-container grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
           <div className="relative group">
              <div className="absolute -inset-20 bg-gradient-to-tr from-indigo-500/10 via-emerald-500/10 to-orange-500/10 blur-[120px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              <div className="ui-glass-prismatic p-12 shadow-2xl relative overflow-hidden group/card">
                
                <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent,rgba(94,106,210,0.03),transparent)] opacity-20 group-hover/card:animate-[rotate_15s_linear_infinite]" />
                
                <div className="absolute top-0 right-0 p-8">
                  <div className="px-4 py-1.5 bg-green-500/10 text-green-500 text-[11px] font-black rounded-full border border-green-500/20 uppercase tracking-widest shadow-lg shadow-green-500/10">80/100</div>
                </div>
                <div className="space-y-4 relative z-10">
                  <p className="text-[11px] font-black text-primary uppercase tracking-[0.4em] flex items-center gap-2">
                    <Zap className="w-4 h-4" style={{ stroke: 'url(#grad-primary)' }} />
                    Protocol Showcase
                  </p>
                  <h3 className="text-3xl font-bold text-foreground tracking-tight ui-serif">AI Resume Optimizer</h3>
                  <p className="text-sm text-foreground/50 font-medium leading-relaxed max-w-md">Deep architectural analysis of a high-fidelity recruitment vector targeting ATS friction points.</p>
                </div>

                <div className="grid grid-cols-2 gap-10 pt-10 relative z-10">
                  <MiniInfo label="Problem Space" val="ATS algorithmic friction" />
                  <MiniInfo label="Neural Solution" val="Dynamic context mapping" />
                  <MiniInfo label="Market Vector" val="$2.4B Expansion" />
                  <MiniInfo label="Tech Stack" val="Neural API // Next.js" />
                </div>
              </div>
           </div>

           <div className="space-y-16">
              <div className="space-y-6">
                <h2 className="text-[12px] font-black text-primary uppercase tracking-[0.6em] flex items-center gap-3">
                   <div className="w-12 h-px bg-gradient-to-r from-primary to-transparent" />
                   Protocol Contrast
                </h2>
                <h3 className="text-5xl font-bold text-foreground leading-[1.05] tracking-tight">Venture <br/> Logic Deficit.</h3>
              </div>
              <div className="space-y-6">
                <CheckItem type="x" text="Low-entropy ideation without market depth" />
                <CheckItem type="x" text="Structural void in architectural validation" />
                <CheckItem type="x" text="Ambiguous revenue vectors" />
                <CheckItem type="x" text="Zero execution latency planning" />
              </div>
              <div className="p-8 bg-green-500/5 border border-green-500/10 rounded-2xl flex items-center gap-6 text-green-500 font-medium transition-all hover:bg-green-500/10 shadow-xl shadow-green-500/5 group">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white shadow-xl shadow-green-500/30 group-hover:scale-110 transition-transform">
                  <Check className="w-7 h-7" />
                </div>
                <p className="text-sm font-black uppercase tracking-[0.2em] leading-relaxed">Full Architecture Protocol Delivered</p>
              </div>
           </div>
        </motion.section> */}

        {/* <FAQ /> */}

        {/* Master CTA */}
        {/* <motion.section variants={itemVariants} className="ui-container pb-60">
          <div className="relative bg-card/20 backdrop-blur-3xl border border-border rounded-[4rem] p-32 text-center space-y-16 overflow-hidden group shadow-2xl">
            
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-primary/5 to-orange-500/5 opacity-30 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(94,106,210,0.08)_0,transparent_70%)]" />
            
            <div className="flex justify-center">
               <div className="relative">
                  <div className="absolute inset-0 bg-primary/30 blur-3xl animate-pulse" />
                  <Rocket className="w-20 h-20 text-primary relative z-10 group-hover:-translate-y-4 transition-transform duration-1000 ease-out" style={{ stroke: 'url(#grad-primary)' }} />
               </div>
            </div>
            <div className="space-y-6 relative z-10">
              <h2 className="text-5xl md:text-6xl font-black text-foreground tracking-tighter uppercase leading-tight">Start Protocol <br/> Phase 01</h2>
              <p className="text-foreground/40 font-medium text-xl tracking-tight max-w-2xl mx-auto">Join the next generation of venture architects synthesizing the future at scale.</p>
            </div>
            <div className="flex flex-col items-center gap-8 relative z-10">
              <button className="bg-primary text-primary-foreground px-20 py-5 rounded-2xl text-xl font-black hover:opacity-90 transition-all shadow-[0_0_60px_rgba(94,106,210,0.4)] active:scale-95 uppercase tracking-[0.3em]">
                Initialize Port
              </button>
              <div className="flex items-center gap-12 text-[11px] font-black text-foreground/20 uppercase tracking-[0.4em]">
                <div className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Secure Protocol</div>
                <div className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Latency 0ms</div>
              </div>
            </div>
          </div>
        </motion.section> */}
      </motion.main>

      <IdeaSparkSection />

      {/* <Footer /> */}

      {/* Intercept Authentication Overlay */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}

function ValueCard({ icon, title, desc, badge, color, index, gradId, viz }: { icon: React.ReactNode, title: string, desc: string, badge: string, color: string, index: string, gradId: string, viz: React.ReactNode }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group relative bg-card/30 backdrop-blur-2xl border border-border rounded-3xl p-10 transition-all duration-700 hover:border-primary/50 hover:shadow-[0_0_60px_rgba(94,106,210,0.08)] h-full flex flex-col overflow-hidden"
    >
      {/* Interactive Lens Flare */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(150px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.03), transparent 80%)`
        }}
      />

      {/* Blueprint Brackets */}
      <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-border/20 group-hover:border-primary/40 transition-colors" />
      <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-border/20 group-hover:border-primary/40 transition-colors" />
      <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-border/20 group-hover:border-primary/40 transition-colors" />
      <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-border/20 group-hover:border-primary/40 transition-colors" />
      
      {/* Technical Marker */}
      <div className="absolute top-6 right-8 text-[9px] font-black text-foreground/5 group-hover:text-primary/20 transition-colors uppercase tracking-[0.3em] ui-text-mono">
        SPEC-ID: {index}A-0X
      </div>
      
      <div className="flex flex-col flex-1 relative z-10">
        <div className={`w-12 h-12 bg-foreground/[0.03] border border-border rounded-2xl flex items-center justify-center text-foreground mb-8 group-hover:scale-110 group-hover:border-primary/30 transition-all duration-700`}>
          {cloneElement(icon as React.ReactElement<any>, { 
            className: 'w-6 h-6 opacity-40 group-hover:opacity-100 transition-all duration-700',
            style: { stroke: `url(#${gradId})` }
          })}
        </div>

        <div className="space-y-3 flex-1">
          <h3 className="text-sm font-black text-foreground tracking-[0.2em] uppercase flex items-center gap-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-xs text-foreground/40 font-bold leading-relaxed tracking-tight group-hover:text-foreground/60 transition-colors">{desc}</p>
        </div>

        {/* Dynamic Visualization Layer */}
        <div className="mt-8 opacity-60 group-hover:opacity-100 transition-opacity duration-700">
          {viz}
        </div>
      </div>

      <div className="pt-8 mt-8 border-t border-border/50 relative z-10 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-foreground/[0.03] border border-border rounded-lg text-[9px] font-black text-foreground/10 uppercase tracking-[0.3em] group-hover:text-primary/60 group-hover:border-primary/20 transition-all">
          <Zap className="w-2.5 h-2.5" />
          {badge}
        </div>
        <div className="text-[8px] font-black text-foreground/5 uppercase tracking-widest ui-text-mono">Verified Node</div>
      </div>
    </div>
  );
}

function CheckItem({ type, text }: { type: 'x' | 'check', text: string }) {
  return (
    <div className="flex items-center gap-6 group cursor-default">
      <div className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all duration-500 ${type === 'x' ? 'border-red-500/20 text-red-500 bg-red-500/5 group-hover:bg-red-500/10' : 'border-green-500 text-white bg-green-500 shadow-lg shadow-green-500/20 group-hover:scale-110'}`}>
        {type === 'x' ? <X className="w-4 h-4" /> : <Check className="w-5 h-5" />}
      </div>
      <p className="text-xs font-black uppercase tracking-[0.2em] text-foreground/30 group-hover:text-foreground/70 transition-colors">{text}</p>
    </div>
  );
}

function MiniInfo({ label, val }: { label: string, val: string }) {
  return (
    <div className="space-y-2 group">
      <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] group-hover:translate-x-1 transition-transform">{label}</p>
      <p className="text-sm text-foreground/60 font-black leading-relaxed group-hover:text-foreground transition-colors">{val}</p>
    </div>
  );
}
