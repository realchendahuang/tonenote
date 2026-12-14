import {
  appendCjkRulesToCss,
  buildShadcnCssVariables,
  deriveToneOklchTheme,
  extractBrandTokens,
  resolveToneFontPreset,
  TONE_UI_VERSION,
  type ModePalette,
  type SystemManifest,
} from "@tonenote/core";
import { Hono } from "hono";
import {
  baseHeaders,
  buildEtag,
  checkNotModified,
  findSystem,
  getSystemCluster,
  isCjkEnabled,
  PACK_CACHE_CONTROL,
  readPackAssetText,
  readRegistryAssetText,
  renderSystemNativeTokens,
  resolveAllowedOrigin,
  resolveNativeFormatFromFile,
  securityHeaders,
  type Bindings,
} from "../lib/shared.ts";

const LEGACY_NATIVE_REDIRECT_MAP: Record<string, string> = {
  "DahuangTokens.swift": "ToneTokens.swift",
  "DahuangTheme.kt": "ToneTheme.kt",
  "dahuang.wxss": "tone.wxss",
};

function mapPaletteToShadcnCssVars(
  palette: ModePalette,
  radiusBase?: string
): Record<string, string> {
  return {
    background: palette.background,
    foreground: palette.foreground,
    card: palette.card,
    "card-foreground": palette.cardForeground,
    popover: palette.popover,
    "popover-foreground": palette.popoverForeground,
    primary: palette.primary,
    "primary-foreground": palette.primaryForeground,
    secondary: palette.secondary,
    "secondary-foreground": palette.secondaryForeground,
    muted: palette.muted,
    "muted-foreground": palette.mutedForeground,
    accent: palette.accent,
    "accent-foreground": palette.accentForeground,
    destructive: palette.destructive,
    "destructive-foreground": palette.destructiveForeground,
    border: palette.border,
    input: palette.input,
    ring: palette.ring,
    "chart-1": palette.charts[0],
    "chart-2": palette.charts[1],
    "chart-3": palette.charts[2],
    "chart-4": palette.charts[3],
    "chart-5": palette.charts[4],
    sidebar: palette.sidebar,
    "sidebar-foreground": palette.sidebarForeground,
    "sidebar-primary": palette.sidebarPrimary,
    "sidebar-primary-foreground": palette.sidebarPrimaryForeground,
    "sidebar-accent": palette.sidebarAccent,
    "sidebar-accent-foreground": palette.sidebarAccentForeground,
    "sidebar-border": palette.sidebarBorder,
    "sidebar-ring": palette.sidebarRing,
    ...(radiusBase ? { radius: radiusBase } : {}),
  };
}

export const registryRouter = new Hono<{ Bindings: Bindings }>();

registryRouter.get("/dahuang/*", (c) => {
  const url = new URL(c.req.url);
  let rest = url.pathname.slice("/r/dahuang".length) || "/";
  for (const [legacyFile, nextFile] of Object.entries(LEGACY_NATIVE_REDIRECT_MAP)) {
    if (rest.endsWith(`/${legacyFile}`)) {
      rest = `${rest.slice(0, -legacyFile.length)}${nextFile}`;
      break;
    }
  }
  return c.redirect(`/r/tone${rest}${url.search}`, 301);
});

// Dynamic Tone UI Curated Font Preset Route (?preset=misans|harmony|oppo|system)
const GITHUB_FONTS_RELEASE_BASE =
  "https://github.com/realchendahuang/tonenote/releases/download/fonts-v1";

