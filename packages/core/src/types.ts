import type { ThemeClusterId } from "./clusters.ts";

export const TONE_UI_VERSION = "11.0.0" as const;

export type Locale = "zh" | "en";
export type ColorMode = "light" | "dark";

export type SystemSceneId =
  | "landing"
  | "workspace"
  | "content-or-chat"
  | "auth-and-settings"
  | "primitives";

export type SystemSceneRole = "core" | "signature" | "optional";

export type SystemKind = "brand" | "theme";

export type ModeProvenanceLevel = "official" | "experimental" | "extrapolated" | "unsupported";

export interface ModeProvenance {
  light?: ModeProvenanceLevel;
  dark?: ModeProvenanceLevel;
}

export type SourceSurface = "design-system" | "product-app" | "marketing" | "editorial" | "theme";

export type SystemCategory =
  | "ai-editorial"
  | "productivity-workspace"
  | "os-spatial-glass"
  | "developer-tool"
  | "fintech-commerce"
  | "enterprise-system"
  | "hardware-minimal"
  | "media-publishing"
  | "civic-public"
  | "automotive-industrial"
  | "gaming-entertainment"
  | "style-theme";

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

export interface SystemSceneMeta {
  id: SystemSceneId;
  file: string;
  title: LocalizedText;
  summary: LocalizedText;
  role?: SystemSceneRole;
  archetype?: string;
}

export interface SystemSceneIndexEntry {
  id: SystemSceneId;
  file: string;
  title: LocalizedText;
  role?: SystemSceneRole;
  archetype?: string;
}

export interface SystemSwatch {
  label: string;
  hex: string;
}

export type SystemTokenSource =
  | "w3c-dtcg"
  | "css-variables"
  | "tailwind-theme"
  | "base16-yaml"
  | "design-md"
  | "scss-less"
  | "manual-study";

export type SystemOpenSourceRelationship =
  | "clean-room-study"
  | "token-normalized"
  | "palette-inspired"
  | "aesthetic-reference";

export interface SystemOpenSourceProvenance {
  repoUrl: string;
  docsUrl?: string;
  spdx: string;
  tokenSource?: SystemTokenSource;
  relationship: SystemOpenSourceRelationship;
  assetRestrictions?: string;
  note?: LocalizedText;
}

export type SystemReferenceKind =
  | "github-repo"
  | "token-package"
  | "official-docs"
  | "design-md"
  | "css-framework"
  | "historical-archive";

export interface SystemReferenceLink {
  label: string;
  url: string;
  kind: SystemReferenceKind;
  spdx?: string;
  note?: string;
}

export interface SystemManifest {
  id: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  shortTag?: LocalizedText;
  tags?: string[];
  kind: SystemKind;
  category: SystemCategory;
  cluster?: ThemeClusterId;
  defaultMode: ColorMode;
  supportsModes: ColorMode[];
  modeProvenance?: ModeProvenance;
  sourceSurface?: SourceSurface;
  signatureTraits: {
    zh: string[];
    en: string[];
  };
  swatches: SystemSwatch[];
  fontImportUrls: string[];
  iconStrategy?: IconStrategy;
  motionSignature?: MotionSignature;
  attribution: {
    inspiredBy: string;
    referenceUrls: string[];
    disclaimer: string;
    fontStrategy: FontStrategyEntry[];
  };
  openSource?: SystemOpenSourceProvenance;
  references?: SystemReferenceLink[];
  scenes: SystemSceneMeta[];
  license: "MIT";
  status: "published" | "draft";
}

export interface CatalogSystemEntry {
  id: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  shortTag?: LocalizedText;
  tags?: string[];
  kind: SystemKind;
  category: SystemCategory;
  defaultMode: ColorMode;
  supportsModes: ColorMode[];
  modeProvenance?: ModeProvenance;
  sourceSurface?: SourceSurface;
  openSource?: SystemOpenSourceProvenance;
  references?: SystemReferenceLink[];
  swatches: SystemSwatch[];
  signatureTraits?: {
    zh: string[];
    en: string[];
  };
  sceneCount: number;
}

export interface ToneNoteCatalog {
  generatedAt: string;
  contentHash: string;
  systems: CatalogSystemEntry[];
}

export interface GallerySystemEntry {
  id: string;
  slug: string;
  name: LocalizedText;
  shortTag?: LocalizedText;
  tagline: LocalizedText;
  tags?: string[];
  kind: SystemKind;
  category: SystemCategory;
  cluster?: ThemeClusterId;
  defaultMode: ColorMode;
  supportsModes: ColorMode[];
  swatches: SystemSwatch[];
  sceneCount: number;
  hasOpenSource: boolean;
  openSourceSpdx?: string;
}

export interface ToneNoteGalleryIndex {
  generatedAt: string;
  contentHash: string;
  systems: GallerySystemEntry[];
}

export interface SystemManifestIndexEntry {
  id: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  shortTag?: LocalizedText;
  tags?: string[];
  kind: SystemKind;
  category: SystemCategory;
  cluster?: ThemeClusterId;
  defaultMode: ColorMode;
  supportsModes: ColorMode[];
  modeProvenance?: ModeProvenance;
  sourceSurface?: SourceSurface;
  openSource?: SystemOpenSourceProvenance;
  references?: SystemReferenceLink[];
  swatches: SystemSwatch[];
  signatureTraits: {
    zh: string[];
    en: string[];
  };
  fontImportUrls: string[];
  scenes: SystemSceneIndexEntry[];
}

export interface ToneNoteManifestIndex {
  generatedAt: string;
  contentHash: string;
  systems: SystemManifestIndexEntry[];
}

export interface SystemPack {
  manifest: SystemManifest;
  skillMd: string;
  designMd: string;
  tokensCss: string;
  primitivesCode: string;
  examples: Record<string, string>;
}

export interface ToneNoteSystemBundle {
  generatedAt: string;
  contentHash?: string;
  systems: SystemPack[];
}
