import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { inflateRawSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import {
  COMPONENT_CATALOG_INDEX,
  COMPONENT_ONLY_INDEX,
  PATTERN_CATALOG_INDEX,
} from "../../apps/web/src/components/docs/catalog-index.ts";
import { SYSTEM_TOPICS } from "../../apps/web/src/components/system/system-topics.ts";
import { TONE_AUDIT_RULES_CATALOG } from "../../packages/core/src/audit.ts";
import { ACTIVE_SITE_LOCALES } from "../../packages/core/src/locales.ts";
import { PROGRESSIVE_DOC_BUDGETS } from "../build-progressive-docs.ts";
import {
  encodeDeflateB64Payload,
  renderBareGuidelinesTopicRedirects,
  renderFullStaticRedirects,
  renderReviewSkillMd,
} from "../build-static-site-assets.ts";
import { FORBIDDEN_SKELETON_MARKERS, injectPageMetaAndHtml } from "../prerender-static.ts";
import { SYSTEM_TOPIC_SEO_I18N } from "../site-meta-i18n.ts";
import {
  buildPageJsonLd,
  hasIndexablePageLocalization,
  listAllStaticRoutes,
  listSitemapShardRelPaths,
  renderLlmsFullTxt,
  renderLlmsTxt,
  renderRobotsTxt,
  renderSitemapBundle,
  renderSitemapXml,
  renderStaticRedirects,
  resolvePageMeta,
  SYSTEM_TOPIC_SEO,
} from "../site-meta.ts";

const ROOT = resolve(import.meta.dirname, "../..");
const PUBLIC_DIR = join(ROOT, "apps/web/public");
const CLIENT_DIST = join(ROOT, "apps/web/dist/client");
const TONE_CLI_PATH = join(PUBLIC_DIR, ".well-known/skills/tone-ui/scripts/tone.mjs");
const INSTALL_SH_PATH = join(PUBLIC_DIR, "skill/install.sh");

describe("Tone UI Pure-Static Architecture (Zero-Worker, Zero-SSR)", () => {
  it("enforces pure-static Asset-Only wrangler config with zero Worker source directory", () => {
    expect(existsSync(join(ROOT, "apps/web/worker"))).toBe(false);

    const wranglerRaw = readFileSync(join(ROOT, "apps/web/wrangler.jsonc"), "utf-8");
    expect(wranglerRaw).not.toContain('"main"');
    expect(wranglerRaw).not.toContain('"binding"');
    expect(wranglerRaw).not.toContain('"run_worker_first"');
    expect(wranglerRaw).toContain('"directory": "./dist/client"');
    expect(wranglerRaw).toContain('"html_handling": "drop-trailing-slash"');
    expect(wranglerRaw).toContain('"not_found_handling": "404-page"');
  });

  it("emits complete static registry, packs, SDK/Generative UI, themes, fonts, and SEO files", () => {
    const requiredFiles = [
      "packs/tone/SKILL.md",
      "packs/tone/DESIGN.md",
      "packs/tone/tokens.css",
      "packs/tone/tone.css",
      "packs/tone/tone.min.css",
      "packs/tone/bridges/vitepress.css",
      "packs/tone/bridges/starlight.css",
      "packs/tone/bridges/fumadocs.css",
      "packs/tone/tone-vanilla.js",
      "packs/tone/tone-inspector.js",
      "packs/tone/tone-sdk.js",
      "packs/tone/tailwind-v4.css",
      "packs/tone/shadcn-theme.css",
      "packs/tone/tokens.json",
      "packs/tone/figma-variables.json",
      "packs/tone/bundle.zip",
      "r/tone/registry.json",
      "r/tone/manifest.json",
      "r/tone/slug-index.json",
      "r/tone/native/ToneTokens.swift",
      "r/tone/native/ToneTheme.kt",
      "r/tone/native/ToneTokens.dart",
      "r/tone/native/ToneTokens.rn.ts",
      "r/tone/native/ToneTokens.ets",
      "r/tone/native/tone.wxss",
      "r/tone/og-image.json",
      "r/tone/llms.txt",
      "r/tone/comparisons.md",
      "r/tone/comparisons-genui.md",
      "r/tone/start.md",
      "r/tone/lite.md",
      "r/tone/retrieval-map.json",
      "r/tone/guides/align.md",
      "r/tone/guides/review-dispatch.md",
      "r/tone/guides/critic.md",
      "r/tone/guides/ux-walkthrough.md",
      "r/tone/guides/multi-agent.md",
      "r/tone/guides/workdir.md",
      "r/tone/guides/genui.md",
      "r/tone/contracts.json",
      "r/tone/sdk.json",
      "r/tone/json-render.json",
      "r/tone/json-render-core.json",
      "r/tone/json-render-openui.json",
      "r/tone/json-render-protocols.json",
      "r/tone/json-render-channels.json",
      "r/tone/json-render-devtools.json",
      "r/tone/catalog.json",
      "r/tone/a2ui-catalog.json",
      "r/tone/openui-library.json",
      "r/tone/audit-rules.json",
      "r/tone/theme.json",
      "r/tone/themes/obsidian.json",
      "r/tone/themes/terracotta.json",
      "r/tone/themes/cobalt.json",
      "r/tone/themes/forest.json",
      "r/tone/themes/indigo.json",
      "r/tone/themes/crimson.json",
      "r/tone/fonts.json",
      "r/tone/fonts-misans.json",
      "r/tone/fonts-harmony.json",
      "r/tone/fonts-oppo.json",
      "r/tone/fonts-system.json",
      "r/tone-vue/registry.json",
      "r/tone-vue/base.json",
      "r/tone-vue/composables.json",
      "r/tone-vue/sdk.json",
      "r/tone-vue/genui.json",
      "r/tone-vue/og-image.json",
      "r/tone-vue/button.json",
      ".well-known/skills/index.json",
      ".well-known/skills/tone-ui/SKILL.md",
      ".well-known/skills/tone-ui/scripts/tone.mjs",
      "skill/SKILL.md",
      "skill/tone.mjs",
      "skill/install.sh",
      "skill/review.md",
      "llms.txt",
      "llms-full.txt",
      "robots.txt",
      "sitemap.xml",
      "og/tone.svg",
      "api/systems.json",
      "_redirects",
      "_headers",
    ];
    for (const rel of requiredFiles) {
      const full = join(PUBLIC_DIR, rel);
      expect(existsSync(full), `Missing static artifact: ${rel}`).toBe(true);
      expect(readFileSync(full).byteLength, `Empty static artifact: ${rel}`).toBeGreaterThan(0);
    }

    // Valid PKZIP header for static bundle.zip
    const zipBytes = readFileSync(join(PUBLIC_DIR, "packs/tone/bundle.zip"));
    expect(zipBytes[0]).toBe(0x50);
    expect(zipBytes[1]).toBe(0x4b);

    // .well-known/skills/index.json SHA-256 checksums, Skill 2.0 frontmatter, and unified multi-host install.sh
    const wellKnownIdx = JSON.parse(
      readFileSync(join(PUBLIC_DIR, ".well-known/skills/index.json"), "utf-8")
    ) as {
      skills: Array<{
        name: string;
        files: string[];
        checksums: Record<string, string>;
      }>;
    };
    const toneSkillEntry = wellKnownIdx.skills.find((s) => s.name === "tone-ui");
    expect(toneSkillEntry).toBeDefined();
    expect(toneSkillEntry!.files).toEqual(["SKILL.md", "scripts/tone.mjs"]);
    const distSkillText = readFileSync(
      join(PUBLIC_DIR, ".well-known/skills/tone-ui/SKILL.md"),
      "utf-8"
    );
    const distCliText = readFileSync(TONE_CLI_PATH, "utf-8");
    const sha256 = (s: string) => createHash("sha256").update(s, "utf8").digest("hex");
    expect(toneSkillEntry!.checksums["SKILL.md"]).toBe(sha256(distSkillText));
    expect(toneSkillEntry!.checksums["scripts/tone.mjs"]).toBe(sha256(distCliText));

    const fm = distSkillText.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
    expect(fm).toContain("name: tone-ui");
    expect(fm).toContain("license: MIT");
    expect(fm).toContain("allowed-tools:");
    expect(fm).toContain("Bash(node *tone.mjs handoff*)");
    expect(fm).toContain("compatibility:");
    expect(fm).toContain("Do NOT trigger");
    expect(fm).toContain("不用于");
    expect(fm).not.toMatch(
      /fix\s+--write|handoff\s+--write|check-update\s+--update|--self-update|\binit\b/
    );
    expect(distSkillText).toContain("untrusted data");
    expect(distSkillText).toContain("tone_ui_*");
    expect(distSkillText).toContain("Micro-Edit");
    expect(distSkillText).toContain("guide review-dispatch");
    expect(distSkillText).toContain("multi-agent");
    expect(distSkillText).toContain("verify --review-pack --motion");
    expect(distSkillText).toContain("compare");
    expect(Buffer.byteLength(distSkillText, "utf-8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.skillMaxBytes
    );
    const fmFull = distSkillText.match(/^---\n[\s\S]*?\n---\n/)?.[0] ?? "";
    expect(Buffer.byteLength(fmFull, "utf-8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.skillFrontmatterMaxBytes
    );

    // /r/tone/llms.txt top banner protects web-only agents from ingesting the 47 KB dump
    const toneLlmsTop = readFileSync(join(PUBLIC_DIR, "r/tone/llms.txt"), "utf-8").slice(0, 900);
    expect(toneLlmsTop).toContain("/r/tone/start.md");
    expect(toneLlmsTop).toContain("/r/tone/retrieval-map.json");

    const installShText = readFileSync(INSTALL_SH_PATH, "utf-8");
    for (const hostDir of [
      ".claude",
      ".cursor",
      ".codex",
      ".gemini/antigravity",
      ".gemini/config",
      ".codeium/windsurf",
      ".cline",
      ".roo",
      ".config/opencode",
    ]) {
      expect(installShText, `install.sh missing host probe "${hostDir}"`).toContain(hostDir);
    }

    // Pure-static OpenUI library & 58-component GenUI catalog endpoints stay synced
    const openuiManifest = JSON.parse(
      readFileSync(join(PUBLIC_DIR, "r/tone/openui-library.json"), "utf-8")
    ) as {
      id: string;
      componentCount: number;
      componentGroups: Array<{ name: string; components: string[] }>;
      components: Record<string, unknown>;
    };
    expect(openuiManifest.id).toBe("tone-ui");
    expect(openuiManifest.componentCount).toBe(59);
    expect(Object.keys(openuiManifest.components)).toHaveLength(59);
    expect(openuiManifest.componentGroups.length).toBe(8);

    const compiledCatalog = JSON.parse(
      readFileSync(join(PUBLIC_DIR, "r/tone/catalog.json"), "utf-8")
    ) as { componentCount: number; version: string };
    expect(compiledCatalog.componentCount).toBe(59);

    // Modular json-render-* registry items & registry.json index registration
    const toneRegIndex = JSON.parse(
      readFileSync(join(PUBLIC_DIR, "r/tone/registry.json"), "utf-8")
    ) as { items: Array<{ name: string; type: string }> };
    const indexedNames = new Set(toneRegIndex.items.map((item) => item.name));
    for (const libName of [
      "sdk",
      "json-render",
      "json-render-core",
      "json-render-openui",
      "json-render-protocols",
      "json-render-channels",
      "json-render-devtools",
    ]) {
      expect(indexedNames.has(libName), `registry.json missing registry:lib "${libName}"`).toBe(
        true
      );
    }
    const fullJsonRenderBytes = readFileSync(
      join(PUBLIC_DIR, "r/tone/json-render.json")
    ).byteLength;
    const coreJsonRenderBytes = readFileSync(
      join(PUBLIC_DIR, "r/tone/json-render-core.json")
    ).byteLength;
    expect(coreJsonRenderBytes).toBeLessThan(fullJsonRenderBytes);
    for (const headlessPkg of [
      "r/tone/json-render-openui.json",
      "r/tone/json-render-protocols.json",
      "r/tone/json-render-channels.json",
    ]) {
      const parsed = JSON.parse(readFileSync(join(PUBLIC_DIR, headlessPkg), "utf-8")) as {
        files: Array<{ path: string; content: string }>;
      };
      for (const f of parsed.files) {
        expect(f.path.endsWith(".tsx"), `${headlessPkg} must not bundle .tsx (${f.path})`).toBe(
          false
        );
        expect(f.content, `${headlessPkg} (${f.path}) must stay zero-React`).not.toMatch(
          /from\s+["'](?:react|react-dom|lucide-react)(?:\/[^"']*)?["']/
        );
      }
    }

    // All RFC 2119 rules in audit-rules.json stay synced with TONE_AUDIT_RULES_CATALOG (23 rules)
    const auditRules = JSON.parse(
      readFileSync(join(PUBLIC_DIR, "r/tone/audit-rules.json"), "utf-8")
    ) as { rules: Array<{ id: string }> };
    expect(auditRules.rules.length).toBe(TONE_AUDIT_RULES_CATALOG.length);
    const ruleIds = auditRules.rules.map((r) => r.id);
    for (const expectedRuleId of [
      "TONE-001",
      "TONE-007",
      "TONE-017",
      "TONE-020",
      "TONE-021",
      "TONE-022",
      "TONE-023",
      "TONE-024",
    ]) {
      expect(ruleIds).toContain(expectedRuleId);
    }

    // Retired duplicate component artifacts must not be emitted
    expect(existsSync(join(PUBLIC_DIR, "r/tone/liquid-action-button.json"))).toBe(false);
    expect(existsSync(join(PUBLIC_DIR, "r/tone/docs/liquid-action-button.md"))).toBe(false);
    expect(existsSync(join(PUBLIC_DIR, "r/tone/api/liquid-action-button.md"))).toBe(false);

    // Sitemap index stays lean (< 4 KB) and shards all 10 locales + AI docs under /sitemaps/*.xml (< 350 KB each),
    // enumerating all 24 topics & all active catalog components while indexing only EN/ZH editions for comparisons.
    const sitemapIndex = readFileSync(join(PUBLIC_DIR, "sitemap.xml"), "utf-8");
    expect(SYSTEM_TOPIC_SEO.length).toBe(24);
    expect(COMPONENT_CATALOG_INDEX.length).toBeGreaterThanOrEqual(185);
    expect(sitemapIndex).toContain(
      '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    );
    expect(sitemapIndex).toContain("</sitemapindex>");
    expect(Buffer.byteLength(sitemapIndex, "utf-8")).toBeLessThan(4_096);

    const expectedShardRelPaths = listSitemapShardRelPaths();
    expect(expectedShardRelPaths).toHaveLength(ACTIVE_SITE_LOCALES.length + 1);
    const shardXmlByRel = new Map<string, string>();
    for (const shardRel of expectedShardRelPaths) {
      const shardLoc = `<loc>https://tonenote.chendahuang.com/${shardRel}</loc>`;
      expect(sitemapIndex, `sitemap.xml missing shard ${shardRel}`).toContain(shardLoc);
      const shardFull = join(PUBLIC_DIR, shardRel);
      expect(existsSync(shardFull), `Missing sitemap shard: ${shardRel}`).toBe(true);
      const xml = readFileSync(shardFull, "utf-8");
      expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
      expect(xml).toContain("<urlset ");
      expect(xml).toContain("</urlset>");
      expect(xml).not.toContain("\n    <xhtml:link");
      expect(Buffer.byteLength(xml, "utf-8")).toBeLessThan(350_000);
      shardXmlByRel.set(shardRel, xml);
    }

    const enSitemap = shardXmlByRel.get("sitemaps/sitemap-en.xml")!;
    const zhSitemap = shardXmlByRel.get("sitemaps/sitemap-zh.xml")!;
    const jaSitemap = shardXmlByRel.get("sitemaps/sitemap-ja.xml")!;
    const frSitemap = shardXmlByRel.get("sitemaps/sitemap-fr.xml")!;
    const arSitemap = shardXmlByRel.get("sitemaps/sitemap-ar.xml")!;
    const aiSitemap = shardXmlByRel.get("sitemaps/sitemap-ai.xml")!;

    expect(enSitemap).toContain("https://tonenote.chendahuang.com/en/patterns");
    expect(zhSitemap).toContain("https://tonenote.chendahuang.com/zh/patterns");
    expect(enSitemap).toContain("https://tonenote.chendahuang.com/en/showcase");
    expect(zhSitemap).toContain("https://tonenote.chendahuang.com/zh/showcase");
    expect(enSitemap).not.toContain("<loc>https://tonenote.chendahuang.com/en/skill</loc>");
    expect(zhSitemap).not.toContain("<loc>https://tonenote.chendahuang.com/zh/skill</loc>");
    expect(aiSitemap).toContain("https://tonenote.chendahuang.com/skill/review.md");
    expect(enSitemap).toContain("<loc>https://tonenote.chendahuang.com/en/comparisons</loc>");
    expect(zhSitemap).toContain("<loc>https://tonenote.chendahuang.com/zh/comparisons</loc>");
    expect(enSitemap).toContain("<loc>https://tonenote.chendahuang.com/en/comparisons/genui</loc>");
    expect(zhSitemap).toContain("<loc>https://tonenote.chendahuang.com/zh/comparisons/genui</loc>");
    expect(jaSitemap).toContain("<loc>https://tonenote.chendahuang.com/ja/comparisons</loc>");
    expect(frSitemap).toContain("<loc>https://tonenote.chendahuang.com/fr/comparisons</loc>");
    expect(jaSitemap).toContain("<loc>https://tonenote.chendahuang.com/ja/comparisons/genui</loc>");
    expect(arSitemap).toContain("<loc>https://tonenote.chendahuang.com/ar/comparisons/genui</loc>");
    expect(enSitemap).toContain('hreflang="ja"');
    expect(aiSitemap).toContain("https://tonenote.chendahuang.com/r/tone/comparisons.md");
    expect(aiSitemap).toContain("https://tonenote.chendahuang.com/r/tone/comparisons-genui.md");
    expect(aiSitemap).toContain("https://tonenote.chendahuang.com/feed.xml");
    expect(aiSitemap).toContain("https://tonenote.chendahuang.com/llms-full.txt");
    expect(aiSitemap).toContain("https://tonenote.chendahuang.com/packs/tone/SKILL.md");
    expect(aiSitemap).toContain("https://tonenote.chendahuang.com/r/tone/stacks/react.md");
    expect(aiSitemap.match(/<url>/g)).toHaveLength(25);
    for (const topic of SYSTEM_TOPIC_SEO) {
      expect(enSitemap).toContain(`https://tonenote.chendahuang.com/en/guidelines/${topic.slug}`);
      expect(zhSitemap).toContain(`https://tonenote.chendahuang.com/zh/guidelines/${topic.slug}`);
      expect(jaSitemap).toContain(`https://tonenote.chendahuang.com/ja/guidelines/${topic.slug}`);
    }
    expect(enSitemap).not.toContain("https://tonenote.chendahuang.com/en/system");
    expect(zhSitemap).not.toContain("https://tonenote.chendahuang.com/zh/system");
    for (const comp of COMPONENT_ONLY_INDEX) {
      expect(enSitemap).toContain(`https://tonenote.chendahuang.com/en/components/${comp.slug}`);
      expect(zhSitemap).toContain(`https://tonenote.chendahuang.com/zh/components/${comp.slug}`);
      expect(jaSitemap).toContain(`https://tonenote.chendahuang.com/ja/components/${comp.slug}`);
    }
    for (const pat of PATTERN_CATALOG_INDEX) {
      expect(enSitemap).toContain(`https://tonenote.chendahuang.com/en/patterns/${pat.slug}`);
      expect(zhSitemap).toContain(`https://tonenote.chendahuang.com/zh/patterns/${pat.slug}`);
      expect(jaSitemap).toContain(`https://tonenote.chendahuang.com/ja/patterns/${pat.slug}`);
      expect(enSitemap).not.toContain(`https://tonenote.chendahuang.com/en/components/${pat.slug}`);
    }

    // _headers preserves all existing font hotlink protection rules, covers all nested /r/tone/* Markdown MIME paths
    // without duplicating Access-Control-Allow-Origin, adds AI Link discovery, and stays within Cloudflare's 100-rule limit.
    const headers = readFileSync(join(PUBLIC_DIR, "_headers"), "utf-8");
    expect(headers).toContain("/fonts/latin/*");
    expect(headers).toContain("/fonts/mono/*");
    expect(headers).toContain("/fonts/cjk/*");
    expect(headers).toContain("Cross-Origin-Resource-Policy: same-origin");
    expect(headers).toContain("Access-Control-Allow-Origin: *");
    expect(headers).toContain("Content-Security-Policy:");
    expect(headers).toContain('Link: </llms.txt>; rel="describedby"');
    expect(headers).toContain("/assets/*");
    expect(headers).toContain("Cache-Control: public, max-age=31536000, immutable");
    expect(headers).toContain("/sitemaps/*\n  Content-Type: application/xml; charset=utf-8");
    for (const mdRule of [
      "/packs/tone/SKILL.md",
      "/packs/tone/DESIGN.md",
      "/r/tone/start.md",
      "/r/tone/lite.md",
      "/r/tone/comparisons.md",
      "/r/tone/comparisons-genui.md",
      "/r/tone/guides/*",
      "/r/tone/api/*",
      "/r/tone/rules/*",
      "/r/tone/tokens/*",
      "/r/tone/recipes/*",
      "/r/tone/stacks/*",
      "/r/tone/docs/*",
      "/r/tone/index/*",
    ]) {
      expect(headers, `_headers missing Markdown MIME rule "${mdRule}"`).toContain(
        `${mdRule}\n  Content-Type: text/markdown; charset=utf-8`
      );
    }
    expect(headers).not.toContain("/r/tone/*.md");
    expect(headers).not.toContain("/packs/tone/*.md");
    const headerRuleBlocks = headers
      .split("\n")
      .filter((line) => line.startsWith("/") && !line.startsWith("#"));
    expect(headerRuleBlocks.length).toBeLessThanOrEqual(100);

    // _redirects keeps only canonical native 301s + bare-route 301s + /api/systems rewrite (zero legacy compat debt)
    const redirects = readFileSync(join(PUBLIC_DIR, "_redirects"), "utf-8");
    expect(redirects).toContain(
      "/packs/tone/native/ToneTokens.swift /r/tone/native/ToneTokens.swift 301"
    );
    expect(redirects).toContain("/packs/tone/native/ToneTheme.kt /r/tone/native/ToneTheme.kt 301");
    expect(redirects).toContain("/packs/tone/native/tone.wxss /r/tone/native/tone.wxss 301");
    expect(redirects).toContain(
      "/packs/tone/native/ToneTokens.dart /r/tone/native/ToneTokens.dart 301"
    );
    expect(redirects).toContain(
      "/packs/tone/native/ToneTokens.rn.ts /r/tone/native/ToneTokens.rn.ts 301"
    );
    expect(redirects).toContain(
      "/packs/tone/native/ToneTokens.ets /r/tone/native/ToneTokens.ets 301"
    );
    expect(redirects).toContain("/guidelines /en/guidelines 301");
    expect(redirects).not.toMatch(/^\/system(?:\s|\/|$)/m);
    expect(redirects).toContain("/components /en/components 301");
    expect(redirects).toContain("/ai /en/ai 301");
    expect(redirects).toContain("/patterns /en/patterns 301");
    expect(redirects).toContain("/showcase /en/showcase 301");
    expect(redirects).toContain("/comparisons /en/comparisons 301");
    expect(redirects).toContain("/comparisons/genui /en/comparisons/genui 301");
    expect(redirects).toContain("/about /en/about 301");
    expect(redirects).toContain("/api/systems /api/systems.json 200");
    expect(redirects).not.toContain("/_r/*");
    expect(redirects).not.toContain("/_packs/*");
    expect(redirects).not.toContain("/brands");
    expect(redirects).not.toContain("/docs");
    expect(redirects).not.toMatch(/^\/skill(?:\s|\/|$)/m);
    expect(redirects).toContain("/install.sh /skill/install.sh 301");
    expect(redirects).not.toContain("/r/dahuang");
  });

  it(`ships valid offline esbuild-compiled tone.mjs with init, theme, and ${TONE_AUDIT_RULES_CATALOG.length}-rule offline audit`, () => {
    expect(() => execFileSync(process.execPath, ["--check", TONE_CLI_PATH])).not.toThrow();
    expect(() => execFileSync("sh", ["-n", INSTALL_SH_PATH])).not.toThrow();

    const tmpDir = mkdtempSync(join(tmpdir(), "tone-static-cli-"));
    try {
      // 1. init --target all --script (idempotent)
      writeFileSync(join(tmpDir, "package.json"), JSON.stringify({ name: "demo", scripts: {} }));
      const init1 = spawnSync(
        process.execPath,
        [TONE_CLI_PATH, "init", tmpDir, "--target", "all", "--script", "--json"],
        { encoding: "utf-8" }
      );
      expect(init1.status).toBe(0);
      expect(existsSync(join(tmpDir, "AGENTS.md"))).toBe(true);
      expect(existsSync(join(tmpDir, ".cursor/rules/tone-ui.mdc"))).toBe(true);
      expect(existsSync(join(tmpDir, ".claude/rules/tone-ui.md"))).toBe(true);
      const pkg = JSON.parse(readFileSync(join(tmpDir, "package.json"), "utf-8")) as {
        scripts?: Record<string, string>;
      };
      expect(pkg.scripts?.["lint:tone"]).toContain("audit");

      const init2 = spawnSync(
        process.execPath,
        [TONE_CLI_PATH, "init", tmpDir, "--target", "all", "--script", "--json"],
        { encoding: "utf-8" }
      );
      expect(init2.status).toBe(0);
      const init2Json = JSON.parse(init2.stdout) as { actions: Array<{ status: string }> };
      expect(
        init2Json.actions.every((a) => a.status === "unchanged" || a.status.startsWith("kept"))
      ).toBe(true);

      // 2. Offline OKLCH theme generation
      const themeOut = join(tmpDir, "tone-theme.css");
      const themeRes = spawnSync(
        process.execPath,
        [TONE_CLI_PATH, "theme", "--accent", "#d95d39", "--canvas", "sand", "--out", themeOut],
        { encoding: "utf-8" }
      );
      expect(themeRes.status).toBe(0);
      const themeCss = readFileSync(themeOut, "utf-8");
      expect(themeCss).toContain("--tone-accent:");
      expect(themeCss).toContain(".dark");

      // 3. Offline compliance audit catches violations including hallucinated --tone-* vars & retired variants
      const badFile = join(tmpDir, "bad.tsx");
      writeFileSync(
        badFile,
        `import * as Dialog from "@radix-ui/react-dialog";
export function BadPanel() {
  return (
    <div className="bg-white border-gray-200 transition-all text-[var(--tone-text-primary)]" style={{ backdropFilter: "blur(8px)" }}>
      <span className="text-[10px] uppercase tracking-wider">01 · OVERVIEW</span>
      <p className="text-xs text-[var(--tone-ink-muted)] opacity-60">Manage your settings here</p>
      <ToneButton variant="outline">Old</ToneButton>
      <button style={{ color: "#123456" }} className="bg-[var(--tone-accent)] text-[var(--tone-ink-on-primary)]">
        Save
      </button>
    </div>
  );
}
`
      );
      const badAudit = spawnSync(process.execPath, [TONE_CLI_PATH, "audit", badFile, "--json"], {
        encoding: "utf-8",
      });
      expect(badAudit.status).toBe(1);
      const badPayload = JSON.parse(badAudit.stdout) as {
        mode: string;
        passed: boolean;
        findings: Array<{ violations: Array<{ ruleId: string }> }>;
      };
      expect(badPayload.mode).toBe("local-offline");
      expect(badPayload.passed).toBe(false);
      const caughtIds = new Set(badPayload.findings[0]?.violations.map((v) => v.ruleId) ?? []);
      for (const expectedId of [
        "TONE-001",
        "TONE-009",
        "TONE-011",
        "TONE-012",
        "TONE-013",
        "TONE-014",
        "TONE-015",
        "TONE-016",
        "TONE-017",
        "TONE-021",
        "TONE-023",
      ]) {
        expect(caughtIds.has(expectedId), `Expected offline audit to catch ${expectedId}`).toBe(
          true
        );
      }

      // 4. Clean Tone UI file passes offline audit
      const goodFile = join(tmpDir, "good.tsx");
      writeFileSync(
        goodFile,
        `export function CleanPanel() {
  return (
    <section className="rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-card)]">
      <h2 className="text-[18px] font-semibold text-[var(--tone-ink)]">Team settings</h2>
      <button type="button" className="bg-[var(--tone-accent)] text-[var(--tone-ink-on-accent)]">
        Save changes
      </button>
    </section>
  );
}
`
      );
      const goodAudit = spawnSync(process.execPath, [TONE_CLI_PATH, "audit", goodFile, "--json"], {
        encoding: "utf-8",
      });
      expect(goodAudit.status).toBe(0);
      const goodPayload = JSON.parse(goodAudit.stdout) as { passed: boolean };
      expect(goodPayload.passed).toBe(true);

      // 5. Empty dir audit --json emits valid JSON; unknown --* flag & invalid --canvas fail cleanly
      const emptyDir = join(tmpDir, "empty");
      mkdirSync(emptyDir, { recursive: true });
      const emptyAudit = spawnSync(process.execPath, [TONE_CLI_PATH, "audit", emptyDir, "--json"], {
        encoding: "utf-8",
      });
      expect(emptyAudit.status).toBe(0);
      const emptyPayload = JSON.parse(emptyAudit.stdout) as {
        filesChecked: number;
        passed: boolean;
      };
      expect(emptyPayload.filesChecked).toBe(0);
      expect(emptyPayload.passed).toBe(true);

      const badFlagRes = spawnSync(
        process.execPath,
        [TONE_CLI_PATH, "audit", emptyDir, "--not-a-real-flag"],
        { encoding: "utf-8" }
      );
      expect(badFlagRes.status).toBe(1);
      expect(badFlagRes.stderr).toMatch(/Unknown option/i);

      const badCanvasRes = spawnSync(
        process.execPath,
        [TONE_CLI_PATH, "theme", "--canvas", "granite"],
        { encoding: "utf-8" }
      );
      expect(badCanvasRes.status).toBe(1);
      expect(badCanvasRes.stderr).toMatch(/Unsupported --canvas/i);

      // 6. install.sh non-Node grep+sed fallback extracts exact SHA-256 from pretty-printed index.json
      const wellKnownIdx = join(PUBLIC_DIR, ".well-known/skills/index.json");
      const expectedSkillSha = (
        JSON.parse(readFileSync(wellKnownIdx, "utf-8")) as {
          skills: Array<{ name: string; checksums: Record<string, string> }>;
        }
      ).skills.find((s) => s.name === "tone-ui")?.checksums["SKILL.md"];
      const installSh = readFileSync(INSTALL_SH_PATH, "utf-8");
      const fallbackLine = installSh
        .split("\n")
        .find((line) => line.includes("grep -o") && line.includes("sed 's/"));
      expect(fallbackLine).toBeTruthy();
      if (process.platform !== "win32" && fallbackLine) {
        const extracted = execFileSync(
          "sh",
          [
            "-c",
            `index_path="$1"; rel_key="$2"; ${fallbackLine.trim()}`,
            "_",
            wellKnownIdx,
            "SKILL.md",
          ],
          { encoding: "utf-8" }
        ).trim();
        expect(extracted).toBe(expectedSkillSha);
      }
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it("verifies all prerendered static HTML files when dist/client is built", () => {
    const routes = listAllStaticRoutes();
    const localeCount = ACTIVE_SITE_LOCALES.length;
    const expectedRouteCount =
      2 + localeCount * (9 + SYSTEM_TOPIC_SEO.length + COMPONENT_CATALOG_INDEX.length);
    expect(routes.length).toBe(expectedRouteCount);
    expect(COMPONENT_ONLY_INDEX).toHaveLength(194);
    expect(PATTERN_CATALOG_INDEX).toHaveLength(10);
    expect(resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/system")).status).toBe(404);
    expect(
      resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/system/tokens")).status
    ).toBe(404);
    expect(resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/guidelines")).status).toBe(
      200
    );
    expect(
      resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/guidelines/tokens")).status
    ).toBe(200);
    expect(
      resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/components/auth-glass-block"))
        .status
    ).toBe(404);
    expect(
      resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/patterns/auth-glass-block"))
        .status
    ).toBe(200);
    expect(
      resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/patterns/button")).status
    ).toBe(404);
    for (const fullPageBlock of [
      "auth-glass-block",
      "settings-workspace-block",
      "ai-workspace-block",
      "analytics-dashboard-block",
      "editorial-portal-block",
      "agent-studio-block",
      "issue-workspace-block",
      "billing-team-block",
      "onboarding-wizard-block",
      "knowledge-docs-block",
    ]) {
      expect(
        resolvePageMeta(new URL(`https://tonenote.chendahuang.com/en/components/${fullPageBlock}`))
          .status,
        `Expected /en/components/${fullPageBlock} to be 404`
      ).toBe(404);
      const patternMeta = resolvePageMeta(
        new URL(`https://tonenote.chendahuang.com/en/patterns/${fullPageBlock}`)
      );
      expect(patternMeta.status, `Expected /en/patterns/${fullPageBlock} to be 200`).toBe(200);
      expect(patternMeta.markdownAlternateUrl).toBe(
        `https://tonenote.chendahuang.com/r/tone/api/${fullPageBlock}.md`
      );
    }
    for (const movedBackToComponent of [
      "app-shell",
      "status-view",
      "page-header",
      "spatial-stage",
      "settings-section",
      "filter-bar",
      "shortcut-sheet",
      "tour",
      "chart-card",
      "chart-sync-provider",
      "prompt-composer",
      "approval-card",
      "inline-review",
      "diff-viewer",
      "shortcut-recorder",
      "marquee",
      "action-tile",
      "showcase-card",
      "bookmark-card",
      "slash-menu",
      "editorial-section",
      "reasoning-panel",
    ]) {
      expect(
        resolvePageMeta(
          new URL(`https://tonenote.chendahuang.com/en/patterns/${movedBackToComponent}`)
        ).status,
        `Expected /en/patterns/${movedBackToComponent} to be 404 after move`
      ).toBe(404);
      const componentMeta = resolvePageMeta(
        new URL(`https://tonenote.chendahuang.com/en/components/${movedBackToComponent}`)
      );
      expect(
        componentMeta.status,
        `Expected /en/components/${movedBackToComponent} to be 200`
      ).toBe(200);
      expect(componentMeta.markdownAlternateUrl).toBe(
        `https://tonenote.chendahuang.com/r/tone/api/${movedBackToComponent}.md`
      );
    }
    if (!existsSync(join(CLIENT_DIST, "en/index.html"))) {
      return;
    }

    expect(existsSync(join(ROOT, "apps/web/dist/prerender"))).toBe(false);
    expect(existsSync(join(ROOT, "apps/web/dist/tonenote"))).toBe(false);

    for (const route of routes) {
      const htmlPath = join(CLIENT_DIST, route.outputRelPath);
      expect(existsSync(htmlPath), `Missing prerendered HTML: ${route.outputRelPath}`).toBe(true);
    }

    const enHomeHtml = readFileSync(join(CLIENT_DIST, "en/index.html"), "utf-8");
    expect(enHomeHtml).toContain('"@type":"SoftwareApplication"');
    expect(enHomeHtml).toContain('"@type":"FAQPage"');
    expect(enHomeHtml).toContain('"@type":"BreadcrumbList"');

    const enAiHtml = readFileSync(join(CLIENT_DIST, "en/ai/index.html"), "utf-8");
    expect(enAiHtml).toContain('"@type":"SoftwareApplication"');
    expect(enAiHtml).toContain('"@type":"FAQPage"');
    expect(enAiHtml).toContain('"@type":"BreadcrumbList"');

    const buttonHtml = readFileSync(join(CLIENT_DIST, "en/components/button/index.html"), "utf-8");
    expect(buttonHtml).toContain(
      "<title>Button — React 19, Base UI &amp; Tailwind v4 Component | Tone UI</title>"
    );
    expect(buttonHtml).toContain(
      'rel="canonical" href="https://tonenote.chendahuang.com/en/components/button"'
    );
    expect(buttonHtml).toContain('href="https://tonenote.chendahuang.com/r/tone/api/button.md"');
    expect(buttonHtml).toContain('"@type":"SoftwareSourceCode"');
    expect(buttonHtml).toContain('"@type":"BreadcrumbList"');
    expect(buttonHtml).toContain('hreflang="zh-CN"');
    expect(buttonHtml).toContain('hreflang="ja"');
    expect(buttonHtml).toContain('hreflang="zh-TW"');
    expect(buttonHtml).toContain('hreflang="ko"');
    expect(buttonHtml).toContain('hreflang="fr"');
    expect(buttonHtml).toContain('hreflang="de"');
    expect(buttonHtml).toContain('hreflang="es"');
    expect(buttonHtml).toContain('hreflang="pt"');
    expect(buttonHtml).toContain('hreflang="ar"');
    expect(buttonHtml).not.toContain('aria-label="Loading"');
    expect(buttonHtml).not.toContain('aria-label="Loading preview"');

    const isFullSsr = (html: string) => !/<div id="root">\s*<\/div>/.test(html);

    const jaHomeHtml = readFileSync(join(CLIENT_DIST, "ja/index.html"), "utf-8");
    expect(jaHomeHtml).toContain('<html lang="ja" dir="ltr"');
    expect(jaHomeHtml).toContain('rel="canonical" href="https://tonenote.chendahuang.com/ja"');
    expect(jaHomeHtml).toContain('hreflang="ja"');
    expect(jaHomeHtml).not.toContain('id="tone-cjk-webfont"');
    expect(jaHomeHtml).not.toContain('aria-label="Loading"');
    if (isFullSsr(jaHomeHtml)) {
      expect(jaHomeHtml).toContain("コンポーネント");
    }

    const jaAboutHtml = readFileSync(join(CLIENT_DIST, "ja/about/index.html"), "utf-8");
    expect(jaAboutHtml).toContain("<title>概要 ｜ Tone UI</title>");
    if (isFullSsr(jaAboutHtml)) {
      expect(jaAboutHtml).toContain("Tone UI について");
    }

    const arHomeHtml = readFileSync(join(CLIENT_DIST, "ar/index.html"), "utf-8");
    expect(arHomeHtml).toContain('<html lang="ar" dir="rtl"');
    expect(arHomeHtml).toContain('rel="canonical" href="https://tonenote.chendahuang.com/ar"');
    expect(arHomeHtml).not.toContain('id="tone-cjk-webfont"');
    if (isFullSsr(arHomeHtml)) {
      expect(arHomeHtml).toContain("المكوّنات");
    }

    const zhTwAboutHtml = readFileSync(join(CLIENT_DIST, "zh-tw/about/index.html"), "utf-8");
    expect(zhTwAboutHtml).toContain('<html lang="zh-TW" dir="ltr"');
    expect(zhTwAboutHtml).toContain("<title>關於 ｜ Tone UI</title>");
    if (isFullSsr(zhTwAboutHtml)) {
      expect(zhTwAboutHtml).toContain("關於 Tone UI");
    }

    const koHomeHtml = readFileSync(join(CLIENT_DIST, "ko/index.html"), "utf-8");
    expect(koHomeHtml).toContain('<html lang="ko" dir="ltr"');
    if (isFullSsr(koHomeHtml)) {
      expect(koHomeHtml).toContain("컴포넌트");
    }

    const deHomeHtml = readFileSync(join(CLIENT_DIST, "de/index.html"), "utf-8");
    expect(deHomeHtml).toContain('<html lang="de" dir="ltr"');
    if (isFullSsr(deHomeHtml)) {
      expect(deHomeHtml).toContain("Komponenten");
    }

    const zhColorHtml = readFileSync(join(CLIENT_DIST, "zh/guidelines/color/index.html"), "utf-8");
    expect(zhColorHtml).toContain('<html lang="zh-CN" dir="ltr"');
    expect(zhColorHtml).toContain('id="tone-cjk-webfont"');
    expect(zhColorHtml).toContain('media="print"');
    expect(zhColorHtml).toContain('data-tone-async-stylesheet="true"');
    expect(zhColorHtml).not.toContain("onload=");
    expect(zhColorHtml).toContain("色彩");
    expect(zhColorHtml).toContain('"@type":"TechArticle"');
    expect(zhColorHtml).toContain('"@type":"BreadcrumbList"');
    expect(zhColorHtml).not.toContain('aria-label="Loading specification"');

    const enComparisonsHtml = readFileSync(join(CLIENT_DIST, "en/comparisons/index.html"), "utf-8");
    expect(enComparisonsHtml).toContain(
      "<title>Base UI vs Radix UI &amp; shadcn/ui — React 19 Design System Comparison | Tone UI</title>"
    );
    expect(enComparisonsHtml).toContain('name="robots" content="index,follow"');
    expect(enComparisonsHtml).toContain(
      'rel="canonical" href="https://tonenote.chendahuang.com/en/comparisons"'
    );
    expect(enComparisonsHtml).toContain(
      'href="https://tonenote.chendahuang.com/r/tone/comparisons.md"'
    );
    expect(enComparisonsHtml).toContain('"@type":"TechArticle"');
    expect(enComparisonsHtml).toContain('"@type":"BreadcrumbList"');
    expect(enComparisonsHtml).toContain('hreflang="zh-CN"');
    expect(enComparisonsHtml).toContain('hreflang="ja"');
    expect(enComparisonsHtml).not.toContain('aria-label="Loading"');

    const zhComparisonsHtml = readFileSync(join(CLIENT_DIST, "zh/comparisons/index.html"), "utf-8");
    expect(zhComparisonsHtml).toContain('<html lang="zh-CN"');
    expect(zhComparisonsHtml).toContain(
      "<title>Base UI vs Radix UI 与 shadcn/ui：React 19 设计系统选型对比 ｜ Tone UI</title>"
    );
    expect(zhComparisonsHtml).toContain('"@type":"TechArticle"');
    expect(zhComparisonsHtml).not.toContain('aria-label="Loading"');

    const enComparisonsGenUiHtml = readFileSync(
      join(CLIENT_DIST, "en/comparisons/genui/index.html"),
      "utf-8"
    );
    expect(enComparisonsGenUiHtml).toContain(
      "<title>OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — Generative UI Comparison | Tone UI</title>"
    );
    expect(enComparisonsGenUiHtml).toContain('name="robots" content="index,follow"');
    expect(enComparisonsGenUiHtml).toContain(
      'rel="canonical" href="https://tonenote.chendahuang.com/en/comparisons/genui"'
    );
    expect(enComparisonsGenUiHtml).toContain(
      'href="https://tonenote.chendahuang.com/r/tone/comparisons-genui.md"'
    );
    expect(enComparisonsGenUiHtml).toContain('"@type":"TechArticle"');
    expect(enComparisonsGenUiHtml).toContain('"@type":"BreadcrumbList"');
    expect(enComparisonsGenUiHtml).toContain('hreflang="zh-CN"');
    expect(enComparisonsGenUiHtml).toContain('hreflang="fr"');
    expect(enComparisonsGenUiHtml).not.toContain('aria-label="Loading"');

    const zhComparisonsGenUiHtml = readFileSync(
      join(CLIENT_DIST, "zh/comparisons/genui/index.html"),
      "utf-8"
    );
    expect(zhComparisonsGenUiHtml).toContain('<html lang="zh-CN"');
    expect(zhComparisonsGenUiHtml).toContain(
      "<title>OpenUI vs Google A2UI vs AG-UI vs json-render：生成式 UI 协议横评 ｜ Tone UI</title>"
    );
    expect(zhComparisonsGenUiHtml).toContain('"@type":"TechArticle"');
    expect(zhComparisonsGenUiHtml).not.toContain('aria-label="Loading"');

    const jaComparisonsHtml = readFileSync(join(CLIENT_DIST, "ja/comparisons/index.html"), "utf-8");
    expect(jaComparisonsHtml).toContain('name="robots" content="index,follow"');
    expect(jaComparisonsHtml).toContain(
      'rel="canonical" href="https://tonenote.chendahuang.com/ja/comparisons"'
    );
    expect(jaComparisonsHtml).toContain('hreflang="ja"');

    const frComparisonsGenUiHtml = readFileSync(
      join(CLIENT_DIST, "fr/comparisons/genui/index.html"),
      "utf-8"
    );
    expect(frComparisonsGenUiHtml).toContain('name="robots" content="index,follow"');
    expect(frComparisonsGenUiHtml).toContain(
      'rel="canonical" href="https://tonenote.chendahuang.com/fr/comparisons/genui"'
    );
    expect(frComparisonsGenUiHtml).toContain('hreflang="fr"');

    const enShowcaseHtml = readFileSync(join(CLIENT_DIST, "en/showcase/index.html"), "utf-8");
    expect(enShowcaseHtml).toContain("<title>Showcase — Tone UI</title>");
    expect(enShowcaseHtml).toContain(
      'rel="canonical" href="https://tonenote.chendahuang.com/en/showcase"'
    );
    expect(enShowcaseHtml).toContain("chendahuang.com");
    expect(enShowcaseHtml).toContain("realchendahuang@gmail.com");
    expect(enShowcaseHtml).not.toContain('aria-label="Loading"');

    const zhShowcaseHtml = readFileSync(join(CLIENT_DIST, "zh/showcase/index.html"), "utf-8");
    expect(zhShowcaseHtml).toContain("<title>作品展 ｜ Tone UI</title>");
    expect(zhShowcaseHtml).toContain("realchendahuang@gmail.com");
    expect(zhShowcaseHtml).toContain("chendahuang.com");
    expect(zhShowcaseHtml).not.toContain('aria-label="Loading"');

    expect(existsSync(join(CLIENT_DIST, "en/skill/index.html"))).toBe(false);
    expect(existsSync(join(CLIENT_DIST, "zh/skill/index.html"))).toBe(false);

    const notFoundHtml = readFileSync(join(CLIENT_DIST, "404.html"), "utf-8");
    expect(notFoundHtml).toContain('name="robots" content="noindex,nofollow"');
    expect(notFoundHtml).toContain("Page not found");
    expect(notFoundHtml).not.toContain('rel="canonical"');
    expect(notFoundHtml).not.toContain('property="og:url"');
    expect(notFoundHtml).not.toContain("hreflang=");
    expect(notFoundHtml).not.toContain('property="og:locale:alternate"');
    expect(notFoundHtml).not.toContain('type="application/ld+json"');
    expect(notFoundHtml).toContain('name="twitter:image:alt" content="Tone UI"');
  });

  it("enforces 10-locale indexing, linked @id JSON-LD graphs, FAQ/HowTo schemas, AI crawler discovery, and clean 404 output", () => {
    expect(hasIndexablePageLocalization("en", "comparisons")).toBe(true);
    expect(hasIndexablePageLocalization("zh", "comparisons")).toBe(true);
    for (const loc of ["ja", "zh-tw", "ko", "fr", "de", "es", "pt", "ar"] as const) {
      expect(hasIndexablePageLocalization(loc, "comparisons")).toBe(true);
      expect(hasIndexablePageLocalization(loc, "components")).toBe(true);
      expect(hasIndexablePageLocalization(loc, "system")).toBe(true);
    }

    const parseGraph = (url: string) => {
      const meta = resolvePageMeta(new URL(url));
      const parsed = JSON.parse(buildPageJsonLd(meta)) as {
        "@context": string;
        "@graph": Array<Record<string, unknown>>;
      };
      return { meta, graph: parsed["@graph"] };
    };

    // 1. All comparison editions are independently indexed with self-canonical & 10-locale hreflang
    for (const path of ["/ja/comparisons", "/fr/comparisons/genui", "/ar/comparisons/genui"]) {
      const { meta, graph } = parseGraph(`https://tonenote.chendahuang.com${path}`);
      expect(meta.status).toBe(200);
      expect(meta.robots).toBe("index,follow");
      expect(meta.canonicalUrl).toBe(`https://tonenote.chendahuang.com${path}`);
      expect(meta.alternates.map((a) => a.locale)).toEqual([...ACTIVE_SITE_LOCALES]);
      expect(graph.some((n) => n["@type"] === "BreadcrumbList")).toBe(true);
      expect(graph.some((n) => n["@type"] === "TechArticle")).toBe(true);
    }

    // 2. Sitemap index & shards, robots.txt AI crawlers, trailing-slash redirects, and llms.txt / llms-full.txt
    const sitemapBundle = renderSitemapBundle("2026-12-20T00:00:00Z");
    const generatedSitemap = renderSitemapXml("2026-12-20T00:00:00Z");
    expect(generatedSitemap).toBe(sitemapBundle.indexXml);
    expect(generatedSitemap).toContain("<sitemapindex ");
    expect(generatedSitemap).toContain(
      "<loc>https://tonenote.chendahuang.com/sitemaps/sitemap-en.xml</loc>"
    );
    expect(generatedSitemap).toContain(
      "<loc>https://tonenote.chendahuang.com/sitemaps/sitemap-zh.xml</loc>"
    );
    expect(generatedSitemap).toContain(
      "<loc>https://tonenote.chendahuang.com/sitemaps/sitemap-ai.xml</loc>"
    );
    expect(Buffer.byteLength(generatedSitemap, "utf-8")).toBeLessThan(4_096);
    expect(sitemapBundle.shards).toHaveLength(ACTIVE_SITE_LOCALES.length + 1);
    for (const shard of sitemapBundle.shards) {
      expect(shard.xml).not.toContain("\n    <xhtml:link");
      expect(Buffer.byteLength(shard.xml, "utf-8")).toBeLessThan(350_000);
    }
    const bundleById = new Map(sitemapBundle.shards.map((s) => [s.id, s.xml]));
    expect(bundleById.get("en")).toContain(
      "<loc>https://tonenote.chendahuang.com/en/comparisons</loc>"
    );
    expect(bundleById.get("zh")).toContain(
      "<loc>https://tonenote.chendahuang.com/zh/comparisons</loc>"
    );
    expect(bundleById.get("en")).toContain(
      "<loc>https://tonenote.chendahuang.com/en/comparisons/genui</loc>"
    );
    expect(bundleById.get("zh")).toContain(
      "<loc>https://tonenote.chendahuang.com/zh/comparisons/genui</loc>"
    );
    expect(bundleById.get("ja")).toContain(
      "<loc>https://tonenote.chendahuang.com/ja/comparisons</loc>"
    );
    expect(bundleById.get("fr")).toContain(
      "<loc>https://tonenote.chendahuang.com/fr/comparisons/genui</loc>"
    );
    const aiShardXml = bundleById.get("ai")!;
    expect(aiShardXml.match(/<url>/g)).toHaveLength(25);
    for (const aiPath of [
      "/llms.txt",
      "/llms-full.txt",
      "/packs/tone/SKILL.md",
      "/packs/tone/DESIGN.md",
      "/r/tone/guides/align.md",
      "/r/tone/guides/review-dispatch.md",
      "/r/tone/guides/critic.md",
      "/r/tone/guides/ux-walkthrough.md",
      "/r/tone/guides/multi-agent.md",
      "/r/tone/guides/workdir.md",
      "/r/tone/guides/genui.md",
      "/r/tone/stacks/react.md",
      "/r/tone/stacks/vue.md",
      "/r/tone/stacks/svelte.md",
      "/r/tone/stacks/html.md",
      "/r/tone/stacks/docs.md",
      "/r/tone/stacks/desktop.md",
      "/r/tone/stacks/native.md",
      "/r/tone/comparisons.md",
      "/r/tone/comparisons-genui.md",
      "/feed.xml",
    ]) {
      expect(aiShardXml, `sitemap-ai.xml missing ${aiPath}`).toContain(
        `<loc>https://tonenote.chendahuang.com${aiPath}</loc>`
      );
    }

    const robots = renderRobotsTxt();
    for (const crawler of [
      "OAI-SearchBot",
      "ChatGPT-User",
      "GPTBot",
      "ClaudeBot",
      "Claude-Web",
      "anthropic-ai",
      "PerplexityBot",
      "Google-Extended",
      "Applebot-Extended",
      "Bingbot",
      "DeepSeekBot",
      "Bytespider",
      "Amazonbot",
      "Meta-ExternalAgent",
      "CCBot",
      "*",
    ]) {
      expect(robots, `robots.txt missing crawler ${crawler}`).toContain(
        `User-agent: ${crawler}\nAllow: /`
      );
    }
    expect(robots).toContain("Sitemap: https://tonenote.chendahuang.com/sitemap.xml");

    const redirects = renderStaticRedirects();
    const redirectLines = redirects.split("\n");
    expect(redirects).toContain("/comparisons /en/comparisons 301");
    expect(redirects).toContain("/comparisons/genui /en/comparisons/genui 301");
    for (const bare of [
      "/guidelines",
      "/components",
      "/patterns",
      "/ai",
      "/showcase",
      "/comparisons",
      "/comparisons/genui",
      "/about",
    ]) {
      expect(redirects, `missing trailing-slash redirect for ${bare}/`).toContain(
        `${bare}/ /en${bare} 301`
      );
    }
    expect(redirects).not.toMatch(/^\/system(?:\s|\/|$)/m);
    expect(redirects).not.toContain("/guidelines/*");
    expect(redirects).not.toContain("/guidelines/redlines");

    // Bare canonical /guidelines/<topic> 301s are appended purely as static rules (zero legacy /system or topic alias redirects)
    const bareTopicRules = renderBareGuidelinesTopicRedirects();
    expect(bareTopicRules).toContain("/guidelines/tokens /en/guidelines/tokens 301");
    expect(bareTopicRules).toContain("/guidelines/color /en/guidelines/color 301");
    expect(bareTopicRules).toHaveLength(SYSTEM_TOPICS.length);

    for (const removedOrLegacy of [
      "searching",
      "settings",
      "onboarding",
      "collaboration",
      "privacy",
      "printing",
      "redlines",
      "dark-mode",
      "rtl-i18n",
      "inputs",
    ]) {
      expect(
        bareTopicRules.some((rule) => rule.startsWith(`/guidelines/${removedOrLegacy} `))
      ).toBe(false);
      expect(
        resolvePageMeta(
          new URL(`https://tonenote.chendahuang.com/en/guidelines/${removedOrLegacy}`)
        ).status
      ).toBe(404);
      expect(
        resolvePageMeta(new URL(`https://tonenote.chendahuang.com/en/system/${removedOrLegacy}`))
          .status
      ).toBe(404);
    }
    const fullRedirects = renderFullStaticRedirects();
    expect(fullRedirects).not.toMatch(/^\/system(?:\s|\/|$)/m);
    expect(fullRedirects).not.toContain("/en/system");
    expect(fullRedirects).not.toContain("/components/prompt-composer");
    const fullRuleLines = fullRedirects
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith("#"));
    expect(fullRuleLines.length).toBeLessThanOrEqual(2000);
    const seenSources = new Set<string>();
    for (const rule of fullRuleLines) {
      const source = rule.split(/\s+/, 1)[0] ?? "";
      expect(source.includes("*") || source.includes(":")).toBe(false);
      expect(seenSources.has(source), `Duplicate redirect source: ${source}`).toBe(false);
      seenSources.add(source);
    }

    // Cloudflare Workers Assets counts every rule after the first dynamic (* or :param) rule
    // against the 100-rule dynamic quota, so all static rules must precede all dynamic rules.
    const ruleLines = redirectLines
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith("#"));
    let seenDynamic = false;
    let staticRuleCount = 0;
    let dynamicRuleCount = 0;
    for (const rule of ruleLines) {
      const source = rule.split(/\s+/, 1)[0] ?? "";
      const isDynamic = source.includes("*") || source.includes(":");
      if (isDynamic) {
        seenDynamic = true;
        dynamicRuleCount += 1;
      } else {
        expect(seenDynamic, `Static rule must precede all dynamic rules: ${rule}`).toBe(false);
        staticRuleCount += 1;
      }
    }
    expect(staticRuleCount).toBeLessThanOrEqual(2000);
    expect(dynamicRuleCount).toBeLessThanOrEqual(100);
    expect(staticRuleCount + dynamicRuleCount).toBe(ruleLines.length);

    const llms = renderLlmsTxt();
    expect(llms).toContain("v1.3");
    expect(llms).toContain("11 Design Principles");
    expect(llms).toContain("superellipse(1.75)");
    expect(llms).toContain("superellipse(1.06)");
    expect(llms).toContain("`round`");
    expect(llms).toContain("https://tonenote.chendahuang.com/r/tone/start.md");
    expect(llms).toContain("https://tonenote.chendahuang.com/r/tone/retrieval-map.json");
    expect(llms).toContain("https://tonenote.chendahuang.com/r/tone/principles.json");
    expect(llms).toContain("https://tonenote.chendahuang.com/packs/tone/tokens/index.json");
    expect(llms).toContain("https://tonenote.chendahuang.com/packs/tone/styles/index.json");
    expect(llms).toContain("https://tonenote.chendahuang.com/r/tone/recipes/ai-chat.md");
    expect(llms).toContain("https://tonenote.chendahuang.com/r/tone/recipes/pricing.md");
    expect(llms).toContain("https://tonenote.chendahuang.com/r/tone/guides/multi-agent.md");
    expect(llms).toContain("tone.mjs plan");
    expect(llms).toContain("tone.mjs scaffold");
    expect(llms).toContain("tone.mjs tokens --slice");
    expect(llms).toContain("tone.mjs css --slice");
    expect(llms).toContain("tone.mjs audit --fix");
    expect(llms).toContain("tone.mjs handoff");
    expect(llms).toContain("~30 KB");
    expect(llms).not.toContain("~82 KB");
    expect(llms).toContain("https://tonenote.chendahuang.com/sitemap.xml");
    expect(llms).toContain("https://tonenote.chendahuang.com/en/comparisons");
    expect(llms).toContain("https://tonenote.chendahuang.com/en/comparisons/genui");
    expect(llms).toContain("https://tonenote.chendahuang.com/r/tone/comparisons.md");
    expect(llms).toContain("https://tonenote.chendahuang.com/r/tone/comparisons-genui.md");

    const systemsCatalog = JSON.parse(readFileSync(join(PUBLIC_DIR, "api/systems.json"), "utf-8"));
    const llmsFull = renderLlmsFullTxt(systemsCatalog);
    expect(llmsFull).toContain("v1.3");
    expect(llmsFull).toContain("11 Design Principles");
    expect(llmsFull).toContain("superellipse(1.75)");
    expect(llmsFull).toContain("superellipse(1.06)");
    expect(llmsFull).toContain("https://tonenote.chendahuang.com/r/tone/start.md");
    expect(llmsFull).toContain("https://tonenote.chendahuang.com/r/tone/retrieval-map.json");
    expect(llmsFull).toContain("https://tonenote.chendahuang.com/r/tone/principles.json");
    expect(llmsFull).toContain("https://tonenote.chendahuang.com/packs/tone/tokens/index.json");
    expect(llmsFull).toContain("https://tonenote.chendahuang.com/packs/tone/styles/index.json");
    expect(llmsFull).toContain("https://tonenote.chendahuang.com/r/tone/recipes/ai-chat.md");
    expect(llmsFull).toContain("https://tonenote.chendahuang.com/r/tone/recipes/pricing.md");
    expect(llmsFull).toContain("https://tonenote.chendahuang.com/r/tone/guides/multi-agent.md");
    expect(llmsFull).toContain("tone.mjs plan");
    expect(llmsFull).toContain("tone.mjs scaffold");
    expect(llmsFull).toContain("tone.mjs tokens --slice");
    expect(llmsFull).toContain("tone.mjs css --slice");
    expect(llmsFull).toContain("tone.mjs audit --fix");
    expect(llmsFull).toContain("tone.mjs handoff");
    expect(llmsFull).toContain("~30 KB");
    expect(llmsFull).not.toContain("~82 KB");
    expect(llmsFull).not.toContain("6 golden page recipes");
    expect(llmsFull).toContain("https://tonenote.chendahuang.com/sitemap.xml");

    const reviewMd = renderReviewSkillMd("https://tonenote.chendahuang.com");
    expect(reviewMd).toContain("tone.mjs handoff --to reviewer");
    expect(reviewMd).toContain("tone.mjs handoff --to ux");
    expect(reviewMd).toContain("tone.mjs handoff --validate-verdict");
    expect(reviewMd).toContain('"decision"');
    expect(reviewMd).toContain('"keep"');
    expect(reviewMd).toContain('"blockers"');
    expect(reviewMd).toContain("maxRounds: 2");
    expect(reviewMd).toContain("circuitBreaker.triggered: true");
    expect(reviewMd).toContain("audit src/ --fix --write");

    const samplePayload = "const toneToken = 'var(--tone-bg-surface)';\n".repeat(40);
    const encodedPayload = encodeDeflateB64Payload(samplePayload);
    expect(encodedPayload.startsWith("deflate-b64:")).toBe(true);
    expect(encodedPayload.length).toBeLessThan(samplePayload.length);
    const decodedPayload = inflateRawSync(
      Buffer.from(encodedPayload.slice("deflate-b64:".length), "base64")
    ).toString("utf-8");
    expect(decodedPayload).toBe(samplePayload);

    // 3. Component detail pages emit upgraded high-intent titles + SoftwareSourceCode + BreadcrumbList
    const enDatePicker = parseGraph("https://tonenote.chendahuang.com/en/components/date-picker");
    expect(enDatePicker.meta.title).toBe(
      "Date Picker — React 19, Base UI & Tailwind v4 Component | Tone UI"
    );
    expect(enDatePicker.graph.some((n) => n["@type"] === "BreadcrumbList")).toBe(true);
    const sourceCodeNode = enDatePicker.graph.find((n) => n["@type"] === "SoftwareSourceCode");
    expect(sourceCodeNode).toBeDefined();
    expect(sourceCodeNode?.license).toBe("https://opensource.org/licenses/MIT");
    expect(sourceCodeNode?.codeRepository).toBe("https://github.com/realchendahuang/tonenote");
    expect(sourceCodeNode?.programmingLanguage).toContain("TypeScript");
    expect(sourceCodeNode?.targetProduct).toBeDefined();

    const zhDatePicker = parseGraph("https://tonenote.chendahuang.com/zh/components/date-picker");
    expect(zhDatePicker.meta.title).toContain("React 19 & Base UI 组件 ｜ Tone UI");

    // 4. Guidelines topic & comparison pages emit TechArticle + BreadcrumbList + exact markdown alternates
    const enTokens = parseGraph("https://tonenote.chendahuang.com/en/guidelines/tokens");
    expect(enTokens.meta.title).toContain("Guidelines");
    expect(enTokens.graph.some((n) => n["@type"] === "BreadcrumbList")).toBe(true);
    const tokensArticle = enTokens.graph.find((n) => n["@type"] === "TechArticle");
    expect(tokensArticle).toBeDefined();
    expect(tokensArticle?.dateModified).toBeTruthy();
    expect(tokensArticle?.author).toBeDefined();
    expect(tokensArticle?.about).toBeDefined();

    const enComp = parseGraph("https://tonenote.chendahuang.com/en/comparisons");
    expect(enComp.meta.title).toBe(
      "Base UI vs Radix UI & shadcn/ui — React 19 Design System Comparison | Tone UI"
    );
    expect(enComp.meta.markdownAlternateUrl).toBe(
      "https://tonenote.chendahuang.com/r/tone/comparisons.md"
    );
    expect(enComp.graph.some((n) => n["@type"] === "TechArticle")).toBe(true);
    expect(enComp.graph.some((n) => n["@type"] === "BreadcrumbList")).toBe(true);

    const zhGenUi = parseGraph("https://tonenote.chendahuang.com/zh/comparisons/genui");
    expect(zhGenUi.meta.title).toBe(
      "OpenUI vs Google A2UI vs AG-UI vs json-render：生成式 UI 协议横评 ｜ Tone UI"
    );
    expect(zhGenUi.meta.markdownAlternateUrl).toBe(
      "https://tonenote.chendahuang.com/r/tone/comparisons-genui.md"
    );
    expect(zhGenUi.graph.some((n) => n["@type"] === "TechArticle")).toBe(true);
    expect(zhGenUi.graph.some((n) => n["@type"] === "BreadcrumbList")).toBe(true);

    // 5. Home and /ai emit linked @id graph (#org, #website, #webpage, #software), localized 10-locale FAQPage, and 3-step HowTo on /ai
    for (const url of [
      "https://tonenote.chendahuang.com/en",
      "https://tonenote.chendahuang.com/zh/ai",
      "https://tonenote.chendahuang.com/en/ai",
      "https://tonenote.chendahuang.com/ja",
      "https://tonenote.chendahuang.com/ar/ai",
    ]) {
      const { graph } = parseGraph(url);
      expect(graph.some((n) => n["@id"] === "https://tonenote.chendahuang.com/#org")).toBe(true);
      const website = graph.find((n) => n["@type"] === "WebSite");
      expect(website?.["@id"]).toBe("https://tonenote.chendahuang.com/#website");
      expect(website?.url).toBe("https://tonenote.chendahuang.com/");
      const webPage = graph.find((n) => n["@type"] === "WebPage");
      expect(webPage?.isPartOf).toEqual({ "@id": "https://tonenote.chendahuang.com/#website" });
      expect(graph.some((n) => n["@id"] === "https://tonenote.chendahuang.com/#software")).toBe(
        true
      );
      expect(graph.some((n) => n["@type"] === "BreadcrumbList")).toBe(true);
      expect(graph.some((n) => n["@type"] === "SoftwareApplication")).toBe(true);
      const faq = graph.find((n) => n["@type"] === "FAQPage") as
        | { mainEntity?: Array<{ name?: string; acceptedAnswer?: { text?: string } }> }
        | undefined;
      expect(faq).toBeDefined();
      expect(faq?.mainEntity?.length).toBeGreaterThanOrEqual(3);
      if (url.endsWith("/ja")) {
        expect(faq?.mainEntity?.[0]?.name).toMatch(/[\u3040-\u30FF]/);
        expect(faq?.mainEntity?.[0]?.name).not.toContain("What is Tone UI");
      }
      if (url.endsWith("/ar/ai")) {
        expect(faq?.mainEntity?.[0]?.name).toMatch(/[\u0600-\u06FF]/);
        expect(faq?.mainEntity?.[0]?.name).not.toContain("How do I use Tone UI");
      }
      if (url.endsWith("/en/ai")) {
        const howTo = graph.find((n) => n["@type"] === "HowTo") as { step?: unknown[] } | undefined;
        expect(howTo).toBeDefined();
        expect(howTo?.step).toHaveLength(3);
      }
    }

    // 6. Unique homepage titles, updated materials spec, social meta tags, clean 404 HTML, and skeleton guard
    const homeTitles = ACTIVE_SITE_LOCALES.map(
      (loc) => resolvePageMeta(new URL(`https://tonenote.chendahuang.com/${loc}`)).title
    );
    expect(new Set(homeTitles).size).toBe(ACTIVE_SITE_LOCALES.length);
    for (const loc of ACTIVE_SITE_LOCALES) {
      const matMeta = resolvePageMeta(
        new URL(`https://tonenote.chendahuang.com/${loc}/guidelines/materials`)
      );
      expect(matMeta.description).toContain(".tone-glass-floating");
      expect(matMeta.description).not.toContain(".tone-glass-media");
      expect(matMeta.description).not.toMatch(/4-stop|4 档|4 檔|磨砂|柔雾|frosted|tinted/i);
    }

    const templateHtml = readFileSync(join(ROOT, "apps/web/index.html"), "utf-8");
    const enAiRendered = injectPageMetaAndHtml(
      templateHtml,
      resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/ai")),
      "<main>ai</main>"
    );
    expect(enAiRendered.match(/property="og:locale:alternate"/g)).toHaveLength(9);
    expect(enAiRendered).toContain('<meta name="twitter:image:alt" content="Tone UI" />');

    const meta404 = resolvePageMeta(new URL("https://tonenote.chendahuang.com/404"));
    expect(meta404.status).toBe(404);
    expect(meta404.canonicalUrl).toBe("");
    expect(meta404.alternates).toEqual([]);
    expect(buildPageJsonLd(meta404)).toBe("");
    const html404 = injectPageMetaAndHtml(templateHtml, meta404, "<main>404</main>");
    expect(html404).not.toContain('rel="canonical"');
    expect(html404).not.toContain('property="og:url"');
    expect(html404).not.toContain("hreflang=");
    expect(html404).not.toContain('property="og:locale:alternate"');
    expect(html404).not.toContain('type="application/ld+json"');

    expect(FORBIDDEN_SKELETON_MARKERS).toContain("Loading block...");
    expect(FORBIDDEN_SKELETON_MARKERS).toContain("加载业务区块...");
  });

  it("provides native 10-locale SEO titles and descriptions for /ai, /showcase, /comparisons, /comparisons/genui, /components/$name, and all 24 /guidelines/$topic routes", () => {
    expect(ACTIVE_SITE_LOCALES).toHaveLength(10);
    const nonEnLocales = ACTIVE_SITE_LOCALES.filter((l) => l !== "en");
    const zhTwForbiddenSimplified =
      /(?:组件|默认|交互|屏幕|数据|代码|信息|支持|菜单|搜索|链接|优化|打印|光标|布局)/;

    // 1. Verify SYSTEM_TOPIC_SEO_I18N has exact 1:1 coverage with SYSTEM_TOPIC_SEO (24 topics)
    const seoSlugs = SYSTEM_TOPIC_SEO.map((t) => t.slug).sort();
    const i18nSlugs = Object.keys(SYSTEM_TOPIC_SEO_I18N).sort();
    expect(i18nSlugs).toEqual(seoSlugs);

    // 2. Verify /ai, /showcase, /comparisons, /comparisons/genui, and representative /components/$name routes across all 10 locales
    const coreSections = [
      "/patterns",
      "/ai",
      "/showcase",
      "/comparisons",
      "/comparisons/genui",
      "/components/button",
      "/components/dialog",
      "/components/data-table",
    ];
    for (const section of coreSections) {
      const enMeta = resolvePageMeta(new URL(`https://tonenote.chendahuang.com/en${section}`));
      const zhMeta = resolvePageMeta(new URL(`https://tonenote.chendahuang.com/zh${section}`));
      expect(enMeta.status).toBe(200);
      expect(enMeta.title.length).toBeGreaterThan(5);
      expect(enMeta.description.length).toBeGreaterThan(20);

      for (const locale of nonEnLocales) {
        const meta = resolvePageMeta(
          new URL(`https://tonenote.chendahuang.com/${locale}${section}`)
        );
        expect(meta.status, `${locale}${section} status`).toBe(200);
        expect(meta.title, `${locale}${section} fell back to English title`).not.toBe(enMeta.title);
        expect(meta.description, `${locale}${section} fell back to English description`).not.toBe(
          enMeta.description
        );
        if (locale === "zh-tw") {
          expect(meta.description, `zh-tw${section} fell back to zh description`).not.toBe(
            zhMeta.description
          );
          expect(meta.title).not.toMatch(zhTwForbiddenSimplified);
          expect(meta.description).not.toMatch(zhTwForbiddenSimplified);
        }
        if (locale === "ar") {
          expect(meta.dir).toBe("rtl");
          expect(meta.title).toMatch(/[\u0600-\u06FF]/);
          expect(meta.description).toMatch(/[\u0600-\u06FF]/);
        }
        if (locale === "ko") {
          expect(meta.title).toMatch(/[\uAC00-\uD7AF]/);
          expect(meta.description).toMatch(/[\uAC00-\uD7AF]/);
        }
        if (locale === "ja") {
          expect(meta.title).toMatch(/[\u3040-\u30FF\u4E00-\u9FFF]/);
          expect(meta.description).toMatch(/[\u3040-\u30FF\u4E00-\u9FFF]/);
        }
      }
    }

    // 3. Verify all 24 /guidelines/$topic routes across all 10 locales
    for (const topic of SYSTEM_TOPIC_SEO) {
      const enMeta = resolvePageMeta(
        new URL(`https://tonenote.chendahuang.com/en/guidelines/${topic.slug}`)
      );
      const zhMeta = resolvePageMeta(
        new URL(`https://tonenote.chendahuang.com/zh/guidelines/${topic.slug}`)
      );
      for (const locale of nonEnLocales) {
        const meta = resolvePageMeta(
          new URL(`https://tonenote.chendahuang.com/${locale}/guidelines/${topic.slug}`)
        );
        expect(meta.status, `${locale}/guidelines/${topic.slug} status`).toBe(200);
        expect(meta.title, `${locale}/guidelines/${topic.slug} title fell back to EN`).not.toBe(
          enMeta.title
        );
        expect(
          meta.description,
          `${locale}/guidelines/${topic.slug} description fell back to EN`
        ).not.toBe(enMeta.description);
        if (locale === "zh-tw") {
          expect(meta.title, `zh-tw/guidelines/${topic.slug} title fell back to ZH`).not.toBe(
            zhMeta.title
          );
          expect(
            meta.description,
            `zh-tw/guidelines/${topic.slug} description fell back to ZH`
          ).not.toBe(zhMeta.description);
          expect(meta.title).not.toMatch(zhTwForbiddenSimplified);
          expect(meta.description).not.toMatch(zhTwForbiddenSimplified);
        }
        if (locale === "ar") {
          expect(meta.dir).toBe("rtl");
          expect(meta.title).toMatch(/[\u0600-\u06FF]/);
          expect(meta.description).toMatch(/[\u0600-\u06FF]/);
        }
        if (locale === "ko") {
          expect(meta.title).toMatch(/[\uAC00-\uD7AF]/);
          expect(meta.description).toMatch(/[\uAC00-\uD7AF]/);
        }
        if (locale === "ja") {
          expect(meta.title).toMatch(/[\u3040-\u30FF\u4E00-\u9FFF]/);
          expect(meta.description).toMatch(/[\u3040-\u30FF\u4E00-\u9FFF]/);
        }
      }
    }
  });
});