registryRouter.get("/tone/fonts.json", (c) => {
  const url = new URL(c.req.url);
  const origin = resolveAllowedOrigin(url);
  const preset = resolveToneFontPreset(c.req.query("preset"));

  const etag = buildEtag(`r-tone-fonts-v2-${preset.id}-${origin}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const deps = [
    "@fontsource-variable/instrument-sans",
    "inter-ui",
    ...(preset.npmPackage ? [preset.npmPackage] : []),
    "@ibm/plex-mono",
  ];
  const cjkImport = preset.npmPackage ? `@import "${preset.npmPackage}/wght.css";` : null;
  const cjkArchiveUrl =
    preset.id === "system"
      ? null
      : `${GITHUB_FONTS_RELEASE_BASE}/tone-fonts-cjk-${preset.id}.tar.gz`;
  const latinArchiveUrl = `${GITHUB_FONTS_RELEASE_BASE}/tone-fonts-latin-mono.tar.gz`;
  const attributionLine = preset.attribution
    ? ` * - CJK Preset: ${preset.sourceName} (${preset.attribution} · ${preset.license})`
    : ` * - CJK Preset: ${preset.sourceName} (0 KB CJK WebFont; relies on native OS fonts)`;
  const cssContent = [
    "/* ==========================================================================",
    ` * Tone UI Self-Hosted Bilingual Fonts (${preset.labelEn} Preset)`,
    " * - Bundled locally inside your own app via npm (zero external CDN / zero hotlinking)",
    attributionLine,
    ` * - Packages: ${deps.join(", ")}`,
    ` * - Offline / Non-npm fallback: ${latinArchiveUrl}${cjkArchiveUrl ? ` + ${cjkArchiveUrl}` : ""}`,
    " * ========================================================================== */",
    '@import "@fontsource-variable/instrument-sans/wght.css";',
    '@import "@fontsource-variable/instrument-sans/wght-italic.css";',
    '@import "inter-ui/inter-variable.css";',
    ...(cjkImport ? [cjkImport] : []),
    '@import "@ibm/plex-mono/css/ibm-plex-mono-default.min.css";',
    "",
  ].join("\n");

  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "fonts",
    type: "registry:style",
    title: `Tone UI Self-Hosted Bilingual Fonts (${preset.labelEn})`,
    description: `Installs Tone UI's curated cross-OS font stack (${preset.sourceName} + Instrument Sans + Inter v4.1 opsz + IBM Plex Mono) locally via npm (or via GitHub Releases fonts-v1 offline tarballs for static HTML / non-npm apps).`,
    dependencies: deps,
    registryDependencies: [`${origin}/r/tone/base.json`],
    files: [
      {
        path: "styles/tone-fonts.css",
        type: "registry:file",
        target: "src/styles/tone-fonts.css",
        content: cssContent,
      },
    ],
    docs: `Import "./styles/tone-fonts.css" once in your root layout. Switch CJK preset anytime via ?preset=misans|harmony|oppo|system. For static HTML / non-npm / offline fallback, extract ${latinArchiveUrl}${cjkArchiveUrl ? ` and ${cjkArchiveUrl}` : ""} into public/fonts/.${preset.attribution ? ` Attribution: ${preset.sourceName} by ${preset.attribution}.` : ""}`,
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      preset: preset.id,
      cjkSource: preset.sourceName,
      cjkPackage: preset.npmPackage,
      offlineArchives: {
        releaseTag: "fonts-v1",
        latinMono: latinArchiveUrl,
        cjk: cjkArchiveUrl,
        checksums: `${GITHUB_FONTS_RELEASE_BASE}/SHA256SUMS.txt`,
      },
    },
  };

  return c.body(
    `${JSON.stringify(payload, null, 2)}\n`,
    200,
    baseHeaders("application/json; charset=utf-8", etag, PACK_CACHE_CONTROL)
  );
});

