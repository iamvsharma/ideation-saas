import React from "react";
import { ThemeStyles } from "../types";

interface AmbientBackgroundProps {
  styles: ThemeStyles;
}

export const AmbientBackground: React.FC<AmbientBackgroundProps> = ({ styles }) => {
  return (
    <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-gradient-to-b ${styles.gradientFrom} to-transparent pointer-events-none z-0 opacity-80`} />
  );
};
