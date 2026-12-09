import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { describe, expect, it } from "vitest";
import {
  buildLocalizedHref,
  resolveLocaleFromLocation,
  stripLocalePrefix,
} from "../src/lib/locale-url.ts";
import app, { resolvePageMeta } from "./index.ts";

describe("Tone UI Hono Edge Worker", () => {
  it("serves Tone UI progressive SKILL.md, DESIGN.md, tokens.css, pack.json, DTCG & Figma JSON", async () => {
    const skillRes = await app.request("https://tonenote.chendahuang.com/packs/tone/SKILL.md");
    expect(skillRes.status).toBe(200);
    expect(skillRes.headers.get("cache-control")).toContain("s-maxage=");
    expect(skillRes.headers.get("etag")).toMatch(/^"tn-/);
    expect(skillRes.headers.get("x-content-type-options")).toBe("nosniff");
    expect(skillRes.headers.get("access-control-allow-origin")).toBe("*");
    const skillText = await skillRes.text();
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/tone/pack.json");
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/tone/DESIGN.md");
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/tone/tailwind-v4.css");
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/tone/shadcn-theme.css");
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/tone/tokens.json");
    expect(skillText).toContain("https://tonenote.chendahuang.com/packs/tone/figma-variables.json");

    // ETag conditional 304 Not Modified
    const etag = skillRes.headers.get("etag")!;
    const notModRes = await app.request("https://tonenote.chendahuang.com/packs/tone/SKILL.md", {
      headers: { "If-None-Match": etag },
    });
    expect(notModRes.status).toBe(304);

    // tokens.css with ?cjk=1
    const cssRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/tokens.css?cjk=1"
    );
    expect(cssRes.status).toBe(200);
    const cssText = await cssRes.text();
    expect(cssText).toContain(".tn-prose-cjk");

    // DESIGN.md with ?cjk=1
    const designRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/DESIGN.md?cjk=1"
    );
    expect(designRes.status).toBe(200);
    expect(await designRes.text()).toContain("CJK + Latin Mixed Typography Rules");

    // pack.json, tokens.json (DTCG 2025.10), figma-variables.json
    const packJsonRes = await app.request("https://tonenote.chendahuang.com/packs/tone/pack.json");
    expect(packJsonRes.status).toBe(200);
    const packJson = (await packJsonRes.json()) as {
      slug: string;
      kind: string;
      fontImportUrls: string[];
    };
    expect(packJson.slug).toBe("tone");
    expect(packJson.kind).toBe("brand");
    expect(Array.isArray(packJson.fontImportUrls)).toBe(true);

    // Legacy brand.json is intentionally removed
    const legacyManifestRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/brand.json"
    );
    expect(legacyManifestRes.status).toBe(404);

    const dtcgRes = await app.request("https://tonenote.chendahuang.com/packs/tone/tokens.json");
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
      "https://tonenote.chendahuang.com/packs/tone/figma-variables.json"
    );
    expect(figmaRes.status).toBe(200);
    const figma = (await figmaRes.json()) as {
      $extensions: { "com.figma": { collectionName: string } };
      color: Record<string, unknown>;
    };
    expect(figma.$extensions["com.figma"].collectionName).toContain("Tone");
    expect(Object.keys(figma.color).length).toBeGreaterThan(3);
  });

  it("serves Tailwind v4 @theme, shadcn/ui CSS, native exports, examples, and DEFLATE ZIP bundle", async () => {
    const twRes = await app.request("https://tonenote.chendahuang.com/packs/tone/tailwind-v4.css");
    expect(twRes.status).toBe(200);
    expect(twRes.headers.get("content-type")).toBe("text/css; charset=utf-8");
    const twCss = await twRes.text();
    expect(twCss).toContain("@custom-variant dark");
    expect(twCss).toContain("@theme {");
    expect(twCss).toContain(".dark {");

    const shRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/shadcn-theme.css?cjk=1"
    );
    expect(shRes.status).toBe(200);
    const shCss = await shRes.text();
    expect(shCss).toContain(":root {");
    expect(shCss).toContain("--background:");
    expect(shCss).toContain("PingFang SC");

    const swiftRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/native/ToneTokens.swift"
    );
    expect(swiftRes.status).toBe(200);
    expect(await swiftRes.text()).toContain("import SwiftUI");

    const composeRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/native/ToneTheme.kt"
    );
    expect(composeRes.status).toBe(200);
    expect(await composeRes.text()).toContain("Color(");

    const wxssRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/native/tone.wxss"
    );
    expect(wxssRes.status).toBe(200);

    const workspaceRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/examples/workspace.tsx"
    );
    expect(workspaceRes.status).toBe(200);
    expect(await workspaceRes.text()).toContain("ToneWorkspaceExample");

    const zipRes = await app.request("https://tonenote.chendahuang.com/packs/tone/bundle.zip");
    expect(zipRes.status).toBe(200);
    expect(zipRes.headers.get("content-type")).toBe("application/zip");
    const buf = new Uint8Array(await zipRes.arrayBuffer());
    expect(buf[0]).toBe(0x50);
    expect(buf[1]).toBe(0x4b);
  });

  it("enforces security guards: blocks prototype lookup, unknown /packs & /api 404, and origin spoofing", async () => {
    const protoRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/examples/constructor"
    );
    expect(protoRes.status).toBe(404);

    const toStrRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/examples/toString.tsx"
    );
    expect(toStrRes.status).toBe(404);

    const unknownPackRes = await app.request(
      "https://tonenote.chendahuang.com/packs/tone/nonexistent.md"
    );
    expect(unknownPackRes.status).toBe(404);
    expect(unknownPackRes.headers.get("content-type")).toContain("application/json");

    const unknownApiRes = await app.request("https://tonenote.chendahuang.com/api/does-not-exist");
    expect(unknownApiRes.status).toBe(404);
    expect(unknownApiRes.headers.get("content-type")).toContain("application/json");

    const legacyApiRes = await app.request("https://tonenote.chendahuang.com/api/brands");
    expect(legacyApiRes.status).toBe(404);

    const evilSkillRes = await app.request("https://evil.example/packs/tone/SKILL.md");
    expect(evilSkillRes.status).toBe(200);
    const evilSkillText = await evilSkillRes.text();
    expect(evilSkillText).not.toContain("evil.example");
    expect(evilSkillText).toContain("https://tonenote.chendahuang.com/packs/tone/DESIGN.md");

    const localSkillRes = await app.request("http://localhost:5173/packs/tone/SKILL.md");
    expect(localSkillRes.status).toBe(200);
    expect(await localSkillRes.text()).toContain("http://localhost:5173/packs/tone/DESIGN.md");
  });

  it("serves dynamic OKLCH /r/tone/theme.json (presets + arbitrary HEX) and legacy 301 redirects", async () => {
    const presetRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/theme.json?accent=cobalt"
    );
    expect(presetRes.status).toBe(200);
    const presetDoc = (await presetRes.json()) as {
      name: string;
      cssVars: { light: Record<string, string>; dark: Record<string, string> };
    };
    expect(presetDoc.name).toBe("tone-theme");
    expect(presetDoc.cssVars.light.accent).toBeTruthy();

    const customRes = await app.request(
      "https://tonenote.chendahuang.com/r/tone/theme.json?accent=%23d95d39&tint=subtle&radius=soft&surface=solid"
    );
    expect(customRes.status).toBe(200);
    const customDoc = (await customRes.json()) as {
      description: string;
      cssVars: { light: Record<string, string>; dark: Record<string, string> };
    };
    expect(customDoc.description).toContain("#d95d39");
    expect(customDoc.cssVars.light.accent).toBeTruthy();
    expect(customDoc.cssVars.dark.accent).toBeTruthy();
    expect(customDoc.cssVars.light.radius).toBeTruthy();

    // Legacy /r/dahuang/* redirects to /r/tone/*
    const redirectRes = await app.request(
      "https://tonenote.chendahuang.com/r/dahuang/native/DahuangTokens.swift"
    );
    expect(redirectRes.status).toBe(301);
    expect(redirectRes.headers.get("location")).toBe("/r/tone/native/ToneTokens.swift");
  });

  it("serves /api/systems, unified /llms.txt, clean /sitemap.xml, and accurate resolvePageMeta (including /zh/showcases/spatial)", async () => {
    const systemsRes = await app.request("https://tonenote.chendahuang.com/api/systems.json");
    expect(systemsRes.status).toBe(200);
    const systemsJson = (await systemsRes.json()) as {
      total: number;
      systems: Array<{ slug: string; kind: string }>;
    };
    expect(systemsJson.total).toBe(1);
    expect(systemsJson.systems[0].slug).toBe("tone");
    expect(tonenoteGalleryIndex.systems).toHaveLength(1);

    const llmsRes = await app.request("https://tonenote.chendahuang.com/llms.txt");
    expect(llmsRes.status).toBe(200);
    const llmsText = await llmsRes.text();
    expect(llmsText).toContain("Tone UI");
    expect(llmsText).toContain("/r/tone/registry.json");
    expect(llmsText).toContain("/r/tone/theme.json");

    const llmsFullRes = await app.request("https://tonenote.chendahuang.com/llms-full.txt");
    expect(llmsFullRes.status).toBe(200);
    expect(await llmsFullRes.text()).toContain("Tone UI");

    const robotsRes = await app.request("https://tonenote.chendahuang.com/robots.txt");
    expect(robotsRes.status).toBe(200);
    expect(await robotsRes.text()).toContain("Sitemap:");

    const sitemapRes = await app.request("https://tonenote.chendahuang.com/sitemap.xml");
    expect(sitemapRes.status).toBe(200);
    const sitemap = await sitemapRes.text();
    expect(sitemap).toContain("/zh/foundations");
    expect(sitemap).toContain("/zh/components");
    expect(sitemap).toContain("/zh/showcases/spatial");
    expect(sitemap).not.toContain("/brands/");
    expect(sitemap).not.toContain("/themes/");

    // resolvePageMeta checks (PNG ogImageUrl, spatial showcase, 404 on invalid routes)
    const homeMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/"));
    expect(homeMeta.status).toBe(200);
    expect(homeMeta.ogImageUrl).toMatch(/\.png$/);

    const spatialMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/zh/showcases/spatial")
    );
    expect(spatialMeta.status).toBe(200);
    expect(spatialMeta.ogImageUrl).toMatch(/\.png$/);

    const missingMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/zh/does-not-exist")
    );
    expect(missingMeta.status).toBe(404);
  });

  it("exposes Tone UI Remote MCP JSON-RPC 2.0 endpoint with HTTP 200 error codes and batch cap", async () => {
    const initRes = await app.request("https://tonenote.chendahuang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2025-03-26",
          capabilities: {},
          clientInfo: { name: "test", version: "1" },
        },
      }),
    });
    expect(initRes.status).toBe(200);
    const initJson = (await initRes.json()) as {
      result: { serverInfo: { name: string }; instructions?: string };
    };
    expect(initJson.result.serverInfo.name).toBe("tonenote");

    // Unknown method must return HTTP 200 with JSON-RPC -32601 error
    const unknownMethodRes = await app.request("https://tonenote.chendahuang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "nonexistent/method" }),
    });
    expect(unknownMethodRes.status).toBe(200);
    const unknownMethodJson = (await unknownMethodRes.json()) as {
      error: { code: number };
    };
    expect(unknownMethodJson.error.code).toBe(-32601);

    // Oversized JSON-RPC batch (>25) rejected with HTTP 400
    const oversizedBatch = Array.from({ length: 26 }, (_, i) => ({
      jsonrpc: "2.0",
      id: i + 1,
      method: "ping",
    }));
    const batchRes = await app.request("https://tonenote.chendahuang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(oversizedBatch),
    });
    expect(batchRes.status).toBe(400);
  });

  it("resolves and rewrites URL locales cleanly across path prefixes and ?lang= fallback", () => {
    expect(resolveLocaleFromLocation("/en/components", "")).toBe("en");
    expect(resolveLocaleFromLocation("/zh/foundations", "")).toBe("zh");
    expect(resolveLocaleFromLocation("/components", "?lang=en")).toBe("en");
    expect(stripLocalePrefix("/zh/showcases/spatial")).toBe("/showcases/spatial");
    expect(buildLocalizedHref("/foundations", "en")).toBe("/en/foundations");
  });
});
