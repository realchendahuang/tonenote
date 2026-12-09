import {
  appendCjkRulesToCss,
  buildShadcnCssVariables,
  deriveToneOklchTheme,
  extractBrandTokens,
  TONE_UI_VERSION,
  type ModePalette,
  type SystemManifest,
  type ToneCanvasTintKnob,
  type ToneDensityKnob,
  type ToneFontSizeKnob,
  type ToneMotionKnob,
  type ToneRadiusKnob,
  type ToneSurfaceKnob,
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

// Dynamic Tone UI OKLCH Theme Override Route (curated presets + arbitrary #RRGGBB hex)
registryRouter.get("/tone/theme.json", (c) => {
  const url = new URL(c.req.url);
  const origin = resolveAllowedOrigin(url);

  const rawAccent = c.req.query("accent")?.trim() || "terracotta";
  const rawTint = c.req.query("tint")?.trim() as ToneCanvasTintKnob | undefined;
  const rawRadius = c.req.query("radius")?.trim() as ToneRadiusKnob | undefined;
  const rawSurface = c.req.query("surface")?.trim() as ToneSurfaceKnob | "liquid-glass" | undefined;
  const rawDensity = c.req.query("density")?.trim();
  const mappedDensity: ToneDensityKnob | undefined =
    rawDensity === "compact" || rawDensity === "micro"
      ? "compact"
      : rawDensity === "spacious"
        ? "spacious"
        : "default";
  const rawMotion = c.req.query("motion")?.trim() as ToneMotionKnob | undefined;
  const rawFontSize = c.req.query("fontSize")?.trim() as ToneFontSizeKnob | undefined;

  const derived = deriveToneOklchTheme({
    accent: rawAccent,
    tint: rawTint,
    radius: rawRadius,
    surface: rawSurface === "solid" ? "solid" : "glass",
    density: mappedDensity,
    motion: rawMotion,
    fontSize: rawFontSize,
  });

  const etag = buildEtag(
    `r-tone-theme-${derived.accentHex}-${derived.tint}-${derived.radius}-${derived.density}-${derived.surface}-${derived.motion}-${derived.fontSize}-${origin}`
  );
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "tone-theme",
    type: "registry:style",
    title: `Tone UI OKLCH Theme (${derived.presetId ?? derived.accentHex} · ${derived.tint} · ${derived.radius})`,
    description: `Dynamic Tone UI OKLCH theme override (architectural neutral canvas, pure CSS refined glass overlays, WCAG 2.1 AA verified light & dark tokens): accent=${derived.accentHex}, tint=${derived.tint}, radius=${derived.radius}, surface=${derived.surface}, density=${derived.density}, motion=${derived.motion}.`,
    dependencies: [],
    registryDependencies: [`${origin}/r/tone/base.json`],
    cssVars: {
      light: {
        background: derived.lightVars["--tone-bg"],
        foreground: "#1a1a17",
        card: derived.lightVars["--tone-bg-surface"],
        "card-foreground": "#1a1a17",
        popover: derived.lightVars["--tone-bg-surface"],
        "popover-foreground": "#1a1a17",
        primary: "#1a1a17",
        "primary-foreground": "#fdfdfc",
        secondary: derived.lightVars["--tone-bg-subtle"],
        "secondary-foreground": "#1a1a17",
        muted: derived.lightVars["--tone-bg-subtle"],
        "muted-foreground": "#65645f",
        accent: derived.lightVars["--tone-accent"],
        "accent-foreground": derived.lightVars["--tone-ink-on-accent"],
        destructive: "#af3029",
        "destructive-foreground": "#ffffff",
        border: "#e3e3e0",
        input: "#d8d8d3",
        ring: derived.lightVars["--tone-ring"],
        radius: derived.lightVars["--tone-radius-md"],
      },
      dark: {
        background: derived.darkVars["--tone-bg"],
        foreground: "#f0f0ec",
        card: derived.darkVars["--tone-bg-surface"],
        "card-foreground": "#f0f0ec",
        popover: derived.darkVars["--tone-bg-elevated"],
        "popover-foreground": "#f0f0ec",
        primary: "#f0f0ec",
        "primary-foreground": "#111110",
        secondary: "#222220",
        "secondary-foreground": "#f0f0ec",
        muted: "#222220",
        "muted-foreground": "#a8a69e",
        accent: derived.darkVars["--tone-accent"],
        "accent-foreground": derived.darkVars["--tone-ink-on-accent"],
        destructive: "#dc6054",
        "destructive-foreground": "#111110",
        border: "#2e2d2a",
        input: "#3e3d39",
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
    docs: 'Import "./styles/tone-theme-override.css" right after "./styles/tone-tokens.css". Supports custom HEX accents (?accent=%23D95D39), neutral tint (?tint=pure|subtle|warm), radius (?radius=sharp|balanced|soft), and surface (?surface=glass|solid).',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      accentHex: derived.accentHex,
      presetId: derived.presetId,
      wcag: derived.wcag,
      knobs: {
        accent: derived.presetId ?? derived.accentHex,
        tint: derived.tint,
        radius: derived.radius,
        density: derived.density,
        surface: derived.surface,
        motion: derived.motion,
        fontSize: derived.fontSize,
      },
      dataAttributes: derived.htmlAttributes,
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
