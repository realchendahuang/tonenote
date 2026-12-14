import {
  appendCjkRulesToCss,
  buildShadcnCssVariables,
  buildTailwindV4ThemeCss,
  createCompressedZipArchive,
  renderDesignMd,
  renderSkillMd,
  type SystemManifest,
} from "@tonenote/core";
import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import { Hono } from "hono";
import {
  baseHeaders,
  buildEtag,
  checkNotModified,
  findSystem,
  isCjkEnabled,
  PACK_CACHE_CONTROL,
  readPackAssetText,
  renderSystemNativeTokens,
  renderSystemThemeCss,
  resolveAllowedOrigin,
  resolveNativeFormatFromFile,
  securityHeaders,
  type AppContext,
  type Bindings,
} from "../lib/shared.ts";

interface EdgeCacheLike {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
}

function getEdgeCache(): EdgeCacheLike | null {
  const globalCaches = (globalThis as { caches?: { default?: EdgeCacheLike } }).caches;
  if (!globalCaches || !globalCaches.default) {
    return null;
  }
  return globalCaches.default;
}

async function scheduleCachePut(
  c: AppContext,
  cache: EdgeCacheLike,
  key: Request,
  response: Response
): Promise<void> {
  const putPromise = cache.put(key, response).catch(() => undefined);
  try {
    c.executionCtx.waitUntil(putPromise);
  } catch {
    await putPromise;
  }
}

export const packsRouter = new Hono<{ Bindings: Bindings }>();

packsRouter.get("/dahuang/*", (c) => {
  const url = new URL(c.req.url);
  const rest = url.pathname.slice("/packs/dahuang".length) || "/";
  return c.redirect(`/packs/tone${rest}${url.search}`, 301);
});

packsRouter.get("/:slug/pack.json", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.json({ error: "System pack not found" }, 404, securityHeaders());
  const etag = buildEtag(`${system.slug}-pack-json`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readPackAssetText(c, `${system.slug}/pack.json`);
  if (!text) return c.json({ error: "Pack file not found" }, 404, securityHeaders());
  return c.body(text, 200, baseHeaders("application/json; charset=utf-8", etag));
});

packsRouter.get("/:slug/SKILL.md", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-skill-${includeCjk ? "cjk" : "base"}-${origin}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const rawSkill = await readPackAssetText(c, `${system.slug}/SKILL.md`);
  if (!rawSkill) return c.text("Pack file not found", 404, securityHeaders());
  const rendered = renderSkillMd({ skillMd: rawSkill, manifest: system }, { origin, includeCjk });
  return c.text(rendered, 200, baseHeaders("text/markdown; charset=utf-8", etag));
});

packsRouter.get("/:slug/DESIGN.md", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-design-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const rawDesign = await readPackAssetText(c, `${system.slug}/DESIGN.md`);
  if (!rawDesign) return c.text("Pack file not found", 404, securityHeaders());
  return c.text(
    renderDesignMd({ designMd: rawDesign }, { includeCjk }),
    200,
    baseHeaders("text/markdown; charset=utf-8", etag)
  );
});

packsRouter.get("/:slug/tokens.css", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-tokens-css-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  // Static _packs/<slug>/tokens.css already has fontImportUrls auto-injected at build time.
  const baseCss = await readPackAssetText(c, `${system.slug}/tokens.css`);
  if (!baseCss) return c.text("Pack file not found", 404, securityHeaders());
  return c.text(
    appendCjkRulesToCss(baseCss, includeCjk),
    200,
    baseHeaders("text/css; charset=utf-8", etag)
  );
});

packsRouter.get("/:slug/tone.css", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-tone-css-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const baseCss = await readPackAssetText(c, `${system.slug}/tone.css`);
  if (!baseCss) return c.text("Pack file not found", 404, securityHeaders());
  return c.text(
    appendCjkRulesToCss(baseCss, includeCjk),
    200,
    baseHeaders("text/css; charset=utf-8", etag)
  );
});

