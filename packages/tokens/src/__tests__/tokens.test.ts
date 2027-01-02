import { describe, expect, it } from "vitest";
import {
  apcaContrast,
  computeSpringMetrics,
  contrastRatio,
  evaluateCubicBezier,
  fromResponseBounce,
  sampleSpringLinear,
  solveSpringAt,
  TONE_CANVAS_PRESETS_SCHEMA,
  TONE_DEFAULT_ACCENT_SCHEMA,
  TONE_ELEVATION_SCHEMA,
  TONE_GEOMETRY_SCHEMA,
  TONE_GLASS_SCHEMA,
  TONE_MOTION_RESOLVED,
  TONE_MOTION_SCHEMA,
  TONE_STATUS_SCHEMA,
  validateToneTokenSchema,
} from "../index.ts";

describe("@tone-ui/tokens single-source schema", () => {
  it("passes compile-time schema invariants across all 4 canvas presets", () => {
    const result = validateToneTokenSchema();
    expect(result).toEqual({ ok: true, checkedCanvases: 4 });
  });

  it("computes accurate WCAG 2.1 contrastRatio and APCA-W3 Lc polarity", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
    expect(contrastRatio("#ffffff", "#ffffff")).toBeCloseTo(1, 2);

    const darkOnLight = apcaContrast("#1a1a17", "#fdfdfc");
    const lightOnDark = apcaContrast("#f0f0ec", "#111110");
    expect(darkOnLight).toBeGreaterThan(95);
    expect(lightOnDark).toBeLessThan(-95);
  });

  it("enforces WCAG 1.4.11 >= 3.0:1 control borders across all 6 grounds and monotonic 4-tier ink on every canvas", () => {
    for (const canvas of TONE_CANVAS_PRESETS_SCHEMA) {
      for (const polarity of ["light", "dark"] as const) {
        const p = canvas[polarity];
        for (const groundKey of ["bg", "surface", "subtle", "input", "popover", "stage"] as const) {
          expect(contrastRatio(p.borderControl, p[groundKey])).toBeGreaterThanOrEqual(3.0);
          expect(contrastRatio(p.borderHover, p[groundKey])).toBeGreaterThan(
            contrastRatio(p.borderControl, p[groundKey])
          );
        }
        expect(contrastRatio(p.ink, p.bg)).toBeGreaterThan(contrastRatio(p.inkSecondary, p.bg));
        expect(contrastRatio(p.inkSecondary, p.bg)).toBeGreaterThan(
          contrastRatio(p.inkMuted, p.bg)
        );
        expect(contrastRatio(p.inkMuted, p.bg)).toBeGreaterThan(contrastRatio(p.inkFaint, p.bg));
      }
    }
  });

  it("preserves matte bevel, dark glass zero-glare, and switch travel symmetry", () => {
    expect(TONE_DEFAULT_ACCENT_SCHEMA.id).toBe("obsidian");
    expect(TONE_DEFAULT_ACCENT_SCHEMA.light.onAccent).toBe("#ffffff");
    expect(TONE_DEFAULT_ACCENT_SCHEMA.dark.onAccent).toBe("#0a0a0b");
    expect(TONE_ELEVATION_SCHEMA.light.bevelSheen).toBe("none");
    expect(TONE_ELEVATION_SCHEMA.dark.bevelSheen).toBe("none");
    expect(TONE_ELEVATION_SCHEMA.light.shadowCard).not.toBe("none");
    expect(TONE_ELEVATION_SCHEMA.dark.shadowCard).not.toBe("none");
    expect(TONE_GLASS_SCHEMA.dark.brightness).toBe("1");
    expect(Number.parseFloat(TONE_GLASS_SCHEMA.dark.barSaturate)).toBeLessThanOrEqual(150);
    expect(Number.parseFloat(TONE_GLASS_SCHEMA.dark.pillSaturate)).toBeLessThanOrEqual(150);
    expect(TONE_GLASS_SCHEMA.dark.pillFill).not.toMatch(/rgba\(255,\s*255,\s*255,\s*0\.0[7-9]/);
    expect(TONE_GEOMETRY_SCHEMA.controlRow.checkboxSize).toBe(16);
    const sw = TONE_GEOMETRY_SCHEMA.switchTrack;
    expect(sw).toEqual({ width: 40, height: 22, pad: 2, thumb: 18, travel: 18 });
    expect(sw.width - 2 * sw.pad - sw.thumb).toBe(sw.travel);
  });

  it("enforces unified 4-stop Liquid Glass monotonic ladder, 1:1 media alias parity, and dark polarity invariants", () => {
    const parseAlpha = (rgba: string): number => {
      const m = rgba.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([0-9.]+)\)/);
      expect(m, `Expected rgba() string, got ${rgba}`).toBeTruthy();
      return Number(m![1]);
    };
    const parsePx = (v: string): number => Number.parseFloat(v);

    for (const polarity of ["light", "dark"] as const) {
      const gl = TONE_GLASS_SCHEMA[polarity];

      // 1:1 media alias alignment with floating across regular + all 3 clarity overrides
      expect(gl.media.bg).toBe(gl.floating.bg);
      expect(gl.media.border).toBe(gl.floating.border);
      expect(gl.media.blur).toBe(gl.floating.blur);
      expect(gl.media.saturate).toBe(gl.floating.saturate);
      expect(gl.media.shadow).toBe(gl.floating.shadow);
      for (const stop of ["clear", "frosted", "tinted"] as const) {
        expect(gl.clarity[stop].mediaBg).toBe(gl.clarity[stop].floatingBg);
        expect(gl.clarity[stop].mediaBlur).toBe(gl.clarity[stop].floatingBlur);
        expect(gl.clarity[stop].mediaSaturate).toBe(gl.clarity[stop].saturate);
      }

      // Strictly monotonic 4-stop alpha & blur ladder: clear < regular < frosted < tinted
      const floatingAlphas = [
        parseAlpha(gl.clarity.clear.floatingBg),
        parseAlpha(gl.floating.bg),
        parseAlpha(gl.clarity.frosted.floatingBg),
        parseAlpha(gl.clarity.tinted.floatingBg),
      ];
      const floatingBlurs = [
        parsePx(gl.clarity.clear.floatingBlur),
        parsePx(gl.floating.blur),
        parsePx(gl.clarity.frosted.floatingBlur),
        parsePx(gl.clarity.tinted.floatingBlur),
      ];
      const barAlphas = [
        parseAlpha(gl.clarity.clear.barBg),
        parseAlpha(gl.barBg),
        parseAlpha(gl.clarity.frosted.barBg),
        parseAlpha(gl.clarity.tinted.barBg),
      ];
      const barBlurs = [
        parsePx(gl.clarity.clear.barBlur),
        parsePx(gl.barBlur),
        parsePx(gl.clarity.frosted.barBlur),
        parsePx(gl.clarity.tinted.barBlur),
      ];
      const pillBlurs = [
        parsePx(gl.clarity.clear.pillBlur),
        parsePx(gl.pillBlur),
        parsePx(gl.clarity.frosted.pillBlur),
        parsePx(gl.clarity.tinted.pillBlur),
      ];

      for (const ladder of [floatingAlphas, floatingBlurs, barAlphas, barBlurs, pillBlurs]) {
        expect(ladder[0]).toBeLessThan(ladder[1]!);
        expect(ladder[1]).toBeLessThan(ladder[2]!);
        expect(ladder[2]).toBeLessThan(ladder[3]!);
      }

      // All stops stay genuinely translucent (< 1) with >= 10px floating/bar frost
      for (const a of [...floatingAlphas, ...barAlphas]) {
        expect(a).toBeGreaterThanOrEqual(0.3);
        expect(a).toBeLessThanOrEqual(0.95);
      }
      expect(floatingBlurs[0]).toBeGreaterThanOrEqual(10);
      expect(barBlurs[0]).toBeGreaterThanOrEqual(10);
    }

    // Light/Dark blur parity across all 4 clarity stops
    expect(TONE_GLASS_SCHEMA.light.floating.blur).toBe(TONE_GLASS_SCHEMA.dark.floating.blur);
    expect(TONE_GLASS_SCHEMA.light.barBlur).toBe(TONE_GLASS_SCHEMA.dark.barBlur);
    expect(TONE_GLASS_SCHEMA.light.pillBlur).toBe(TONE_GLASS_SCHEMA.dark.pillBlur);
    for (const stop of ["clear", "frosted", "tinted"] as const) {
      expect(TONE_GLASS_SCHEMA.light.clarity[stop].floatingBlur).toBe(
        TONE_GLASS_SCHEMA.dark.clarity[stop].floatingBlur
      );
      expect(TONE_GLASS_SCHEMA.light.clarity[stop].barBlur).toBe(
        TONE_GLASS_SCHEMA.dark.clarity[stop].barBlur
      );
      expect(TONE_GLASS_SCHEMA.light.clarity[stop].pillBlur).toBe(
        TONE_GLASS_SCHEMA.dark.clarity[stop].pillBlur
      );
    }

    // Strict dark polarity invariants across all saturates & gradient fills
    const d = TONE_GLASS_SCHEMA.dark;
    expect(d.brightness).toBe("1");
    for (const sat of [
      d.saturate,
      d.barSaturate,
      d.pillSaturate,
      d.floating.saturate,
      d.media.saturate,
      d.clarity.clear.saturate,
      d.clarity.clear.pillSaturate,
      d.clarity.frosted.saturate,
      d.clarity.frosted.pillSaturate,
      d.clarity.tinted.saturate,
      d.clarity.tinted.pillSaturate,
    ]) {
      expect(Number.parseFloat(sat)).toBeLessThanOrEqual(150);
    }
    for (const fill of [d.fill, d.fillClear, d.fillElevated, d.pillFill]) {
      for (const m of fill.matchAll(/rgba\(255,\s*255,\s*255,\s*(0?\.\d+|1(?:\.0+)?)\)/g)) {
        expect(Number(m[1])).toBeLessThanOrEqual(0.06);
      }
    }
  });

  it("enforces WCAG AA >= 4.5:1 solid/solidHover/ink & 1.4.11 >= 3.0:1 non-text icon contrast across all 4 canvases × 5 surfaces", () => {
    for (const polarity of ["light", "dark"] as const) {
      for (const group of Object.values(TONE_STATUS_SCHEMA[polarity])) {
        expect(contrastRatio(group.onSolid, group.solid)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(group.onSolid, group.solidHover)).toBeGreaterThanOrEqual(4.5);
        for (const canvas of TONE_CANVAS_PRESETS_SCHEMA) {
          const p = canvas[polarity];
          for (const groundKey of ["bg", "surface", "subtle", "popover", "stage"] as const) {
            expect(contrastRatio(group.ink, p[groundKey])).toBeGreaterThanOrEqual(4.5);
            expect(contrastRatio(group.base, p[groundKey])).toBeGreaterThanOrEqual(3.0);
          }
        }
      }
    }
  });

  it("solves single-source motion physics accurately with zero dead tails, accelerating exits, and SwiftUI/Compose parity", () => {
    const snappy = TONE_MOTION_RESOLVED.metrics.snappy;
    const tactile = TONE_MOTION_RESOLVED.metrics.tactile;
    const fluid = TONE_MOTION_RESOLVED.metrics.fluid;
    const gentle = TONE_MOTION_RESOLVED.metrics.gentle;

    // Exact analytical SwiftUI (response, dampingFraction) & mass-normalized Compose stiffness
    expect(snappy.swiftui).toEqual({ response: 0.261, dampingFraction: 0.878 });
    expect(snappy.compose).toEqual({ dampingRatio: 0.878, stiffness: 577.8 });
    expect(tactile.swiftui).toEqual({ response: 0.251, dampingFraction: 0.75 });
    expect(tactile.compose).toEqual({ dampingRatio: 0.75, stiffness: 625 });
    expect(fluid.swiftui).toEqual({ response: 0.283, dampingFraction: 0.9 });
    expect(gentle.swiftui).toEqual({ response: 0.351, dampingFraction: 0.95 });

    // Overshoot ceiling <= 4% & calibrated settle durations (no bloated 340ms/440ms dead tails)
    for (const metrics of [snappy, tactile, fluid, gentle]) {
      expect(metrics.overshootPct).toBeLessThanOrEqual(4.0);
      expect(metrics.roundedSettleMs).toBeGreaterThanOrEqual(160);
      expect(metrics.roundedSettleMs).toBeLessThanOrEqual(380);
    }
    expect(snappy.roundedSettleMs).toBeLessThanOrEqual(250);

    // Round-trip fromResponseBounce <-> computeSpringMetrics
    const reconstructed = fromResponseBounce(0.28, 0.15, 0.9);
    const reMetrics = computeSpringMetrics(reconstructed);
    expect(reMetrics.response).toBeCloseTo(0.28, 2);
    expect(reMetrics.bounce).toBeCloseTo(0.15, 2);

    // Underdamped, critically damped, overdamped & initial-velocity analytical solver checks
    expect(solveSpringAt(TONE_MOTION_SCHEMA.springs.snappy, 0).value).toBe(0);
    expect(solveSpringAt(TONE_MOTION_SCHEMA.springs.snappy, 0.5).value).toBeCloseTo(1, 2);
    expect(solveSpringAt({ stiffness: 400, damping: 40, mass: 1 }, 0.5).value).toBeCloseTo(1, 2);
    expect(solveSpringAt({ stiffness: 400, damping: 55, mass: 1 }, 0.9).value).toBeCloseTo(1, 2);
    const fastStart = solveSpringAt(TONE_MOTION_SCHEMA.springs.fluid, 0.016, 12).value;
    const zeroStart = solveSpringAt(TONE_MOTION_SCHEMA.springs.fluid, 0.016, 0).value;
    expect(fastStart).toBeGreaterThan(zeroStart * 2);

    // CSS linear() generator output & accelerating exit curve math
    const lin = sampleSpringLinear(TONE_MOTION_SCHEMA.springs.snappy, 24);
    expect(lin.startsWith("linear(0,")).toBe(true);
    expect(lin.endsWith(", 1)")).toBe(true);
    expect(evaluateCubicBezier(TONE_MOTION_SCHEMA.easings.out, 16 / 160)).toBeGreaterThan(0.35);
    expect(evaluateCubicBezier(TONE_MOTION_SCHEMA.easings.exit, 0.5)).toBeLessThan(0.45);
    expect(evaluateCubicBezier(TONE_MOTION_SCHEMA.easings.exitSpatial, 0.5)).toBeLessThan(0.25);
  });
});
