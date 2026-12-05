import fs from "node:fs";
import path from "node:path";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { describe, expect, it } from "vitest";
import {
  buildLocalizedHref,
  resolveLocaleFromLocation,
  stripLocalePrefix,
} from "../src/lib/locale-url.ts";
import { getRelatedSystems, THEME_CLUSTER_GROUPS } from "../src/lib/style-discovery.ts";
import app, { resolvePageMeta } from "./index.ts";

describe("ToneNote Hono Edge Worker", () => {
  it("serves progressive SKILL.md, DESIGN.md, tokens.css (auto-injected fonts), pack.json, DTCG & Figma JSON", async () => {
    const skillRes = await app.request("https://tonenote.chendahuang.com/packs/claude/SKILL.md");
    expect(skillRes.status).toBe(200);
    expect(skillRes.headers.get("cache-control")).toContain("s-maxage=");
    expect(skillRes.headers.get("etag")).toMatch(/^"tn-/);
    expect(skillRes.headers.get("x-content-type-options")).toBe("nosniff");
    expect(skillRes.headers.get("access-control-allow-origin")).toBe("*");
    const skillText = await skillRes.text();
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/claude/pack.json");
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/claude/DESIGN.md");
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/claude/tailwind-v4.css");
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/claude/shadcn-theme.css");
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/claude/tokens.json");
    expect(skillText).toContain(
      "https://tonenote.chendahuang.com/packs/claude/figma-variables.json"
    );
    expect(skillText).toContain("examples/content-or-chat.tsx");

    // ETag conditional 304 Not Modified
    const etag = skillRes.headers.get("etag")!;
    const notModRes = await app.request("https://tonenote.chendahuang.com/packs/claude/SKILL.md", {
      headers: { "If-None-Match": etag },
    });
    expect(notModRes.status).toBe(304);

    // Auto-injected @import font URLs
    const linearCssRes = await app.request(
      "https://tonenote.chendahuang.com/packs/linear/tokens.css?cjk=1"
    );
    expect(linearCssRes.status).toBe(200);
    const linearCss = await linearCssRes.text();
    expect(linearCss).toContain('@import url("https://fonts.googleapis.com/');
    expect(linearCss).toContain(".tn-prose-cjk");

    // Neutral CJK DESIGN.md (zero Anthropic leak on apple)
    const appleDesignRes = await app.request(
      "https://tonenote.chendahuang.com/packs/apple/DESIGN.md?cjk=1"
    );
    expect(appleDesignRes.status).toBe(200);
    const appleDesign = await appleDesignRes.text();
    expect(appleDesign).toContain("CJK + Latin Mixed Typography Rules");
    expect(appleDesign).not.toContain("--font-anthropic-serif");

    // JSON endpoints: pack.json, tokens.json (DTCG 2025.10), figma-variables.json
    const packJsonRes = await app.request(
      "https://tonenote.chendahuang.com/packs/pixel-arcade/pack.json"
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
      "https://tonenote.chendahuang.com/packs/pixel-arcade/brand.json"
    );
    expect(legacyManifestRes.status).toBe(404);

    const dtcgRes = await app.request("https://tonenote.chendahuang.com/packs/claude/tokens.json");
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
      "https://tonenote.chendahuang.com/packs/claude/figma-variables.json"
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
    const twRes = await app.request(
      "https://tonenote.chendahuang.com/packs/claude/tailwind-v4.css"
    );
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
      "https://tonenote.chendahuang.com/packs/claude/tailwind-v4.css",
      { headers: { "If-None-Match": twEtag } }
    );
    expect(twNotMod.status).toBe(304);

    const twCjkRes = await app.request(
      "https://tonenote.chendahuang.com/packs/claude/tailwind-v4.css?cjk=1"
    );
    expect(twCjkRes.status).toBe(200);
    expect(twCjkRes.headers.get("content-type")).toBe("text/css; charset=utf-8");
    expect(twCjkRes.headers.get("etag")).toMatch(/^"tn-.*-claude-tailwind-v4-cjk"$/);
    const twCjkCss = await twCjkRes.text();
    expect(twCjkCss).toContain("@theme {");
    expect(twCjkCss).toContain(".dark {");
    expect(twCjkCss).toContain("PingFang SC");

    const shRes = await app.request(
      "https://tonenote.chendahuang.com/packs/claude/shadcn-theme.css"
    );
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
      "https://tonenote.chendahuang.com/packs/claude/shadcn-theme.css",
      { headers: { "If-None-Match": shEtag } }
    );
    expect(shNotMod.status).toBe(304);

    const shCjkRes = await app.request(
      "https://tonenote.chendahuang.com/packs/claude/shadcn-theme.css?cjk=1"
    );
    expect(shCjkRes.status).toBe(200);
    expect(shCjkRes.headers.get("content-type")).toBe("text/css; charset=utf-8");
    expect(shCjkRes.headers.get("etag")).toMatch(/^"tn-.*-claude-shadcn-theme-cjk"$/);
    const shCjkCss = await shCjkRes.text();
    expect(shCjkCss).toContain(":root {");
    expect(shCjkCss).toContain(".dark {");
    expect(shCjkCss).toContain("PingFang SC");

    const tuiBaseRes = await app.request(
      "https://tonenote.chendahuang.com/packs/retro-terminal/tailwind-v4.css"
    );
    const tuiCjkRes = await app.request(
      "https://tonenote.chendahuang.com/packs/retro-terminal/tailwind-v4.css?cjk=1"
    );
    expect(tuiBaseRes.status).toBe(200);
    expect(tuiCjkRes.status).toBe(200);
    const tuiBaseCss = await tuiBaseRes.text();
    const tuiCjkCss = await tuiCjkRes.text();
    expect(tuiBaseCss).not.toContain("PingFang SC");
    expect(tuiCjkCss).toContain("PingFang SC");

    const tuiShCjkRes = await app.request(
      "https://tonenote.chendahuang.com/packs/retro-terminal/shadcn-theme.css?cjk=1"
    );
    expect(tuiShCjkRes.status).toBe(200);
    expect(await tuiShCjkRes.text()).toContain("PingFang SC");

    const missingTw = await app.request(
      "https://tonenote.chendahuang.com/packs/nonexistent-system/tailwind-v4.css"
    );
    expect(missingTw.status).toBe(404);
    const missingSh = await app.request(
      "https://tonenote.chendahuang.com/packs/nonexistent-system/shadcn-theme.css"
    );
    expect(missingSh.status).toBe(404);
  });

  it("enforces security guards: blocks prototype lookup, unknown /packs & /api 404, and origin spoofing", async () => {
    const protoRes = await app.request(
      "https://tonenote.chendahuang.com/packs/claude/examples/constructor"
    );
    expect(protoRes.status).toBe(404);

    const toStrRes = await app.request(
      "https://tonenote.chendahuang.com/packs/claude/examples/toString.tsx"
    );
    expect(toStrRes.status).toBe(404);

    const unknownPackRes = await app.request(
      "https://tonenote.chendahuang.com/packs/claude/nonexistent.md"
    );
    expect(unknownPackRes.status).toBe(404);
    expect(unknownPackRes.headers.get("content-type")).toContain("application/json");

    const unknownApiRes = await app.request("https://tonenote.chendahuang.com/api/does-not-exist");
    expect(unknownApiRes.status).toBe(404);
    expect(unknownApiRes.headers.get("content-type")).toContain("application/json");

    const legacyApiRes = await app.request("https://tonenote.chendahuang.com/api/brands");
    expect(legacyApiRes.status).toBe(404);

    const evilSkillRes = await app.request("https://evil.example/packs/claude/SKILL.md");
    expect(evilSkillRes.status).toBe(200);
    const evilSkillText = await evilSkillRes.text();
    expect(evilSkillText).not.toContain("evil.example");
    expect(evilSkillText).toContain("https://tonenote.chendahuang.com/packs/claude/DESIGN.md");

    const localSkillRes = await app.request("http://localhost:5173/packs/claude/SKILL.md");
    expect(localSkillRes.status).toBe(200);
    const localSkillText = await localSkillRes.text();
    expect(localSkillText).toContain("http://localhost:5173/packs/claude/DESIGN.md");
  });

  it("serves verbatim example TSX files and pre-compressed DEFLATE ZIP bundle", async () => {
    const workspaceRes = await app.request(
      "https://tonenote.chendahuang.com/packs/notion/examples/workspace.tsx"
    );
    expect(workspaceRes.status).toBe(200);
    const workspaceText = await workspaceRes.text();
    expect(workspaceText).toContain("NotionWorkspaceExample");

    const zipRes = await app.request("https://tonenote.chendahuang.com/packs/apple/bundle.zip");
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
    const systemsRes = await app.request("https://tonenote.chendahuang.com/api/systems.json");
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
    expect(systemsJson.total).toBe(212);
    expect(systemsJson.systems.filter((s) => s.kind === "brand")).toHaveLength(111);
    expect(systemsJson.systems.filter((s) => s.kind === "theme")).toHaveLength(101);
    expect(systemsJson.systems.find((s) => s.slug === "tone")?.pageUrl).toBe(
      "https://tonenote.chendahuang.com/zh/brands/tone"
    );
    expect(systemsJson.systems.find((s) => s.slug === "deepseek")?.pageUrl).toBe(
      "https://tonenote.chendahuang.com/zh/brands/deepseek"
    );
    expect(systemsJson.systems.find((s) => s.slug === "feishu-lark")?.pageUrl).toBe(
      "https://tonenote.chendahuang.com/zh/brands/feishu-lark"
    );
    expect(systemsJson.systems.find((s) => s.slug === "qwen")?.pageUrl).toBe(
      "https://tonenote.chendahuang.com/zh/brands/qwen"
    );
    expect(systemsJson.systems[0].endpoints.packJson).toContain("/pack.json");
    expect(systemsJson.systems[0].endpoints.tailwindV4Css).toContain("/tailwind-v4.css");
    expect(systemsJson.systems[0].endpoints.shadcnThemeCss).toContain("/shadcn-theme.css");
    expect(systemsJson.systems[0].endpoints.tokensJson).toContain("/tokens.json");
    expect(systemsJson.systems[0].endpoints.figmaVariablesJson).toContain("/figma-variables.json");
    expect(systemsJson.systems.find((s) => s.slug === "claude")?.pageUrl).toBe(
      "https://tonenote.chendahuang.com/zh/brands/claude"
    );
    expect(systemsJson.systems.find((s) => s.slug === "bauhaus")?.pageUrl).toBe(
      "https://tonenote.chendahuang.com/zh/themes/bauhaus"
    );

    // Filtered search endpoint
    const filteredBrandRes = await app.request(
      "https://tonenote.chendahuang.com/api/systems?q=glass&kind=brand"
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
      "https://tonenote.chendahuang.com/api/systems?kind=theme&category=style-theme"
    );
    expect(filteredThemeRes.status).toBe(200);
    const filteredThemeJson = (await filteredThemeRes.json()) as {
      total: number;
      systems: Array<{ slug: string; kind: string }>;
    };
    expect(filteredThemeJson.total).toBe(101);
    expect(filteredThemeJson.systems.every((s) => s.kind === "theme")).toBe(true);

    const mediaRes = await app.request(
      "https://tonenote.chendahuang.com/api/systems?category=media-publishing"
    );
    expect(mediaRes.status).toBe(200);
    const mediaJson = (await mediaRes.json()) as {
      total: number;
      systems: Array<{ slug: string }>;
    };
    expect(mediaJson.total).toBe(9);

    // Compact /llms.txt with Brand References & Style Themes sections
    const llmsRes = await app.request("https://tonenote.chendahuang.com/llms.txt");
    expect(llmsRes.status).toBe(200);
    expect(llmsRes.headers.get("access-control-allow-origin")).toBe("*");
    const llmsText = await llmsRes.text();
    expect(llmsText).toContain("# ToneNote · 氛围手册");
    expect(llmsText).toContain("## Brand References");
    expect(llmsText).toContain("## Style Themes");
    expect(llmsText).toContain("/api/systems");
    expect(llmsText).toContain("pack.json");
    expect(llmsText).toContain("https://tonenote.chendahuang.com/packs/claude/SKILL.md");
    expect(llmsText).toContain(
      "https://tonenote.chendahuang.com/packs/holographic-iridescent/SKILL.md"
    );
    expect(llmsText.length).toBeLessThan(68_000);

    // Spot assertions for theme #100 holographic-iridescent & OSS brand prime-vue
    const holoPackRes = await app.request(
      "https://tonenote.chendahuang.com/packs/holographic-iridescent/pack.json"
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

    // Spot assertion for theme #101 signal-noir-editorial
    const signalNoirPackRes = await app.request(
      "https://tonenote.chendahuang.com/packs/signal-noir-editorial/pack.json"
    );
    expect(signalNoirPackRes.status).toBe(200);
    const signalNoirPack = (await signalNoirPackRes.json()) as {
      id: string;
      slug: string;
      kind: string;
      category: string;
      cluster?: string;
      scenes: Array<{ id: string }>;
    };
    expect(signalNoirPack.id).toBe("TN-THEME-101");
    expect(signalNoirPack.slug).toBe("signal-noir-editorial");
    expect(signalNoirPack.kind).toBe("theme");
    expect(signalNoirPack.category).toBe("style-theme");
    expect(signalNoirPack.cluster).toBe("print-editorial");
    expect(signalNoirPack.scenes).toHaveLength(5);

    const primeVuePackRes = await app.request(
      "https://tonenote.chendahuang.com/packs/prime-vue/pack.json"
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

    // Verify 101/101 theme cluster coverage & same-gallery recommendation isolation
    const themeSlugs = new Set(
      systemsJson.systems.filter((s) => s.kind === "theme").map((s) => s.slug)
    );
    const clusteredSlugs = Object.values(THEME_CLUSTER_GROUPS).flat();
    expect(clusteredSlugs).toHaveLength(101);
    expect(new Set(clusteredSlugs)).toEqual(themeSlugs);

    const relatedToClaude = getRelatedSystems("claude", tonenoteGalleryIndex.systems, 3);
    expect(relatedToClaude).toHaveLength(3);
    expect(relatedToClaude.every((s) => s.kind === "brand")).toBe(true);

    const relatedToKyoto = getRelatedSystems("kyoto-matcha-tea", tonenoteGalleryIndex.systems, 3);
    expect(relatedToKyoto).toHaveLength(3);
    expect(relatedToKyoto.every((s) => s.kind === "theme")).toBe(true);

    // Expanded /llms-full.txt
    const llmsFullRes = await app.request("https://tonenote.chendahuang.com/llms-full.txt");
    expect(llmsFullRes.status).toBe(200);
    const llmsFullText = await llmsFullRes.text();
    expect(llmsFullText).toContain("https://tonenote.chendahuang.com/api/systems.json");
    expect(llmsFullText).toContain("https://tonenote.chendahuang.com/packs/claude/pack.json");
    expect(llmsFullText).toContain("https://tonenote.chendahuang.com/packs/analog-film/SKILL.md");
  });

  it("exposes stateless Remote MCP Streamable HTTP JSON-RPC 2.0 endpoint at /mcp", async () => {
    const infoRes = await app.request("https://tonenote.chendahuang.com/mcp");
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
      "search_components",
      "get_component_spec",
      "recommend_design_system",
      "audit_ui_compliance",
    ]);

    const rpcPost = (body: unknown) =>
      app.request("https://tonenote.chendahuang.com/mcp", {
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
        tools: Array<{
          name: string;
          inputSchema: {
            properties?: {
              kind?: { enum: string[] };
              format?: { enum: string[] };
            };
          };
        }>;
      };
    };
    expect(listToolsJson.result.tools).toHaveLength(9);
    expect(listToolsJson.result.tools[0].inputSchema.properties?.kind?.enum).toEqual([
      "all",
      "brand",
      "theme",
    ]);
    const tokensTool = listToolsJson.result.tools.find((t) => t.name === "get_design_tokens");
    expect(tokensTool?.inputSchema.properties?.format?.enum).toEqual([
      "css",
      "tailwind-v4",
      "shadcn",
      "dtcg",
      "figma",
      "swiftui",
      "compose",
      "miniprogram",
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
    expect(listThemesJson.result.content[0].text).toContain('"total": 101');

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

  it("serves dynamic /r/tone/theme.json, legacy 301 redirects, static /r/* shadcn registry, companion /packs/*/extensions.tsx, and MCP component tools", async () => {
    // 0. Legacy /r/dahuang/* cleanly 301 redirects to /r/tone/*
    const legacyRedirRes = await app.request(
      "https://tonenote.chendahuang.com/r/dahuang/theme.json?accent=emerald"
    );
    expect(legacyRedirRes.status).toBe(301);
    expect(legacyRedirRes.headers.get("location")).toBe("/r/tone/theme.json?accent=emerald");

    const legacySwiftRedirRes = await app.request(
      "https://tonenote.chendahuang.com/r/dahuang/native/DahuangTokens.swift"
    );
    expect(legacySwiftRedirRes.status).toBe(301);
    expect(legacySwiftRedirRes.headers.get("location")).toBe("/r/tone/native/ToneTokens.swift");

    // 1. Legacy dynamic /r/tone/theme.json override route (kept backwards compatible)
    const themeRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/theme.json?accent=emerald&radius=sharp&density=compact&surface=soft-canvas&motion=crisp"
    );
    expect(themeRes.status).toBe(200);
    expect(themeRes.headers.get("content-type")).toBe("application/json; charset=utf-8");
    expect(themeRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(themeRes.headers.get("x-content-type-options")).toBe("nosniff");
    const themeEtag = themeRes.headers.get("etag")!;
    expect(themeEtag).toMatch(/^"tn-.*-r-tone-theme-emerald-sharp-compact-soft-canvas-crisp-/);

    const themeJson = (await themeRes.json()) as {
      $schema: string;
      type: string;
      registryDependencies: string[];
      cssVars: { light: Record<string, string>; dark: Record<string, string> };
      files: Array<{ path: string; content: string }>;
      meta: { knobs: Record<string, string>; dataAttributes: Record<string, string> };
    };
    expect(themeJson.$schema).toBe("https://ui.shadcn.com/schema/registry-item.json");
    expect(themeJson.type).toBe("registry:style");
    expect(themeJson.registryDependencies).toContain(
      "https://tonenote.chendahuang.com/r/tone/base.json"
    );
    // Primary CTA stays strictly monochrome while accent switches to emerald
    expect(themeJson.cssVars.light.primary).toBe("#09090b");
    expect(themeJson.cssVars.dark.primary).toBe("#fafafa");
    expect(themeJson.cssVars.light.accent).toBe("#059669");
    expect(themeJson.cssVars.dark.accent).toBe("#34d399");
    expect(themeJson.cssVars.light.radius).toBe("4px");
    expect(themeJson.cssVars.light.background).toBe("#fafafa");
    expect(themeJson.files[0].content).toContain("--tone-accent: #059669;");
    expect(themeJson.files[0].content).toContain("--tone-radius-md: 4px;");
    expect(themeJson.files[0].content).toContain("--tone-row-py: 6px;");
    expect(themeJson.files[0].content).toContain("--tone-dur-control: 130ms;");
    expect(themeJson.meta.knobs).toEqual({
      accent: "emerald",
      radius: "sharp",
      density: "compact",
      surface: "soft-canvas",
      motion: "crisp",
    });

    // Conditional 304 Not Modified
    const theme304 = await app.request(
      "https://tonenote.chendahuang.com/r/tone/theme.json?accent=emerald&radius=sharp&density=compact&surface=soft-canvas&motion=crisp",
      { headers: { "If-None-Match": themeEtag } }
    );
    expect(theme304.status).toBe(304);

    // Unknown knob values safely fall back to canonical v11 Liquid Glass defaults
    const fallbackThemeRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/theme.json?accent=neon-pink&radius=giant"
    );
    expect(fallbackThemeRes.status).toBe(200);
    const fallbackTheme = (await fallbackThemeRes.json()) as {
      files: Array<{ content: string }>;
      meta: { version: string; knobs: Record<string, string> };
    };
    expect(fallbackTheme.meta.version).toBe("12.0.0");
    expect(fallbackTheme.meta.knobs).toEqual({
      accent: "blue",
      radius: "balanced",
      density: "comfortable",
      surface: "liquid-glass",
      motion: "fluid",
    });
    expect(fallbackTheme.files[0].content).toContain("--tone-glass-bg:");
    expect(fallbackTheme.files[0].content).toContain('data-tone-surface="liquid-glass"');

    // 2. Static /r/* Registry routes & Remote MCP search_components / get_component_spec via ASSETS binding
    const mockManifest = {
      schemaVersion: "1.0.0",
      slug: "tone",
      registryUrl: "https://tonenote.chendahuang.com/r/tone/registry.json",
      llmsUrl: "https://tonenote.chendahuang.com/r/tone/llms.txt",
      components: [
        {
          name: "ToneButton",
          source: "primitives.tsx",
          kind: "component",
          category: "forms",
          registryItem: "primitives",
          description: "Inverted monochrome primary button with tactile spring press.",
          propsType: "ToneButtonProps",
          props: [
            { name: "variant", type: '"primary" | "secondary" | "ghost" | "destructive"' },
            { name: "size", type: '"sm" | "md" | "lg"' },
          ],
          installCommand:
            "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json https://tonenote.chendahuang.com/r/tone/primitives.json",
        },
        {
          name: "ToneDiffViewer",
          source: "extensions.tsx",
          kind: "component",
          category: "ai-workbench",
          registryItem: "extensions",
          description: "Unified and split code diff viewer with per-hunk accept/reject actions.",
          propsType: "ToneDiffViewerProps",
          props: [{ name: "hunks", type: "ToneDiffHunk[]", required: true }],
          installCommand:
            "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json https://tonenote.chendahuang.com/r/tone/primitives.json https://tonenote.chendahuang.com/r/tone/extensions.json",
        },
      ],
    };

    const mockAssetMap: Record<string, string> = {
      "/_r/tone/registry.json": JSON.stringify({
        $schema: "https://ui.shadcn.com/schema/registry.json",
        name: "tone",
        items: [{ name: "base", type: "registry:style" }],
      }),
      "/_r/tone/llms.txt": "# Tone UI\n\n## 5 Aesthetic Redlines\n",
      "/_r/tone/manifest.json": JSON.stringify(mockManifest),
      "/_r/tone/native/ToneTokens.swift":
        "import SwiftUI\npublic enum ToneTokens { public enum Colors {} }\n",
      "/_r/tone/native/ToneTheme.kt": "package com.tone.ui.tokens\nobject ToneTokens {}\n",
      "/_r/tone/native/tone.wxss":
        "page { --tone-bg: #ffffff; }\n@media (prefers-color-scheme: dark) { page { --tone-bg: #09090b; } }\n",
      "/_packs/tone/extensions.tsx": "export function ToneDiffViewer() { return null; }\n",
    };

    const mockAssets = {
      fetch: async (input: RequestInfo | URL) => {
        const rawUrl =
          typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
        const pathname = new URL(rawUrl).pathname;
        const body = mockAssetMap[pathname];
        if (!body) return new Response("Not found", { status: 404 });
        return new Response(body, { status: 200 });
      },
    } as unknown as Fetcher;

    const regIndexRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/registry.json",
      undefined,
      { ASSETS: mockAssets }
    );
    expect(regIndexRes.status).toBe(200);
    expect(regIndexRes.headers.get("content-type")).toBe("application/json; charset=utf-8");
    expect(regIndexRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(await regIndexRes.text()).toContain("https://ui.shadcn.com/schema/registry.json");

    const regLlmsRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/llms.txt",
      undefined,
      { ASSETS: mockAssets }
    );
    expect(regLlmsRes.status).toBe(200);
    expect(regLlmsRes.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect(await regLlmsRes.text()).toContain("5 Aesthetic Redlines");

    // 2b. Cross-platform native token endpoints (/r/tone/native/*)
    const swiftRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift",
      undefined,
      { ASSETS: mockAssets }
    );
    expect(swiftRes.status).toBe(200);
    expect(swiftRes.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect(swiftRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(await swiftRes.text()).toContain("public enum ToneTokens");

    const composeRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt",
      undefined,
      { ASSETS: mockAssets }
    );
    expect(composeRes.status).toBe(200);
    expect(composeRes.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect(await composeRes.text()).toContain("object ToneTokens");

    const wxssRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/native/tone.wxss",
      undefined,
      { ASSETS: mockAssets }
    );
    expect(wxssRes.status).toBe(200);
    expect(wxssRes.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect(await wxssRes.text()).toContain("@media (prefers-color-scheme: dark)");

    const invalidNativeRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/native/secret.env",
      undefined,
      { ASSETS: mockAssets }
    );
    expect(invalidNativeRes.status).toBe(404);

    const extRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/extensions.tsx",
      undefined,
      { ASSETS: mockAssets }
    );
    expect(extRes.status).toBe(200);
    expect(await extRes.text()).toContain("ToneDiffViewer");

    const missingRegRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/does-not-exist.json",
      undefined,
      { ASSETS: mockAssets }
    );
    expect(missingRegRes.status).toBe(404);
    expect(missingRegRes.headers.get("content-type")).toContain("application/json");

    const invalidRegRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/secret.env",
      undefined,
      { ASSETS: mockAssets }
    );
    expect(invalidRegRes.status).toBe(404);

    // 3. Remote MCP search_components & get_component_spec
    const rpcWithAssets = (body: unknown) =>
      app.request(
        "https://tonenote.chendahuang.com/mcp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
        { ASSETS: mockAssets }
      );

    const searchCompRes = await rpcWithAssets({
      jsonrpc: "2.0",
      id: 70,
      method: "tools/call",
      params: {
        name: "search_components",
        arguments: { slug: "tone", query: "diff" },
      },
    });
    expect(searchCompRes.status).toBe(200);
    const searchCompJson = (await searchCompRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const searchParsed = JSON.parse(searchCompJson.result.content[0].text) as {
      total: number;
      components: Array<{ name: string; category: string }>;
    };
    expect(searchParsed.total).toBe(1);
    expect(searchParsed.components[0].name).toBe("ToneDiffViewer");
    expect(searchParsed.components[0].category).toBe("ai-workbench");

    // get_component_spec resolves shorthand "Button" -> "ToneButton"
    const specRes = await rpcWithAssets({
      jsonrpc: "2.0",
      id: 71,
      method: "tools/call",
      params: {
        name: "get_component_spec",
        arguments: { slug: "tone", name: "Button" },
      },
    });
    expect(specRes.status).toBe(200);
    const specJson = (await specRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const specParsed = JSON.parse(specJson.result.content[0].text) as {
      name: string;
      props: Array<{ name: string }>;
      installCommand: string;
    };
    expect(specParsed.name).toBe("ToneButton");
    expect(specParsed.props.map((p) => p.name)).toContain("variant");
    expect(specParsed.installCommand).toContain("/r/tone/primitives.json");

    // Unknown component returns structured isError with suggestion
    const unknownSpecRes = await rpcWithAssets({
      jsonrpc: "2.0",
      id: 72,
      method: "tools/call",
      params: {
        name: "get_component_spec",
        arguments: { slug: "tone", name: "Diff" },
      },
    });
    expect(unknownSpecRes.status).toBe(200);
    const unknownSpecJson = (await unknownSpecRes.json()) as {
      result: { isError?: boolean; content: Array<{ text: string }> };
    };
    expect(unknownSpecJson.result.isError).toBe(true);
    expect(unknownSpecJson.result.content[0].text).toContain("ToneDiffViewer");

    // 4. Remote MCP get_design_tokens for native cross-platform formats (swiftui, compose, miniprogram)
    const mcpSwiftRes = await rpcWithAssets({
      jsonrpc: "2.0",
      id: 73,
      method: "tools/call",
      params: {
        name: "get_design_tokens",
        arguments: { slug: "tone", format: "swiftui" },
      },
    });
    expect(mcpSwiftRes.status).toBe(200);
    const mcpSwiftJson = (await mcpSwiftRes.json()) as {
      result: { isError?: boolean; content: Array<{ text: string }> };
    };
    expect(mcpSwiftJson.result.isError).toBeUndefined();
    expect(mcpSwiftJson.result.content[0].text).toContain("public enum ToneTokens");

    const mcpComposeRes = await rpcWithAssets({
      jsonrpc: "2.0",
      id: 74,
      method: "tools/call",
      params: {
        name: "get_design_tokens",
        arguments: { slug: "tone", format: "compose" },
      },
    });
    expect(mcpComposeRes.status).toBe(200);
    const mcpComposeJson = (await mcpComposeRes.json()) as {
      result: { isError?: boolean; content: Array<{ text: string }> };
    };
    expect(mcpComposeJson.result.isError).toBeUndefined();
    expect(mcpComposeJson.result.content[0].text).toContain("object ToneTokens");

    const mcpWxssRes = await rpcWithAssets({
      jsonrpc: "2.0",
      id: 75,
      method: "tools/call",
      params: {
        name: "get_design_tokens",
        arguments: { slug: "tone", format: "miniprogram" },
      },
    });
    expect(mcpWxssRes.status).toBe(200);
    const mcpWxssJson = (await mcpWxssRes.json()) as {
      result: { isError?: boolean; content: Array<{ text: string }> };
    };
    expect(mcpWxssJson.result.isError).toBeUndefined();
    expect(mcpWxssJson.result.content[0].text).toContain("@media (prefers-color-scheme: dark)");

    const mcpMissingNativeRes = await rpcWithAssets({
      jsonrpc: "2.0",
      id: 76,
      method: "tools/call",
      params: {
        name: "get_design_tokens",
        arguments: { slug: "claude", format: "swiftui" },
      },
    });
    expect(mcpMissingNativeRes.status).toBe(200);
    const mcpMissingNativeJson = (await mcpMissingNativeRes.json()) as {
      result: { isError?: boolean; content: Array<{ text: string }> };
    };
    expect(mcpMissingNativeJson.result.isError).toBe(true);
    expect(mcpMissingNativeJson.result.content[0].text).toContain("unavailable");
  });

  it("serves canonical SEO /robots.txt, split brand/theme /sitemap.xml, and accurate resolvePageMeta", async () => {
    const robotsRes = await app.request("https://tonenote.chendahuang.com/robots.txt");
    expect(robotsRes.status).toBe(200);
    expect(robotsRes.headers.get("content-type")).toContain("text/plain");
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Allow: /");
    expect(robotsText).toContain("Sitemap: https://tonenote.chendahuang.com/sitemap.xml");

    const sitemapRes = await app.request("https://tonenote.chendahuang.com/sitemap.xml");
    expect(sitemapRes.status).toBe(200);
    expect(sitemapRes.headers.get("content-type")).toContain("application/xml");
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/en</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh/foundations</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh/components</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/en/components</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh/showcases</loc>");
    expect(sitemapText).toContain(
      "<loc>https://tonenote.chendahuang.com/zh/showcases/issues</loc>"
    );
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh/showcases/docs</loc>");
    expect(sitemapText).toContain(
      "<loc>https://tonenote.chendahuang.com/en/showcases/mobile</loc>"
    );
    expect(sitemapText).not.toContain("/examples</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh/brands</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/en/brands</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh/themes</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/en/themes</loc>");
    expect(sitemapText).not.toContain("/compare</loc>");
    expect(sitemapText).not.toContain("/playground</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh/about</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/en/about</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh/brands/tone</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/en/brands/notion</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh/brands/apple</loc>");
    expect(sitemapText).toContain("<loc>https://tonenote.chendahuang.com/zh/themes/bauhaus</loc>");
    expect(sitemapText).toContain(
      "<loc>https://tonenote.chendahuang.com/en/themes/kyoto-matcha-tea</loc>"
    );
    // Strict gallery separation in sitemap: themes never appear under /brands/
    expect(sitemapText).not.toContain(
      "<loc>https://tonenote.chendahuang.com/zh/brands/bauhaus</loc>"
    );
    expect(sitemapText).not.toContain(
      "<loc>https://tonenote.chendahuang.com/zh/themes/apple</loc>"
    );
    expect(sitemapText).not.toContain("<loc>https://tonenote.chendahuang.com/brands/claude</loc>");

    const workersDevSitemap = await app.request("https://tonenote.workers.dev/sitemap.xml");
    expect(workersDevSitemap.status).toBe(200);
    const workersDevText = await workersDevSitemap.text();
    expect(workersDevText).toContain("<loc>https://tonenote.chendahuang.com/zh</loc>");

    // Edge SEO metadata for Tone UI homepage, /components, /showcases & legacy paths
    const homeZhMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/zh"));
    expect(homeZhMeta.title).toBe("Tone UI");
    expect(homeZhMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/zh");

    const componentsZhMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/zh/components")
    );
    expect(componentsZhMeta.title).toContain("Tone UI");
    expect(componentsZhMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/zh/components");

    const examplesEnMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/en/examples/workspace")
    );
    expect(examplesEnMeta.title).toContain("Tone UI");
    expect(examplesEnMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/en/showcases");

    const showcaseIssuesMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/zh/showcases/issues")
    );
    expect(showcaseIssuesMeta.status).toBe(200);
    expect(showcaseIssuesMeta.canonicalUrl).toBe(
      "https://tonenote.chendahuang.com/zh/showcases/issues"
    );

    const showcaseMobileEnMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/en/showcases/mobile")
    );
    expect(showcaseMobileEnMeta.status).toBe(200);
    expect(showcaseMobileEnMeta.canonicalUrl).toBe(
      "https://tonenote.chendahuang.com/en/showcases/mobile"
    );

    const brandsZhMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/zh/brands"));
    expect(brandsZhMeta.title).toContain("品牌参考");
    expect(brandsZhMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/zh/brands");

    const themesZhMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/zh/themes"));
    expect(themesZhMeta.htmlLang).toBe("zh-CN");
    expect(themesZhMeta.title).toContain("风格主题");
    expect(themesZhMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/zh/themes");
    expect(themesZhMeta.enAlternateUrl).toBe("https://tonenote.chendahuang.com/en/themes");

    const themesEnMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/themes"));
    expect(themesEnMeta.htmlLang).toBe("en");
    expect(themesEnMeta.title).toContain("Style Themes");
    expect(themesEnMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/en/themes");

    const themeDetailMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/en/themes/bauhaus")
    );
    expect(themeDetailMeta.title).toContain("Bauhaus");
    expect(themeDetailMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/en/themes/bauhaus");
    expect(themeDetailMeta.zhAlternateUrl).toBe(
      "https://tonenote.chendahuang.com/zh/themes/bauhaus"
    );

    // Wrong kind prefix must NOT resolve as a valid brand detail meta
    const mismatchedMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/en/brands/bauhaus")
    );
    expect(mismatchedMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/en");

    // Edge SEO metadata for /about & bare ?lang=en
    const aboutEnMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/about?lang=en"));
    expect(aboutEnMeta.htmlLang).toBe("en");
    expect(aboutEnMeta.title).toContain("About");
    expect(aboutEnMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/en/about");
    expect(aboutEnMeta.zhAlternateUrl).toBe("https://tonenote.chendahuang.com/zh/about");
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

  it("builds dynamic DEFLATE ZIP bundles when prebuilt ZIPs are absent and integrates with Cloudflare caches.default", async () => {
    const packsRoot = path.resolve(process.cwd(), "apps/web/public/_packs");
    let assetFetchCount = 0;
    const noZipAssets = {
      fetch: async (input: RequestInfo | URL) => {
        assetFetchCount++;
        const rawUrl =
          typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
        const pathname = new URL(rawUrl).pathname;
        // Explicitly simulate prebuilt bundle.zip / bundle-cjk.zip being absent in _packs
        if (pathname.endsWith(".zip")) {
          return new Response("Not found", { status: 404 });
        }
        if (!pathname.startsWith("/_packs/")) {
          return new Response("Not found", { status: 404 });
        }
        const relPath = pathname.slice("/_packs/".length);
        const fullPath = path.resolve(packsRoot, relPath);
        if (!fullPath.startsWith(`${packsRoot}/`) || !fs.existsSync(fullPath)) {
          return new Response("Not found", { status: 404 });
        }
        return new Response(fs.readFileSync(fullPath), { status: 200 });
      },
    } as unknown as Fetcher;

    const edgeStore = new Map<string, Response>();
    let cacheMatchCalls = 0;
    let cachePutCalls = 0;
    const prevCaches = (globalThis as { caches?: unknown }).caches;
    (globalThis as { caches?: unknown }).caches = {
      default: {
        match: async (req: Request) => {
          cacheMatchCalls++;
          const hit = edgeStore.get(req.url);
          return hit ? hit.clone() : undefined;
        },
        put: async (req: Request, res: Response) => {
          cachePutCalls++;
          edgeStore.set(req.url, res.clone());
        },
      },
    };

    try {
      const firstZipRes = await app.request(
        "https://tonenote.chendahuang.com/packs/claude/bundle.zip",
        undefined,
        { ASSETS: noZipAssets }
      );
      expect(firstZipRes.status).toBe(200);
      expect(firstZipRes.headers.get("content-type")).toBe("application/zip");
      expect(firstZipRes.headers.get("content-disposition")).toContain("tonenote-claude.zip");
      expect(firstZipRes.headers.get("etag")).toMatch(/^"tn-.*-claude-zip-base-/);
      expect(firstZipRes.headers.get("cache-control")).toContain("s-maxage=");
      const firstBuf = new Uint8Array(await firstZipRes.arrayBuffer());
      expect(firstBuf[0]).toBe(0x50);
      expect(firstBuf[1]).toBe(0x4b);
      expect(firstBuf[2]).toBe(0x03);
      expect(firstBuf[3]).toBe(0x04);
      expect(firstBuf[8]).toBe(8);
      expect(cacheMatchCalls).toBe(1);
      expect(cachePutCalls).toBe(1);

      // Second request should be served straight from caches.default without hitting ASSETS
      const fetchesBeforeHit = assetFetchCount;
      const secondZipRes = await app.request(
        "https://tonenote.chendahuang.com/packs/claude/bundle.zip",
        undefined,
        { ASSETS: noZipAssets }
      );
      expect(secondZipRes.status).toBe(200);
      expect(assetFetchCount).toBe(fetchesBeforeHit);
      expect(cacheMatchCalls).toBe(2);
      const secondBuf = new Uint8Array(await secondZipRes.arrayBuffer());
      expect(secondBuf.byteLength).toBe(firstBuf.byteLength);

      // CJK dynamic bundle also builds cleanly without prebuilt bundle-cjk.zip
      const cjkZipRes = await app.request(
        "https://tonenote.chendahuang.com/packs/claude/bundle.zip?cjk=1",
        undefined,
        { ASSETS: noZipAssets }
      );
      expect(cjkZipRes.status).toBe(200);
      expect(cjkZipRes.headers.get("etag")).toMatch(/^"tn-.*-claude-zip-cjk-/);
      const cjkEtag = cjkZipRes.headers.get("etag")!;
      const cjk304 = await app.request(
        "https://tonenote.chendahuang.com/packs/claude/bundle.zip?cjk=1",
        { headers: { "If-None-Match": cjkEtag } },
        { ASSETS: noZipAssets }
      );
      expect(cjk304.status).toBe(304);
    } finally {
      if (prevCaches === undefined) {
        delete (globalThis as { caches?: unknown }).caches;
      } else {
        (globalThis as { caches?: unknown }).caches = prevCaches;
      }
    }
  });

  it("serves universal /r/:slug/theme.json shadcn v3 registry for all 212 systems (default & ?cjk=1)", async () => {
    const claudeRes = await app.request("https://tonenote.chendahuang.com/r/claude/theme.json");
    expect(claudeRes.status).toBe(200);
    expect(claudeRes.headers.get("content-type")).toBe("application/json; charset=utf-8");
    expect(claudeRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(claudeRes.headers.get("etag")).toMatch(/^"tn-.*-r-claude-theme-base-/);
    const claudeEtag = claudeRes.headers.get("etag")!;

    const claudeJson = (await claudeRes.json()) as {
      $schema: string;
      name: string;
      type: string;
      cssVars: { light: Record<string, string>; dark: Record<string, string> };
      files: Array<{ path: string; target: string; content: string }>;
      meta: { slug: string; cjk: boolean };
    };
    expect(claudeJson.$schema).toBe("https://ui.shadcn.com/schema/registry-item.json");
    expect(claudeJson.name).toBe("claude-theme");
    expect(claudeJson.type).toBe("registry:style");
    expect(claudeJson.cssVars.light.background).toBe("#faf9f5");
    expect(claudeJson.cssVars.light.primary).toBe("#d97757");
    expect(claudeJson.cssVars.light.radius).toBeTruthy();
    expect(claudeJson.cssVars.dark.background).toBeTruthy();
    expect(claudeJson.files.map((f) => f.path)).toEqual([
      "styles/claude-tokens.css",
      "styles/claude-shadcn.css",
    ]);
    expect(claudeJson.files[1].content).toContain("@theme inline {");
    expect(claudeJson.meta.cjk).toBe(false);

    // 304 Not Modified
    const claude304 = await app.request("https://tonenote.chendahuang.com/r/claude/theme.json", {
      headers: { "If-None-Match": claudeEtag },
    });
    expect(claude304.status).toBe(304);

    // Theme system with ?cjk=1 includes cluster metadata and CJK font rules
    const bauhausCjkRes = await app.request(
      "https://tonenote.chendahuang.com/r/bauhaus/theme.json?cjk=1"
    );
    expect(bauhausCjkRes.status).toBe(200);
    const bauhausJson = (await bauhausCjkRes.json()) as {
      name: string;
      files: Array<{ path: string; content: string }>;
      meta: { slug: string; cluster?: string; cjk: boolean };
    };
    expect(bauhausJson.name).toBe("bauhaus-theme");
    expect(bauhausJson.meta.cluster).toBe("art-pop");
    expect(bauhausJson.meta.cjk).toBe(true);
    expect(bauhausJson.files[0].content).toContain(".tn-prose-cjk");
    expect(bauhausJson.files[1].content).toContain("PingFang SC");

    // Unknown slug returns 404 JSON
    const missingThemeRes = await app.request(
      "https://tonenote.chendahuang.com/r/nonexistent-slug/theme.json"
    );
    expect(missingThemeRes.status).toBe(404);
    expect(missingThemeRes.headers.get("content-type")).toContain("application/json");
  });

  it("serves universal cross-platform native exports (/packs/:slug/native/*) and ?cluster= catalog API", async () => {
    // Linear SwiftUI, Jetpack Compose, WeChat Mini Program
    const linearSwiftRes = await app.request(
      "https://tonenote.chendahuang.com/packs/linear/native/Tokens.swift"
    );
    expect(linearSwiftRes.status).toBe(200);
    expect(linearSwiftRes.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect(linearSwiftRes.headers.get("access-control-allow-origin")).toBe("*");
    const linearSwiftEtag = linearSwiftRes.headers.get("etag")!;
    const linearSwiftText = await linearSwiftRes.text();
    expect(linearSwiftText).toContain("Linear");
    expect(linearSwiftText).toContain("import SwiftUI");
    expect(linearSwiftText).toContain("public enum ToneTokens");

    const linearSwift304 = await app.request(
      "https://tonenote.chendahuang.com/packs/linear/native/Tokens.swift",
      { headers: { "If-None-Match": linearSwiftEtag } }
    );
    expect(linearSwift304.status).toBe(304);

    const appleComposeRes = await app.request(
      "https://tonenote.chendahuang.com/packs/apple/native/Theme.kt"
    );
    expect(appleComposeRes.status).toBe(200);
    const appleComposeText = await appleComposeRes.text();
    expect(appleComposeText).toContain("Apple");
    expect(appleComposeText).toContain("object ToneTokens");

    const claudeWxssRes = await app.request(
      "https://tonenote.chendahuang.com/packs/claude/native/tokens.wxss"
    );
    expect(claudeWxssRes.status).toBe(200);
    const claudeWxssText = await claudeWxssRes.text();
    expect(claudeWxssText).toContain("Claude");
    expect(claudeWxssText).toContain("#faf9f5");
    expect(claudeWxssText).toContain("@media (prefers-color-scheme: dark)");

    // Tone UI supports both universal names and Tone* aliases
    const toneUniversalSwift = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/native/Tokens.swift"
    );
    const toneAliasSwift = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/native/ToneTokens.swift"
    );
    expect(toneUniversalSwift.status).toBe(200);
    expect(toneAliasSwift.status).toBe(200);
    expect(await toneUniversalSwift.text()).toContain("Tone UI");

    // Invalid native file returns 404
    const badNativeRes = await app.request(
      "https://tonenote.chendahuang.com/packs/linear/native/invalid.txt"
    );
    expect(badNativeRes.status).toBe(404);

    // /api/systems supports ?cluster= and exposes cluster, shadcnThemeRegistry, and native endpoints
    const clusterRes = await app.request(
      "https://tonenote.chendahuang.com/api/systems?cluster=retro-computing"
    );
    expect(clusterRes.status).toBe(200);
    const clusterJson = (await clusterRes.json()) as {
      total: number;
      systems: Array<{
        slug: string;
        kind: string;
        cluster?: string;
        endpoints: {
          shadcnThemeRegistry: string;
          ogImage: string;
          native: { swiftui: string; compose: string; miniprogram: string };
        };
      }>;
    };
    expect(clusterJson.total).toBe(THEME_CLUSTER_GROUPS["retro-computing"].length);
    expect(clusterJson.systems.every((s) => s.kind === "theme")).toBe(true);
    expect(clusterJson.systems.every((s) => s.cluster === "retro-computing")).toBe(true);
    const first = clusterJson.systems[0];
    expect(first.endpoints.shadcnThemeRegistry).toBe(
      `https://tonenote.chendahuang.com/r/${first.slug}/theme.json`
    );
    expect(first.endpoints.native).toEqual({
      swiftui: `https://tonenote.chendahuang.com/packs/${first.slug}/native/Tokens.swift`,
      compose: `https://tonenote.chendahuang.com/packs/${first.slug}/native/Theme.kt`,
      miniprogram: `https://tonenote.chendahuang.com/packs/${first.slug}/native/tokens.wxss`,
    });
  });

  it("supports Remote MCP v3.1 recommend_design_system, audit_ui_compliance, universal native tokens, resources, prompts, and JSON-RPC batch", async () => {
    const rpcPost = (body: unknown) =>
      app.request("https://tonenote.chendahuang.com/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

    // 1. initialize declares tools, resources, and prompts capabilities on v3.1.0
    const initRes = await rpcPost({ jsonrpc: "2.0", id: 100, method: "initialize", params: {} });
    expect(initRes.status).toBe(200);
    const initJson = (await initRes.json()) as {
      result: {
        capabilities: { tools?: object; resources?: object; prompts?: object };
        serverInfo: { name: string; version: string };
      };
    };
    expect(initJson.result.serverInfo.version).toBe("3.1.0");
    expect(initJson.result.capabilities).toEqual({ tools: {}, resources: {}, prompts: {} });

    // 2. cluster filter on list_design_systems and search_design_systems
    const clusterListRes = await rpcPost({
      jsonrpc: "2.0",
      id: 101,
      method: "tools/call",
      params: { name: "list_design_systems", arguments: { cluster: "calm-organic" } },
    });
    const clusterListParsed = JSON.parse(
      (
        (await clusterListRes.json()) as {
          result: { content: Array<{ text: string }> };
        }
      ).result.content[0].text
    ) as { total: number; systems: Array<{ slug: string; cluster?: string }> };
    expect(clusterListParsed.total).toBe(THEME_CLUSTER_GROUPS["calm-organic"].length);
    expect(clusterListParsed.systems.some((s) => s.slug === "kyoto-matcha-tea")).toBe(true);
    expect(clusterListParsed.systems.every((s) => s.cluster === "calm-organic")).toBe(true);

    // 3. Universal native exports via MCP get_design_tokens for non-tone systems (linear & apple)
    const linearMcpSwiftRes = await rpcPost({
      jsonrpc: "2.0",
      id: 102,
      method: "tools/call",
      params: { name: "get_design_tokens", arguments: { slug: "linear", format: "swiftui" } },
    });
    const linearMcpSwift = (await linearMcpSwiftRes.json()) as {
      result: { isError?: boolean; content: Array<{ text: string }> };
    };
    expect(linearMcpSwift.result.isError).toBeUndefined();
    expect(linearMcpSwift.result.content[0].text).toContain("Linear");
    expect(linearMcpSwift.result.content[0].text).toContain("import SwiftUI");

    const appleMcpComposeRes = await rpcPost({
      jsonrpc: "2.0",
      id: 103,
      method: "tools/call",
      params: { name: "get_design_tokens", arguments: { slug: "apple", format: "compose" } },
    });
    const appleMcpCompose = (await appleMcpComposeRes.json()) as {
      result: { isError?: boolean; content: Array<{ text: string }> };
    };
    expect(appleMcpCompose.result.isError).toBeUndefined();
    expect(appleMcpCompose.result.content[0].text).toContain("Apple");

    // 4. recommend_design_system tool
    const recRes = await rpcPost({
      jsonrpc: "2.0",
      id: 104,
      method: "tools/call",
      params: {
        name: "recommend_design_system",
        arguments: {
          brief: "dark keyboard-first developer tool and issue tracker",
          kind: "brand",
          mode: "dark",
          limit: 3,
        },
      },
    });
    expect(recRes.status).toBe(200);
    const recParsed = JSON.parse(
      (
        (await recRes.json()) as {
          result: { content: Array<{ text: string }> };
        }
      ).result.content[0].text
    ) as {
      recommendations: Array<{
        rank: number;
        slug: string;
        score: number;
        rationale: string[];
        swatches: Array<{ hex: string }>;
        shadcnInstallCmd: string;
        skillUrl: string;
      }>;
    };
    expect(recParsed.recommendations).toHaveLength(3);
    expect(recParsed.recommendations[0].rank).toBe(1);
    expect(recParsed.recommendations[0].rationale.length).toBeGreaterThan(0);
    expect(recParsed.recommendations[0].shadcnInstallCmd).toContain("npx shadcn@latest add");
    expect(recParsed.recommendations[0].skillUrl).toContain("/SKILL.md");
    expect(recParsed.recommendations.some((r) => r.slug === "linear")).toBe(true);

    // 5. audit_ui_compliance tool (failing case + passing case + default palette)
    const auditFailRes = await rpcPost({
      jsonrpc: "2.0",
      id: 105,
      method: "tools/call",
      params: {
        name: "audit_ui_compliance",
        arguments: {
          slug: "tone",
          css: ".btn { color: var(--tone-nonexistent-token); background: #ff00aa; }",
          code: '<button className="transition-all bg-[#123456]">Click</button>',
          colorPairs: [
            { name: "Low Contrast Badge", foreground: "#aaaaaa", background: "#ffffff" },
          ],
        },
      },
    });
    const auditFail = JSON.parse(
      (
        (await auditFailRes.json()) as {
          result: { content: Array<{ text: string }> };
        }
      ).result.content[0].text
    ) as {
      passed: boolean;
      summary: {
        undefinedVarCount: number;
        hardcodedColorCount: number;
        bannedUtilityCount: number;
        contrastFailures: number;
      };
      checks: {
        undefinedVars: { passed: boolean; items: Array<{ variable: string }> };
        hardcodedColors: { passed: boolean; items: string[] };
        bannedUtilities: { passed: boolean; items: Array<{ pattern: string }> };
        wcagContrast: {
          passed: boolean;
          pairs: Array<{ passesAA: boolean; suggestedForeground?: string }>;
        };
      };
      fixes: string[];
    };
    expect(auditFail.passed).toBe(false);
    expect(auditFail.summary.undefinedVarCount).toBe(1);
    expect(auditFail.checks.undefinedVars.items[0].variable).toBe("--tone-nonexistent-token");
    expect(auditFail.summary.hardcodedColorCount).toBe(2);
    expect(auditFail.summary.bannedUtilityCount).toBe(1);
    expect(auditFail.checks.bannedUtilities.items[0].pattern).toBe("transition-all");
    expect(auditFail.summary.contrastFailures).toBe(1);
    expect(auditFail.checks.wcagContrast.pairs[0].passesAA).toBe(false);
    expect(auditFail.checks.wcagContrast.pairs[0].suggestedForeground).toBeTruthy();
    expect(auditFail.fixes.length).toBeGreaterThanOrEqual(4);

    const auditPassRes = await rpcPost({
      jsonrpc: "2.0",
      id: 106,
      method: "tools/call",
      params: {
        name: "audit_ui_compliance",
        arguments: {
          slug: "tone",
          css: ".card { background: var(--tone-bg-card); color: var(--tone-ink); }",
          code: '<button className="transition-colors bg-[var(--tone-primary)]">Save</button>',
          colorPairs: [
            { name: "Primary Ink", foreground: "var(--tone-ink)", background: "var(--tone-bg)" },
          ],
        },
      },
    });
    const auditPass = JSON.parse(
      (
        (await auditPassRes.json()) as {
          result: { content: Array<{ text: string }> };
        }
      ).result.content[0].text
    ) as { passed: boolean; fixes: string[] };
    expect(auditPass.passed).toBe(true);
    expect(auditPass.fixes).toHaveLength(0);

    // 6. resources/list, resources/templates/list, resources/read
    const resListRes = await rpcPost({ jsonrpc: "2.0", id: 107, method: "resources/list" });
    const resListJson = (await resListRes.json()) as {
      result: { resources: Array<{ uri: string }> };
    };
    expect(resListJson.result.resources.some((r) => r.uri === "tonenote://systems")).toBe(true);

    const resTemplatesRes = await rpcPost({
      jsonrpc: "2.0",
      id: 108,
      method: "resources/templates/list",
    });
    const resTemplatesJson = (await resTemplatesRes.json()) as {
      result: { resourceTemplates: Array<{ uriTemplate: string }> };
    };
    expect(resTemplatesJson.result.resourceTemplates[0].uriTemplate).toBe(
      "tonenote://packs/{slug}/{file}"
    );

    const readCatalogRes = await rpcPost({
      jsonrpc: "2.0",
      id: 109,
      method: "resources/read",
      params: { uri: "tonenote://systems" },
    });
    const readCatalogJson = (await readCatalogRes.json()) as {
      result: { contents: Array<{ uri: string; mimeType: string; text: string }> };
    };
    expect(readCatalogJson.result.contents[0].mimeType).toBe("application/json");
    expect(JSON.parse(readCatalogJson.result.contents[0].text).total).toBe(212);

    const readPackRes = await rpcPost({
      jsonrpc: "2.0",
      id: 110,
      method: "resources/read",
      params: { uri: "tonenote://packs/claude/SKILL.md" },
    });
    const readPackJson = (await readPackRes.json()) as {
      result: { contents: Array<{ mimeType: string; text: string }> };
    };
    expect(readPackJson.result.contents[0].mimeType).toBe("text/markdown");
    expect(readPackJson.result.contents[0].text).toContain(
      "https://tonenote.chendahuang.com/packs/claude/DESIGN.md"
    );

    // 7. prompts/list & prompts/get
    const promptsListRes = await rpcPost({ jsonrpc: "2.0", id: 111, method: "prompts/list" });
    const promptsListJson = (await promptsListRes.json()) as {
      result: { prompts: Array<{ name: string }> };
    };
    expect(promptsListJson.result.prompts.map((p) => p.name)).toEqual([
      "apply-design-system",
      "migrate-to-tone-ui",
      "audit-ui-compliance",
    ]);

    const promptGetRes = await rpcPost({
      jsonrpc: "2.0",
      id: 112,
      method: "prompts/get",
      params: {
        name: "apply-design-system",
        arguments: { slug: "linear", target: "issue list", platform: "ios" },
      },
    });
    expect(promptGetRes.status).toBe(200);
    const promptGetJson = (await promptGetRes.json()) as {
      result: { description: string; messages: Array<{ role: string; content: { text: string } }> };
    };
    expect(promptGetJson.result.description).toContain("Linear");
    expect(promptGetJson.result.messages[0].content.text).toContain("Tokens.swift");

    // 8. JSON-RPC 2.0 batch array requests (notifications omitted from batch output)
    const batchRes = await rpcPost([
      { jsonrpc: "2.0", id: "b1", method: "ping" },
      { jsonrpc: "2.0", method: "notifications/initialized" },
      { jsonrpc: "2.0", id: "b2", method: "prompts/list" },
      { jsonrpc: "2.0", id: "b3", method: "resources/list" },
    ]);
    expect(batchRes.status).toBe(200);
    const batchJson = (await batchRes.json()) as Array<{ id: string; result?: unknown }>;
    expect(batchJson).toHaveLength(3);
    expect(batchJson.map((r) => r.id)).toEqual(["b1", "b2", "b3"]);

    const emptyBatchRes = await rpcPost([]);
    expect(emptyBatchRes.status).toBe(400);
  });

  it("renders per-system dynamic SVG OG cards, returns real HTTP 404 on invalid routes, and sets strict security headers", async () => {
    // 1. Dynamic SVG OG Card (/og/:slug.svg)
    const ogRes = await app.request("https://tonenote.chendahuang.com/og/claude.svg");
    expect(ogRes.status).toBe(200);
    expect(ogRes.headers.get("content-type")).toBe("image/svg+xml; charset=utf-8");
    expect(ogRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(ogRes.headers.get("cache-control")).toContain("s-maxage=");
    expect(ogRes.headers.get("x-content-type-options")).toBe("nosniff");
    const ogEtag = ogRes.headers.get("etag")!;
    expect(ogEtag).toMatch(/^"tn-.*-og-svg-claude"$/);
    const ogSvg = await ogRes.text();
    expect(ogSvg).toContain('width="1200" height="630"');
    expect(ogSvg).toContain("Claude");
    expect(ogSvg).toContain("TN-BRAND-");
    expect(ogSvg).toContain("Tone UI");
    expect(ogSvg).toContain("#D97757");

    const og304 = await app.request("https://tonenote.chendahuang.com/og/claude.svg", {
      headers: { "If-None-Match": ogEtag },
    });
    expect(og304.status).toBe(304);

    const missingOgRes = await app.request("https://tonenote.chendahuang.com/og/nonexistent.svg");
    expect(missingOgRes.status).toBe(404);

    // resolvePageMeta sets per-system ogImageUrl for valid systems and status 404 for invalid routes
    const claudeMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/zh/brands/claude")
    );
    expect(claudeMeta.status).toBe(200);
    expect(claudeMeta.robots).toBe("index,follow");
    expect(claudeMeta.ogImageUrl).toBe("https://tonenote.chendahuang.com/og/claude.svg");

    const invalidSlugMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/zh/brands/nonexistent")
    );
    expect(invalidSlugMeta.status).toBe(404);
    expect(invalidSlugMeta.robots).toBe("noindex,nofollow");

    // 2. SPA catch-all: real HTTP 200 vs HTTP 404 (no Soft 404) + security headers
    const shellHtml = `<!doctype html>
<html lang="zh-CN">
  <head>
    <title>ToneNote</title>
    <meta name="description" content="desc" />
    <meta name="robots" content="index,follow" />
    <link rel="canonical" href="https://tonenote.chendahuang.com/" />
    <meta property="og:image" content="https://tonenote.chendahuang.com/og-image.png" />
    <meta name="twitter:image" content="https://tonenote.chendahuang.com/og-image.png" />
  </head>
  <body><div id="root"></div></body>
</html>`;

    const spaAssets = {
      fetch: async () =>
        new Response(shellHtml, {
          status: 200,
          headers: { "Content-Type": "text/html; charset=utf-8" },
        }),
    } as unknown as Fetcher;

    const validPageRes = await app.request(
      "https://tonenote.chendahuang.com/zh/brands/claude",
      undefined,
      { ASSETS: spaAssets }
    );
    expect(validPageRes.status).toBe(200);
    expect(validPageRes.headers.get("x-content-type-options")).toBe("nosniff");
    expect(validPageRes.headers.get("referrer-policy")).toBe("strict-origin-when-cross-origin");
    expect(validPageRes.headers.get("permissions-policy")).toBe(
      "camera=(), microphone=(), geolocation=()"
    );
    const csp = validPageRes.headers.get("content-security-policy") ?? "";
    expect(csp).toContain("style-src 'self' 'unsafe-inline' https://fonts.googleapis.com");
    expect(csp).toContain("font-src 'self' https://fonts.gstatic.com data:");
    expect(csp).toContain("img-src 'self' data: blob: https:");
    expect(csp).toContain("frame-ancestors 'self'");
    const validHtml = await validPageRes.text();
    expect(validHtml).toContain('<meta name="robots" content="index,follow" />');
    expect(validHtml).toContain("https://tonenote.chendahuang.com/og/claude.svg");

    const invalidPaths = [
      "/zh/brands/nonexistent",
      "/zh/themes/nonexistent",
      "/themes/tone",
      "/en/brands/bauhaus",
      "/brands/claude/preview/nonexistent-scene",
      "/foobar",
      "/zh/foobar",
    ];
    for (const invalidPath of invalidPaths) {
      const res = await app.request(`https://tonenote.chendahuang.com${invalidPath}`, undefined, {
        ASSETS: spaAssets,
      });
      expect(res.status, `Expected HTTP 404 for ${invalidPath}`).toBe(404);
      expect(res.headers.get("x-content-type-options")).toBe("nosniff");
      expect(res.headers.get("content-security-policy")).toContain("frame-ancestors 'self'");
      expect(res.headers.get("cache-control")).toBe("no-store");
      const html = await res.text();
      expect(html).toContain('<meta name="robots" content="noindex,nofollow" />');
      expect(html).toContain('<div id="root"></div>');
    }

    // Missing hashed static assets return plain 404 (not an HTML SPA shell)
    const missingAssetRes = await app.request(
      "https://tonenote.chendahuang.com/assets/does-not-exist.js",
      undefined,
      { ASSETS: spaAssets }
    );
    expect(missingAssetRes.status).toBe(404);
    expect(missingAssetRes.headers.get("content-type")).toContain("text/plain");
    expect(missingAssetRes.headers.get("cache-control")).toBe("no-store");

    // Guard wrangler.jsonc against Cloudflare Static Assets Soft-404 interception
    const wranglerRaw = fs.readFileSync(
      path.resolve(import.meta.dirname, "../wrangler.jsonc"),
      "utf-8"
    );
    expect(wranglerRaw).toContain('"not_found_handling": "none"');
  });
});
