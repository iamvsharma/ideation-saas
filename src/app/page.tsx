"use client";

import React, { useState, useEffect } from "react";

interface AnalysisResult {
  codename: string;
  tagline: string;
  summary: string;
  marketSize: {
    tam: string;
    sam: string;
    som: string;
  };
  audience: {
    persona: string;
    painPoint: string;
    solution: string;
  };
  features: string[];
  roadmap: { step: string; detail: string }[];
  pitch: string;
}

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
    // Generate some randomized codename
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
      {/* Background ambient mesh gradient */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-gradient-to-b ${styles.gradientFrom} to-transparent pointer-events-none z-0 opacity-80`} />
      
      {/* Tiny Header Watermark */}
      <header className="w-full flex justify-between items-center px-8 py-6 z-10 shrink-0">
        <div className="flex items-center space-x-2.5 cursor-pointer" onClick={handleReset}>
          <div className={`w-6 h-6 rounded ${styles.logoBg} flex items-center justify-center font-mono text-xs font-bold`}>
            S
          </div>
          <span className={`font-mono text-xs tracking-wider ${styles.logoColor} transition-colors`}>SYNTHESIS.</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className={`font-mono text-xs border ${styles.cardBorder} ${styles.cardBg} hover:opacity-85 px-3 py-1.5 rounded transition-all active:scale-95 cursor-pointer flex items-center space-x-1.5`}
            title="Toggle Theme"
          >
            {isDark ? (
              <>
                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                </svg>
                <span>LIGHT</span>
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
                <span>DARK</span>
              </>
            )}
          </button>

          {step === "success" && (
            <button
              onClick={handleReset}
              className={`font-mono text-xs border ${styles.cardBorder} ${styles.cardBg} hover:opacity-85 ${styles.text} px-3.5 py-1.5 rounded transition-all active:scale-95 cursor-pointer`}
            >
              NEW IDEA
            </button>
          )}
        </div>
      </header>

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
          <div 
            style={{ width: "100%", maxWidth: "640px" }}
            className="flex flex-col items-center justify-center py-12 animate-fade-in text-center"
          >
            <h1 className={`text-4xl sm:text-5xl font-semibold tracking-tight ${isDark ? "text-white" : "text-black"} mb-6 text-center select-none font-sans leading-none`} style={{ letterSpacing: "-1.8px" }}>
              Synthesize your SaaS idea.
            </h1>
            <p className={`text-[14px] ${styles.textMuted} font-mono mb-10`}>
              Enter your concept below to auto-generate an enterprise-grade product blueprint.
            </p>

            <div className={`w-full ${styles.cardBg} rounded-xl border ${styles.cardBorder} ${styles.cardFocusBorder} shadow-2xl transition-all p-4 flex flex-col text-left`}>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder={placeholderText}
                rows={3}
                className={`w-full bg-transparent resize-none border-0 p-1 text-[15px] ${styles.text} ${isDark ? "placeholder-[#444]" : "placeholder-[#ccc]"} focus:ring-0 focus:outline-none scrollbar-none font-sans leading-relaxed`}
              />
              <div className={`flex justify-between items-center mt-4 pt-3 border-t ${styles.dividerSubtleColor}`}>
                <span className={`text-[11px] font-mono ${styles.textMutedLighter} select-none`}>
                  Press ↵ to analyze
                </span>
                <button
                  onClick={handleSubmit}
                  disabled={!input.trim()}
                  className={`px-4 py-1.5 rounded font-mono text-xs transition-all active:scale-95 cursor-pointer flex items-center space-x-1.5 ${
                    input.trim()
                      ? isDark 
                        ? "bg-white text-black hover:bg-[#eaeaea]" 
                        : "bg-black text-white hover:opacity-90"
                      : isDark
                        ? "bg-[#121212] text-[#444] cursor-not-allowed border border-[#1f1f1f]"
                        : "bg-[#f5f5f5] text-[#ccc] cursor-not-allowed border border-[#ebebeb]"
                  }`}
                >
                  <span>SYNTHESIZE</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </div>
            </div>
            
            {/* Suggestion Pills */}
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {["API Automation", "SaaS Analytics", "AI Audio Engine", "Fintech Compliance", "Real-time Log Dashboard"].map((idea) => (
                <button
                  key={idea}
                  onClick={() => setInput(detailedIdeas[idea])}
                  className={`px-3 py-1.5 rounded-full border ${styles.cardBorder} ${styles.cardBg} hover:opacity-80 text-[11px] font-mono ${styles.textMuted} hover:${styles.text} transition-all cursor-pointer select-none`}
                >
                  {idea}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "loading" && (
          <div className="w-full max-w-md flex flex-col items-center justify-center py-16 animate-pulse text-center">
            {/* Minimal Progress Bar */}
            <div className={`w-48 h-[1px] ${styles.loadingProgressBg} mb-8 relative overflow-hidden`}>
              <div 
                className={`absolute top-0 bottom-0 left-0 ${isDark ? "bg-white" : "bg-black"} transition-all duration-500 ease-out`} 
                style={{ width: `${((loadingStep + 1) / loadingPhrases.length) * 100}%` }}
              />
            </div>
            <p className={`text-xs font-mono ${styles.textMuted} select-none h-4`}>
              {loadingPhrases[loadingStep]}
            </p>
          </div>
        )}

        {step === "success" && result && (
          <div style={{ width: "100%", maxWidth: "1024px" }} className="py-6 animate-fade-in flex flex-col space-y-8">
            {/* Header info */}
            <div className={`border-b ${styles.dividerColor} pb-8 flex flex-col md:flex-row md:items-end md:justify-between space-y-4 md:space-y-0`}>
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <span className={`font-mono text-xs ${isDark ? "bg-white text-black" : "bg-black text-white"} px-2 py-0.5 rounded font-semibold select-none`}>
                    {result.codename}
                  </span>
                  <span className={`font-mono text-xs ${styles.textMuted}`}>SYSTEM VERIFIED</span>
                </div>
                <h2 className={`text-2xl font-semibold tracking-tight ${isDark ? "text-white" : "text-black"} leading-tight`} style={{ letterSpacing: "-0.8px" }}>
                  {result.tagline}
                </h2>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
                  }}
                  className={`font-mono text-xs border ${styles.cardBorder} ${styles.cardBg} hover:opacity-85 ${styles.text} px-3.5 py-1.5 rounded transition-all active:scale-95 cursor-pointer`}
                >
                  EXPORT JSON
                </button>
              </div>
            </div>

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Left Column: Positioning & TAM */}
              <div className="md:col-span-2 space-y-6">
                
                {/* Product positioning card */}
                <div className={`${styles.cardBg} border ${styles.cardBorder} rounded-xl p-6 space-y-4`}>
                  <h3 className={`font-mono text-xs ${styles.textMuted} tracking-wider uppercase border-b ${styles.cardHeadingBorder} pb-3`}>
                    01. Positioning Matrix
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className={`text-[11px] font-mono ${isDark ? "text-[#555]" : "text-[#888]"} mb-1`}>TARGET AUDIENCE</div>
                      <div className={`text-[14px] ${isDark ? "text-[#eaeaea]" : "text-[#333]"} leading-relaxed font-sans`}>{result.audience.persona}</div>
                    </div>
                    <div>
                      <div className={`text-[11px] font-mono ${isDark ? "text-[#555]" : "text-[#888]"} mb-1`}>CRITICAL PAIN POINT</div>
                      <div className={`text-[14px] ${isDark ? "text-[#eaeaea]" : "text-[#333]"} leading-relaxed font-sans`}>{result.audience.painPoint}</div>
                    </div>
                    <div>
                      <div className={`text-[11px] font-mono ${isDark ? "text-[#555]" : "text-[#888]"} mb-1`}>PROPOSED VALUE PROP</div>
                      <div className={`text-[14px] ${isDark ? "text-[#eaeaea]" : "text-[#333]"} leading-relaxed font-sans`}>{result.audience.solution}</div>
                    </div>
                  </div>
                </div>

                {/* Market Size Card */}
                <div className={`${styles.cardBg} border ${styles.cardBorder} rounded-xl p-6 space-y-4`}>
                  <h3 className={`font-mono text-xs ${styles.textMuted} tracking-wider uppercase border-b ${styles.cardHeadingBorder} pb-3`}>
                    02. Market Size Metrics
                  </h3>
                  <div className={`space-y-3 font-mono text-xs ${isDark ? "text-[#eaeaea]" : "text-[#333]"}`}>
                    <div className="flex justify-between items-center py-1">
                      <span className={`${isDark ? "text-[#555]" : "text-[#888]"}`}>TOTAL ADDRESSABLE MARKET (TAM)</span>
                      <span className={`text-right ${isDark ? "text-white" : "text-black"} max-w-[60%]`}>{result.marketSize.tam.split(' ')[0]}</span>
                    </div>
                    <div className={`flex justify-between items-center py-1 border-t ${styles.dividerSubtleColor}`}>
                      <span className={`${isDark ? "text-[#555]" : "text-[#888]"}`}>SERVICEABLE ADDRESSABLE (SAM)</span>
                      <span className={`text-right ${isDark ? "text-white" : "text-black"} max-w-[60%]`}>{result.marketSize.sam.split(' ')[0]}</span>
                    </div>
                    <div className={`flex justify-between items-center py-1 border-t ${styles.dividerSubtleColor}`}>
                      <span className={`${isDark ? "text-[#555]" : "text-[#888]"}`}>SERVICEABLE OBTAINABLE (SOM)</span>
                      <span className={`text-right ${isDark ? "text-white" : "text-black"} max-w-[60%]`}>{result.marketSize.som.split(' ')[0]}</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Roadmap & GTM */}
              <div className="space-y-6">
                
                {/* 30-Day Launch Roadmap */}
                <div className={`${styles.cardBg} border ${styles.cardBorder} rounded-xl p-6 space-y-4`}>
                  <h3 className={`font-mono text-xs ${styles.textMuted} tracking-wider uppercase border-b ${styles.cardHeadingBorder} pb-3`}>
                    03. Go-To-Market Roadmap
                  </h3>
                  <div className="space-y-4">
                    {result.roadmap.map((item, index) => (
                      <div key={index} className="space-y-1">
                        <div className={`text-[11px] font-mono ${isDark ? "text-white" : "text-black"} flex items-center space-x-2`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${isDark ? "bg-white" : "bg-black"} inline-block`} />
                          <span>{item.step}</span>
                        </div>
                        <p className={`text-[12px] ${styles.textMuted} leading-relaxed pl-3.5`}>
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cold Pitch Generator */}
                <div className={`${styles.cardBg} border ${styles.cardBorder} rounded-xl p-6 space-y-4`}>
                  <div className={`flex justify-between items-center border-b ${styles.cardHeadingBorder} pb-3`}>
                    <h3 className={`font-mono text-xs ${styles.textMuted} tracking-wider uppercase`}>
                      04. Startup Pitch Template
                    </h3>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(result.pitch);
                      }}
                      className={`text-[10px] font-mono ${styles.textMuted} hover:${styles.text} transition-colors cursor-pointer`}
                    >
                      COPY PITCH
                    </button>
                  </div>
                  <pre className={`font-mono text-[11px] ${styles.textMuted} whitespace-pre-wrap leading-relaxed ${styles.preBg} p-3 rounded overflow-x-auto`}>
                    {result.pitch}
                  </pre>
                </div>

              </div>

            </div>
          </div>
        )}

      </main>

      {/* Footer copyright/status */}
      <footer className={`w-full py-6 px-8 flex justify-between items-center text-[10px] font-mono ${styles.textMutedLighter} z-10 border-t ${styles.dividerSubtleColor} shrink-0`}>
        <div>© 2026 SYNTHESIS ENGINE. ALL RIGHTS RESERVED.</div>
        <div className="flex items-center space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#50e3c2] inline-block animate-pulse" />
          <span>SYSTEM ONLINE</span>
        </div>
      </footer>
    </div>
  );
}
