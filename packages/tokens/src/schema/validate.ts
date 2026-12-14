/**
 * Tone UI — Compile-Time Schema Mathematical Invariant Validator
 *
 * Runs automatically during `scripts/build-tokens.ts` and unit tests.
 * Fails the build immediately if any dark-mode elevation inversion, glare regression,
 * contrast failure, or control geometry mismatch is introduced.
 */

import { TONE_ELEVATION_SCHEMA } from "./elevation.ts";
import { TONE_GEOMETRY_SCHEMA } from "./geometry.ts";
import { TONE_GLASS_SCHEMA } from "./glass.ts";
import { TONE_CANVAS_PRESETS_SCHEMA, TONE_DEFAULT_ACCENT_SCHEMA } from "./palettes.ts";

function parseHex(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-f]{6}$/i.test(clean)) {
    throw new Error(`[tokens/schema] Invalid 6-digit hex color: "${hex}"`);
  }
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  };
}

function linearizeChannel(v: number): number {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex: string): number {
  const { r, g, b } = parseHex(hex);
  return 0.2126 * linearizeChannel(r) + 0.7152 * linearizeChannel(g) + 0.0722 * linearizeChannel(b);
}

export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function apcaLuminance(hex: string): number {
  const { r, g, b } = parseHex(hex);
  return (
    0.2126729 * Math.pow(r / 255, 2.4) +
    0.7151522 * Math.pow(g / 255, 2.4) +
    0.072175 * Math.pow(b / 255, 2.4)
  );
}

/**
 * APCA-W3 (0.0.98G-4g) perceptual lightness contrast (Lc).
 * Positive = dark text on light ground; Negative = light text on dark ground.
 */
export function apcaContrast(fgHex: string, bgHex: string): number {
  let yt = apcaLuminance(fgHex);
  let yb = apcaLuminance(bgHex);
  if (yt < 0.022) yt += Math.pow(0.022 - yt, Math.SQRT2);
  if (yb < 0.022) yb += Math.pow(0.022 - yb, Math.SQRT2);
  if (Math.abs(yb - yt) < 0.0005) return 0;
  if (yb > yt) {
    const sapc = (Math.pow(yb, 0.56) - Math.pow(yt, 0.57)) * 1.14;
    return sapc < 0.1 ? 0 : (sapc - 0.027) * 100;
  }
  const sapc = (Math.pow(yb, 0.65) - Math.pow(yt, 0.62)) * 1.14;
  return sapc > -0.1 ? 0 : (sapc + 0.027) * 100;
}

