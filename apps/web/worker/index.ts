import {
  appendCjkRulesToCss,
  buildShadcnCssVariables,
  buildTailwindV4ThemeCss,
  createCompressedZipArchive,
  renderDesignMd,
  renderSkillMd,
  type SystemManifest,
  type SystemManifestIndexEntry,
} from "@tonenote/core";
import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import { Hono, type Context } from "hono";
import { cors } from "hono/cors";

type Bindings = {
  ASSETS?: Fetcher;
};

type AppContext = Context<{ Bindings: Bindings }>;

const CANONICAL_PRODUCTION_ORIGIN = "https://tonenote.cherrybook.cc";
const ALLOWED_ORIGIN_HOSTS = new Set(["tonenote.cherrybook.cc", "localhost", "127.0.0.1"]);

const PACK_CACHE_CONTROL = "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800";
const META_CACHE_CONTROL = "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";

const app = new Hono<{ Bindings: Bindings }>();

app.use("/packs/*", cors());
app.use("/r/*", cors());
app.use("/api/*", cors());
app.use("/llms.txt", cors());
app.use("/llms-full.txt", cors());
app.use("/mcp", cors());

const SYSTEM_BY_SLUG = new Map<string, SystemManifestIndexEntry>(
  tonenoteManifestIndex.systems.map((s) => [s.slug, s])
);

function findSystem(slug: string): SystemManifestIndexEntry | undefined {
  return SYSTEM_BY_SLUG.get(slug);
}

function isCjkEnabled(flag: string | undefined): boolean {
  return flag === "1" || flag === "true";
}

function resolveAllowedOrigin(url: URL): string {
  if (ALLOWED_ORIGIN_HOSTS.has(url.hostname)) {
    return url.origin;
  }
  return CANONICAL_PRODUCTION_ORIGIN;
}

function buildEtag(variant: string): string {
  return `"tn-${tonenoteManifestIndex.contentHash}-${variant}"`;
}

function checkNotModified(c: AppContext, etag: string, cacheControl: string): Response | null {
  const ifNoneMatch = c.req.header("if-none-match");
  if (ifNoneMatch && (ifNoneMatch === etag || ifNoneMatch === `W/${etag}` || ifNoneMatch === "*")) {
    return new Response(null, {
      status: 304,
      headers: {
        ETag: etag,
        "Cache-Control": cacheControl,
        "X-Content-Type-Options": "nosniff",
      },
    });
  }
  return null;
}

function baseHeaders(
  contentType: string,
  etag: string,
  cacheControl: string = PACK_CACHE_CONTROL
): Record<string, string> {
  return {
    "Content-Type": contentType,
    "Cache-Control": cacheControl,
    ETag: etag,
    "X-Content-Type-Options": "nosniff",
  };
}

async function readPackAssetBytes(c: AppContext, relPath: string): Promise<Uint8Array | null> {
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

async function readPackAssetText(c: AppContext, relPath: string): Promise<string | null> {
  const bytes = await readPackAssetBytes(c, relPath);
  if (!bytes) return null;
  return new TextDecoder().decode(bytes);
}

async function readRegistryAssetBytes(c: AppContext, relPath: string): Promise<Uint8Array | null> {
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

async function readRegistryAssetText(c: AppContext, relPath: string): Promise<string | null> {
  const bytes = await readRegistryAssetBytes(c, relPath);
  if (!bytes) return null;
  return new TextDecoder().decode(bytes);
}

async function renderSystemThemeCss(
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

function filterSystems(params: {
  q?: string;
  kind?: string;
  mode?: string;
  category?: string;
}): SystemManifestIndexEntry[] {
  const qTokens = (params.q ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  const kind = params.kind?.trim().toLowerCase();
  const mode = params.mode?.trim().toLowerCase();
  const category = params.category?.trim().toLowerCase();

  return tonenoteManifestIndex.systems.filter((s) => {
    if (kind && kind !== "all" && s.kind !== kind) return false;
    if (mode && mode !== "all") {
      if (mode !== "light" && mode !== "dark") return false;
      if (!s.supportsModes.includes(mode) && s.defaultMode !== mode) return false;
    }
    if (category && category !== "all" && s.category.toLowerCase() !== category) return false;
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

/* ============================================================================
 * 1. Progressive Context Pack Endpoints (/packs/:slug/*)
 * ============================================================================ */

app.get("/packs/dahuang/*", (c) => {
  const url = new URL(c.req.url);
  const rest = url.pathname.slice("/packs/dahuang".length) || "/";
  return c.redirect(`/packs/tone${rest}${url.search}`, 301);
});

app.get("/packs/:slug/pack.json", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.json({ error: "System pack not found" }, 404);
  const etag = buildEtag(`${system.slug}-pack-json`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readPackAssetText(c, `${system.slug}/pack.json`);
  if (!text) return c.json({ error: "Pack file not found" }, 404);
  return c.body(text, 200, baseHeaders("application/json; charset=utf-8", etag));
});

app.get("/packs/:slug/SKILL.md", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404);
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-skill-${includeCjk ? "cjk" : "base"}-${origin}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const rawSkill = await readPackAssetText(c, `${system.slug}/SKILL.md`);
  if (!rawSkill) return c.text("Pack file not found", 404);
  const rendered = renderSkillMd({ skillMd: rawSkill, manifest: system }, { origin, includeCjk });
  return c.text(rendered, 200, baseHeaders("text/markdown; charset=utf-8", etag));
});

app.get("/packs/:slug/DESIGN.md", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404);
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-design-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const rawDesign = await readPackAssetText(c, `${system.slug}/DESIGN.md`);
  if (!rawDesign) return c.text("Pack file not found", 404);
  return c.text(
    renderDesignMd({ designMd: rawDesign }, { includeCjk }),
    200,
    baseHeaders("text/markdown; charset=utf-8", etag)
  );
});

app.get("/packs/:slug/tokens.css", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404);
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-tokens-css-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  // Static _packs/<slug>/tokens.css already has fontImportUrls auto-injected at build time.
  const baseCss = await readPackAssetText(c, `${system.slug}/tokens.css`);
  if (!baseCss) return c.text("Pack file not found", 404);
  return c.text(
    appendCjkRulesToCss(baseCss, includeCjk),
    200,
    baseHeaders("text/css; charset=utf-8", etag)
  );
});

app.get("/packs/:slug/tailwind-v4.css", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404);
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-tailwind-v4-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const css = await renderSystemThemeCss(c, system.slug, "tailwind-v4", includeCjk);
  if (!css) return c.text("Pack file not found", 404);
  return c.text(css, 200, baseHeaders("text/css; charset=utf-8", etag));
});

