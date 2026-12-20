import type { Locale } from "@tonenote/core";

/**
 * Canonical lazy-loaded content sections for Tone UI's 8 secondary locales
 * (`ja`, `zh-tw`, `ko`, `fr`, `de`, `es`, `pt`, `ar`).
 *
 * `en` and `zh` copy live inline in TSX/TS sources and incur 0 KB dictionary overhead.
 */
export const CONTENT_SECTIONS = [
  "home",
  "ai",
  "comparisons",
  "system-meta",
  "system-brand",
  "system-foundations",
  "system-interaction",
  "system-guidelines",
  "system-resilience",
  "system-architecture",
  "components-meta",
  "components-core",
  "components-form",
  "components-overlay",
  "components-nav",
  "components-data",
  "components-blocks",
] as const;

export type ContentSectionId = (typeof CONTENT_SECTIONS)[number];

export const EXTRA_CONTENT_LOCALES = ["ja", "zh-tw", "ko", "fr", "de", "es", "pt", "ar"] as const;

export type ExtraContentLocale = (typeof EXTRA_CONTENT_LOCALES)[number];

/**
 * Per-(locale, section) translation table.
 *
 * Lookup priority:
 * 1. `${en}\u0000${zh}` (disambiguates English homonyms that carry distinct Chinese meanings)
 * 2. `${en}` (canonical English source string)
 */
export type ContentDictionary = Readonly<Record<string, string>>;

export interface ContentDictionaryModule {
  readonly default?: ContentDictionary;
  readonly DICTIONARY?: ContentDictionary;
  readonly CONTENT?: ContentDictionary;
  readonly COPY?: ContentDictionary;
}

export type ContentDictionaryLoader = () => Promise<ContentDictionaryModule>;

export interface ContentSectionMeta {
  readonly id: ContentSectionId;
  readonly routeBucket: "home" | "ai" | "comparisons" | "system" | "components";
  readonly description: string;
}

export const CONTENT_SECTION_MANIFEST: Readonly<Record<ContentSectionId, ContentSectionMeta>> = {
  home: {
    id: "home",
    routeBucket: "home",
    description: "Home exhibition page & interactive scenes",
  },
  ai: {
    id: "ai",
    routeBucket: "ai",
    description: "AI skill, CLI, MCP, and GenUI SDK guide & live demos",
  },
  comparisons: {
    id: "comparisons",
    routeBucket: "comparisons",
    description: "Design system & GenUI protocol comparison matrices",
  },
  "system-meta": {
    id: "system-meta",
    routeBucket: "system",
    description: "Design system shell, overview, topic titles, and shared stage chrome",
  },
  "system-brand": {
    id: "system-brand",
    routeBucket: "system",
    description: "Group 1: Getting Started, Principles & Craft Standards, Brand & Graphics",
  },
  "system-foundations": {
    id: "system-foundations",
    routeBucket: "system",
    description:
      "Group 2: Color & Dark Mode, Typography, Layout & Density, Shape/Elevation/Layering, Materials, Icons",
  },
  "system-interaction": {
    id: "system-interaction",
    routeBucket: "system",
    description:
      "Group 3: States & Loading, Keyboard & Focus, Touch & Gestures, Motion & Transitions, Sound & Haptics",
  },
  "system-guidelines": {
    id: "system-guidelines",
    routeBucket: "system",
    description:
      "Group 4: Writing, Entering Data, Charting, Feedback, Modality & Recovery, Searching, Settings, Onboarding, Collaboration",
  },
  "system-resilience": {
    id: "system-resilience",
    routeBucket: "system",
    description: "Group 5: Accessibility, I18n & RTL, Privacy & Trust, Printing & Offline",
  },
  "system-architecture": {
    id: "system-architecture",
    routeBucket: "system",
    description:
      "Group 6: Tokens & Theming, Component Architecture, Platforms & Delivery, Generative AI",
  },
  "components-meta": {
    id: "components-meta",
    routeBucket: "components",
    description:
      "Components directory, bento wall, catalog index, ToneNote universe, install bars, flagship demos",
  },
  "components-core": {
    id: "components-core",
    routeBucket: "components",
    description: "Core & motion component entries",
  },
  "components-form": {
    id: "components-form",
    routeBucket: "components",
    description: "Form input & rich-text editor component entries",
  },
  "components-overlay": {
    id: "components-overlay",
    routeBucket: "components",
    description: "Overlay, dialog, popover, menu, and lightbox component entries",
  },
  "components-nav": {
    id: "components-nav",
    routeBucket: "components",
    description: "Navigation & layout component entries",
  },
  "components-data": {
    id: "components-data",
    routeBucket: "components",
    description: "Data display, feedback, and data-grid component entries",
  },
  "components-blocks": {
    id: "components-blocks",
    routeBucket: "components",
    description: "Patterns, AI primitives, fluid mobile, and editorial block component entries",
  },
};

