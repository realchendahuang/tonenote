import { describe, expect, it } from "vitest";
import app from "./index.ts";
import {
  buildLocalizedHref,
  resolveLocaleFromLocation,
  stripLocalePrefix,
} from "../src/lib/locale-url.ts";

describe("ToneNote V2 Hono Edge Worker", () => {
  it("serves progressive SKILL.md, DESIGN.md, and tokens.css endpoints with optional ?cjk=1", async () => {
    const skillRes = await app.request("https://tonenote.dev/packs/claude/SKILL.md");
    expect(skillRes.status).toBe(200);
    const skillText = await skillRes.text();
    expect(skillText).toContain("https://tonenote.dev/packs/claude/DESIGN.md");
    expect(skillText).toContain("examples/content-or-chat.tsx");

    const cssRes = await app.request("https://tonenote.dev/packs/apple/tokens.css?cjk=1");
    expect(cssRes.status).toBe(200);
    const cssText = await cssRes.text();
    expect(cssText).toContain(".apple-lg-regular");
    expect(cssText).toContain(".tn-prose-cjk");
  });

  it("serves verbatim example TSX files and ZIP bundle", async () => {
    const workspaceRes = await app.request(
      "https://tonenote.dev/packs/notion/examples/workspace.tsx"
    );
    expect(workspaceRes.status).toBe(200);
    const workspaceText = await workspaceRes.text();
    expect(workspaceText).toContain("NotionWorkspaceExample");

    const zipRes = await app.request("https://tonenote.dev/packs/apple/bundle.zip");
    expect(zipRes.status).toBe(200);
    expect(zipRes.headers.get("content-type")).toBe("application/zip");
    expect(zipRes.headers.get("content-disposition")).toContain("tonenote-apple.zip");
    const buf = new Uint8Array(await zipRes.arrayBuffer());
    expect(buf[0]).toBe(0x50);
    expect(buf[1]).toBe(0x4b);
    expect(buf[2]).toBe(0x03);
    expect(buf[3]).toBe(0x04);
  });

  it("serves /api/brands.json and /llms.txt", async () => {
    const brandsRes = await app.request("https://tonenote.dev/api/brands.json");
    expect(brandsRes.status).toBe(200);
    const brandsJson = (await brandsRes.json()) as {
      brands: Array<{ slug: string; kind: string }>;
    };
    expect(brandsJson.brands.map((b) => b.slug)).toEqual([
      "claude",
      "notion",
      "apple",
      "material-3",
      "linear",
      "stripe",
      "vercel-geist",
      "ibm-carbon",
      "nothing-os",
      "neumorphism",
      "neo-brutalism",
      "swiss-international",
      "retro-terminal",
      "tactile-industrial",
      "claymorphism",
      "fluent-2",
      "figma-ui3",
      "duolingo",
      "airbnb",
      "shopify-polaris",
      "github-primer",
      "retro-os",
      "frutiger-aero",
      "luxury-editorial",
      "hand-drawn",
      "neo-oriental",
      "tactical-hud",
      "risograph",
      "art-deco",
      "skeuomorphism",
      "spotify",
      "supabase",
      "raycast",
      "discord",
      "gov-uk",
      "ant-design",
      "wise",
      "posthog",
      "the-verge",
      "pixel-arcade",
      "e-ink",
      "vaporwave",
      "y2k-chrome",
      "aurora-glass",
      "biophilic",
      "memphis-pop",
      "dark-academia",
      "analog-film",
    ]);
    expect(brandsJson.brands.filter((b) => b.kind === "brand")).toHaveLength(24);
    expect(brandsJson.brands.filter((b) => b.kind === "movement")).toHaveLength(24);

    const llmsRes = await app.request("https://tonenote.dev/llms.txt");
    expect(llmsRes.status).toBe(200);
    const llmsText = await llmsRes.text();
    expect(llmsText).toContain("# ToneNote · 氛围手册");
    expect(llmsText).toContain("收藏顶级界面美学，写成 AI 读得懂的氛围手册。");
    expect(llmsText).not.toContain("Set the tone");
    expect(llmsText).toContain("https://tonenote.dev/packs/claude/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/notion/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/apple/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/linear/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/claymorphism/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/fluent-2/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/github-primer/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/risograph/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/skeuomorphism/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/spotify/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/gov-uk/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/the-verge/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/pixel-arcade/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/vaporwave/SKILL.md");
    expect(llmsText).toContain("https://tonenote.dev/packs/analog-film/SKILL.md");
  });

  it("serves SEO /robots.txt and /sitemap.xml endpoints", async () => {
    const robotsRes = await app.request("https://tonenote.cherrybook.cc/robots.txt");
    expect(robotsRes.status).toBe(200);
    expect(robotsRes.headers.get("content-type")).toContain("text/plain");
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Allow: /");
    expect(robotsText).toContain("Sitemap: https://tonenote.cherrybook.cc/sitemap.xml");

    const sitemapRes = await app.request("https://tonenote.cherrybook.cc/sitemap.xml");
    expect(sitemapRes.status).toBe(200);
    expect(sitemapRes.headers.get("content-type")).toContain("application/xml");
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en</loc>");
    expect(sitemapText).not.toContain("/foundations");
    expect(sitemapText).not.toContain("/craft");
    expect(sitemapText).not.toContain("/guide");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/about</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/about</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/brands/claude</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/brands/notion</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/brands/apple</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/brands/notion</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/brands/apple</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/llms.txt</loc>");

    const workersDevSitemap = await app.request("https://tonenote.workers.dev/sitemap.xml");
    expect(workersDevSitemap.status).toBe(200);
    const workersDevText = await workersDevSitemap.text();
    expect(workersDevText).toContain("<loc>https://tonenote.cherrybook.cc/</loc>");
  });

  it("resolves and rewrites URL locales cleanly across path prefixes and ?lang= fallback", () => {
    expect(resolveLocaleFromLocation("/")).toBe("zh");
    expect(resolveLocaleFromLocation("/zh/brands/notion")).toBe("zh");
    expect(resolveLocaleFromLocation("/en/brands/notion")).toBe("en");
    expect(resolveLocaleFromLocation("/brands/notion", "?lang=en")).toBe("en");
    expect(resolveLocaleFromLocation("/zh/brands/notion", "?lang=en")).toBe("en");
    expect(stripLocalePrefix("/en/brands/claude")).toBe("/brands/claude");
    expect(stripLocalePrefix("/zh")).toBe("/");
    expect(buildLocalizedHref("/", "en")).toBe("/en");
    expect(buildLocalizedHref("/zh/brands/notion", "en", "?scene=primitives&lang=zh")).toBe(
      "/en/brands/notion?scene=primitives"
    );
    expect(buildLocalizedHref("/brands/apple", "zh", "?mode=dark")).toBe(
      "/zh/brands/apple?mode=dark"
    );
  });
});
