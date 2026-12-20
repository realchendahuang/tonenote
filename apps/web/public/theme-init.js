(function () {
  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }
  function safeDark() {
    try {
      return (
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      );
    } catch {
      return false;
    }
  }
  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }
  function toNullMap(src) {
    const map = Object.create(null);
    if (Array.isArray(src)) {
      for (const k of src) map[k] = true;
    } else {
      for (const [k, v] of Object.entries(src)) map[k] = v;
    }
    return map;
  }
  function activateAsyncStylesheets() {
    for (const link of document.querySelectorAll('link[data-tone-async-stylesheet="true"]')) {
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
  function pushCanvas(out, t, alpha) {
    out.push(
      `--tone-bg:${t[0]};--tone-canvas-base:${t[0]};--tone-bg-subtle:${t[1]};--tone-bg-surface:${t[2]};--tone-bg-card:${t[2]};--tone-bg-stage:${t[3]};--tone-glass-bar-bg:rgba(${t[5]}, ${alpha});--tone-ink:${t[4]};`
    );
  }

  try {
    let params = null;
    try {
      params = new URLSearchParams(window.location.search);
    } catch {
      params = null;
    }

    const urlMode = params ? params.get("mode") : null;
    const storedMode =
      (urlMode === "dark" || urlMode === "light" ? urlMode : null) ||
      safeGet("tone-ui-color-mode") ||
      safeGet("tonenote-color-mode");
    const mode =
      storedMode === "dark" || storedMode === "light" ? storedMode : safeDark() ? "dark" : "light";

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

    // Early zero-FOUC theme hydration via <style id="tone-dynamic-theme"> (never root.style).
    const VALID_CANVASES = toNullMap(["sand", "neutral", "slate", "paper"]);
    const VALID_FONTS = toNullMap(["misans", "harmony", "oppo", "system"]);
    const VALID_SIZES = toNullMap(["12", "13", "14", "15", "16", "17", "18", "19", "20"]);
    const VALID_DENSITIES = toNullMap(["compact", "default", "spacious"]);
    const VALID_WEIGHTS = toNullMap(["light", "normal", "bold"]);
    const VALID_RADII = toNullMap(["none", "sm", "md", "lg", "full"]);

    let accent = "obsidian";
    let canvas = "neutral";
    let font = "misans";
    let fontSize = "15";
    let density = "default";
    let fontWeight = "normal";
    let radius = "md";

    try {
      const rawCfg = safeGet("tone-ui-theme-config");
      if (rawCfg) {
        const p = JSON.parse(rawCfg);
        if (p) {
          if (typeof p.accent === "string") accent = p.accent;
          if (typeof p.canvas === "string" && hasOwn(VALID_CANVASES, p.canvas)) canvas = p.canvas;
          if (typeof p.font === "string" && hasOwn(VALID_FONTS, p.font)) font = p.font;
          if (typeof p.fontSize === "string" && hasOwn(VALID_SIZES, p.fontSize)) {
            fontSize = p.fontSize;
          }
          if (typeof p.density === "string" && hasOwn(VALID_DENSITIES, p.density)) {
            density = p.density;
          }
          if (typeof p.fontWeight === "string" && hasOwn(VALID_WEIGHTS, p.fontWeight)) {
            fontWeight = p.fontWeight;
          }
          if (typeof p.radius === "string" && hasOwn(VALID_RADII, p.radius)) radius = p.radius;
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
      if (uc && hasOwn(VALID_CANVASES, uc)) canvas = uc;
      if (uf && hasOwn(VALID_FONTS, uf)) font = uf;
      if (us && hasOwn(VALID_SIZES, us)) fontSize = us;
      if (ud && hasOwn(VALID_DENSITIES, ud)) density = ud;
      if (uw && hasOwn(VALID_WEIGHTS, uw)) fontWeight = uw;
      if (ur && hasOwn(VALID_RADII, ur)) radius = ur;
    }

    const syncAttr = (name, val, def) =>
      val !== def ? root.setAttribute(name, val) : root.removeAttribute(name);
    syncAttr("data-tone-font-size", fontSize, "15");
    syncAttr("data-tone-density", density, "default");
    syncAttr("data-tone-font-weight", fontWeight, "normal");
    syncAttr("data-tone-radius", radius, "md");

    // Synced with packages/tokens/src/schema/palettes.ts (verified by theme-init.test.ts).
    // Tuple: [[light: bg, subtle, surface, stage, ink, barRgb], [dark: ...]]
    const CANVASES = toNullMap({
      neutral: [
        ["#ffffff", "#fafafa", "#ffffff", "#f4f4f5", "#09090b", "255, 255, 255"],
        ["#0a0a0b", "#121213", "#171719", "#222225", "#fafafa", "10, 10, 11"],
      ],
      sand: [
        ["#fdfdfc", "#f9f9f8", "#ffffff", "#f5f4f2", "#171615", "253, 253, 252"],
        ["#101010", "#161515", "#1b1a19", "#232221", "#f5f4f2", "16, 16, 16"],
      ],
      slate: [
        ["#fbfcfe", "#f5f8fc", "#ffffff", "#eff3f8", "#0f172a", "251, 252, 254"],
        ["#0d1117", "#111620", "#161c28", "#1e2636", "#f1f5f9", "13, 17, 23"],
      ],
      paper: [
        ["#fffcf0", "#f8f5ea", "#fffdf7", "#f2f0e5", "#100f0f", "255, 252, 240"],
        ["#100f0f", "#141312", "#191716", "#22201e", "#e6e4da", "16, 15, 15"],
      ],
    });

    // AA-calibrated accent hints synced with packages/core/src/theme-engine.ts (verified by theme-init.test.ts).
    // Tuple: [lightAccent, lightInk, darkAccent, darkInk] (onAccent="#ffffff")
    const ACCENT_HINTS = toNullMap({
      terracotta: ["#cc3a1d", "#b92c11", "#c43519", "#ff977d"],
      cobalt: ["#006fca", "#1d5796", "#0068c0", "#70b8ff"],
      forest: ["#1a7e64", "#156f57", "#17785e", "#1fd8a4"],
      indigo: ["#5b5bd6", "#5753c6", "#5b5bd6", "#b1a9ff"],
      crimson: ["#ce2d32", "#bf2328", "#c6292e", "#ff9592"],
    });

    // Font preset metadata synced with TONE_FONT_PRESETS in packages/core/src/theme-engine.ts.
    const LATIN_SANS = '"Tone Sans", "InterVariable", "Inter Variable", "Inter"';
    const LATIN_DISPLAY = `"Tone Display", "Instrument Sans Variable", "Instrument Sans", ${LATIN_SANS}`;
    const OS_CJK =
      '-apple-system, BlinkMacSystemFont, "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Hiragino Sans GB", "Microsoft YaHei UI", sans-serif';
    const FONT_PRESETS = toNullMap({
      harmony: [
        "/fonts/tone-fonts-cjk-harmony.css",
        "Harmony",
        '"HarmonyOS Sans", "HarmonyOS Sans SC"',
      ],
      oppo: ["/fonts/tone-fonts-cjk-oppo.css", "OPPO", '"OPPO Sans 4.0", "OPPO Sans"'],
      system: [null, null, null],
    });

    const activeCanvas = hasOwn(CANVASES, canvas) ? CANVASES[canvas] : CANVASES.neutral;
    const themeColor = mode === "dark" ? activeCanvas[1][0] : activeCanvas[0][0];

    if (accent !== "obsidian" || canvas !== "neutral" || font !== "misans") {
      const lightDecls = [];
      const darkDecls = [];
      let fontCss = "";

      if (canvas !== "neutral") {
        pushCanvas(lightDecls, activeCanvas[0], "0.84");
        pushCanvas(darkDecls, activeCanvas[1], "0.82");
      }

      const lowerAccent = (accent || "").trim().toLowerCase();
      if (hasOwn(ACCENT_HINTS, lowerAccent)) {
        const h = ACCENT_HINTS[lowerAccent];
        lightDecls.push(
          `--tone-accent:${h[0]};--tone-accent-solid:${h[0]};--tone-accent-ink:${h[1]};--tone-ink-on-accent:#ffffff;`
        );
        darkDecls.push(
          `--tone-accent:${h[2]};--tone-accent-solid:${h[2]};--tone-accent-ink:${h[3]};--tone-ink-on-accent:#ffffff;`
        );
      } else if (/^#[0-9a-f]{6}$/i.test(lowerAccent)) {
        const decl = `--tone-accent:${lowerAccent};--tone-accent-solid:${lowerAccent};`;
        lightDecls.push(decl);
        darkDecls.push(decl);
      }

      if (font !== "misans" && hasOwn(FONT_PRESETS, font)) {
        const [cssHref, tag, osFamily] = FONT_PRESETS[font];
        const buildStack = (latin, isZh) => {
          if (!tag) return `${latin}, ${OS_CJK}`;
          const prefix = isZh
            ? `"Tone CJK Punct ${tag}", "Tone CJK Punct", "Tone CJK ${tag}", `
            : `"Tone CJK ${tag}", `;
          return `${prefix}${latin}, ${osFamily}, "Tone CJK Local", "Tone CJK Fallback", ${OS_CJK}`;
        };
        const pathname =
          window.location && window.location.pathname ? window.location.pathname : "";
        const urlLang = params ? (params.get("lang") || "").trim().toLowerCase() : "";
        const isZhRoute = urlLang === "zh" || (!urlLang && /^\/zh(?:\/|$)/i.test(pathname));
        // Scope CJK overrides strictly to zh/en so /ja/* never hits Han-unification drift.
        fontCss =
          `:root:lang(zh),[lang^="zh"]{--tone-font-sans:${buildStack(LATIN_SANS, true)};--tone-font-display:${buildStack(LATIN_DISPLAY, true)};}` +
          `[lang^="en"]{--tone-font-sans:${buildStack(LATIN_SANS, false)};--tone-font-display:${buildStack(LATIN_DISPLAY, false)};}`;
        if (isZhRoute && cssHref && document.head) {
          const id = `tone-cjk-webfont-${font}`;
          if (!document.getElementById(id)) {
            const link = document.createElement("link");
            link.id = id;
            link.rel = "stylesheet";
            link.href = cssHref;
            document.head.appendChild(link);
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
    if (meta) meta.setAttribute("content", themeColor);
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