app.get("/packs/:slug/shadcn-theme.css", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404);
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-shadcn-theme-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const css = await renderSystemThemeCss(c, system.slug, "shadcn", includeCjk);
  if (!css) return c.text("Pack file not found", 404);
  return c.text(css, 200, baseHeaders("text/css; charset=utf-8", etag));
});

app.get("/packs/:slug/tokens.json", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.json({ error: "System pack not found" }, 404);
  const etag = buildEtag(`${system.slug}-tokens-json`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readPackAssetText(c, `${system.slug}/tokens.json`);
  if (!text) return c.json({ error: "Pack file not found" }, 404);
  return c.body(text, 200, baseHeaders("application/json; charset=utf-8", etag));
});

app.get("/packs/:slug/figma-variables.json", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.json({ error: "System pack not found" }, 404);
  const etag = buildEtag(`${system.slug}-figma-vars`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readPackAssetText(c, `${system.slug}/figma-variables.json`);
  if (!text) return c.json({ error: "Pack file not found" }, 404);
  return c.body(text, 200, baseHeaders("application/json; charset=utf-8", etag));
});

app.get("/packs/:slug/primitives.tsx", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404);
  const etag = buildEtag(`${system.slug}-primitives`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const code = await readPackAssetText(c, `${system.slug}/primitives.tsx`);
  if (!code) return c.text("Pack file not found", 404);
  return c.text(code, 200, baseHeaders("text/plain; charset=utf-8", etag));
});

app.get("/packs/:slug/extensions.tsx", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404);
  const etag = buildEtag(`${system.slug}-extensions`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const code = await readPackAssetText(c, `${system.slug}/extensions.tsx`);
  if (!code) return c.text("Pack file not found", 404);
  return c.text(code, 200, baseHeaders("text/plain; charset=utf-8", etag));
});

app.get("/packs/:slug/showcase.tsx", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404);
  const etag = buildEtag(`${system.slug}-showcase`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const code = await readPackAssetText(c, `${system.slug}/showcase.tsx`);
  if (!code) return c.text("Pack file not found", 404);
  return c.text(code, 200, baseHeaders("text/plain; charset=utf-8", etag));
});

