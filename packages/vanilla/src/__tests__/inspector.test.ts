// @vitest-environment happy-dom
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  analyzeFontFamily,
  analyzeTypography,
  checkDarkElevationLadder,
  classifyAlignmentGrade,
  compositeRgbaOver,
  computeAlignmentScore,
  computeContrastRatio,
  computeRelativeLuminance,
  formatInspectorMarkdownReport,
  INSPECTOR_ROOT_ATTR,
  inspectToneDocument,
  isLargeText,
  mountToneInspector,
  parseCssColor,
  type ToneInspectorHandle,
  type ToneInspectorIssue,
} from "../inspector.ts";

const ROOT = resolve(import.meta.dirname, "../../../..");

function resetDocument(): void {
  const existing = (window as unknown as { __toneInspector?: ToneInspectorHandle }).__toneInspector;
  existing?.destroy();
  document.documentElement.removeAttribute("style");
  document.documentElement.className = "";
  document.documentElement.removeAttribute("data-theme");
  document.documentElement.removeAttribute("data-tone-mode");
  document.documentElement.removeAttribute("data-tn-mode");
  document.body.removeAttribute("style");
  document.body.className = "";
  document.body.innerHTML = "";
  Object.defineProperty(document.documentElement, "scrollWidth", {
    configurable: true,
    value: 1024,
  });
  Object.defineProperty(window, "innerWidth", {
    configurable: true,
    value: 1024,
  });
}

function applyLightToneRootTokens(): void {
  const root = document.documentElement;
  root.style.setProperty("--tone-bg", "#f7f7f5");
  root.style.setProperty("--tone-bg-surface", "#ffffff");
  root.style.setProperty("--tone-ink", "#1a1a17");
  document.body.style.fontFamily = '"Tone Sans", Inter, sans-serif';
  document.body.style.backgroundColor = "#f7f7f5";
  document.body.style.color = "#1a1a17";
}

