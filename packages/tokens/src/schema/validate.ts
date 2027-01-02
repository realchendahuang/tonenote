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
import { evaluateCubicBezier, TONE_MOTION_RESOLVED, TONE_MOTION_SCHEMA } from "./motion.ts";
import {
  TONE_CANVAS_PRESETS_SCHEMA,
  TONE_CHART_SCHEMA,
  TONE_DEFAULT_ACCENT_SCHEMA,
  TONE_DEFAULT_CANVAS_SCHEMA,
  TONE_SKELETON_SCHEMA,
  TONE_STATUS_SCHEMA,
  TONE_SWITCH_SCHEMA,
} from "./palettes.ts";

function parseColorRgba(raw: string): { r: number; g: number; b: number; a: number } {
  const trimmed = raw.trim();
  if (trimmed.startsWith("#")) {
    const { r, g, b } = parseHex(trimmed);
    return { r, g, b, a: 1 };
  }
  const m = trimmed.match(
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i
  );
  if (!m) {
    throw new Error(`[tokens/schema] Unsupported color format in status schema: "${raw}"`);
  }
  return {
    r: Number(m[1]),
    g: Number(m[2]),
    b: Number(m[3]),
    a: m[4] !== undefined ? Number(m[4]) : 1,
  };
}

function compositeOverHex(fgRaw: string, bgHex: string): string {
  const fg = parseColorRgba(fgRaw);
  if (fg.a >= 0.999) {
    return `#${Math.round(fg.r).toString(16).padStart(2, "0")}${Math.round(fg.g).toString(16).padStart(2, "0")}${Math.round(fg.b).toString(16).padStart(2, "0")}`;
  }
  const bg = parseHex(bgHex);
  const r = Math.round(fg.r * fg.a + bg.r * (1 - fg.a));
  const g = Math.round(fg.g * fg.a + bg.g * (1 - fg.a));
  const b = Math.round(fg.b * fg.a + bg.b * (1 - fg.a));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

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

      // WCAG 2.1 SC 1.4.11 Non-text Contrast: interactive control borders, border-control-soft (= borderControl),
      // and switch unchecked track must all clear >= 3.0:1 on all 6 grounds across all 4 canvases.
      const swTrack = TONE_SWITCH_SCHEMA[polarity].track;
      const swThumb = TONE_SWITCH_SCHEMA[polarity].thumb;
      const swThumbRatio = contrastRatio(swTrack, swThumb);
      if (swThumbRatio < 3.0) {
        errors.push(
          `Switch (${polarity}) track (${swTrack}) WCAG 1.4.11 contrast vs thumb (${swThumb}) < 3.0:1 (${swThumbRatio.toFixed(2)}:1)`
        );
      }
      for (const groundKey of ["bg", "surface", "subtle", "input", "popover", "stage"] as const) {
        const ground = p[groundKey];
        const ctrlRatio = contrastRatio(p.borderControl, ground);
        if (ctrlRatio < 3.0) {
          errors.push(
            `Canvas "${canvas.id}" (${polarity}) borderControl (${p.borderControl}) WCAG 1.4.11 contrast on ${groundKey} (${ground}) < 3.0:1 (${ctrlRatio.toFixed(2)}:1)`
          );
        }
        const softBorderRatio = contrastRatio(p.borderControl, ground);
        if (softBorderRatio < 3.0) {
          errors.push(
            `Canvas "${canvas.id}" (${polarity}) borderControlSoft (${p.borderControl}) WCAG 1.4.11 contrast on ${groundKey} (${ground}) < 3.0:1 (${softBorderRatio.toFixed(2)}:1)`
          );
        }
        const swTrackRatio = contrastRatio(swTrack, ground);
        if (swTrackRatio < 3.0) {
          errors.push(
            `Canvas "${canvas.id}" (${polarity}) switchTrack (${swTrack}) WCAG 1.4.11 contrast on ${groundKey} (${ground}) < 3.0:1 (${swTrackRatio.toFixed(2)}:1)`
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

  // 2b. Five semantic status groups across all 4 canvases × 5 surfaces + solidHover (WCAG 2.1 AA >= 4.5:1 & 1.4.11 >= 3.0:1)
  for (const polarity of ["light", "dark"] as const) {
    for (const [statusName, group] of Object.entries(TONE_STATUS_SCHEMA[polarity])) {
      const solidRatio = contrastRatio(group.onSolid, group.solid);
      if (solidRatio < 4.5) {
        errors.push(
          `Status "${statusName}" (${polarity}) onSolid (${group.onSolid}) on solid (${group.solid}) < 4.5:1 (${solidRatio.toFixed(2)}:1)`
        );
      }
      const solidHoverRatio = contrastRatio(group.onSolid, group.solidHover);
      if (solidHoverRatio < 4.5) {
        errors.push(
          `Status "${statusName}" (${polarity}) onSolid (${group.onSolid}) on solidHover (${group.solidHover}) < 4.5:1 (${solidHoverRatio.toFixed(2)}:1)`
        );
      }

      for (const canvas of TONE_CANVAS_PRESETS_SCHEMA) {
        const p = canvas[polarity];
        const softOnBg = compositeOverHex(group.soft, p.bg);
        const softOnSurface = compositeOverHex(group.soft, p.surface);
        for (const [groundName, groundHex] of [
          ["bg", p.bg],
          ["surface", p.surface],
          ["subtle", p.subtle],
          ["popover", p.popover],
          ["stage", p.stage],
          ["soft@bg", softOnBg],
          ["soft@surface", softOnSurface],
        ] as const) {
          const inkRatio = contrastRatio(group.ink, groundHex);
          if (inkRatio < 4.5) {
            errors.push(
              `Canvas "${canvas.id}" status "${statusName}" (${polarity}) ink (${group.ink}) on ${groundName} (${groundHex}) < 4.5:1 (${inkRatio.toFixed(2)}:1)`
            );
          }
        }
        for (const [groundName, groundHex] of [
          ["bg", p.bg],
          ["surface", p.surface],
          ["subtle", p.subtle],
          ["popover", p.popover],
          ["stage", p.stage],
        ] as const) {
          const iconRatio = contrastRatio(group.base, groundHex);
          if (iconRatio < 3.0) {
            errors.push(
              `Canvas "${canvas.id}" status "${statusName}" (${polarity}) base icon (${group.base}) WCAG 1.4.11 contrast on ${groundName} (${groundHex}) < 3.0:1 (${iconRatio.toFixed(2)}:1)`
            );
          }
        }
      }
    }
  }

  // 2c. Neutral chart-3 non-text contrast (>= 3.0:1 on default bg/stage) + light warning-solid guardrail
  for (const polarity of ["light", "dark"] as const) {
    const defCanvas = TONE_DEFAULT_CANVAS_SCHEMA[polarity];
    const chart3 = TONE_CHART_SCHEMA[polarity].chart3;
    for (const [groundName, groundHex] of [
      ["bg", defCanvas.bg],
      ["stage", defCanvas.stage],
    ] as const) {
      const ratio = contrastRatio(chart3, groundHex);
      if (ratio < 3.0) {
        errors.push(
          `Chart (${polarity}) chart3 (${chart3}) WCAG 1.4.11 contrast on default ${groundName} (${groundHex}) < 3.0:1 (${ratio.toFixed(2)}:1)`
        );
      }
    }
  }
  const lightWarning = TONE_STATUS_SCHEMA.light.warning;
  const warningOnSolidRatio = contrastRatio(lightWarning.onSolid, lightWarning.solid);
  if (warningOnSolidRatio < 7.0) {
    errors.push(
      `Light warning.solid (${lightWarning.solid}) is below 3.0:1 on white ground and MUST maintain >= 7.0:1 onSolid contrast (got ${warningOnSolidRatio.toFixed(2)}:1) plus border stroke pairing.`
    );
  }

  // 3. Matte button discipline: zero glossy top sheen & zero shiny white inset top bevel (Light & Dark, 3- or 4-length syntax)
  for (const polarity of ["light", "dark"] as const) {
    const el = TONE_ELEVATION_SCHEMA[polarity];
    if (el.bevelSheen !== "none") {
      errors.push(`${polarity} --tone-bevel-sheen must be "none" (got "${el.bevelSheen}")`);
    }
    for (const key of ["bevelPrimary", "bevelSolid"] as const) {
      if (/inset\s+0\s+1px\s+0(?:\s+0)?\s+rgba\(\s*255\s*,\s*255\s*,\s*255/i.test(el[key])) {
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

  // 5. Dark glass invariants: brightness === "1", all saturate <= 150%, all dark fill top white alpha <= 0.06
  const darkBrightness: string = TONE_GLASS_SCHEMA.dark.brightness;
  if (darkBrightness !== "1") {
    errors.push(`Dark glass brightness must be "1" (got "${darkBrightness}")`);
  }
  const darkSaturates: Array<[string, string]> = [
    ["base", TONE_GLASS_SCHEMA.dark.saturate],
    ["bar", TONE_GLASS_SCHEMA.dark.barSaturate],
    ["pill", TONE_GLASS_SCHEMA.dark.pillSaturate],
    ["floating", TONE_GLASS_SCHEMA.dark.floating.saturate],
    ["media", TONE_GLASS_SCHEMA.dark.media.saturate],
    ...Object.entries(TONE_GLASS_SCHEMA.dark.clarity).flatMap(
      ([name, preset]): Array<[string, string]> => [
        [`clarity.${name}`, preset.saturate],
        [`clarity.${name}.media`, preset.mediaSaturate],
        [`clarity.${name}.pill`, preset.pillSaturate],
      ]
    ),
  ];
  for (const [label, rawSat] of darkSaturates) {
    const sat = Number.parseFloat(rawSat);
    if (Number.isNaN(sat) || sat > 150) {
      errors.push(`Dark glass "${label}" saturate (${rawSat}) exceeds 150%`);
    }
  }
  const darkFills: Array<[string, string]> = [
    ["fill", TONE_GLASS_SCHEMA.dark.fill],
    ["fillClear", TONE_GLASS_SCHEMA.dark.fillClear],
    ["fillElevated", TONE_GLASS_SCHEMA.dark.fillElevated],
    ["pillFill", TONE_GLASS_SCHEMA.dark.pillFill],
  ];
  for (const [label, gradient] of darkFills) {
    for (const match of gradient.matchAll(/rgba\(255,\s*255,\s*255,\s*(0?\.\d+|1(?:\.0+)?)\)/g)) {
      const alpha = Number(match[1]);
      if (alpha > 0.06) {
        errors.push(`Dark glass "${label}" white alpha (${alpha}) exceeds 0.06 glare ceiling`);
      }
    }
  }

  // 5b. Unified 4-stop Liquid Glass translucency ([0.30, 0.94]), blur >= 10px, 1:1 media alias & monotonic clarity ladder
  for (const polarity of ["light", "dark"] as const) {
    const gl = TONE_GLASS_SCHEMA[polarity];
    const minAlpha = 0.3;
    const maxAlpha = 0.94;

    const floatingStops = [
      ["clear", gl.clarity.clear.floatingBg, gl.clarity.clear.floatingBlur],
      ["regular", gl.floating.bg, gl.floating.blur],
      ["frosted", gl.clarity.frosted.floatingBg, gl.clarity.frosted.floatingBlur],
      ["tinted", gl.clarity.tinted.floatingBg, gl.clarity.tinted.floatingBlur],
    ] as const;

    const barStops = [
      ["clear", gl.clarity.clear.barBg, gl.clarity.clear.barBlur],
      ["regular", gl.barBg, gl.barBlur],
      ["frosted", gl.clarity.frosted.barBg, gl.clarity.frosted.barBlur],
      ["tinted", gl.clarity.tinted.barBg, gl.clarity.tinted.barBlur],
    ] as const;

    for (const [role, stops] of [
      ["floating", floatingStops],
      ["bar", barStops],
    ] as const) {
      const alphas: number[] = [];
      const blurs: number[] = [];
      for (const [stopName, rawBg, rawBlur] of stops) {
        const a = parseColorRgba(rawBg).a;
        const b = Number.parseFloat(rawBlur);
        alphas.push(a);
        blurs.push(b);
        if (a < minAlpha || a > maxAlpha) {
          errors.push(
            `Unified Liquid Glass ${role}.${stopName} (${polarity}) alpha (${a}) outside [${minAlpha}, ${maxAlpha}]`
          );
        }
        if (Number.isNaN(b) || b < 10) {
          errors.push(
            `Unified Liquid Glass ${role}.${stopName} (${polarity}) blur (${rawBlur}) must be >= 10px`
          );
        }
      }
      if (!(alphas[0]! < alphas[1]! && alphas[1]! < alphas[2]! && alphas[2]! < alphas[3]!)) {
        errors.push(
          `Unified Liquid Glass ${role} alpha ladder (${polarity}) must stay strictly monotonic: clear=${alphas[0]} < regular=${alphas[1]} < frosted=${alphas[2]} < tinted=${alphas[3]}`
        );
      }
      if (!(blurs[0]! < blurs[1]! && blurs[1]! < blurs[2]! && blurs[2]! < blurs[3]!)) {
        errors.push(
          `Unified Liquid Glass ${role} blur ladder (${polarity}) must stay strictly monotonic: clear=${blurs[0]} < regular=${blurs[1]} < frosted=${blurs[2]} < tinted=${blurs[3]}`
        );
      }
    }

    if (
      gl.media.bg !== gl.floating.bg ||
      gl.media.blur !== gl.floating.blur ||
      gl.media.saturate !== gl.floating.saturate
    ) {
      errors.push(`Unified Liquid Glass (${polarity}) media alias must match floating 1:1`);
    }
    for (const stopName of ["clear", "frosted", "tinted"] as const) {
      const preset = gl.clarity[stopName];
      if (
        preset.mediaBg !== preset.floatingBg ||
        preset.mediaBlur !== preset.floatingBlur ||
        preset.mediaSaturate !== preset.saturate
      ) {
        errors.push(
          `Unified Liquid Glass clarity.${stopName} (${polarity}) media alias must match floating 1:1`
        );
      }
    }
  }

  // 6. Symmetrical switch geometry invariant: width - 2*pad - thumb === travel
  const sw = TONE_GEOMETRY_SCHEMA.switchTrack;
  if (sw.width - 2 * sw.pad - sw.thumb !== sw.travel) {
    errors.push(
      `Switch geometry mismatch: ${sw.width} - 2*${sw.pad} - ${sw.thumb} !== ${sw.travel}`
    );
  }

  // 7. Single-source motion physics invariants (restraint overshoot ceiling, exit acceleration & speed hierarchy)
  const lightSkel = parseColorRgba(TONE_SKELETON_SCHEMA.light.shimmer);
  const darkSkel = parseColorRgba(TONE_SKELETON_SCHEMA.dark.shimmer);
  if (!(lightSkel.a > 0 && lightSkel.a <= 0.75)) {
    errors.push(`Light skeleton shimmer alpha (${lightSkel.a}) must stay in (0, 0.75]`);
  }
  if (!(darkSkel.a > 0 && darkSkel.a <= 0.08)) {
    errors.push(
      `Dark skeleton shimmer alpha (${darkSkel.a}) must stay in (0, 0.08] to prevent dark-mode glare`
    );
  }
  const durs = TONE_MOTION_SCHEMA.durationsMs;
  if (!(durs.skeleton >= 800 && durs.skeleton <= 3000)) {
    errors.push(`Motion skeleton duration (${durs.skeleton}ms) outside [800, 3000]ms budget`);
  }
  if (!(durs.micro < durs.control && durs.pageExit < durs.pageEnter && durs.surface < durs.sheet)) {
    errors.push(
      `Motion exit durations must be strictly shorter than paired entrances (micro=${durs.micro} < control=${durs.control}, pageExit=${durs.pageExit} < pageEnter=${durs.pageEnter}, surface=${durs.surface} < sheet=${durs.sheet})`
    );
  }
  const exitMid = evaluateCubicBezier(TONE_MOTION_SCHEMA.easings.exit, 0.5);
  const exitSpatialMid = evaluateCubicBezier(TONE_MOTION_SCHEMA.easings.exitSpatial, 0.5);
  const enterMid = evaluateCubicBezier(TONE_MOTION_SCHEMA.easings.out, 0.5);
  if (!(exitMid < 0.5 && exitSpatialMid < 0.5 && enterMid > 0.75)) {
    errors.push(
      `Motion easing polarity mismatch: exit curves must accelerate (midpoint < 0.5, got exit=${exitMid.toFixed(3)}, exitSpatial=${exitSpatialMid.toFixed(3)}) while entrance curve must decelerate rapidly (out midpoint > 0.75, got ${enterMid.toFixed(3)})`
    );
  }
  for (const [presetName, metrics] of Object.entries(TONE_MOTION_RESOLVED.metrics)) {
    if (metrics.stiffness <= 0 || metrics.damping <= 0 || metrics.mass <= 0) {
      errors.push(`Motion spring "${presetName}" must have strictly positive k/c/m`);
    }
    if (metrics.overshootPct > 4.0) {
      errors.push(
        `Motion spring "${presetName}" overshoot (${metrics.overshootPct}%) exceeds Tone UI 4% restraint ceiling`
      );
    }
    if (metrics.roundedSettleMs < 100 || metrics.roundedSettleMs > 450) {
      errors.push(
        `Motion spring "${presetName}" roundedSettleMs (${metrics.roundedSettleMs}ms) outside [100, 450]ms budget`
      );
    }
  }

  if (errors.length > 0) {
    throw new Error(`[tokens/schema] Schema validation failed:\n- ${errors.join("\n- ")}`);
  }

  return { ok: true, checkedCanvases: TONE_CANVAS_PRESETS_SCHEMA.length };
}
