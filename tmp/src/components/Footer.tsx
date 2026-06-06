'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Sparkle, Twitter, Github, Linkedin, Cpu, Globe, ShieldCheck, Zap, Mail, ArrowRight, FileText, Layout, Users, Lightbulb, Search, BookOpen, Layers, MessageSquare, Briefcase, Heart, CheckCircle2, Trophy, ExternalLink } from 'lucide-react';
import { useRef } from 'react';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);

  return (
    <motion.footer 
      ref={footerRef}
      style={{ opacity, scale }}
      className="relative bg-background pt-60 pb-12 overflow-hidden border-t border-border"
    >
      {/* Colossal Background Typography - Adaptive Contrast */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 select-none pointer-events-none w-full flex justify-center overflow-hidden">
        <motion.h2 
          style={{ y }}
          className="text-[25vw] font-black text-foreground/[0.03] dark:text-foreground/[0.05] tracking-tighter uppercase leading-none translate-y-1/4 transition-colors duration-1000 mix-blend-overlay"
        >
          Ideator
        </motion.h2>
      </div>

      {/* Technical Blueprint Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.15] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(var(--primary)_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="ui-container relative z-10 space-y-32">
        
        {/* Top Section: Branding + Quad-Column Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Brand & Mission (4 Columns) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 space-y-10"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(94,106,210,0.15)] group cursor-pointer">
                  <Lightbulb className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-3xl font-black tracking-tight text-foreground">Ideator<span className="text-primary">AI</span></span>
              </div>
              <p className="text-foreground/40 text-lg font-medium leading-relaxed max-w-sm">
                Architecting the next generation of 1-to-N startups with neural-linked market intelligence and high-fidelity synthesis.
              </p>
            </div>

            <div className="flex items-center gap-5">
              <SocialIcon Icon={Twitter} href="#" />
              <SocialIcon Icon={Linkedin} href="#" />
              <SocialIcon Icon={Github} href="#" />
              <SocialIcon Icon={Sparkle} href="#" />
            </div>

            <div className="inline-flex items-center gap-3 px-5 py-4 bg-foreground/[0.03] border border-border rounded-2xl text-xs font-bold text-foreground/40 uppercase tracking-widest group hover:border-primary/30 transition-all cursor-default shadow-sm">
               <Trophy className="w-4 h-4 text-primary group-hover:rotate-12 transition-transform" />
               <span>Trusted by <span className="text-primary">10,000+</span> founders worldwide</span>
            </div>
          </motion.div>

          {/* Links Grid (8 Columns) */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-12">
            <LinkList title="Product" delay={0.1}>
              <IconLink Icon={Cpu} label="Idea Generator" href="#" />
              <IconLink Icon={CheckCircle2} label="Idea Validator" href="#" />
              <IconLink Icon={Search} label="Market Research" href="#" />
              <IconLink Icon={Users} label="Competitor Analysis" href="#" />
              <IconLink Icon={Layers} label="MVP Planner" href="#" />
            </LinkList>

            <LinkList title="Resources" delay={0.2}>
              <IconLink Icon={FileText} label="Venture Blog" href="#" />
              <IconLink Icon={BookOpen} label="Case Studies" href="#" />
              <IconLink Icon={Layout} label="Templates" href="#" />
              <IconLink Icon={Cpu} label="API Protocol" href="#" />
              <IconLink Icon={Zap} label="Neural Docs" href="#" />
            </LinkList>

            <LinkList title="Company" delay={0.3}>
              <IconLink Icon={Lightbulb} label="The Vision" href="#" />
              <IconLink Icon={Users} label="Founders" href="#" />
              <IconLink Icon={MessageSquare} label="Terminal" href="#" />
              <IconLink Icon={Users} label="Affiliates" href="#" />
              <IconLink Icon={Briefcase} label="Partners" href="#" />
            </LinkList>

            <LinkList title="Legal" delay={0.4}>
              <IconLink Icon={ShieldCheck} label="Privacy Layer" href="#" />
              <IconLink Icon={FileText} label="Service Terms" href="#" />
              <IconLink Icon={ShieldCheck} label="Refund Logic" href="#" />
              <IconLink Icon={ShieldCheck} label="Data Security" href="#" />
            </LinkList>
          </div>
        </div>

        {/* Middle Section: Dual CTA Command Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-px bg-gradient-to-r from-border via-primary/20 to-border rounded-[2.5rem] overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 p-8 md:p-12 bg-card/80 backdrop-blur-3xl">
            
            {/* Newsletter Side */}
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-[0_0_20px_rgba(94,106,210,0.15)]">
                  <Mail className="w-7 h-7" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-ping" />
              </div>
              
              <div className="flex-1 flex flex-col md:flex-row gap-4 w-full">
                <input 
                  type="email" 
                  placeholder="Join the Neural Newsletter" 
                  className="flex-1 h-12 bg-foreground/[0.03] border border-border rounded-2xl px-6 text-sm font-medium focus:outline-none focus:border-primary/50 transition-all placeholder:text-foreground/20"
                />
                <button className="group relative h-12 px-8 bg-gradient-to-r from-primary to-[#8b5cf6] text-white rounded-2xl text-sm font-black uppercase tracking-widest flex items-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_40px_rgba(94,106,210,0.3)] overflow-hidden whitespace-nowrap flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
                  <span className="relative z-10">Get Weekly Ideas</span>
                  <Zap className="relative z-10 w-4 h-4 fill-white" />
                </button>
              </div>
            </div>

            {/* Divider OR */}
            <div className="hidden lg:flex items-center gap-12 justify-center">
              <div className="h-12 w-px bg-border" />
              <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-[10px] font-black text-foreground/20 tracking-tighter">OR</div>
              <div className="h-12 w-px bg-border" />
              
              <div className="flex items-center gap-8 flex-1 justify-end">
                <p className="text-sm text-foreground/40 font-bold text-right max-w-[200px] leading-relaxed">
                  Initialize <span className="text-primary">Instant Synthesis</span> no account required.
                </p>
                <button className="h-12 px-8 rounded-2xl border border-primary/30 text-foreground text-sm font-black uppercase tracking-widest flex items-center gap-3 hover:bg-primary/5 transition-all group">
                  Try Protocol
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Value Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard 
            Icon={Sparkle} 
            title="Neural Insights" 
            desc="Surgical GPT-4 analysis for venture-ready synthesis." 
            color="primary"
            delay={0.1}
          />
          <FeatureCard 
            Icon={ShieldCheck} 
            title="Sovereign Data" 
            desc="End-to-end encryption for your venture intelligence." 
            color="green"
            delay={0.2}
          />
          <FeatureCard 
            Icon={Zap} 
            title="Rapid Deployment" 
            desc="From vector ideation to launch-ready architecture." 
            color="orange"
            delay={0.3}
          />
          <FeatureCard 
            Icon={Globe} 
            title="Global Network" 
            desc="Join 10k+ founders architecting the future." 
            color="blue"
            delay={0.4}
          />
        </div>

        {/* Bottom Bar: Status + Version + Metadata */}
        <div className="pt-16 border-t border-border flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-xs font-black text-foreground/20 uppercase tracking-[0.4em] ui-text-mono">
            © 2026 IdeateAI // Silicon Protocol
          </div>
          
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.6)]" />
              <span className="text-[10px] font-black text-green-500/80 uppercase tracking-widest ui-text-mono">Systems Operational</span>
            </div>
            <div className="h-5 w-px bg-border" />
            <span className="text-[10px] font-black text-foreground/20 uppercase tracking-widest ui-text-mono">v1.0.42-Stable</span>
          </div>

          <div className="flex items-center gap-3 text-[10px] font-black text-foreground/40 uppercase tracking-widest ui-text-mono group cursor-default">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 group-hover:scale-125 transition-transform" /> for global founders 
          </div>
        </div>
      </div>
    </motion.footer>
  );
}

