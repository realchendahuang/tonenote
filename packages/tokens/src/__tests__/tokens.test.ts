import { describe, expect, it } from "vitest";
import {
  apcaContrast,
  contrastRatio,
  TONE_CANVAS_PRESETS_SCHEMA,
  TONE_DEFAULT_ACCENT_SCHEMA,
  TONE_ELEVATION_SCHEMA,
  TONE_GEOMETRY_SCHEMA,
  TONE_GLASS_SCHEMA,
  TONE_SAND_CANVAS_SCHEMA,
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

  it("enforces WCAG 1.4.11 >= 3.0:1 control borders and monotonic 4-tier ink on every canvas", () => {
    for (const canvas of TONE_CANVAS_PRESETS_SCHEMA) {
      for (const polarity of ["light", "dark"] as const) {
        const p = canvas[polarity];
        expect(contrastRatio(p.borderControl, p.surface)).toBeGreaterThanOrEqual(3.0);
        expect(contrastRatio(p.borderControl, p.input)).toBeGreaterThanOrEqual(3.0);
        expect(contrastRatio(p.borderHover, p.surface)).toBeGreaterThan(
          contrastRatio(p.borderControl, p.surface)
        );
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
    expect(TONE_DEFAULT_ACCENT_SCHEMA.light.onAccent).toBe("#fdfdfc");
    expect(TONE_DEFAULT_ACCENT_SCHEMA.dark.onAccent).toBe("#111110");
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

  it("enforces WCAG AA >= 4.5:1 solid/ink & 1.4.11 >= 3.0:1 non-text icon contrast for all 5 status groups", () => {
    for (const polarity of ["light", "dark"] as const) {
      const sand = TONE_SAND_CANVAS_SCHEMA[polarity];
      for (const group of Object.values(TONE_STATUS_SCHEMA[polarity])) {
        expect(contrastRatio(group.onSolid, group.solid)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(group.ink, sand.bg)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(group.ink, sand.surface)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(group.base, sand.bg)).toBeGreaterThanOrEqual(3.0);
        expect(contrastRatio(group.base, sand.surface)).toBeGreaterThanOrEqual(3.0);
        expect(contrastRatio(group.base, sand.subtle)).toBeGreaterThanOrEqual(3.0);
      }
    }
  });
});