describe("@tone-ui/vanilla zero-dependency browser visual inspector", () => {
  afterEach(() => {
    resetDocument();
  });

  it("parses CSS colors, composites alpha layers, and calculates WCAG 2.1 contrast accurately", () => {
    expect(parseCssColor("#fff")).toEqual({ r: 255, g: 255, b: 255, a: 1 });
    expect(parseCssColor("#1a1a17")).toEqual({ r: 26, g: 26, b: 23, a: 1 });
    expect(parseCssColor("rgba(26, 26, 23, 0.5)")).toEqual({ r: 26, g: 26, b: 23, a: 0.5 });
    expect(parseCssColor("rgb(255 0 128 / 50%)")).toEqual({ r: 255, g: 0, b: 128, a: 0.5 });
    expect(parseCssColor("hsl(0, 100%, 50%)")).toEqual({ r: 255, g: 0, b: 0, a: 1 });
    expect(parseCssColor("transparent")).toEqual({ r: 0, g: 0, b: 0, a: 0 });
    expect(parseCssColor("not-a-color")).toBeNull();

    const blended = compositeRgbaOver(
      { r: 0, g: 0, b: 0, a: 0.5 },
      { r: 255, g: 255, b: 255, a: 1 }
    );
    expect(Math.round(blended.r)).toBe(128);
    expect(computeRelativeLuminance({ r: 255, g: 255, b: 255, a: 1 })).toBeCloseTo(1, 3);
    expect(
      computeContrastRatio({ r: 0, g: 0, b: 0, a: 1 }, { r: 255, g: 255, b: 255, a: 1 })
    ).toBeCloseTo(21, 1);

    const toneInk = parseCssColor("#1a1a17")!;
    const toneBg = parseCssColor("#f7f7f5")!;
    expect(computeContrastRatio(toneInk, toneBg)).toBeGreaterThan(15);

    expect(isLargeText(24, 400)).toBe(true);
    expect(isLargeText(19, 700)).toBe(true);
    expect(isLargeText(16, 400)).toBe(false);
  });

  it("analyzes font stacks, typography floor, heavy weights, micro uppercase eyebrows, and dark elevation", () => {
    expect(analyzeFontFamily('"Tone Sans", Inter, sans-serif').banned).toBe(false);
    expect(analyzeFontFamily('"IBM Plex Mono", monospace').isMonospace).toBe(true);
    expect(analyzeFontFamily('"Times New Roman", serif').banned).toBe(true);
    expect(analyzeFontFamily("SimSun, serif").banned).toBe(true);
    expect(analyzeFontFamily("Arial, sans-serif").banned).toBe(true);
    expect(analyzeFontFamily("Georgia, serif").banned).toBe(true);

    const sub12 = analyzeTypography({
      fontSizePx: 10,
      fontWeight: 400,
      textTransform: "none",
      letterSpacingPx: 0,
    });
    expect(sub12.map((f) => f.kind)).toContain("micro-font-size");

    const heavy = analyzeTypography({
      fontSizePx: 16,
      fontWeight: 800,
      textTransform: "none",
      letterSpacingPx: 0,
    });
    expect(heavy.map((f) => f.kind)).toContain("heavy-weight");

    const eyebrow = analyzeTypography({
      fontSizePx: 12,
      fontWeight: 500,
      textTransform: "uppercase",
      letterSpacingPx: 1.2,
    });
    expect(eyebrow.map((f) => f.kind)).toContain("micro-uppercase-eyebrow");

    const clean = analyzeTypography({
      fontSizePx: 15,
      fontWeight: 500,
      textTransform: "none",
      letterSpacingPx: 0,
    });
    expect(clean).toEqual([]);

    expect(
      checkDarkElevationLadder({
        bg: "#111110",
        recessed: "#161614",
        subtle: "#191917",
        surface: "#1b1b19",
        popover: "#222220",
        elevated: "#252522",
      }).monotonic
    ).toBe(true);

    expect(
      checkDarkElevationLadder({
        bg: "#252522",
        recessed: "#161614",
        subtle: "#191917",
        surface: "#1b1b19",
        popover: "#222220",
        elevated: "#111110",
      }).monotonic
    ).toBe(false);
  });

  it("computes bounded 0-100 alignment scores and grades deterministically", () => {
    expect(computeAlignmentScore([])).toBe(100);
    expect(classifyAlignmentGrade(100)).toBe("aligned");
    expect(classifyAlignmentGrade(78)).toBe("polish");
    expect(classifyAlignmentGrade(52)).toBe("off-system");

    const repeatedContrast: ToneInspectorIssue[] = Array.from({ length: 15 }, (_, idx) => ({
      id: `c-${idx}`,
      ruleId: "TONE-VIS-CONTRAST",
      severity: "error",
      message: "Low contrast",
      suggestion: "Fix",
      selector: `p#p${idx}`,
    }));
    // Contrast penalty is capped at -24 so a single repeated rule does not flatten everything to 0
    expect(computeAlignmentScore(repeatedContrast)).toBe(76);
  });

  it("returns 100/100 on a clean Tone UI document with resolved tokens and healed nested cards", () => {
    applyLightToneRootTokens();
    document.body.innerHTML = `
      <main class="tone-app">
        <div class="tone-card" style="background: #ffffff; border: 1px solid #e6e6e1; border-radius: 16px; padding: 20px;">
          <h1 style="font-size: 24px; font-weight: 600; color: #1a1a17;">Workspace</h1>
          <p style="font-size: 15px; font-weight: 400; color: #383733;">Clean Tone copy with AAA contrast.</p>
          <div class="tone-card" style="background: #f2f2ef; border: 0px none transparent; border-radius: 10px; box-shadow: none; padding: 12px;">
            <p style="font-size: 14px; font-weight: 400; color: #383733;">Auto-healed borderless recessed card.</p>
          </div>
          <button type="button" style="font-size: 14px; font-weight: 500; color: #1a1a17; background: #ffffff; border: 1px solid #d2d1cb; border-radius: 10px; padding: 0 16px; min-height: 36px;">
            Save
          </button>
        </div>
      </main>
    `;

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    expect(report.tokens.resolved).toBe(true);
    expect(report.issues).toEqual([]);
    expect(report.score).toBe(100);
    expect(report.grade).toBe("aligned");
  });

  it("detects missing tokens, banned fonts, WCAG contrast failures, typography violations, nested cards, and raw controls", () => {
    document.body.style.fontFamily = '"Times New Roman", serif';
    document.body.style.backgroundColor = "#ffffff";
    document.body.innerHTML = `
      <div class="tone-card" id="outer" style="background: #ffffff; border: 1px solid #cccccc; border-radius: 12px; padding: 16px;">
        <div class="tone-card" id="inner" style="background: #ffffff; border: 1px solid #cccccc; border-radius: 12px; padding: 12px;">
          <span id="tiny" style="font-size: 10px; font-weight: 400; color: #1a1a17;">Micro</span>
          <span id="eyebrow" style="font-size: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 1.4px; color: #1a1a17;">SECTION</span>
          <h2 id="heavy" style="font-size: 18px; font-weight: 800; color: #1a1a17;">Heavy Heading</h2>
          <p id="low-contrast" style="font-size: 14px; font-weight: 400; color: #cccccc; background: #ffffff;">Faint text</p>
          <button id="raw-btn" type="button" style="background: #efefef; border: 1px solid #767676; border-radius: 0px; font-family: Arial, sans-serif; font-size: 13px; color: #1a1a17;">Raw</button>
        </div>
      </div>
    `;

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const ruleIds = new Set(report.issues.map((i) => i.ruleId));

    expect(report.tokens.resolved).toBe(false);
    expect(ruleIds.has("TONE-VIS-TOKENS")).toBe(true);
    expect(ruleIds.has("TONE-VIS-FONT")).toBe(true);
    expect(ruleIds.has("TONE-VIS-CONTRAST")).toBe(true);
    expect(ruleIds.has("TONE-VIS-TYPOGRAPHY")).toBe(true);
    expect(ruleIds.has("TONE-VIS-NESTED-CARD")).toBe(true);
    expect(ruleIds.has("TONE-VIS-RAW-CONTROL")).toBe(true);
    expect(report.score).toBeLessThan(60);
    expect(report.grade).toBe("off-system");

    const markdown = formatInspectorMarkdownReport(report);
    expect(markdown).toContain("# Tone UI Visual Inspector Report");
    expect(markdown).toContain(`**${report.score}/100**`);
    expect(markdown).toContain("### TONE-VIS-TOKENS");
    expect(markdown).toContain("### TONE-VIS-CONTRAST");
    expect(markdown).toContain("### TONE-VIS-NESTED-CARD");
  });

  it("detects horizontal overflow and dark-mode elevation / glaring white surface violations", () => {
    const root = document.documentElement;
    root.classList.add("dark");
    root.style.setProperty("--tone-bg", "#252522");
    root.style.setProperty("--tone-bg-recessed", "#161614");
    root.style.setProperty("--tone-bg-subtle", "#191917");
    root.style.setProperty("--tone-bg-surface", "#1b1b19");
    root.style.setProperty("--tone-bg-popover", "#222220");
    root.style.setProperty("--tone-bg-elevated", "#111110");
    root.style.setProperty("--tone-ink", "#f4f4f1");
    document.body.style.fontFamily = '"Tone Sans", Inter, sans-serif';
    document.body.style.backgroundColor = "#111110";
    document.body.innerHTML = `
      <div id="white-card" style="background: #ffffff; color: #1a1a17; padding: 16px;">Unmigrated white card</div>
    `;

    Object.defineProperty(root, "scrollWidth", { configurable: true, value: 1440 });
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 390 });

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const ruleIds = new Set(report.issues.map((i) => i.ruleId));

    expect(report.mode).toBe("dark");
    expect(ruleIds.has("TONE-VIS-OVERFLOW")).toBe(true);
    expect(ruleIds.has("TONE-VIS-DARK-ELEVATION")).toBe(true);
    expect(report.issues.some((i) => i.selector === "div#white-card")).toBe(true);
  });

  it("mounts Shadow DOM HUD, ignores its own host nodes, toggles highlights, and cleans up on destroy()", () => {
    applyLightToneRootTokens();
    document.body.innerHTML = `
      <main class="tone-app">
        <p style="font-size: 15px; font-weight: 400; color: #1a1a17;">Healthy Tone surface.</p>
      </main>
    `;

    const handle = mountToneInspector({ includeZeroSizeElements: true });
    const host = document.querySelector(`[${INSPECTOR_ROOT_ATTR}]`);
    expect(host).not.toBeNull();
    expect(host?.shadowRoot).not.toBeNull();
    expect((window as unknown as { __toneInspector?: ToneInspectorHandle }).__toneInspector).toBe(
      handle
    );

    const hudText = host?.shadowRoot?.textContent ?? "";
    expect(hudText).toContain("Tone 100/100");
    expect(hudText).toContain("Highlights");
    expect(hudText).toContain("Re-scan");
    expect(hudText).toContain("Copy Report");

    // Re-scanning after HUD is mounted must ignore Shadow DOM host & stay at 100/100
    const rescanReport = handle.scan();
    expect(rescanReport.score).toBe(100);
    expect(rescanReport.issues).toEqual([]);

    // Toggle highlights off & back on
    expect(handle.toggleHighlights(false)).toBe(false);
    const overlays = host?.shadowRoot?.querySelector<HTMLElement>(".ti-overlays");
    expect(overlays?.hidden).toBe(true);
    expect(handle.toggleHighlights(true)).toBe(true);
    expect(overlays?.hidden).toBe(false);

    // Destroy removes host and global reference
    handle.destroy();
    expect(document.querySelector(`[${INSPECTOR_ROOT_ATTR}]`)).toBeNull();
    expect(
      (window as unknown as { __toneInspector?: ToneInspectorHandle }).__toneInspector
    ).toBeUndefined();
  });

  it("bundles tone-inspector.js as a zero-dependency standalone IIFE browser script", () => {
    const distPath = resolve(ROOT, "packages/vanilla/dist/tone-inspector.js");
    if (!existsSync(distPath)) return;

    const bundle = readFileSync(distPath, "utf-8");
    expect(bundle.length).toBeGreaterThan(2000);
    expect(bundle).toContain("__toneInspector");
    expect(bundle).toContain("data-tone-inspector-root");
    expect(bundle).not.toMatch(/^\s*export\s+/m);
    expect(bundle).not.toMatch(/^\s*import\s+/m);
  });

  it("parses CSS Color 4 oklch(), oklab(), and color(srgb/display-p3) so Tailwind v4 pages never silently skip contrast or dark elevation checks", () => {
    // Pure white & black in oklch / oklab / color(srgb)
    expect(parseCssColor("oklch(1 0 0)")).toEqual({ r: 255, g: 255, b: 255, a: 1 });
    expect(parseCssColor("oklch(0 0 0)")).toEqual({ r: 0, g: 0, b: 0, a: 1 });
    expect(parseCssColor("oklch(100% 0 0 / 50%)")).toEqual({ r: 255, g: 255, b: 255, a: 0.5 });
    expect(parseCssColor("oklab(1 0 0)")).toEqual({ r: 255, g: 255, b: 255, a: 1 });
    expect(parseCssColor("color(srgb 1 0 0 / 0.5)")).toEqual({ r: 255, g: 0, b: 0, a: 0.5 });
    expect(parseCssColor("color(srgb-linear 1 1 1)")).toEqual({ r: 255, g: 255, b: 255, a: 1 });
    expect(parseCssColor("color(display-p3 1 1 1)")).toEqual({ r: 255, g: 255, b: 255, a: 1 });

    // Tailwind v4 gray-400 (`oklch(0.707 0.022 261.325)`) renders near #99a1af (low contrast on white)
    const twGray400 = parseCssColor("oklch(0.707 0.022 261.325)");
    expect(twGray400).not.toBeNull();
    expect(twGray400!.r).toBeGreaterThanOrEqual(148);
    expect(twGray400!.r).toBeLessThanOrEqual(162);
    expect(computeContrastRatio(twGray400!, { r: 255, g: 255, b: 255, a: 1 })).toBeLessThan(3.0);

    // Live document check: oklch low-contrast text & glaring white dark-mode surface MUST be caught
    const root = document.documentElement;
    root.classList.add("dark");
    root.style.setProperty("--tone-bg", "oklch(0.178 0.002 106)");
    root.style.setProperty("--tone-bg-surface", "oklch(0.22 0.002 106)");
    root.style.setProperty("--tone-ink", "oklch(0.95 0.004 106)");
    document.body.style.fontFamily = '"Tone Sans", Inter, sans-serif';
    document.body.style.backgroundColor = "oklch(0.178 0.002 106)";
    document.body.innerHTML = `
      <div id="tw4-glare" style="padding: 16px;">
        <p id="tw4-low" style="font-size: 14px; font-weight: 400;">Tailwind v4 low contrast</p>
      </div>
    `;

    // happy-dom strips CSS Color 4 oklch() from inline style declarations, so simulate
    // real Chromium Tailwind v4 computed styles via getComputedStyle spy.
    const nativeGetComputedStyle = window.getComputedStyle.bind(window);
    const csSpy = vi.spyOn(window, "getComputedStyle").mockImplementation((el, pseudo) => {
      const base = nativeGetComputedStyle(el, pseudo);
      if (el === document.body) {
        return new Proxy(base, {
          get(target, prop) {
            if (prop === "backgroundColor") return "oklch(0.178 0.002 106)";
            const val = Reflect.get(target, prop);
            return typeof val === "function" ? val.bind(target) : val;
          },
        });
      }
      if ((el as HTMLElement).id === "tw4-glare") {
        return new Proxy(base, {
          get(target, prop) {
            if (prop === "backgroundColor") return "oklch(1 0 0)";
            const val = Reflect.get(target, prop);
            return typeof val === "function" ? val.bind(target) : val;
          },
        });
      }
      if ((el as HTMLElement).id === "tw4-low") {
        return new Proxy(base, {
          get(target, prop) {
            if (prop === "color") return "oklch(0.87 0.01 260)";
            if (prop === "backgroundColor") return "oklch(1 0 0)";
            const val = Reflect.get(target, prop);
            return typeof val === "function" ? val.bind(target) : val;
          },
        });
      }
      return base;
    });

    try {
      const report = inspectToneDocument({ includeZeroSizeElements: true });
      const ruleIds = new Set(report.issues.map((i) => i.ruleId));
      expect(ruleIds.has("TONE-VIS-DARK-ELEVATION")).toBe(true);
      expect(ruleIds.has("TONE-VIS-CONTRAST")).toBe(true);
    } finally {
      csSpy.mockRestore();
    }
  });
});
