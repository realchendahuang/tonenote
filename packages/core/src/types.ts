export type Locale = "zh" | "en";
export type ColorMode = "light" | "dark";

export type BrandSceneId =
  | "landing"
  | "workspace"
  | "content-or-chat"
  | "auth-and-settings"
  | "primitives";

export type BrandKind = "brand" | "movement";

export type BrandCategory =
  | "ai-editorial"
  | "productivity-workspace"
  | "os-spatial-glass"
  | "developer-tool"
  | "fintech-commerce"
  | "enterprise-system"
  | "hardware-minimal"
  | "aesthetic-movement";

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface FontStrategyEntry {
  reference: string;
  implementation: string;
  rationale: string;
}

export interface IconStrategy {
  library: string;
  strokeWidth: number;
  cornerStyle: string;
  sizeScale: string;
  activeTreatment: string;
  spotIllustration: string;
  rationale: string;
}

export interface MotionSignature {
  personality: LocalizedText;
  primaryCurve: string;
  springPhysics: string;
  durationScale: string;
  restraintRule: string;
}

export interface BrandSceneMeta {
  id: BrandSceneId;
  file: string;
  title: LocalizedText;
  summary: LocalizedText;
}

export interface BrandSwatch {
  label: string;
  hex: string;
}

export interface BrandManifest {
  id: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  kind?: BrandKind;
  category: BrandCategory;
  defaultMode: ColorMode;
  supportsModes: ColorMode[];
  signatureTraits: {
    zh: string[];
    en: string[];
  };
  swatches: BrandSwatch[];
  fontImportUrls: string[];
  iconStrategy?: IconStrategy;
  motionSignature?: MotionSignature;
  attribution: {
    inspiredBy: string;
    referenceUrls: string[];
    disclaimer: string;
    fontStrategy: FontStrategyEntry[];
  };
  scenes: BrandSceneMeta[];
  license: "MIT";
  status: "published" | "draft";
}

export interface BrandPack {
  manifest: BrandManifest;
  skillMd: string;
  designMd: string;
  tokensCss: string;
  primitivesCode: string;
  examples: Record<string, string>;
}

export interface ToneNoteBrandBundle {
  generatedAt: string;
  brands: BrandPack[];
}