app.get("/packs/:slug/examples/:scene", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404);
  const sceneId = c.req.param("scene").replace(/\.tsx$/i, "");
  // Strict scene whitelist: prevents prototype lookup (e.g. "constructor", "toString") & path traversal
  const matchedScene = system.scenes.find((s) => s.id !== "primitives" && s.id === sceneId);
  if (!matchedScene) {
    return c.text(`Scene "${sceneId}" not found`, 404, {
      "X-Content-Type-Options": "nosniff",
    });
  }

  const etag = buildEtag(`${system.slug}-ex-${matchedScene.id}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const code = await readPackAssetText(c, `${system.slug}/${matchedScene.file}`);
  if (!code) return c.text(`Scene "${sceneId}" not found`, 404);
  return c.text(code, 200, baseHeaders("text/plain; charset=utf-8", etag));
});

app.get("/packs/:slug/bundle.zip", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404);
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-zip-${includeCjk ? "cjk" : "base"}-${origin}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  let zipBytes: Uint8Array | null = null;
  if (origin === CANONICAL_PRODUCTION_ORIGIN) {
    zipBytes = await readPackAssetBytes(
      c,
      `${system.slug}/${includeCjk ? "bundle-cjk.zip" : "bundle.zip"}`
    );
  }

  if (!zipBytes) {
    // Dynamic DEFLATE ZIP for whitelisted localhost/127.0.0.1 dev origins
    const [
      packJson,
      rawSkill,
      rawDesign,
      baseCss,
      tokensJson,
      figmaJson,
      primitives,
      extensionsCode,
      showcaseCode,
    ] = await Promise.all([
      readPackAssetText(c, `${system.slug}/pack.json`),
      readPackAssetText(c, `${system.slug}/SKILL.md`),
      readPackAssetText(c, `${system.slug}/DESIGN.md`),
      readPackAssetText(c, `${system.slug}/tokens.css`),
      readPackAssetText(c, `${system.slug}/tokens.json`),
      readPackAssetText(c, `${system.slug}/figma-variables.json`),
      readPackAssetText(c, `${system.slug}/primitives.tsx`),
      readPackAssetText(c, `${system.slug}/extensions.tsx`),
      readPackAssetText(c, `${system.slug}/showcase.tsx`),
    ]);
    if (!packJson || !rawSkill || !rawDesign || !baseCss || !primitives) {
      return c.text("Pack archive unavailable", 500);
    }

    const manifest = JSON.parse(packJson) as SystemManifest;
    const files: Array<{ name: string; content: string }> = [
      { name: `${system.slug}/pack.json`, content: packJson },
      {
        name: `${system.slug}/SKILL.md`,
        content: renderSkillMd({ skillMd: rawSkill, manifest: system }, { origin, includeCjk }),
      },
      {
        name: `${system.slug}/DESIGN.md`,
        content: renderDesignMd({ designMd: rawDesign }, { includeCjk }),
      },
      { name: `${system.slug}/tokens.css`, content: appendCjkRulesToCss(baseCss, includeCjk) },
      {
        name: `${system.slug}/tailwind-v4.css`,
        content: buildTailwindV4ThemeCss({ manifest, tokensCss: baseCss }, { includeCjk }),
      },
      {
        name: `${system.slug}/shadcn-theme.css`,
        content: buildShadcnCssVariables({ manifest, tokensCss: baseCss }, { includeCjk }),
      },
      ...(tokensJson ? [{ name: `${system.slug}/tokens.json`, content: tokensJson }] : []),
      ...(figmaJson ? [{ name: `${system.slug}/figma-variables.json`, content: figmaJson }] : []),
      { name: `${system.slug}/primitives.tsx`, content: primitives },
      ...(extensionsCode
        ? [{ name: `${system.slug}/extensions.tsx`, content: extensionsCode }]
        : []),
      ...(showcaseCode ? [{ name: `${system.slug}/showcase.tsx`, content: showcaseCode }] : []),
    ];

    for (const scene of system.scenes) {
      if (scene.id === "primitives") continue;
      const code = await readPackAssetText(c, `${system.slug}/${scene.file}`);
      if (code) {
        files.push({ name: `${system.slug}/${scene.file}`, content: code });
      }
    }

    zipBytes = await createCompressedZipArchive(files);
  }

  const body = new Uint8Array(zipBytes.byteLength);
  body.set(zipBytes);
  return new Response(body, {
    status: 200,
    headers: {
      ...baseHeaders("application/zip", etag),
      "Content-Disposition": `attachment; filename="tonenote-${system.slug}.zip"`,
    },
  });
});

// Explicit 404 guard so unknown /packs/* paths never fall through to SPA HTML
app.all("/packs/*", (c) =>
  c.json({ error: "Pack resource not found", path: new URL(c.req.url).pathname }, 404, {
    "X-Content-Type-Options": "nosniff",
  })
);

/* ============================================================================
 * 1b. shadcn v3 Custom Registry Endpoints (/r/tone/theme.json & /r/*)
 * ============================================================================ */

type ToneAccentKnob = "blue" | "emerald" | "violet" | "amber" | "rose" | "mono";
type ToneRadiusKnob = "sharp" | "balanced" | "soft";
type ToneDensityKnob = "micro" | "compact" | "comfortable" | "spacious";
type ToneSurfaceKnob = "crisp" | "soft-canvas" | "hairline-shadow" | "liquid-glass";
type ToneMotionKnob = "instant" | "crisp" | "fluid";

const TONE_ACCENT_PRESETS: Record<
  ToneAccentKnob,
  {
    light: {
      accent: string;
      hover: string;
      ink: string;
      soft: string;
      border: string;
      ring: string;
      fg: string;
    };
    dark: {
      accent: string;
      hover: string;
      ink: string;
      soft: string;
      border: string;
      ring: string;
      fg: string;
    };
  }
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

function resolveKnob<T extends string>(
  raw: string | undefined,
  presets: Record<T, unknown>,
  fallback: T
): T {
  const key = raw?.trim().toLowerCase() as T | undefined;
  return key && Object.prototype.hasOwnProperty.call(presets, key) ? key : fallback;
}

const LEGACY_NATIVE_REDIRECT_MAP: Record<string, string> = {
  "DahuangTokens.swift": "ToneTokens.swift",
  "DahuangTheme.kt": "ToneTheme.kt",
  "dahuang.wxss": "tone.wxss",
};

app.get("/r/dahuang/*", (c) => {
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

app.get("/r/tone/theme.json", (c) => {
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
 * Tone UI Legacy Theme Override (v10 Single Standard defaults; optional overrides)
 * Params: accent=${accent} · radius=${radius} · density=${density} · surface=${surface} · motion=${motion}
 * Usage: Import after "./tone-tokens.css" (v10 defaults to zero-config Liquid Glass; use data-tone-surface="solid" to opt out, or set data-tone-surface="${surface}" on <html>).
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
    title: `Tone UI Theme Override (${accent} · ${radius} · ${density})`,
    description: `Legacy dynamic Tone UI theme override preset (v10 single standard ships zero-config Liquid Glass chrome, monochrome primary CTAs, and ergonomic font-size/density/surface attributes via base.json): accent=${accent}, radius=${radius}, density=${density}, surface=${surface}, motion=${motion}.`,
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
    docs: 'Tone UI v10 ships a single zero-config standard via base.json (with ergonomic data-tone-font-size, data-tone-density="compact", and data-tone-surface="solid"). For legacy overrides, import "./styles/tone-theme-override.css" right after "./styles/tone-tokens.css".',
    meta: {
      version: "10.0.0",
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

app.get("/r/:slug/native/:file", async (c) => {
  const slug = c.req.param("slug");
  const file = c.req.param("file");
  if (
    !/^[a-z0-9-]+$/.test(slug) ||
    !/^[a-zA-Z0-9_-]+\.(?:swift|kt|wxss|css|json|txt)$/.test(file)
  ) {
    return c.json({ error: "Invalid native token resource path" }, 404, {
      "X-Content-Type-Options": "nosniff",
    });
  }

  const etag = buildEtag(`r-${slug}-native-${file}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readRegistryAssetText(c, `${slug}/native/${file}`);
  if (!text) {
    return c.json({ error: "Native token file not found", slug, file }, 404, {
      "X-Content-Type-Options": "nosniff",
    });
  }

  const contentType = file.toLowerCase().endsWith(".json")
    ? "application/json; charset=utf-8"
    : "text/plain; charset=utf-8";
  return c.body(text, 200, baseHeaders(contentType, etag, PACK_CACHE_CONTROL));
});

