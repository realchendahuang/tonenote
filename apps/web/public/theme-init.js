(function () {
  try {
    var params = null;
    try {
      params = new URLSearchParams(window.location.search);
    } catch {
      params = null;
    }

    var urlMode = params ? params.get("mode") : null;
    if (urlMode !== "dark" && urlMode !== "light") urlMode = null;

    var storedMode =
      urlMode ||
      window.localStorage.getItem("tone-ui-color-mode") ||
      window.localStorage.getItem("tonenote-color-mode");
    var mode =
      storedMode === "dark" || storedMode === "light"
        ? storedMode
        : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    var root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
      root.setAttribute("data-tone-mode", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
      root.removeAttribute("data-tone-mode");
    }

    // Early zero-FOUC theme hydration for persisted or URL-shared canvas/accent/font
    // Injected via <style id="tone-dynamic-theme"> (never root.style) so inline styles stay 0
    // and print/high-contrast media queries remain intact until full OKLCH derivation mounts.
    var accent = "obsidian";
    var canvas = "sand";
    var font = "misans";
    try {
      var rawCfg = window.localStorage.getItem("tone-ui-theme-config");
      if (rawCfg) {
        var parsed = JSON.parse(rawCfg);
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
      }
    } catch {
      // Ignore malformed stored theme config.
    }

    if (params) {
      var ua = params.get("accent");
      var uc = params.get("canvas");
      var uf = params.get("font");
      if (ua) accent = ua;
      if (uc === "sand" || uc === "neutral" || uc === "slate" || uc === "paper") canvas = uc;
      if (uf === "misans" || uf === "harmony" || uf === "oppo" || uf === "system") font = uf;
    }

    var CANVASES = {
      sand: {
        light: {
          bg: "#f7f7f5",
          subtle: "#f2f2ef",
          surface: "#ffffff",
          stage: "#eeeeea",
          ink: "#1a1a17",
          bar: "rgba(247, 247, 245, 0.86)",
        },
        dark: {
          bg: "#111110",
          subtle: "#141413",
          surface: "#191918",
          stage: "#222220",
          ink: "#f0f0ec",
          bar: "rgba(17, 17, 16, 0.82)",
        },
      },
      neutral: {
        light: {
          bg: "#ffffff",
          subtle: "#fafafa",
          surface: "#ffffff",
          stage: "#f4f4f5",
          ink: "#09090b",
          bar: "rgba(255, 255, 255, 0.86)",
        },
        dark: {
          bg: "#0a0a0a",
          subtle: "#111111",
          surface: "#161616",
          stage: "#1e1e20",
          ink: "#fafafa",
          bar: "rgba(10, 10, 10, 0.82)",
        },
      },
      slate: {
        light: {
          bg: "#fbfcfe",
          subtle: "#f5f8fc",
          surface: "#ffffff",
          stage: "#eff3f8",
          ink: "#0f172a",
          bar: "rgba(251, 252, 254, 0.86)",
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
          bar: "rgba(255, 252, 240, 0.86)",
        },
        dark: {
          bg: "#161412",
          subtle: "#1a1815",
          surface: "#201d19",
          stage: "#2b2721",
          ink: "#f2f0e5",
          bar: "rgba(22, 20, 18, 0.82)",
        },
      },
    };

    var ACCENT_HINTS = {
      terracotta: { light: "#e54d2e", dark: "#ec6142" },
      cobalt: { light: "#3e63dd", dark: "#70b8ff" },
      forest: { light: "#29a383", dark: "#3dd68c" },
      indigo: { light: "#5b5bd6", dark: "#9eb1ff" },
      crimson: { light: "#e5484d", dark: "#ff9592" },
    };

    var activeCanvas = CANVASES[canvas] || CANVASES.sand;
    var themeColor = mode === "dark" ? activeCanvas.dark.bg : activeCanvas.light.bg;

    var isCustom = accent !== "obsidian" || canvas !== "sand" || font !== "misans";
    if (isCustom) {
      var lightDecls = [];
      var darkDecls = [];

      if (canvas !== "sand") {
        lightDecls.push(
          "--tone-bg:" + activeCanvas.light.bg + ";",
          "--tone-canvas-base:" + activeCanvas.light.bg + ";",
          "--tone-bg-subtle:" + activeCanvas.light.subtle + ";",
          "--tone-bg-surface:" + activeCanvas.light.surface + ";",
          "--tone-bg-card:" + activeCanvas.light.surface + ";",
          "--tone-bg-stage:" + activeCanvas.light.stage + ";",
          "--tone-glass-bar-bg:" + activeCanvas.light.bar + ";",
          "--tone-ink:" + activeCanvas.light.ink + ";"
        );
        darkDecls.push(
          "--tone-bg:" + activeCanvas.dark.bg + ";",
          "--tone-canvas-base:" + activeCanvas.dark.bg + ";",
          "--tone-bg-subtle:" + activeCanvas.dark.subtle + ";",
          "--tone-bg-surface:" + activeCanvas.dark.surface + ";",
          "--tone-bg-card:" + activeCanvas.dark.surface + ";",
          "--tone-bg-stage:" + activeCanvas.dark.stage + ";",
          "--tone-glass-bar-bg:" + activeCanvas.dark.bar + ";",
          "--tone-ink:" + activeCanvas.dark.ink + ";"
        );
      }

      var lowerAccent = (accent || "").trim().toLowerCase();
      if (ACCENT_HINTS[lowerAccent]) {
        lightDecls.push("--tone-accent:" + ACCENT_HINTS[lowerAccent].light + ";");
        darkDecls.push("--tone-accent:" + ACCENT_HINTS[lowerAccent].dark + ";");
      } else if (/^#[0-9a-f]{6}$/i.test(lowerAccent)) {
        lightDecls.push("--tone-accent:" + lowerAccent + ";");
        darkDecls.push("--tone-accent:" + lowerAccent + ";");
      }

      if (lightDecls.length > 0 || darkDecls.length > 0) {
        var style = document.getElementById("tone-dynamic-theme");
        if (!style) {
          style = document.createElement("style");
          style.id = "tone-dynamic-theme";
          style.setAttribute("data-tone-dynamic-theme", "true");
          document.head.appendChild(style);
        }
        style.textContent =
          "@layer components{@media screen{:root{" +
          lightDecls.join("") +
          '}.dark,[data-theme="dark"],[data-tn-mode="dark"],[data-tone-mode="dark"]{' +
          darkDecls.join("") +
          "}}}";
      }
    }

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", themeColor);
    }
  } catch {
    // Ignore storage or matchMedia access errors.
  }
})();
