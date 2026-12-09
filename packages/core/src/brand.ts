/* ==========================================================================
 * Brand House Configuration — Single Source of Truth
 *
 * Rename `houseName` / `systemName` here to rebrand the entire design system
 * across the site shell, metadata, and generated exports.
 * ========================================================================== */

import type { ToneAccentPresetId, ToneCanvasTintKnob } from "./theme-engine.ts";

export interface BrandHouseConfig {
  readonly houseName: string;
  readonly systemName: string;
  readonly shortName: string;
  readonly repoUrl: string;
  readonly siteUrl: string;
  readonly license: string;
  readonly defaultAccent: ToneAccentPresetId;
  readonly defaultTint: ToneCanvasTintKnob;
}

export const TONE_BRAND_HOUSE: BrandHouseConfig = {
  houseName: "Tone",
  systemName: "Tone UI",
  shortName: "Tone",
  repoUrl: "https://github.com/realchendahuang/tonenote",
  siteUrl: "https://tonenote.chendahuang.com",
  license: "MIT",
  defaultAccent: "terracotta",
  defaultTint: "pure",
} as const;
