import {
  extractBrandTokens,
  exportCompose,
  exportMiniProgram,
  exportSwiftUI,
  buildShadcnCssVariables,
  buildTailwindV4ThemeCss,
  type SystemManifest,
  type SystemManifestIndexEntry,
} from "@tonenote/core";
import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import type { Context, Hono } from "hono";

export type Bindings = {
  ASSETS?: Fetcher;
};

export type AppContext = Context<{ Bindings: Bindings }>;
export type WorkerApp = Hono<{ Bindings: Bindings }>;

export type NativeTokenFormat = "swiftui" | "compose" | "miniprogram";

export type ThemeClusterId =
  | "retro-computing"
  | "gaming-scifi"
  | "print-editorial"
  | "tactile-optical"
  | "art-pop"
  | "calm-organic";

export const THEME_CLUSTER_IDS: readonly ThemeClusterId[] = [
  "retro-computing",
  "gaming-scifi",
  "print-editorial",
  "tactile-optical",
  "art-pop",
  "calm-organic",
];

// NOTE(integrator): swap this fallback map to `getThemeCluster` / `THEME_CLUSTER_IDS` from
// "@tonenote/core" after core-architect merges packages/core/src/clusters.ts.
const FALLBACK_THEME_CLUSTER_GROUPS: Record<ThemeClusterId, readonly string[]> = {
  "retro-computing": [
    "retro-os",
    "classic-mac-1bit",
    "winxp-luna",
    "retro-terminal",
    "msdos-pascal",
    "teletext-ceefax",
    "bloomberg-quant",
    "e-ink",
    "winamp-hi-fi",
    "split-flap",
    "gruvbox-retro",
    "dracula-vampire",
    "charm-glam-tui",
    "monokai-classic",
    "amiga-workbench-13",
    "nextstep-cube-ui",
    "one-dark-atom",
  ],
  "gaming-scifi": [
    "pixel-arcade",
    "fantasy-rpg",
    "jrpg-ps1",
    "cs16-vgui",
    "tactical-hud",
    "lcars-starship",
    "cyberpunk-2077",
    "cassette-futurism",
    "vaporwave",
    "tokyo-night",
    "arwes-scifi-frame",
    "synthwave-outrun",
    "cyber-wireframe-vector",
    "cyber-bioluminescent",
    "pipboy-phosphor-crt",
    "mecha-cockpit-anime",
    "holographic-iridescent",
  ],
  "print-editorial": [
    "swiss-international",
    "luxury-editorial",
    "tufte-editorial",
    "latex-academic",
    "risograph",
    "dark-academia",
    "blueprint-cad",
    "punk-zine",
    "monospace-grid-web",
    "constructivist-agitprop",
    "topographic-cartography",
    "cathedral-illuminated",
    "letterpress-woodtype",
    "maritime-nautical-chart",
    "vintage-passport-stamp",
    "astronomical-star-atlas",
  ],
  "tactile-optical": [
    "neumorphism",
    "claymorphism",
    "skeuomorphism",
    "frutiger-aero",
    "aurora-glass",
    "y2k-chrome",
    "tactile-industrial",
    "analog-film",
    "paper-origami",
    "win7-aero-glass",
    "beton-brut-architecture",
    "spatial-vision-glass",
    "frosted-acrylic-fluent",
    "porcelain-celadon-glaze",
    "brushed-titanium-watch",
    "stained-glass-tiffany",
  ],
  "art-pop": [
    "bauhaus",
    "art-deco",
    "art-nouveau",
    "memphis-pop",
    "neo-brutalism",
    "manga-pop",
    "kawaii-pastel",
    "hand-drawn",
    "islamic-geometric",
    "de-stijl-neoplastic",
    "midcentury-atomic",
    "pop-art-benday",
    "kinetic-swiss-poster",
    "op-art-vasarely",
    "psychedelic-60s-poster",
    "soviet-space-mosaic",
    "ukiyo-woodblock-poster",
  ],
  "calm-organic": [
    "biophilic",
    "solarpunk",
    "neo-oriental",
    "nordic-kinfolk",
    "catppuccin-pastel",
    "nord-arctic",
    "rose-pine",
    "everforest-moss",
    "kanagawa-wave",
    "solarized-precision",
    "terracotta-mediterranean",
    "botanical-herbarium",
    "japanese-kissa-vinyl",
    "scandinavian-hygge",
    "kyoto-matcha-tea",
    "desert-adobe-santa-fe",
    "ayurveda-indigo-dye",
  ],
};