app.get("/r/:slug/:file", async (c) => {
  const slug = c.req.param("slug");
  const file = c.req.param("file");
  if (!/^[a-z0-9-]+$/.test(slug) || !/^[a-z0-9_-]+\.(?:json|txt)$/i.test(file)) {
    return c.json({ error: "Invalid registry resource path" }, 404, {
      "X-Content-Type-Options": "nosniff",
    });
  }

  const etag = buildEtag(`r-${slug}-${file}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readRegistryAssetText(c, `${slug}/${file}`);
  if (!text) {
    return c.json({ error: "Registry item not found", slug, file }, 404, {
      "X-Content-Type-Options": "nosniff",
    });
  }

  const contentType = file.toLowerCase().endsWith(".json")
    ? "application/json; charset=utf-8"
    : "text/plain; charset=utf-8";
  return c.body(text, 200, baseHeaders(contentType, etag, PACK_CACHE_CONTROL));
});

// Explicit 404 guard so unknown /r/* paths never fall through to SPA HTML
app.all("/r/*", (c) =>
  c.json({ error: "Registry resource not found", path: new URL(c.req.url).pathname }, 404, {
    "X-Content-Type-Options": "nosniff",
  })
);

/* ============================================================================
 * 2. Design Systems Catalog API Endpoints (/api/systems, /api/systems.json)
 * ============================================================================ */

function handleSystemsCatalog(c: AppContext) {
  const url = new URL(c.req.url);
  const origin = resolveAllowedOrigin(url);
  const q = c.req.query("q");
  const kind = c.req.query("kind");
  const mode = c.req.query("mode");
  const category = c.req.query("category");

  const filterSig = `${q ?? ""}|${kind ?? ""}|${mode ?? ""}|${category ?? ""}|${origin}`;
  const etag = buildEtag(`systems-${filterSig}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const filtered = filterSystems({ q, kind, mode, category });

  return c.json(
    {
      generatedAt: tonenoteManifestIndex.generatedAt,
      contentHash: tonenoteManifestIndex.contentHash,
      total: filtered.length,
      systems: filtered.map((s) => ({
        id: s.id,
        slug: s.slug,
        name: s.name,
        tagline: s.tagline,
        kind: s.kind,
        category: s.category,
        defaultMode: s.defaultMode,
        supportsModes: s.supportsModes,
        ...(s.modeProvenance ? { modeProvenance: s.modeProvenance } : {}),
        ...(s.sourceSurface ? { sourceSurface: s.sourceSurface } : {}),
        ...(s.openSource ? { openSource: s.openSource } : {}),
        ...(s.references && s.references.length > 0 ? { references: s.references } : {}),
        swatches: s.swatches,
        signatureTraits: s.signatureTraits,
        scenes: s.scenes,
        pageUrl: `${origin}/zh/${s.kind === "theme" ? "themes" : "brands"}/${s.slug}`,
        endpoints: {
          packJson: `${origin}/packs/${s.slug}/pack.json`,
          skillMd: `${origin}/packs/${s.slug}/SKILL.md`,
          designMd: `${origin}/packs/${s.slug}/DESIGN.md`,
          tokensCss: `${origin}/packs/${s.slug}/tokens.css`,
          tailwindV4Css: `${origin}/packs/${s.slug}/tailwind-v4.css`,
          shadcnThemeCss: `${origin}/packs/${s.slug}/shadcn-theme.css`,
          tokensJson: `${origin}/packs/${s.slug}/tokens.json`,
          figmaVariablesJson: `${origin}/packs/${s.slug}/figma-variables.json`,
          primitivesTsx: `${origin}/packs/${s.slug}/primitives.tsx`,
          bundleZip: `${origin}/packs/${s.slug}/bundle.zip`,
        },
      })),
    },
    200,
    baseHeaders("application/json; charset=utf-8", etag, META_CACHE_CONTROL)
  );
}

app.get("/api/systems.json", handleSystemsCatalog);
app.get("/api/systems", handleSystemsCatalog);

// Explicit 404 guard for unknown /api/* endpoints
app.all("/api/*", (c) =>
  c.json({ error: "API endpoint not found", path: new URL(c.req.url).pathname }, 404, {
    "X-Content-Type-Options": "nosniff",
  })
);

/* ============================================================================
 * 3. AI Discovery (/llms.txt compact + /llms-full.txt) & Remote MCP (/mcp)
 * ============================================================================ */

app.get("/llms.txt", (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`llms-compact-${origin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const brandRows = tonenoteManifestIndex.systems
    .filter((s) => s.kind === "brand")
    .map(
      (s) =>
        `- **${s.name.en}** (\`${s.slug}\`, ${s.defaultMode}-first): ${s.tagline.en} — ${origin}/packs/${s.slug}/SKILL.md`
    )
    .join("\n");

  const themeRows = tonenoteManifestIndex.systems
    .filter((s) => s.kind === "theme")
    .map(
      (s) =>
        `- **${s.name.en}** (\`${s.slug}\`, ${s.defaultMode}-first): ${s.tagline.en} — ${origin}/packs/${s.slug}/SKILL.md`
    )
    .join("\n");

  const doc = `# ToneNote · 氛围手册

> Curating iconic UI aesthetics into context packs coding agents actually follow.
> 收藏顶级界面美学，写成 AI 读得懂的氛围手册。

## Discovery & Machine Endpoints
- **Remote MCP Server (Streamable HTTP JSON-RPC 2.0)**: ${origin}/mcp
- **shadcn v3 Custom Registry (Tone UI)**: ${origin}/r/tone/registry.json · Compact AI Guide: ${origin}/r/tone/llms.txt
- **Filterable Systems Catalog JSON**: ${origin}/api/systems?q=&kind=brand|theme&mode=light|dark&category=
- **Full Expanded Index (all scene URLs)**: ${origin}/llms-full.txt
- **Per-System Files**: \`/packs/<slug>/{SKILL.md,DESIGN.md,tokens.css,tailwind-v4.css,shadcn-theme.css,tokens.json,figma-variables.json,pack.json,primitives.tsx,examples/<scene>.tsx,bundle.zip}\`
- **CJK Mixed Typography Guardrails**: Append \`?cjk=1\` to \`SKILL.md\`, \`DESIGN.md\`, \`tokens.css\`, \`tailwind-v4.css\`, \`shadcn-theme.css\`, or \`bundle.zip\`.

## Brand References
${brandRows}

## Style Themes
${themeRows}
`;

  return c.text(doc, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

app.get("/llms-full.txt", (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`llms-full-${origin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const systemSections = tonenoteManifestIndex.systems
    .map((s) => {
      const slug = s.slug;
      const examples = s.scenes
        .filter((scene) => scene.id !== "primitives")
        .map((scene) => `  - ${scene.title.en}: ${origin}/packs/${slug}/${scene.file}`)
        .join("\n");
      return `## ${s.name.en} (\`${slug}\` · ${s.kind})
> ${s.tagline.en}

- Entry Skill (Read First): ${origin}/packs/${slug}/SKILL.md
- Manifest Metadata: ${origin}/packs/${slug}/pack.json
- Design Bible: ${origin}/packs/${slug}/DESIGN.md
- Design Tokens CSS: ${origin}/packs/${slug}/tokens.css
- Tailwind CSS v4 Theme: ${origin}/packs/${slug}/tailwind-v4.css
- shadcn/ui CSS Variables: ${origin}/packs/${slug}/shadcn-theme.css
- W3C DTCG 2025.10 Tokens: ${origin}/packs/${slug}/tokens.json
- Figma Variables JSON: ${origin}/packs/${slug}/figma-variables.json
- Signature Primitives: ${origin}/packs/${slug}/primitives.tsx
- Full Archive ZIP: ${origin}/packs/${slug}/bundle.zip
- Scene Examples:
${examples}
- Optional CJK Mixed Typography Guardrails: append \`?cjk=1\` to SKILL.md, DESIGN.md, tokens.css, tailwind-v4.css, shadcn-theme.css, or bundle.zip.`;
    })
    .join("\n\n");

  const doc = `# ToneNote · 氛围手册 (Full Index)

> Curating iconic UI aesthetics into context packs coding agents actually follow.
> 收藏顶级界面美学，写成 AI 读得懂的氛围手册。
> Compact Index: ${origin}/llms.txt
> Catalog JSON: ${origin}/api/systems.json
> Remote MCP: ${origin}/mcp

${systemSections}
`;

  return c.text(doc, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

const MCP_TOOLS = [
  {
    name: "list_design_systems",
    description:
      "List ToneNote's curated Brand References (kind='brand') and Style Themes (kind='theme') with optional kind, mode, and category filters.",
    inputSchema: {
      type: "object",
      properties: {
        kind: { type: "string", enum: ["all", "brand", "theme"] },
        mode: { type: "string", enum: ["all", "light", "dark"] },
        category: { type: "string" },
      },
    },
  },
  {
    name: "search_design_systems",
    description:
      "Search ToneNote Brand References and Style Themes by aesthetic keywords, brand name, traits, or style cues.",
    inputSchema: {
      type: "object",
      required: ["query"],
      properties: {
        query: { type: "string", description: "Search keywords (English or Chinese)" },
        kind: { type: "string", enum: ["all", "brand", "theme"] },
        mode: { type: "string", enum: ["all", "light", "dark"] },
        category: { type: "string" },
        limit: { type: "number", minimum: 1, maximum: 500 },
      },
    },
  },
  {
    name: "get_system_skill",
    description:
      "Fetch the progressive entry SKILL.md for a specific system pack slug (read this first before fetching detailed files).",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: {
          type: "string",
          description: "System pack slug, e.g. claude, notion, apple, bauhaus, kyoto-matcha-tea",
        },
        cjk: { type: "boolean", description: "Include CJK + Latin mixed typography guardrails" },
      },
    },
  },
  {
    name: "get_system_file",
    description:
      "Fetch a specific file from a ToneNote context pack (pack.json, SKILL.md, DESIGN.md, tokens.css, tailwind-v4.css, shadcn-theme.css, tokens.json, figma-variables.json, primitives.tsx, or examples/<scene>.tsx).",
    inputSchema: {
      type: "object",
      required: ["slug", "file"],
      properties: {
        slug: { type: "string" },
        file: {
          type: "string",
          description:
            "File path within the pack, e.g. pack.json, DESIGN.md, tokens.css, tailwind-v4.css, shadcn-theme.css, primitives.tsx, examples/landing.tsx",
        },
        cjk: { type: "boolean" },
      },
    },
  },
  {
    name: "get_design_tokens",
    description:
      "Fetch design tokens for a system pack in CSS custom properties ('css'), Tailwind CSS v4 ('tailwind-v4'), shadcn/ui ('shadcn'), W3C DTCG 2025.10 ('dtcg'), Figma Variables native JSON ('figma'), or cross-platform native exports when published ('swiftui', 'compose', 'miniprogram').",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: { type: "string" },
        format: {
          type: "string",
          enum: [
            "css",
            "tailwind-v4",
            "shadcn",
            "dtcg",
            "figma",
            "swiftui",
            "compose",
            "miniprogram",
          ],
          default: "css",
        },
        cjk: { type: "boolean" },
      },
    },
  },
  {
    name: "search_components",
    description:
      "Search a design system's compact component manifest (e.g. slug='tone') by keyword or category without loading full 350 KB source files.",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: {
          type: "string",
          description: "System pack slug with a component registry manifest, e.g. tone",
        },
        query: {
          type: "string",
          description:
            "Optional keyword matching component name, category, description, or prop name",
        },
        category: {
          type: "string",
          description:
            "Optional category filter, e.g. forms, overlays, charts, ai-workbench, motion, icons",
        },
      },
    },
  },
  {
    name: "get_component_spec",
    description:
      "Fetch the structured props schema, source module, and shadcn install command for a single component from a system's component manifest (e.g. slug='tone', name='ToneButton').",
    inputSchema: {
      type: "object",
      required: ["slug", "name"],
      properties: {
        slug: { type: "string", description: "System pack slug, e.g. tone" },
        name: {
          type: "string",
          description:
            "Component or exported symbol name, e.g. ToneButton, ToneDataTable, ToneDiffViewer",
        },
      },
    },
  },
] as const;

