"use client";

import React, { useState, useEffect } from "react";
import { AnalysisResult } from "../types";
import { AmbientBackground } from "../components/AmbientBackground";
import { Header } from "../components/Header";
import { IdleView } from "../components/IdleView";
import { LoadingView } from "../components/LoadingView";
import { SuccessView } from "../components/SuccessView";
import { Footer } from "../components/Footer";

const detailedIdeas: Record<string, string> = {
  "API Automation": "A developer platform that automates API design, mock server creation, and schema validation generation directly from database schemas. It connects to PostgreSQL and exposes clean REST/GraphQL endpoints in seconds.",
  "SaaS Analytics": "A lightweight privacy-first analytics micro-SaaS that tracks landing page conversion rates, waitlist performance, and source attribution. It generates a embeddable script under 2KB without cookies.",
  "AI Audio Engine": "An AI voice synthesizer platform that takes raw markdown documents or blog URLs and converts them into natural-sounding multi-speaker audio podcasts, complete with chapter segments and automated summaries.",
  "Fintech Compliance": "A compliance workflow builder for fintech platforms that auto-generates SOC2, GDPR, and PCI-DSS reports. It pulls continuous logs from AWS/Vercel and runs automated configuration checks.",
  "Real-time Log Dashboard": "A zero-config log parser and dashboard that visualizes high-throughput application log pipelines. It uses a custom query language optimized for fast searching and latency analysis."
};