function LinkList({ title, children, delay }: { title: string; children: React.ReactNode; delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="space-y-8"
    >
      <h4 className="text-[10px] font-black text-foreground uppercase tracking-[0.4em] ui-text-mono">{title}</h4>
      <div className="flex flex-col gap-5">
        {children}
      </div>
    </motion.div>
  );
}

function IconLink({ Icon, label, href }: { Icon: any; label: string; href: string }) {
  return (
    <Link href={href} className="group flex items-center gap-3 text-sm font-medium text-foreground/40 hover:text-foreground transition-all duration-300">
      <div className="w-4 h-4 text-foreground/20 group-hover:text-primary group-hover:scale-110 transition-all">
        <Icon size={16} />
      </div>
      <span className="group-hover:translate-x-1 transition-transform">{label}</span>
      <ExternalLink size={10} className="opacity-0 group-hover:opacity-30 transition-opacity ml-auto" />
    </Link>
  );
}

function SocialIcon({ Icon, href }: { Icon: any; href: string }) {
  return (
    <Link href={href} className="w-11 h-11 rounded-2xl bg-foreground/[0.03] border border-border flex items-center justify-center text-foreground/40 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all group shadow-sm">
      <Icon size={20} className="group-hover:scale-110 group-hover:rotate-6 transition-transform" />
    </Link>
  );
}

function FeatureCard({ Icon, title, desc, color, delay }: { Icon: any; title: string; desc: string; color: string; delay: number }) {
  const colorMap: any = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    green: 'bg-green-500/10 text-green-500 border-green-500/20',
    orange: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex items-start gap-6 p-7 rounded-[2rem] bg-foreground/[0.02] border border-border hover:border-foreground/10 transition-all group relative overflow-hidden"
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${colorMap[color]} shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform flex-shrink-0`}>
        <Icon size={24} />
      </div>
      <div className="space-y-2">
        <h5 className="text-base font-bold text-foreground">{title}</h5>
        <p className="text-sm text-foreground/40 font-medium leading-relaxed">{desc}</p>
      </div>
      
      {/* Subtle Bottom Accent */}
      <div className={`absolute bottom-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity ${colorMap[color].split(' ')[1]}`} />
    </motion.div>
  );
}
