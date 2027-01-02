/**
 * Tone UI — Single-Source Cross-Framework Component Geometry Schema
 *
 * Shared by React 19 (`modules/ui/*`), Pure CSS (`@tone-ui/css`), Vue 3 (`@tone-ui/vue`),
 * and Vanilla HTML. Prevents cross-framework px drift.
 */

export const TONE_GEOMETRY_SCHEMA = {
  radius: {
    sm: 6,
    md: 10,
    lg: 16,
    xl: 22,
    pill: 9999,
  },
  /**
   * Authentic Apple G² optical compensation factors under CSS `@supports (corner-shape: squircle)`.
   * Counteracts `superellipse(k)` 45° corner-inset shrinkage so perceived corner softness matches
   * Apple `CALayerCornerCurve.continuous` (`cornerSmoothing ≈ 0.6`).
   */
  g2Compensation: {
    none: 1,
    sm: 1.35,
    md: 1.55,
    lg: 1.65,
    full: 1.75,
  },
  controlHeight: {
    default: 36,
    sm: 32,
    md: 36,
    lg: 42,
  },
  button: {
    pxXs: 10,
    pxSm: 12,
    pxMd: 16,
    pxLg: 20,
    gap: 6,
  },
  input: {
    pxSm: 12,
    pxMd: 14,
    pxLg: 14,
  },
  controlRow: {
    gap: 10,
    checkboxSize: 16,
    radioSize: 16,
  },
  switchTrack: {
    width: 40,
    height: 22,
    pad: 2,
    thumb: 18,
    travel: 18,
  },
} as const;
