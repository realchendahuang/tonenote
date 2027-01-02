/* ==========================================================================
 * Tone UI Skill CLI — Lean Runtime Token & Style Slice Accessor
 *
 * Replaces direct runtime imports of `scripts/build-tokens.ts` so `tone.mjs`
 * never pulls build-only schema validators, TS emitters, or CSS assemblers
 * into the shipped CLI bundle.
 *
 * Production builds inject `__TONE_TOKEN_SLICES__` as a compact `"deflate-b64:"`
 * payload derived directly from `build-tokens.ts` (zero drift). Direct TS /
 * dev executions without the define transparently read the generated slice
 * files from the workspace on disk.
 * ========================================================================== */

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";

declare const __TONE_TOKEN_SLICES__: string;

const DEFLATE_B64_PREFIX = "deflate-b64:";

export function decodeInlinePayload(raw: string): string {
  if (!raw || !raw.startsWith(DEFLATE_B64_PREFIX)) {
    return raw;
  }
  return inflateRawSync(Buffer.from(raw.slice(DEFLATE_B64_PREFIX.length), "base64")).toString(
    "utf8"
  );
}

export const TONE_TOKEN_SLICE_IDS = [
  "colors",
  "geometry",
  "typography",
  "elevation",
  "glass",
  "motion",
] as const;

export type ToneTokenSliceId = (typeof TONE_TOKEN_SLICE_IDS)[number];

export const TONE_TOKEN_SLICE_MAX_BYTES = 12_288;

export const TONE_STYLE_SLICE_IDS = [
  "00-layers",
  "01-tokens",
  "02-base-typography",
  "02b-prose",
  "02c-layout-utilities",
  "03-surfaces-glass",
  "04-controls-tactile",
  "05-motion-transitions",
  "06-prose-code",
  "07-a11y-print",
] as const;

export type ToneStyleSliceId = (typeof TONE_STYLE_SLICE_IDS)[number];

export interface ToneStyleSliceSpec {
  readonly id: ToneStyleSliceId;
  readonly file: string;
  readonly sourceFile: string;
  readonly url: string;
  readonly purpose: string;
  readonly whenToLoad: string;
}