/** Maps `SystemGroupId` (`brand` | `foundations` | `interaction` | `guidelines` | `resilience` | `architecture`) to its lazy content section. */
export const SYSTEM_GROUP_TO_CONTENT_SECTION: Readonly<Record<string, ContentSectionId>> = {
  brand: "system-brand",
  foundations: "system-foundations",
  interaction: "system-interaction",
  guidelines: "system-guidelines",
  resilience: "system-resilience",
  architecture: "system-architecture",
};

/** Maps `CatalogChunkId` from `catalog-index.ts` to its lazy content section. */
export const CATALOG_CHUNK_TO_CONTENT_SECTION: Readonly<Record<string, ContentSectionId>> = {
  core: "components-core",
  form: "components-form",
  overlay: "components-overlay",
  navigation: "components-nav",
  feedback: "components-data",
  data: "components-data",
  patterns: "components-blocks",
  ai: "components-blocks",
  "fluid-mobile": "components-blocks",
  "editorial-blocks": "components-blocks",
};

const CONTENT_SECTION_SET = new Set<string>(CONTENT_SECTIONS);
const EXTRA_CONTENT_LOCALE_SET = new Set<string>(EXTRA_CONTENT_LOCALES);

export function isContentSectionId(value: string): value is ContentSectionId {
  return CONTENT_SECTION_SET.has(value);
}

export function isExtraContentLocale(value: string): value is ExtraContentLocale {
  return EXTRA_CONTENT_LOCALE_SET.has(value);
}

/**
 * Automatic per-(locale, section) chunk discovery via Vite glob import.
 *
 * Drop any dictionary file at:
 *   `apps/web/src/lib/i18n/content/locales/<locale>/<section>.ts`
 * exporting `export default { ... } satisfies ContentDictionary`
 * and Vite automatically emits it as its own lazy async chunk with zero central merge conflicts.
 */
const DISCOVERED_CONTENT_LOADERS = import.meta.glob<ContentDictionaryModule>("./locales/*/*.ts");

const LOADER_INDEX: Record<string, ContentDictionaryLoader> = Object.create(null) as Record<
  string,
  ContentDictionaryLoader
>;

const AVAILABLE_PAIRS: Array<{ locale: ExtraContentLocale; section: ContentSectionId }> = [];

const GLOB_PATH_RE = /^\.\/locales\/([^/]+)\/([^/]+)\.ts$/;

for (const [path, loader] of Object.entries(DISCOVERED_CONTENT_LOADERS)) {
  const match = path.match(GLOB_PATH_RE);
  if (!match) continue;
  const loc = match[1]!;
  const sec = match[2]!;
  if (!isExtraContentLocale(loc) || !isContentSectionId(sec)) continue;
  LOADER_INDEX[`${loc}:${sec}`] = loader;
  AVAILABLE_PAIRS.push({ locale: loc, section: sec });
}

export function getContentDictionaryLoader(
  locale: ExtraContentLocale,
  section: ContentSectionId
): ContentDictionaryLoader | undefined {
  return LOADER_INDEX[`${locale}:${section}`];
}

export function listAvailableContentPairs(): ReadonlyArray<{
  locale: ExtraContentLocale;
  section: ContentSectionId;
}> {
  return AVAILABLE_PAIRS;
}

export function extractDictionaryFromModule(
  mod: ContentDictionaryModule | undefined
): ContentDictionary | undefined {
  if (!mod) return undefined;
  return mod.default ?? mod.DICTIONARY ?? mod.CONTENT ?? mod.COPY;
}

export function needsContentLocale(locale: Locale | (string & {})): boolean {
  const normalized = locale.trim().toLowerCase();
  if (!normalized || normalized === "en" || normalized === "zh" || normalized === "zh-cn") {
    return false;
  }
  if (isExtraContentLocale(normalized)) return true;
  const base = normalized.split(/[-_]/)[0] ?? "";
  return isExtraContentLocale(base);
}
