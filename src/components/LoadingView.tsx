import React from "react";
import { ThemeStyles } from "../types";

interface LoadingViewProps {
  loadingStep: number;
  loadingPhrases: string[];
  styles: ThemeStyles;
  isDark: boolean;
}

export const LoadingView: React.FC<LoadingViewProps> = ({
  loadingStep,
  loadingPhrases,
  styles,
  isDark,
}) => {
  return (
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
  );
};