export const TONE_STYLE_SLICE_SPECS: readonly ToneStyleSliceSpec[] = [
  {
    id: "00-layers",
    file: "00-layers.css",
    sourceFile: "00-layers.css",
    url: "/packs/tone/styles/00-layers.css",
    purpose:
      "CSS @layer order declaration (tone.tokens, tone.base, tone.components, tone.utilities) and Tailwind v4 integration contract.",
    whenToLoad:
      "Always first when assembling modular Tone CSS or verifying cascade layer precedence.",
  },
  {
    id: "01-tokens",
    file: "01-tokens.css",
    sourceFile: "01-tokens.generated.css",
    url: "/packs/tone/styles/01-tokens.css",
    purpose:
      "Complete Light + Dark :root/.dark CSS custom properties (all 6 semantic token slices, shadcn aliases & unified Liquid Glass tokens).",
    whenToLoad:
      "Only when bundling the full token sheet; prefer 1-8 KB /packs/tone/tokens/<slice>.css for targeted AI tasks.",
  },
  {
    id: "02-base-typography",
    file: "02-base-typography.css",
    sourceFile: "02-base-typography.css",
    url: "/packs/tone/styles/02-base-typography.css",
    purpose:
      "Density tiers (compact/default/spacious), 12-20px optical font scaling, 3-tier weights, parametric G² radius scales & CJK rhythm.",
    whenToLoad:
      "Implementing density toggles, dynamic font-size controls, bilingual zh/en tracking, or studio theme scoping.",
  },
  {
    id: "02b-prose",
    file: "02b-prose.css",
    sourceFile: "02b-prose.css",
    url: "/packs/tone/styles/02b-prose.css",
    purpose:
      "Long-form editorial Markdown & AI response typography (.tone-prose headings, lists, blockquotes, tables & inline code).",
    whenToLoad:
      "Rendering Markdown documentation, articles, knowledge bases, or streaming AI prose responses.",
  },
  {
    id: "02c-layout-utilities",
    file: "02c-layout-utilities.css",
    sourceFile: "02c-layout-utilities.css",
    url: "/packs/tone/styles/02c-layout-utilities.css",
    purpose:
      "Adaptive thin scrollbars, mobile safe-area inset utilities, touch target helpers & layout stage utilities.",
    whenToLoad:
      "Working on mobile safe-area padding, scrollbars, sticky footers, or responsive layout shells.",
  },
  {
    id: "03-surfaces-glass",
    file: "03-surfaces-glass.css",
    sourceFile: "03-surfaces-glass.css",
    url: "/packs/tone/styles/03-surfaces-glass.css",
    purpose:
      "3-primitive overlay-only Pure-CSS Liquid Glass engine (.tone-glass-bar, .tone-glass-floating, .tone-glass-pill-active) & solid fallbacks.",
    whenToLoad:
      "Styling floating overlays, sticky chrome bars, popovers, dialogs, or active liquid-droplet pills.",
  },
  {
    id: "04-controls-tactile",
    file: "04-controls-tactile.css",
    sourceFile: "04-controls-tactile.css",
    url: "/packs/tone/styles/04-controls-tactile.css",
    purpose:
      "Tactile pressable controls, .tone-focus rings, matte button bevels, input troughs & switch/control surfaces.",
    whenToLoad:
      "Styling buttons, inputs, form controls, focus-visible rings, or tactile hover/press feedback.",
  },
  {
    id: "05-motion-transitions",
    file: "05-motion-transitions.css",
    sourceFile: "05-motion-transitions.css",
    url: "/packs/tone/styles/05-motion-transitions.css",
    purpose:
      "Overlay enter/exit keyframes, stacked toast physics, smooth accordion/collapsible disclosures & Spatial View Transitions.",
    whenToLoad:
      "Animating modals, sheets, toasts, disclosures, or route-level View Transitions (180ms/120ms, 14px travel).",
  },
  {
    id: "06-prose-code",
    file: "06-prose-code.css",
    sourceFile: "06-prose-code.css",
    url: "/packs/tone/styles/06-prose-code.css",
    purpose:
      "ScrollArea edge fade masks (@property), 40px architectural optical grids, code block surfaces & file dropzone styling.",
    whenToLoad:
      "Building code viewers, scrollable masked regions, architectural stage backdrops, or upload dropzones.",
  },
  {
    id: "07-a11y-print",
    file: "07-a11y-print.css",
    sourceFile: "07-a11y-print.css",
    url: "/packs/tone/styles/07-a11y-print.css",
    purpose:
      "prefers-reduced-motion degradation, forced-colors / high-contrast rules, progressive G² corner-shape rules & print stylesheet.",
    whenToLoad:
      "Auditing reduced-motion compliance, corner-shape progressive enhancement, high-contrast modes, or print layouts.",
  },
] as const;

export interface ToneTokenSliceJsonPayload {
  schemaVersion: "1.0.0";
  id: ToneTokenSliceId;
  title: string;
  whenToLoad: string;
  prefixes: readonly string[];
  contract: Readonly<Record<string, string>>;
  tokens: Record<string, string | { light: string; dark: string }>;
  extras?: Record<string, unknown>;
}

export interface ToneTokenSliceArtifact {
  id: ToneTokenSliceId;
  title: string;
  cssUrl: string;
  jsonUrl: string;
  css: string;
  json: string;
  jsonData: ToneTokenSliceJsonPayload;
  cssBytes: number;
  jsonBytes: number;
  tokenCount: number;
  prefixes: readonly string[];
  whenToLoad: string;
}

export interface ToneTokenSliceIndexEntry {
  id: ToneTokenSliceId;
  title: string;
  cssUrl: string;
  jsonUrl: string;
  cssBytes: number;
  jsonBytes: number;
  tokenCount: number;
  prefixes: readonly string[];
  whenToLoad: string;
}

export interface ToneTokenSlicesIndex {
  schemaVersion: "1.0.0";
  baseUrl: string;
  monolithCssUrl: string;
  monolithJsonUrl: string;
  totalTokens: number;
  totalCssBytes: number;
  totalJsonBytes: number;
  slices: ToneTokenSliceIndexEntry[];
}

interface CompactTokenSlicesPayload {
  tokensCss: string;
  slices: Record<ToneTokenSliceId, { css: string; jsonData: ToneTokenSliceJsonPayload }>;
}

interface HydratedTokenSlicesStore {
  tokensCss: string;
  slices: Record<ToneTokenSliceId, ToneTokenSliceArtifact>;
  index: ToneTokenSlicesIndex;
}

let cachedStore: HydratedTokenSlicesStore | null = null;

