export type Locale = "zh" | "en";
export type ColorMode = "light" | "dark";

export type BrandSceneId =
  | "landing"
  | "workspace"
  | "content-or-chat"
  | "auth-and-settings"
  | "primitives";

export type BrandSceneRole = "core" | "signature" | "optional";

export type BrandKind = "brand" | "movement";

export type ModeProvenanceLevel = "official" | "experimental" | "extrapolated" | "unsupported";

export interface ModeProvenance {
  light?: ModeProvenanceLevel;
  dark?: ModeProvenanceLevel;
}

export type SourceSurface =
  | "design-system"
  | "product-app"
  | "marketing"
  | "editorial"
  | "movement";

export type BrandCategory =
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
  role?: BrandSceneRole;
  archetype?: string;
}

export interface BrandSceneIndexEntry {
  id: BrandSceneId;
  file: string;
  title: LocalizedText;
  role?: BrandSceneRole;
  archetype?: string;
}

export interface BrandSwatch {
  label: string;
  hex: string;
}

export type BrandTokenSource =
  | "w3c-dtcg"
  | "css-variables"
  | "tailwind-theme"
  | "base16-yaml"
  | "design-md"
  | "scss-less"
  | "manual-study";

export type BrandOpenSourceRelationship =
  | "clean-room-study"
  | "token-normalized"
  | "palette-inspired"
  | "aesthetic-reference";

export interface BrandOpenSourceProvenance {
  repoUrl: string;
  docsUrl?: string;
  spdx: string;
  tokenSource?: BrandTokenSource;
  relationship: BrandOpenSourceRelationship;
  assetRestrictions?: string;
  note?: LocalizedText;
}

export type BrandReferenceKind =
  | "github-repo"
  | "token-package"
  | "official-docs"
  | "design-md"
  | "css-framework"
  | "historical-archive";

export interface BrandReferenceLink {
  label: string;
  url: string;
  kind: BrandReferenceKind;
  spdx?: string;
  note?: string;
}

export interface BrandManifest {
  id: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  shortTag?: LocalizedText;
  tags?: string[];
  kind?: BrandKind;
  category: BrandCategory;
  defaultMode: ColorMode;
  supportsModes: ColorMode[];
  modeProvenance?: ModeProvenance;
  sourceSurface?: SourceSurface;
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
  openSource?: BrandOpenSourceProvenance;
  references?: BrandReferenceLink[];
  scenes: BrandSceneMeta[];
  license: "MIT";
  status: "published" | "draft";
}

export interface CatalogBrandEntry {
  id: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  shortTag?: LocalizedText;
  tags?: string[];
  kind: BrandKind;
  category: BrandCategory;
  defaultMode: ColorMode;
  supportsModes: ColorMode[];
  modeProvenance?: ModeProvenance;
  sourceSurface?: SourceSurface;
  openSource?: BrandOpenSourceProvenance;
  references?: BrandReferenceLink[];
  swatches: BrandSwatch[];
  signatureTraits?: {
    zh: string[];
    en: string[];
  };
  sceneCount: number;
}

export interface ToneNoteCatalog {
  generatedAt: string;
  contentHash: string;
  brands: CatalogBrandEntry[];
}

export interface GalleryBrandEntry {
  id: string;
  slug: string;
  name: LocalizedText;
  shortTag?: LocalizedText;
  tagline: LocalizedText;
  tags?: string[];
  kind: BrandKind;
  category: BrandCategory;
  defaultMode: ColorMode;
  supportsModes: ColorMode[];
  swatches: BrandSwatch[];
  sceneCount: number;
  hasOpenSource: boolean;
  openSourceSpdx?: string;
}

export interface ToneNoteGalleryIndex {
  generatedAt: string;
  contentHash: string;
  brands: GalleryBrandEntry[];
}

export interface BrandManifestIndexEntry {
  id: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  shortTag?: LocalizedText;
  tags?: string[];
  kind: BrandKind;
  category: BrandCategory;
  defaultMode: ColorMode;
  supportsModes: ColorMode[];
  modeProvenance?: ModeProvenance;
  sourceSurface?: SourceSurface;
  openSource?: BrandOpenSourceProvenance;
  references?: BrandReferenceLink[];
  swatches: BrandSwatch[];
  signatureTraits: {
    zh: string[];
    en: string[];
  };
  fontImportUrls: string[];
  scenes: BrandSceneIndexEntry[];
}

export interface ToneNoteManifestIndex {
  generatedAt: string;
  contentHash: string;
  brands: BrandManifestIndexEntry[];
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
  contentHash?: string;
  brands: BrandPack[];
}
