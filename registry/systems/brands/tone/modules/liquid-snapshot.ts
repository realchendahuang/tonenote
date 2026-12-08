"use client";

/**
 * Tone UI names for the vendored DOM snapshot.
 *
 * `liquid-glass/dom-snapshot.ts` is vendored from bilalgursen/liquid-glass (MIT, see
 * `liquid-glass/LICENSE`): it paints the page into a 2D canvas, which is what the glass bends.
 * Its documented limits apply (no shadows, conic gradients, masks, rotation or pseudo-elements).
 */

export {
  drawAround as drawToneAroundSnapshot,
  drawDom as drawToneDomSnapshot,
} from "./liquid-glass/dom-snapshot";

export type { DomSnapshotOptions as ToneDomSnapshotOptions } from "./liquid-glass/dom-snapshot";
