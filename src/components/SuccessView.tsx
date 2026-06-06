import React from "react";
import { AnalysisResult, ThemeStyles } from "../types";

interface SuccessViewProps {
  result: AnalysisResult;
  styles: ThemeStyles;
  isDark: boolean;
}

export const SuccessView: React.FC<SuccessViewProps> = ({
  result,
  styles,
  isDark,
}) => {
  return (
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
  );
};