// Dynamic Tone UI OKLCH Theme Override Route (curated presets + arbitrary #RRGGBB hex + curated font presets)
registryRouter.get("/tone/theme.json", (c) => {
  const url = new URL(c.req.url);
  const origin = resolveAllowedOrigin(url);

  const rawAccent = c.req.query("accent")?.trim() || "obsidian";
  const rawCanvas = c.req.query("canvas")?.trim().toLowerCase();
  const canvas =
    rawCanvas === "sand" ||
    rawCanvas === "neutral" ||
    rawCanvas === "slate" ||
    rawCanvas === "paper"
      ? rawCanvas
      : "sand";
  const fontPreset = resolveToneFontPreset(c.req.query("font"));
  const derived = deriveToneOklchTheme({ accent: rawAccent, canvas, font: fontPreset.id });

  const etag = buildEtag(
    `r-tone-theme-${derived.accentHex}-${derived.canvasId}-${derived.fontId}-${origin}`
  );
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const registryDeps = [`${origin}/r/tone/base.json`];
  if (fontPreset.id !== "misans") {
    registryDeps.push(`${origin}/r/tone/fonts.json?preset=${fontPreset.id}`);
  }

  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "tone-theme",
    type: "registry:style",
    title: `Tone UI Theme (${derived.presetId ?? derived.accentHex} · ${derived.canvasId} · ${fontPreset.labelEn})`,
    description: `Dynamic Tone UI OKLCH theme override with ${derived.canvasId} neutral ground, ${fontPreset.sourceName} typography, family-harmonized semantics, and locked Apple G² corners (WCAG 2.1 + APCA verified): accent=${derived.accentHex}.`,
    dependencies: [],
    registryDependencies: registryDeps,
    cssVars: {
      light: {
        background: derived.lightVars["--tone-bg"],
        foreground: derived.lightVars["--tone-ink"],
        card: derived.lightVars["--tone-bg-surface"],
        "card-foreground": derived.lightVars["--tone-ink"],
        popover: derived.lightVars["--tone-bg-popover"],
        "popover-foreground": derived.lightVars["--tone-ink"],
        primary: derived.lightVars["--tone-primary"],
        "primary-foreground": derived.lightVars["--tone-ink-on-primary"],
        secondary: derived.lightVars["--tone-bg-subtle"],
        "secondary-foreground": derived.lightVars["--tone-ink"],
        muted: derived.lightVars["--tone-bg-subtle"],
        "muted-foreground": derived.lightVars["--tone-ink-muted"],
        accent: derived.lightVars["--tone-accent"],
        "accent-foreground": derived.lightVars["--tone-ink-on-accent"],
        destructive: derived.lightVars["--tone-danger"],
        "destructive-foreground": "#ffffff",
        border: derived.lightVars["--tone-border"],
        input: derived.lightVars["--tone-border-strong"],
        ring: derived.lightVars["--tone-ring"],
        radius: derived.lightVars["--tone-radius-md"],
      },
      dark: {
        background: derived.darkVars["--tone-bg"],
        foreground: derived.darkVars["--tone-ink"],
        card: derived.darkVars["--tone-bg-surface"],
        "card-foreground": derived.darkVars["--tone-ink"],
        popover: derived.darkVars["--tone-bg-popover"],
        "popover-foreground": derived.darkVars["--tone-ink"],
        primary: derived.darkVars["--tone-primary"],
        "primary-foreground": derived.darkVars["--tone-ink-on-primary"],
        secondary: derived.darkVars["--tone-bg-stage"],
        "secondary-foreground": derived.darkVars["--tone-ink"],
        muted: derived.darkVars["--tone-bg-stage"],
        "muted-foreground": derived.darkVars["--tone-ink-muted"],
        accent: derived.darkVars["--tone-accent"],
        "accent-foreground": derived.darkVars["--tone-ink-on-accent"],
        destructive: derived.darkVars["--tone-danger"],
        "destructive-foreground": "#ffffff",
        border: derived.darkVars["--tone-border"],
        input: derived.darkVars["--tone-border-strong"],
        ring: derived.darkVars["--tone-ring"],
      },
    },
    files: [
      {
        path: "styles/tone-theme-override.css",
        type: "registry:file",
        target: "src/styles/tone-theme-override.css",
        content: `${derived.css}\n`,
      },
    ],
    docs: 'Import "./styles/tone-theme-override.css" right after "./styles/tone-tokens.css". Supports 82 curated presets (?accent=...) across 6 systems, 4 canvas grounds (?canvas=sand|neutral|slate|paper), 4 curated font presets (?font=misans|harmony|oppo|system), or any custom HEX (?accent=%23e54d2e).',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      accentHex: derived.accentHex,
      canvasId: derived.canvasId,
      fontId: derived.fontId,
      familyId: derived.familyId,
      presetId: derived.presetId,
      semanticCollision: derived.semanticCollision,
      wcag: derived.wcag,
      apca: derived.apca,
    },
  };

  return c.body(
    `${JSON.stringify(payload, null, 2)}\n`,
    200,
    baseHeaders("application/json; charset=utf-8", etag, PACK_CACHE_CONTROL)
  );
});

