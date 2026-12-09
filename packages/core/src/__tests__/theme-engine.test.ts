import { describe, expect, it } from "vitest";
import { computeConcentricRadius, getAppleSquirclePath } from "../squircle.ts";
import {
  deriveToneOklchTheme,
  hexToOklch,
  oklchToHex,
  TONE_ACCENT_PRESETS,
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

  it("guarantees WCAG 2.1 AA contrast across all 6 curated presets in light and dark modes", () => {
    expect(TONE_ACCENT_PRESETS).toHaveLength(6);
    for (const preset of TONE_ACCENT_PRESETS) {
      const theme = deriveToneOklchTheme({ accent: preset.id });
      expect(theme.presetId).toBe(preset.id);
      expect(theme.wcag.lightSolid.passesAA).toBe(true);
      expect(theme.wcag.lightInk.passesAA).toBe(true);
      expect(theme.wcag.darkSolid.passesAA).toBe(true);
      expect(theme.wcag.darkInk.passesAA).toBe(true);
    }
  });

  it("derives WCAG-compliant light & dark tokens from arbitrary custom HEX inputs (even bright yellow)", () => {
    const custom = deriveToneOklchTheme({
      accent: "#eab308",
      tint: "subtle",
      radius: "soft",
      surface: "solid",
      density: "compact",
      fontSize: "15",
      motion: "crisp",
    });
    expect(custom.presetId).toBeNull();
    expect(custom.accentHex).toBe("#eab308");
    expect(custom.wcag.lightSolid.passesAA).toBe(true);
    expect(custom.wcag.lightInk.passesAA).toBe(true);
    expect(custom.wcag.darkSolid.passesAA).toBe(true);
    expect(custom.wcag.darkInk.passesAA).toBe(true);
    expect(custom.lightVars["--tone-radius-md"]).toBe("12px");
    expect(custom.lightVars["--tone-ui-font-size"]).toBe("15px");
    expect(custom.htmlAttributes["data-tone-surface"]).toBe("solid");
    expect(custom.htmlAttributes["data-tone-tint"]).toBe("subtle");
    expect(custom.htmlAttributes["data-tone-radius"]).toBe("soft");
    expect(custom.css).toContain(":root");
    expect(custom.css).toContain('.dark, [data-theme="dark"]');
  });

  it("supports legacy accent aliases and warm editorial paper ground", () => {
    const mapped = deriveToneOklchTheme({ accent: "blue", tint: "warm", surface: "liquid-glass" });
    expect(mapped.presetId).toBe("cobalt");
    expect(mapped.surface).toBe("glass");
    expect(mapped.tint).toBe("warm");
    expect(mapped.lightVars["--tone-bg"]).not.toBe("#fbfbfc");
  });

  it("emits Apple continuous corner tokens and exact G² squircle geometry", () => {
    const balanced = deriveToneOklchTheme({ accent: "terracotta", radius: "balanced" });
    expect(balanced.lightVars["--tone-corner-shape"]).toBe("superellipse(1.68)");
    expect(balanced.lightVars["--tone-corner-smoothing"]).toBe("0.6");

    const sharp = deriveToneOklchTheme({ accent: "obsidian", radius: "sharp" });
    expect(sharp.lightVars["--tone-corner-shape"]).toBe("round");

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
});
