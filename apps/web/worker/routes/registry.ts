import {
  appendCjkRulesToCss,
  buildShadcnCssVariables,
  extractBrandTokens,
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

// NOTE(integrator): swap to TONE_UI_VERSION from "@tonenote/core" after core-architect merges.
const TONE_UI_REGISTRY_VERSION = "11.0.0" as const;

type ToneAccentKnob = "blue" | "emerald" | "violet" | "amber" | "rose" | "mono";
type ToneRadiusKnob = "sharp" | "balanced" | "soft";
type ToneDensityKnob = "micro" | "compact" | "comfortable" | "spacious";
type ToneSurfaceKnob = "crisp" | "soft-canvas" | "hairline-shadow" | "liquid-glass";
type ToneMotionKnob = "instant" | "crisp" | "fluid";

interface ToneAccentModeSpec {
  accent: string;
  hover: string;
  ink: string;
  soft: string;
  border: string;
  ring: string;
  fg: string;
}

const TONE_ACCENT_PRESETS: Record<
  ToneAccentKnob,
  { light: ToneAccentModeSpec; dark: ToneAccentModeSpec }
> = {
  blue: {
    light: {
      accent: "#0b7fff",
      hover: "#0066dd",
      ink: "#0066dd",
      soft: "#eff6ff",
      border: "#bfdbfe",
      ring: "rgba(11, 127, 255, 0.28)",
      fg: "#ffffff",
    },
    dark: {
      accent: "#4099ff",
      hover: "#60aaff",
      ink: "#7dc0ff",
      soft: "rgba(64, 153, 255, 0.14)",
      border: "rgba(64, 153, 255, 0.3)",
      ring: "rgba(64, 153, 255, 0.35)",
      fg: "#09090b",
    },
  },
  emerald: {
    light: {
      accent: "#059669",
      hover: "#047857",
      ink: "#047857",
      soft: "#ecfdf5",
      border: "#a7f3d0",
      ring: "rgba(5, 150, 105, 0.28)",
      fg: "#ffffff",
    },
    dark: {
      accent: "#34d399",
      hover: "#6ee7b7",
      ink: "#6ee7b7",
      soft: "rgba(52, 211, 153, 0.14)",
      border: "rgba(52, 211, 153, 0.3)",
      ring: "rgba(52, 211, 153, 0.35)",
      fg: "#09090b",
    },
  },
  violet: {
    light: {
      accent: "#7c3aed",
      hover: "#6d28d9",
      ink: "#6d28d9",
      soft: "#f5f3ff",
      border: "#ddd6fe",
      ring: "rgba(124, 58, 237, 0.28)",
      fg: "#ffffff",
    },
    dark: {
      accent: "#a78bfa",
      hover: "#c4b5fd",
      ink: "#c4b5fd",
      soft: "rgba(167, 139, 250, 0.14)",
      border: "rgba(167, 139, 250, 0.3)",
      ring: "rgba(167, 139, 250, 0.35)",
      fg: "#09090b",
    },
  },
  amber: {
    light: {
      accent: "#d97706",
      hover: "#b45309",
      ink: "#b45309",
      soft: "#fffbeb",
      border: "#fde68a",
      ring: "rgba(217, 119, 6, 0.28)",
      fg: "#ffffff",
    },
    dark: {
      accent: "#fbbf24",
      hover: "#fcd34d",
      ink: "#fcd34d",
      soft: "rgba(251, 191, 36, 0.14)",
      border: "rgba(251, 191, 36, 0.3)",
      ring: "rgba(251, 191, 36, 0.35)",
      fg: "#09090b",
    },
  },
  rose: {
    light: {
      accent: "#e11d48",
      hover: "#be123c",
      ink: "#be123c",
      soft: "#fff1f2",
      border: "#fecdd3",
      ring: "rgba(225, 29, 72, 0.28)",
      fg: "#ffffff",
    },
    dark: {
      accent: "#fb7185",
      hover: "#fda4af",
      ink: "#fda4af",
      soft: "rgba(251, 113, 133, 0.14)",
      border: "rgba(251, 113, 133, 0.3)",
      ring: "rgba(251, 113, 133, 0.35)",
      fg: "#09090b",
    },
  },
  mono: {
    light: {
      accent: "#09090b",
      hover: "#27272a",
      ink: "#09090b",
      soft: "#f4f4f5",
      border: "#d4d4d8",
      ring: "rgba(9, 9, 11, 0.22)",
      fg: "#ffffff",
    },
    dark: {
      accent: "#fafafa",
      hover: "#e4e4e7",
      ink: "#fafafa",
      soft: "rgba(255, 255, 255, 0.1)",
      border: "rgba(255, 255, 255, 0.22)",
      ring: "rgba(255, 255, 255, 0.28)",
      fg: "#09090b",
    },
  },
};

const TONE_RADIUS_PRESETS: Record<
  ToneRadiusKnob,
  { xs: string; sm: string; md: string; lg: string; xl: string; x2l: string; base: string }
> = {
  sharp: { xs: "2px", sm: "4px", md: "4px", lg: "6px", xl: "8px", x2l: "10px", base: "4px" },
  balanced: { xs: "4px", sm: "6px", md: "8px", lg: "10px", xl: "12px", x2l: "16px", base: "8px" },
  soft: { xs: "6px", sm: "8px", md: "10px", lg: "14px", xl: "16px", x2l: "20px", base: "10px" },
};

const TONE_DENSITY_PRESETS: Record<
  ToneDensityKnob,
  { rowPy: string; cardP: string; controlH: string; fontSize: string }
> = {
  micro: { rowPy: "4px", cardP: "10px", controlH: "26px", fontSize: "13px" },
  compact: { rowPy: "6px", cardP: "14px", controlH: "30px", fontSize: "13px" },
  comfortable: { rowPy: "10px", cardP: "20px", controlH: "36px", fontSize: "14px" },
  spacious: { rowPy: "14px", cardP: "24px", controlH: "40px", fontSize: "15px" },
};

const TONE_SURFACE_PRESETS: Record<
  ToneSurfaceKnob,
  {
    light: { bg: string; card: string; sidebar: string; shadowXs: string };
    dark: { bg: string; card: string; sidebar: string; shadowXs: string };
  }
> = {
  crisp: {
    light: {
      bg: "#ffffff",
      card: "#ffffff",
      sidebar: "#ffffff",
      shadowXs: "0 1px 2px rgba(0, 0, 0, 0.04)",
    },
    dark: {
      bg: "#09090b",
      card: "#111113",
      sidebar: "#09090b",
      shadowXs: "0 1px 2px rgba(0, 0, 0, 0.36)",
    },
  },
  "soft-canvas": {
    light: {
      bg: "#fafafa",
      card: "#ffffff",
      sidebar: "#fafafa",
      shadowXs: "0 1px 2px rgba(0, 0, 0, 0.03)",
    },
    dark: {
      bg: "#09090b",
      card: "#131316",
      sidebar: "#0c0c0e",
      shadowXs: "0 1px 2px rgba(0, 0, 0, 0.4)",
    },
  },
  "hairline-shadow": {
    light: {
      bg: "#ffffff",
      card: "#ffffff",
      sidebar: "#ffffff",
      shadowXs: "0 1px 3px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(9, 9, 11, 0.04)",
    },
    dark: {
      bg: "#09090b",
      card: "#111113",
      sidebar: "#09090b",
      shadowXs: "0 2px 6px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
    },
  },
  "liquid-glass": {
    light: {
      bg: "#ffffff",
      card: "#ffffff",
      sidebar: "#ffffff",
      shadowXs: "0 1px 2px rgba(9, 9, 11, 0.04)",
    },
    dark: {
      bg: "#09090b",
      card: "#111113",
      sidebar: "#09090b",
      shadowXs: "0 1px 2px rgba(0, 0, 0, 0.36)",
    },
  },
};

const TONE_MOTION_PRESETS: Record<
  ToneMotionKnob,
  {
    instant: string;
    micro: string;
    control: string;
    surface: string;
    sheet: string;
    spring: string;
  }
> = {
  instant: {
    instant: "0ms",
    micro: "40ms",
    control: "75ms",
    surface: "100ms",
    sheet: "140ms",
    spring: "160ms",
  },
  crisp: {
    instant: "60ms",
    micro: "90ms",
    control: "130ms",
    surface: "180ms",
    sheet: "240ms",
    spring: "260ms",
  },
  fluid: {
    instant: "75ms",
    micro: "110ms",
    control: "160ms",
    surface: "220ms",
    sheet: "300ms",
    spring: "360ms",
  },
};

const LEGACY_NATIVE_REDIRECT_MAP: Record<string, string> = {
  "DahuangTokens.swift": "ToneTokens.swift",
  "DahuangTheme.kt": "ToneTheme.kt",
  "dahuang.wxss": "tone.wxss",
};

function resolveKnob<T extends string>(
  raw: string | undefined,
  presets: Record<T, unknown>,
  fallback: T
): T {
  const key = raw?.trim().toLowerCase() as T | undefined;
  return key && Object.prototype.hasOwnProperty.call(presets, key) ? key : fallback;
}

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

// Dedicated Tone UI v11.0 dynamic theme preset route (takes priority over /:slug/theme.json)
registryRouter.get("/tone/theme.json", (c) => {
  const url = new URL(c.req.url);
  const origin = resolveAllowedOrigin(url);
  const accent = resolveKnob(c.req.query("accent"), TONE_ACCENT_PRESETS, "blue");
  const radius = resolveKnob(c.req.query("radius"), TONE_RADIUS_PRESETS, "balanced");
  const density = resolveKnob(c.req.query("density"), TONE_DENSITY_PRESETS, "comfortable");
  const surface = resolveKnob(c.req.query("surface"), TONE_SURFACE_PRESETS, "liquid-glass");
  const motion = resolveKnob(c.req.query("motion"), TONE_MOTION_PRESETS, "fluid");

  const etag = buildEtag(
    `r-tone-theme-${accent}-${radius}-${density}-${surface}-${motion}-${origin}`
  );
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const accentSpec = TONE_ACCENT_PRESETS[accent];
  const radiusSpec = TONE_RADIUS_PRESETS[radius];
  const densitySpec = TONE_DENSITY_PRESETS[density];
  const surfaceSpec = TONE_SURFACE_PRESETS[surface];
  const motionSpec = TONE_MOTION_PRESETS[motion];

  const glassLightLines =
    surface === "liquid-glass"
      ? `\n  --tone-glass-bg: rgba(255, 255, 255, 0.66);\n  --tone-glass-bg-clear: rgba(255, 255, 255, 0.34);\n  --tone-glass-bg-elevated: rgba(255, 255, 255, 0.84);\n  --tone-glass-bar-bg: rgba(255, 255, 255, 0.72);\n  --tone-glass-bar-border: rgba(9, 9, 11, 0.07);\n  --tone-glass-blur: 18px;\n  --tone-glass-blur-clear: 10px;\n  --tone-glass-saturate: 185%;\n  --tone-scrim: rgba(9, 9, 11, 0.28);`
      : "";
  const glassDarkLines =
    surface === "liquid-glass"
      ? `\n  --tone-glass-bg: rgba(24, 24, 27, 0.56);\n  --tone-glass-bg-clear: rgba(255, 255, 255, 0.07);\n  --tone-glass-bg-elevated: rgba(24, 24, 27, 0.76);\n  --tone-glass-bar-bg: rgba(17, 17, 19, 0.72);\n  --tone-glass-bar-border: rgba(255, 255, 255, 0.09);\n  --tone-glass-blur: 18px;\n  --tone-glass-blur-clear: 10px;\n  --tone-glass-saturate: 185%;\n  --tone-scrim: rgba(0, 0, 0, 0.58);`
      : "";

  const overrideCss = `/* ==========================================================================
 * Tone UI v11.0 Theme Override (v11 Single Standard defaults; optional overrides)
 * Params: accent=${accent} · radius=${radius} · density=${density} · surface=${surface} · motion=${motion}
 * Usage: Import after "./tone-tokens.css" (v11.0 defaults to zero-config Liquid Glass with 3-channel optical dispersion; use data-tone-surface="solid" to opt out, or set data-tone-surface="${surface}" on <html>).
 * ========================================================================== */

:root {
  --tone-bg: ${surfaceSpec.light.bg};
  --tone-bg-card: ${surfaceSpec.light.card};
  --tone-bg-sidebar: ${surfaceSpec.light.sidebar};
  --tone-shadow-xs: ${surfaceSpec.light.shadowXs};${glassLightLines}

  --tone-accent: ${accentSpec.light.accent};
  --tone-accent-hover: ${accentSpec.light.hover};
  --tone-accent-ink: ${accentSpec.light.ink};
  --tone-accent-soft: ${accentSpec.light.soft};
  --tone-accent-border: ${accentSpec.light.border};
  --tone-ring: ${accentSpec.light.ring};
  --tone-chart-4: ${accentSpec.light.accent};

  --tone-radius-xs: ${radiusSpec.xs};
  --tone-radius-sm: ${radiusSpec.sm};
  --tone-radius-md: ${radiusSpec.md};
  --tone-radius-lg: ${radiusSpec.lg};
  --tone-radius-xl: ${radiusSpec.xl};
  --tone-radius-2xl: ${radiusSpec.x2l};

  --tone-ui-font-size: ${densitySpec.fontSize};
  --tone-row-py: ${densitySpec.rowPy};
  --tone-card-p: ${densitySpec.cardP};
  --tone-control-h: ${densitySpec.controlH};

  --tone-dur-instant: ${motionSpec.instant};
  --tone-dur-micro: ${motionSpec.micro};
  --tone-dur-control: ${motionSpec.control};
  --tone-dur-surface: ${motionSpec.surface};
  --tone-dur-sheet: ${motionSpec.sheet};
  --tone-dur-spring: ${motionSpec.spring};
}

.dark,
[data-theme="dark"],
[data-tn-mode="dark"] {
  --tone-bg: ${surfaceSpec.dark.bg};
  --tone-bg-card: ${surfaceSpec.dark.card};
  --tone-bg-sidebar: ${surfaceSpec.dark.sidebar};
  --tone-shadow-xs: ${surfaceSpec.dark.shadowXs};${glassDarkLines}

  --tone-accent: ${accentSpec.dark.accent};
  --tone-accent-hover: ${accentSpec.dark.hover};
  --tone-accent-ink: ${accentSpec.dark.ink};
  --tone-accent-soft: ${accentSpec.dark.soft};
  --tone-accent-border: ${accentSpec.dark.border};
  --tone-ring: ${accentSpec.dark.ring};
  --tone-chart-4: ${accentSpec.dark.accent};
}
`;

  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "tone-theme",
    type: "registry:style",
    title: `Tone UI v11.0 Theme Override (${accent} · ${radius} · ${density})`,
    description: `Dynamic Tone UI v11.0 theme override preset (v11 single standard ships zero-config Liquid Glass chrome with 3-channel RGB dispersion, monochrome primary CTAs, and ergonomic font-size/density/surface attributes via base.json): accent=${accent}, radius=${radius}, density=${density}, surface=${surface}, motion=${motion}.`,
    dependencies: [],
    registryDependencies: [`${origin}/r/tone/base.json`],
    cssVars: {
      light: {
        background: surfaceSpec.light.bg,
        foreground: "#09090b",
        card: surfaceSpec.light.card,
        "card-foreground": "#09090b",
        popover: "#ffffff",
        "popover-foreground": "#09090b",
        primary: "#09090b",
        "primary-foreground": "#ffffff",
        secondary: "#f4f4f5",
        "secondary-foreground": "#09090b",
        muted: "#f4f4f5",
        "muted-foreground": "#52525b",
        accent: accentSpec.light.accent,
        "accent-foreground": accentSpec.light.fg,
        destructive: "#dc2626",
        "destructive-foreground": "#ffffff",
        border: "#e4e4e7",
        input: "#d4d4d8",
        ring: accentSpec.light.ring,
        radius: radiusSpec.base,
      },
      dark: {
        background: surfaceSpec.dark.bg,
        foreground: "#fafafa",
        card: surfaceSpec.dark.card,
        "card-foreground": "#fafafa",
        popover: "#18181b",
        "popover-foreground": "#fafafa",
        primary: "#fafafa",
        "primary-foreground": "#09090b",
        secondary: "#27272a",
        "secondary-foreground": "#fafafa",
        muted: "#27272a",
        "muted-foreground": "#a1a1aa",
        accent: accentSpec.dark.accent,
        "accent-foreground": accentSpec.dark.fg,
        destructive: "#dc2626",
        "destructive-foreground": "#ffffff",
        border: "rgba(255, 255, 255, 0.1)",
        input: "rgba(255, 255, 255, 0.18)",
        ring: accentSpec.dark.ring,
      },
    },
    files: [
      {
        path: "styles/tone-theme-override.css",
        type: "registry:file",
        target: "src/styles/tone-theme-override.css",
        content: overrideCss,
      },
    ],
    docs: 'Tone UI v11.0 ships a single zero-config standard via base.json (with ergonomic data-tone-font-size, data-tone-density="compact", and data-tone-surface="solid"). Import "./styles/tone-theme-override.css" right after "./styles/tone-tokens.css" to apply preset overrides.',
    meta: {
      version: TONE_UI_REGISTRY_VERSION,
      slug: "tone",
      knobs: { accent, radius, density, surface, motion },
      dataAttributes: {
        "data-tone-accent": accent,
        "data-tone-radius": radius,
        "data-tone-density": density,
        "data-tone-surface": surface,
        "data-tone-motion": motion,
      },
    },
  };

  return c.body(
    `${JSON.stringify(payload, null, 2)}\n`,
    200,
    baseHeaders("application/json; charset=utf-8", etag, PACK_CACHE_CONTROL)
  );
});

// Universal shadcn v3 Theme Registry for ALL 211 design systems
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
    docs: `Import "./styles/${system.slug}-shadcn.css" and "./styles/${system.slug}-tokens.css" in your root stylesheet. ${manifest.defaultMode === "dark" ? `Tip: ${manifest.name.en} is dark-first — add class="dark" to <html>.` : ""} Full AI context pack: ${origin}/packs/${system.slug}/SKILL.md${cjkSuffix}`,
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

// Explicit 404 guard so unknown /r/* paths never fall through to SPA HTML
registryRouter.all("/*", (c) =>
  c.json(
    { error: "Registry resource not found", path: new URL(c.req.url).pathname },
    404,
    securityHeaders()
  )
);
