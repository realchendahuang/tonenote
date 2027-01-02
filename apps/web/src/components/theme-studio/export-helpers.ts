import {
  DEFAULT_TONE_GLASS,
  TONE_ACCENT_PRESETS,
  TONE_BRAND_HOUSE,
  type DerivedToneTheme,
  type ToneThemeConfig,
} from "@tonenote/core";
import { copyTextWithFallback } from "@/lib/clipboard";

export { copyTextWithFallback };

/** Static `/r/tone/themes/<preset>.json` files shipped in pure-static builds (derived from core non-radix presets). */
const STATIC_THEME_PRESET_IDS = new Set(
  TONE_ACCENT_PRESETS.filter((preset) => !preset.id.startsWith("radix-")).map((preset) => preset.id)
);

export function buildThemeCliCommand(
  themeConfig: Required<ToneThemeConfig>,
  derivedTheme: DerivedToneTheme
): string {
  const normalizedAccent = themeConfig.accent.trim().toLowerCase();
  const hasDefaultScaleAndShape =
    themeConfig.font === "misans" &&
    themeConfig.fontSize === "15" &&
    themeConfig.density === "default" &&
    themeConfig.fontWeight === "normal" &&
    themeConfig.radius === "md" &&
    themeConfig.glass === DEFAULT_TONE_GLASS;
  if (
    STATIC_THEME_PRESET_IDS.has(normalizedAccent) &&
    themeConfig.canvas === "sand" &&
    hasDefaultScaleAndShape
  ) {
    return `npx shadcn@latest add "${TONE_BRAND_HOUSE.siteUrl}/r/tone/themes/${normalizedAccent}.json"`;
  }
  const extraFlags = [
    themeConfig.fontSize !== "15" ? `--size ${themeConfig.fontSize}` : "",
    themeConfig.density !== "default" ? `--density ${themeConfig.density}` : "",
    themeConfig.fontWeight !== "normal" ? `--weight ${themeConfig.fontWeight}` : "",
    themeConfig.radius !== "md" ? `--radius ${themeConfig.radius}` : "",
    themeConfig.glass !== DEFAULT_TONE_GLASS ? `--glass ${themeConfig.glass}` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `node ~/.agents/skills/tone-ui/scripts/tone.mjs theme --accent "${derivedTheme.accentHex}" --canvas ${themeConfig.canvas} --font ${themeConfig.font}${extraFlags ? ` ${extraFlags}` : ""} --out src/styles/tone-theme-override.css`;
}

export function buildThemeExportText(
  kind: "css" | "cli" | "ai" | "link",
  themeConfig: Required<ToneThemeConfig>,
  derivedTheme: DerivedToneTheme,
  mode: "light" | "dark"
): string {
  if (kind === "css") return derivedTheme.css;
  if (kind === "cli") return buildThemeCliCommand(themeConfig, derivedTheme);
  if (kind === "ai") {
    const cliCmd = buildThemeCliCommand(themeConfig, derivedTheme);
    return [
      `Apply this Tone UI theme (8 dimensions, preserving --tone-glass-* & --tone-g2-scale):`,
      `- accent: ${themeConfig.accent} (${derivedTheme.accentHex.toUpperCase()})`,
      `- canvas: ${themeConfig.canvas}`,
      `- font: ${themeConfig.font}`,
      `- fontSize: ${themeConfig.fontSize}px`,
      `- density: ${themeConfig.density}`,
      `- fontWeight: ${themeConfig.fontWeight}`,
      `- radius: ${themeConfig.radius}`,
      `- glass: ${themeConfig.glass}%`,
      `- mode: ${mode}`,
      ``,
      `Run:`,
      cliCmd,
    ].join("\n");
  }
  if (typeof window === "undefined") return "";
  const url = new URL(window.location.href);
  url.searchParams.set("accent", themeConfig.accent);
  if (themeConfig.canvas !== "neutral") {
    url.searchParams.set("canvas", themeConfig.canvas);
  } else {
    url.searchParams.delete("canvas");
  }
  if (themeConfig.font !== "misans") {
    url.searchParams.set("font", themeConfig.font);
  } else {
    url.searchParams.delete("font");
  }
  if (themeConfig.fontSize !== "15") {
    url.searchParams.set("size", themeConfig.fontSize);
  } else {
    url.searchParams.delete("size");
  }
  if (themeConfig.density !== "default") {
    url.searchParams.set("density", themeConfig.density);
  } else {
    url.searchParams.delete("density");
  }
  if (themeConfig.fontWeight !== "normal") {
    url.searchParams.set("weight", themeConfig.fontWeight);
  } else {
    url.searchParams.delete("weight");
  }
  if (themeConfig.radius !== "md") {
    url.searchParams.set("radius", themeConfig.radius);
  } else {
    url.searchParams.delete("radius");
  }
  if (themeConfig.glass !== DEFAULT_TONE_GLASS) {
    url.searchParams.set("glass", String(themeConfig.glass));
  } else {
    url.searchParams.delete("glass");
  }
  url.searchParams.set("mode", mode);
  return url.toString();
}
