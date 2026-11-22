import { Hono } from "hono";
import { cors } from "hono/cors";
import {
  appendCjkRulesToCss,
  buildBrandZipBytes,
  renderDesignMd,
  renderSkillMd,
  type BrandPack,
} from "@tonenote/core";
import { tonenoteBundle } from "@tonenote/core/generated";

type Bindings = {
  ASSETS: Fetcher;
};

const CANONICAL_PRODUCTION_ORIGIN = "https://tonenote.cherrybook.cc";

const app = new Hono<{ Bindings: Bindings }>();

app.use("/packs/*", cors());
app.use("/api/*", cors());

function findBrand(slug: string): BrandPack | undefined {
  return tonenoteBundle.brands.find((b) => b.manifest.slug === slug);
}

function isCjkEnabled(flag: string | undefined): boolean {
  return flag === "1" || flag === "true";
}

function resolveSeoOrigin(url: URL): string {
  if (url.hostname.endsWith(".workers.dev")) {
    return CANONICAL_PRODUCTION_ORIGIN;
  }
  return url.origin;
}

app.get("/packs/:slug/SKILL.md", (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const origin = new URL(c.req.url).origin;
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  return c.text(renderSkillMd(brand, { origin, includeCjk }), 200, {
    "Content-Type": "text/markdown; charset=utf-8",
  });
});

app.get("/packs/:slug/DESIGN.md", (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  return c.text(renderDesignMd(brand, { includeCjk }), 200, {
    "Content-Type": "text/markdown; charset=utf-8",
  });
});

app.get("/packs/:slug/tokens.css", (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  return c.text(appendCjkRulesToCss(brand.tokensCss, includeCjk), 200, {
    "Content-Type": "text/css; charset=utf-8",
  });
});

app.get("/packs/:slug/primitives.tsx", (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  return c.text(brand.primitivesCode, 200, {
    "Content-Type": "text/plain; charset=utf-8",
  });
});

app.get("/packs/:slug/examples/:scene", (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const sceneId = c.req.param("scene").replace(/\.tsx$/i, "");
  const code = brand.examples[sceneId];
  if (!code) return c.text(`Scene "${sceneId}" not found`, 404);
  return c.text(code, 200, {
    "Content-Type": "text/plain; charset=utf-8",
  });
});

app.get("/packs/:slug/bundle.zip", (c) => {
  const brand = findBrand(c.req.param("slug"));
  if (!brand) return c.text("Brand not found", 404);
  const origin = new URL(c.req.url).origin;
  const includeCjk = isCjkEnabled(c.req.query("cjk"));
  const zipBytes = buildBrandZipBytes(brand, { origin, includeCjk });
  return new Response(zipBytes.slice().buffer, {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="tonenote-${brand.manifest.slug}.zip"`,
    },
  });
});

app.get("/api/brands.json", (c) => {
  const origin = new URL(c.req.url).origin;
  return c.json({
    generatedAt: tonenoteBundle.generatedAt,
    brands: tonenoteBundle.brands.map((b) => ({
      id: b.manifest.id,
      slug: b.manifest.slug,
      name: b.manifest.name,
      tagline: b.manifest.tagline,
      kind: b.manifest.kind ?? "brand",
      category: b.manifest.category,
      defaultMode: b.manifest.defaultMode,
      supportsModes: b.manifest.supportsModes,
      swatches: b.manifest.swatches,
      signatureTraits: b.manifest.signatureTraits,
      scenes: b.manifest.scenes,
      endpoints: {
        skillMd: `${origin}/packs/${b.manifest.slug}/SKILL.md`,
        designMd: `${origin}/packs/${b.manifest.slug}/DESIGN.md`,
        tokensCss: `${origin}/packs/${b.manifest.slug}/tokens.css`,
        primitivesTsx: `${origin}/packs/${b.manifest.slug}/primitives.tsx`,
        bundleZip: `${origin}/packs/${b.manifest.slug}/bundle.zip`,
      },
    })),
  });
});

app.get("/llms.txt", (c) => {
  const origin = new URL(c.req.url).origin;
  const brandSections = tonenoteBundle.brands
    .map((b) => {
      const slug = b.manifest.slug;
      const examples = b.manifest.scenes
        .filter((s) => s.id !== "primitives")
        .map((s) => `  - ${s.title.en}: ${origin}/packs/${slug}/${s.file}`)
        .join("\n");
      return `## ${b.manifest.name.en} (\`${slug}\`)
> ${b.manifest.tagline.en}

- Entry Skill (Read First): ${origin}/packs/${slug}/SKILL.md
- Design Bible: ${origin}/packs/${slug}/DESIGN.md
- Design Tokens CSS: ${origin}/packs/${slug}/tokens.css
- Signature Primitives: ${origin}/packs/${slug}/primitives.tsx
- Full Archive ZIP: ${origin}/packs/${slug}/bundle.zip
- Scene Examples:
${examples}
- Optional CJK Mixed Typography Guardrails: append \`?cjk=1\` to SKILL.md, DESIGN.md, tokens.css, or bundle.zip.`;
    })
    .join("\n\n");

  const doc = `# ToneNote · 氛围手册

> Curating iconic UI aesthetics into context packs coding agents actually follow.
> 收藏顶级界面美学，写成 AI 读得懂的氛围手册。
> Catalog JSON: ${origin}/api/brands.json

${brandSections}
`;

  return c.text(doc, 200, { "Content-Type": "text/plain; charset=utf-8" });
});

