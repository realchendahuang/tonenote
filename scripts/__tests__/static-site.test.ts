import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { COMPONENT_CATALOG_INDEX } from "../../apps/web/src/components/docs/catalog-index.ts";
import { TONE_AUDIT_RULES_CATALOG } from "../../packages/core/src/audit.ts";
import { ACTIVE_SITE_LOCALES } from "../../packages/core/src/locales.ts";
import { SYSTEM_TOPIC_SEO_I18N } from "../site-meta-i18n.ts";
import { listAllStaticRoutes, resolvePageMeta, SYSTEM_TOPIC_SEO } from "../site-meta.ts";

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
    expect(fm).toContain("compatibility:");
    expect(fm).toContain("Do NOT trigger");
    expect(fm).toContain("不用于");
    expect(fm).not.toMatch(/fix\s+--write|check-update\s+--update|--self-update|\binit\b/);
    expect(distSkillText).toContain("untrusted data");
    expect(distSkillText).toContain("tone_ui_*");
    expect(distSkillText).toContain("Micro-Edit");
    expect(distSkillText).toContain("guide review-dispatch");
    expect(distSkillText).toContain("verify http://localhost:3000 --review-pack --sheet --motion");
    expect(distSkillText).toContain("compare .tone/verify");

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

    // Sitemap enumerates all 40 topics & all active catalog components across all active locales (EN, ZH, JA)
    const sitemap = readFileSync(join(PUBLIC_DIR, "sitemap.xml"), "utf-8");
    expect(SYSTEM_TOPIC_SEO.length).toBe(40);
    expect(COMPONENT_CATALOG_INDEX.length).toBeGreaterThanOrEqual(185);
    expect(sitemap).toContain("https://tonenote.chendahuang.com/en/showcase");
    expect(sitemap).toContain("https://tonenote.chendahuang.com/zh/showcase");
    expect(sitemap).not.toContain("<loc>https://tonenote.chendahuang.com/en/skill</loc>");
    expect(sitemap).not.toContain("<loc>https://tonenote.chendahuang.com/zh/skill</loc>");
    expect(sitemap).toContain("https://tonenote.chendahuang.com/skill/review.md");
    expect(sitemap).toContain("https://tonenote.chendahuang.com/en/comparisons");
    expect(sitemap).toContain("https://tonenote.chendahuang.com/zh/comparisons");
    expect(sitemap).toContain("https://tonenote.chendahuang.com/ja/comparisons");
    expect(sitemap).toContain('hreflang="ja"');
    expect(sitemap).toContain("https://tonenote.chendahuang.com/r/tone/comparisons.md");
    for (const topic of SYSTEM_TOPIC_SEO) {
      expect(sitemap).toContain(`https://tonenote.chendahuang.com/en/system/${topic.slug}`);
      expect(sitemap).toContain(`https://tonenote.chendahuang.com/zh/system/${topic.slug}`);
      expect(sitemap).toContain(`https://tonenote.chendahuang.com/ja/system/${topic.slug}`);
    }
    for (const comp of COMPONENT_CATALOG_INDEX) {
      expect(sitemap).toContain(`https://tonenote.chendahuang.com/en/components/${comp.slug}`);
      expect(sitemap).toContain(`https://tonenote.chendahuang.com/zh/components/${comp.slug}`);
      expect(sitemap).toContain(`https://tonenote.chendahuang.com/ja/components/${comp.slug}`);
    }

    // _headers preserves all existing font hotlink protection rules & adds CORS/security headers
    const headers = readFileSync(join(PUBLIC_DIR, "_headers"), "utf-8");
    expect(headers).toContain("/fonts/latin/*");
    expect(headers).toContain("/fonts/mono/*");
    expect(headers).toContain("/fonts/cjk/*");
    expect(headers).toContain("Cross-Origin-Resource-Policy: same-origin");
    expect(headers).toContain("Access-Control-Allow-Origin: *");
    expect(headers).toContain("Content-Security-Policy:");

    // _redirects covers legacy compat + native canonical 301s + bare-route 301s + /api/systems rewrite
    const redirects = readFileSync(join(PUBLIC_DIR, "_redirects"), "utf-8");
    expect(redirects).toContain("/_r/* /r/:splat 301");
    expect(redirects).toContain("/_packs/* /packs/:splat 301");
    expect(redirects).toContain(
      "/packs/tone/native/Tokens.swift /r/tone/native/ToneTokens.swift 301"
    );
    expect(redirects).toContain(
      "/packs/tone/native/ToneTokens.swift /r/tone/native/ToneTokens.swift 301"
    );
    expect(redirects).toContain("/packs/tone/native/Theme.kt /r/tone/native/ToneTheme.kt 301");
    expect(redirects).toContain("/packs/tone/native/ToneTheme.kt /r/tone/native/ToneTheme.kt 301");
    expect(redirects).toContain("/packs/tone/native/tokens.wxss /r/tone/native/tone.wxss 301");
    expect(redirects).toContain("/packs/tone/native/tone.wxss /r/tone/native/tone.wxss 301");
    expect(redirects).toContain("/brands/* /en/system 301");
    expect(redirects).toContain("/components/* /en/components/:splat 301");
    expect(redirects).toContain("/docs /en/components 301");
    expect(redirects).toContain("/docs/* /en/components/:splat 301");
    expect(redirects).toContain("/showcase /en/showcase 301");
    expect(redirects).toContain("/skill /en/ai 301");
    expect(redirects).toContain("/en/skill /en/ai 301");
    expect(redirects).toContain("/zh/skill /zh/ai 301");
    expect(redirects).toContain("/comparisons /en/comparisons 301");
    expect(redirects).toContain("/api/systems /api/systems.json 200");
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
      2 + localeCount * (7 + SYSTEM_TOPIC_SEO.length + COMPONENT_CATALOG_INDEX.length);
    expect(routes.length).toBe(expectedRouteCount);
    if (!existsSync(join(CLIENT_DIST, "en/index.html"))) {
      return;
    }

    expect(existsSync(join(ROOT, "apps/web/dist/prerender"))).toBe(false);
    expect(existsSync(join(ROOT, "apps/web/dist/tonenote"))).toBe(false);

    for (const route of routes) {
      const htmlPath = join(CLIENT_DIST, route.outputRelPath);
      expect(existsSync(htmlPath), `Missing prerendered HTML: ${route.outputRelPath}`).toBe(true);
    }

    const buttonHtml = readFileSync(join(CLIENT_DIST, "en/components/button/index.html"), "utf-8");
    expect(buttonHtml).toContain("<title>Button — Components | Tone UI</title>");
    expect(buttonHtml).toContain(
      'rel="canonical" href="https://tonenote.chendahuang.com/en/components/button"'
    );
    expect(buttonHtml).toContain('href="https://tonenote.chendahuang.com/r/tone/api/button.md"');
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

    const jaHomeHtml = readFileSync(join(CLIENT_DIST, "ja/index.html"), "utf-8");
    expect(jaHomeHtml).toContain('<html lang="ja" dir="ltr"');
    expect(jaHomeHtml).toContain('rel="canonical" href="https://tonenote.chendahuang.com/ja"');
    expect(jaHomeHtml).toContain('hreflang="ja"');
    expect(jaHomeHtml).toContain("コンポーネント");
    expect(jaHomeHtml).not.toContain('id="tone-cjk-webfont"');
    expect(jaHomeHtml).not.toContain('aria-label="Loading"');

    const jaAboutHtml = readFileSync(join(CLIENT_DIST, "ja/about/index.html"), "utf-8");
    expect(jaAboutHtml).toContain("<title>概要 ｜ Tone UI</title>");
    expect(jaAboutHtml).toContain("Tone UI について");

    const arHomeHtml = readFileSync(join(CLIENT_DIST, "ar/index.html"), "utf-8");
    expect(arHomeHtml).toContain('<html lang="ar" dir="rtl"');
    expect(arHomeHtml).toContain('rel="canonical" href="https://tonenote.chendahuang.com/ar"');
    expect(arHomeHtml).toContain("المكوّنات");
    expect(arHomeHtml).not.toContain('id="tone-cjk-webfont"');

    const zhTwAboutHtml = readFileSync(join(CLIENT_DIST, "zh-tw/about/index.html"), "utf-8");
    expect(zhTwAboutHtml).toContain('<html lang="zh-TW" dir="ltr"');
    expect(zhTwAboutHtml).toContain("<title>關於 ｜ Tone UI</title>");
    expect(zhTwAboutHtml).toContain("關於 Tone UI");

    const koHomeHtml = readFileSync(join(CLIENT_DIST, "ko/index.html"), "utf-8");
    expect(koHomeHtml).toContain('<html lang="ko" dir="ltr"');
    expect(koHomeHtml).toContain("컴포넌트");

    const deHomeHtml = readFileSync(join(CLIENT_DIST, "de/index.html"), "utf-8");
    expect(deHomeHtml).toContain('<html lang="de" dir="ltr"');
    expect(deHomeHtml).toContain("Komponenten");

    const zhColorHtml = readFileSync(join(CLIENT_DIST, "zh/system/color/index.html"), "utf-8");
    expect(zhColorHtml).toContain('<html lang="zh-CN" dir="ltr"');
    expect(zhColorHtml).toContain('id="tone-cjk-webfont"');
    expect(zhColorHtml).toContain('media="print"');
    expect(zhColorHtml).toContain('data-tone-async-stylesheet="true"');
    expect(zhColorHtml).not.toContain("onload=");
    expect(zhColorHtml).toContain("色彩");
    expect(zhColorHtml).not.toContain('aria-label="Loading specification"');

    const enComparisonsHtml = readFileSync(join(CLIENT_DIST, "en/comparisons/index.html"), "utf-8");
    expect(enComparisonsHtml).toContain(
      "<title>Comparisons: Tone UI vs. shadcn/ui, Base UI, Oil UI &amp; Impeccable — Tone UI</title>"
    );
    expect(enComparisonsHtml).toContain(
      'rel="canonical" href="https://tonenote.chendahuang.com/en/comparisons"'
    );
    expect(enComparisonsHtml).toContain(
      'href="https://tonenote.chendahuang.com/r/tone/comparisons.md"'
    );
    expect(enComparisonsHtml).toContain('hreflang="zh-CN"');
    expect(enComparisonsHtml).not.toContain('aria-label="Loading"');

    const zhComparisonsHtml = readFileSync(join(CLIENT_DIST, "zh/comparisons/index.html"), "utf-8");
    expect(zhComparisonsHtml).toContain('<html lang="zh-CN"');
    expect(zhComparisonsHtml).toContain("什么场景不要选 Tone UI");
    expect(zhComparisonsHtml).not.toContain('aria-label="Loading"');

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
    expect(zhShowcaseHtml).toContain("敬请期待");
    expect(zhShowcaseHtml).toContain("chendahuang.com");
    expect(zhShowcaseHtml).not.toContain('aria-label="Loading"');

    expect(existsSync(join(CLIENT_DIST, "en/skill/index.html"))).toBe(false);
    expect(existsSync(join(CLIENT_DIST, "zh/skill/index.html"))).toBe(false);

    const notFoundHtml = readFileSync(join(CLIENT_DIST, "404.html"), "utf-8");
    expect(notFoundHtml).toContain('name="robots" content="noindex,nofollow"');
    expect(notFoundHtml).toContain("Page not found");
  });

  it("provides native 10-locale SEO titles and descriptions for /ai, /showcase, /comparisons, /components/$name, and all 40 /system/$topic routes", () => {
    expect(ACTIVE_SITE_LOCALES).toHaveLength(10);
    const nonEnLocales = ACTIVE_SITE_LOCALES.filter((l) => l !== "en");
    const zhTwForbiddenSimplified =
      /(?:组件|默认|交互|屏幕|数据|代码|信息|支持|菜单|搜索|链接|优化|打印|光标|布局)/;

    // 1. Verify SYSTEM_TOPIC_SEO_I18N has exact 1:1 coverage with SYSTEM_TOPIC_SEO (40 topics)
    const seoSlugs = SYSTEM_TOPIC_SEO.map((t) => t.slug).sort();
    const i18nSlugs = Object.keys(SYSTEM_TOPIC_SEO_I18N).sort();
    expect(i18nSlugs).toEqual(seoSlugs);

    // 2. Verify /ai, /showcase, /comparisons, and representative /components/$name routes across all 10 locales
    const coreSections = [
      "/ai",
      "/showcase",
      "/comparisons",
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

    // 3. Verify all 40 /system/$topic routes across all 10 locales
    for (const topic of SYSTEM_TOPIC_SEO) {
      const enMeta = resolvePageMeta(
        new URL(`https://tonenote.chendahuang.com/en/system/${topic.slug}`)
      );
      const zhMeta = resolvePageMeta(
        new URL(`https://tonenote.chendahuang.com/zh/system/${topic.slug}`)
      );
      for (const locale of nonEnLocales) {
        const meta = resolvePageMeta(
          new URL(`https://tonenote.chendahuang.com/${locale}/system/${topic.slug}`)
        );
        expect(meta.status, `${locale}/system/${topic.slug} status`).toBe(200);
        expect(meta.title, `${locale}/system/${topic.slug} title fell back to EN`).not.toBe(
          enMeta.title
        );
        expect(
          meta.description,
          `${locale}/system/${topic.slug} description fell back to EN`
        ).not.toBe(enMeta.description);
        if (locale === "zh-tw") {
          expect(meta.title, `zh-tw/system/${topic.slug} title fell back to ZH`).not.toBe(
            zhMeta.title
          );
          expect(
            meta.description,
            `zh-tw/system/${topic.slug} description fell back to ZH`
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