const FALLBACK_CLUSTER_BY_SLUG = new Map<string, ThemeClusterId>();
for (const [clusterId, slugs] of Object.entries(FALLBACK_THEME_CLUSTER_GROUPS) as Array<
  [ThemeClusterId, readonly string[]]
>) {
  for (const slug of slugs) {
    FALLBACK_CLUSTER_BY_SLUG.set(slug, clusterId);
  }
}

export function getSystemCluster(system: SystemManifestIndexEntry): ThemeClusterId | undefined {
  const explicit = (system as { cluster?: string }).cluster;
  if (explicit && (THEME_CLUSTER_IDS as readonly string[]).includes(explicit)) {
    return explicit as ThemeClusterId;
  }
  if (system.kind === "theme") {
    return FALLBACK_CLUSTER_BY_SLUG.get(system.slug);
  }
  return undefined;
}

export const CANONICAL_PRODUCTION_ORIGIN = "https://tonenote.cherrybook.cc";
export const ALLOWED_ORIGIN_HOSTS = new Set(["tonenote.cherrybook.cc", "localhost", "127.0.0.1"]);

export const PACK_CACHE_CONTROL =
  "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800";
export const META_CACHE_CONTROL =
  "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";
export const OG_CACHE_CONTROL =
  "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800";

export const SYSTEM_BY_SLUG = new Map<string, SystemManifestIndexEntry>(
  tonenoteManifestIndex.systems.map((s) => [s.slug, s])
);

export function findSystem(slug: string): SystemManifestIndexEntry | undefined {
  return SYSTEM_BY_SLUG.get(slug);
}

export function isCjkEnabled(flag: string | undefined): boolean {
  return flag === "1" || flag === "true";
}

export function resolveAllowedOrigin(url: URL): string {
  if (ALLOWED_ORIGIN_HOSTS.has(url.hostname)) {
    return url.origin;
  }
  return CANONICAL_PRODUCTION_ORIGIN;
}

export function buildEtag(variant: string): string {
  return `"tn-${tonenoteManifestIndex.contentHash}-${variant}"`;
}

export function buildContentSecurityPolicy(origin?: string): string {
  const isLocalDev =
    origin !== undefined &&
    (origin.startsWith("http://localhost") || origin.startsWith("http://127.0.0.1"));
  const scriptSrc = isLocalDev ? "script-src 'self' 'unsafe-inline'" : "script-src 'self'";
  return [
    "default-src 'self'",
    scriptSrc,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https:",
    "connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com",
    "media-src 'self' data: blob:",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-src 'self'",
    "frame-ancestors 'self'",
  ].join("; ");
}

export function securityHeaders(options?: {
  isHtml?: boolean;
  origin?: string;
}): Record<string, string> {
  const headers: Record<string, string> = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  };
  if (options?.isHtml) {
    headers["Content-Security-Policy"] = buildContentSecurityPolicy(options.origin);
  }
  return headers;
}

export function checkNotModified(
  c: AppContext,
  etag: string,
  cacheControl: string
): Response | null {
  const ifNoneMatch = c.req.header("if-none-match");
  if (ifNoneMatch && (ifNoneMatch === etag || ifNoneMatch === `W/${etag}` || ifNoneMatch === "*")) {
    return new Response(null, {
      status: 304,
      headers: {
        ETag: etag,
        "Cache-Control": cacheControl,
        ...securityHeaders(),
      },
    });
  }
  return null;
}

export function baseHeaders(
  contentType: string,
  etag: string,
  cacheControl: string = PACK_CACHE_CONTROL
): Record<string, string> {
  return {
    "Content-Type": contentType,
    "Cache-Control": cacheControl,
    ETag: etag,
    ...securityHeaders(),
  };
}

export async function readPackAssetBytes(
  c: AppContext,
  relPath: string
): Promise<Uint8Array | null> {
  if (c.env?.ASSETS) {
    const assetUrl = new URL(`/_packs/${relPath}`, c.req.url);
    const res = await c.env.ASSETS.fetch(new Request(assetUrl.toString()));
    if (!res.ok) return null;
    return new Uint8Array(await res.arrayBuffer());
  }

  // Test-only Node fs fallback; dead-code eliminated in production Vite/Cloudflare Worker builds.
  if (import.meta.env?.VITEST) {
    const [fsMod, pathMod] = await Promise.all([import("node:fs"), import("node:path")]);
    const packsRoot = pathMod.resolve(process.cwd(), "apps/web/public/_packs");
    const candidate = pathMod.resolve(packsRoot, relPath);
    if (!candidate.startsWith(`${packsRoot}/`) || !fsMod.existsSync(candidate)) {
      return null;
    }
    const buf = fsMod.readFileSync(candidate);
    return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
  }

  return null;
}