app.get("/robots.txt", (c) => {
  const seoOrigin = resolveSeoOrigin(new URL(c.req.url));
  const body = `User-agent: *
Allow: /

Sitemap: ${seoOrigin}/sitemap.xml
`;
  return c.text(body, 200, { "Content-Type": "text/plain; charset=utf-8" });
});

app.get("/sitemap.xml", (c) => {
  const seoOrigin = resolveSeoOrigin(new URL(c.req.url));
  const lastmod = tonenoteBundle.generatedAt.slice(0, 10);
  const urls = [
    { loc: `${seoOrigin}/`, priority: "1.0" },
    { loc: `${seoOrigin}/zh`, priority: "1.0" },
    { loc: `${seoOrigin}/en`, priority: "1.0" },
    ...["about"].flatMap((section) => [
      { loc: `${seoOrigin}/${section}`, priority: "0.85" },
      { loc: `${seoOrigin}/zh/${section}`, priority: "0.85" },
      { loc: `${seoOrigin}/en/${section}`, priority: "0.85" },
    ]),
    ...tonenoteBundle.brands.flatMap((b) => [
      { loc: `${seoOrigin}/brands/${b.manifest.slug}`, priority: "0.9" },
      { loc: `${seoOrigin}/zh/brands/${b.manifest.slug}`, priority: "0.9" },
      { loc: `${seoOrigin}/en/brands/${b.manifest.slug}`, priority: "0.9" },
    ]),
    { loc: `${seoOrigin}/llms.txt`, priority: "0.8" },
  ];

  const items = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>
`;
  return c.text(xml, 200, { "Content-Type": "application/xml; charset=utf-8" });
});

function resolvePageMeta(url: URL): {
  htmlLang: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogImageUrl: string;
} {
  const seoOrigin = resolveSeoOrigin(url);
  const ogImageUrl = `${seoOrigin}/og-image.png`;
  const queryLang = url.searchParams.get("lang");
  const prefixMatch = url.pathname.match(/^\/(zh|en)(?=\/|$)/);
  const locale: "zh" | "en" =
    queryLang === "en" || queryLang === "zh"
      ? queryLang
      : prefixMatch?.[1] === "en"
        ? "en"
        : "zh";
  const htmlLang = locale === "en" ? "en" : "zh-CN";
  const strippedPath = url.pathname.replace(/^\/(zh|en)(?=\/|$)/, "") || "/";

  const brandMatch = strippedPath.match(/^\/brands\/([^/]+)(?:\/preview\/([^/]+))?\/?$/);
  if (brandMatch) {
    const brand = findBrand(brandMatch[1]);
    if (brand) {
      return {
        htmlLang,
        title:
          locale === "en"
            ? `${brand.manifest.name.en} — ToneNote`
            : `${brand.manifest.name.zh} ｜ ToneNote · 氛围手册`,
        description:
          locale === "en"
            ? `${brand.manifest.tagline.en} — ${brand.manifest.tagline.zh}`
            : `${brand.manifest.tagline.zh} — ${brand.manifest.tagline.en}`,
        canonicalUrl: `${seoOrigin}/${locale}/brands/${brand.manifest.slug}`,
        ogImageUrl,
      };
    }
  }

  const sectionMeta: Record<
    string,
    { title: { zh: string; en: string }; description: { zh: string; en: string } }
  > = {
    "/about": {
      title: {
        zh: "关于 ｜ ToneNote · 氛围手册",
        en: "About — ToneNote",
      },
      description: {
        zh: "收藏顶级界面美学，写成 AI 读得懂的氛围手册。了解 ToneNote 的初心、同源上下文原则与 Clean-room 开源规范。",
        en: "Curating iconic UI aesthetics into context packs coding agents actually follow. Principles, clean-room policy, and open-source mission.",
      },
    },
  };

  const normalizedSection = strippedPath.replace(/\/+$/, "") || "/";
  if (sectionMeta[normalizedSection]) {
    const entry = sectionMeta[normalizedSection];
    return {
      htmlLang,
      title: entry.title[locale],
      description: entry.description[locale],
      canonicalUrl: `${seoOrigin}/${locale}${normalizedSection}`,
      ogImageUrl,
    };
  }

  return {
    htmlLang,
    title:
      locale === "en"
        ? "ToneNote — Open-Source UI Design Systems & Visual Aesthetics"
        : "ToneNote · 氛围手册 — 开源 UI 设计系统与美学图鉴",
    description:
      locale === "en"
        ? `Curating iconic UI aesthetics into context packs coding agents actually follow. ${tonenoteBundle.brands.length} open-source brand design systems and visual movements (SKILL.md + DESIGN.md + tokens.css + React).`
        : `收藏顶级界面美学，写成 AI 读得懂的氛围手册。收录 ${tonenoteBundle.brands.length} 套精选开源品牌设计系统与视觉美学流派（SKILL.md + DESIGN.md + tokens.css + React 源码）。`,
    canonicalUrl: prefixMatch || queryLang ? `${seoOrigin}/${locale}` : `${seoOrigin}/`,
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