// Universal shadcn v3 Theme Registry for installed system packs
registryRouter.get("/:slug/theme.json", async (c) => {
  const slug = c.req.param("slug");
  const system = findSystem(slug);
  if (!system) {
    return c.json(
      { error: "Design system theme registry not found", slug },
      404,
      securityHeaders()
    );
  }

  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`r-${system.slug}-theme-${includeCjk ? "cjk" : "base"}-${origin}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const [packJson, tokensCss] = await Promise.all([
    readPackAssetText(c, `${system.slug}/pack.json`),
    readPackAssetText(c, `${system.slug}/tokens.css`),
  ]);
  if (!packJson || !tokensCss) {
    return c.json(
      { error: "Design system token files unavailable", slug: system.slug },
      404,
      securityHeaders()
    );
  }

  const manifest = JSON.parse(packJson) as SystemManifest;
  const extracted = extractBrandTokens({ manifest, tokensCss }, { includeCjk });
  const shadcnCss = buildShadcnCssVariables({ manifest, tokensCss }, { includeCjk });
  const tokensCssContent = appendCjkRulesToCss(tokensCss, includeCjk);
  const cluster = getSystemCluster(system);
  const cjkSuffix = includeCjk ? "?cjk=1" : "";

  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: `${system.slug}-theme`,
    type: "registry:style",
    title: `${manifest.name.en} Theme`,
    description: `${manifest.tagline.en} — ${manifest.tagline.zh}`,
    dependencies: [],
    cssVars: {
      light: mapPaletteToShadcnCssVars(extracted.light, extracted.radii.base),
      dark: mapPaletteToShadcnCssVars(extracted.dark),
    },
    files: [
      {
        path: `styles/${system.slug}-tokens.css`,
        type: "registry:file",
        target: `src/styles/${system.slug}-tokens.css`,
        content: tokensCssContent,
      },
      {
        path: `styles/${system.slug}-shadcn.css`,
        type: "registry:file",
        target: `src/styles/${system.slug}-shadcn.css`,
        content: shadcnCss,
      },
    ],
    docs: `Import "./styles/${system.slug}-shadcn.css" and "./styles/${system.slug}-tokens.css" in your root stylesheet. Full AI context pack: ${origin}/packs/${system.slug}/SKILL.md${cjkSuffix}`,
    meta: {
      id: system.id,
      slug: system.slug,
      kind: system.kind,
      category: system.category,
      ...(cluster ? { cluster } : {}),
      defaultMode: system.defaultMode,
      supportsModes: system.supportsModes,
      cjk: includeCjk,
      skillUrl: `${origin}/packs/${system.slug}/SKILL.md${cjkSuffix}`,
    },
  };

  return c.body(
    `${JSON.stringify(payload, null, 2)}\n`,
    200,
    baseHeaders("application/json; charset=utf-8", etag, PACK_CACHE_CONTROL)
  );
});

registryRouter.get("/:slug/docs/:file", async (c) => {
  const slug = c.req.param("slug");
  const file = c.req.param("file");
  if (!/^[a-z0-9-]+$/.test(slug) || !/^[a-z0-9_-]+\.md$/i.test(file)) {
    return c.json({ error: "Invalid component doc path" }, 404, securityHeaders());
  }

  const etag = buildEtag(`r-${slug}-docs-${file}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readRegistryAssetText(c, `${slug}/docs/${file}`);
  if (!text) {
    return c.json({ error: "Component doc not found", slug, file }, 404, securityHeaders());
  }

  return c.body(text, 200, baseHeaders("text/markdown; charset=utf-8", etag, PACK_CACHE_CONTROL));
});

registryRouter.get("/:slug/native/:file", async (c) => {
  const slug = c.req.param("slug");
  const file = c.req.param("file");
  if (
    !/^[a-z0-9-]+$/.test(slug) ||
    !/^[a-zA-Z0-9_-]+\.(?:swift|kt|wxss|css|json|txt)$/.test(file)
  ) {
    return c.json({ error: "Invalid native token resource path" }, 404, securityHeaders());
  }

  const etag = buildEtag(`r-${slug}-native-${file}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  let text = await readRegistryAssetText(c, `${slug}/native/${file}`);
  if (!text) {
    const system = findSystem(slug);
    const nativeFormat = system ? resolveNativeFormatFromFile(system.slug, file) : undefined;
    if (system && nativeFormat) {
      text = await renderSystemNativeTokens(c, system.slug, nativeFormat);
    }
  }
  if (!text) {
    return c.json({ error: "Native token file not found", slug, file }, 404, securityHeaders());
  }

  const contentType = file.toLowerCase().endsWith(".json")
    ? "application/json; charset=utf-8"
    : "text/plain; charset=utf-8";
  return c.body(text, 200, baseHeaders(contentType, etag, PACK_CACHE_CONTROL));
});

registryRouter.get("/:slug/:file", async (c) => {
  const slug = c.req.param("slug");
  const file = c.req.param("file");
  if (!/^[a-z0-9-]+$/.test(slug) || !/^[a-z0-9_-]+\.(?:json|txt)$/i.test(file)) {
    return c.json({ error: "Invalid registry resource path" }, 404, securityHeaders());
  }

  const etag = buildEtag(`r-${slug}-${file}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readRegistryAssetText(c, `${slug}/${file}`);
  if (!text) {
    return c.json({ error: "Registry item not found", slug, file }, 404, securityHeaders());
  }

  const contentType = file.toLowerCase().endsWith(".json")
    ? "application/json; charset=utf-8"
    : "text/plain; charset=utf-8";
  return c.body(text, 200, baseHeaders(contentType, etag, PACK_CACHE_CONTROL));
});

registryRouter.all("/*", (c) =>
  c.json(
    { error: "Registry resource not found", path: new URL(c.req.url).pathname },
    404,
    securityHeaders()
  )
);
