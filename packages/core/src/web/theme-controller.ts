import { deriveToneOklchTheme, type ToneThemeConfig } from "../theme-engine.ts";
export {
  getToneDensity,
  getToneMode,
  setToneDensity,
  setToneFontSize,
  setToneMode,
  setToneMotionMode,
  setToneSurfaceMode,
  type ToneColorMode,
  type ToneDensity,
  type ToneFontSize,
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
  }
  return derived.css;
}