packsRouter.get("/:slug/tone-vanilla.js", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const etag = buildEtag(`${system.slug}-tone-vanilla-js`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const js = await readPackAssetText(c, `${system.slug}/tone-vanilla.js`);
  if (!js) return c.text("Pack file not found", 404, securityHeaders());
  return c.body(js, 200, baseHeaders("text/javascript; charset=utf-8", etag));
});

packsRouter.get("/:slug/tone-sdk.js", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const etag = buildEtag(`${system.slug}-tone-sdk-js`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const js = await readPackAssetText(c, `${system.slug}/tone-sdk.js`);
  if (!js) return c.text("Pack file not found", 404, securityHeaders());
  return c.body(js, 200, baseHeaders("text/javascript; charset=utf-8", etag));
});

packsRouter.get("/:slug/tailwind-v4.css", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-tailwind-v4-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const css = await renderSystemThemeCss(c, system.slug, "tailwind-v4", includeCjk);
  if (!css) return c.text("Pack file not found", 404, securityHeaders());
  return c.text(css, 200, baseHeaders("text/css; charset=utf-8", etag));
});

packsRouter.get("/:slug/shadcn-theme.css", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-shadcn-theme-${includeCjk ? "cjk" : "base"}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const css = await renderSystemThemeCss(c, system.slug, "shadcn", includeCjk);
  if (!css) return c.text("Pack file not found", 404, securityHeaders());
  return c.text(css, 200, baseHeaders("text/css; charset=utf-8", etag));
});

packsRouter.get("/:slug/tokens.json", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.json({ error: "System pack not found" }, 404, securityHeaders());
  const etag = buildEtag(`${system.slug}-tokens-json`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readPackAssetText(c, `${system.slug}/tokens.json`);
  if (!text) return c.json({ error: "Pack file not found" }, 404, securityHeaders());
  return c.body(text, 200, baseHeaders("application/json; charset=utf-8", etag));
});

packsRouter.get("/:slug/figma-variables.json", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.json({ error: "System pack not found" }, 404, securityHeaders());
  const etag = buildEtag(`${system.slug}-figma-vars`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const text = await readPackAssetText(c, `${system.slug}/figma-variables.json`);
  if (!text) return c.json({ error: "Pack file not found" }, 404, securityHeaders());
  return c.body(text, 200, baseHeaders("application/json; charset=utf-8", etag));
});

packsRouter.get("/:slug/primitives.tsx", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const etag = buildEtag(`${system.slug}-primitives`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const code = await readPackAssetText(c, `${system.slug}/primitives.tsx`);
  if (!code) return c.text("Pack file not found", 404, securityHeaders());
  return c.text(code, 200, baseHeaders("text/plain; charset=utf-8", etag));
});

packsRouter.get("/:slug/extensions.tsx", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const etag = buildEtag(`${system.slug}-extensions`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const code = await readPackAssetText(c, `${system.slug}/extensions.tsx`);
  if (!code) return c.text("Pack file not found", 404, securityHeaders());
  return c.text(code, 200, baseHeaders("text/plain; charset=utf-8", etag));
});

packsRouter.get("/:slug/showcase.tsx", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const etag = buildEtag(`${system.slug}-showcase`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const code = await readPackAssetText(c, `${system.slug}/showcase.tsx`);
  if (!code) return c.text("Pack file not found", 404, securityHeaders());
  return c.text(code, 200, baseHeaders("text/plain; charset=utf-8", etag));
});