interface ComponentManifestProp {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
}

interface ComponentManifestEntry {
  name: string;
  source: string;
  kind: string;
  category: string;
  registryItem: string;
  description: string;
  propsType?: string;
  props: ComponentManifestProp[];
  installCommand: string;
}

interface ComponentManifestDoc {
  slug: string;
  version?: string;
  registryUrl?: string;
  llmsUrl?: string;
  components: ComponentManifestEntry[];
}

const MCP_NATIVE_TOKEN_FILES: Record<"swiftui" | "compose" | "miniprogram", string> = {
  swiftui: "ToneTokens.swift",
  compose: "ToneTheme.kt",
  miniprogram: "tone.wxss",
};

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

function jsonRpcSuccess(id: string | number | null | undefined, result: unknown) {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    result,
  };
}

function jsonRpcError(id: string | number | null | undefined, code: number, message: string) {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: { code, message },
  };
}

function mcpTextResult(text: string, isError = false) {
  return {
    content: [{ type: "text", text }],
    ...(isError ? { isError: true } : {}),
  };
}

async function executeMcpTool(
  c: AppContext,
  origin: string,
  name: string,
  args: Record<string, unknown>
) {
  if (name === "list_design_systems") {
    const items = filterSystems({
      kind: typeof args.kind === "string" ? args.kind : undefined,
      mode: typeof args.mode === "string" ? args.mode : undefined,
      category: typeof args.category === "string" ? args.category : undefined,
    }).map((s) => ({
      slug: s.slug,
      name: s.name,
      kind: s.kind,
      category: s.category,
      defaultMode: s.defaultMode,
      supportsModes: s.supportsModes,
      tagline: s.tagline,
      ...(s.openSource ? { openSource: s.openSource } : {}),
      ...(s.references && s.references.length > 0 ? { references: s.references } : {}),
      skillUrl: `${origin}/packs/${s.slug}/SKILL.md`,
    }));
    return mcpTextResult(JSON.stringify({ total: items.length, systems: items }, null, 2));
  }

  if (name === "search_design_systems") {
    const query = typeof args.query === "string" ? args.query : "";
    const maxLimit = Math.max(200, tonenoteManifestIndex.systems.length);
    const limit =
      typeof args.limit === "number" && args.limit > 0
        ? Math.min(maxLimit, Math.floor(args.limit))
        : 12;
    const matches = filterSystems({
      q: query,
      kind: typeof args.kind === "string" ? args.kind : undefined,
      mode: typeof args.mode === "string" ? args.mode : undefined,
      category: typeof args.category === "string" ? args.category : undefined,
    })
      .slice(0, limit)
      .map((s) => ({
        slug: s.slug,
        name: s.name,
        kind: s.kind,
        category: s.category,
        defaultMode: s.defaultMode,
        tagline: s.tagline,
        signatureTraits: s.signatureTraits.en,
        ...(s.openSource ? { openSource: s.openSource } : {}),
        ...(s.references && s.references.length > 0 ? { references: s.references } : {}),
        skillUrl: `${origin}/packs/${s.slug}/SKILL.md`,
      }));
    return mcpTextResult(
      JSON.stringify({ query, total: matches.length, systems: matches }, null, 2)
    );
  }

  if (name === "get_system_skill") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);
    const rawSkill = await readPackAssetText(c, `${system.slug}/SKILL.md`);
    if (!rawSkill) return mcpTextResult(`SKILL.md unavailable for "${slug}".`, true);
    const includeCjk = Boolean(args.cjk);
    return mcpTextResult(
      renderSkillMd({ skillMd: rawSkill, manifest: system }, { origin, includeCjk })
    );
  }

  if (name === "get_system_file") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const file = typeof args.file === "string" ? args.file.replace(/^\/+/, "") : "";
    const includeCjk = Boolean(args.cjk);
    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);

    const allowedStaticFiles = new Set([
      "pack.json",
      "SKILL.md",
      "DESIGN.md",
      "tokens.css",
      "tailwind-v4.css",
      "shadcn-theme.css",
      "tokens.json",
      "figma-variables.json",
      "primitives.tsx",
      "extensions.tsx",
      "showcase.tsx",
      ...system.scenes.filter((s) => s.id !== "primitives").map((s) => s.file),
    ]);
    if (!allowedStaticFiles.has(file)) {
      return mcpTextResult(
        `File "${file}" is not available for "${slug}". Allowed: ${[...allowedStaticFiles].join(", ")}`,
        true
      );
    }

    if (file === "tailwind-v4.css" || file === "shadcn-theme.css") {
      const css = await renderSystemThemeCss(
        c,
        system.slug,
        file === "tailwind-v4.css" ? "tailwind-v4" : "shadcn",
        includeCjk
      );
      return css ? mcpTextResult(css) : mcpTextResult(`Unable to read "${slug}/${file}".`, true);
    }

    const text = await readPackAssetText(c, `${system.slug}/${file}`);
    if (!text) return mcpTextResult(`Unable to read "${slug}/${file}".`, true);
    if (file === "SKILL.md") {
      return mcpTextResult(
        renderSkillMd({ skillMd: text, manifest: system }, { origin, includeCjk })
      );
    }
    if (file === "DESIGN.md") {
      return mcpTextResult(renderDesignMd({ designMd: text }, { includeCjk }));
    }
    if (file === "tokens.css") {
      return mcpTextResult(appendCjkRulesToCss(text, includeCjk));
    }
    return mcpTextResult(text);
  }

  if (name === "get_design_tokens") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const format = typeof args.format === "string" ? args.format : "css";
    const includeCjk = Boolean(args.cjk);
    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);

    if (format === "tailwind-v4" || format === "shadcn") {
      const css = await renderSystemThemeCss(c, system.slug, format, includeCjk);
      return css
        ? mcpTextResult(css)
        : mcpTextResult(`${format} theme CSS unavailable for "${slug}".`, true);
    }
    if (format === "dtcg") {
      const text = await readPackAssetText(c, `${system.slug}/tokens.json`);
      return text
        ? mcpTextResult(text)
        : mcpTextResult(`DTCG tokens unavailable for "${slug}".`, true);
    }
    if (format === "figma") {
      const text = await readPackAssetText(c, `${system.slug}/figma-variables.json`);
      return text
        ? mcpTextResult(text)
        : mcpTextResult(`Figma variables unavailable for "${slug}".`, true);
    }
    if (format === "swiftui" || format === "compose" || format === "miniprogram") {
      const nativeFile = MCP_NATIVE_TOKEN_FILES[format];
      const text = await readRegistryAssetText(c, `${system.slug}/native/${nativeFile}`);
      return text
        ? mcpTextResult(text)
        : mcpTextResult(
            `Native ${format} tokens (${nativeFile}) are not published for "${slug}".`,
            true
          );
    }
    const baseCss = await readPackAssetText(c, `${system.slug}/tokens.css`);
    if (!baseCss) return mcpTextResult(`tokens.css unavailable for "${slug}".`, true);
    return mcpTextResult(appendCjkRulesToCss(baseCss, includeCjk));
  }

  if (name === "search_components") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const query = typeof args.query === "string" ? args.query.trim() : "";
    const category = typeof args.category === "string" ? args.category.trim().toLowerCase() : "";
    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);

    const rawManifest = await readRegistryAssetText(c, `${system.slug}/manifest.json`);
    if (!rawManifest) {
      return mcpTextResult(
        `Component manifest is not published for "${slug}". Use get_system_file("${slug}", "primitives.tsx") instead.`,
        true
      );
    }

    const manifest = JSON.parse(rawManifest) as ComponentManifestDoc;
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matched = manifest.components.filter((comp) => {
      if (category && comp.category.toLowerCase() !== category) return false;
      if (tokens.length > 0) {
        const hay = [
          comp.name,
          comp.kind,
          comp.category,
          comp.source,
          comp.description,
          comp.propsType ?? "",
          ...comp.props.map((p) => p.name),
        ]
          .join(" ")
          .toLowerCase();
        if (!tokens.every((tok) => hay.includes(tok))) return false;
      }
      return true;
    });

    return mcpTextResult(
      JSON.stringify(
        {
          slug: system.slug,
          ...(query ? { query } : {}),
          ...(category ? { category } : {}),
          total: matched.length,
          registryUrl: manifest.registryUrl ?? `${origin}/r/${system.slug}/registry.json`,
          llmsUrl: manifest.llmsUrl ?? `${origin}/r/${system.slug}/llms.txt`,
          components: matched.map((comp) => ({
            name: comp.name,
            kind: comp.kind,
            category: comp.category,
            source: comp.source,
            registryItem: comp.registryItem,
            description: comp.description,
            propsCount: comp.props.length,
            props: comp.props.map((p) => p.name),
          })),
        },
        null,
        2
      )
    );
  }

  if (name === "get_component_spec") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const compName = typeof args.name === "string" ? args.name.trim() : "";
    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);
    if (!compName) return mcpTextResult('Missing required "name" parameter.', true);

    const rawManifest = await readRegistryAssetText(c, `${system.slug}/manifest.json`);
    if (!rawManifest) {
      return mcpTextResult(
        `Component manifest is not published for "${slug}". Use get_system_file("${slug}", "primitives.tsx") instead.`,
        true
      );
    }

    const manifest = JSON.parse(rawManifest) as ComponentManifestDoc;
    const lowerTarget = compName.toLowerCase();
    const tonePrefixedTarget = lowerTarget.startsWith("tone")
      ? lowerTarget
      : lowerTarget.startsWith("dh")
        ? `tone${lowerTarget.slice(2)}`
        : `tone${lowerTarget}`;
    const exact =
      manifest.components.find((comp) => comp.name === compName) ??
      manifest.components.find((comp) => comp.name.toLowerCase() === lowerTarget) ??
      manifest.components.find((comp) => comp.name.toLowerCase() === tonePrefixedTarget);

    if (!exact) {
      const suggestions = manifest.components
        .filter((comp) => comp.name.toLowerCase().includes(lowerTarget))
        .slice(0, 6)
        .map((comp) => comp.name);
      const hint =
        suggestions.length > 0
          ? ` Did you mean: ${suggestions.join(", ")}?`
          : ` Call search_components({ slug: "${slug}" }) to browse available components.`;
      return mcpTextResult(`Component "${compName}" not found in "${slug}".${hint}`, true);
    }

    return mcpTextResult(
      JSON.stringify(
        {
          slug: system.slug,
          ...exact,
          registryUrl: manifest.registryUrl ?? `${origin}/r/${system.slug}/registry.json`,
          llmsUrl: manifest.llmsUrl ?? `${origin}/r/${system.slug}/llms.txt`,
        },
        null,
        2
      )
    );
  }

  return mcpTextResult(`Unknown MCP tool "${name}".`, true);
}

