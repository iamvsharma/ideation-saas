import React from "react";
import { ThemeStyles } from "../types";

interface IdleViewProps {
  input: string;
  setInput: (val: string) => void;
  placeholderText: string;
  handleKeyPress: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  handleSubmit: () => void;
  styles: ThemeStyles;
  isDark: boolean;
  detailedIdeas: Record<string, string>;
}

export const IdleView: React.FC<IdleViewProps> = ({
  input,
  setInput,
  placeholderText,
  handleKeyPress,
  handleSubmit,
  styles,
  isDark,
  detailedIdeas,
}) => {
  return (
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
        {Object.keys(detailedIdeas).map((idea) => (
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
  );
};
