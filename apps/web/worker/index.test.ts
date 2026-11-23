import { describe, expect, it } from "vitest";
import {
  buildLocalizedHref,
  resolveLocaleFromLocation,
  stripLocalePrefix,
} from "../src/lib/locale-url.ts";
import { CURATED_COMPARE_PAIRS, MOVEMENT_CLUSTER_GROUPS } from "../src/lib/style-discovery.ts";
import app, { resolvePageMeta } from "./index.ts";

describe("ToneNote V3 Hono Edge Worker", () => {
  it("serves progressive SKILL.md, DESIGN.md, tokens.css (auto-injected fonts), brand.json, DTCG & Figma JSON", async () => {
    const skillRes = await app.request("https://tonenote.cherrybook.cc/packs/claude/SKILL.md");
    expect(skillRes.status).toBe(200);
    expect(skillRes.headers.get("cache-control")).toContain("s-maxage=");
    expect(skillRes.headers.get("etag")).toMatch(/^"tn-/);
    expect(skillRes.headers.get("x-content-type-options")).toBe("nosniff");
    expect(skillRes.headers.get("access-control-allow-origin")).toBe("*");
    const skillText = await skillRes.text();
    expect(skillText).toContain("https://tonenote.cherrybook.cc/packs/claude/DESIGN.md");
    expect(skillText).toContain("https://tonenote.cherrybook.cc/packs/claude/tailwind-v4.css");
    expect(skillText).toContain("https://tonenote.cherrybook.cc/packs/claude/shadcn-theme.css");
    expect(skillText).toContain("https://tonenote.cherrybook.cc/packs/claude/tokens.json");
    expect(skillText).toContain("https://tonenote.cherrybook.cc/packs/claude/figma-variables.json");
    expect(skillText).toContain("examples/content-or-chat.tsx");

    // ETag conditional 304 Not Modified
    const etag = skillRes.headers.get("etag")!;
    const notModRes = await app.request("https://tonenote.cherrybook.cc/packs/claude/SKILL.md", {
      headers: { "If-None-Match": etag },
    });
    expect(notModRes.status).toBe(304);

    // Auto-injected @import font URLs on brands that omitted @import in raw tokens.css
    const linearCssRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/linear/tokens.css?cjk=1"
    );
    expect(linearCssRes.status).toBe(200);
    const linearCss = await linearCssRes.text();
    expect(linearCss).toContain('@import url("https://fonts.googleapis.com/');
    expect(linearCss).toContain(".tn-prose-cjk");

    // Brand-neutral CJK DESIGN.md (zero Anthropic leak on apple)
    const appleDesignRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/apple/DESIGN.md?cjk=1"
    );
    expect(appleDesignRes.status).toBe(200);
    const appleDesign = await appleDesignRes.text();
    expect(appleDesign).toContain("CJK + Latin Mixed Typography Rules");
    expect(appleDesign).not.toContain("--font-anthropic-serif");

    // New JSON endpoints: brand.json, tokens.json (DTCG 2025.10), figma-variables.json
    const brandJsonRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/pixel-arcade/brand.json"
    );
    expect(brandJsonRes.status).toBe(200);
    const brandJson = (await brandJsonRes.json()) as { slug: string; fontImportUrls: string[] };
    expect(brandJson.slug).toBe("pixel-arcade");
    expect(brandJson.fontImportUrls.length).toBeGreaterThan(0);

    const dtcgRes = await app.request("https://tonenote.cherrybook.cc/packs/claude/tokens.json");
    expect(dtcgRes.status).toBe(200);
    const dtcg = (await dtcgRes.json()) as {
      $schema: string;
      $extensions: { "com.tonenote": { format: string } };
      color: Record<string, unknown>;
    };
    expect(dtcg.$schema).toContain("2025.10");
    expect(dtcg.$extensions["com.tonenote"].format).toBe("w3c-dtcg-2025.10");
    expect(Object.keys(dtcg.color).length).toBeGreaterThan(3);

    const figmaRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/claude/figma-variables.json"
    );
    expect(figmaRes.status).toBe(200);
    const figma = (await figmaRes.json()) as {
      $extensions: { "com.figma": { collectionName: string } };
      color: Record<string, unknown>;
    };
    expect(figma.$extensions["com.figma"].collectionName).toContain("Claude");
    expect(Object.keys(figma.color).length).toBeGreaterThan(3);
  });

  it("serves Tailwind v4 @theme and shadcn/ui CSS endpoints (default and ?cjk=1)", async () => {
    const twRes = await app.request("https://tonenote.cherrybook.cc/packs/claude/tailwind-v4.css");
    expect(twRes.status).toBe(200);
    expect(twRes.headers.get("content-type")).toBe("text/css; charset=utf-8");
    expect(twRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(twRes.headers.get("cache-control")).toContain("s-maxage=");
    expect(twRes.headers.get("x-content-type-options")).toBe("nosniff");
    const twEtag = twRes.headers.get("etag")!;
    expect(twEtag).toMatch(/^"tn-.*-claude-tailwind-v4-base"$/);
    const twCss = await twRes.text();
    expect(twCss).toContain("@custom-variant dark");
    expect(twCss).toContain("@theme {");
    expect(twCss).toContain("--color-brand-bg: #faf9f5;");
    expect(twCss).toContain("--color-brand-primary: #d97757;");
    expect(twCss).toContain(".dark {");

    const twNotMod = await app.request(
      "https://tonenote.cherrybook.cc/packs/claude/tailwind-v4.css",
      { headers: { "If-None-Match": twEtag } }
    );
    expect(twNotMod.status).toBe(304);

    const twCjkRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/claude/tailwind-v4.css?cjk=1"
    );
    expect(twCjkRes.status).toBe(200);
    expect(twCjkRes.headers.get("content-type")).toBe("text/css; charset=utf-8");
    expect(twCjkRes.headers.get("etag")).toMatch(/^"tn-.*-claude-tailwind-v4-cjk"$/);
    const twCjkCss = await twCjkRes.text();
    expect(twCjkCss).toContain("@theme {");
    expect(twCjkCss).toContain(".dark {");
    expect(twCjkCss).toContain("PingFang SC");

    const shRes = await app.request("https://tonenote.cherrybook.cc/packs/claude/shadcn-theme.css");
    expect(shRes.status).toBe(200);
    expect(shRes.headers.get("content-type")).toBe("text/css; charset=utf-8");
    expect(shRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(shRes.headers.get("cache-control")).toContain("s-maxage=");
    const shEtag = shRes.headers.get("etag")!;
    expect(shEtag).toMatch(/^"tn-.*-claude-shadcn-theme-base"$/);
    const shCss = await shRes.text();
    expect(shCss).toContain(":root {");
    expect(shCss).toContain("--background: #faf9f5;");
    expect(shCss).toContain("--primary: #d97757;");
    expect(shCss).toContain(".dark {");
    expect(shCss).toContain("@theme inline {");

    const shNotMod = await app.request(
      "https://tonenote.cherrybook.cc/packs/claude/shadcn-theme.css",
      { headers: { "If-None-Match": shEtag } }
    );
    expect(shNotMod.status).toBe(304);

    const shCjkRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/claude/shadcn-theme.css?cjk=1"
    );
    expect(shCjkRes.status).toBe(200);
    expect(shCjkRes.headers.get("content-type")).toBe("text/css; charset=utf-8");
    expect(shCjkRes.headers.get("etag")).toMatch(/^"tn-.*-claude-shadcn-theme-cjk"$/);
    const shCjkCss = await shCjkRes.text();
    expect(shCjkCss).toContain(":root {");
    expect(shCjkCss).toContain(".dark {");
    expect(shCjkCss).toContain("PingFang SC");

    // Verify ?cjk=1 actively injects CJK fallbacks when base sans/display stacks omit them
    const tuiBaseRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/retro-terminal/tailwind-v4.css"
    );
    const tuiCjkRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/retro-terminal/tailwind-v4.css?cjk=1"
    );
    expect(tuiBaseRes.status).toBe(200);
    expect(tuiCjkRes.status).toBe(200);
    const tuiBaseCss = await tuiBaseRes.text();
    const tuiCjkCss = await tuiCjkRes.text();
    expect(tuiBaseCss).not.toContain("PingFang SC");
    expect(tuiCjkCss).toContain("PingFang SC");

    const tuiShCjkRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/retro-terminal/shadcn-theme.css?cjk=1"
    );
    expect(tuiShCjkRes.status).toBe(200);
    expect(await tuiShCjkRes.text()).toContain("PingFang SC");

    // Unknown brand returns 404
    const missingTw = await app.request(
      "https://tonenote.cherrybook.cc/packs/nonexistent-brand/tailwind-v4.css"
    );
    expect(missingTw.status).toBe(404);
    const missingSh = await app.request(
      "https://tonenote.cherrybook.cc/packs/nonexistent-brand/shadcn-theme.css"
    );
    expect(missingSh.status).toBe(404);
  });

  it("enforces security guards: blocks prototype lookup, unknown /packs & /api 404, and origin spoofing", async () => {
    const protoRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/claude/examples/constructor"
    );
    expect(protoRes.status).toBe(404);

    const toStrRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/claude/examples/toString.tsx"
    );
    expect(toStrRes.status).toBe(404);

    const unknownPackRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/claude/nonexistent.md"
    );
    expect(unknownPackRes.status).toBe(404);
    expect(unknownPackRes.headers.get("content-type")).toContain("application/json");

    const unknownApiRes = await app.request("https://tonenote.cherrybook.cc/api/does-not-exist");
    expect(unknownApiRes.status).toBe(404);
    expect(unknownApiRes.headers.get("content-type")).toContain("application/json");

    // Untrusted Host/Origin must fall back to canonical production origin
    const evilSkillRes = await app.request("https://evil.example/packs/claude/SKILL.md");
    expect(evilSkillRes.status).toBe(200);
    const evilSkillText = await evilSkillRes.text();
    expect(evilSkillText).not.toContain("evil.example");
    expect(evilSkillText).toContain("https://tonenote.cherrybook.cc/packs/claude/DESIGN.md");

    // Whitelisted localhost origin is preserved for local development
    const localSkillRes = await app.request("http://localhost:5173/packs/claude/SKILL.md");
    expect(localSkillRes.status).toBe(200);
    const localSkillText = await localSkillRes.text();
    expect(localSkillText).toContain("http://localhost:5173/packs/claude/DESIGN.md");
  });

  it("serves verbatim example TSX files and pre-compressed DEFLATE ZIP bundle", async () => {
    const workspaceRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/notion/examples/workspace.tsx"
    );
    expect(workspaceRes.status).toBe(200);
    const workspaceText = await workspaceRes.text();
    expect(workspaceText).toContain("NotionWorkspaceExample");

    const zipRes = await app.request("https://tonenote.cherrybook.cc/packs/apple/bundle.zip");
    expect(zipRes.status).toBe(200);
    expect(zipRes.headers.get("content-type")).toBe("application/zip");
    expect(zipRes.headers.get("content-disposition")).toContain("tonenote-apple.zip");
    const buf = new Uint8Array(await zipRes.arrayBuffer());
    expect(buf[0]).toBe(0x50);
    expect(buf[1]).toBe(0x4b);
    expect(buf[2]).toBe(0x03);
    expect(buf[3]).toBe(0x04);
    expect(buf[8]).toBe(8); // DEFLATE method 8
    expect(buf.byteLength).toBeLessThan(110_000);
  });

  it("serves filterable /api/brands, compact /llms.txt + /llms-full.txt with CORS", async () => {
    const brandsRes = await app.request("https://tonenote.cherrybook.cc/api/brands.json");
    expect(brandsRes.status).toBe(200);
    const brandsJson = (await brandsRes.json()) as {
      total: number;
      brands: Array<{ slug: string; kind: string; endpoints: Record<string, string> }>;
    };
    expect(brandsJson.total).toBe(200);
    expect(brandsJson.brands.filter((b) => b.kind === "brand")).toHaveLength(100);
    expect(brandsJson.brands.filter((b) => b.kind === "movement")).toHaveLength(100);
    expect(brandsJson.brands[0].endpoints.tailwindV4Css).toContain("/tailwind-v4.css");
    expect(brandsJson.brands[0].endpoints.shadcnThemeCss).toContain("/shadcn-theme.css");
    expect(brandsJson.brands[0].endpoints.tokensJson).toContain("/tokens.json");
    expect(brandsJson.brands[0].endpoints.figmaVariablesJson).toContain("/figma-variables.json");

    // Filtered search endpoint (including expanded sectors & tags)
    const filteredRes = await app.request(
      "https://tonenote.cherrybook.cc/api/brands?q=glass&kind=brand"
    );
    expect(filteredRes.status).toBe(200);
    const filteredJson = (await filteredRes.json()) as {
      total: number;
      brands: Array<{ slug: string }>;
    };
    expect(filteredJson.total).toBeGreaterThanOrEqual(1);
    expect(filteredJson.brands.some((b) => b.slug === "apple")).toBe(true);

    const mediaRes = await app.request(
      "https://tonenote.cherrybook.cc/api/brands?category=media-publishing"
    );
    expect(mediaRes.status).toBe(200);
    const mediaJson = (await mediaRes.json()) as {
      total: number;
      brands: Array<{ slug: string }>;
    };
    expect(mediaJson.total).toBe(8);
    expect(mediaJson.brands.map((b) => b.slug).sort()).toEqual([
      "bbc-gel",
      "economist-print",
      "financial-times",
      "monocle-magazine",
      "mozilla-protocol",
      "nyt-editorial",
      "the-guardian",
      "wikipedia-codex",
    ]);

    const civicRes = await app.request(
      "https://tonenote.cherrybook.cc/api/brands?category=civic-public"
    );
    expect(civicRes.status).toBe(200);
    const civicJson = (await civicRes.json()) as {
      total: number;
      brands: Array<{ slug: string }>;
    };
    expect(civicJson.total).toBe(6);
    expect(civicJson.brands.map((b) => b.slug).sort()).toEqual([
      "deutsche-bahn",
      "digital-agency-jp",
      "france-dsfr",
      "gov-singapore",
      "swiss-post",
      "uswds-civic",
    ]);

    const autoRes = await app.request(
      "https://tonenote.cherrybook.cc/api/brands?category=automotive-industrial"
    );
    expect(autoRes.status).toBe(200);
    const autoJson = (await autoRes.json()) as {
      total: number;
      brands: Array<{ slug: string }>;
    };
    expect(autoJson.total).toBe(6);
    expect(autoJson.brands.map((b) => b.slug).sort()).toEqual([
      "astro-uxds",
      "audi-ui",
      "porsche",
      "siemens-ix",
      "tesla",
      "volvo-nordic",
    ]);

    const hardwareRes = await app.request(
      "https://tonenote.cherrybook.cc/api/brands?category=hardware-minimal"
    );
    expect(hardwareRes.status).toBe(200);
    const hardwareJson = (await hardwareRes.json()) as {
      total: number;
      brands: Array<{ slug: string }>;
    };
    expect(hardwareJson.total).toBe(5);
    expect(hardwareJson.brands.map((b) => b.slug).sort()).toEqual([
      "dyson-engineering",
      "leica-kamera",
      "nothing-os",
      "polestar-ev",
      "teenage-engineering",
    ]);

    const gamingRes = await app.request(
      "https://tonenote.cherrybook.cc/api/brands?category=gaming-entertainment"
    );
    expect(gamingRes.status).toBe(200);
    const gamingJson = (await gamingRes.json()) as {
      total: number;
      brands: Array<{ slug: string }>;
    };
    expect(gamingJson.total).toBe(6);
    expect(gamingJson.brands.map((b) => b.slug).sort()).toEqual([
      "nintendo-switch",
      "playstation",
      "riot-valorant",
      "steam-deck",
      "twitch-live",
      "xbox-fluent",
    ]);

    // Compact /llms.txt with CORS
    const llmsRes = await app.request("https://tonenote.cherrybook.cc/llms.txt");
    expect(llmsRes.status).toBe(200);
    expect(llmsRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(llmsRes.headers.get("cache-control")).toContain("s-maxage=");
    const llmsText = await llmsRes.text();
    expect(llmsText).toContain("# ToneNote · 氛围手册");
    expect(llmsText).toContain("tailwind-v4.css,shadcn-theme.css");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/mcp");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/claude/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/financial-times/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/lcars-starship/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/bloomberg-quant/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/tesla/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/adobe-spectrum/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/nord-arctic/SKILL.md");
    expect(llmsText).toContain(
      "https://tonenote.cherrybook.cc/packs/beton-brut-architecture/SKILL.md"
    );
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/heroui/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/cloudflare-kumo/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/kiwicom-orbit/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/teenage-engineering/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/nintendo-switch/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/synthwave-outrun/SKILL.md");
    expect(llmsText).toContain(
      "https://tonenote.cherrybook.cc/packs/topographic-cartography/SKILL.md"
    );
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/chakra-ui/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/radix-themes/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/economist-print/SKILL.md");
    expect(llmsText).toContain(
      "https://tonenote.cherrybook.cc/packs/spatial-vision-glass/SKILL.md"
    );
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/botanical-herbarium/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/pop-art-benday/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/shadcn-zinc/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/nuxt-ui/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/gov-singapore/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/nyt-editorial/SKILL.md");
    expect(llmsText).toContain(
      "https://tonenote.cherrybook.cc/packs/cathedral-illuminated/SKILL.md"
    );
    expect(llmsText).toContain(
      "https://tonenote.cherrybook.cc/packs/japanese-kissa-vinyl/SKILL.md"
    );
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/datadog-ops/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/prime-vue/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/vuetify-studio/SKILL.md");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/kyoto-matcha-tea/SKILL.md");
    expect(llmsText).toContain(
      "https://tonenote.cherrybook.cc/packs/porcelain-celadon-glaze/SKILL.md"
    );
    expect(llmsText).toContain(
      "https://tonenote.cherrybook.cc/packs/astronomical-star-atlas/SKILL.md"
    );
    expect(llmsText).toContain(
      "https://tonenote.cherrybook.cc/packs/ukiyo-woodblock-poster/SKILL.md"
    );
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/amiga-workbench-13/SKILL.md");
    expect(llmsText).toContain(
      "https://tonenote.cherrybook.cc/packs/holographic-iridescent/SKILL.md"
    );
    expect(llmsText.length).toBeLessThan(68_000);

    // Spot assertions for Wave F milestone packs (#200 holographic-iridescent & OSS brand prime-vue)
    const holoBrandRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/holographic-iridescent/brand.json"
    );
    expect(holoBrandRes.status).toBe(200);
    const holoBrand = (await holoBrandRes.json()) as {
      id: string;
      slug: string;
      kind: string;
      scenes: Array<{ id: string }>;
    };
    expect(holoBrand.id).toBe("TN-BRAND-200");
    expect(holoBrand.slug).toBe("holographic-iridescent");
    expect(holoBrand.kind).toBe("movement");
    expect(holoBrand.scenes).toHaveLength(5);

    const holoTwRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/holographic-iridescent/tailwind-v4.css"
    );
    expect(holoTwRes.status).toBe(200);
    const holoTwCss = await holoTwRes.text();
    expect(holoTwCss).toContain("@theme {");
    expect(holoTwCss).toContain("--color-brand-primary:");
    expect(holoTwCss).toContain(".dark {");

    const primeVueBrandRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/prime-vue/brand.json"
    );
    expect(primeVueBrandRes.status).toBe(200);
    const primeVueBrand = (await primeVueBrandRes.json()) as {
      slug: string;
      openSource?: { spdx: string };
    };
    expect(primeVueBrand.slug).toBe("prime-vue");
    expect(primeVueBrand.openSource?.spdx).toBe("MIT");

    const primeVueShRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/prime-vue/shadcn-theme.css"
    );
    expect(primeVueShRes.status).toBe(200);
    const primeVueShCss = await primeVueShRes.text();
    expect(primeVueShCss).toContain(":root {");
    expect(primeVueShCss).toContain("--primary:");
    expect(primeVueShCss).toContain(".dark {");
    expect(primeVueShCss).toContain("@theme inline {");

    // Verify 100/100 movement cluster coverage and 72 unique curated compare pairs
    const allSlugs = new Set(brandsJson.brands.map((b) => b.slug));
    const movementSlugs = new Set(
      brandsJson.brands.filter((b) => b.kind === "movement").map((b) => b.slug)
    );
    const clusteredSlugs = Object.values(MOVEMENT_CLUSTER_GROUPS).flat();
    expect(clusteredSlugs).toHaveLength(100);
    expect(new Set(clusteredSlugs)).toEqual(movementSlugs);

    expect(CURATED_COMPARE_PAIRS).toHaveLength(72);
    const seenPairs = new Set<string>();
    for (const pair of CURATED_COMPARE_PAIRS) {
      expect(allSlugs.has(pair.a)).toBe(true);
      expect(allSlugs.has(pair.b)).toBe(true);
      expect(pair.a).not.toBe(pair.b);
      const key = [pair.a, pair.b].sort().join("::");
      expect(seenPairs.has(key)).toBe(false);
      seenPairs.add(key);
    }

    // Expanded /llms-full.txt with CORS
    const llmsFullRes = await app.request("https://tonenote.cherrybook.cc/llms-full.txt");
    expect(llmsFullRes.status).toBe(200);
    expect(llmsFullRes.headers.get("access-control-allow-origin")).toBe("*");
    const llmsFullText = await llmsFullRes.text();
    expect(llmsFullText).toContain("https://tonenote.cherrybook.cc/packs/claude/tailwind-v4.css");
    expect(llmsFullText).toContain("https://tonenote.cherrybook.cc/packs/claude/shadcn-theme.css");
    expect(llmsFullText).toContain("https://tonenote.cherrybook.cc/packs/claude/tokens.json");
    expect(llmsFullText).toContain("https://tonenote.cherrybook.cc/packs/analog-film/SKILL.md");
  });

  it("exposes stateless Remote MCP Streamable HTTP JSON-RPC 2.0 endpoint at /mcp", async () => {
    const infoRes = await app.request("https://tonenote.cherrybook.cc/mcp");
    expect(infoRes.status).toBe(200);
    expect(infoRes.headers.get("access-control-allow-origin")).toBe("*");
    const info = (await infoRes.json()) as { transport: string; tools: Array<{ name: string }> };
    expect(info.transport).toBe("streamable-http");
    expect(info.tools.map((t) => t.name)).toEqual([
      "list_design_systems",
      "search_design_systems",
      "get_system_skill",
      "get_system_file",
      "get_design_tokens",
    ]);

    const rpcPost = (body: unknown) =>
      app.request("https://tonenote.cherrybook.cc/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

    const initRes = await rpcPost({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} });
    expect(initRes.status).toBe(200);
    const initJson = (await initRes.json()) as {
      result: { protocolVersion: string; serverInfo: { name: string } };
    };
    expect(initJson.result.serverInfo.name).toBe("tonenote");

    const listRes = await rpcPost({ jsonrpc: "2.0", id: 2, method: "tools/list" });
    expect(listRes.status).toBe(200);
    const listJson = (await listRes.json()) as { result: { tools: Array<{ name: string }> } };
    expect(listJson.result.tools).toHaveLength(5);

    const searchRes = await rpcPost({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "search_design_systems", arguments: { query: "liquid glass" } },
    });
    expect(searchRes.status).toBe(200);
    const searchJson = (await searchRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    expect(searchJson.result.content[0].text).toContain('"slug": "apple"');

    const tokensRes = await rpcPost({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "get_design_tokens", arguments: { slug: "claude", format: "dtcg" } },
    });
    expect(tokensRes.status).toBe(200);
    const tokensJson = (await tokensRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    expect(tokensJson.result.content[0].text).toContain("w3c-dtcg-2025.10");

    const twMcpRes = await rpcPost({
      jsonrpc: "2.0",
      id: 41,
      method: "tools/call",
      params: { name: "get_design_tokens", arguments: { slug: "claude", format: "tailwind-v4" } },
    });
    expect(twMcpRes.status).toBe(200);
    const twMcpJson = (await twMcpRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    expect(twMcpJson.result.content[0].text).toContain("@theme {");

    const shMcpRes = await rpcPost({
      jsonrpc: "2.0",
      id: 42,
      method: "tools/call",
      params: {
        name: "get_system_file",
        arguments: { slug: "claude", file: "shadcn-theme.css", cjk: true },
      },
    });
    expect(shMcpRes.status).toBe(200);
    const shMcpJson = (await shMcpRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    expect(shMcpJson.result.content[0].text).toContain("@theme inline {");

    const skillCallRes = await rpcPost({
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "get_system_skill", arguments: { slug: "linear", cjk: true } },
    });
    expect(skillCallRes.status).toBe(200);
    const skillCallJson = (await skillCallRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    expect(skillCallJson.result.content[0].text).toContain("## Font Loading");

    const badMethodRes = await rpcPost({ jsonrpc: "2.0", id: 6, method: "unknown/method" });
    expect(badMethodRes.status).toBe(404);
  });

  it("serves canonical SEO /robots.txt and hreflang /sitemap.xml endpoints", async () => {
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
    expect(sitemapText).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en</loc>");
    expect(sitemapText).toContain('hreflang="zh-CN"');
    expect(sitemapText).toContain('hreflang="en"');
    expect(sitemapText).toContain('hreflang="x-default"');
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/compare</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/compare</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/playground</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/playground</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/about</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/about</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/brands/notion</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/brands/apple</loc>");
    // Non-canonical bare URLs must NOT be duplicated in sitemap
    expect(sitemapText).not.toContain("<loc>https://tonenote.cherrybook.cc/brands/claude</loc>");
    expect(sitemapText).not.toContain("<loc>https://tonenote.cherrybook.cc/playground</loc>");
    expect(sitemapText).not.toContain("<loc>https://tonenote.cherrybook.cc/about</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/llms.txt</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/llms-full.txt</loc>");

    const workersDevSitemap = await app.request("https://tonenote.workers.dev/sitemap.xml");
    expect(workersDevSitemap.status).toBe(200);
    const workersDevText = await workersDevSitemap.text();
    expect(workersDevText).toContain("<loc>https://tonenote.cherrybook.cc/zh</loc>");

    // Edge SEO metadata for /playground & /$lang/playground
    const pgZhMeta = resolvePageMeta(new URL("https://tonenote.cherrybook.cc/zh/playground"));
    expect(pgZhMeta.htmlLang).toBe("zh-CN");
    expect(pgZhMeta.title).toContain("交互式 Token 实验室");
    expect(pgZhMeta.canonicalUrl).toBe("https://tonenote.cherrybook.cc/zh/playground");
    expect(pgZhMeta.enAlternateUrl).toBe("https://tonenote.cherrybook.cc/en/playground");

    const pgEnMeta = resolvePageMeta(
      new URL("https://tonenote.cherrybook.cc/en/playground?base=claude&mode=dark")
    );
    expect(pgEnMeta.htmlLang).toBe("en");
    expect(pgEnMeta.title).toContain("Interactive Token Playground");
    expect(pgEnMeta.canonicalUrl).toBe("https://tonenote.cherrybook.cc/en/playground");
    expect(pgEnMeta.zhAlternateUrl).toBe("https://tonenote.cherrybook.cc/zh/playground");

    const pgBareEnQueryMeta = resolvePageMeta(
      new URL("https://tonenote.cherrybook.cc/playground?lang=en")
    );
    expect(pgBareEnQueryMeta.canonicalUrl).toBe("https://tonenote.cherrybook.cc/en/playground");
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