app.get("/mcp", (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  return c.json(
    {
      name: "ToneNote Remote MCP Server",
      version: "3.0.0",
      transport: "streamable-http",
      protocolVersion: "2025-03-26",
      endpoint: `${origin}/mcp`,
      tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
    },
    200,
    { "X-Content-Type-Options": "nosniff", "Cache-Control": META_CACHE_CONTROL }
  );
});

app.post("/mcp", async (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  let payload: JsonRpcRequest;
  try {
    payload = (await c.req.json()) as JsonRpcRequest;
  } catch {
    return c.json(jsonRpcError(null, -32700, "Parse error: invalid JSON body"), 400, {
      "X-Content-Type-Options": "nosniff",
    });
  }

  const { id, method, params } = payload;
  const headers = { "X-Content-Type-Options": "nosniff" };

  if (method === "initialize") {
    return c.json(
      jsonRpcSuccess(id, {
        protocolVersion: "2025-03-26",
        capabilities: { tools: {} },
        serverInfo: {
          name: "tonenote",
          version: "3.0.0",
        },
      }),
      200,
      headers
    );
  }

  if (method === "notifications/initialized") {
    return c.body(null, 202, headers);
  }

  if (method === "ping") {
    return c.json(jsonRpcSuccess(id, {}), 200, headers);
  }

  if (method === "tools/list") {
    return c.json(jsonRpcSuccess(id, { tools: MCP_TOOLS }), 200, headers);
  }

  if (method === "tools/call") {
    const toolName = typeof params?.name === "string" ? params.name : "";
    const toolArgs =
      params?.arguments && typeof params.arguments === "object"
        ? (params.arguments as Record<string, unknown>)
        : {};
    if (!toolName) {
      return c.json(jsonRpcError(id, -32602, "Invalid params: missing tool name"), 400, headers);
    }
    const result = await executeMcpTool(c, origin, toolName, toolArgs);
    return c.json(jsonRpcSuccess(id, result), 200, headers);
  }

  return c.json(jsonRpcError(id, -32601, `Method not found: ${method ?? ""}`), 404, headers);
});

