"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, ArrowRight, Sparkles, Cpu, Layers, Sparkle, ArrowLeft } from "lucide-react";
import { trackTelemetryEvent } from "@/lib/telemetry";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function EmailVerifiedPage() {
  useEffect(() => {
    // Record verified identity funnel metrics
    trackTelemetryEvent("signup_completed" as any, { action: "email_verified_success" } as any);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative selection:bg-green-500/20 overflow-hidden font-sans">
      {/* Top Absolute Navigation Utility Header matching App standards */}
      <header className="absolute top-6 right-6 md:top-8 md:right-8 z-50 animate-in fade-in duration-500 flex items-center gap-2 bg-background/70 dark:bg-card/40 backdrop-blur-2xl border border-border/50 p-1.5 rounded-xl shadow-lg shadow-black/5 dark:shadow-black/20 ring-1 ring-white/[0.05] select-none">
        <ThemeSwitcher />
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="text-muted-foreground hover:text-foreground h-8 px-3 rounded-lg text-xs font-medium border border-border/20 transition-all duration-200 hover:bg-foreground/5 active:scale-95 shadow-none"
        >
          <Link href="/">
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5 text-muted-foreground/70 group-hover:text-foreground transition-colors" />
            <span>Site</span>
          </Link>
        </Button>
      </header>

      {/* Background multi-colored dot overlay masking */}
      <div className="absolute inset-0 z-[-1] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      {/* Top Border Illumination Beam matching our active Hero layout */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.12)_0,transparent_80%)] blur-[150px] opacity-100" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[3px] bg-green-500 blur-[2px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="w-full max-w-md mx-auto relative z-10"
      >
        <Card className="border-border/60 bg-card/40 backdrop-blur-xl relative overflow-hidden shadow-2xl shadow-green-500/5">
          {/* Top Emerald Pulse Horizon Ribbon */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-green-500 via-emerald-400 to-teal-500" />

          <CardHeader className="space-y-5 pb-6 text-center pt-8">
            {/* Inline premium active badge tracking protocol */}
            <div className="mx-auto relative inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/20 bg-green-500/5 text-green-500 text-[9px] font-bold overflow-hidden shadow-[0_0_20px_rgba(34,197,94,0.15)] uppercase tracking-[0.25em]">
              <Sparkle className="w-3 h-3 animate-spin" style={{ animationDuration: "8s" }} />
              <span className="relative z-10">Sovereign Protocol Bound</span>
            </div>

            {/* Ambient status vector icon wrapper */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
              className="mx-auto w-16 h-16 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500 mb-2 relative"
            >
              <div className="absolute inset-0 rounded-2xl bg-green-500/5 animate-ping opacity-25" />
              <ShieldCheck className="w-8 h-8" />
            </motion.div>

            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold tracking-tight text-foreground leading-[1.05]">
                Handshake <span className="ui-serif italic font-normal text-green-500">Verified</span>
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground/90 max-w-xs mx-auto">
                Your isolated namespace has been securely attached. Continuous venture synthesis loops are fully operational.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Architectural parameters tracking panel */}
            <div className="rounded-xl bg-foreground/[0.02] border border-border/50 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs pb-2 border-b border-border/40">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-green-500" />
                  <span>Namespace Status</span>
                </span>
                <span className="font-mono font-medium text-green-500 bg-green-500/10 px-2 py-0.5 rounded text-[10px]">
                  SECURE
                </span>
              </div>

              <div className="flex items-center justify-between text-xs pb-2 border-b border-border/40">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-primary" />
                  <span>Transport Protocol</span>
                </span>
                <span className="font-mono text-foreground/80 text-[11px]">
                  TLS 1.3 Encryption Pipeline
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Compute Horizon</span>
                </span>
                <span className="font-mono text-foreground/80 text-[11px]">
                  Tier-1 Hardware Pools
                </span>
              </div>
            </div>

            <p className="text-[11px] text-center text-muted-foreground/80 italic">
              &quot;Sovereign actor state bound. Turn ideas into verified high-fidelity startups instantly.&quot;
            </p>
          </CardContent>

          <CardFooter className="pt-2 pb-8 flex flex-col gap-3">
            <Link href="/" className="w-full block">
              <Button className="w-full h-11 bg-green-600 hover:bg-green-700 text-white font-medium shadow-lg shadow-green-600/20 transition-all duration-300">
                <span>Access Ideation Workspace</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>

            <Link href="/design-system" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors mt-1">
              Review UI Kit & Telemetry System Attributes
            </Link>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
