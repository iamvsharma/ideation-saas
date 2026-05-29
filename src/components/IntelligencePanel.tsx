"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Sparkle, ArrowRight, Lightbulb, Layers, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

export default function IntelligencePanel() {
  const [isHovered, setIsHovered] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Hardware-accelerated Framer Motion values bypass React re-renders entirely
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Physics-based spring config for premium, hyper-smooth 120 FPS interpolation
  const springConfig = { stiffness: 350, damping: 30, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Dynamically constructed mask template directly fed to composite graphics thread
  const maskTemplate = useMotionTemplate`radial-gradient(320px circle at ${springX}px ${springY}px, black 0%, transparent 100%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div 
      ref={panelRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="hidden md:flex flex-col justify-between p-10 bg-card/40 border-r border-border/40 relative overflow-hidden group/panel transition-colors select-none"
    >
      {/* Interactive Framer Motion cursor spotlight revealing the dot matrix grid */}
      <motion.div 
        className="absolute inset-0 opacity-[0.25] dark:opacity-[0.15] pointer-events-none transition-opacity duration-500" 
        style={{ 
          backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)", 
          backgroundSize: "24px 24px",
          maskImage: isHovered ? maskTemplate : "none",
          WebkitMaskImage: isHovered ? maskTemplate : "none",
          opacity: isHovered ? undefined : 0, // invisible when unhovered
        }} 
      />
      
      {/* Physics-driven soft flashlight glow orb mapping perfectly to cursor physics */}
      {isHovered && (
        <motion.div 
          className="absolute w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2"
          style={{
            left: springX,
            top: springY,
          }}
        />
      )}

      {/* Static Ambient Radial Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Logo */}
      <Link href="/" className="flex items-center gap-3 z-10 group w-fit">
        <div className="w-8 h-8 bg-primary rounded-[5px] flex items-center justify-center shadow-sm">
           <Sparkle className="w-4 h-4 text-primary-foreground" fill="currentColor" />
        </div>
        <span className="text-lg font-bold tracking-wider uppercase text-foreground">Ideator</span>
      </Link>

      {/* Center Mockup Widget Overlay */}
      <div className="z-10 my-auto py-8">
        <div className="rounded-xl border border-white/[0.08] bg-background/60 backdrop-blur-xl p-6 shadow-2xl relative">
          {/* Highlight top border streak */}
          <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          
          <div className="flex items-center gap-4 mb-4 border-b border-border/40 pb-4">
            <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-[5px] text-xs font-medium text-primary">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>AI Ideation Engine</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Layers className="w-3.5 h-3.5" />
              <span>Multi-Agent Sync</span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground/90 leading-relaxed mb-5 font-normal">
            Unlock enterprise-grade venture engineering. Instantly map market dynamics, validate unit economics, and synthesize comprehensive startup blueprints powered by continuous feedback loops.
          </p>

          {/* Action feature pills */}
          <div className="flex flex-wrap gap-2">
            <span className="bg-primary/10 hover:bg-primary/15 border border-primary/40 hover:border-primary text-[10px] font-semibold px-2.5 py-1 rounded-[5px] text-primary flex items-center gap-1 cursor-default transition-all duration-300 hover:shadow-[0_0_15px_rgba(94,106,210,0.4)]">
              <TrendingUp className="w-3 h-3" /> Market Sizing
            </span>
            <span className="bg-primary/10 hover:bg-primary/15 border border-primary/40 hover:border-primary text-[10px] font-semibold px-2.5 py-1 rounded-[5px] text-primary cursor-default transition-all duration-300 hover:shadow-[0_0_15px_rgba(94,106,210,0.4)]">
              Competitor Matrix
            </span>
            <span className="bg-primary/10 hover:bg-primary/15 border border-primary/40 hover:border-primary text-[10px] font-semibold px-2.5 py-1 rounded-[5px] text-primary cursor-default transition-all duration-300 hover:shadow-[0_0_15px_rgba(94,106,210,0.4)]">
              Pitch Deck Gen
            </span>
            <span className="bg-primary/10 hover:bg-primary/15 border border-primary/40 hover:border-primary text-[10px] font-semibold px-2.5 py-1 rounded-[5px] text-primary cursor-default transition-all duration-300 hover:shadow-[0_0_15px_rgba(94,106,210,0.4)]">
              TAM Simulator
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Headline Summary & Optimized CTA */}
      <div className="z-10 max-w-sm space-y-4 pt-4 border-t border-border/40">
        {/* Status protocol tag */}
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[5px] bg-foreground/[0.03] border border-border/60 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(94,106,210,0.6)]" />
          <span>Phase 01 Readiness</span>
        </div>

        <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground leading-[1.15]">
          One Click Away from <br />
          <span className="bg-gradient-to-r from-primary via-indigo-400 to-primary bg-clip-text text-transparent">Verified Ventures.</span>
        </h3>

        <p className="text-xs text-muted-foreground font-medium leading-relaxed">
          Join elite startup architects validating unit economics and automated deployment matrices in real-time.
        </p>

        <div className="pt-1">
          <Button variant="link" asChild className="p-0 h-auto text-primary font-semibold hover:gap-2 transition-all text-xs tracking-wide">
            <Link href="/#features">
              <span>Explore interactive capabilities</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
