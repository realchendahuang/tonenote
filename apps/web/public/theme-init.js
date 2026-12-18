(function () {
  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeMatchDark() {
    try {
      return typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
        : false;
    } catch {
      return false;
    }
  }

  function activateAsyncStylesheets() {
    const links = document.querySelectorAll('link[data-tone-async-stylesheet="true"]');
    for (const link of links) {
      if (link.media === "all") continue;
      if (link.sheet) {
        link.media = "all";
      } else {
        link.addEventListener(
          "load",
          function () {
            this.media = "all";
          },
          { once: true }
        );
      }
    }
  }

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function createNullMap(entries) {
    const map = Object.create(null);
    for (const [k, v] of Object.entries(entries)) {
      map[k] = v;
    }
    return map;
  }

  try {
    let params = null;
    try {
      params = new URLSearchParams(window.location.search);
    } catch {
      params = null;
    }

    let urlMode = params ? params.get("mode") : null;
    if (urlMode !== "dark" && urlMode !== "light") urlMode = null;

    const storedMode =
      urlMode || safeStorageGet("tone-ui-color-mode") || safeStorageGet("tonenote-color-mode");
    const mode =
      storedMode === "dark" || storedMode === "light"
        ? storedMode
        : safeMatchDark()
          ? "dark"
          : "light";

    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
      root.setAttribute("data-tone-mode", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
      root.removeAttribute("data-tone-mode");
    }

    // Early zero-FOUC theme hydration for persisted or URL-shared canvas/accent/font/scale/density/weight/radius.
    // Injected via <style id="tone-dynamic-theme"> (never root.style) so inline styles stay 0
    // and print/high-contrast media queries remain intact until full OKLCH derivation mounts.
    const VALID_SIZES = createNullMap({
      12: true,
      13: true,
      14: true,
      15: true,
      16: true,
      17: true,
      18: true,
      19: true,
      20: true,
    });
    const VALID_WEIGHTS = createNullMap({ light: true, normal: true, bold: true });
    const VALID_RADII = createNullMap({ none: true, sm: true, md: true, lg: true, full: true });

    let accent = "obsidian";
    let canvas = "neutral";
    let font = "misans";
    let fontSize = "15";
    let density = "default";
    let fontWeight = "normal";
    let radius = "md";
    try {
      const rawCfg = safeStorageGet("tone-ui-theme-config");
      if (rawCfg) {
        const parsed = JSON.parse(rawCfg);
        if (parsed && typeof parsed.accent === "string") accent = parsed.accent;
        if (
          parsed &&
          (parsed.canvas === "sand" ||
            parsed.canvas === "neutral" ||
            parsed.canvas === "slate" ||
            parsed.canvas === "paper")
        ) {
          canvas = parsed.canvas;
        }
        if (
          parsed &&
          (parsed.font === "misans" ||
            parsed.font === "harmony" ||
            parsed.font === "oppo" ||
            parsed.font === "system")
        ) {
          font = parsed.font;
        }
        if (parsed && typeof parsed.fontSize === "string" && hasOwn(VALID_SIZES, parsed.fontSize)) {
          fontSize = parsed.fontSize;
        }
        if (
          parsed &&
          (parsed.density === "compact" ||
            parsed.density === "default" ||
            parsed.density === "spacious")
        ) {
          density = parsed.density;
        }
        if (
          parsed &&
          typeof parsed.fontWeight === "string" &&
          hasOwn(VALID_WEIGHTS, parsed.fontWeight)
        ) {
          fontWeight = parsed.fontWeight;
        }
        if (parsed && typeof parsed.radius === "string" && hasOwn(VALID_RADII, parsed.radius)) {
          radius = parsed.radius;
        }
      }
    } catch {
      // Ignore malformed stored theme config.
    }

    if (params) {
      const ua = params.get("accent");
      const uc = params.get("canvas");
      const uf = params.get("font");
      const us = params.get("size");
      const ud = params.get("density");
      const uw = params.get("weight");
      const ur = params.get("radius");
      if (ua) accent = ua;
      if (uc === "sand" || uc === "neutral" || uc === "slate" || uc === "paper") canvas = uc;
      if (uf === "misans" || uf === "harmony" || uf === "oppo" || uf === "system") font = uf;
      if (us && hasOwn(VALID_SIZES, us)) fontSize = us;
      if (ud === "compact" || ud === "default" || ud === "spacious") density = ud;
      if (uw && hasOwn(VALID_WEIGHTS, uw)) fontWeight = uw;
      if (ur && hasOwn(VALID_RADII, ur)) radius = ur;
    }

    if (fontSize !== "15") {
      root.setAttribute("data-tone-font-size", fontSize);
    } else {
      root.removeAttribute("data-tone-font-size");
    }
    if (density !== "default") {
      root.setAttribute("data-tone-density", density);
    } else {
      root.removeAttribute("data-tone-density");
    }
    if (fontWeight !== "normal") {
      root.setAttribute("data-tone-font-weight", fontWeight);
    } else {
      root.removeAttribute("data-tone-font-weight");
    }
    if (radius !== "md") {
      root.setAttribute("data-tone-radius", radius);
    } else {
      root.removeAttribute("data-tone-radius");
    }

    // Synced with packages/tokens/src/schema/palettes.ts (verified by theme-init.test.ts).
    const CANVASES = createNullMap({
      neutral: {
        light: {
          bg: "#ffffff",
          subtle: "#fafafa",
          surface: "#ffffff",
          stage: "#f4f4f5",
          ink: "#09090b",
          bar: "rgba(255, 255, 255, 0.84)",
        },
        dark: {
          bg: "#0a0a0b",
          subtle: "#121213",
          surface: "#171719",
          stage: "#222225",
          ink: "#fafafa",
          bar: "rgba(10, 10, 11, 0.82)",
        },
      },
      sand: {
        light: {
          bg: "#fdfdfc",
          subtle: "#f9f9f8",
          surface: "#ffffff",
          stage: "#f5f4f2",
          ink: "#171615",
          bar: "rgba(253, 253, 252, 0.84)",
        },
        dark: {
          bg: "#101010",
          subtle: "#161515",
          surface: "#1b1a19",
          stage: "#232221",
          ink: "#f5f4f2",
          bar: "rgba(16, 16, 16, 0.82)",
        },
      },
      slate: {
        light: {
          bg: "#fbfcfe",
          subtle: "#f5f8fc",
          surface: "#ffffff",
          stage: "#eff3f8",
          ink: "#0f172a",
          bar: "rgba(251, 252, 254, 0.84)",
        },
        dark: {
          bg: "#0d1117",
          subtle: "#111620",
          surface: "#161c28",
          stage: "#1e2636",
          ink: "#f1f5f9",
          bar: "rgba(13, 17, 23, 0.82)",
        },
      },
      paper: {
        light: {
          bg: "#fffcf0",
          subtle: "#f8f5ea",
          surface: "#fffdf7",
          stage: "#f2f0e5",
          ink: "#100f0f",
          bar: "rgba(255, 252, 240, 0.84)",
        },
        dark: {
          bg: "#100f0f",
          subtle: "#141312",
          surface: "#191716",
          stage: "#22201e",
          ink: "#e6e4da",
          bar: "rgba(16, 15, 15, 0.82)",
        },
      },
    });

    // AA-calibrated accent hints synced with packages/core/src/theme-engine.ts (verified by theme-init.test.ts).
    const ACCENT_HINTS = createNullMap({
      terracotta: {
        light: { accent: "#cc3a1d", ink: "#b92c11", onAccent: "#ffffff" },
        dark: { accent: "#c43519", ink: "#ff977d", onAccent: "#ffffff" },
      },
      cobalt: {
        light: { accent: "#006fca", ink: "#1d5796", onAccent: "#ffffff" },
        dark: { accent: "#0068c0", ink: "#70b8ff", onAccent: "#ffffff" },
      },
      forest: {
        light: { accent: "#1a7e64", ink: "#156f57", onAccent: "#ffffff" },
        dark: { accent: "#17785e", ink: "#1fd8a4", onAccent: "#ffffff" },
      },
      indigo: {
        light: { accent: "#5b5bd6", ink: "#5753c6", onAccent: "#ffffff" },
        dark: { accent: "#5b5bd6", ink: "#b1a9ff", onAccent: "#ffffff" },
      },
      crimson: {
        light: { accent: "#ce2d32", ink: "#bf2328", onAccent: "#ffffff" },
        dark: { accent: "#c6292e", ink: "#ff9592", onAccent: "#ffffff" },
      },
    });

    // Font preset stacks synced with TONE_FONT_PRESETS in packages/core/src/theme-engine.ts.
    const LATIN_SANS_CORE = '"Tone Sans", "InterVariable", "Inter Variable", "Inter"';
    const LATIN_DISPLAY_CORE =
      '"Tone Display", "Instrument Sans Variable", "Instrument Sans", "Tone Sans", "InterVariable", "Inter Variable", "Inter"';
    const OS_CJK_FALLBACK =
      '-apple-system, BlinkMacSystemFont, "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Hiragino Sans GB", "Microsoft YaHei UI", sans-serif';
    const FONT_PRESETS = createNullMap({
      harmony: {
        cssHref: "/fonts/tone-fonts-cjk-harmony.css",
        zhSans: `"Tone CJK Punct Harmony", "Tone CJK Punct", "Tone CJK Harmony", ${LATIN_SANS_CORE}, "HarmonyOS Sans", "HarmonyOS Sans SC", "Tone CJK Local", "Tone CJK Fallback", ${OS_CJK_FALLBACK}`,
        zhDisplay: `"Tone CJK Punct Harmony", "Tone CJK Punct", "Tone CJK Harmony", ${LATIN_DISPLAY_CORE}, "HarmonyOS Sans", "HarmonyOS Sans SC", "Tone CJK Local", "Tone CJK Fallback", ${OS_CJK_FALLBACK}`,
        enSans: `"Tone CJK Harmony", ${LATIN_SANS_CORE}, "HarmonyOS Sans", "HarmonyOS Sans SC", "Tone CJK Local", "Tone CJK Fallback", ${OS_CJK_FALLBACK}`,
        enDisplay: `"Tone CJK Harmony", ${LATIN_DISPLAY_CORE}, "HarmonyOS Sans", "HarmonyOS Sans SC", "Tone CJK Local", "Tone CJK Fallback", ${OS_CJK_FALLBACK}`,
      },
      oppo: {
        cssHref: "/fonts/tone-fonts-cjk-oppo.css",
        zhSans: `"Tone CJK Punct OPPO", "Tone CJK Punct", "Tone CJK OPPO", ${LATIN_SANS_CORE}, "OPPO Sans 4.0", "OPPO Sans", "Tone CJK Local", "Tone CJK Fallback", ${OS_CJK_FALLBACK}`,
        zhDisplay: `"Tone CJK Punct OPPO", "Tone CJK Punct", "Tone CJK OPPO", ${LATIN_DISPLAY_CORE}, "OPPO Sans 4.0", "OPPO Sans", "Tone CJK Local", "Tone CJK Fallback", ${OS_CJK_FALLBACK}`,
        enSans: `"Tone CJK OPPO", ${LATIN_SANS_CORE}, "OPPO Sans 4.0", "OPPO Sans", "Tone CJK Local", "Tone CJK Fallback", ${OS_CJK_FALLBACK}`,
        enDisplay: `"Tone CJK OPPO", ${LATIN_DISPLAY_CORE}, "OPPO Sans 4.0", "OPPO Sans", "Tone CJK Local", "Tone CJK Fallback", ${OS_CJK_FALLBACK}`,
      },
      system: {
        cssHref: null,
        zhSans: `${LATIN_SANS_CORE}, ${OS_CJK_FALLBACK}`,
        zhDisplay: `${LATIN_DISPLAY_CORE}, ${OS_CJK_FALLBACK}`,
        enSans: `${LATIN_SANS_CORE}, ${OS_CJK_FALLBACK}`,
        enDisplay: `${LATIN_DISPLAY_CORE}, ${OS_CJK_FALLBACK}`,
      },
    });

    const activeCanvas = hasOwn(CANVASES, canvas) ? CANVASES[canvas] : CANVASES.neutral;
    const themeColor = mode === "dark" ? activeCanvas.dark.bg : activeCanvas.light.bg;

    const isCustom = accent !== "obsidian" || canvas !== "neutral" || font !== "misans";
    if (isCustom) {
      const lightDecls = [];
      const darkDecls = [];
      let fontCss = "";

      if (canvas !== "neutral") {
        lightDecls.push(
          `--tone-bg:${activeCanvas.light.bg};`,
          `--tone-canvas-base:${activeCanvas.light.bg};`,
          `--tone-bg-subtle:${activeCanvas.light.subtle};`,
          `--tone-bg-surface:${activeCanvas.light.surface};`,
          `--tone-bg-card:${activeCanvas.light.surface};`,
          `--tone-bg-stage:${activeCanvas.light.stage};`,
          `--tone-glass-bar-bg:${activeCanvas.light.bar};`,
          `--tone-ink:${activeCanvas.light.ink};`
        );
        darkDecls.push(
          `--tone-bg:${activeCanvas.dark.bg};`,
          `--tone-canvas-base:${activeCanvas.dark.bg};`,
          `--tone-bg-subtle:${activeCanvas.dark.subtle};`,
          `--tone-bg-surface:${activeCanvas.dark.surface};`,
          `--tone-bg-card:${activeCanvas.dark.surface};`,
          `--tone-bg-stage:${activeCanvas.dark.stage};`,
          `--tone-glass-bar-bg:${activeCanvas.dark.bar};`,
          `--tone-ink:${activeCanvas.dark.ink};`
        );
      }

      const lowerAccent = (accent || "").trim().toLowerCase();
      if (hasOwn(ACCENT_HINTS, lowerAccent)) {
        const hint = ACCENT_HINTS[lowerAccent];
        lightDecls.push(
          `--tone-accent:${hint.light.accent};`,
          `--tone-accent-solid:${hint.light.accent};`,
          `--tone-accent-ink:${hint.light.ink};`,
          `--tone-ink-on-accent:${hint.light.onAccent};`
        );
        darkDecls.push(
          `--tone-accent:${hint.dark.accent};`,
          `--tone-accent-solid:${hint.dark.accent};`,
          `--tone-accent-ink:${hint.dark.ink};`,
          `--tone-ink-on-accent:${hint.dark.onAccent};`
        );
      } else if (/^#[0-9a-f]{6}$/i.test(lowerAccent)) {
        lightDecls.push(`--tone-accent:${lowerAccent};`, `--tone-accent-solid:${lowerAccent};`);
        darkDecls.push(`--tone-accent:${lowerAccent};`, `--tone-accent-solid:${lowerAccent};`);
      }

      if (font !== "misans" && hasOwn(FONT_PRESETS, font)) {
        const fontPreset = FONT_PRESETS[font];
        const pathname =
          window.location && window.location.pathname ? window.location.pathname : "";
        const urlLang = params ? (params.get("lang") || "").trim().toLowerCase() : "";
        const isSimplifiedChineseRoute =
          urlLang === "zh" || (!urlLang && /^\/zh(?:\/|$)/i.test(pathname));
        // Scope CJK sans/display overrides strictly to Simplified Chinese & English so /ja/* never hits Han-unification drift.
        fontCss =
          `:root:lang(zh),[lang^="zh"]{--tone-font-sans:${fontPreset.zhSans};--tone-font-display:${fontPreset.zhDisplay};}` +
          `[lang^="en"]{--tone-font-sans:${fontPreset.enSans};--tone-font-display:${fontPreset.enDisplay};}`;
        // Mirror GalleryProvider: only preload Simplified Chinese CJK font CSS on /zh/* routes (0 KB on /en, /ja, etc.).
        if (isSimplifiedChineseRoute && fontPreset.cssHref && document.head) {
          const fontLinkId = `tone-cjk-webfont-${font}`;
          if (!document.getElementById(fontLinkId)) {
            const fontLink = document.createElement("link");
            fontLink.id = fontLinkId;
            fontLink.rel = "stylesheet";
            fontLink.href = fontPreset.cssHref;
            document.head.appendChild(fontLink);
          }
        }
      }

      if (lightDecls.length > 0 || darkDecls.length > 0 || fontCss) {
        let style = document.getElementById("tone-dynamic-theme");
        if (!style) {
          style = document.createElement("style");
          style.id = "tone-dynamic-theme";
          style.setAttribute("data-tone-dynamic-theme", "true");
          document.head.appendChild(style);
        }
        const tokenRules =
          lightDecls.length > 0 || darkDecls.length > 0
            ? `:root{${lightDecls.join("")}}.dark,[data-theme="dark"],[data-tn-mode="dark"],[data-tone-mode="dark"]{${darkDecls.join("")}}`
            : "";
        style.textContent = `@layer components{@media screen{${tokenRules}${fontCss}}}`;
      }
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", themeColor);
    }
  } catch {
    // Ignore storage, URL, or matchMedia access errors during theme bootstrap.
  }

  // Activate non-blocking prerendered async stylesheets independently of theme bootstrap (strict CSP safe).
  try {
    activateAsyncStylesheets();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", activateAsyncStylesheets, { once: true });
    }
  } catch {
    // Ignore stylesheet activation errors in non-DOM environments.
  }
})();