export async function readPackAssetText(c: AppContext, relPath: string): Promise<string | null> {
  const bytes = await readPackAssetBytes(c, relPath);
  if (!bytes) return null;
  return new TextDecoder().decode(bytes);
}

export async function readRegistryAssetBytes(
  c: AppContext,
  relPath: string
): Promise<Uint8Array | null> {
  if (c.env?.ASSETS) {
    const assetUrl = new URL(`/_r/${relPath}`, c.req.url);
    const res = await c.env.ASSETS.fetch(new Request(assetUrl.toString()));
    if (!res.ok) return null;
    return new Uint8Array(await res.arrayBuffer());
  }

  // Test-only Node fs fallback; dead-code eliminated in production Vite/Cloudflare Worker builds.
  if (import.meta.env?.VITEST) {
    const [fsMod, pathMod] = await Promise.all([import("node:fs"), import("node:path")]);
    const registryRoot = pathMod.resolve(process.cwd(), "apps/web/public/_r");
    const candidate = pathMod.resolve(registryRoot, relPath);
    if (!candidate.startsWith(`${registryRoot}/`) || !fsMod.existsSync(candidate)) {
      return null;
    }
    const buf = fsMod.readFileSync(candidate);
    return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
  }

  return null;
}

export async function readRegistryAssetText(
  c: AppContext,
  relPath: string
): Promise<string | null> {
  const bytes = await readRegistryAssetBytes(c, relPath);
  if (!bytes) return null;
  return new TextDecoder().decode(bytes);
}

export async function renderSystemThemeCss(
  c: AppContext,
  slug: string,
  format: "tailwind-v4" | "shadcn",
  includeCjk: boolean
): Promise<string | null> {
  const staticFile = format === "tailwind-v4" ? "tailwind-v4.css" : "shadcn-theme.css";
  if (!includeCjk) {
    const prebuilt = await readPackAssetText(c, `${slug}/${staticFile}`);
    if (prebuilt) return prebuilt;
  }

  const [packJson, tokensCss] = await Promise.all([
    readPackAssetText(c, `${slug}/pack.json`),
    readPackAssetText(c, `${slug}/tokens.css`),
  ]);
  if (!packJson || !tokensCss) return null;

  const manifest = JSON.parse(packJson) as SystemManifest;
  return format === "tailwind-v4"
    ? buildTailwindV4ThemeCss({ manifest, tokensCss }, { includeCjk })
    : buildShadcnCssVariables({ manifest, tokensCss }, { includeCjk });
}

export const TONE_NATIVE_FILE_BY_FORMAT: Record<NativeTokenFormat, string> = {
  swiftui: "ToneTokens.swift",
  compose: "ToneTheme.kt",
  miniprogram: "tone.wxss",
};

export const UNIVERSAL_NATIVE_FILE_BY_FORMAT: Record<NativeTokenFormat, string> = {
  swiftui: "Tokens.swift",
  compose: "Theme.kt",
  miniprogram: "tokens.wxss",
};

export function resolveNativeFormatFromFile(
  slug: string,
  file: string
): NativeTokenFormat | undefined {
  if (file === "Tokens.swift" || (slug === "tone" && file === "ToneTokens.swift")) {
    return "swiftui";
  }
  if (file === "Theme.kt" || (slug === "tone" && file === "ToneTheme.kt")) {
    return "compose";
  }
  if (file === "tokens.wxss" || (slug === "tone" && file === "tone.wxss")) {
    return "miniprogram";
  }
  return undefined;
}

