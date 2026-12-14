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