packsRouter.get("/:slug/examples/:scene", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const sceneId = c.req.param("scene").replace(/\.tsx$/i, "");
  // Strict scene whitelist: prevents prototype lookup (e.g. "constructor", "toString") & path traversal
  const matchedScene = system.scenes.find((s) => s.id !== "primitives" && s.id === sceneId);
  if (!matchedScene) {
    return c.text(`Scene "${sceneId}" not found`, 404, securityHeaders());
  }

  const etag = buildEtag(`${system.slug}-ex-${matchedScene.id}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const code = await readPackAssetText(c, `${system.slug}/${matchedScene.file}`);
  if (!code) return c.text(`Scene "${sceneId}" not found`, 404, securityHeaders());
  return c.text(code, 200, baseHeaders("text/plain; charset=utf-8", etag));
});

// Universal Cross-Platform Native Exports (SwiftUI, Jetpack Compose, WeChat Mini Program)
packsRouter.get("/:slug/native/:file", async (c) => {
  const system = findSystem(c.req.param("slug"));
  const file = c.req.param("file");
  if (!system) {
    return c.json({ error: "System pack not found" }, 404, securityHeaders());
  }

  const format = resolveNativeFormatFromFile(system.slug, file);
  if (!format) {
    return c.json(
      {
        error: "Native token file not found",
        slug: system.slug,
        file,
        supported:
          system.slug === "tone"
            ? [
                "Tokens.swift",
                "Theme.kt",
                "tokens.wxss",
                "ToneTokens.swift",
                "ToneTheme.kt",
                "tone.wxss",
              ]
            : ["Tokens.swift", "Theme.kt", "tokens.wxss"],
      },
      404,
      securityHeaders()
    );
  }

  const etag = buildEtag(`${system.slug}-native-${format}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const rendered = await renderSystemNativeTokens(c, system.slug, format);
  if (!rendered) {
    return c.json(
      { error: "Native token export unavailable", slug: system.slug, file },
      404,
      securityHeaders()
    );
  }

  return c.body(rendered, 200, baseHeaders("text/plain; charset=utf-8", etag, PACK_CACHE_CONTROL));
});

// Dynamic Edge DEFLATE ZIP + Cloudflare Cache API
packsRouter.get("/:slug/bundle.zip", async (c) => {
  const system = findSystem(c.req.param("slug"));
  if (!system) return c.text("System pack not found", 404, securityHeaders());
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const etag = buildEtag(`${system.slug}-zip-${includeCjk ? "cjk" : "base"}-${origin}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  const edgeCache = getEdgeCache();
  const cacheKeyUrl = `${origin}/packs/${system.slug}/bundle.zip?v=${tonenoteManifestIndex.contentHash}&cjk=${includeCjk ? "1" : "0"}`;
  const cacheKey = new Request(cacheKeyUrl, { method: "GET" });

  if (edgeCache) {
    const cached = await edgeCache.match(cacheKey);
    if (cached) {
      return new Response(cached.body, {
        status: cached.status,
        statusText: cached.statusText,
        headers: new Headers(cached.headers),
      });
    }
  }

  const nonPrimitiveScenes = system.scenes.filter((scene) => scene.id !== "primitives");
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
    sceneCodes,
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
    Promise.all(
      nonPrimitiveScenes.map(async (scene) => ({
        file: scene.file,
        code: await readPackAssetText(c, `${system.slug}/${scene.file}`),
      }))
    ),
  ]);
  if (!packJson || !rawSkill || !rawDesign || !baseCss || !primitives) {
    return c.text("Pack archive unavailable", 500, securityHeaders());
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
    ...(extensionsCode ? [{ name: `${system.slug}/extensions.tsx`, content: extensionsCode }] : []),
    ...(showcaseCode ? [{ name: `${system.slug}/showcase.tsx`, content: showcaseCode }] : []),
  ];

  for (const scene of sceneCodes) {
    if (scene.code) {
      files.push({ name: `${system.slug}/${scene.file}`, content: scene.code });
    }
  }

  const zipBytes = await createCompressedZipArchive(files);

  const body = new Uint8Array(zipBytes.byteLength);
  body.set(zipBytes);
  const response = new Response(body, {
    status: 200,
    headers: {
      ...baseHeaders("application/zip", etag),
      "Content-Disposition": `attachment; filename="tonenote-${system.slug}.zip"`,
    },
  });

  if (edgeCache) {
    await scheduleCachePut(c, edgeCache, cacheKey, response.clone());
  }

  return response;
});

// Explicit 404 guard so unknown /packs/* paths never fall through to SPA HTML
packsRouter.all("/*", (c) =>
  c.json(
    { error: "Pack resource not found", path: new URL(c.req.url).pathname },
    404,
    securityHeaders()
  )
);