export function validateToneTokenSchema(): { ok: true; checkedCanvases: number } {
  const errors: string[] = [];

  // 1. Dark canvas surface elevation must stay strictly monotonic across all presets
  for (const canvas of TONE_CANVAS_PRESETS_SCHEMA) {
    const d = canvas.dark;
    const lBg = relativeLuminance(d.bg);
    const lRec = relativeLuminance(d.recessed);
    const lSub = relativeLuminance(d.subtle);
    const lSur = relativeLuminance(d.surface);
    const lPop = relativeLuminance(d.popover);
    const lStg = relativeLuminance(d.stage);

    if (!(lBg < lRec && lRec <= lSub && lSub < lSur && lSur < lPop && lPop <= lStg)) {
      errors.push(
        `Canvas "${canvas.id}" dark elevation is not monotonic: bg=${d.bg} recessed=${d.recessed} subtle=${d.subtle} surface=${d.surface} popover=${d.popover} stage=${d.stage}`
      );
    }

    // 4-tier ink contrast (WCAG 2.1 + APCA-W3) & monotonic stepping on canvas, surface & stage
    for (const polarity of ["light", "dark"] as const) {
      const p = canvas[polarity];
      const isLight = polarity === "light";

      const tiers = [
        {
          name: "ink",
          hex: p.ink,
          minWcag: 10.0,
          minApca: isLight ? 95 : 85,
        },
        {
          name: "inkSecondary",
          hex: p.inkSecondary,
          minWcag: 9.0,
          minApca: isLight ? 90 : 72,
        },
        {
          name: "inkMuted",
          hex: p.inkMuted,
          minWcag: 7.0,
          minApca: isLight ? 82 : 57,
        },
        {
          name: "inkFaint",
          hex: p.inkFaint,
          minWcag: 5.0,
          minApca: isLight ? 74 : 40,
        },
      ] as const;

      for (const groundKey of ["bg", "surface"] as const) {
        const ground = p[groundKey];
        const ratios = tiers.map((t) => ({
          ...t,
          wcag: contrastRatio(t.hex, ground),
          apca: Math.abs(apcaContrast(t.hex, ground)),
        }));

        for (const r of ratios) {
          if (r.wcag < r.minWcag) {
            errors.push(
              `Canvas "${canvas.id}" (${polarity}) ${r.name} (${r.hex}) WCAG contrast on ${groundKey} (${ground}) too low: ${r.wcag.toFixed(2)}:1 < ${r.minWcag}:1`
            );
          }
          if (r.apca < r.minApca) {
            errors.push(
              `Canvas "${canvas.id}" (${polarity}) ${r.name} (${r.hex}) APCA |Lc| on ${groundKey} (${ground}) too low: ${r.apca.toFixed(1)} < ${r.minApca}`
            );
          }
        }

        // Strict monotonic ink hierarchy: ink > inkSecondary > inkMuted > inkFaint
        for (let i = 0; i < ratios.length - 1; i++) {
          const stronger = ratios[i]!;
          const weaker = ratios[i + 1]!;
          if (!(stronger.wcag > weaker.wcag)) {
            errors.push(
              `Canvas "${canvas.id}" (${polarity}) ink ladder non-monotonic on ${groundKey}: ${stronger.name} (${stronger.wcag.toFixed(2)}:1) <= ${weaker.name} (${weaker.wcag.toFixed(2)}:1)`
            );
          }
        }
      }

      // Even faintest ink must clear WCAG AA (4.5:1) on recessed/stage grounds
      const faintOnStage = contrastRatio(p.inkFaint, p.stage);
      if (faintOnStage < 4.5) {
        errors.push(
          `Canvas "${canvas.id}" (${polarity}) inkFaint (${p.inkFaint}) WCAG contrast on stage (${p.stage}) < 4.5:1 (${faintOnStage.toFixed(2)}:1)`
        );
      }

      const primaryContrast = contrastRatio(p.onPrimary, p.primary);
      if (primaryContrast < 7.0) {
        errors.push(
          `Canvas "${canvas.id}" (${polarity}) onPrimary contrast on primary too low: ${primaryContrast.toFixed(2)}:1`
        );
      }

      // WCAG 2.1 SC 1.4.11 Non-text Contrast: interactive control borders >= 3.0:1 on bg, surface & input
      for (const groundKey of ["bg", "surface", "input"] as const) {
        const ground = p[groundKey];
        const ctrlRatio = contrastRatio(p.borderControl, ground);
        if (ctrlRatio < 3.0) {
          errors.push(
            `Canvas "${canvas.id}" (${polarity}) borderControl (${p.borderControl}) WCAG 1.4.11 contrast on ${groundKey} (${ground}) < 3.0:1 (${ctrlRatio.toFixed(2)}:1)`
          );
        }
        const hoverRatio = contrastRatio(p.borderHover, ground);
        if (!(hoverRatio > ctrlRatio)) {
          errors.push(
            `Canvas "${canvas.id}" (${polarity}) borderHover (${p.borderHover}, ${hoverRatio.toFixed(2)}:1) must be stronger than borderControl (${p.borderControl}, ${ctrlRatio.toFixed(2)}:1) on ${groundKey}`
          );
        }
      }
    }
  }

  // 2. Default accent contrast >= 4.5:1 against white onAccent in both light & dark modes
  for (const polarity of ["light", "dark"] as const) {
    const acc = TONE_DEFAULT_ACCENT_SCHEMA[polarity];
    const ratio = contrastRatio(acc.onAccent, acc.solid);
    if (ratio < 4.5) {
      errors.push(`Default accent (${polarity}) contrast on solid < 4.5:1 (${ratio.toFixed(2)}:1)`);
    }
  }

  // 3. Matte button discipline: zero glossy top sheen & zero shiny white inset top bevel (Light & Dark)
  for (const polarity of ["light", "dark"] as const) {
    const el = TONE_ELEVATION_SCHEMA[polarity];
    if (el.bevelSheen !== "none") {
      errors.push(`${polarity} --tone-bevel-sheen must be "none" (got "${el.bevelSheen}")`);
    }
    for (const key of ["bevelPrimary", "bevelSolid"] as const) {
      if (/inset\s+0\s+1px\s+0\s+0\s+rgba\(255,\s*255,\s*255/.test(el[key])) {
        errors.push(
          `${polarity} elevation.${key} must stay matte without shiny white top inset bevel`
        );
      }
    }
  }

  // 4. Swiss print-hairline discipline: shadow-xs/sm/md/lg/card must NEVER bake a 0 0 0 1px ring that doubles up with CSS border
  for (const polarity of ["light", "dark"] as const) {
    for (const key of ["shadowXs", "shadowSm", "shadowMd", "shadowLg", "shadowCard"] as const) {
      if (TONE_ELEVATION_SCHEMA[polarity][key].includes("0 0 0 1px")) {
        errors.push(
          `${polarity} elevation.${key} must not contain a 0 0 0 1px ring (prevents muddy 2px double borders with CSS border)`
        );
      }
    }
    if (
      !TONE_ELEVATION_SCHEMA[polarity].shadowCard ||
      TONE_ELEVATION_SCHEMA[polarity].shadowCard === "none"
    ) {
      errors.push(
        `${polarity} elevation.shadowCard must define subtle tactile depth (without 0 0 0 1px double rings)`
      );
    }
  }

  // 5. Dark glass invariants: brightness === "1", clarity saturate <= 150%, fill alpha <= 0.06
  const darkBrightness: string = TONE_GLASS_SCHEMA.dark.brightness;
  if (darkBrightness !== "1") {
    errors.push(`Dark glass brightness must be "1" (got "${darkBrightness}")`);
  }
  for (const [name, preset] of Object.entries(TONE_GLASS_SCHEMA.dark.clarity)) {
    const sat = Number.parseFloat(preset.saturate);
    if (Number.isNaN(sat) || sat > 150) {
      errors.push(`Dark glass clarity "${name}" saturate (${preset.saturate}) exceeds 150%`);
    }
  }
  const darkFillAlpha = TONE_GLASS_SCHEMA.dark.fill.match(/rgba\(255,\s*255,\s*255,\s*(0?\.\d+)\)/);
  if (darkFillAlpha && Number(darkFillAlpha[1]) > 0.06) {
    errors.push(`Dark --tone-glass-fill top white alpha (${darkFillAlpha[1]}) exceeds 0.06`);
  }

  // 6. Symmetrical switch geometry invariant: width - 2*pad - thumb === travel
  const sw = TONE_GEOMETRY_SCHEMA.switchTrack;
  if (sw.width - 2 * sw.pad - sw.thumb !== sw.travel) {
    errors.push(
      `Switch geometry mismatch: ${sw.width} - 2*${sw.pad} - ${sw.thumb} !== ${sw.travel}`
    );
  }

  if (errors.length > 0) {
    throw new Error(`[tokens/schema] Schema validation failed:\n- ${errors.join("\n- ")}`);
  }

  return { ok: true, checkedCanvases: TONE_CANVAS_PRESETS_SCHEMA.length };
}
