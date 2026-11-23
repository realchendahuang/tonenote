import {
  appendCjkRulesToCss,
  buildShadcnCssVariables,
  buildTailwindV4ThemeCss,
  createCompressedZipArchive,
  renderDesignMd,
  renderSkillMd,
  type BrandManifest,
  type BrandManifestIndexEntry,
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
app.use("/api/*", cors());
app.use("/llms.txt", cors());
app.use("/llms-full.txt", cors());
app.use("/mcp", cors());

const BRAND_BY_SLUG = new Map<string, BrandManifestIndexEntry>(
  tonenoteManifestIndex.brands.map((b) => [b.slug, b])
);

function findBrand(slug: string): BrandManifestIndexEntry | undefined {
  return BRAND_BY_SLUG.get(slug);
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

async function renderBrandThemeCss(
  c: AppContext,
  slug: string,
  kind: "tailwind-v4" | "shadcn",
  includeCjk: boolean
): Promise<string | null> {
  const staticFile = kind === "tailwind-v4" ? "tailwind-v4.css" : "shadcn-theme.css";
  if (!includeCjk) {
    const prebuilt = await readPackAssetText(c, `${slug}/${staticFile}`);
    if (prebuilt) return prebuilt;
  }

  const [brandJson, tokensCss] = await Promise.all([
    readPackAssetText(c, `${slug}/brand.json`),
    readPackAssetText(c, `${slug}/tokens.css`),
  ]);
  if (!brandJson || !tokensCss) return null;

  const manifest = JSON.parse(brandJson) as BrandManifest;
  return kind === "tailwind-v4"
    ? buildTailwindV4ThemeCss({ manifest, tokensCss }, { includeCjk })
    : buildShadcnCssVariables({ manifest, tokensCss }, { includeCjk });
}

function filterBrands(params: {
  q?: string;
  kind?: string;
  mode?: string;
  category?: string;
}): BrandManifestIndexEntry[] {
  const qTokens = (params.q ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  const kind = params.kind?.trim().toLowerCase();
  const mode = params.mode?.trim().toLowerCase();
  const category = params.category?.trim().toLowerCase();

  return tonenoteManifestIndex.brands.filter((b) => {
    if (kind && kind !== "all" && b.kind !== kind) return false;
    if (mode && mode !== "all") {
      if (mode !== "light" && mode !== "dark") return false;
      if (!b.supportsModes.includes(mode) && b.defaultMode !== mode) return false;
    }
    if (category && category !== "all" && b.category.toLowerCase() !== category) return false;
    if (qTokens.length > 0) {
      const haystack = [
        b.slug,
        b.id,
        b.name.zh,
        b.name.en,
        b.shortTag?.zh ?? "",
        b.shortTag?.en ?? "",
        b.tagline.zh,
        b.tagline.en,
        b.category,
        b.kind,
        ...(b.tags ?? []),
        b.openSource?.spdx ?? "",
        b.openSource?.repoUrl ?? "",
        b.openSource?.relationship ?? "",
        b.openSource?.tokenSource ?? "",
        ...(b.references?.map((r) => `${r.label} ${r.kind} ${r.spdx ?? ""}`) ?? []),
        ...b.signatureTraits.zh,
        ...b.signatureTraits.en,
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

app.get("/packs/:slug/brand.json", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.json({ error: "Brand not found" }, 404);
  const etag = buildEtag(`${brand.slug}-brand-json`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readPackAssetText(c, `${brand.slug}/brand.json`);
  if (!text) return c.json({ error: "Pack file not found" }, 404);
  return c.body(text, 200, baseHeaders("application/json; charset=utf-8", etag));
});

app.get("/packs/:slug/SKILL.md", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${brand.slug}-skill-${includeCjk ? "cjk" : "base"}-${origin}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const rawSkill = await readPackAssetText(c, `${brand.slug}/SKILL.md`);
  if (!rawSkill) return c.text("Pack file not found", 404);
  const rendered = renderSkillMd({ skillMd: rawSkill, manifest: brand }, { origin, includeCjk });
  return c.text(rendered, 200, baseHeaders("text/markdown; charset=utf-8", etag));
});

app.get("/packs/:slug/DESIGN.md", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${brand.slug}-design-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const rawDesign = await readPackAssetText(c, `${brand.slug}/DESIGN.md`);
  if (!rawDesign) return c.text("Pack file not found", 404);
  return c.text(
    renderDesignMd({ designMd: rawDesign }, { includeCjk }),
    200,
    baseHeaders("text/markdown; charset=utf-8", etag)
  );
});

app.get("/packs/:slug/tokens.css", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${brand.slug}-tokens-css-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  // Static _packs/<slug>/tokens.css already has fontImportUrls auto-injected at build time.
  const baseCss = await readPackAssetText(c, `${brand.slug}/tokens.css`);
  if (!baseCss) return c.text("Pack file not found", 404);
  return c.text(
    appendCjkRulesToCss(baseCss, includeCjk),
    200,
    baseHeaders("text/css; charset=utf-8", etag)
  );
});

app.get("/packs/:slug/tailwind-v4.css", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${brand.slug}-tailwind-v4-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const css = await renderBrandThemeCss(c, brand.slug, "tailwind-v4", includeCjk);
  if (!css) return c.text("Pack file not found", 404);
  return c.text(css, 200, baseHeaders("text/css; charset=utf-8", etag));
});

app.get("/packs/:slug/shadcn-theme.css", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${brand.slug}-shadcn-theme-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const css = await renderBrandThemeCss(c, brand.slug, "shadcn", includeCjk);
  if (!css) return c.text("Pack file not found", 404);
  return c.text(css, 200, baseHeaders("text/css; charset=utf-8", etag));
});

app.get("/packs/:slug/tokens.json", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.json({ error: "Brand not found" }, 404);
  const etag = buildEtag(`${brand.slug}-tokens-json`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readPackAssetText(c, `${brand.slug}/tokens.json`);
  if (!text) return c.json({ error: "Pack file not found" }, 404);
  return c.body(text, 200, baseHeaders("application/json; charset=utf-8", etag));
});

app.get("/packs/:slug/figma-variables.json", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.json({ error: "Brand not found" }, 404);
  const etag = buildEtag(`${brand.slug}-figma-vars`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readPackAssetText(c, `${brand.slug}/figma-variables.json`);
  if (!text) return c.json({ error: "Pack file not found" }, 404);
  return c.body(text, 200, baseHeaders("application/json; charset=utf-8", etag));
});

app.get("/packs/:slug/primitives.tsx", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const etag = buildEtag(`${brand.slug}-primitives`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const code = await readPackAssetText(c, `${brand.slug}/primitives.tsx`);
  if (!code) return c.text("Pack file not found", 404);
  return c.text(code, 200, baseHeaders("text/plain; charset=utf-8", etag));
});

app.get("/packs/:slug/examples/:scene", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const sceneId = c.req.param("scene").replace(/\.tsx$/i, "");
  // Strict scene whitelist: prevents prototype lookup (e.g. "constructor", "toString") & path traversal
  const matchedScene = brand.scenes.find((s) => s.id !== "primitives" && s.id === sceneId);
  if (!matchedScene) {
    return c.text(`Scene "${sceneId}" not found`, 404, {
      "X-Content-Type-Options": "nosniff",
    });
  }

  const etag = buildEtag(`${brand.slug}-ex-${matchedScene.id}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const code = await readPackAssetText(c, `${brand.slug}/${matchedScene.file}`);
  if (!code) return c.text(`Scene "${sceneId}" not found`, 404);
  return c.text(code, 200, baseHeaders("text/plain; charset=utf-8", etag));
});

app.get("/packs/:slug/bundle.zip", async (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${brand.slug}-zip-${includeCjk ? "cjk" : "base"}-${origin}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  let zipBytes: Uint8Array | null = null;
  if (origin === CANONICAL_PRODUCTION_ORIGIN) {
    zipBytes = await readPackAssetBytes(
      c,
      `${brand.slug}/${includeCjk ? "bundle-cjk.zip" : "bundle.zip"}`
    );
  }

  if (!zipBytes) {
    // Dynamic DEFLATE ZIP for whitelisted localhost/127.0.0.1 dev origins
    const [brandJson, rawSkill, rawDesign, baseCss, tokensJson, figmaJson, primitives] =
      await Promise.all([
        readPackAssetText(c, `${brand.slug}/brand.json`),
        readPackAssetText(c, `${brand.slug}/SKILL.md`),
        readPackAssetText(c, `${brand.slug}/DESIGN.md`),
        readPackAssetText(c, `${brand.slug}/tokens.css`),
        readPackAssetText(c, `${brand.slug}/tokens.json`),
        readPackAssetText(c, `${brand.slug}/figma-variables.json`),
        readPackAssetText(c, `${brand.slug}/primitives.tsx`),
      ]);
    if (!brandJson || !rawSkill || !rawDesign || !baseCss || !primitives) {
      return c.text("Pack archive unavailable", 500);
    }

    const manifest = JSON.parse(brandJson) as BrandManifest;
    const files: Array<{ name: string; content: string }> = [
      { name: `${brand.slug}/brand.json`, content: brandJson },
      {
        name: `${brand.slug}/SKILL.md`,
        content: renderSkillMd({ skillMd: rawSkill, manifest: brand }, { origin, includeCjk }),
      },
      {
        name: `${brand.slug}/DESIGN.md`,
        content: renderDesignMd({ designMd: rawDesign }, { includeCjk }),
      },
      { name: `${brand.slug}/tokens.css`, content: appendCjkRulesToCss(baseCss, includeCjk) },
      {
        name: `${brand.slug}/tailwind-v4.css`,
        content: buildTailwindV4ThemeCss({ manifest, tokensCss: baseCss }, { includeCjk }),
      },
      {
        name: `${brand.slug}/shadcn-theme.css`,
        content: buildShadcnCssVariables({ manifest, tokensCss: baseCss }, { includeCjk }),
      },
      ...(tokensJson ? [{ name: `${brand.slug}/tokens.json`, content: tokensJson }] : []),
      ...(figmaJson ? [{ name: `${brand.slug}/figma-variables.json`, content: figmaJson }] : []),
      { name: `${brand.slug}/primitives.tsx`, content: primitives },
    ];

    for (const scene of brand.scenes) {
      if (scene.id === "primitives") continue;
      const code = await readPackAssetText(c, `${brand.slug}/${scene.file}`);
      if (code) {
        files.push({ name: `${brand.slug}/${scene.file}`, content: code });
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
      "Content-Disposition": `attachment; filename="tonenote-${brand.slug}.zip"`,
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
 * 2. Catalog & Filterable API Endpoints (/api/brands, /api/brands.json)
 * ============================================================================ */

function handleBrandsCatalog(c: AppContext) {
  const url = new URL(c.req.url);
  const origin = resolveAllowedOrigin(url);
  const q = c.req.query("q");
  const kind = c.req.query("kind");
  const mode = c.req.query("mode");
  const category = c.req.query("category");

  const filterSig = `${q ?? ""}|${kind ?? ""}|${mode ?? ""}|${category ?? ""}|${origin}`;
  const etag = buildEtag(`brands-${filterSig}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const filtered = filterBrands({ q, kind, mode, category });

  return c.json(
    {
      generatedAt: tonenoteManifestIndex.generatedAt,
      contentHash: tonenoteManifestIndex.contentHash,
      total: filtered.length,
      brands: filtered.map((b) => ({
        id: b.id,
        slug: b.slug,
        name: b.name,
        tagline: b.tagline,
        kind: b.kind,
        category: b.category,
        defaultMode: b.defaultMode,
        supportsModes: b.supportsModes,
        ...(b.modeProvenance ? { modeProvenance: b.modeProvenance } : {}),
        ...(b.sourceSurface ? { sourceSurface: b.sourceSurface } : {}),
        ...(b.openSource ? { openSource: b.openSource } : {}),
        ...(b.references && b.references.length > 0 ? { references: b.references } : {}),
        swatches: b.swatches,
        signatureTraits: b.signatureTraits,
        scenes: b.scenes,
        endpoints: {
          brandJson: `${origin}/packs/${b.slug}/brand.json`,
          skillMd: `${origin}/packs/${b.slug}/SKILL.md`,
          designMd: `${origin}/packs/${b.slug}/DESIGN.md`,
          tokensCss: `${origin}/packs/${b.slug}/tokens.css`,
          tailwindV4Css: `${origin}/packs/${b.slug}/tailwind-v4.css`,
          shadcnThemeCss: `${origin}/packs/${b.slug}/shadcn-theme.css`,
          tokensJson: `${origin}/packs/${b.slug}/tokens.json`,
          figmaVariablesJson: `${origin}/packs/${b.slug}/figma-variables.json`,
          primitivesTsx: `${origin}/packs/${b.slug}/primitives.tsx`,
          bundleZip: `${origin}/packs/${b.slug}/bundle.zip`,
        },
      })),
    },
    200,
    baseHeaders("application/json; charset=utf-8", etag, META_CACHE_CONTROL)
  );
}

app.get("/api/brands.json", handleBrandsCatalog);
app.get("/api/brands", handleBrandsCatalog);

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

  const brandRows = tonenoteManifestIndex.brands
    .filter((b) => b.kind === "brand")
    .map(
      (b) =>
        `- **${b.name.en}** (\`${b.slug}\`, ${b.defaultMode}-first): ${b.tagline.en} — ${origin}/packs/${b.slug}/SKILL.md`
    )
    .join("\n");

  const movementRows = tonenoteManifestIndex.brands
    .filter((b) => b.kind === "movement")
    .map(
      (b) =>
        `- **${b.name.en}** (\`${b.slug}\`, ${b.defaultMode}-first): ${b.tagline.en} — ${origin}/packs/${b.slug}/SKILL.md`
    )
    .join("\n");

  const doc = `# ToneNote · 氛围手册

> Curating iconic UI aesthetics into context packs coding agents actually follow.
> 收藏顶级界面美学，写成 AI 读得懂的氛围手册。

## Discovery & Machine Endpoints
- **Remote MCP Server (Streamable HTTP JSON-RPC 2.0)**: ${origin}/mcp
- **Filterable Catalog JSON**: ${origin}/api/brands?q=&kind=brand|movement&mode=light|dark&category=
- **Full Expanded Index (all scene URLs)**: ${origin}/llms-full.txt
- **Per-System Files**: \`/packs/<slug>/{SKILL.md,DESIGN.md,tokens.css,tailwind-v4.css,shadcn-theme.css,tokens.json,figma-variables.json,brand.json,primitives.tsx,examples/<scene>.tsx,bundle.zip}\`
- **CJK Mixed Typography Guardrails**: Append \`?cjk=1\` to \`SKILL.md\`, \`DESIGN.md\`, \`tokens.css\`, \`tailwind-v4.css\`, \`shadcn-theme.css\`, or \`bundle.zip\`.

## Brand Design Systems (${tonenoteManifestIndex.brands.filter((b) => b.kind === "brand").length})
${brandRows}

## Visual Aesthetic Movements (${tonenoteManifestIndex.brands.filter((b) => b.kind === "movement").length})
${movementRows}
`;

  return c.text(doc, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

app.get("/llms-full.txt", (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`llms-full-${origin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const brandSections = tonenoteManifestIndex.brands
    .map((b) => {
      const slug = b.slug;
      const examples = b.scenes
        .filter((s) => s.id !== "primitives")
        .map((s) => `  - ${s.title.en}: ${origin}/packs/${slug}/${s.file}`)
        .join("\n");
      return `## ${b.name.en} (\`${slug}\`)
> ${b.tagline.en}

- Entry Skill (Read First): ${origin}/packs/${slug}/SKILL.md
- Manifest Metadata: ${origin}/packs/${slug}/brand.json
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
> Catalog JSON: ${origin}/api/brands.json
> Remote MCP: ${origin}/mcp

${brandSections}
`;

  return c.text(doc, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

const MCP_TOOLS = [
  {
    name: "list_design_systems",
    description:
      "List ToneNote's curated design systems and visual movements with optional kind, mode, and category filters.",
    inputSchema: {
      type: "object",
      properties: {
        kind: { type: "string", enum: ["all", "brand", "movement"] },
        mode: { type: "string", enum: ["all", "light", "dark"] },
        category: { type: "string" },
      },
    },
  },
  {
    name: "search_design_systems",
    description:
      "Search ToneNote design systems by aesthetic keywords, brand name, traits, or style cues.",
    inputSchema: {
      type: "object",
      required: ["query"],
      properties: {
        query: { type: "string", description: "Search keywords (English or Chinese)" },
        kind: { type: "string", enum: ["all", "brand", "movement"] },
        mode: { type: "string", enum: ["all", "light", "dark"] },
        category: { type: "string" },
        limit: { type: "number", minimum: 1, maximum: 200 },
      },
    },
  },
  {
    name: "get_system_skill",
    description:
      "Fetch the progressive entry SKILL.md for a specific design system slug (read this first before fetching detailed files).",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: { type: "string", description: "Brand slug, e.g. claude, notion, apple, linear" },
        cjk: { type: "boolean", description: "Include CJK + Latin mixed typography guardrails" },
      },
    },
  },
  {
    name: "get_system_file",
    description:
      "Fetch a specific file from a ToneNote context pack (brand.json, SKILL.md, DESIGN.md, tokens.css, tailwind-v4.css, shadcn-theme.css, tokens.json, figma-variables.json, primitives.tsx, or examples/<scene>.tsx).",
    inputSchema: {
      type: "object",
      required: ["slug", "file"],
      properties: {
        slug: { type: "string" },
        file: {
          type: "string",
          description:
            "File path within the pack, e.g. DESIGN.md, tokens.css, tailwind-v4.css, shadcn-theme.css, primitives.tsx, examples/landing.tsx",
        },
        cjk: { type: "boolean" },
      },
    },
  },
  {
    name: "get_design_tokens",
    description:
      "Fetch design tokens for a brand in CSS custom properties ('css'), Tailwind CSS v4 ('tailwind-v4'), shadcn/ui ('shadcn'), W3C DTCG 2025.10 ('dtcg'), or Figma Variables native JSON ('figma').",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: { type: "string" },
        format: {
          type: "string",
          enum: ["css", "tailwind-v4", "shadcn", "dtcg", "figma"],
          default: "css",
        },
        cjk: { type: "boolean" },
      },
    },
  },
] as const;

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
    const items = filterBrands({
      kind: typeof args.kind === "string" ? args.kind : undefined,
      mode: typeof args.mode === "string" ? args.mode : undefined,
      category: typeof args.category === "string" ? args.category : undefined,
    }).map((b) => ({
      slug: b.slug,
      name: b.name,
      kind: b.kind,
      category: b.category,
      defaultMode: b.defaultMode,
      supportsModes: b.supportsModes,
      tagline: b.tagline,
      ...(b.openSource ? { openSource: b.openSource } : {}),
      ...(b.references && b.references.length > 0 ? { references: b.references } : {}),
      skillUrl: `${origin}/packs/${b.slug}/SKILL.md`,
    }));
    return mcpTextResult(JSON.stringify({ total: items.length, systems: items }, null, 2));
  }

  if (name === "search_design_systems") {
    const query = typeof args.query === "string" ? args.query : "";
    const maxLimit = Math.max(200, tonenoteManifestIndex.brands.length);
    const limit =
      typeof args.limit === "number" && args.limit > 0
        ? Math.min(maxLimit, Math.floor(args.limit))
        : 12;
    const matches = filterBrands({
      q: query,
      kind: typeof args.kind === "string" ? args.kind : undefined,
      mode: typeof args.mode === "string" ? args.mode : undefined,
      category: typeof args.category === "string" ? args.category : undefined,
    })
      .slice(0, limit)
      .map((b) => ({
        slug: b.slug,
        name: b.name,
        kind: b.kind,
        category: b.category,
        defaultMode: b.defaultMode,
        tagline: b.tagline,
        signatureTraits: b.signatureTraits.en,
        ...(b.openSource ? { openSource: b.openSource } : {}),
        ...(b.references && b.references.length > 0 ? { references: b.references } : {}),
        skillUrl: `${origin}/packs/${b.slug}/SKILL.md`,
      }));
    return mcpTextResult(
      JSON.stringify({ query, total: matches.length, systems: matches }, null, 2)
    );
  }

  if (name === "get_system_skill") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const brand = findBrand(slug);
    if (!brand) return mcpTextResult(`Unknown design system slug "${slug}".`, true);
    const rawSkill = await readPackAssetText(c, `${brand.slug}/SKILL.md`);
    if (!rawSkill) return mcpTextResult(`SKILL.md unavailable for "${slug}".`, true);
    const includeCjk = Boolean(args.cjk);
    return mcpTextResult(
      renderSkillMd({ skillMd: rawSkill, manifest: brand }, { origin, includeCjk })
    );
  }

  if (name === "get_system_file") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const file = typeof args.file === "string" ? args.file.replace(/^\/+/, "") : "";
    const includeCjk = Boolean(args.cjk);
    const brand = findBrand(slug);
    if (!brand) return mcpTextResult(`Unknown design system slug "${slug}".`, true);

    const allowedStaticFiles = new Set([
      "brand.json",
      "SKILL.md",
      "DESIGN.md",
      "tokens.css",
      "tailwind-v4.css",
      "shadcn-theme.css",
      "tokens.json",
      "figma-variables.json",
      "primitives.tsx",
      ...brand.scenes.filter((s) => s.id !== "primitives").map((s) => s.file),
    ]);
    if (!allowedStaticFiles.has(file)) {
      return mcpTextResult(
        `File "${file}" is not available for "${slug}". Allowed: ${[...allowedStaticFiles].join(", ")}`,
        true
      );
    }

    if (file === "tailwind-v4.css" || file === "shadcn-theme.css") {
      const css = await renderBrandThemeCss(
        c,
        brand.slug,
        file === "tailwind-v4.css" ? "tailwind-v4" : "shadcn",
        includeCjk
      );
      return css ? mcpTextResult(css) : mcpTextResult(`Unable to read "${slug}/${file}".`, true);
    }

    const text = await readPackAssetText(c, `${brand.slug}/${file}`);
    if (!text) return mcpTextResult(`Unable to read "${slug}/${file}".`, true);
    if (file === "SKILL.md") {
      return mcpTextResult(
        renderSkillMd({ skillMd: text, manifest: brand }, { origin, includeCjk })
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
    const brand = findBrand(slug);
    if (!brand) return mcpTextResult(`Unknown design system slug "${slug}".`, true);

    if (format === "tailwind-v4" || format === "shadcn") {
      const css = await renderBrandThemeCss(c, brand.slug, format, includeCjk);
      return css
        ? mcpTextResult(css)
        : mcpTextResult(`${format} theme CSS unavailable for "${slug}".`, true);
    }
    if (format === "dtcg") {
      const text = await readPackAssetText(c, `${brand.slug}/tokens.json`);
      return text
        ? mcpTextResult(text)
        : mcpTextResult(`DTCG tokens unavailable for "${slug}".`, true);
    }
    if (format === "figma") {
      const text = await readPackAssetText(c, `${brand.slug}/figma-variables.json`);
      return text
        ? mcpTextResult(text)
        : mcpTextResult(`Figma variables unavailable for "${slug}".`, true);
    }
    const baseCss = await readPackAssetText(c, `${brand.slug}/tokens.css`);
    if (!baseCss) return mcpTextResult(`tokens.css unavailable for "${slug}".`, true);
    return mcpTextResult(appendCjkRulesToCss(baseCss, includeCjk));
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
    { path: "/compare", priority: "0.88" },
    { path: "/playground", priority: "0.88" },
    { path: "/about", priority: "0.85" },
    ...tonenoteManifestIndex.brands.map((b) => ({
      path: `/brands/${b.slug}`,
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

  const brandMatch = strippedPath.match(/^\/brands\/([^/]+)(?:\/preview\/([^/]+))?\/?$/);
  if (brandMatch) {
    const brand = findBrand(brandMatch[1]);
    if (brand) {
      const zhAlternateUrl = `${seoOrigin}/zh/brands/${brand.slug}`;
      const enAlternateUrl = `${seoOrigin}/en/brands/${brand.slug}`;
      return {
        htmlLang,
        ogLocale,
        title:
          locale === "en"
            ? `${brand.name.en} — ToneNote`
            : `${brand.name.zh} ｜ ToneNote · 氛围手册`,
        description:
          locale === "en"
            ? `${brand.tagline.en} — ${brand.tagline.zh}`
            : `${brand.tagline.zh} — ${brand.tagline.en}`,
        canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
        zhAlternateUrl,
        enAlternateUrl,
        ogImageUrl,
      };
    }
  }

  const normalizedSection = strippedPath.replace(/\/+$/, "") || "/";
  if (normalizedSection === "/compare") {
    const zhAlternateUrl = `${seoOrigin}/zh/compare`;
    const enAlternateUrl = `${seoOrigin}/en/compare`;
    return {
      htmlLang,
      ogLocale,
      title:
        locale === "en"
          ? "Side-by-Side Compare — ToneNote"
          : "双风格同屏对比 ｜ ToneNote · 氛围手册",
      description:
        locale === "en"
          ? `Compare any two of ToneNote's ${tonenoteManifestIndex.brands.length} open-source design systems and visual aesthetic movements side by side in live interactive scenes.`
          : `在 ToneNote 的 ${tonenoteManifestIndex.brands.length} 套开源品牌设计与美学流派中任选两套，同屏实时交互对比布局、排版与材质。`,
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl,
    };
  }
  if (normalizedSection === "/playground") {
    const zhAlternateUrl = `${seoOrigin}/zh/playground`;
    const enAlternateUrl = `${seoOrigin}/en/playground`;
    return {
      htmlLang,
      ogLocale,
      title:
        locale === "en"
          ? "Interactive Token Playground — ToneNote"
          : "交互式 Token 实验室 ｜ ToneNote · 氛围手册",
      description:
        locale === "en"
          ? `Customize any of ToneNote's ${tonenoteManifestIndex.brands.length} curated design systems live — tune colors, polarity, radii, typography, inspect WCAG 2.1 AA contrast, and export Tailwind v4, shadcn/ui, or W3C DTCG tokens.`
          : `基于 ToneNote 的 ${tonenoteManifestIndex.brands.length} 套设计系统在线实时调优明暗、色板、圆角与字型，实时验算 WCAG 2.1 AA 对比度并导出 Tailwind v4、shadcn/ui 与 W3C DTCG Token。`,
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

  const totalCount = tonenoteManifestIndex.brands.length;
  const brandCount = tonenoteManifestIndex.brands.filter((b) => b.kind === "brand").length;
  const movementCount = totalCount - brandCount;
  const zhAlternateUrl = `${seoOrigin}/zh`;
  const enAlternateUrl = `${seoOrigin}/en`;
  return {
    htmlLang,
    ogLocale,
    title:
      locale === "en"
        ? "ToneNote — Open-Source UI Design Systems & Visual Aesthetics"
        : "ToneNote · 氛围手册 — 开源 UI 设计系统与美学图鉴",
    description:
      locale === "en"
        ? `Curating iconic UI aesthetics into context packs coding agents actually follow. ${totalCount} open-source design systems (${brandCount} brands + ${movementCount} visual movements: SKILL.md + DESIGN.md + tokens.css + React).`
        : `收藏顶级界面美学，写成 AI 读得懂的氛围手册。收录 ${totalCount} 套精选开源设计系统（${brandCount} 品牌系统 + ${movementCount} 视觉流派：SKILL.md + DESIGN.md + tokens.css + React 源码）。`,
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
