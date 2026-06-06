import React from "react";
import { ThemeStyles } from "../types";

interface HeaderProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
  step: "idle" | "loading" | "success";
  handleReset: () => void;
  styles: ThemeStyles;
  isDark: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  toggleTheme,
  step,
  handleReset,
  styles,
  isDark,
}) => {
  return (
    <header className="w-full flex justify-between items-center px-8 py-6 z-10 shrink-0">
      <div className="flex items-center space-x-2.5 cursor-pointer" onClick={handleReset}>
        <div className={`w-6 h-6 rounded ${styles.logoBg} flex items-center justify-center font-mono text-xs font-bold`}>
          S
        </div>
        <span className={`font-mono text-xs tracking-wider ${styles.logoColor} transition-colors`}>
          SYNTHESIS.
        </span>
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
  );
};