export default function Page() {
  const [step, setStep] = useState<"idle" | "loading" | "success">("idle");
  const [input, setInput] = useState("");
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [placeholderText, setPlaceholderText] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark";
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(prefersDark ? "dark" : "light");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
  };

  const isDark = theme === "dark";
  const styles = {
    bg: isDark ? "bg-[#050505]" : "bg-[#fafafa]",
    text: isDark ? "text-[#fafafa]" : "text-[#171717]",
    textMuted: isDark ? "text-[#888]" : "text-[#666]",
    textMutedLighter: isDark ? "text-[#444]" : "text-[#a1a1a1]",
    cardBg: isDark ? "bg-[#0a0a0a]" : "bg-[#ffffff]",
    cardBorder: isDark ? "border-[#1f1f1f]" : "border-[#ebebeb]",
    cardFocusBorder: isDark ? "focus-within:border-[#333]" : "focus-within:border-[#ccc]",
    gradientFrom: isDark ? "from-[#121212] via-[#050505]" : "from-[#eaeaea] via-[#fafafa]",
    logoBg: isDark ? "bg-white text-black" : "bg-black text-white",
    logoColor: isDark ? "text-[#888] hover:text-[#fff]" : "text-[#666] hover:text-[#171717]",
    btnSecondary: isDark ? "bg-[#0a0a0a] hover:bg-[#121212] border-[#1f1f1f] text-[#888] hover:text-white" : "bg-white hover:bg-[#f5f5f5] border-[#ebebeb] text-[#4d4d4d] hover:text-[#171717]",
    preBg: isDark ? "bg-[#050505] border-[#121212]" : "bg-[#f9f9f9] border-[#eaeaea]",
    cardHeadingBorder: isDark ? "border-[#121212]" : "border-[#f5f5f5]",
    dividerColor: isDark ? "border-[#1f1f1f]" : "border-[#ebebeb]",
    dividerSubtleColor: isDark ? "border-[#121212]" : "border-[#f5f5f5]",
    loadingProgressBg: isDark ? "bg-[#1f1f1f]" : "bg-[#eaeaea]",
  };

  const placeholderIdeas = [
    "A developer platform that automates API design and schema generation...",
    "A micro-SaaS that tracks landing page metrics and waitlist signups...",
    "An AI tool that turns raw markdown documents into audio podcasts...",
    "A collaboration workspace for enterprise database architects...",
    "A zero-config dashboard for visualizing real-time log pipelines...",
    "A platform that auto-generates regulatory compliance reports for fintechs...",
    "A lightweight CRM built specifically for developer tools companies..."
  ];

  useEffect(() => {
    if (step !== "idle") return;

    let ideaIndex = Math.floor(Math.random() * placeholderIdeas.length);
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const tick = () => {
      const fullText = placeholderIdeas[ideaIndex];

      if (!isDeleting) {
        setPlaceholderText(fullText.substring(0, charIndex + 1));
        charIndex++;

        if (charIndex === fullText.length) {
          isDeleting = true;
          timeoutId = setTimeout(tick, 2500); // Wait 2.5s once fully typed
        } else {
          timeoutId = setTimeout(tick, 50 + Math.random() * 40); // Natural typing speed
        }
      } else {
        setPlaceholderText(fullText.substring(0, charIndex - 1));
        charIndex--;

        if (charIndex === 0) {
          isDeleting = false;
          let newIndex = Math.floor(Math.random() * placeholderIdeas.length);
          while (newIndex === ideaIndex && placeholderIdeas.length > 1) {
            newIndex = Math.floor(Math.random() * placeholderIdeas.length);
          }
          ideaIndex = newIndex;
          timeoutId = setTimeout(tick, 500); // Wait 0.5s before typing next
        } else {
          timeoutId = setTimeout(tick, 25); // Faster deletion speed
        }
      }
    };

    timeoutId = setTimeout(tick, 500);
    return () => clearTimeout(timeoutId);
  }, [step]);

  const loadingPhrases = [
    "Deconstructing core value proposition...",
    "Estimating addressable market size (TAM/SAM/SOM)...",
    "Mapping optimal target audience personas...",
    "Structuring 30-day phased launch roadmap...",
    "Synthesizing enterprise blueprint copy..."
  ];

  useEffect(() => {
    if (step !== "loading") return;

    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev >= loadingPhrases.length - 1) {
          clearInterval(interval);
          // Show results
          const mockResult = generateMockResult(input);
          setResult(mockResult);
          setStep("success");
          return prev;
        }
        return prev + 1;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [step, input]);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (!input.trim()) return;
    setLoadingStep(0);
    setStep("loading");
  };

  const handleReset = () => {
    setInput("");
    setResult(null);
    setStep("idle");
  };

  const generateMockResult = (idea: string): AnalysisResult => {
    const prefixes = ["AURA", "VORTEX", "PRISM", "KINETIC", "NEXUS", "APEX", "ECLIPSE"];
    const suffixes = ["LABS", "SYSTEMS", "FLOW", "CORE", "NET", "GRID"];
    const codename = `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`;

    return {
      codename,
      tagline: `Automated architecture for "${idea.slice(0, 45)}${idea.length > 45 ? "..." : ""}"`,
      summary: `A high-margin B2B SaaS platform designed to streamline operations and eliminate manual bottlenecks. By optimizing the integration layer, this solution addresses systemic inefficiencies in the target workflow.`,
      marketSize: {
        tam: "$14.2B global market opportunity, expanding at a CAGR of 12.4%",
        sam: "$2.8B addressable through mid-market and cloud-first enterprise accounts",
        som: "$45M target captures within first 18-24 months of high-velocity GTM"
      },
      audience: {
        persona: "Product Ops Lead & Enterprise Architects",
        painPoint: "Loss of productivity due to fragmented tools, fragile API bridges, and high cognitive load.",
        solution: "A unified workspace delivering zero-latency syncing, visual debugging, and pre-packaged connectors."
      },
      features: [
        "Real-time event synchronization engine",
        "Declarative configuration designer",
        "Granular security controls & audit logs",
        "One-click connector templates"
      ],
      roadmap: [
        { step: "Phase 1: Seed & Validate", detail: "Launch a clean landing page with an interactive interactive waitlist to secure 200 early-adopter signups." },
        { step: "Phase 2: Private Alpha", detail: "Deploy core syncing logic to sandbox environments for selected trial partners." },
        { step: "Phase 3: Beta Launch", detail: "Open public beta access with self-serve billing infrastructure integrated." }
      ],
      pitch: `Hi,\n\nWe are building ${codename} to solve a massive pain point for Product Ops teams: the hours wasted dealing with fragmented tools and fragile APIs.\n\nOur platform connects workflows with zero-latency syncing and declarative configuration. If you're interested in joining our private alpha, let me know when you're free for a quick demo.\n\nBest,\nFounding Team`
    };
  };

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh", width: "100vw", maxWidth: "100%" }}
      className={`${styles.bg} ${styles.text} font-sans antialiased relative selection:bg-white selection:text-black`}
    >
      {/* <AmbientBackground styles={styles} /> */}

      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        step={step}
        handleReset={handleReset}
        styles={styles}
        isDark={isDark}
      />

      {/* Main Content Area */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          width: "100%",
          maxWidth: "100%",
          justifyContent: step === "success" ? "flex-start" : "center",
          alignItems: "center"
        }}
        className="z-10 px-6 pb-16 py-12"
      >
        {step === "idle" && (
          <IdleView
            input={input}
            setInput={setInput}
            placeholderText={placeholderText}
            handleKeyPress={handleKeyPress}
            handleSubmit={handleSubmit}
            styles={styles}
            isDark={isDark}
            detailedIdeas={detailedIdeas}
          />
        )}

        {step === "loading" && (
          <LoadingView
            loadingStep={loadingStep}
            loadingPhrases={loadingPhrases}
            styles={styles}
            isDark={isDark}
          />
        )}

        {step === "success" && result && (
          <SuccessView
            result={result}
            styles={styles}
            isDark={isDark}
          />
        )}
      </main>

      <Footer styles={styles} />
    </div>
  );
}
