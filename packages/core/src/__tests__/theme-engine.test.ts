import { describe, expect, it } from "vitest";
import { validateToneTokenSchema } from "../../../tokens/src/index.ts";
import { computeConcentricRadius, getAppleSquirclePath } from "../squircle.ts";
import {
  deriveToneOklchTheme,
  hexToOklch,
  oklchToHex,
  TONE_ACCENT_PRESETS,
  TONE_ALL_ACCENT_PRESETS,
  TONE_CANVAS_PRESETS,
  TONE_FONT_PRESETS,
  TONE_FONT_SIZES,
  TONE_FONT_WEIGHT_IDS,
  TONE_PALETTE_FAMILIES,
  TONE_RADIUS_IDS,
  TONE_RADIUS_PRESETS,
  TONE_THEME_ARCHETYPES,
} from "../theme-engine.ts";

describe("Tone UI OKLCH Theme Engine", () => {
  it("round-trips representative sRGB colors through OKLCH cleanly", () => {
    for (const hex of ["#1d6fff", "#d95d39", "#15805b", "#5b4ce6", "#d62849", "#18181b"]) {
      const ok = hexToOklch(hex);
      const back = oklchToHex(ok.l, ok.c, ok.h);
      expect(back).toMatch(/^#[0-9a-f]{6}$/);
      // Round-trip error stays within 2 RGB levels per channel
      const r1 = parseInt(hex.slice(1, 3), 16);
      const g1 = parseInt(hex.slice(3, 5), 16);
      const b1 = parseInt(hex.slice(5, 7), 16);
      const r2 = parseInt(back.slice(1, 3), 16);
      const g2 = parseInt(back.slice(3, 5), 16);
      const b2 = parseInt(back.slice(5, 7), 16);
      expect(Math.abs(r1 - r2)).toBeLessThanOrEqual(2);
      expect(Math.abs(g1 - g2)).toBeLessThanOrEqual(2);
      expect(Math.abs(b1 - b2)).toBeLessThanOrEqual(2);
    }
  });

  it("guarantees WCAG 2.1 contrast across all 6 open-source palette families (82 presets) & 4 canvas grounds", () => {
    expect(TONE_ACCENT_PRESETS).toHaveLength(6);
    expect(TONE_PALETTE_FAMILIES).toHaveLength(6);
    expect(TONE_ALL_ACCENT_PRESETS).toHaveLength(82);
    expect(TONE_CANVAS_PRESETS).toHaveLength(4);
    for (const preset of TONE_ALL_ACCENT_PRESETS) {
      const theme = deriveToneOklchTheme({ accent: preset.id });
      expect(theme.presetId).toBe(preset.id);
      // Solid controls pass WCAG 2.1 UI / AA Large (>= 3.0:1); Ink text passes AA Normal (>= 4.5:1)
      expect(theme.wcag.lightSolid.passesAALarge).toBe(true);
      expect(theme.wcag.lightInk.passesAA).toBe(true);
      expect(theme.wcag.darkSolid.passesAALarge).toBe(true);
      expect(theme.wcag.darkInk.passesAA).toBe(true);
      // Checked switch thumbs stay crisp white on every chromatic track and only invert on dark monochrome tracks
      expect(theme.lightVars["--tone-switch-thumb-checked"]).toBe("#ffffff");
      expect(theme.darkVars["--tone-switch-thumb-checked"]).toBe(
        preset.isMono ? "#0a0a0b" : "#ffffff"
      );
    }
    // Spot-check vivid presets that previously collapsed to black thumbs/foregrounds
    const appleCyan = deriveToneOklchTheme({ accent: "apple-cyan" });
    expect(appleCyan.lightVars["--tone-switch-thumb-checked"]).toBe("#ffffff");
    expect(appleCyan.darkVars["--tone-switch-thumb-checked"]).toBe("#ffffff");
    const appleBlue = deriveToneOklchTheme({ accent: "apple-blue" });
    expect(appleBlue.lightVars["--tone-ink-on-accent"]).toBe("#ffffff");
    expect(appleBlue.darkVars["--tone-ink-on-accent"]).toBe("#ffffff");
    expect(appleBlue.lightVars["--tone-switch-thumb-checked"]).toBe("#ffffff");
    const obsidian = deriveToneOklchTheme({ accent: "obsidian" });
    expect(obsidian.lightVars["--tone-switch-thumb-checked"]).toBe("#ffffff");
    expect(obsidian.darkVars["--tone-switch-thumb-checked"]).toBe("#0a0a0b");
    for (const canvas of TONE_CANVAS_PRESETS) {
      const themed = deriveToneOklchTheme({ accent: "cobalt", canvas: canvas.id });
      const expectedLightPopover = canvas.light.popover ?? canvas.light.surface;
      const expectedLightInput = canvas.light.input ?? canvas.light.surface;
      const expectedDarkPopover = canvas.dark.popover ?? canvas.dark.surface;
      const expectedDarkInput = canvas.dark.input ?? canvas.dark.subtle;
      expect(themed.canvasId).toBe(canvas.id);
      expect(themed.lightVars["--tone-bg"]).toBe(canvas.light.bg);
      expect(themed.lightVars["--tone-bg-sidebar"]).toBe(canvas.light.subtle);
      expect(themed.lightVars["--tone-ink"]).toBe(canvas.light.ink);
      expect(themed.lightVars["--tone-bg-popover"]).toBe(expectedLightPopover);
      expect(themed.lightVars["--tone-bg-input"]).toBe(expectedLightInput);
      expect(themed.lightVars["--tone-border-control"]).toBe(canvas.light.borderControl);
      expect(themed.lightVars["--tone-glass-bar-bg"]).toMatch(/^rgba\(\d+, \d+, \d+, 0\.84\)$/);
      expect(themed.darkVars["--tone-bg"]).toBe(canvas.dark.bg);
      expect(themed.darkVars["--tone-bg-sidebar"]).toBe(canvas.dark.subtle);
      expect(themed.darkVars["--tone-bg-elevated"]).toBe(canvas.dark.stage);
      expect(themed.darkVars["--tone-ink"]).toBe(canvas.dark.ink);
      expect(themed.darkVars["--tone-bg-popover"]).toBe(expectedDarkPopover);
      expect(themed.darkVars["--tone-bg-input"]).toBe(expectedDarkInput);
      expect(themed.darkVars["--tone-border-control"]).toBe(canvas.dark.borderControl);
      expect(themed.darkVars["--tone-glass-bar-bg"]).toMatch(/^rgba\(\d+, \d+, \d+, 0\.82\)$/);
      expect(themed.css).toContain("@media screen {");
      expect(themed.css).toContain(
        "@media screen and (prefers-contrast: no-preference), screen and (prefers-contrast: less) {"
      );
      expect(themed.css).toContain(`--tone-bg-popover: ${expectedLightPopover};`);
      expect(themed.css).toContain(`--tone-bg-input: ${expectedLightInput};`);
      expect(themed.css).toContain(`--tone-border-control: ${canvas.light.borderControl};`);
      expect(themed.css).toContain(
        `--tone-glass-bar-bg: ${themed.lightVars["--tone-glass-bar-bg"]};`
      );
      expect(themed.css).toContain(`--tone-bg-popover: ${expectedDarkPopover};`);
      expect(themed.css).toContain(`--tone-bg-input: ${expectedDarkInput};`);
      expect(themed.css).toContain(`--tone-border-control: ${canvas.dark.borderControl};`);
      expect(themed.css).toContain(
        `--tone-glass-bar-bg: ${themed.darkVars["--tone-glass-bar-bg"]};`
      );
      expect(themed.apca.lightInkLc).toBeGreaterThanOrEqual(55);
      expect(themed.apca.darkInkLc).toBeGreaterThanOrEqual(55);
    }
    const sandTheme = deriveToneOklchTheme({ accent: "terracotta", canvas: "sand" });
    expect(sandTheme.lightVars["--tone-bg-popover"]).toBe("#ffffff");
    expect(sandTheme.lightVars["--tone-bg-input"]).toBe("#ffffff");
    expect(sandTheme.lightVars["--tone-bg-sidebar"]).toBe("#f9f9f8");
    expect(sandTheme.lightVars["--tone-border-control"]).toBe("#8c8984");
    expect(sandTheme.lightVars["--tone-glass-bar-bg"]).toBe("rgba(253, 253, 252, 0.84)");
    expect(sandTheme.darkVars["--tone-bg-surface"]).toBe("#1b1a19");
    expect(sandTheme.darkVars["--tone-bg-popover"]).toBe("#201f1e");
    expect(sandTheme.darkVars["--tone-bg-input"]).toBe("#161515");
    expect(sandTheme.darkVars["--tone-bg-recessed"]).toBe("#141413");
    expect(sandTheme.darkVars["--tone-bg-sidebar"]).toBe("#161515");
    expect(sandTheme.darkVars["--tone-bg-elevated"]).toBe("#232221");
    expect(sandTheme.darkVars["--tone-border-control"]).toBe("#706d68");
    expect(sandTheme.darkVars["--tone-glass-bar-bg"]).toBe("rgba(16, 16, 16, 0.82)");
    const slateTheme = deriveToneOklchTheme({ accent: "cobalt", canvas: "slate" });
    expect(slateTheme.darkVars["--tone-bg-surface"]).toBe("#161c28");
    expect(slateTheme.darkVars["--tone-bg-popover"]).toBe("#1b2230");
    expect(slateTheme.darkVars["--tone-bg-input"]).toBe("#111620");
    expect(slateTheme.darkVars["--tone-border-control"]).toBe("#627187");
    expect(slateTheme.darkVars["--tone-glass-bar-bg"]).toBe("rgba(13, 17, 23, 0.82)");
    expect(deriveToneOklchTheme({ accent: "apple-red" }).semanticCollision).toBe("danger");
    expect(deriveToneOklchTheme({ accent: "apple-blue" }).lightVars["--tone-danger"]).toBe(
      "#ff3b30"
    );
    expect(deriveToneOklchTheme({ accent: "cobalt" }).semanticCollision).toBeNull();
  });

  it("derives WCAG-compliant light & dark tokens from arbitrary custom HEX inputs (even bright yellow)", () => {
    const custom = deriveToneOklchTheme({ accent: "#eab308" });
    expect(custom.presetId).toBeNull();
    expect(custom.accentHex).toBe("#eab308");
    expect(custom.wcag.lightSolid.passesAA).toBe(true);
    expect(custom.wcag.lightInk.passesAA).toBe(true);
    expect(custom.wcag.darkSolid.passesAA).toBe(true);
    expect(custom.wcag.darkInk.passesAA).toBe(true);
    expect(custom.lightVars["--tone-bg"]).toBe("#ffffff");
    expect(custom.darkVars["--tone-bg"]).toBe("#0a0a0b");
    expect(custom.lightVars["--tone-radius-sm"]).toBe("6px");
    expect(custom.lightVars["--tone-radius-md"]).toBe("10px");
    expect(custom.lightVars["--tone-radius-lg"]).toBe("16px");
    expect(custom.lightVars["--tone-radius-xl"]).toBe("22px");
    expect(custom.lightVars["--tone-radius-pill"]).toBe("9999px");
    expect(custom.css).toContain(":root");
    expect(custom.css).toContain('.dark, [data-theme="dark"]');
  });

  it("locks Apple G² continuous corner geometry and exact squircle path math", () => {
    const theme = deriveToneOklchTheme({ accent: "terracotta" });
    expect(theme.lightVars["--tone-corner-shape"]).toBe("superellipse(1.75)");
    expect(theme.lightVars["--tone-corner-smoothing"]).toBe("0.65");
    expect(theme.lightVars["--tone-radius-xs"]).toBeUndefined();
    expect(theme.lightVars["--tone-radius-2xl"]).toBeUndefined();
    expect(theme.lightVars["--tone-radius-3xl"]).toBeUndefined();

    const squirclePath = getAppleSquirclePath({
      width: 120,
      height: 80,
      cornerRadius: 20,
      cornerSmoothing: 0.6,
    });
    expect(squirclePath.startsWith("M ")).toBe(true);
    expect(squirclePath.endsWith(" Z")).toBe(true);
    expect(squirclePath).toContain(" C ");
    expect(computeConcentricRadius(22, 8)).toBe(14);
    expect(computeConcentricRadius(6, 10)).toBe(2);
  });

  it("enforces compile-time token schema invariants (monotonic dark elevation, zero glare, contrast, geometry)", () => {
    const result = validateToneTokenSchema();
    expect(result.ok).toBe(true);
    expect(result.checkedCanvases).toBe(4);
  });

  it("supports 4 curated bilingual font presets and emits language-aware font overrides", () => {
    expect(TONE_FONT_PRESETS.map((p) => p.id)).toEqual(["misans", "harmony", "oppo", "system"]);
    // Each preset exposes an isolated self-rendering previewStack for the Font Studio
    expect(TONE_FONT_PRESETS[0]?.previewStack).toContain("Tone CJK Sans");
    expect(TONE_FONT_PRESETS[0]?.previewStack).toContain("Tone Specimen MiSans");
    expect(TONE_FONT_PRESETS[1]?.previewStack).toContain("Tone CJK Harmony");
    expect(TONE_FONT_PRESETS[1]?.previewStack).toContain("Tone Specimen Harmony");
    expect(TONE_FONT_PRESETS[2]?.previewStack).toContain("Tone CJK OPPO");
    expect(TONE_FONT_PRESETS[2]?.previewStack).toContain("Tone Specimen OPPO");
    expect(TONE_FONT_PRESETS[3]?.previewStack).toContain("PingFang SC");
    expect(TONE_FONT_PRESETS[3]?.previewStack).not.toContain("Tone CJK");

    const defaultTheme = deriveToneOklchTheme({ accent: "obsidian" });
    expect(defaultTheme.fontId).toBe("misans");
    expect(defaultTheme.css).not.toContain("--tone-font-sans:");

    const harmonyTheme = deriveToneOklchTheme({ accent: "obsidian", font: "harmony" });
    expect(harmonyTheme.fontId).toBe("harmony");
    expect(harmonyTheme.css).toContain("Tone CJK Harmony");
    expect(harmonyTheme.css).toContain(":root:lang(zh)");

    const oppoTheme = deriveToneOklchTheme({ accent: "obsidian", font: "oppo" });
    expect(oppoTheme.fontId).toBe("oppo");
    expect(oppoTheme.css).toContain("Tone CJK OPPO");

    const systemTheme = deriveToneOklchTheme({ accent: "obsidian", font: "system" });
    expect(systemTheme.fontId).toBe("system");
    expect(systemTheme.css).toContain('"PingFang SC"');
    expect(systemTheme.css).not.toContain('"Tone CJK Sans"');
  });

  it("emits fontSize (12..20), density, 3-tier fontWeight, and 5-tier radius overrides cleanly while keeping defaults backward-compatible", () => {
    expect(TONE_FONT_SIZES).toEqual(["12", "13", "14", "15", "16", "17", "18", "19", "20"]);
    expect(TONE_FONT_WEIGHT_IDS).toEqual(["light", "normal", "bold"]);
    expect(TONE_RADIUS_IDS).toEqual(["none", "sm", "md", "lg", "full"]);
    expect(TONE_RADIUS_PRESETS.map((r) => r.id)).toEqual(["none", "sm", "md", "lg", "full"]);

    const defaults = deriveToneOklchTheme({ accent: "obsidian" });
    expect(defaults.fontSize).toBe("15");
    expect(defaults.density).toBe("default");
    expect(defaults.fontWeight).toBe("normal");
    expect(defaults.radius).toBe("md");
    expect(defaults.css).not.toContain("--tone-ui-font-size:");
    expect(defaults.css).not.toContain("--tone-font-scale:");
    expect(defaults.css).not.toContain("--tone-control-h:");
    expect(defaults.css).not.toContain("--tone-weight-regular:");
    expect(defaults.lightVars["--tone-radius-md"]).toBe("10px");
    expect(defaults.lightVars["--tone-corner-shape"]).toBe("superellipse(1.75)");

    const custom = deriveToneOklchTheme({
      accent: "cobalt",
      canvas: "slate",
      font: "harmony",
      fontSize: "20",
      density: "compact",
      fontWeight: "bold",
      radius: "none",
    });
    expect(custom.fontSize).toBe("20");
    expect(custom.density).toBe("compact");
    expect(custom.fontWeight).toBe("bold");
    expect(custom.radius).toBe("none");
    expect(custom.css).toContain("--tone-font-scale: 1.3333;");
    expect(custom.css).toContain("--tone-ui-font-size: 20px;");
    expect(custom.css).toContain("--tone-text-display-lg:");
    expect(custom.css).toContain("--tone-control-h: 30px;");
    expect(custom.css).toContain("--tone-weight-regular: 500;");
    expect(custom.css).toContain("--tone-weight-medium: 600;");
    expect(custom.css).toContain("--tone-weight-semibold: 700;");
    expect(custom.css).toContain("--font-weight-normal: var(--tone-weight-regular);");
    expect(custom.lightVars["--tone-radius-sm"]).toBe("0px");
    expect(custom.lightVars["--tone-radius-md"]).toBe("0px");
    expect(custom.lightVars["--tone-radius-lg"]).toBe("0px");
    expect(custom.lightVars["--tone-radius-xl"]).toBe("0px");
    expect(custom.lightVars["--tone-corner-shape"]).toBe("round");
    expect(custom.lightVars["--tone-radius-concentric"]).toBe("0px");

    const lightAndFull = deriveToneOklchTheme({
      accent: "terracotta",
      fontSize: "12",
      fontWeight: "light",
      radius: "full",
    });
    expect(lightAndFull.fontSize).toBe("12");
    expect(lightAndFull.fontWeight).toBe("light");
    expect(lightAndFull.radius).toBe("full");
    expect(lightAndFull.lightVars["--tone-font-scale"]).toBe("0.8");
    expect(lightAndFull.lightVars["--tone-weight-regular"]).toBe("350");
    expect(lightAndFull.lightVars["--tone-weight-medium"]).toBe("450");
    expect(lightAndFull.lightVars["--tone-weight-semibold"]).toBe("550");
    expect(lightAndFull.lightVars["--tone-weight-bold"]).toBe("600");
    expect(lightAndFull.lightVars["--tone-radius-md"]).toBe("18px");
    expect(lightAndFull.lightVars["--tone-corner-shape"]).toBe("superellipse(2)");
  });

  it("exports 4 complete 7-dimension curated Brand Archetype presets", () => {
    expect(TONE_THEME_ARCHETYPES.map((a) => a.id)).toEqual(["tone", "swiss", "editorial", "crisp"]);
    for (const archetype of TONE_THEME_ARCHETYPES) {
      const derived = deriveToneOklchTheme(archetype.config);
      expect(derived.canvasId).toBe(archetype.config.canvas);
      expect(derived.fontId).toBe(archetype.config.font);
      expect(derived.fontSize).toBe(archetype.config.fontSize);
      expect(derived.density).toBe(archetype.config.density);
      expect(derived.fontWeight).toBe(archetype.config.fontWeight);
      expect(derived.radius).toBe(archetype.config.radius);
      expect(derived.wcag.lightInk.passesAA).toBe(true);
      expect(derived.wcag.darkInk.passesAA).toBe(true);
    }
  });

  it("maintains Apple G² optical scaling across all 5 radius presets × 3 densities and protects [data-tone-corner-mode='round']", () => {
    for (const preset of TONE_RADIUS_PRESETS) {
      for (const density of ["compact", "default", "spacious"] as const) {
        const derived = deriveToneOklchTheme({ accent: "obsidian", radius: preset.id, density });
        expect(derived.css).toContain(':root:not([data-tone-corner-mode="round"]) {');
        expect(derived.css).toContain(`--tone-g2-scale: ${preset.g2Scale};`);
        expect(derived.css).toContain('[data-tone-corner-mode="round"] {');
        expect(derived.css).toContain("--tone-corner-shape: round;");
        expect(derived.css).toContain("--tone-g2-scale: 1;");
        expect(derived.css).toContain(`--tone-radius-sm: ${preset.sm};`);
        expect(derived.css).toContain(`--tone-radius-xl: ${preset.xl};`);

        if (preset.id === "none") {
          expect(derived.css).toContain("--tone-radius-md: 0px;");
          expect(derived.css).toContain("--tone-radius-concentric: 0px;");
        } else if (preset.id === "md" && density === "compact") {
          // Compact density optical clamp: prevents 15.5px superellipse on 30px controls from turning into pseudo-capsules
          expect(derived.css).toContain("--tone-radius-md: calc(8.75px * var(--tone-g2-scale));");
        } else {
          expect(derived.css).toContain(
            `--tone-radius-md: calc(${preset.md} * var(--tone-g2-scale));`
          );
        }
      }
    }
  });
});
