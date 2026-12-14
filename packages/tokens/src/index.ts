export const TONE_TOKENS_VERSION = "12.0.0";

/** Canonical Tone UI default accent single source of truth (Radix Tomato AA >= 4.5:1). */
export const TONE_DEFAULT_ACCENT = {
  id: "terracotta",
  source: "Radix Tomato AA-Calibrated (WCAG >= 4.5:1)",
  light: "#cc3a1d",
  lightInk: "#b92c11",
  dark: "#c43519",
  darkInk: "#ff977d",
} as const;

export const TONE_TOKEN_FILES = [
  "tokens.css",
  "tailwind-v4.css",
  "shadcn-theme.css",
  "tokens.json",
  "figma-variables.json",
] as const;

export type ToneTokenFileName = (typeof TONE_TOKEN_FILES)[number];
