import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { deriveToneOklchTheme, TONE_FONT_PRESETS } from "@tonenote/core";
import { Window } from "happy-dom";
import { describe, expect, it } from "vitest";
import { TONE_CANVAS_PRESETS_SCHEMA } from "../../../../packages/tokens/src/schema/palettes";

const here = dirname(fileURLToPath(import.meta.url));
const themeInitPath = resolve(here, "../../public/theme-init.js");
const themeInitSource = readFileSync(themeInitPath, "utf8");

function runThemeInit(options: {
  url?: string;
  storage?: Record<string, string>;
  throwOnStorage?: boolean;
  prefersDark?: boolean;
  html?: string;
}) {
  const win = new Window({
    url: options.url ?? "https://tonenote.chendahuang.com/en",
  });
  win.document.head.innerHTML =
    options.html ??
    '<meta name="theme-color" content="#ffffff" /><link id="tone-cjk-webfont" rel="stylesheet" href="/fonts/tone-fonts-cjk-misans.css" media="print" data-tone-async-stylesheet="true" />';

  if (options.throwOnStorage) {
    Object.defineProperty(win, "localStorage", {
      configurable: true,
      get() {
        throw new Error("SecurityError: localStorage disabled");
      },
    });
  } else if (options.storage) {
    for (const [key, value] of Object.entries(options.storage)) {
      win.localStorage.setItem(key, value);
    }
  }

  Object.defineProperty(win, "matchMedia", {
    configurable: true,
    value: (query: string) => ({
      matches: Boolean(options.prefersDark) && query === "(prefers-color-scheme: dark)",
      media: query,
      addEventListener() {},
      removeEventListener() {},
    }),
  });

  // Evaluate theme-init.js against the isolated happy-dom Window context.
  runInNewContext(
    themeInitSource,
    {
      window: win,
      document: win.document,
      URLSearchParams: win.URLSearchParams,
      Object,
      JSON,
    },
    { filename: "theme-init.js" }
  );
  return win;
}