function hydrateStore(compact: CompactTokenSlicesPayload): HydratedTokenSlicesStore {
  const slices = {} as Record<ToneTokenSliceId, ToneTokenSliceArtifact>;
  const entries: ToneTokenSliceIndexEntry[] = [];

  for (const id of TONE_TOKEN_SLICE_IDS) {
    const raw = compact.slices[id];
    const json = `${JSON.stringify(raw.jsonData)}\n`;
    const cssBytes = Buffer.byteLength(raw.css, "utf8");
    const jsonBytes = Buffer.byteLength(json, "utf8");
    const tokenCount = Object.keys(raw.jsonData.tokens).length;
    const artifact: ToneTokenSliceArtifact = {
      id,
      title: raw.jsonData.title,
      cssUrl: `/packs/tone/tokens/${id}.css`,
      jsonUrl: `/packs/tone/tokens/${id}.json`,
      css: raw.css,
      json,
      jsonData: raw.jsonData,
      cssBytes,
      jsonBytes,
      tokenCount,
      prefixes: raw.jsonData.prefixes,
      whenToLoad: raw.jsonData.whenToLoad,
    };
    slices[id] = artifact;
    entries.push({
      id: artifact.id,
      title: artifact.title,
      cssUrl: artifact.cssUrl,
      jsonUrl: artifact.jsonUrl,
      cssBytes: artifact.cssBytes,
      jsonBytes: artifact.jsonBytes,
      tokenCount: artifact.tokenCount,
      prefixes: artifact.prefixes,
      whenToLoad: artifact.whenToLoad,
    });
  }

  const index: ToneTokenSlicesIndex = {
    schemaVersion: "1.0.0",
    baseUrl: "/packs/tone/tokens",
    monolithCssUrl: "/packs/tone/tokens.css",
    monolithJsonUrl: "/packs/tone/tokens.json",
    totalTokens: entries.reduce((sum, s) => sum + s.tokenCount, 0),
    totalCssBytes: entries.reduce((sum, s) => sum + s.cssBytes, 0),
    totalJsonBytes: entries.reduce((sum, s) => sum + s.jsonBytes, 0),
    slices: entries,
  };

  return { tokensCss: compact.tokensCss, slices, index };
}

function findRepoRootForDevFallback(): string | null {
  const moduleDir = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.resolve(moduleDir, "../.."),
    path.resolve(moduleDir, "../../.."),
    process.cwd(),
  ];
  for (const dir of candidates) {
    if (existsSync(path.join(dir, "apps/web/public/packs/tone/tokens/colors.json"))) {
      return dir;
    }
  }
  return null;
}

function loadStore(): HydratedTokenSlicesStore {
  if (cachedStore) return cachedStore;

  if (typeof __TONE_TOKEN_SLICES__ === "string" && __TONE_TOKEN_SLICES__.length > 0) {
    const parsed = JSON.parse(
      decodeInlinePayload(__TONE_TOKEN_SLICES__)
    ) as CompactTokenSlicesPayload;
    cachedStore = hydrateStore(parsed);
    return cachedStore;
  }

  // Dev / direct-TS fallback: read the built slices directly from workspace disk
  const repoRoot = findRepoRootForDevFallback();
  if (!repoRoot) {
    throw new Error(
      "Embedded token slices payload (__TONE_TOKEN_SLICES__) is missing and local apps/web/public/packs/tone/tokens/ could not be located."
    );
  }
  const tokensCssPath = path.join(
    repoRoot,
    "registry/systems/brands/tone/styles/01-tokens.generated.css"
  );
  const tokensCss = existsSync(tokensCssPath) ? readFileSync(tokensCssPath, "utf8") : "";
  const slices = {} as CompactTokenSlicesPayload["slices"];
  for (const id of TONE_TOKEN_SLICE_IDS) {
    const base = path.join(repoRoot, "apps/web/public/packs/tone/tokens", id);
    slices[id] = {
      css: readFileSync(`${base}.css`, "utf8"),
      jsonData: JSON.parse(readFileSync(`${base}.json`, "utf8")) as ToneTokenSliceJsonPayload,
    };
  }
  cachedStore = hydrateStore({ tokensCss, slices });
  return cachedStore;
}

export function renderGeneratedTokensCss(): string {
  return loadStore().tokensCss;
}

export function renderToneTokenSlice(id: ToneTokenSliceId): ToneTokenSliceArtifact {
  return loadStore().slices[id];
}

export function renderToneTokenSlicesIndex(): ToneTokenSlicesIndex {
  return loadStore().index;
}
