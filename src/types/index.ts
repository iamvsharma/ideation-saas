export interface AnalysisResult {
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

export interface ThemeStyles {
  bg: string;
  text: string;
  textMuted: string;
  textMutedLighter: string;
  cardBg: string;
  cardBorder: string;
  cardFocusBorder: string;
  gradientFrom: string;
  logoBg: string;
  logoColor: string;
  btnSecondary: string;
  preBg: string;
  cardHeadingBorder: string;
  dividerColor: string;
  dividerSubtleColor: string;
  loadingProgressBg: string;
}