describe("apps/web/public/theme-init.js — Zero-Drift, Storage Resilience & Security", () => {
  it("stays 100% synced with palettes.ts schema across all 4 canvases (light + dark)", () => {
    for (const canvas of TONE_CANVAS_PRESETS_SCHEMA) {
      if (canvas.id === "neutral") continue;
      const win = runThemeInit({
        url: `https://tonenote.chendahuang.com/en?canvas=${canvas.id}&mode=dark`,
      });
      const styleText = win.document.getElementById("tone-dynamic-theme")?.textContent ?? "";
      const metaThemeColor =
        win.document.querySelector('meta[name="theme-color"]')?.getAttribute("content") ?? "";

      expect(metaThemeColor).toBe(canvas.dark.bg);
      expect(styleText).toContain(`--tone-bg:${canvas.light.bg};`);
      expect(styleText).toContain(`--tone-bg-subtle:${canvas.light.subtle};`);
      expect(styleText).toContain(`--tone-bg-surface:${canvas.light.surface};`);
      expect(styleText).toContain(`--tone-bg-stage:${canvas.light.stage};`);
      expect(styleText).toContain(`--tone-ink:${canvas.light.ink};`);

      expect(styleText).toContain(`--tone-bg:${canvas.dark.bg};`);
      expect(styleText).toContain(`--tone-bg-subtle:${canvas.dark.subtle};`);
      expect(styleText).toContain(`--tone-bg-surface:${canvas.dark.surface};`);
      expect(styleText).toContain(`--tone-bg-stage:${canvas.dark.stage};`);
      expect(styleText).toContain(`--tone-ink:${canvas.dark.ink};`);
      win.close();
    }
  });

  it("stays 100% synced with theme-engine.ts AA-calibrated accent hints (light + dark)", () => {
    const presets = ["terracotta", "cobalt", "forest", "indigo", "crimson"] as const;
    for (const presetId of presets) {
      const derived = deriveToneOklchTheme({ accent: presetId, canvas: "neutral", font: "misans" });
      const win = runThemeInit({
        url: `https://tonenote.chendahuang.com/en?accent=${presetId}`,
      });
      const styleText = win.document.getElementById("tone-dynamic-theme")?.textContent ?? "";

      expect(styleText).toContain(`--tone-accent:${derived.lightVars["--tone-accent"]};`);
      expect(styleText).toContain(`--tone-accent-ink:${derived.lightVars["--tone-accent-ink"]};`);
      expect(styleText).toContain(
        `--tone-ink-on-accent:${derived.lightVars["--tone-ink-on-accent"]};`
      );
      expect(styleText).toContain(`--tone-accent:${derived.darkVars["--tone-accent"]};`);
      expect(styleText).toContain(`--tone-accent-ink:${derived.darkVars["--tone-accent-ink"]};`);
      expect(styleText).toContain(
        `--tone-ink-on-accent:${derived.darkVars["--tone-ink-on-accent"]};`
      );
      win.close();
    }
  });

  it("injects --tone-font-sans / --tone-font-display and font stylesheet early for non-default font presets", () => {
    for (const preset of TONE_FONT_PRESETS) {
      if (preset.id === "misans") continue;
      const win = runThemeInit({
        url: `https://tonenote.chendahuang.com/zh?font=${preset.id}`,
      });
      const styleText = win.document.getElementById("tone-dynamic-theme")?.textContent ?? "";
      expect(styleText).toContain(`--tone-font-sans:${preset.zhSansStack};`);
      expect(styleText).toContain(`--tone-font-display:${preset.zhDisplayStack};`);
      expect(styleText).toContain(`--tone-font-sans:${preset.enSansStack};`);
      expect(styleText).toContain(`--tone-font-display:${preset.enDisplayStack};`);

      const link = win.document.getElementById(`tone-cjk-webfont-${preset.id}`);
      if (preset.cssHref) {
        expect(link?.getAttribute("href")).toBe(preset.cssHref);
      } else {
        expect(link).toBeNull();
      }
      win.close();
    }
  });

  it("never preloads CJK webfont CSS on /en or /ja routes and scopes zh font stack to :lang(zh)", () => {
    for (const route of ["/en", "/ja"]) {
      const win = runThemeInit({
        url: `https://tonenote.chendahuang.com${route}?font=harmony`,
      });
      const styleText = win.document.getElementById("tone-dynamic-theme")?.textContent ?? "";
      expect(styleText).not.toContain(":root{--tone-font-sans:");
      expect(styleText).not.toContain(":root,:root:lang(zh)");
      expect(styleText).toContain(':root:lang(zh),[lang^="zh"]{');
      expect(win.document.getElementById("tone-cjk-webfont-harmony")).toBeNull();
      win.close();
    }
  });

  it("survives localStorage SecurityError: still detects dark OS, applies URL overrides, updates theme-color, and activates async stylesheets", () => {
    const win = runThemeInit({
      url: "https://tonenote.chendahuang.com/zh?accent=cobalt&canvas=paper",
      throwOnStorage: true,
      prefersDark: true,
    });

    expect(win.document.documentElement.classList.contains("dark")).toBe(true);
    expect(win.document.documentElement.getAttribute("data-tone-mode")).toBe("dark");
    expect(win.document.querySelector('meta[name="theme-color"]')?.getAttribute("content")).toBe(
      "#100f0f"
    );

    const styleText = win.document.getElementById("tone-dynamic-theme")?.textContent ?? "";
    expect(styleText).toContain("--tone-accent:#0068c0;");
    expect(styleText).toContain("--tone-bg:#100f0f;");

    const asyncLink = win.document.getElementById("tone-cjk-webfont") as unknown as {
      media: string;
      dispatchEvent: (ev: InstanceType<typeof win.Event>) => boolean;
    };
    asyncLink.dispatchEvent(new win.Event("load"));
    expect(asyncLink.media).toBe("all");
    win.close();
  });

  it("blocks prototype-chain lookups (?accent=constructor / __proto__ / toString) from injecting undefined CSS", () => {
    for (const bad of ["constructor", "__proto__", "toString", "valueOf"]) {
      const win = runThemeInit({
        url: `https://tonenote.chendahuang.com/en?accent=${bad}&canvas=${bad}`,
      });
      const styleEl = win.document.getElementById("tone-dynamic-theme");
      expect(styleEl?.textContent ?? "").not.toContain("undefined");
      expect(styleEl).toBeNull();
      win.close();
    }
  });

  it("hydrates global fontSize (12..20), density, fontWeight (light|normal|bold), and radius (none..full) attributes from URL and localStorage with zero FOUC", () => {
    const win = runThemeInit({
      url: "https://tonenote.chendahuang.com/en?size=20&density=compact&weight=light&radius=none",
    });
    expect(win.document.documentElement.getAttribute("data-tone-font-size")).toBe("20");
    expect(win.document.documentElement.getAttribute("data-tone-density")).toBe("compact");
    expect(win.document.documentElement.getAttribute("data-tone-font-weight")).toBe("light");
    expect(win.document.documentElement.getAttribute("data-tone-radius")).toBe("none");
    win.close();

    const storedWin = runThemeInit({
      url: "https://tonenote.chendahuang.com/zh",
      storage: {
        "tone-ui-theme-config": JSON.stringify({
          accent: "obsidian",
          canvas: "neutral",
          font: "misans",
          fontSize: "12",
          density: "spacious",
          fontWeight: "bold",
          radius: "full",
        }),
      },
    });
    expect(storedWin.document.documentElement.getAttribute("data-tone-font-size")).toBe("12");
    expect(storedWin.document.documentElement.getAttribute("data-tone-density")).toBe("spacious");
    expect(storedWin.document.documentElement.getAttribute("data-tone-font-weight")).toBe("bold");
    expect(storedWin.document.documentElement.getAttribute("data-tone-radius")).toBe("full");
    storedWin.close();

    // Rejects prototype-chain & out-of-range size/weight/radius params safely
    const invalidWin = runThemeInit({
      url: "https://tonenote.chendahuang.com/en?size=constructor&weight=__proto__&radius=toString",
    });
    expect(invalidWin.document.documentElement.getAttribute("data-tone-font-size")).toBeNull();
    expect(invalidWin.document.documentElement.getAttribute("data-tone-font-weight")).toBeNull();
    expect(invalidWin.document.documentElement.getAttribute("data-tone-radius")).toBeNull();
    invalidWin.close();
  });
});
