/**
 * Single source of truth for Tone UI default accent & Tone DOM Contract v1 types.
 */
export const TONE_DEFAULT_ACCENT = {
  id: "terracotta",
  source: "Radix Tomato AA-Calibrated (WCAG >= 4.5:1)",
  light: "#cc3a1d",
  lightInk: "#b92c11",
  dark: "#c43519",
  darkInk: "#ff977d",
} as const;

export type ToneFrameworkSupportLevel = "native-css" | "adapter" | "blueprint" | "planned";

export interface ToneComponentContractPart {
  name: string;
  className: string;
  role?: string;
  tag?: string;
}

export interface ToneComponentContract {
  $schema?: string;
  name: string;
  title: string;
  layer: "L1" | "L2" | "L3" | "L4";
  category: string;
  rootClass: string;
  parts: readonly ToneComponentContractPart[];
  variants?: readonly string[];
  sizes?: readonly string[];
  radii?: readonly string[];
  states?: readonly string[];
  attributes?: readonly string[];
  a11y: {
    role?: string;
    keyboard?: readonly string[];
    ariaAttributes?: readonly string[];
  };
  frameworks: {
    html: ToneFrameworkSupportLevel;
    react: ToneFrameworkSupportLevel;
    vue: ToneFrameworkSupportLevel;
    svelte: ToneFrameworkSupportLevel;
  };
  cssModule: string;
  vanillaBehavior?: string;
}

export interface ToneContractsBundle {
  version: string;
  contractSpec: "tone-dom-contract/v1";
  generatedAt: string;
  count: number;
  components: Record<string, ToneComponentContract>;
}
