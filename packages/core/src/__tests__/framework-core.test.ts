// @vitest-environment happy-dom
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import * as esbuild from "esbuild";
import { describe, expect, it } from "vitest";
import { parse as parseVueSfc } from "vue/compiler-sfc";
import {
  auditBrandComplianceRules,
  buildToneContractsBundle,
  exportArkUI,
  exportFlutter,
  exportReactNative,
  formatToneNumber,
  getToneDensity,
  getToneFontSize,
  getToneFontWeight,
  getToneMode,
  getToneRadius,
  resolveToneMotionMode,
  resolveToneNavDirection,
  resolveToneTransition,
  setToneDensity,
  setToneFontSize,
  setToneFontWeight,
  setToneMode,
  setToneMotionMode,
  setToneRadius,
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
    setToneFontSize("12");
    expect(getToneFontSize()).toBe("12");
    expect(document.documentElement.getAttribute("data-tone-font-size")).toBe("12");
    setToneFontSize("20");
    expect(getToneFontSize()).toBe("20");
    expect(document.documentElement.getAttribute("data-tone-font-size")).toBe("20");
    setToneFontSize("15");
    expect(getToneFontSize()).toBe("15");
    expect(document.documentElement.getAttribute("data-tone-font-size")).toBeNull();
    setToneFontWeight("light");
    expect(getToneFontWeight()).toBe("light");
    expect(document.documentElement.getAttribute("data-tone-font-weight")).toBe("light");
    setToneFontWeight("bold");
    expect(getToneFontWeight()).toBe("bold");
    expect(document.documentElement.getAttribute("data-tone-font-weight")).toBe("bold");
    setToneFontWeight("normal");
    expect(getToneFontWeight()).toBe("normal");
    expect(document.documentElement.getAttribute("data-tone-font-weight")).toBeNull();
    setToneRadius("none");
    expect(getToneRadius()).toBe("none");
    expect(document.documentElement.getAttribute("data-tone-radius")).toBe("none");
    setToneRadius("full");
    expect(getToneRadius()).toBe("full");
    expect(document.documentElement.getAttribute("data-tone-radius")).toBe("full");
    setToneRadius("md");
    expect(getToneRadius()).toBe("md");
    expect(document.documentElement.getAttribute("data-tone-radius")).toBeNull();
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
    const shadcnDarkBlock = shadcnCss.match(/\.dark\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
    expect(shadcnDarkBlock).toContain("--accent: #222225;");
    expect(shadcnDarkBlock).toContain("--sidebar-accent: #222225;");
    expect(shadcnDarkBlock).not.toContain(`--accent: ${TONE_DEFAULT_ACCENT.dark};`);

    const tailwindCss = readFileSync(
      join(ROOT, "apps/web/public/packs/tone/tailwind-v4.css"),
      "utf-8"
    );
    expect(tailwindCss).toContain("--color-brand-accent: #f4f4f5;");
    expect(tailwindCss).toContain("--color-brand-accent: #222225;");
    expect(tailwindCss).not.toContain("--color-brand-accent: #fafafa;");

    const terracottaTheme = JSON.parse(
      readFileSync(join(ROOT, "apps/web/public/r/tone/themes/terracotta.json"), "utf-8")
    ) as {
      cssVars: {
        light: Record<string, string>;
        dark: Record<string, string>;
      };
      docs: string;
    };
    expect(terracottaTheme.cssVars.light.accent).toBe("#f9f9f8");
    expect(terracottaTheme.cssVars.dark.accent).toBe("#232221");
    expect(terracottaTheme.cssVars.light["brand-accent"]).toBe("#cc3a1d");
    expect(terracottaTheme.cssVars.dark["brand-accent"]).toBe("#c43519");
    expect(terracottaTheme.docs).toContain("layer(components)");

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
    ) as { docs: string; files: Array<{ path: string; content: string }> };
    const vueToneCss = vueBase.files.find((f) => f.path === "styles/tone.css")?.content ?? "";
    const vueTwBridge =
      vueBase.files.find((f) => f.path === "styles/tone-tailwind.css")?.content ?? "";
    expect(vueToneCss).toMatch(/@layer\s+tone\.tokens\s*\{/);
    expect(vueToneCss).toMatch(/:root\s*\{\s*color-scheme:\s*light;/);
    expect(esbuild.transformSync(vueToneCss, { loader: "css" }).warnings).toEqual([]);
    expect(vueTwBridge).toContain("@theme inline");
    expect(esbuild.transformSync(vueTwBridge, { loader: "css" }).warnings).toEqual([]);
    expect(vueBase.docs).toContain("layer(components)");

    // Official Nuxt OG Image (Takumi) & Vue GenUI registry items parse cleanly
    const vueOg = JSON.parse(
      readFileSync(join(ROOT, "apps/web/public/r/tone-vue/og-image.json"), "utf-8")
    ) as { files: Array<{ path: string; content: string }> };
    const ogSfc =
      vueOg.files.find((f) => f.path === "components/OgImage/ToneOgCard.takumi.vue")?.content ?? "";
    const parsedOg = parseVueSfc(ogSfc, { filename: "ToneOgCard.takumi.vue" });
    expect(parsedOg.errors).toEqual([]);
    expect(ogSfc).toContain("#101010");
    expect(ogSfc).toContain("#fdfdfc");
    expect(ogSfc).toContain("Noto Sans SC");

    const vueGenui = JSON.parse(
      readFileSync(join(ROOT, "apps/web/public/r/tone-vue/genui.json"), "utf-8")
    ) as { registryDependencies: string[]; files: Array<{ path: string; content: string }> };
    expect(vueGenui.files.length).toBeGreaterThanOrEqual(14);
    expect(vueGenui.registryDependencies.length).toBeGreaterThanOrEqual(38);
    for (const f of vueGenui.files) {
      expect(f.content).not.toContain("../../../json-render/");
      if (f.path.endsWith(".vue")) {
        expect(parseVueSfc(f.content, { filename: f.path }).errors).toEqual([]);
      }
    }

    // TonePopover.vue uses CSSProperties instead of strict-incompatible Record<string, string>
    const popoverSfc = readFileSync(
      join(ROOT, "packages/vue/src/components/TonePopover.vue"),
      "utf-8"
    );
    expect(popoverSfc).toContain("computed<CSSProperties>");

    // Non-default CJK font presets pin --tone-font-sans / --tone-font-display ahead of MiSans
    for (const presetFile of ["fonts-harmony.json", "fonts-oppo.json", "fonts-system.json"]) {
      const doc = JSON.parse(
        readFileSync(join(ROOT, "apps/web/public/r/tone", presetFile), "utf-8")
      ) as { files: Array<{ path: string; content: string }> };
      const css = doc.files[0]?.content ?? "";
      expect(css, `${presetFile} must override --tone-font-sans`).toContain("--tone-font-sans:");
      expect(css, `${presetFile} must override --tone-font-display`).toContain(
        "--tone-font-display:"
      );
      expect(esbuild.transformSync(css, { loader: "css" }).warnings).toEqual([]);
    }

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

  it("exports zero-drift Flutter, React Native, HarmonyOS ArkUI tokens, docs CSS bridges, and Next.js Satori OG card", () => {
    const tokensCss = readFileSync(join(ROOT, "apps/web/public/packs/tone/tokens.css"), "utf-8");

    const dart = exportFlutter(tokensCss, { name: "Tone UI" });
    expect(dart).toContain("abstract final class ToneLightColors");
    expect(dart).toContain("abstract final class ToneDarkColors");
    expect(dart).toContain("class ToneColorsExtension extends ThemeExtension<ToneColorsExtension>");
    expect(dart).toContain("Color(0xFFFFFFFF)");
    expect(dart).toContain("Color(0xFF0A0A0B)");
    expect(dart).toContain("ContinuousRectangleBorder");
    expect(dart).not.toContain("undefined");
    expect(dart).not.toContain("NaN");

    const rn = exportReactNative(tokensCss, { name: "Tone UI" });
    expect(rn).toContain('bg: "#ffffff"');
    expect(rn).toContain('bg: "#0a0a0b"');
    expect(rn).toContain("toneNativeWindVars");
    expect(rn).toContain("getToneTheme");
    expect(rn).toContain('borderCurve: "continuous"');
    expect(rn).not.toContain("undefined");
    expect(rn).not.toContain("NaN");
    expect(esbuild.transformSync(rn, { loader: "ts" }).warnings).toEqual([]);

    const ark = exportArkUI(tokensCss, { name: "Tone UI" });
    expect(ark).toContain("export interface ToneArkColorPalette");
    expect(ark).toContain("bg: '#FFFFFF'");
    expect(ark).toContain("bg: '#0A0A0B'");
    expect(ark).toContain("HarmonyOS Sans");
    expect(ark).not.toContain("undefined");
    expect(ark).not.toContain("NaN");

    for (const bridge of ["vitepress.css", "starlight.css", "fumadocs.css"] as const) {
      const css = readFileSync(join(ROOT, "apps/web/public/packs/tone/bridges", bridge), "utf-8");
      expect(esbuild.transformSync(css, { loader: "css" }).warnings).toEqual([]);
      expect(css, `${bridge} must not hardcode hex or rgb values`).not.toMatch(
        /#[0-9a-fA-F]{3,8}\b|\brgba?\s*\(/i
      );
      expect(css, `${bridge} must consume semantic --tone-* tokens`).toContain("var(--tone-");
    }

    const nextOg = JSON.parse(
      readFileSync(join(ROOT, "apps/web/public/r/tone/og-image.json"), "utf-8")
    ) as { files: Array<{ path: string; content: string }> };
    const ogTsx = nextOg.files.find((f) => f.path === "components/tone/og-card.tsx")?.content ?? "";
    expect(ogTsx).not.toMatch(/^["']use client["'];/);
    expect(ogTsx).toContain("TONE_OG_DIMENSIONS");
    expect(ogTsx).toContain("#101010");
    expect(ogTsx).toContain("#fdfdfc");
    expect(esbuild.transformSync(ogTsx, { loader: "tsx", jsx: "automatic" }).warnings).toEqual([]);
  });
});
