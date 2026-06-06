import React from "react";
import { ThemeStyles } from "../types";

interface FooterProps {
  styles: ThemeStyles;
}

export const Footer: React.FC<FooterProps> = ({ styles }) => {
  return (
    <footer className={`w-full py-6 px-8 flex justify-between items-center text-[10px] font-mono ${styles.textMutedLighter} z-10 border-t ${styles.dividerSubtleColor} shrink-0`}>
      <div>© 2026 SYNTHESIS ENGINE. ALL RIGHTS RESERVED.</div>
      <div className="flex items-center space-x-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#50e3c2] inline-block animate-pulse" />
        <span>SYSTEM ONLINE</span>
      </div>
    </footer>
  );
};
