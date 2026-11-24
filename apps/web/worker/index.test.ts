import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { describe, expect, it } from "vitest";
import {
  buildLocalizedHref,
  resolveLocaleFromLocation,
  stripLocalePrefix,
} from "../src/lib/locale-url.ts";
import {
  classifyComparePair,
  CURATED_COMPARE_PAIRS,
  getDefaultComparePartner,
  getRelatedSystems,
  THEME_CLUSTER_GROUPS,
} from "../src/lib/style-discovery.ts";
import app, { resolvePageMeta } from "./index.ts";

describe("ToneNote Hono Edge Worker", () => {
  it("serves progressive SKILL.md, DESIGN.md, tokens.css (auto-injected fonts), pack.json, DTCG & Figma JSON", async () => {
    const skillRes = await app.request("https://tonenote.cherrybook.cc/packs/claude/SKILL.md");
    expect(skillRes.status).toBe(200);
    expect(skillRes.headers.get("cache-control")).toContain("s-maxage=");
    expect(skillRes.headers.get("etag")).toMatch(/^"tn-/);
    expect(skillRes.headers.get("x-content-type-options")).toBe("nosniff");
    expect(skillRes.headers.get("access-control-allow-origin")).toBe("*");
    const skillText = await skillRes.text();
    expect(skillText).toContain("https://tonenote.cherrybook.cc/packs/claude/pack.json");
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

    // Auto-injected @import font URLs
    const linearCssRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/linear/tokens.css?cjk=1"
    );
    expect(linearCssRes.status).toBe(200);
    const linearCss = await linearCssRes.text();
    expect(linearCss).toContain('@import url("https://fonts.googleapis.com/');
    expect(linearCss).toContain(".tn-prose-cjk");

    // Neutral CJK DESIGN.md (zero Anthropic leak on apple)
    const appleDesignRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/apple/DESIGN.md?cjk=1"
    );
    expect(appleDesignRes.status).toBe(200);
    const appleDesign = await appleDesignRes.text();
    expect(appleDesign).toContain("CJK + Latin Mixed Typography Rules");
    expect(appleDesign).not.toContain("--font-anthropic-serif");

    // JSON endpoints: pack.json, tokens.json (DTCG 2025.10), figma-variables.json
    const packJsonRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/pixel-arcade/pack.json"
    );
    expect(packJsonRes.status).toBe(200);
    const packJson = (await packJsonRes.json()) as {
      id: string;
      slug: string;
      kind: string;
      fontImportUrls: string[];
    };
    expect(packJson.slug).toBe("pixel-arcade");
    expect(packJson.kind).toBe("theme");
    expect(packJson.id).toMatch(/^TN-THEME-/);
    expect(packJson.fontImportUrls.length).toBeGreaterThan(0);

    // Legacy brand.json is intentionally removed
    const legacyManifestRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/pixel-arcade/brand.json"
    );
    expect(legacyManifestRes.status).toBe(404);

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

    const missingTw = await app.request(
      "https://tonenote.cherrybook.cc/packs/nonexistent-system/tailwind-v4.css"
    );
    expect(missingTw.status).toBe(404);
    const missingSh = await app.request(
      "https://tonenote.cherrybook.cc/packs/nonexistent-system/shadcn-theme.css"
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

    const legacyApiRes = await app.request("https://tonenote.cherrybook.cc/api/brands");
    expect(legacyApiRes.status).toBe(404);

    const evilSkillRes = await app.request("https://evil.example/packs/claude/SKILL.md");
    expect(evilSkillRes.status).toBe(200);
    const evilSkillText = await evilSkillRes.text();
    expect(evilSkillText).not.toContain("evil.example");
    expect(evilSkillText).toContain("https://tonenote.cherrybook.cc/packs/claude/DESIGN.md");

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
    expect(buf[8]).toBe(8);
    expect(buf.byteLength).toBeLessThan(110_000);
  });

  it("serves filterable /api/systems, compact /llms.txt + /llms-full.txt, and enforces same-gallery discovery", async () => {
    const systemsRes = await app.request("https://tonenote.cherrybook.cc/api/systems.json");
    expect(systemsRes.status).toBe(200);
    const systemsJson = (await systemsRes.json()) as {
      total: number;
      systems: Array<{
        slug: string;
        kind: "brand" | "theme";
        pageUrl: string;
        endpoints: Record<string, string>;
      }>;
    };
    expect(systemsJson.total).toBe(210);
    expect(systemsJson.systems.filter((s) => s.kind === "brand")).toHaveLength(110);
    expect(systemsJson.systems.filter((s) => s.kind === "theme")).toHaveLength(100);
    expect(systemsJson.systems.find((s) => s.slug === "deepseek")?.pageUrl).toBe(
      "https://tonenote.cherrybook.cc/zh/brands/deepseek"
    );
    expect(systemsJson.systems.find((s) => s.slug === "feishu-lark")?.pageUrl).toBe(
      "https://tonenote.cherrybook.cc/zh/brands/feishu-lark"
    );
    expect(systemsJson.systems.find((s) => s.slug === "qwen")?.pageUrl).toBe(
      "https://tonenote.cherrybook.cc/zh/brands/qwen"
    );
    expect(systemsJson.systems[0].endpoints.packJson).toContain("/pack.json");
    expect(systemsJson.systems[0].endpoints.tailwindV4Css).toContain("/tailwind-v4.css");
    expect(systemsJson.systems[0].endpoints.shadcnThemeCss).toContain("/shadcn-theme.css");
    expect(systemsJson.systems[0].endpoints.tokensJson).toContain("/tokens.json");
    expect(systemsJson.systems[0].endpoints.figmaVariablesJson).toContain("/figma-variables.json");
    expect(systemsJson.systems.find((s) => s.slug === "claude")?.pageUrl).toBe(
      "https://tonenote.cherrybook.cc/zh/brands/claude"
    );
    expect(systemsJson.systems.find((s) => s.slug === "bauhaus")?.pageUrl).toBe(
      "https://tonenote.cherrybook.cc/zh/themes/bauhaus"
    );

    // Filtered search endpoint
    const filteredBrandRes = await app.request(
      "https://tonenote.cherrybook.cc/api/systems?q=glass&kind=brand"
    );
    expect(filteredBrandRes.status).toBe(200);
    const filteredBrandJson = (await filteredBrandRes.json()) as {
      total: number;
      systems: Array<{ slug: string; kind: string }>;
    };
    expect(filteredBrandJson.total).toBeGreaterThanOrEqual(1);
    expect(filteredBrandJson.systems.some((s) => s.slug === "apple")).toBe(true);
    expect(filteredBrandJson.systems.every((s) => s.kind === "brand")).toBe(true);

    const filteredThemeRes = await app.request(
      "https://tonenote.cherrybook.cc/api/systems?kind=theme&category=style-theme"
    );
    expect(filteredThemeRes.status).toBe(200);
    const filteredThemeJson = (await filteredThemeRes.json()) as {
      total: number;
      systems: Array<{ slug: string; kind: string }>;
    };
    expect(filteredThemeJson.total).toBe(100);
    expect(filteredThemeJson.systems.every((s) => s.kind === "theme")).toBe(true);

    const mediaRes = await app.request(
      "https://tonenote.cherrybook.cc/api/systems?category=media-publishing"
    );
    expect(mediaRes.status).toBe(200);
    const mediaJson = (await mediaRes.json()) as {
      total: number;
      systems: Array<{ slug: string }>;
    };
    expect(mediaJson.total).toBe(9);

    // Compact /llms.txt with Brand References & Style Themes sections
    const llmsRes = await app.request("https://tonenote.cherrybook.cc/llms.txt");
    expect(llmsRes.status).toBe(200);
    expect(llmsRes.headers.get("access-control-allow-origin")).toBe("*");
    const llmsText = await llmsRes.text();
    expect(llmsText).toContain("# ToneNote · 氛围手册");
    expect(llmsText).toContain("## Brand References");
    expect(llmsText).toContain("## Style Themes");
    expect(llmsText).toContain("/api/systems");
    expect(llmsText).toContain("pack.json");
    expect(llmsText).toContain("https://tonenote.cherrybook.cc/packs/claude/SKILL.md");
    expect(llmsText).toContain(
      "https://tonenote.cherrybook.cc/packs/holographic-iridescent/SKILL.md"
    );
    expect(llmsText.length).toBeLessThan(68_000);

    // Spot assertions for theme #100 holographic-iridescent & OSS brand prime-vue
    const holoPackRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/holographic-iridescent/pack.json"
    );
    expect(holoPackRes.status).toBe(200);
    const holoPack = (await holoPackRes.json()) as {
      id: string;
      slug: string;
      kind: string;
      category: string;
      scenes: Array<{ id: string }>;
    };
    expect(holoPack.id).toBe("TN-THEME-100");
    expect(holoPack.slug).toBe("holographic-iridescent");
    expect(holoPack.kind).toBe("theme");
    expect(holoPack.category).toBe("style-theme");
    expect(holoPack.scenes).toHaveLength(5);

    const primeVuePackRes = await app.request(
      "https://tonenote.cherrybook.cc/packs/prime-vue/pack.json"
    );
    expect(primeVuePackRes.status).toBe(200);
    const primeVuePack = (await primeVuePackRes.json()) as {
      id: string;
      slug: string;
      kind: string;
      openSource?: { spdx: string };
    };
    expect(primeVuePack.slug).toBe("prime-vue");
    expect(primeVuePack.kind).toBe("brand");
    expect(primeVuePack.id).toMatch(/^TN-BRAND-/);
    expect(primeVuePack.openSource?.spdx).toBe("MIT");

    // Verify 100/100 theme cluster coverage & curated compare pair integrity
    const allSlugs = new Set(systemsJson.systems.map((s) => s.slug));
    const kindBySlug = new Map(systemsJson.systems.map((s) => [s.slug, s.kind]));
    const themeSlugs = new Set(
      systemsJson.systems.filter((s) => s.kind === "theme").map((s) => s.slug)
    );
    const clusteredSlugs = Object.values(THEME_CLUSTER_GROUPS).flat();
    expect(clusteredSlugs).toHaveLength(100);
    expect(new Set(clusteredSlugs)).toEqual(themeSlugs);

    expect(CURATED_COMPARE_PAIRS).toHaveLength(80);
    const seenPairs = new Set<string>();
    const groupCounts = { brand: 0, theme: 0, cross: 0 };
    for (const pair of CURATED_COMPARE_PAIRS) {
      expect(allSlugs.has(pair.a)).toBe(true);
      expect(allSlugs.has(pair.b)).toBe(true);
      expect(pair.a).not.toBe(pair.b);
      const key = [pair.a, pair.b].sort().join("::");
      expect(seenPairs.has(key)).toBe(false);
      seenPairs.add(key);
      groupCounts[classifyComparePair(pair, kindBySlug)] += 1;
    }
    expect(groupCounts.brand).toBeGreaterThan(10);
    expect(groupCounts.theme).toBeGreaterThan(10);
    expect(groupCounts.cross).toBeGreaterThan(10);

    // Same-gallery recommendation & default compare partner isolation
    const relatedToClaude = getRelatedSystems("claude", tonenoteGalleryIndex.systems, 3);
    expect(relatedToClaude).toHaveLength(3);
    expect(relatedToClaude.every((s) => s.kind === "brand")).toBe(true);

    const relatedToKyoto = getRelatedSystems("kyoto-matcha-tea", tonenoteGalleryIndex.systems, 3);
    expect(relatedToKyoto).toHaveLength(3);
    expect(relatedToKyoto.every((s) => s.kind === "theme")).toBe(true);

    const claudePartner = getDefaultComparePartner("claude", tonenoteGalleryIndex.systems);
    expect(kindBySlug.get(claudePartner)).toBe("brand");
    const kyotoPartner = getDefaultComparePartner("kyoto-matcha-tea", tonenoteGalleryIndex.systems);
    expect(kindBySlug.get(kyotoPartner)).toBe("theme");

    // Expanded /llms-full.txt
    const llmsFullRes = await app.request("https://tonenote.cherrybook.cc/llms-full.txt");
    expect(llmsFullRes.status).toBe(200);
    const llmsFullText = await llmsFullRes.text();
    expect(llmsFullText).toContain("https://tonenote.cherrybook.cc/api/systems.json");
    expect(llmsFullText).toContain("https://tonenote.cherrybook.cc/packs/claude/pack.json");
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

    const listToolsRes = await rpcPost({ jsonrpc: "2.0", id: 2, method: "tools/list" });
    expect(listToolsRes.status).toBe(200);
    const listToolsJson = (await listToolsRes.json()) as {
      result: {
        tools: Array<{ name: string; inputSchema: { properties?: { kind?: { enum: string[] } } } }>;
      };
    };
    expect(listToolsJson.result.tools).toHaveLength(5);
    expect(listToolsJson.result.tools[0].inputSchema.properties?.kind?.enum).toEqual([
      "all",
      "brand",
      "theme",
    ]);

    const listThemesRes = await rpcPost({
      jsonrpc: "2.0",
      id: 21,
      method: "tools/call",
      params: { name: "list_design_systems", arguments: { kind: "theme" } },
    });
    expect(listThemesRes.status).toBe(200);
    const listThemesJson = (await listThemesRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    expect(listThemesJson.result.content[0].text).toContain('"total": 100');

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

    const packFileRes = await rpcPost({
      jsonrpc: "2.0",
      id: 40,
      method: "tools/call",
      params: { name: "get_system_file", arguments: { slug: "bauhaus", file: "pack.json" } },
    });
    expect(packFileRes.status).toBe(200);
    const packFileJson = (await packFileRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    expect(packFileJson.result.content[0].text).toContain('"kind": "theme"');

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

  it("serves canonical SEO /robots.txt, split brand/theme /sitemap.xml, and accurate resolvePageMeta", async () => {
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
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/themes</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/themes</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/compare</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/compare</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/playground</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/playground</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/about</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/about</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/en/brands/notion</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/brands/apple</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.cherrybook.cc/zh/themes/bauhaus</loc>");
    expect(sitemapText).toContain(
      "<loc>https://tonenote.cherrybook.cc/en/themes/kyoto-matcha-tea</loc>"
    );
    // Strict gallery separation in sitemap: themes never appear under /brands/
    expect(sitemapText).not.toContain(
      "<loc>https://tonenote.cherrybook.cc/zh/brands/bauhaus</loc>"
    );
    expect(sitemapText).not.toContain("<loc>https://tonenote.cherrybook.cc/zh/themes/apple</loc>");
    expect(sitemapText).not.toContain("<loc>https://tonenote.cherrybook.cc/brands/claude</loc>");

    const workersDevSitemap = await app.request("https://tonenote.workers.dev/sitemap.xml");
    expect(workersDevSitemap.status).toBe(200);
    const workersDevText = await workersDevSitemap.text();
    expect(workersDevText).toContain("<loc>https://tonenote.cherrybook.cc/zh</loc>");

    // Edge SEO metadata for /themes & /themes/:slug
    const themesZhMeta = resolvePageMeta(new URL("https://tonenote.cherrybook.cc/zh/themes"));
    expect(themesZhMeta.htmlLang).toBe("zh-CN");
    expect(themesZhMeta.title).toContain("风格主题");
    expect(themesZhMeta.canonicalUrl).toBe("https://tonenote.cherrybook.cc/zh/themes");
    expect(themesZhMeta.enAlternateUrl).toBe("https://tonenote.cherrybook.cc/en/themes");

    const themesEnMeta = resolvePageMeta(new URL("https://tonenote.cherrybook.cc/en/themes"));
    expect(themesEnMeta.htmlLang).toBe("en");
    expect(themesEnMeta.title).toContain("Style Themes");
    expect(themesEnMeta.canonicalUrl).toBe("https://tonenote.cherrybook.cc/en/themes");

    const themeDetailMeta = resolvePageMeta(
      new URL("https://tonenote.cherrybook.cc/en/themes/bauhaus")
    );
    expect(themeDetailMeta.title).toContain("Bauhaus");
    expect(themeDetailMeta.canonicalUrl).toBe("https://tonenote.cherrybook.cc/en/themes/bauhaus");
    expect(themeDetailMeta.zhAlternateUrl).toBe("https://tonenote.cherrybook.cc/zh/themes/bauhaus");

    // Wrong kind prefix must NOT resolve as a valid brand detail meta
    const mismatchedMeta = resolvePageMeta(
      new URL("https://tonenote.cherrybook.cc/en/brands/bauhaus")
    );
    expect(mismatchedMeta.canonicalUrl).toBe("https://tonenote.cherrybook.cc/en");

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
    expect(resolveLocaleFromLocation("/en/themes/bauhaus")).toBe("en");
    expect(resolveLocaleFromLocation("/brands/notion", "?lang=en")).toBe("en");
    expect(resolveLocaleFromLocation("/zh/themes/bauhaus", "?lang=en")).toBe("en");
    expect(stripLocalePrefix("/en/themes/bauhaus")).toBe("/themes/bauhaus");
    expect(stripLocalePrefix("/zh")).toBe("/");
    expect(buildLocalizedHref("/", "en")).toBe("/en");
    expect(buildLocalizedHref("/zh/themes", "en")).toBe("/en/themes");
    expect(buildLocalizedHref("/zh/brands/notion", "en", "?scene=primitives&lang=zh")).toBe(
      "/en/brands/notion?scene=primitives"
    );
    expect(buildLocalizedHref("/themes/bauhaus", "zh", "?mode=dark")).toBe(
      "/zh/themes/bauhaus?mode=dark"
    );
  });
});
