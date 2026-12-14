/**
 * Single source of truth for Tone UI default accent & Tone DOM Contract v1 types.
 */
export const TONE_DEFAULT_ACCENT = {
  id: "obsidian",
  source: "Radix Sand 12 · Pure Ink Monochrome (AAA >= 16:1)",
  light: "#1a1a17",
  lightInk: "#1a1a17",
  dark: "#eeeeec",
  darkInk: "#eeeeec",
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
