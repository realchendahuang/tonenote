import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import { Hono } from "hono";
import {
  baseHeaders,
  buildEtag,
  checkNotModified,
  filterSystems,
  getSystemCluster,
  META_CACHE_CONTROL,
  resolveAllowedOrigin,
  securityHeaders,
  type AppContext,
  type Bindings,
} from "../lib/shared.ts";

function handleSystemsCatalog(c: AppContext) {
  const url = new URL(c.req.url);
  const origin = resolveAllowedOrigin(url);
  const q = c.req.query("q");
  const kind = c.req.query("kind");
  const mode = c.req.query("mode");
  const category = c.req.query("category");
  const cluster = c.req.query("cluster");

  const filterSig = `${q ?? ""}|${kind ?? ""}|${mode ?? ""}|${category ?? ""}|${cluster ?? ""}|${origin}`;
  const etag = buildEtag(`systems-${filterSig}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const filtered = filterSystems({ q, kind, mode, category, cluster });

  return c.json(
    {
      generatedAt: tonenoteManifestIndex.generatedAt,
      contentHash: tonenoteManifestIndex.contentHash,
      total: filtered.length,
      systems: filtered.map((s) => {
        const systemCluster = getSystemCluster(s);
        return {
          id: s.id,
          slug: s.slug,
          name: s.name,
          tagline: s.tagline,
          kind: s.kind,
          category: s.category,
          ...(systemCluster ? { cluster: systemCluster } : {}),
          defaultMode: s.defaultMode,
          supportsModes: s.supportsModes,
          ...(s.modeProvenance ? { modeProvenance: s.modeProvenance } : {}),
          ...(s.sourceSurface ? { sourceSurface: s.sourceSurface } : {}),
          ...(s.openSource ? { openSource: s.openSource } : {}),
          ...(s.references && s.references.length > 0 ? { references: s.references } : {}),
          swatches: s.swatches,
          signatureTraits: s.signatureTraits,
          scenes: s.scenes,
          pageUrl:
            s.slug === "tone"
              ? `${origin}/zh/system`
              : `${origin}/zh/${s.kind === "theme" ? "themes" : "brands"}/${s.slug}`,
          ...(s.slug === "tone" ? { enPageUrl: `${origin}/en/system` } : {}),
          endpoints: {
            packJson: `${origin}/packs/${s.slug}/pack.json`,
            skillMd: `${origin}/packs/${s.slug}/SKILL.md`,
            designMd: `${origin}/packs/${s.slug}/DESIGN.md`,
            tokensCss: `${origin}/packs/${s.slug}/tokens.css`,
            tailwindV4Css: `${origin}/packs/${s.slug}/tailwind-v4.css`,
            shadcnThemeCss: `${origin}/packs/${s.slug}/shadcn-theme.css`,
            shadcnThemeRegistry: `${origin}/r/${s.slug}/theme.json`,
            tokensJson: `${origin}/packs/${s.slug}/tokens.json`,
            figmaVariablesJson: `${origin}/packs/${s.slug}/figma-variables.json`,
            primitivesTsx: `${origin}/packs/${s.slug}/primitives.tsx`,
            bundleZip: `${origin}/packs/${s.slug}/bundle.zip`,
            ogImage: `${origin}/og/${s.slug}.svg`,
            native: {
              swiftui: `${origin}/packs/${s.slug}/native/Tokens.swift`,
              compose: `${origin}/packs/${s.slug}/native/Theme.kt`,
              miniprogram: `${origin}/packs/${s.slug}/native/tokens.wxss`,
            },
          },
        };
      }),
    },
    200,
    baseHeaders("application/json; charset=utf-8", etag, META_CACHE_CONTROL)
  );
}

export const apiRouter = new Hono<{ Bindings: Bindings }>();

apiRouter.get("/systems.json", handleSystemsCatalog);
apiRouter.get("/systems", handleSystemsCatalog);

// Explicit 404 guard for unknown /api/* endpoints
apiRouter.all("/*", (c) =>
  c.json(
    { error: "API endpoint not found", path: new URL(c.req.url).pathname },
    404,
    securityHeaders()
  )
);