function buildNormalizedNativeCssInput(manifest: SystemManifest, tokensCss: string): string {
  if (manifest.slug === "tone") {
    return tokensCss;
  }
  const extracted = extractBrandTokens({ manifest, tokensCss });
  const { light, dark, radii } = extracted;

  const modeLines = (palette: typeof light) =>
    [
      `  --tone-bg: ${palette.background};`,
      `  --tone-bg-surface: ${palette.card};`,
      `  --tone-bg-card: ${palette.card};`,
      `  --tone-bg-sidebar: ${palette.sidebar};`,
      `  --tone-bg-subtle: ${palette.muted};`,
      `  --tone-bg-muted: ${palette.muted};`,
      `  --tone-bg-elevated: ${palette.popover};`,
      `  --tone-bg-popover: ${palette.popover};`,
      `  --tone-ink: ${palette.foreground};`,
      `  --tone-ink-secondary: ${palette.foreground};`,
      `  --tone-ink-muted: ${palette.mutedForeground};`,
      `  --tone-primary: ${palette.primary};`,
      `  --tone-ink-on-primary: ${palette.primaryForeground};`,
      `  --tone-secondary: ${palette.secondary};`,
      `  --tone-ink-on-secondary: ${palette.secondaryForeground};`,
      `  --tone-accent: ${palette.accent};`,
      `  --tone-accent-ink: ${palette.accentForeground};`,
      `  --tone-border: ${palette.border};`,
      `  --tone-border-strong: ${palette.borderStrong};`,
      `  --tone-ring: ${palette.ring};`,
      `  --tone-danger: ${palette.destructive};`,
      `  --tone-danger-solid: ${palette.destructive};`,
      `  --tone-ink-on-danger: ${palette.destructiveForeground};`,
      ...(palette.success ? [`  --tone-success: ${palette.success};`] : []),
      ...(palette.warning ? [`  --tone-warning: ${palette.warning};`] : []),
      `  --tone-chart-1: ${palette.charts[0]};`,
      `  --tone-chart-2: ${palette.charts[1]};`,
      `  --tone-chart-3: ${palette.charts[2]};`,
      `  --tone-chart-4: ${palette.charts[3]};`,
      `  --tone-chart-5: ${palette.charts[4]};`,
    ].join("\n");

  const radiiLines = [
    `  --tone-radius-xs: ${radii.sm};`,
    `  --tone-radius-sm: ${radii.sm};`,
    `  --tone-radius-md: ${radii.md};`,
    `  --tone-radius-lg: ${radii.lg};`,
    `  --tone-radius-xl: ${radii.xl};`,
    `  --tone-radius-2xl: ${radii.card};`,
    `  --tone-radius-pill: ${radii.pill};`,
  ].join("\n");

  return `${tokensCss}\n\n:root {\n${modeLines(light)}\n${radiiLines}\n}\n\n.dark {\n${modeLines(dark)}\n}\n`;
}

export async function renderSystemNativeTokens(
  c: AppContext,
  slug: string,
  format: NativeTokenFormat
): Promise<string | null> {
  if (slug === "tone") {
    const prebuilt = await readRegistryAssetText(
      c,
      `tone/native/${TONE_NATIVE_FILE_BY_FORMAT[format]}`
    );
    if (prebuilt) return prebuilt;
  }

  const [packJson, tokensCss] = await Promise.all([
    readPackAssetText(c, `${slug}/pack.json`),
    readPackAssetText(c, `${slug}/tokens.css`),
  ]);
  if (!packJson || !tokensCss) return null;

  const manifest = JSON.parse(packJson) as SystemManifest;
  const normalizedCss = buildNormalizedNativeCssInput(manifest, tokensCss);
  const meta = { name: manifest.name.en };

  if (format === "swiftui") {
    return exportSwiftUI(normalizedCss, meta);
  }
  if (format === "compose") {
    return exportCompose(normalizedCss, meta);
  }
  return exportMiniProgram(normalizedCss, meta);
}

export function filterSystems(params: {
  q?: string;
  kind?: string;
  mode?: string;
  category?: string;
  cluster?: string;
}): SystemManifestIndexEntry[] {
  const qTokens = (params.q ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  const kind = params.kind?.trim().toLowerCase();
  const mode = params.mode?.trim().toLowerCase();
  const category = params.category?.trim().toLowerCase();
  const cluster = params.cluster?.trim().toLowerCase();

  return tonenoteManifestIndex.systems.filter((s) => {
    if (kind && kind !== "all" && s.kind !== kind) return false;
    if (mode && mode !== "all") {
      if (mode !== "light" && mode !== "dark") return false;
      if (!s.supportsModes.includes(mode) && s.defaultMode !== mode) return false;
    }
    if (category && category !== "all" && s.category.toLowerCase() !== category) return false;
    const systemCluster = getSystemCluster(s);
    if (cluster && cluster !== "all" && systemCluster !== cluster) return false;
    if (qTokens.length > 0) {
      const haystack = [
        s.slug,
        s.id,
        s.name.zh,
        s.name.en,
        s.shortTag?.zh ?? "",
        s.shortTag?.en ?? "",
        s.tagline.zh,
        s.tagline.en,
        s.category,
        systemCluster ?? "",
        s.kind,
        ...(s.tags ?? []),
        s.openSource?.spdx ?? "",
        s.openSource?.repoUrl ?? "",
        s.openSource?.relationship ?? "",
        s.openSource?.tokenSource ?? "",
        ...(s.references?.map((r) => `${r.label} ${r.kind} ${r.spdx ?? ""}`) ?? []),
        ...s.signatureTraits.zh,
        ...s.signatureTraits.en,
      ]
        .join(" ")
        .toLowerCase();
      if (!qTokens.every((t) => haystack.includes(t))) return false;
    }
    return true;
  });
}