/* ============================================================================
 * 4. SEO Endpoints (/robots.txt, /sitemap.xml) & Edge HTMLRewriter
 * ============================================================================ */

app.get("/robots.txt", (c) => {
  const seoOrigin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`robots-${seoOrigin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const body = `User-agent: *
Allow: /

Sitemap: ${seoOrigin}/sitemap.xml
`;
  return c.text(body, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

app.get("/sitemap.xml", (c) => {
  const seoOrigin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`sitemap-${seoOrigin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const lastmod = tonenoteManifestIndex.generatedAt.slice(0, 10);

  const localizedPages: Array<{ path: string; priority: string }> = [
    { path: "", priority: "1.0" },
    { path: "/brands", priority: "0.95" },
    { path: "/themes", priority: "0.95" },
    { path: "/about", priority: "0.85" },
    ...tonenoteManifestIndex.systems.map((s) => ({
      path: s.kind === "theme" ? `/themes/${s.slug}` : `/brands/${s.slug}`,
      priority: "0.9",
    })),
  ];

  const localizedEntries = localizedPages.flatMap(({ path, priority }) => {
    const zhHref = `${seoOrigin}/zh${path}`;
    const enHref = `${seoOrigin}/en${path}`;
    const alternates = `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhHref}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${zhHref}" />`;
    return [
      `  <url>
    <loc>${zhHref}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
${alternates}
  </url>`,
      `  <url>
    <loc>${enHref}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
${alternates}
  </url>`,
    ];
  });

  const staticEntries = [
    `  <url>
    <loc>${seoOrigin}/llms.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.8</priority>
  </url>`,
    `  <url>
    <loc>${seoOrigin}/llms-full.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.7</priority>
  </url>`,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...localizedEntries, ...staticEntries].join("\n")}
</urlset>
`;
  return c.text(xml, 200, baseHeaders("application/xml; charset=utf-8", etag, META_CACHE_CONTROL));
});

export function resolvePageMeta(url: URL): {
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
  canonicalUrl: string;
  zhAlternateUrl: string;
  enAlternateUrl: string;
  ogImageUrl: string;
} {
  const seoOrigin = resolveAllowedOrigin(url);
  const ogImageUrl = `${seoOrigin}/og-image.png`;
  const queryLang = url.searchParams.get("lang");
  const prefixMatch = url.pathname.match(/^\/(zh|en)(?=\/|$)/);
  const locale: "zh" | "en" =
    queryLang === "en" || queryLang === "zh" ? queryLang : prefixMatch?.[1] === "en" ? "en" : "zh";
  const htmlLang = locale === "en" ? "en" : "zh-CN";
  const ogLocale = locale === "en" ? "en_US" : "zh_CN";
  const strippedPath = url.pathname.replace(/^\/(zh|en)(?=\/|$)/, "") || "/";

  const detailMatch = strippedPath.match(/^\/(brands|themes)\/([^/]+)(?:\/preview\/([^/]+))?\/?$/);
  if (detailMatch) {
    const routeSegment = detailMatch[1] as "brands" | "themes";
    const expectedKind = routeSegment === "themes" ? "theme" : "brand";
    const system = findSystem(detailMatch[2]);
    if (system && system.kind === expectedKind) {
      const zhAlternateUrl = `${seoOrigin}/zh/${routeSegment}/${system.slug}`;
      const enAlternateUrl = `${seoOrigin}/en/${routeSegment}/${system.slug}`;
      return {
        htmlLang,
        ogLocale,
        title:
          locale === "en"
            ? `${system.name.en} — ToneNote`
            : `${system.name.zh} ｜ ToneNote · 氛围手册`,
        description:
          locale === "en"
            ? `${system.tagline.en} — ${system.tagline.zh}`
            : `${system.tagline.zh} — ${system.tagline.en}`,
        canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
        zhAlternateUrl,
        enAlternateUrl,
        ogImageUrl,
      };
    }
  }

  const normalizedSection = strippedPath.replace(/\/+$/, "") || "/";
  if (
    normalizedSection === "/components" ||
    normalizedSection === "/examples" ||
    normalizedSection.startsWith("/examples/")
  ) {
    const toneSystem = findSystem("tone");
    const zhAlternateUrl = `${seoOrigin}/zh/brands/tone`;
    const enAlternateUrl = `${seoOrigin}/en/brands/tone`;
    return {
      htmlLang,
      ogLocale,
      title:
        locale === "en"
          ? `${toneSystem?.name.en ?? "Tone UI"} — ToneNote`
          : `${toneSystem?.name.zh ?? "Tone UI"} ｜ ToneNote · 氛围手册`,
      description:
        locale === "en"
          ? (toneSystem?.tagline.en ?? "Tone UI cross-platform Liquid Glass design system.")
          : (toneSystem?.tagline.zh ?? "Tone UI 单一标准全端液态玻璃设计体系。"),
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl,
    };
  }
  if (normalizedSection === "/brands") {
    const zhAlternateUrl = `${seoOrigin}/zh/brands`;
    const enAlternateUrl = `${seoOrigin}/en/brands`;
    return {
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Brand References — ToneNote" : "品牌参考 ｜ ToneNote · 氛围手册",
      description:
        locale === "en"
          ? "Clean-room Open-Source Studies of 110+ real product & OS design systems with SKILL.md, DESIGN.md, tokens.css, and live React source."
          : "基于净室研读的 110+ 真实科技产品与开源设计系统参考图鉴，配套 AI 可读的 SKILL.md、tokens.css 与同源 React 源码。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl,
    };
  }
  if (normalizedSection === "/themes") {
    const zhAlternateUrl = `${seoOrigin}/zh/themes`;
    const enAlternateUrl = `${seoOrigin}/en/themes`;
    return {
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Style Themes — ToneNote" : "风格主题 ｜ ToneNote · 氛围手册",
      description:
        locale === "en"
          ? "Curated non-brand UI Style Themes distilled from visual movements, craft materials, print heritage, and retro computing—delivered as context packs for coding agents."
          : "从艺术流派、材质工艺、出版排印与复古计算文化演绎的非品牌 UI 风格主题，附带 AI 可读的 SKILL.md、tokens.css 与同源 React 源码。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl,
    };
  }
  if (normalizedSection === "/about") {
    const zhAlternateUrl = `${seoOrigin}/zh/about`;
    const enAlternateUrl = `${seoOrigin}/en/about`;
    return {
      htmlLang,
      ogLocale,
      title: locale === "en" ? "About — ToneNote" : "关于 ｜ ToneNote · 氛围手册",
      description:
        locale === "en"
          ? "Curating iconic UI aesthetics into context packs coding agents actually follow. Principles, clean-room policy, and open-source mission."
          : "收藏顶级界面美学，写成 AI 读得懂的氛围手册。了解 ToneNote 的初心、同源上下文原则与 Clean-room 开源规范。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl,
    };
  }

  const zhAlternateUrl = `${seoOrigin}/zh`;
  const enAlternateUrl = `${seoOrigin}/en`;
  return {
    htmlLang,
    ogLocale,
    title:
      locale === "en"
        ? "ToneNote — Brand References & Style Themes"
        : "ToneNote · 氛围手册 — 品牌参考与风格主题图鉴",
    description:
      locale === "en"
        ? "Gallery of 110+ product brand design systems (pinned with Tone UI) and 100+ style themes paired with SKILL.md, DESIGN.md, tokens.css, and live React scenes."
        : "收录 110+ 真实产品品牌设计系统（置顶官方标准 Tone UI）与 100+ 风格主题图鉴，配套 SKILL.md、DESIGN.md、tokens.css 与同源 React 源码。",
    canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
    zhAlternateUrl,
    enAlternateUrl,
    ogImageUrl,
  };
}

app.get("*", async (c) => {
  if (!c.env?.ASSETS) {
    return c.text("Static ASSETS binding unavailable", 500);
  }
  const url = new URL(c.req.url);
  const assetRes = await c.env.ASSETS.fetch(new Request(new URL("/", url).toString()));
  if (!assetRes.ok) {
    return assetRes;
  }

  const meta = resolvePageMeta(url);
  if (typeof HTMLRewriter === "undefined") {
    return assetRes;
  }

  const hreflangLinks = `\n    <link rel="alternate" hreflang="zh-CN" href="${meta.zhAlternateUrl}" />\n    <link rel="alternate" hreflang="en" href="${meta.enAlternateUrl}" />\n    <link rel="alternate" hreflang="x-default" href="${meta.zhAlternateUrl}" />`;

  return new HTMLRewriter()
    .on("html", {
      element(el) {
        el.setAttribute("lang", meta.htmlLang);
      },
    })
    .on("title", {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute("href", meta.canonicalUrl);
        el.after(hreflangLinks, { html: true });
      },
    })
    .on('meta[property="og:locale"]', {
      element(el) {
        el.setAttribute("content", meta.ogLocale);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", meta.canonicalUrl);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute("content", meta.ogImageUrl);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute("content", meta.ogImageUrl);
      },
    })
    .transform(assetRes);
});

export default app;
