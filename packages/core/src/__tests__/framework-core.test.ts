// @vitest-environment happy-dom
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import * as esbuild from "esbuild";
import { describe, expect, it } from "vitest";
import {
  auditBrandComplianceRules,
  buildToneContractsBundle,
  formatToneNumber,
  getToneDensity,
  getToneMode,
  resolveToneMotionMode,
  resolveToneNavDirection,
  resolveToneTransition,
  setToneDensity,
  setToneFontSize,
  setToneMode,
  setToneMotionMode,
  setToneSurfaceMode,
  TONE_ACCENT_PRESETS,
  TONE_COMPONENT_CONTRACTS,
  TONE_DEFAULT_ACCENT,
  TONE_ENTER_TRANSITION,
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
} from "../index.ts";

const ROOT = resolve(import.meta.dirname, "../../../..");

describe("Framework-Agnostic Web Core (@tonenote/core/web)", () => {
  it("formats numbers, nav directions, motion modes, and DOM state without React/Vue", () => {
    expect(formatToneNumber(-12500, { locale: "zh", compact: true })).toBe("\u22121.3万");
    expect(formatToneNumber(null)).toBe("—");
    expect(resolveToneNavDirection("/zh/components", "/zh/components/button")).toBe("forward");
    expect(resolveToneNavDirection("/zh/components/button", "/zh/components")).toBe("back");
    expect(resolveToneNavDirection("/zh/components/button", "/zh/system")).toBe("sibling");

    setToneMode("dark");
    expect(getToneMode()).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    setToneMode("light");
    expect(getToneMode()).toBe("light");

    setToneDensity("compact");
    expect(getToneDensity()).toBe("compact");
    setToneDensity("default");
    expect(getToneDensity()).toBe("default");

    setToneMotionMode("instant");
    expect(resolveToneMotionMode()).toBe("instant");
    expect(resolveToneTransition(TONE_ENTER_TRANSITION, "instant")).toEqual(
      TONE_INSTANT_TRANSITION
    );
    expect(resolveToneTransition(TONE_ENTER_TRANSITION, "reduced")).toEqual(
      TONE_REDUCED_TRANSITION
    );
    setToneMotionMode("normal");
    setToneSurfaceMode("solid");
    expect(document.documentElement.getAttribute("data-tone-surface")).toBe("solid");
    setToneSurfaceMode("default");
    setToneFontSize("14");
    expect(document.documentElement.getAttribute("data-tone-font-size")).toBe("14");
    setToneFontSize("15");
  });

  it("audits .vue, .svelte, and .html snippets accurately while ignoring HTML comments", () => {
    const cleanVue = `
      <template>
        <!-- <span class="text-[10px] transition-all uppercase tracking-wider">commented out</span> -->
        <button class="tone-btn" data-variant="primary" data-size="md">Save changes</button>
      </template>
    `;
    const cleanResult = auditBrandComplianceRules({ slug: "tone", code: cleanVue });
    expect(cleanResult.passed).toBe(true);

    const badVue = `
      <template>
        <div :class="['transition-all', 'text-[10px]']">Broken</div>
      </template>
    `;
    const badVueResult = auditBrandComplianceRules({ slug: "tone", code: badVue });
    expect(badVueResult.passed).toBe(false);
    expect(badVueResult.violations.some((v) => v.ruleId === "TONE-001")).toBe(true);
    expect(badVueResult.violations.some((v) => v.ruleId === "TONE-009")).toBe(true);

    const badHtml = `<span class="text-xs uppercase tracking-wider">01 · BAD EYEBROW</span>`;
    const badHtmlResult = auditBrandComplianceRules({ slug: "tone", code: badHtml });
    expect(badHtmlResult.passed).toBe(false);
    expect(badHtmlResult.violations.some((v) => v.ruleId === "TONE-009")).toBe(true);
  });

  it("enforces single-source default Accent parity across tokens.css, shadcn-theme.css, theme-engine, and pack.json", () => {
    const terracotta = TONE_ACCENT_PRESETS.find((p) => p.id === TONE_DEFAULT_ACCENT.id);
    expect(terracotta).toBeDefined();
    expect(terracotta?.calibrated.light.accent.toLowerCase()).toBe(TONE_DEFAULT_ACCENT.light);
    expect(terracotta?.calibrated.dark.accent.toLowerCase()).toBe(TONE_DEFAULT_ACCENT.dark);

    const tokensCss = readFileSync(join(ROOT, "apps/web/public/packs/tone/tokens.css"), "utf-8");
    expect(tokensCss).toContain(`--tone-accent: ${TONE_DEFAULT_ACCENT.light};`);
    expect(tokensCss).toContain(`--tone-accent: ${TONE_DEFAULT_ACCENT.dark};`);

    const shadcnCss = readFileSync(
      join(ROOT, "apps/web/public/packs/tone/shadcn-theme.css"),
      "utf-8"
    );
    expect(shadcnCss).toContain(`--primary: ${TONE_DEFAULT_ACCENT.light};`);
    expect(shadcnCss).toContain(`--accent: ${TONE_DEFAULT_ACCENT.dark};`);

    const packJson = JSON.parse(
      readFileSync(join(ROOT, "apps/web/public/packs/tone/pack.json"), "utf-8")
    ) as { swatches: Array<{ hex: string }> };
    const swatchHexes = packJson.swatches.map((s) => s.hex.toLowerCase());
    expect(swatchHexes).toContain(TONE_DEFAULT_ACCENT.light);
    expect(swatchHexes).toContain(TONE_DEFAULT_ACCENT.dark);
  });

  it("ensures every component contract part class is covered in compiled tone.css", () => {
    const toneCss = readFileSync(join(ROOT, "apps/web/public/packs/tone/tone.css"), "utf-8");
    expect(toneCss).toContain("@layer tone.tokens, tone.base, tone.components, tone.utilities;");
    expect(toneCss).toMatch(/@layer\s+tone\.tokens\s*\{/);
    expect(toneCss).toMatch(/:root\s*\{\s*color-scheme:\s*light;/);
    expect(esbuild.transformSync(toneCss, { loader: "css" }).warnings).toEqual([]);

    const toneMinCss = readFileSync(join(ROOT, "apps/web/public/packs/tone/tone.min.css"), "utf-8");
    expect(esbuild.transformSync(toneMinCss, { loader: "css" }).warnings).toEqual([]);

    const vueBase = JSON.parse(
      readFileSync(join(ROOT, "apps/web/public/r/tone-vue/base.json"), "utf-8")
    ) as { files: Array<{ path: string; content: string }> };
    const vueToneCss = vueBase.files.find((f) => f.path === "styles/tone.css")?.content ?? "";
    expect(vueToneCss).toMatch(/@layer\s+tone\.tokens\s*\{/);
    expect(vueToneCss).toMatch(/:root\s*\{\s*color-scheme:\s*light;/);
    expect(esbuild.transformSync(vueToneCss, { loader: "css" }).warnings).toEqual([]);

    const bundle = buildToneContractsBundle();
    expect(bundle.count).toBeGreaterThanOrEqual(30);

    for (const contract of Object.values(TONE_COMPONENT_CONTRACTS)) {
      expect(toneCss, `missing rootClass ${contract.rootClass} for ${contract.name}`).toContain(
        contract.rootClass
      );
      for (const part of contract.parts) {
        expect(toneCss, `missing part class ${part.className} for ${contract.name}`).toContain(
          part.className
        );
      }
    }
  });

  it("forbids React/Vue/Svelte framework imports in pure core packages", () => {
    const pureDirs = [
      join(ROOT, "packages/core/src"),
      join(ROOT, "packages/tokens/src"),
      join(ROOT, "packages/vanilla/src"),
    ];
    const forbidden =
      /from\s+["'](?:react|react-dom|vue|svelte|@base-ui\/react|motion\/react|lucide-react)["']/;

    const collect = (dir: string): string[] => {
      if (!existsSync(dir)) return [];
      const out: string[] = [];
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === "__tests__" || entry.name === "generated") continue;
        const full = join(dir, entry.name);
        if (entry.isDirectory()) out.push(...collect(full));
        else if (/\.(?:ts|mts|js|mjs)$/.test(entry.name)) out.push(full);
      }
      return out;
    };

    for (const dir of pureDirs) {
      for (const file of collect(dir)) {
        const src = readFileSync(file, "utf-8");
        expect(forbidden.test(src), `framework import leaked into ${file}`).toBe(false);
      }
    }
  });
});
