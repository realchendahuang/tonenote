import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { auditBrandComplianceRules } from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { describe, expect, it } from "vitest";
import {
  buildLocalizedHref,
  resolveLocaleFromLocation,
  stripLocalePrefix,
} from "../src/lib/locale-url.ts";
import app, { resolvePageMeta } from "./index.ts";
import { SYSTEM_TOPIC_SEO } from "./routes/seo.ts";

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

  it("serves /api/systems, unified /llms.txt, clean /sitemap.xml, and accurate resolvePageMeta for /system & 40 topics (404 on removed routes)", async () => {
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
    expect(sitemap).toContain("/zh/system</loc>");
    expect(sitemap).toContain("/en/system</loc>");
    expect(sitemap).toContain("/zh/system/principles</loc>");
    expect(sitemap).toContain("/zh/system/color</loc>");
    expect(sitemap).toContain("/en/system/materials</loc>");
    expect(sitemap).toContain("/zh/system/accessibility</loc>");
    expect(sitemap).toContain("/en/system/platforms</loc>");
    expect(sitemap).toContain("/en/system/component-architecture</loc>");
    expect(sitemap).toContain("/zh/system/component-architecture</loc>");
    expect(sitemap).toContain("/en/ai</loc>");
    expect(sitemap).toContain("/zh/ai</loc>");
    expect(sitemap).toContain("/zh/components</loc>");
    expect(sitemap).not.toContain("/foundations");
    expect(sitemap).not.toContain("/showcases");
    expect(sitemap).not.toContain("/examples");
    expect(sitemap).not.toContain("/brands/");
    expect(sitemap).not.toContain("/themes/");

    // resolvePageMeta checks (default bare "/" resolves to English, PNG ogImageUrl, /system & /system/$topic)
    const homeMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/"));
    expect(homeMeta.status).toBe(200);
    expect(homeMeta.htmlLang).toBe("en");
    expect(homeMeta.ogLocale).toBe("en_US");
    expect(homeMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/en");
    expect(homeMeta.ogImageUrl).toMatch(/\.png$/);

    const enAiMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/ai"));
    expect(enAiMeta.status).toBe(200);
    expect(enAiMeta.title).toContain("For AI");
    expect(enAiMeta.htmlLang).toBe("en");

    const zhAiMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/zh/ai"));
    expect(zhAiMeta.status).toBe(200);
    expect(zhAiMeta.title).toContain("给 AI 用");
    expect(zhAiMeta.htmlLang).toBe("zh-CN");

    const systemMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/zh/system"));
    expect(systemMeta.status).toBe(200);
    expect(systemMeta.canonicalUrl).toBe("https://tonenote.chendahuang.com/zh/system");
    expect(systemMeta.enAlternateUrl).toBe("https://tonenote.chendahuang.com/en/system");
    expect(systemMeta.ogImageUrl).toMatch(/\.png$/);

    const colorMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/zh/system/color"));
    expect(colorMeta.status).toBe(200);
    expect(colorMeta.title).toContain("色彩");
    expect(colorMeta.enAlternateUrl).toBe("https://tonenote.chendahuang.com/en/system/color");
    expect(colorMeta.ogImageUrl).toMatch(/\.png$/);

    const materialsMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/en/system/materials")
    );
    expect(materialsMeta.status).toBe(200);
    expect(materialsMeta.title).toContain("Materials");
    expect(materialsMeta.zhAlternateUrl).toBe(
      "https://tonenote.chendahuang.com/zh/system/materials"
    );

    const componentArchEnMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/en/system/component-architecture")
    );
    expect(componentArchEnMeta.status).toBe(200);
    expect(componentArchEnMeta.title).toContain("Component Architecture");
    expect(componentArchEnMeta.zhAlternateUrl).toBe(
      "https://tonenote.chendahuang.com/zh/system/component-architecture"
    );

    const componentArchZhMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/zh/system/component-architecture")
    );
    expect(componentArchZhMeta.status).toBe(200);
    expect(componentArchZhMeta.title).toContain("组件架构");
    expect(componentArchZhMeta.enAlternateUrl).toBe(
      "https://tonenote.chendahuang.com/en/system/component-architecture"
    );

    expect(SYSTEM_TOPIC_SEO).toHaveLength(40);
    for (const topic of SYSTEM_TOPIC_SEO) {
      expect(sitemap).toContain(`/zh/system/${topic.slug}</loc>`);
      expect(sitemap).toContain(`/en/system/${topic.slug}</loc>`);
      const zhTopicMeta = resolvePageMeta(
        new URL(`https://tonenote.chendahuang.com/zh/system/${topic.slug}`)
      );
      const enTopicMeta = resolvePageMeta(
        new URL(`https://tonenote.chendahuang.com/en/system/${topic.slug}`)
      );
      expect(zhTopicMeta.status, `expected 200 for /zh/system/${topic.slug}`).toBe(200);
      expect(enTopicMeta.status, `expected 200 for /en/system/${topic.slug}`).toBe(200);
    }

    // Removed legacy routes must return real HTTP 404 (zero redirect)
    for (const removedPath of [
      "/zh/foundations",
      "/en/foundations",
      "/zh/showcases",
      "/zh/showcases/spatial",
      "/zh/examples",
      "/zh/system/nonexistent-topic",
      "/zh/does-not-exist",
    ]) {
      const removedMeta = resolvePageMeta(
        new URL(`https://tonenote.chendahuang.com${removedPath}`)
      );
      expect(removedMeta.status, `expected 404 for ${removedPath}`).toBe(404);
      expect(removedMeta.robots).toBe("noindex,nofollow");
    }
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

    // RFC 2119 Brand House compliance audit through tools/call
    const auditRes = await app.request("https://tonenote.chendahuang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: {
          name: "audit_ui_compliance",
          arguments: {
            slug: "tone",
            code: `<div className="transition-all font-serif z-[9999] outline-none bg-[var(--tone-neutral-200)] backdrop-blur">bad</div>`,
          },
        },
      }),
    });
    expect(auditRes.status).toBe(200);
    const auditOuter = (await auditRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const auditBody = JSON.parse(auditOuter.result.content[0].text) as {
      passed: boolean;
      summary: { bannedUtilityCount: number; advisoryCount: number };
      checks: {
        bannedUtilities: { items: Array<{ ruleId: string; level: string }> };
        advisories: { items: Array<{ ruleId: string; level: string }> };
      };
    };
    expect(auditBody.passed).toBe(false);
    expect(auditBody.summary.bannedUtilityCount).toBeGreaterThanOrEqual(5);
    expect(auditBody.summary.advisoryCount).toBe(1);
    expect(auditBody.checks.bannedUtilities.items.map((i) => i.ruleId)).toContain("TONE-005");
    expect(auditBody.checks.advisories.items[0]?.ruleId).toBe("TONE-007");
  });

  it("resolves and rewrites URL locales cleanly across path prefixes and ?lang= fallback (English default)", () => {
    expect(resolveLocaleFromLocation("/", "")).toBe("en");
    expect(resolveLocaleFromLocation("/components", "")).toBe("en");
    expect(resolveLocaleFromLocation("/en/components", "")).toBe("en");
    expect(resolveLocaleFromLocation("/zh/system", "")).toBe("zh");
    expect(resolveLocaleFromLocation("/components", "?lang=zh")).toBe("zh");
    expect(resolveLocaleFromLocation("/components", "?lang=en")).toBe("en");
    expect(stripLocalePrefix("/zh/system/materials")).toBe("/system/materials");
    expect(buildLocalizedHref("/system", "en")).toBe("/en/system");
    expect(buildLocalizedHref("/en/system", "zh")).toBe("/zh/system");
  });

  it("keeps Tone UI SKILL.md free of forbidden monolith/MCP links and ?cjk=1 compliant with TONE-002", async () => {
    const skillRes = await app.request("https://tonenote.chendahuang.com/packs/tone/SKILL.md");
    expect(skillRes.status).toBe(200);
    const skillText = await skillRes.text();
    expect(skillText).not.toContain("Remote MCP");
    expect(skillText).not.toContain("/mcp");
    expect(skillText).not.toContain("/r/tone/all.json");
    expect(skillText).not.toContain("/packs/tone/primitives.tsx");
    expect(skillText).not.toContain("/packs/tone/extensions.tsx");
    expect(skillText).toContain("https://tonenote.chendahuang.com/r/tone/docs/<name>.md");
    expect(skillText).toContain(
      "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json"
    );

    const [tokensCjkRes, designCjkRes, shadcnCjkRes] = await Promise.all([
      app.request("https://tonenote.chendahuang.com/packs/tone/tokens.css?cjk=1"),
      app.request("https://tonenote.chendahuang.com/packs/tone/DESIGN.md?cjk=1"),
      app.request("https://tonenote.chendahuang.com/packs/tone/shadcn-theme.css?cjk=1"),
    ]);
    expect(tokensCjkRes.status).toBe(200);
    expect(designCjkRes.status).toBe(200);
    expect(shadcnCjkRes.status).toBe(200);

    const tokensCjk = await tokensCjkRes.text();
    const designCjk = await designCjkRes.text();
    const shadcnCjk = await shadcnCjkRes.text();

    for (const text of [tokensCjk, designCjk, shadcnCjk]) {
      expect(text).not.toMatch(/Noto\s+Serif/i);
      expect(text).not.toContain("--tn-cjk-serif-fallback");
    }
    const cjkDesignSection = designCjk.slice(
      designCjk.indexOf("## CJK + Latin Mixed Typography Rules")
    );
    expect(cjkDesignSection).not.toMatch(/\bSongti\b/i);
    expect(tokensCjk).not.toMatch(/\bSongti\b/i);
    expect(shadcnCjk).not.toMatch(/\bSongti\b/i);
    expect(tokensCjk).toContain("--tn-cjk-sans-fallback");
    expect(tokensCjk).toContain("Noto Sans SC");

    const cjkRuleAudit = auditBrandComplianceRules({
      slug: "tone",
      css: `${tokensCjk}\n${shadcnCjk}`,
    });
    expect(cjkRuleAudit.violations.filter((v) => v.ruleId === "TONE-002")).toHaveLength(0);
    expect(cjkRuleAudit.mustCount).toBe(0);
  });

  it("handles RFC 9110 multi-value and weak If-None-Match headers and returns updated /api/systems pageUrl", async () => {
    const firstRes = await app.request("https://tonenote.chendahuang.com/packs/tone/SKILL.md");
    expect(firstRes.status).toBe(200);
    const etag = firstRes.headers.get("etag")!;

    const weakListRes = await app.request("https://tonenote.chendahuang.com/packs/tone/SKILL.md", {
      headers: { "If-None-Match": `"stale-etag", W/${etag}` },
    });
    expect(weakListRes.status).toBe(304);

    const multiListRes = await app.request("https://tonenote.chendahuang.com/packs/tone/SKILL.md", {
      headers: { "If-None-Match": `"other-1", ${etag}, "other-2"` },
    });
    expect(multiListRes.status).toBe(304);

    const wildcardRes = await app.request("https://tonenote.chendahuang.com/packs/tone/SKILL.md", {
      headers: { "If-None-Match": "*" },
    });
    expect(wildcardRes.status).toBe(304);

    const missListRes = await app.request("https://tonenote.chendahuang.com/packs/tone/SKILL.md", {
      headers: { "If-None-Match": `"other-1", "other-2"` },
    });
    expect(missListRes.status).toBe(200);

    const systemsRes = await app.request("https://tonenote.chendahuang.com/api/systems.json");
    expect(systemsRes.status).toBe(200);
    const systemsJson = (await systemsRes.json()) as {
      systems: Array<{ slug: string; pageUrl: string; enPageUrl?: string; zhPageUrl?: string }>;
    };
    expect(systemsJson.systems[0].pageUrl).toBe("https://tonenote.chendahuang.com/en/system");
    expect(systemsJson.systems[0].enPageUrl).toBe("https://tonenote.chendahuang.com/en/system");
    expect(systemsJson.systems[0].zhPageUrl).toBe("https://tonenote.chendahuang.com/zh/system");
    expect(systemsJson.systems[0].pageUrl).not.toContain("/brands/tone");
  });

  it("enforces MCP search pagination, exposes docUrl/githubUrl, serves docs resources, cleans prompts, and enforces 256KB body cap + no-store", async () => {
    const postMcp = (body: unknown) =>
      app.request("https://tonenote.chendahuang.com/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

    // Default pagination (limit=25, offset=0, hasMore=true) + Cache-Control: no-store
    const page1Res = await postMcp({
      jsonrpc: "2.0",
      id: 10,
      method: "tools/call",
      params: { name: "search_components", arguments: { slug: "tone" } },
    });
    expect(page1Res.status).toBe(200);
    expect(page1Res.headers.get("cache-control")).toBe("no-store");
    const page1Outer = (await page1Res.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const page1Text = page1Outer.result.content[0].text;
    expect(page1Text.length).toBeLessThan(32_000);
    const page1 = JSON.parse(page1Text) as {
      total: number;
      limit: number;
      offset: number;
      returned: number;
      hasMore: boolean;
      docsBaseUrl: string;
      components: Array<{ name: string; layer?: string; docUrl?: string }>;
    };
    expect(page1.limit).toBe(25);
    expect(page1.offset).toBe(0);
    expect(page1.returned).toBe(25);
    expect(page1.total).toBeGreaterThan(25);
    expect(page1.hasMore).toBe(true);
    expect(page1.docsBaseUrl).toBe("https://tonenote.chendahuang.com/r/tone/docs");

    // Second page offset + limit clamp at 100
    const page2Res = await postMcp({
      jsonrpc: "2.0",
      id: 11,
      method: "tools/call",
      params: { name: "search_components", arguments: { slug: "tone", offset: 25, limit: 10 } },
    });
    const page2Outer = (await page2Res.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const page2 = JSON.parse(page2Outer.result.content[0].text) as {
      limit: number;
      offset: number;
      returned: number;
      components: Array<{ name: string }>;
    };
    expect(page2.limit).toBe(10);
    expect(page2.offset).toBe(25);
    expect(page2.returned).toBe(10);
    expect(page2.components[0]?.name).not.toBe(page1.components[0]?.name);

    const clampedRes = await postMcp({
      jsonrpc: "2.0",
      id: 12,
      method: "tools/call",
      params: { name: "search_components", arguments: { slug: "tone", limit: 999 } },
    });
    const clampedOuter = (await clampedRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const clamped = JSON.parse(clampedOuter.result.content[0].text) as {
      limit: number;
      returned: number;
    };
    expect(clamped.limit).toBe(100);
    expect(clamped.returned).toBeLessThanOrEqual(100);

    // get_component_spec exposes docUrl & githubUrl
    const specRes = await postMcp({
      jsonrpc: "2.0",
      id: 13,
      method: "tools/call",
      params: { name: "get_component_spec", arguments: { slug: "tone", name: "ToneButton" } },
    });
    expect(specRes.status).toBe(200);
    const specOuter = (await specRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const spec = JSON.parse(specOuter.result.content[0].text) as {
      name: string;
      docUrl: string;
      githubUrl: string;
      repoPath?: string;
    };
    expect(spec.name).toBe("ToneButton");
    expect(spec.docUrl).toBe("https://tonenote.chendahuang.com/r/tone/docs/button.md");
    expect(spec.githubUrl).toContain("registry/systems/brands/tone/modules/ui/button.tsx");
    expect(spec.repoPath).toBe("registry/systems/brands/tone/modules/ui/button.tsx");

    // Resource read for per-component docs
    const docResourceRes = await postMcp({
      jsonrpc: "2.0",
      id: 14,
      method: "resources/read",
      params: { uri: "tonenote://r/tone/docs/button.md" },
    });
    expect(docResourceRes.status).toBe(200);
    const docResourceJson = (await docResourceRes.json()) as {
      result: { contents: Array<{ mimeType: string; text: string }> };
    };
    expect(docResourceJson.result.contents[0]?.mimeType).toBe("text/markdown");
    expect(docResourceJson.result.contents[0]?.text).toContain("ToneButton");

    // apply-design-system prompt avoids 1.2MB primitives.tsx monolith guidance
    const promptRes = await postMcp({
      jsonrpc: "2.0",
      id: 15,
      method: "prompts/get",
      params: { name: "apply-design-system", arguments: { slug: "tone" } },
    });
    expect(promptRes.status).toBe(200);
    const promptJson = (await promptRes.json()) as {
      result: { messages: Array<{ content: { text: string } }> };
    };
    const promptText = promptJson.result.messages[0]?.content.text ?? "";
    expect(promptText).not.toContain("primitives.tsx");
    expect(promptText).not.toContain("all.json");
    expect(promptText).toContain("search_components");
    expect(promptText).toContain("/r/tone/docs/");

    // Oversized POST /mcp payload (>256 KB) rejected with HTTP 413 JSON-RPC error
    const oversizedBody = JSON.stringify({
      jsonrpc: "2.0",
      id: 16,
      method: "ping",
      params: { pad: "x".repeat(260 * 1024) },
    });
    const tooLargeHeaderRes = await app.request("https://tonenote.chendahuang.com/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": String(new TextEncoder().encode(oversizedBody).byteLength),
      },
      body: oversizedBody,
    });
    expect(tooLargeHeaderRes.status).toBe(413);
    expect(tooLargeHeaderRes.headers.get("cache-control")).toBe("no-store");
    const tooLargeHeaderJson = (await tooLargeHeaderRes.json()) as {
      error: { code: number; message: string };
    };
    expect(tooLargeHeaderJson.error.code).toBe(-32600);

    // Streamed oversized body without Content-Length header must also return 413
    const chunk = new TextEncoder().encode("a".repeat(64 * 1024));
    const streamBody = new ReadableStream<Uint8Array>({
      start(controller) {
        for (let i = 0; i < 5; i++) {
          controller.enqueue(chunk);
        }
        controller.close();
      },
    });
    const tooLargeStreamRes = await app.request("https://tonenote.chendahuang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: streamBody,
      // @ts-expect-error Node fetch duplex option for streaming request bodies
      duplex: "half",
    });
    expect(tooLargeStreamRes.status).toBe(413);
    expect(tooLargeStreamRes.headers.get("cache-control")).toBe("no-store");
  });

  it("rewrites /en/components/button HTML (EN title, JSON-LD description, hreflang), returns real 404s + noindex on unknown components, and 301-redirects legacy brand/theme routes", async () => {
    const indexHtml = readFileSync(resolve(process.cwd(), "apps/web/index.html"), "utf8");
    const mockAssetsEnv = {
      ASSETS: {
        fetch: async () =>
          new Response(indexHtml, {
            status: 200,
            headers: { "content-type": "text/html; charset=utf-8" },
          }),
      },
    };

    // 1. /en/components/button -> HTTP 200 + EN <title> + rewritten EN JSON-LD description + hreflang
    const enBtnRes = await app.request(
      "https://tonenote.chendahuang.com/en/components/button",
      undefined,
      mockAssetsEnv
    );
    expect(enBtnRes.status).toBe(200);
    const enBtnHtml = await enBtnRes.text();
    expect(enBtnHtml).toContain('<html lang="en">');
    const titleMatch = enBtnHtml.match(/<title>([\s\S]*?)<\/title>/i);
    expect(titleMatch?.[1]).toBe("Button — Components | Tone UI");
    expect(titleMatch?.[1]).not.toMatch(/[\u4e00-\u9fff]/);
    expect(enBtnHtml).toContain(
      '<link rel="canonical" href="https://tonenote.chendahuang.com/en/components/button" />'
    );
    expect(enBtnHtml).toContain(
      '<link rel="alternate" hreflang="zh-CN" href="https://tonenote.chendahuang.com/zh/components/button" />'
    );
    expect(enBtnHtml).toContain(
      '<link rel="alternate" hreflang="en" href="https://tonenote.chendahuang.com/en/components/button" />'
    );
    expect(enBtnHtml).toContain(
      '<link rel="alternate" hreflang="x-default" href="https://tonenote.chendahuang.com/en/components/button" />'
    );

    const jsonLdMatch = enBtnHtml.match(
      /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i
    );
    expect(jsonLdMatch?.[1]).toBeTruthy();
    const jsonLd = JSON.parse(jsonLdMatch![1]!) as {
      inLanguage: string;
      url: string;
      description: string;
    };
    expect(jsonLd.inLanguage).toBe("en");
    expect(jsonLd.url).toBe("https://tonenote.chendahuang.com/en/components/button");
    expect(jsonLd.description).toContain("Button");
    expect(jsonLd.description).toContain("ToneButton");
    expect(jsonLd.description).not.toMatch(/[\u4e00-\u9fff]/);

    // 2. Non-existent component routes return real HTTP 404 + noindex,nofollow (zero Soft 404)
    for (const missingPath of [
      "/en/components/does-not-exist-xyz",
      "/zh/components/does-not-exist-xyz",
    ]) {
      const missingRes = await app.request(
        `https://tonenote.chendahuang.com${missingPath}`,
        undefined,
        mockAssetsEnv
      );
      expect(missingRes.status, `expected 404 for ${missingPath}`).toBe(404);
      expect(missingRes.headers.get("cache-control")).toBe("no-store");
      const missingHtml = await missingRes.text();
      expect(missingHtml).toContain('<meta name="robots" content="noindex,nofollow" />');
      expect(missingHtml).not.toContain('rel="alternate" hreflang=');
    }

    // 3. Legacy /zh/brands/tone & /en/themes/tone return HTTP 301 -> /zh/system & /en/system
    const zhBrandRedirect = await app.request("https://tonenote.chendahuang.com/zh/brands/tone");
    expect(zhBrandRedirect.status).toBe(301);
    expect(zhBrandRedirect.headers.get("location")).toBe("/zh/system");

    const enThemeRedirect = await app.request("https://tonenote.chendahuang.com/en/themes/tone");
    expect(enThemeRedirect.status).toBe(301);
    expect(enThemeRedirect.headers.get("location")).toBe("/en/system");
  });

  it("publishes 189 /zh/components/ and 189 /en/components/ URLs in /sitemap.xml and serves all atomic component docs without WebGL2", async () => {
    const sitemapRes = await app.request("https://tonenote.chendahuang.com/sitemap.xml");
    expect(sitemapRes.status).toBe(200);
    const sitemapXml = await sitemapRes.text();

    const zhComponentLocs = [
      ...sitemapXml.matchAll(
        /<loc>https:\/\/tonenote\.chendahuang\.com\/zh\/components\/([^<]+)<\/loc>/g
      ),
    ].map((m) => m[1]);
    const enComponentLocs = [
      ...sitemapXml.matchAll(
        /<loc>https:\/\/tonenote\.chendahuang\.com\/en\/components\/([^<]+)<\/loc>/g
      ),
    ].map((m) => m[1]);

    expect(zhComponentLocs).toHaveLength(189);
    expect(enComponentLocs).toHaveLength(189);
    expect(new Set(zhComponentLocs).size).toBe(189);
    expect(new Set(enComponentLocs).size).toBe(189);
    expect(enComponentLocs).toContain("rich-text-editor");
    expect(enComponentLocs).toContain("wheel-picker");
    expect(enComponentLocs).toContain("mobile-nav-stack");
    expect(enComponentLocs).toContain("sticky-action-bar");

    const previously404Docs = [
      "prompt-composer.md",
      "chat-message.md",
      "tool-trace.md",
      "approval-card.md",
      "model-switcher.md",
      "stateful-button.md",
      "data-table.md",
      "prose.md",
      "sidebar-nav.md",
      "wheel-picker.md",
      "mobile-nav-stack.md",
      "mobile-search-bar.md",
      "index-bar.md",
      "infinite-scroll.md",
      "number-keyboard.md",
      "list-cell.md",
      "sticky-action-bar.md",
    ] as const;

    for (const file of previously404Docs) {
      const docRes = await app.request(`https://tonenote.chendahuang.com/r/tone/docs/${file}`);
      expect(docRes.status, `expected 200 for /r/tone/docs/${file}`).toBe(200);
      expect(docRes.headers.get("content-type")).toContain("text/markdown");
      const docText = await docRes.text();
      expect(docText.length).toBeGreaterThan(80);
      expect(docText).toContain("# ");
      expect(docText, `/r/tone/docs/${file} must not reference WebGL2`).not.toMatch(/WebGL2/i);
    }
  });

  it("serves /.well-known/skills/*, /skill/install.sh, and scripts/tone.mjs with valid syntax, YAML frontmatter, and ETag 304", async () => {
    const indexRes = await app.request(
      "https://tonenote.chendahuang.com/.well-known/skills/index.json"
    );
    expect(indexRes.status).toBe(200);
    expect(indexRes.headers.get("access-control-allow-origin")).toBe("*");
    const indexEtag = indexRes.headers.get("etag");
    expect(indexEtag).toMatch(/^"tn-/);
    const indexJson = (await indexRes.json()) as {
      contentHash: string;
      installUrl: string;
      skills: Array<{ name: string; description: string; files: string[] }>;
    };
    expect(indexJson.installUrl).toBe("https://tonenote.chendahuang.com/skill/install.sh");
    expect(indexJson.skills).toHaveLength(1);
    expect(indexJson.skills[0]?.name).toBe("tone-ui");
    expect(indexJson.skills[0]?.files).toEqual(["SKILL.md", "scripts/tone.mjs"]);

    // 304 Not Modified on matching ETag
    const index304 = await app.request(
      "https://tonenote.chendahuang.com/.well-known/skills/index.json",
      { headers: { "If-None-Match": indexEtag ?? "" } }
    );
    expect(index304.status).toBe(304);

    // Bootstrap SKILL.md has valid Agent Skills YAML frontmatter & SSOT instructions
    const skillRes = await app.request(
      "https://tonenote.chendahuang.com/.well-known/skills/tone-ui/SKILL.md"
    );
    expect(skillRes.status).toBe(200);
    expect(skillRes.headers.get("content-type")).toContain("text/markdown");
    const skillMd = await skillRes.text();
    expect(skillMd).toMatch(/^---\nname: tone-ui\n/);
    expect(skillMd).toContain("description:");
    expect(skillMd).toContain('ssot: "https://tonenote.chendahuang.com"');
    expect(skillMd).toContain("scripts/tone.mjs sync");
    expect(skillMd).toContain("scripts/tone.mjs audit");
    expect(skillMd).toContain("TONE-009");

    // scripts/tone.mjs & /skill/install.sh pass strict runtime syntax checks
    const scriptRes = await app.request(
      "https://tonenote.chendahuang.com/.well-known/skills/tone-ui/scripts/tone.mjs"
    );
    expect(scriptRes.status).toBe(200);
    expect(scriptRes.headers.get("content-type")).toContain("text/javascript");
    const scriptBody = await scriptRes.text();
    expect(scriptBody).toContain("#!/usr/bin/env node");
    expect(scriptBody).toContain("If-None-Match");
    expect(scriptBody).toContain("TONE-009");

    const installRes = await app.request("https://tonenote.chendahuang.com/skill/install.sh");
    expect(installRes.status).toBe(200);
    expect(installRes.headers.get("content-type")).toContain("text/x-shellscript");
    const installBody = await installRes.text();
    expect(installBody).toContain("#!/usr/bin/env sh");
    expect(installBody).toContain(".well-known/skills/");

    const scratch = mkdtempSync(join(tmpdir(), "tone-skill-syntax-"));
    try {
      const mjsPath = join(scratch, "tone.mjs");
      const shPath = join(scratch, "install.sh");
      writeFileSync(mjsPath, scriptBody, "utf8");
      writeFileSync(shPath, installBody, "utf8");
      execFileSync(process.execPath, ["--check", mjsPath], { stdio: "pipe" });
      execFileSync("sh", ["-n", shPath], { stdio: "pipe" });
    } finally {
      rmSync(scratch, { recursive: true, force: true });
    }

    // Unknown skill artifact returns 404
    const missingSkill = await app.request(
      "https://tonenote.chendahuang.com/.well-known/skills/unknown/SKILL.md"
    );
    expect(missingSkill.status).toBe(404);
  });

  it("exposes POST /api/audit & GET /api/audit/rules enforcing RFC 2119 rules (including TONE-008 & TONE-009) with 256KB body limit", async () => {
    const rulesRes = await app.request("https://tonenote.chendahuang.com/api/audit/rules");
    expect(rulesRes.status).toBe(200);
    const rulesJson = (await rulesRes.json()) as {
      rules: Array<{ id: string; level: string }>;
    };
    expect(rulesJson.rules.map((r) => r.id)).toEqual(
      expect.arrayContaining(["TONE-008", "TONE-009"])
    );

    // Single snippet failing TONE-001, TONE-008 (deprecated WebGL2), and TONE-009 (micro typography / AI eyebrow)
    const badRes = await app.request("https://tonenote.chendahuang.com/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: "tone",
        code: `<ToneLiquidLayer data-tone-glass-skip="" className="transition-all text-[10.5px]" />`,
      }),
    });
    expect(badRes.status).toBe(200);
    expect(badRes.headers.get("cache-control")).toBe("no-store");
    const badJson = (await badRes.json()) as {
      passed: boolean;
      mustCount: number;
      violations: Array<{ ruleId: string }>;
    };
    expect(badJson.passed).toBe(false);
    expect(badJson.violations.map((v) => v.ruleId)).toEqual(
      expect.arrayContaining(["TONE-001", "TONE-008", "TONE-009"])
    );

    // Single snippet failing TONE-009 on micro uppercase tracked eyebrow
    const eyebrowRes = await app.request("https://tonenote.chendahuang.com/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: "tone",
        code: `<span className="text-xs uppercase tracking-wider">01 · OVERVIEW</span>`,
      }),
    });
    expect(eyebrowRes.status).toBe(200);
    const eyebrowJson = (await eyebrowRes.json()) as {
      passed: boolean;
      violations: Array<{ ruleId: string }>;
    };
    expect(eyebrowJson.passed).toBe(false);
    expect(eyebrowJson.violations.map((v) => v.ruleId)).toContain("TONE-009");

    // Batch audit across clean + dirty files
    const batchRes = await app.request("https://tonenote.chendahuang.com/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: "tone",
        files: [
          { path: "src/Clean.tsx", code: `<ToneButton variant="primary">Save</ToneButton>` },
          { path: "src/Dirty.tsx", code: `<div className="z-[9999] font-serif">Bad</div>` },
        ],
      }),
    });
    expect(batchRes.status).toBe(200);
    const batchJson = (await batchRes.json()) as {
      passed: boolean;
      filesChecked: number;
      mustCount: number;
      files: Array<{ path: string; passed: boolean; violations: Array<{ ruleId: string }> }>;
    };
    expect(batchJson.passed).toBe(false);
    expect(batchJson.filesChecked).toBe(2);
    expect(batchJson.files[0]?.passed).toBe(true);
    expect(batchJson.files[1]?.passed).toBe(false);
    expect(batchJson.files[1]?.violations.map((v) => v.ruleId)).toEqual(
      expect.arrayContaining(["TONE-002", "TONE-005"])
    );

    // Oversized payload rejected with 413
    const hugeRes = await app.request("https://tonenote.chendahuang.com/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: "tone", code: "x".repeat(260 * 1024) }),
    });
    expect(hugeRes.status).toBe(413);
    expect(hugeRes.headers.get("cache-control")).toBe("no-store");

    // Invalid payload types rejected with 400 (strict Zod validation)
    const badTypeRes = await app.request("https://tonenote.chendahuang.com/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: "tone", code: 12345 }),
    });
    expect(badTypeRes.status).toBe(400);

    // Direct access to internal static backing folders redirects to canonical Worker routes
    const internalR = await app.request(
      "https://tonenote.chendahuang.com/_r/tone/manifest.json?v=1"
    );
    expect(internalR.status).toBe(301);
    expect(internalR.headers.get("location")).toBe("/r/tone/manifest.json?v=1");

    const internalPacks = await app.request(
      "https://tonenote.chendahuang.com/_packs/tone/SKILL.md"
    );
    expect(internalPacks.status).toBe(301);
    expect(internalPacks.headers.get("location")).toBe("/packs/tone/SKILL.md");
  });

  it("serves framework-agnostic tone.css, tone-vanilla.js, contracts.json, tone-vue registry, and framework-aware MCP", async () => {
    const [toneCssRes, vanillaJsRes, contractsRes, vueRegRes, vueBtnRes] = await Promise.all([
      app.request("https://tonenote.chendahuang.com/packs/tone/tone.css"),
      app.request("https://tonenote.chendahuang.com/packs/tone/tone-vanilla.js"),
      app.request("https://tonenote.chendahuang.com/r/tone/contracts.json"),
      app.request("https://tonenote.chendahuang.com/r/tone-vue/registry.json"),
      app.request("https://tonenote.chendahuang.com/r/tone-vue/button.json"),
    ]);

    expect(toneCssRes.status).toBe(200);
    expect(toneCssRes.headers.get("content-type")).toContain("text/css");
    const toneCss = await toneCssRes.text();
    expect(toneCss).toContain("@layer tone.tokens, tone.base, tone.components, tone.utilities;");
    expect(toneCss).toContain(".tone-btn");

    expect(vanillaJsRes.status).toBe(200);
    expect(vanillaJsRes.headers.get("content-type")).toContain("text/javascript");
    const vanillaJs = await vanillaJsRes.text();
    expect(vanillaJs).toContain("ToneUI");

    expect(contractsRes.status).toBe(200);
    const contracts = (await contractsRes.json()) as {
      contractSpec: string;
      count: number;
      components: Record<string, { rootClass: string }>;
    };
    expect(contracts.contractSpec).toBe("tone-dom-contract/v1");
    expect(contracts.count).toBeGreaterThanOrEqual(30);
    expect(contracts.components.button?.rootClass).toBe(".tone-btn");

    expect(vueRegRes.status).toBe(200);
    const vueReg = (await vueRegRes.json()) as {
      name: string;
      framework: string;
      items: Array<{ name: string }>;
    };
    expect(vueReg.name).toBe("tone-vue");
    expect(vueReg.framework).toBe("vue");
    expect(vueReg.items.length).toBeGreaterThanOrEqual(25);

    expect(vueBtnRes.status).toBe(200);
    const vueBtn = (await vueBtnRes.json()) as {
      name: string;
      files: Array<{ content: string }>;
    };
    expect(vueBtn.name).toBe("button");
    expect(vueBtn.files[0]?.content).toContain('class="tone-btn tone-pressable"');
    expect(vueBtn.files[0]?.content).not.toContain("@tonenote/core");

    const postMcp = (body: unknown) =>
      app.request("https://tonenote.chendahuang.com/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

    const vuePromptRes = await postMcp({
      jsonrpc: "2.0",
      id: 90,
      method: "prompts/get",
      params: {
        name: "apply-design-system",
        arguments: { slug: "tone", target: "Settings page", platform: "web", framework: "vue" },
      },
    });
    expect(vuePromptRes.status).toBe(200);
    const vuePromptJson = (await vuePromptRes.json()) as {
      result: { messages: Array<{ content: { text: string } }> };
    };
    const promptText = vuePromptJson.result.messages[0]!.content.text;
    expect(promptText).toContain("/packs/tone/tone.css");
    expect(promptText).toContain("/r/tone-vue/");
    expect(promptText).toContain("reka-ui");

    const vueSpecRes = await postMcp({
      jsonrpc: "2.0",
      id: 91,
      method: "tools/call",
      params: {
        name: "get_component_spec",
        arguments: { slug: "tone", name: "ToneButton", framework: "vue" },
      },
    });
    expect(vueSpecRes.status).toBe(200);
    const vueSpecJson = (await vueSpecRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const specPayload = JSON.parse(vueSpecJson.result.content[0]!.text) as {
      frameworkAdapter: { framework: string; vueItemUrl: string };
      domContract: { rootClass: string };
    };
    expect(specPayload.frameworkAdapter.framework).toBe("vue");
    expect(specPayload.frameworkAdapter.vueItemUrl).toContain("/r/tone-vue/button.json");
    expect(specPayload.domContract.rootClass).toBe(".tone-btn");
  });

  it("serves @tone-ui/sdk ESM bundle, shadcn SDK & json-render items, dual Generative UI catalogs, and MCP catalog tools", async () => {
    const [sdkJsRes, sdkRegRes, jsonRenderRegRes, catalogRes, a2uiCatalogRes] = await Promise.all([
      app.request("https://tonenote.chendahuang.com/packs/tone/tone-sdk.js"),
      app.request("https://tonenote.chendahuang.com/r/tone/sdk.json"),
      app.request("https://tonenote.chendahuang.com/r/tone/json-render.json"),
      app.request("https://tonenote.chendahuang.com/r/tone/catalog.json"),
      app.request("https://tonenote.chendahuang.com/r/tone/a2ui-catalog.json"),
    ]);

    expect(sdkJsRes.status).toBe(200);
    expect(sdkJsRes.headers.get("content-type")).toContain("text/javascript");
    expect(sdkJsRes.headers.get("access-control-allow-origin")).toBe("*");
    const sdkJsEtag = sdkJsRes.headers.get("etag");
    expect(sdkJsEtag).toMatch(/^"tn-/);
    const sdkJs = await sdkJsRes.text();
    expect(sdkJs.length).toBeGreaterThan(5_000);
    expect(sdkJs).toContain("TonePickerPrimitive");
    expect(sdkJs).toContain("createToneAgent");

    const sdkJs304 = await app.request("https://tonenote.chendahuang.com/packs/tone/tone-sdk.js", {
      headers: { "If-None-Match": sdkJsEtag ?? "" },
    });
    expect(sdkJs304.status).toBe(304);

    expect(sdkRegRes.status).toBe(200);
    expect(sdkRegRes.headers.get("content-type")).toContain("application/json");
    expect(sdkRegRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(sdkRegRes.headers.get("etag")).toMatch(/^"tn-/);
    const sdkReg = (await sdkRegRes.json()) as {
      name: string;
      type: string;
      files: Array<{ path: string; content: string }>;
    };
    expect(sdkReg.name).toBe("sdk");
    expect(sdkReg.type).toBe("registry:lib");
    expect(sdkReg.files.length).toBeGreaterThanOrEqual(15);

    expect(jsonRenderRegRes.status).toBe(200);
    expect(jsonRenderRegRes.headers.get("content-type")).toContain("application/json");
    expect(jsonRenderRegRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(jsonRenderRegRes.headers.get("etag")).toMatch(/^"tn-/);
    const jsonRenderReg = (await jsonRenderRegRes.json()) as {
      name: string;
      type: string;
      dependencies: string[];
      registryDependencies: string[];
      files: Array<{ path: string; content: string }>;
    };
    expect(jsonRenderReg.name).toBe("json-render");
    expect(jsonRenderReg.type).toBe("registry:lib");
    expect(jsonRenderReg.dependencies).toContain("zod");
    expect(jsonRenderReg.registryDependencies).toContain(
      "https://tonenote.chendahuang.com/r/tone/button.json"
    );
    expect(jsonRenderReg.files.length).toBeGreaterThanOrEqual(5);

    expect(catalogRes.status).toBe(200);
    expect(catalogRes.headers.get("content-type")).toContain("application/json");
    expect(catalogRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(catalogRes.headers.get("etag")).toMatch(/^"tn-/);
    const catalogDoc = (await catalogRes.json()) as {
      version: string;
      format: string;
      componentCount: number;
      schema: { components: Record<string, unknown> };
      prompt: string;
    };
    expect(catalogDoc.format).toBe("tone-json-render-catalog/v1");
    expect(catalogDoc.componentCount).toBeGreaterThanOrEqual(26);
    expect(Object.keys(catalogDoc.schema.components)).toHaveLength(catalogDoc.componentCount);
    expect(catalogDoc.prompt).toContain("Constrained Generative UI Prompt");

    expect(a2uiCatalogRes.status).toBe(200);
    expect(a2uiCatalogRes.headers.get("content-type")).toContain("application/json");
    expect(a2uiCatalogRes.headers.get("access-control-allow-origin")).toBe("*");
    expect(a2uiCatalogRes.headers.get("etag")).toMatch(/^"tn-/);
    const a2uiDoc = (await a2uiCatalogRes.json()) as {
      catalogId: string;
      components: Record<string, unknown>;
    };
    expect(a2uiDoc.catalogId).toBeTruthy();
    expect(Object.keys(a2uiDoc.components).length).toBeGreaterThanOrEqual(26);

    const postMcp = (body: unknown) =>
      app.request("https://tonenote.chendahuang.com/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

    const [mcpCatalogRes, mcpA2uiRes, mcpSdkFileRes, mcpCatalogFileRes] = await Promise.all([
      postMcp({
        jsonrpc: "2.0",
        id: 101,
        method: "tools/call",
        params: { name: "get_tone_catalog", arguments: { format: "json-render" } },
      }),
      postMcp({
        jsonrpc: "2.0",
        id: 102,
        method: "tools/call",
        params: { name: "get_tone_catalog", arguments: { format: "a2ui" } },
      }),
      postMcp({
        jsonrpc: "2.0",
        id: 103,
        method: "tools/call",
        params: { name: "get_system_file", arguments: { slug: "tone", file: "tone-sdk.js" } },
      }),
      postMcp({
        jsonrpc: "2.0",
        id: 104,
        method: "tools/call",
        params: { name: "get_system_file", arguments: { slug: "tone", file: "a2ui-catalog.json" } },
      }),
    ]);

    expect(mcpCatalogRes.status).toBe(200);
    const mcpCatalogOuter = (await mcpCatalogRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const mcpCatalogParsed = JSON.parse(mcpCatalogOuter.result.content[0]!.text) as {
      format: string;
      componentCount: number;
    };
    expect(mcpCatalogParsed.format).toBe("tone-json-render-catalog/v1");
    expect(mcpCatalogParsed.componentCount).toBeGreaterThanOrEqual(26);

    expect(mcpA2uiRes.status).toBe(200);
    const mcpA2uiOuter = (await mcpA2uiRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const mcpA2uiParsed = JSON.parse(mcpA2uiOuter.result.content[0]!.text) as {
      catalogId: string;
      components: Record<string, unknown>;
    };
    expect(mcpA2uiParsed.catalogId).toBeTruthy();
    expect(Object.keys(mcpA2uiParsed.components).length).toBeGreaterThanOrEqual(26);

    expect(mcpSdkFileRes.status).toBe(200);
    const mcpSdkFileOuter = (await mcpSdkFileRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    expect(mcpSdkFileOuter.result.content[0]!.text).toContain("createToneAgent");

    expect(mcpCatalogFileRes.status).toBe(200);
    const mcpCatalogFileOuter = (await mcpCatalogFileRes.json()) as {
      result: { content: Array<{ text: string }> };
    };
    const mcpCatalogFileParsed = JSON.parse(mcpCatalogFileOuter.result.content[0]!.text) as {
      catalogId: string;
    };
    expect(mcpCatalogFileParsed.catalogId).toBeTruthy();
  });

  it("supports AI Markdown content negotiation, SSR-lite semantic HTML injection, TONE-011..017 audit rules, and tone.mjs init", async () => {
    const indexHtml = readFileSync(resolve(process.cwd(), "apps/web/index.html"), "utf-8");
    const mockAssetsEnv = {
      ASSETS: {
        fetch: async () =>
          new Response(indexHtml, {
            status: 200,
            headers: { "content-type": "text/html; charset=utf-8" },
          }),
      },
    };

    // 1. Direct homepage fetch by AI fetcher UA -> serves live Markdown SKILL.md directly
    const aiHomeRes = await app.request("https://tonenote.chendahuang.com/zh", {
      headers: { "User-Agent": "Claude-User/1.0" },
    });
    expect(aiHomeRes.status).toBe(200);
    expect(aiHomeRes.headers.get("content-type")).toContain("text/markdown");
    expect(aiHomeRes.headers.get("vary")).toContain("Accept");
    const aiHomeMd = await aiHomeRes.text();
    expect(aiHomeMd).toContain("Mandatory 4-Step Execution Protocol");
    expect(aiHomeMd).toContain("TONE-001");
    expect(aiHomeMd).toContain("Copy Diet");

    // 2. Component URL with Accept: text/markdown -> serves exact AST-verified component doc
    const mdCompRes = await app.request("https://tonenote.chendahuang.com/en/components/button", {
      headers: { Accept: "text/markdown" },
    });
    expect(mdCompRes.status).toBe(200);
    expect(mdCompRes.headers.get("content-type")).toContain("text/markdown");
    const mdCompText = await mdCompRes.text();
    expect(mdCompText).toContain("ToneButton");
    expect(mdCompText).toContain("TONE-001");

    // 3. System topic URL with ?format=md -> serves topic summary + DESIGN.md
    const mdSystemRes = await app.request(
      "https://tonenote.chendahuang.com/zh/system/color?format=md"
    );
    expect(mdSystemRes.status).toBe(200);
    const mdSystemText = await mdSystemRes.text();
    expect(mdSystemText).toContain("色彩");
    expect(mdSystemText).toContain("DESIGN.md");

    // 4. Missing URL in Markdown mode still returns real HTTP 404
    const mdMissingRes = await app.request(
      "https://tonenote.chendahuang.com/en/components/not-a-real-comp",
      { headers: { Accept: "text/markdown" } }
    );
    expect(mdMissingRes.status).toBe(404);

    // 5. Search crawler (Googlebot) gets HTML with SSR-lite semantic <main> + Markdown discovery <link>
    const botHtmlRes = await app.request(
      "https://tonenote.chendahuang.com/en/components/button",
      { headers: { "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" } },
      mockAssetsEnv
    );
    expect(botHtmlRes.status).toBe(200);
    expect(botHtmlRes.headers.get("content-type")).toContain("text/html");
    expect(botHtmlRes.headers.get("link")).toContain("/r/tone/docs/button.md");
    const botHtml = await botHtmlRes.text();
    expect(botHtml).toContain('data-tone-ssr-fallback="1"');
    expect(botHtml).toContain("ToneButton");
    expect(botHtml).toContain("npx shadcn@latest add");
    expect(botHtml).toContain(
      'type="text/markdown" href="https://tonenote.chendahuang.com/r/tone/docs/button.md"'
    );

    // 6. /api/audit enforces TONE-011..017 with line numbers, matches, and cleanFiles/dirtyFiles counts
    const rulesRes = await app.request("https://tonenote.chendahuang.com/api/audit/rules");
    const rulesJson = (await rulesRes.json()) as { rules: Array<{ id: string }> };
    expect(rulesJson.rules.map((r) => r.id)).toEqual(
      expect.arrayContaining([
        "TONE-011",
        "TONE-012",
        "TONE-013",
        "TONE-014",
        "TONE-015",
        "TONE-016",
        "TONE-017",
      ])
    );

    const strictAuditRes = await app.request("https://tonenote.chendahuang.com/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: "tone",
        files: [
          {
            path: "src/Clean.tsx",
            code: `<section className="bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]"><h2>Settings</h2></section>`,
          },
          {
            path: "src/HalfMigrated.tsx",
            code: [
              `import * as Dialog from "@radix-ui/react-dialog";`,
              `<div className="bg-white text-[var(--tone-text-primary)]">`,
              `  <p className="text-xs text-[var(--tone-ink-muted)] opacity-70">在这里管理您的偏好设置</p>`,
              `  <Dialog.Trigger asChild><button className="bg-[#111111]">Go</button></Dialog.Trigger>`,
              `</div>`,
            ].join("\n"),
          },
        ],
      }),
    });
    expect(strictAuditRes.status).toBe(200);
    const strictAudit = (await strictAuditRes.json()) as {
      passed: boolean;
      cleanFiles: number;
      dirtyFiles: number;
      files: Array<{
        path: string;
        passed: boolean;
        violations: Array<{ ruleId: string; line?: number }>;
      }>;
    };
    expect(strictAudit.passed).toBe(false);
    expect(strictAudit.cleanFiles).toBe(1);
    expect(strictAudit.dirtyFiles).toBe(1);
    const dirtyRules = strictAudit.files[1]!.violations.map((v) => v.ruleId);
    expect(dirtyRules).toEqual(
      expect.arrayContaining([
        "TONE-011",
        "TONE-012",
        "TONE-013",
        "TONE-014",
        "TONE-015",
        "TONE-017",
      ])
    );
    expect(strictAudit.files[1]!.violations.every((v) => typeof v.line === "number")).toBe(true);

    // 7. Execute generated tone.mjs `init --target all --script` and `audit --offline` in scratch dir
    const scriptRes = await app.request(
      "https://tonenote.chendahuang.com/.well-known/skills/tone-ui/scripts/tone.mjs"
    );
    const scriptBody = await scriptRes.text();
    const scratch = mkdtempSync(join(tmpdir(), "tone-init-e2e-"));
    try {
      const mjsPath = join(scratch, "tone.mjs");
      writeFileSync(mjsPath, scriptBody, "utf8");
      writeFileSync(
        join(scratch, "package.json"),
        JSON.stringify({ name: "demo", scripts: {} }),
        "utf8"
      );
      writeFileSync(
        join(scratch, "BadView.tsx"),
        `<div className="bg-white border-gray-200"><p className="text-xs">Manage your settings here</p></div>\n`,
        "utf8"
      );

      execFileSync(process.execPath, [mjsPath, "init", "--target", "all", "--script"], {
        cwd: scratch,
        stdio: "pipe",
      });
      const agentsMd = readFileSync(join(scratch, "AGENTS.md"), "utf8");
      expect(agentsMd).toContain("<!-- tone-ui:start -->");
      expect(agentsMd).toContain("TONE-001");
      expect(readFileSync(join(scratch, ".cursor/rules/tone-ui.mdc"), "utf8")).toContain(
        "alwaysApply: true"
      );
      expect(readFileSync(join(scratch, ".claude/rules/tone-ui.md"), "utf8")).toContain(
        "Copy Diet Pass"
      );
      const pkg = JSON.parse(readFileSync(join(scratch, "package.json"), "utf8")) as {
        scripts: Record<string, string>;
      };
      expect(pkg.scripts["lint:tone"]).toContain("tone.mjs audit");

      // Idempotent second run should not duplicate block
      execFileSync(process.execPath, [mjsPath, "init", "--target", "agents"], {
        cwd: scratch,
        stdio: "pipe",
      });
      const agentsAfter = readFileSync(join(scratch, "AGENTS.md"), "utf8");
      expect(agentsAfter.match(/<!-- tone-ui:start -->/g)).toHaveLength(1);

      // Offline audit catches half-migrated palette & AI-slop copy and exits non-zero
      let exitCode = 0;
      let stdout = "";
      try {
        execFileSync(process.execPath, [mjsPath, "audit", "BadView.tsx", "--offline"], {
          cwd: scratch,
          encoding: "utf8",
          stdio: "pipe",
        });
      } catch (err) {
        const e = err as { status?: number; stdout?: string };
        exitCode = e.status ?? 1;
        stdout = e.stdout ?? "";
      }
      expect(exitCode).toBe(1);
      expect(stdout).toContain("TONE-011");
      expect(stdout).toContain("TONE-013");
      expect(stdout).toContain("Remaining: 1");
    } finally {
      rmSync(scratch, { recursive: true, force: true });
    }
  });
});
