import { deriveToneOklchTheme, type ToneThemeConfig } from "../theme-engine.ts";
import { setToneDensity, setToneFontSize, setToneFontWeight, setToneRadius } from "./dom-state.ts";
export {
  getToneDensity,
  getToneFontSize,
  getToneFontWeight,
  getToneMode,
  getToneRadius,
  setToneDensity,
  setToneFontSize,
  setToneFontWeight,
  setToneMode,
  setToneMotionMode,
  setToneRadius,
  setToneSurfaceMode,
  type ToneColorMode,
  type ToneDensity,
  type ToneFontSize,
  type ToneFontWeight,
  type ToneRadius,
  type ToneSurfaceMode,
} from "./dom-state.ts";

const RUNTIME_THEME_STYLE_ID = "tone-runtime-theme";

/**
 * Applies a WCAG-verified OKLCH theme configuration dynamically into `<style id="tone-runtime-theme">`.
 * Works identically in React, Vue, Svelte, Angular, and plain HTML pages.
 */
export function applyToneTheme(config: ToneThemeConfig, doc?: Document): string {
  const derived = deriveToneOklchTheme(config);
  const targetDoc = doc ?? (typeof document !== "undefined" ? document : null);
  if (targetDoc) {
    let styleEl = targetDoc.getElementById(RUNTIME_THEME_STYLE_ID) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = targetDoc.createElement("style");
      styleEl.id = RUNTIME_THEME_STYLE_ID;
      targetDoc.head.appendChild(styleEl);
    }
    styleEl.textContent = derived.css;
    const root = targetDoc.documentElement;
    if (config.fontSize !== undefined) setToneFontSize(derived.fontSize, root);
    if (config.density !== undefined) setToneDensity(derived.density, root);
    if (config.fontWeight !== undefined) setToneFontWeight(derived.fontWeight, root);
    if (config.radius !== undefined) setToneRadius(derived.radius, root);
  }
  return derived.css;
}
