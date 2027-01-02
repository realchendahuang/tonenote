// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  clearCssColorCache,
  hasAllFourVisibleBorders,
  hasVisibleBoxShadow,
  INSPECTOR_ROOT_ATTR,
  inspectToneDocument,
  isChromaticColor,
  maxInViewportBand,
  parseCssColor,
  rgbToHsl,
  serializeInspectorReport,
  TONE_INSPECTOR_RULE_IDS,
  type ToneInspectorHandle,
} from "../inspector.ts";

function makeRect(left: number, top: number, width: number, height: number): DOMRect {
  return {
    x: left,
    y: top,
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
    toJSON() {
      return {
        x: left,
        y: top,
        left,
        top,
        width,
        height,
        right: left + width,
        bottom: top + height,
      };
    },
  } as DOMRect;
}

function mockElementRect(
  el: Element,
  left: number,
  top: number,
  width: number,
  height: number
): void {
  const rect = makeRect(left, top, width, height);
  vi.spyOn(el, "getBoundingClientRect").mockReturnValue(rect);
}

function setViewport(width: number, height: number, scrollWidth = width): void {
  Object.defineProperty(window, "innerWidth", { configurable: true, value: width });
  Object.defineProperty(window, "innerHeight", { configurable: true, value: height });
  Object.defineProperty(document.documentElement, "scrollWidth", {
    configurable: true,
    value: scrollWidth,
  });
}

function applyCleanLightTheme(): void {
  const root = document.documentElement;
  root.style.setProperty("--tone-bg", "#f7f7f5");
  root.style.setProperty("--tone-bg-surface", "#ffffff");
  root.style.setProperty("--tone-ink", "#1a1a17");
  document.body.style.fontFamily = '"Tone Sans", Inter, sans-serif';
  document.body.style.backgroundColor = "#f7f7f5";
  document.body.style.color = "#1a1a17";
}

function applyCleanDarkTheme(): void {
  const root = document.documentElement;
  root.classList.add("dark");
  root.setAttribute("data-tone-mode", "dark");
  root.style.setProperty("--tone-bg", "#111110");
  root.style.setProperty("--tone-bg-recessed", "#141413");
  root.style.setProperty("--tone-bg-subtle", "#161614");
  root.style.setProperty("--tone-bg-surface", "#191918");
  root.style.setProperty("--tone-bg-popover", "#222220");
  root.style.setProperty("--tone-bg-elevated", "#252522");
  root.style.setProperty("--tone-ink", "#f0f0ec");
  document.body.style.fontFamily = '"Tone Sans", Inter, sans-serif';
  document.body.style.color = "#f0f0ec";
}

function resetDom(): void {
  const existing = (window as unknown as { __toneInspector?: ToneInspectorHandle }).__toneInspector;
  existing?.destroy();
  vi.restoreAllMocks();
  clearCssColorCache();
  document.documentElement.removeAttribute("style");
  document.documentElement.removeAttribute("lang");
  document.documentElement.className = "";
  document.documentElement.removeAttribute("data-theme");
  document.documentElement.removeAttribute("data-tone-mode");
  document.documentElement.removeAttribute("data-tn-mode");
  document.body.removeAttribute("style");
  document.body.className = "";
  document.body.innerHTML = "";
  setViewport(1280, 800, 1280);
}

describe("@tone-ui/vanilla runtime visual guards & anti-false-positive suite", () => {
  afterEach(() => {
    resetDom();
  });

  it("1. exports all 17 TONE-VIS-* rule IDs and pure HUD-free JSON serialization", () => {
    expect(TONE_INSPECTOR_RULE_IDS).toHaveLength(17);
    expect(TONE_INSPECTOR_RULE_IDS).toContain("TONE-VIS-STATUS-SLOP");
    expect(TONE_INSPECTOR_RULE_IDS).toContain("TONE-VIS-WEIGHT-BALANCE");
    expect(TONE_INSPECTOR_RULE_IDS).toContain("TONE-VIS-STUCK");
    expect(TONE_INSPECTOR_RULE_IDS).toContain("TONE-VIS-MOBILE-ERGONOMICS");
    expect(TONE_INSPECTOR_RULE_IDS).toContain("TONE-VIS-DIALOG-ACTIONS");
    expect(TONE_INSPECTOR_RULE_IDS).toContain("TONE-VIS-TRACK-PROPORTION");
    expect(TONE_INSPECTOR_RULE_IDS).toContain("TONE-VIS-TIGHT-LEADING");
    expect(TONE_INSPECTOR_RULE_IDS).toContain("TONE-VIS-BILINGUAL-LEAK");
    expect(TONE_INSPECTOR_RULE_IDS).toContain("TONE-VIS-G2");

    applyCleanLightTheme();
    document.body.innerHTML = `<p id="tiny" style="font-size: 10px; color: #1a1a17;">Micro text</p>`;

    const rawReport = inspectToneDocument({ includeZeroSizeElements: true });
    expect(document.querySelector(`[${INSPECTOR_ROOT_ATTR}]`)).toBeNull();
    expect(rawReport.issues[0]?.element).toBeDefined();

    const serialized = serializeInspectorReport(rawReport);
    expect(serialized.issues[0]?.element).toBeUndefined();
    expect(() => JSON.stringify(serialized)).not.toThrow();

    const noRefs = inspectToneDocument({
      includeZeroSizeElements: true,
      includeElementRefs: false,
    });
    expect(noRefs.issues[0]?.element).toBeUndefined();
    expect(() => JSON.stringify(noRefs)).not.toThrow();
  });

  it("2. caches parseCssColor lookups safely without mutating cached objects and computes HSL chroma guards", () => {
    const first = parseCssColor("oklch(0.62 0.19 25)");
    expect(first).not.toBeNull();
    if (first) {
      first.r = 0; // Mutate returned object — must not corrupt cache
    }
    const second = parseCssColor("oklch(0.62 0.19 25)");
    expect(second).not.toBeNull();
    expect(second!.r).toBeGreaterThan(100);

    // Dark slate neutral inks (#111827, #0f172a) & Radix Sand (#f2f2ef) must NOT be chromatic
    expect(isChromaticColor(parseCssColor("#111827"))).toBe(false);
    expect(isChromaticColor(parseCssColor("#0f172a"))).toBe(false);
    expect(isChromaticColor(parseCssColor("#f2f2ef"))).toBe(false);
    expect(isChromaticColor(parseCssColor("#15803d"))).toBe(true);
    expect(rgbToHsl(parseCssColor("#dc2626")!).h).toBeLessThan(10);
  });

  it("3. uses Range.getClientRects + elementsFromPoint to sample sibling paint order and ignore wide container centers", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <div id="stage" style="position: relative;">
        <div id="dark-plate" style="background: #111110;"></div>
        <p id="wide-good" style="font-size: 16px; color: #ffffff;">Bright label</p>
        <p id="wide-bad" style="font-size: 16px; color: #222222;">Dark label</p>
      </div>
    `;
    const plate = document.getElementById("dark-plate")!;
    const wideGood = document.getElementById("wide-good")!;
    const wideBad = document.getElementById("wide-bad")!;

    mockElementRect(plate, 0, 0, 260, 120);
    // Container is 850px wide (center x=425 is outside dark plate), while text Range sits in x=10..110!
    mockElementRect(wideGood, 0, 10, 850, 24);
    mockElementRect(wideBad, 0, 50, 850, 24);

    vi.spyOn(document, "createRange").mockImplementation(() => {
      let targetNode: Node | null = null;
      return {
        setStart(node: Node) {
          targetNode = node;
        },
        setEnd() {},
        getClientRects() {
          if (targetNode?.parentElement === wideGood)
            return [makeRect(10, 10, 100, 20)] as unknown as DOMRectList;
          if (targetNode?.parentElement === wideBad)
            return [makeRect(10, 50, 100, 20)] as unknown as DOMRectList;
          return [] as unknown as DOMRectList;
        },
      } as unknown as Range;
    });

    Object.defineProperty(document, "elementsFromPoint", {
      configurable: true,
      value: vi.fn((x: number, y: number) => {
        if (x <= 260 && y >= 10 && y <= 30) return [wideGood, plate, document.body];
        if (x <= 260 && y >= 50 && y <= 70) return [wideBad, plate, document.body];
        return [document.body];
      }),
    });

    const report = inspectToneDocument();
    const contrastIssues = report.issues.filter((i) => i.ruleId === "TONE-VIS-CONTRAST");
    expect(contrastIssues).toHaveLength(1);
    expect(contrastIssues[0]?.selector).toBe("p#wide-bad");
  });

  it("4. protects escaped absolute text outside narrow dark tracks and spares offscreen overflow-clipped content", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <div id="narrow-track" style="background: #111110;">
        <span id="escaped" style="font-size: 16px; color: #1a1a17;">Escaped offscreen label</span>
      </div>
      <div id="clip-box" style="overflow: hidden; background: #ffffff;">
        <span id="clipped" style="font-size: 16px; color: #eeeeee;">Clipped outside box</span>
        <span id="visible-in-scroll" style="font-size: 16px; color: #eeeeee;">Visible low contrast</span>
      </div>
    `;
    const track = document.getElementById("narrow-track")!;
    const escaped = document.getElementById("escaped")!;
    const clipBox = document.getElementById("clip-box")!;
    const clipped = document.getElementById("clipped")!;
    const visScroll = document.getElementById("visible-in-scroll")!;

    // All placed offscreen (top > 800px) to exercise offscreen ancestor fallback
    mockElementRect(track, 20, 1200, 8, 40);
    mockElementRect(escaped, 60, 1200, 180, 24);
    mockElementRect(clipBox, 20, 1400, 300, 40);
    mockElementRect(clipped, 20, 1500, 160, 24); // outside clipBox bottom (1440)
    mockElementRect(visScroll, 30, 1408, 160, 24); // inside clipBox

    const report = inspectToneDocument();
    const contrastIssues = report.issues.filter((i) => i.ruleId === "TONE-VIS-CONTRAST");
    expect(contrastIssues).toHaveLength(1);
    expect(contrastIssues[0]?.selector).toBe("span#visible-in-scroll");
  });

  it("5. bails on unknown media/gradients unless an opaque plate sits above them, and handles ::before pseudo-plates", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <img id="photo" src="photo.jpg" />
      <div id="opaque-plate" style="background: #ffffff;"></div>
      <p id="over-photo" style="font-size: 16px; color: #eeeeee;">Over unknown photo</p>
      <p id="over-plate" style="font-size: 16px; color: #eeeeee;">Over known white plate</p>
      <div id="pseudo-pill" style="position: relative; font-size: 16px; color: #ffffff;">Pseudo plate tab</div>
      <p id="plain-faint" style="font-size: 16px; color: #eeeeee;">Genuinely faint on white</p>
    `;

    const photo = document.getElementById("photo")!;
    const opaquePlate = document.getElementById("opaque-plate")!;
    const overPhoto = document.getElementById("over-photo")!;
    const overPlate = document.getElementById("over-plate")!;
    const pseudoPill = document.getElementById("pseudo-pill")!;
    const plainFaint = document.getElementById("plain-faint")!;

    mockElementRect(photo, 0, 0, 400, 200);
    mockElementRect(opaquePlate, 0, 60, 400, 40);
    mockElementRect(overPhoto, 10, 10, 180, 24);
    mockElementRect(overPlate, 10, 68, 180, 24);
    mockElementRect(pseudoPill, 10, 120, 160, 32);
    mockElementRect(plainFaint, 10, 170, 200, 24);

    Object.defineProperty(document, "elementsFromPoint", {
      configurable: true,
      value: vi.fn((_x: number, y: number) => {
        if (y < 40) return [overPhoto, photo, document.body];
        if (y < 100) return [overPlate, opaquePlate, photo, document.body];
        if (y < 155) return [pseudoPill, document.body];
        return [plainFaint, document.body];
      }),
    });

    const nativeCs = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((el, pseudo) => {
      if (el === pseudoPill && pseudo === "::before") {
        return {
          content: '""',
          position: "absolute",
          left: "0px",
          top: "0px",
          width: "160px",
          height: "32px",
          backgroundColor: "#111110",
          backgroundImage: "none",
        } as unknown as CSSStyleDeclaration;
      }
      return nativeCs(el, pseudo);
    });

    const report = inspectToneDocument();
    const contrastSelectors = report.issues
      .filter((i) => i.ruleId === "TONE-VIS-CONTRAST")
      .map((i) => i.selector);

    expect(contrastSelectors).toContain("p#over-plate");
    expect(contrastSelectors).toContain("p#plain-faint");
    expect(contrastSelectors).not.toContain("p#over-photo");
    expect(contrastSelectors).not.toContain("div#pseudo-pill");
  });

  it("6. falls back to Dark Mode --tone-bg (not pure white) for transparent roots", () => {
    applyCleanDarkTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <p id="dark-ok" style="font-size: 15px; color: #f0f0ec;">Crisp dark mode ink on transparent root</p>
        <p id="dark-bad" style="font-size: 15px; color: #1a1a17;">Invisible dark ink on dark root</p>
      </main>
    `;
    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const contrastIssues = report.issues.filter((i) => i.ruleId === "TONE-VIS-CONTRAST");
    expect(contrastIssues).toHaveLength(1);
    expect(contrastIssues[0]?.selector).toBe("p#dark-bad");
  });

  it("7. checks text form controls and ::placeholder contrast while sparing disabled & non-text inputs", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <input id="low-val" type="text" value="Typed" style="font-size: 16px; background: #ffffff; color: #cccccc;" />
        <input id="low-ph" type="text" placeholder="Search items" style="font-size: 16px; background: #ffffff; color: #1a1a17;" />
        <input id="good-ph" type="text" placeholder="Good hint" style="font-size: 16px; background: #ffffff; color: #1a1a17;" />
        <fieldset disabled><input id="disabled-in" type="text" value="Disabled" style="font-size: 10px; background: #ffffff; color: #eeeeee;" /></fieldset>
        <input id="check-in" type="checkbox" style="font-size: 10px;" />
      </main>
    `;

    const lowPh = document.getElementById("low-ph")!;
    const goodPh = document.getElementById("good-ph")!;
    const nativeCs = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((el, pseudo) => {
      if (el === lowPh && pseudo === "::placeholder") {
        return { color: "#1a1a17", opacity: "0.15" } as unknown as CSSStyleDeclaration;
      }
      if (el === goodPh && pseudo === "::placeholder") {
        return { color: "#63625d", opacity: "1" } as unknown as CSSStyleDeclaration;
      }
      return nativeCs(el, pseudo);
    });

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const contrastSelectors = report.issues
      .filter((i) => i.ruleId === "TONE-VIS-CONTRAST")
      .map((i) => i.selector);

    expect(contrastSelectors).toContain("input#low-val");
    expect(contrastSelectors).toContain("input#low-ph");
    expect(contrastSelectors).not.toContain("input#good-ph");
    expect(contrastSelectors).not.toContain("input#disabled-in");
    expect(report.issues.some((i) => i.selector === "input#disabled-in")).toBe(false);
    expect(report.issues.some((i) => i.selector === "input#check-in")).toBe(false);
  });

  it("8. enforces Tone UI's strict 12px floor while sparing sup/sub, scaledDown thumbnails, font-size:0, and zero-width text", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <span id="sub12" style="font-size: 11px; color: #1a1a17;">Eleven px fails Tone 12px floor</span>
        <div style="transform: translateX(4px);"><span id="translated" style="font-size: 10px; color: #1a1a17;">Translated still fails</span></div>
        <sup id="sup-ok" style="font-size: 10px; color: #1a1a17;">1</sup>
        <sub id="sub-ok" style="font-size: 10px; color: #1a1a17;">2</sub>
        <div style="transform: scale(0.5);"><span id="thumb-ok" style="font-size: 10px; color: #1a1a17;">Scaled preview</span></div>
        <button id="icon-zero" type="button" style="font-size: 0px; color: #eeeeee;">Hidden icon label</button>
        <button id="zwsp-btn" type="button" style="font-size: 10px; color: #eeeeee;">&#8203;&#8203;</button>
      </main>
    `;

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const typoSelectors = report.issues
      .filter((i) => i.ruleId === "TONE-VIS-TYPOGRAPHY")
      .map((i) => i.selector);

    expect(typoSelectors).toEqual(["span#sub12", "span#translated"]);
  });

  it("9. detects TONE-VIS-STATUS-SLOP: .tone-badge-dot, pulsing dots, dot+color text, pastel status pills, row dupes, and deco icon circles", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <span id="legacy-dot" class="tone-badge-dot" style="display:inline-block;width:6px;height:6px;border-radius:999px;background:#15803d;"></span>
        <span id="pulse-dot" class="animate-pulse" style="display:inline-block;width:8px;height:8px;border-radius:999px;background:#15803d;"></span>
        <span id="bullet-green" style="font-size:14px;color:#15803d;">• 运行中</span>
        <span id="pastel-pill" style="font-size:13px;background:#dcfce7;color:#166534;border-radius:999px;padding:2px 8px;">Running</span>
        <div id="deco-1" style="width:36px;height:36px;border-radius:50%;background:rgba(22,163,74,0.2);"><svg width="16" height="16"><path d="M2 2h12"/></svg></div>
        <div id="deco-2" style="width:36px;height:36px;border-radius:50%;background:rgba(37,99,235,0.2);"><svg width="16" height="16"><path d="M2 2h12"/></svg></div>
        <div id="deco-3" style="width:36px;height:36px;border-radius:50%;background:rgba(147,51,234,0.2);"><svg width="16" height="16"><path d="M2 2h12"/></svg></div>
      </main>
    `;

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const slopIssues = report.issues.filter((i) => i.ruleId === "TONE-VIS-STATUS-SLOP");
    const selectors = slopIssues.map((i) => i.selector);

    expect(selectors).toContain("span#legacy-dot");
    expect(selectors).toContain("span#pulse-dot");
    expect(selectors).toContain("span#bullet-green");
    expect(selectors).toContain("span#pastel-pill");
    expect(selectors).toContain("div#deco-1");
  });

  it("10. spares Tone UI neutral badges, chromeless 1.5px icon badges, financial deltas, chart legends, swatches, and numbered steps", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <span data-slot="badge" data-tone="neutral" class="tone-badge" style="font-size:12px;background:#f2f2ef;border:1px solid #e6e6e1;border-radius:6px;color:#383733;">v1.1.0</span>
        <span data-slot="badge" data-tone="neutral" class="tone-badge" style="font-size:12px;background:#f2f2ef;border:1px solid #e6e6e1;border-radius:6px;color:#383733;">MIT</span>
        <span data-slot="badge" data-tone="success" data-iconic="true" class="tone-badge" style="font-size:12px;background:transparent;color:#1a1a17;">
          <span aria-hidden="true"><svg width="13" height="13"><path d="M20 6 9 17l-5-5"/></svg></span>Active
        </span>
        <span data-slot="badge" data-tone="destructive" data-iconic="true" class="tone-badge" style="font-size:12px;background:transparent;color:#ce2d32;">
          <span aria-hidden="true"><svg width="13" height="13"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/></svg></span>Failed
        </span>
        <table><tbody>
          <tr><td style="font-size:14px;color:#111827;">运行中</td><td style="font-size:14px;color:#15803d;">▲ 2.4%</td><td style="font-size:14px;color:#15803d;">¥68 / 月</td></tr>
          <tr><td style="font-size:14px;color:#0f172a;">运行中</td><td style="font-size:14px;color:#15803d;">▲ 1.1%</td><td style="font-size:14px;color:#15803d;">¥98 / 月</td></tr>
        </tbody></table>
        <div class="chart-legend"><span style="font-size:13px;color:#15803d;">• 收入</span></div>
        <div data-tone-swatch="true" style="width:28px;height:28px;border-radius:50%;background:#0090ff;"><svg width="14" height="14"><path d="M2 2h10"/></svg></div>
        <div data-tone-swatch="true" style="width:28px;height:28px;border-radius:50%;background:#29a383;"><svg width="14" height="14"><path d="M2 2h10"/></svg></div>
        <div data-tone-swatch="true" style="width:28px;height:28px;border-radius:50%;background:#cc3a1d;"><svg width="14" height="14"><path d="M2 2h10"/></svg></div>
        <div style="width:32px;height:32px;border-radius:50%;background:#2563eb;color:#ffffff;font-size:14px;">1</div>
        <div style="width:32px;height:32px;border-radius:50%;background:#2563eb;color:#ffffff;font-size:14px;">2</div>
        <div style="width:32px;height:32px;border-radius:50%;background:#2563eb;color:#ffffff;font-size:14px;">3</div>
        <div style="width:36px;height:36px;border-radius:50%;background:#f2f2ef;"><svg width="16" height="16"><path d="M2 2h12"/></svg></div>
        <div style="width:36px;height:36px;border-radius:50%;background:#f2f2ef;"><svg width="16" height="16"><path d="M2 2h12"/></svg></div>
        <div style="width:36px;height:36px;border-radius:50%;background:#f2f2ef;"><svg width="16" height="16"><path d="M2 2h12"/></svg></div>
      </main>
    `;

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    expect(report.issues.filter((i) => i.ruleId === "TONE-VIS-STATUS-SLOP")).toEqual([]);
  });

  it("11. flags TONE-VIS-WEIGHT-BALANCE when >=35% body chars use 600 or >=3 giant >=36px metrics use 600", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <ul>
          <li style="font-size:15px;font-weight:600;color:#1a1a17;">咖啡豆入库登记与批次核验记录说明</li>
          <li style="font-size:15px;font-weight:600;color:#1a1a17;">烘焙日期核对与风味曲线归档流程</li>
          <li style="font-size:15px;font-weight:600;color:#1a1a17;">手冲水温校准与萃取参数实时追踪</li>
          <li style="font-size:15px;font-weight:600;color:#1a1a17;">余量提醒设置与自动补货规则管理</li>
          <li style="font-size:15px;font-weight:400;color:#383733;">耶加雪菲水洗浅焙</li>
          <li style="font-size:15px;font-weight:400;color:#383733;">柑橘与白花风味</li>
          <li style="font-size:15px;font-weight:400;color:#383733;">建议研磨度中细</li>
          <li style="font-size:15px;font-weight:400;color:#383733;">粉水比 1:15</li>
        </ul>
        <div id="hero-1" style="font-size:44px;font-weight:600;color:#1a1a17;">99.98%</div>
        <div id="hero-2" style="font-size:40px;font-weight:600;color:#1a1a17;">$41,200</div>
        <div id="hero-3" style="font-size:36px;font-weight:600;color:#1a1a17;">24 ms</div>
      </main>
    `;

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const weightIssues = report.issues.filter((i) => i.ruleId === "TONE-VIS-WEIGHT-BALANCE");
    expect(weightIssues).toHaveLength(2);
  });

  it("12. protects ToneKpiCard default 25px/600 metrics, hero 300 telemetry nums, and 500 form labels from TONE-VIS-WEIGHT-BALANCE", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <div class="tone-metric-grid">
          <div class="tone-card"><span style="font-size:25px;font-weight:600;color:#1a1a17;">24,890</span></div>
          <div class="tone-card"><span style="font-size:25px;font-weight:600;color:#1a1a17;">24 ms</span></div>
          <div class="tone-card"><span style="font-size:25px;font-weight:600;color:#1a1a17;">99.9%</span></div>
        </div>
        <div style="font-size:48px;font-weight:300;color:#1a1a17;">128.4k</div>
        <div style="font-size:48px;font-weight:300;color:#1a1a17;">$41,200</div>
        <div style="font-size:48px;font-weight:300;color:#1a1a17;">19 mo</div>
        <form>
          <label for="f1" style="font-size:14px;font-weight:500;color:#383733;">Workspace display name</label><input id="f1" type="text" value="Alder" style="font-size:14px;color:#1a1a17;" />
          <label for="f2" style="font-size:14px;font-weight:500;color:#383733;">Primary billing region</label><input id="f2" type="text" value="Tokyo" style="font-size:14px;color:#1a1a17;" />
          <label for="f3" style="font-size:14px;font-weight:500;color:#383733;">Webhook endpoint URL</label><input id="f3" type="text" value="https://a.test" style="font-size:14px;color:#1a1a17;" />
          <label for="f4" style="font-size:14px;font-weight:500;color:#383733;">Notification email address</label><input id="f4" type="text" value="ops@a.test" style="font-size:14px;color:#1a1a17;" />
          <p style="font-size:14px;font-weight:400;color:#383733;">Saved to workspace configuration.</p>
          <p style="font-size:14px;font-weight:400;color:#383733;">Region changes apply to new deployments.</p>
          <p style="font-size:14px;font-weight:400;color:#383733;">Signed with HMAC-SHA256.</p>
          <p style="font-size:14px;font-weight:400;color:#383733;">Alerts route to on-call engineers.</p>
        </form>
      </main>
    `;

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    expect(report.issues.filter((i) => i.ruleId === "TONE-VIS-WEIGHT-BALANCE")).toEqual([]);
  });

  it("13. detects TONE-VIS-STUCK first-screen opacity:0 content and broken images while sparing .tone-collapse[data-open='false']", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <div id="stuck-hero" style="opacity: 0; width: 240px; height: 48px; font-size: 16px; color: #1a1a17;">Stuck entrance copy</div>
        <div class="tone-collapse" data-open="false"><div id="collapsed-inner" style="opacity: 0; width: 240px; height: 48px; font-size: 16px;">Collapsed drawer copy</div></div>
        <div id="abs-veil" style="position: absolute; opacity: 0; width: 240px; height: 48px; font-size: 16px;">Positioned overlay</div>
        <div id="pe-none" style="pointer-events: none; opacity: 0; width: 240px; height: 48px; font-size: 16px;">Ghost tooltip</div>
        <img id="broken-img" src="missing-asset.png" />
      </main>
    `;
    const broken = document.getElementById("broken-img") as HTMLImageElement;
    Object.defineProperty(broken, "complete", { configurable: true, value: true });
    Object.defineProperty(broken, "naturalWidth", { configurable: true, value: 0 });

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const stuckSelectors = report.issues
      .filter((i) => i.ruleId === "TONE-VIS-STUCK")
      .map((i) => i.selector);

    expect(stuckSelectors).toContain("div#stuck-hero");
    expect(stuckSelectors).toContain("img#broken-img");
    expect(stuckSelectors).not.toContain("div#collapsed-inner");
    expect(stuckSelectors).not.toContain("div#abs-veil");
    expect(stuckSelectors).not.toContain("div#pe-none");
  });

  it("14. detects TONE-VIS-MOBILE-ERGONOMICS input zoom (<16px), 6-item ToneBottomTabBar (fixed wrapper), and 2x2 quick cards on mobile only", () => {
    applyCleanLightTheme();
    setViewport(390, 844, 390);
    document.body.innerHTML = `
      <main class="tone-app">
        <input id="small-in" type="text" value="Email" style="font-size: 14px; color: #1a1a17; background: #ffffff;" />
        <input id="ok-in" type="text" value="Name" style="font-size: 16px; color: #1a1a17; background: #ffffff;" />
        <div id="quick-grid">
          <a id="q1" href="#" style="font-size:14px;color:#1a1a17;"><svg width="16" height="16"><path d="M0 0h16"/></svg><div>Scene 1</div><div>Soft</div></a>
          <a id="q2" href="#" style="font-size:14px;color:#1a1a17;"><svg width="16" height="16"><path d="M0 0h16"/></svg><div>Scene 2</div><div>Warm</div></a>
          <a id="q3" href="#" style="font-size:14px;color:#1a1a17;"><svg width="16" height="16"><path d="M0 0h16"/></svg><div>Scene 3</div><div>Night</div></a>
          <a id="q4" href="#" style="font-size:14px;color:#1a1a17;"><svg width="16" height="16"><path d="M0 0h16"/></svg><div>Scene 4</div><div>Read</div></a>
        </div>
        <div id="tabbar-wrapper" style="position: fixed; bottom: 0; left: 0; right: 0;">
          <nav id="tabbar-nav" style="position: relative;">
            <div role="tablist">
              <button role="tab" style="font-size:13px;color:#1a1a17;">Home</button>
              <button role="tab" style="font-size:13px;color:#1a1a17;">Feed</button>
              <button role="tab" style="font-size:13px;color:#1a1a17;">Search</button>
              <button role="tab" style="font-size:13px;color:#1a1a17;">Inbox</button>
              <button role="tab" style="font-size:13px;color:#1a1a17;">Alerts</button>
              <button role="tab" style="font-size:13px;color:#1a1a17;">Profile</button>
            </div>
          </nav>
        </div>
      </main>
    `;

    mockElementRect(document.getElementById("small-in")!, 16, 20, 358, 36);
    mockElementRect(document.getElementById("ok-in")!, 16, 68, 358, 36);
    mockElementRect(document.getElementById("quick-grid")!, 16, 120, 358, 200);
    mockElementRect(document.getElementById("q1")!, 16, 120, 170, 90);
    mockElementRect(document.getElementById("q2")!, 198, 120, 170, 90);
    mockElementRect(document.getElementById("q3")!, 16, 222, 170, 90);
    mockElementRect(document.getElementById("q4")!, 198, 222, 170, 90);
    mockElementRect(document.getElementById("tabbar-wrapper")!, 0, 780, 390, 64);
    mockElementRect(document.getElementById("tabbar-nav")!, 12, 784, 366, 56);
    const tablist = document.querySelector("[role='tablist']")!;
    mockElementRect(tablist, 16, 788, 358, 48);
    document.querySelectorAll("[role='tab']").forEach((tab, idx) => {
      mockElementRect(tab, 16 + idx * 58, 788, 56, 48);
    });

    const mobileReport = inspectToneDocument();
    const mobIssues = mobileReport.issues.filter((i) => i.ruleId === "TONE-VIS-MOBILE-ERGONOMICS");
    expect(mobIssues.map((i) => i.selector)).toEqual([
      "input#small-in",
      "div#quick-grid",
      "nav#tabbar-nav",
    ]);

    // Must stay silent on desktop viewports (> 480px)
    setViewport(1280, 800, 1280);
    const desktopReport = inspectToneDocument();
    expect(desktopReport.issues.filter((i) => i.ruleId === "TONE-VIS-MOBILE-ERGONOMICS")).toEqual(
      []
    );
  });

  it("15. detects TONE-VIS-DIALOG-ACTIONS clipped submit buttons and ignores .tone-overlay-close & pinned footers", () => {
    applyCleanLightTheme();
    setViewport(390, 640, 390);
    document.body.innerHTML = `
      <div id="bad-dialog" role="dialog" style="position: fixed; overflow-y: auto; background: #ffffff;">
        <button id="close-x" class="tone-overlay-close" type="button" style="font-size:14px;color:#1a1a17;">×</button>
        <form>
          <input type="text" value="Workspace" style="font-size: 16px; color: #1a1a17;" />
          <button id="save-offscreen" type="submit" style="font-size: 14px; color: #1a1a17;">Save changes</button>
        </form>
      </div>
      <div id="good-dialog" role="dialog" style="position: fixed; background: #ffffff;">
        <div id="scroll-body" style="overflow-y: auto;">
          <input type="text" value="Workspace" style="font-size: 16px; color: #1a1a17;" />
        </div>
        <footer>
          <button id="save-pinned" type="submit" style="font-size: 14px; color: #1a1a17;">Save</button>
        </footer>
      </div>
    `;

    mockElementRect(document.getElementById("bad-dialog")!, 15, 20, 360, 400);
    mockElementRect(document.getElementById("close-x")!, 340, 28, 28, 28);
    mockElementRect(document.getElementById("save-offscreen")!, 240, 520, 120, 36); // clipped below bad-dialog bottom (420)!

    mockElementRect(document.getElementById("good-dialog")!, 15, 20, 360, 400);
    mockElementRect(document.getElementById("scroll-body")!, 15, 60, 360, 280);
    mockElementRect(document.getElementById("save-pinned")!, 260, 360, 96, 36); // reachable inside footer!

    const report = inspectToneDocument();
    const dlgIssues = report.issues.filter((i) => i.ruleId === "TONE-VIS-DIALOG-ACTIONS");
    expect(dlgIssues).toHaveLength(1);
    expect(dlgIssues[0]?.selector).toBe("button#save-offscreen");
  });

  it("16. upgrades TONE-VIS-NESTED-CARD with 4-side borders & inset specular rim exemption, sparing .tone-card grids and warning >=6 unframed walls", () => {
    expect(hasVisibleBoxShadow("inset 0 -1px 0 rgba(0, 0, 0, 0.1)")).toBe(false);
    expect(hasVisibleBoxShadow("inset 0 1px 0 rgba(255, 255, 255, 0.055)")).toBe(false);
    expect(hasVisibleBoxShadow("0 4px 16px rgba(0, 0, 0, 0.12)")).toBe(true);
    expect(
      hasAllFourVisibleBorders({
        borderTopWidth: "1px",
        borderTopStyle: "solid",
        borderTopColor: "#cccccc",
        borderRightWidth: "0px",
        borderRightStyle: "none",
        borderRightColor: "transparent",
        borderBottomWidth: "0px",
        borderBottomStyle: "none",
        borderBottomColor: "transparent",
        borderLeftWidth: "0px",
        borderLeftStyle: "none",
        borderLeftColor: "transparent",
      })
    ).toBe(false);

    applyCleanLightTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <div class="tone-card" style="background:#ffffff;border:1px solid #e6e6e1;border-radius:16px;padding:16px;">
          <div id="hairline-row" style="box-shadow: inset 0 -1px 0 rgba(0,0,0,0.1); padding: 12px; font-size: 14px; color: #1a1a17;">Single hairline row</div>
          <div id="swiss-row" style="border-top: 1px solid #e6e6e1; border-right: 1px solid #e6e6e1; padding: 12px; font-size: 14px; color: #1a1a17;">Swiss two-side divider</div>
          <div id="field-shell" style="border: 1px solid #8f8d86; border-radius: 10px; height: 36px; padding: 0 10px;"><input type="text" value="example.com" style="font-size: 14px; color: #1a1a17;" /></div>
          <span data-slot="badge" class="tone-badge" style="border: 1px solid #e6e6e1; background: #f2f2ef; border-radius: 6px; padding: 2px 8px; font-size: 12px; color: #383733;">Neutral chip</span>
        </div>
        <div class="tone-card" style="background:#ffffff;border:1px solid #e6e6e1;border-radius:16px;padding:16px;font-size:14px;color:#1a1a17;">Card 2</div>
        <div class="tone-card" style="background:#ffffff;border:1px solid #e6e6e1;border-radius:16px;padding:16px;font-size:14px;color:#1a1a17;">Card 3</div>
        <div class="tone-card" style="background:#ffffff;border:1px solid #e6e6e1;border-radius:16px;padding:16px;font-size:14px;color:#1a1a17;">Card 4</div>
      </main>
    `;

    const cleanReport = inspectToneDocument({ includeZeroSizeElements: true });
    expect(cleanReport.issues.filter((i) => i.ruleId === "TONE-VIS-NESTED-CARD")).toEqual([]);

    // Non-Tone unframed white tile wall (>= 6 tiles on gray canvas) triggers gentle warning
    document.body.innerHTML = `
      <main class="tone-app">
        ${Array.from(
          { length: 6 },
          (_, idx) =>
            `<div id="tile-${idx}" style="width:200px;height:80px;background:#ffffff;border-radius:10px;font-size:14px;color:#1a1a17;">Tile ${idx}</div>`
        ).join("")}
      </main>
    `;
    const wallReport = inspectToneDocument({ includeZeroSizeElements: true });
    expect(wallReport.issues.filter((i) => i.ruleId === "TONE-VIS-NESTED-CARD")).toHaveLength(1);
  });

  it("17. penetrates Base UI ToneProgress/ToneMeter outer wrappers for TONE-VIS-TRACK-PROPORTION (6px slider / 10px progress)", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <div id="good-slider" role="slider" style="width:240px;height:28px;">
          <div style="width:240px;height:6px;background:#d2d1cb;"></div>
        </div>
        <div id="bad-slider" role="slider" style="width:240px;height:28px;">
          <div style="width:240px;height:12px;background:#d2d1cb;"></div>
        </div>
        <div id="tone-progress-md" role="progressbar" style="width:260px;height:36px;">
          <div><span style="font-size:13px;color:#383733;">Sync</span></div>
          <div style="width:260px;height:10px;background:#eeeeea;">
            <div style="width:160px;height:10px;background:#1a1a17;"></div>
          </div>
        </div>
        <div id="chunky-progress" role="progressbar" style="width:260px;height:42px;">
          <div><span style="font-size:13px;color:#383733;">Upload</span></div>
          <div style="width:260px;height:16px;background:#eeeeea;">
            <div style="width:160px;height:16px;background:#1a1a17;"></div>
          </div>
        </div>
        <div id="ring-ok" role="progressbar" style="width:80px;height:80px;">
          <svg width="80" height="80"><circle cx="40" cy="40" r="32"/></svg>
        </div>
      </main>
    `;

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const trackSelectors = report.issues
      .filter((i) => i.ruleId === "TONE-VIS-TRACK-PROPORTION")
      .map((i) => i.selector);

    expect(trackSelectors).toEqual(["div#bad-slider", "div#chunky-progress"]);
  });

  it("18. flags TONE-VIS-TIGHT-LEADING on long multiline CJK (<1.4) and Latin (<1.3) prose while sparing code/tables/healthy leading", () => {
    applyCleanLightTheme();
    const zh30 = "测".repeat(30);
    const en60 = "word ".repeat(11) + "words";
    document.body.innerHTML = `
      <main class="tone-app">
        <p id="zh-tight" style="font-size:15px;line-height:1.2;color:#1a1a17;">${zh30}</p>
        <p id="en-tight" style="font-size:15px;line-height:1.1;color:#1a1a17;">${en60}</p>
        <p id="zh-ok" style="font-size:15px;line-height:1.76;color:#1a1a17;">${zh30}</p>
        <p id="en-ok" style="font-size:15px;line-height:1.62;color:#1a1a17;">${en60}</p>
        <code id="code-exempt" style="font-size:14px;line-height:1.1;color:#1a1a17;">${en60}</code>
      </main>
    `;

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const leadingSelectors = report.issues
      .filter((i) => i.ruleId === "TONE-VIS-TIGHT-LEADING")
      .map((i) => i.selector);

    expect(leadingSelectors).toEqual(["p#zh-tight", "p#en-tight"]);
  });

  it("19. flags TONE-VIS-BILINGUAL-LEAK on zh pages while respecting [lang='en'] subtrees, code blocks, and proper nouns", () => {
    applyCleanLightTheme();
    document.documentElement.setAttribute("lang", "zh-CN");
    document.body.innerHTML = `
      <main class="tone-app">
        <h1 style="font-size:24px;font-weight:600;color:#1a1a17;">STAY WILD AND FREE FOREVER</h1>
        <p id="zh-main" style="font-size:15px;color:#1a1a17;">这里远离城市喧嚣，在清晨雾气中聆听竹林风声与溪流回响，适合周末放松身心。</p>
        <p id="leaked" style="font-size:15px;color:#1a1a17;">Camp is not an escape but a return to quiet nature.</p>
        <p id="tech-ok" style="font-size:15px;color:#1a1a17;">使用 Visual Studio Code Remote SSH 部署并执行 <code>npm run build and deploy to edge</code> 即可上线。</p>
        <div lang="en">
          <p id="en-subtree-ok" style="font-size:15px;color:#1a1a17;">This intentional English specimen is exempt inside a lang=en showcase.</p>
        </div>
      </main>
    `;

    const report = inspectToneDocument({ includeZeroSizeElements: true });
    const leakSelectors = report.issues
      .filter((i) => i.ruleId === "TONE-VIS-BILINGUAL-LEAK")
      .map((i) => i.selector);

    expect(leakSelectors).toEqual(["p#leaked"]);
  });

  it("20. reports top-3 horizontal overflow offenders and spares root overflow-x:clip and <=2px tolerance", () => {
    applyCleanLightTheme();
    setViewport(1000, 800, 1240);
    document.body.innerHTML = `
      <div id="w1" class="wide" style="font-size:15px;color:#1a1a17;">Wide 1</div>
      <div id="w2" class="wide" style="font-size:15px;color:#1a1a17;">Wide 2</div>
      <div id="w3" class="wide" style="font-size:15px;color:#1a1a17;">Wide 3</div>
      <div id="w4" class="wide" style="font-size:15px;color:#1a1a17;">Wide 4</div>
    `;
    mockElementRect(document.getElementById("w1")!, 0, 0, 1120, 40);
    mockElementRect(document.getElementById("w2")!, 0, 50, 1140, 40);
    mockElementRect(document.getElementById("w3")!, 0, 100, 1160, 40);
    mockElementRect(document.getElementById("w4")!, 0, 150, 1200, 40);

    const overflowRep = inspectToneDocument();
    const ov = overflowRep.issues.find((i) => i.ruleId === "TONE-VIS-OVERFLOW");
    expect(ov).toBeDefined();
    expect(ov?.measured).toContain("div#w1 (+120px)");
    expect(ov?.measured).toContain("div#w2 (+140px)");
    expect(ov?.measured).toContain("div#w3 (+160px)");
    expect(ov?.measured).not.toContain("div#w4");

    // 2px tolerance spared
    setViewport(1000, 800, 1002);
    expect(inspectToneDocument().issues.some((i) => i.ruleId === "TONE-VIS-OVERFLOW")).toBe(false);

    // Explicit root overflow-x: clip spared
    setViewport(1000, 800, 1240);
    document.documentElement.style.overflowX = "clip";
    expect(inspectToneDocument().issues.some((i) => i.ruleId === "TONE-VIS-OVERFLOW")).toBe(false);
  });

  it("21. computes maxInViewportBand sliding window accurately across multi-screen pages", () => {
    document.body.innerHTML = `
      <div id="a">A</div>
      <div id="b">B</div>
      <div id="c">C</div>
      <div id="d">D</div>
    `;
    const a = document.getElementById("a")!;
    const b = document.getElementById("b")!;
    const c = document.getElementById("c")!;
    const d = document.getElementById("d")!;
    mockElementRect(a, 0, 50, 100, 40);
    mockElementRect(b, 0, 1200, 100, 40);
    mockElementRect(c, 0, 1300, 100, 40);
    mockElementRect(d, 0, 1400, 100, 40);

    const band = maxInViewportBand([a, b, c, d], 800);
    expect(band).toEqual([b, c, d]);
  });

  it("22. detects TONE-VIS-STATUS-SLOP row duplicate status, list chromatic status repetition, and >=3 red alert pills (sparing 2 borderless red pills)", () => {
    applyCleanLightTheme();
    document.body.innerHTML = `
      <main class="tone-app">
        <table><tbody>
          <tr>
            <td><div>ToneNote</div><div style="font-size:13px;color:#504f4a;">开发工具 · 运行中</div></td>
            <td><span id="dup-row-status" style="font-size:13px;color:#15803d;">运行中</span></td>
          </tr>
          <tr>
            <td><div>Linear</div></td>
            <td><span id="row2-status" style="font-size:13px;color:#15803d;">正常</span></td>
          </tr>
        </tbody></table>
        <div><span id="red-1" style="font-size:13px;background:#fee2e2;color:#b91c1c;border-radius:999px;padding:2px 8px;">Failed</span></div>
        <div><span id="red-2" style="font-size:13px;background:#fee2e2;color:#b91c1c;border-radius:999px;padding:2px 8px;">Failed</span></div>
        <div><span id="red-3" style="font-size:13px;background:#fee2e2;color:#b91c1c;border-radius:999px;padding:2px 8px;">Failed</span></div>
      </main>
    `;

    const rep = inspectToneDocument({ includeZeroSizeElements: true });
    const slopMsgs = rep.issues
      .filter((i) => i.ruleId === "TONE-VIS-STATUS-SLOP")
      .map((i) => i.message);
    expect(slopMsgs.some((m) => m.includes("Duplicate status label"))).toBe(true);
    expect(slopMsgs.some((m) => m.includes('Repeated alert status pill "Failed"'))).toBe(true);

    // 2 borderless red alert pills stay exempt
    document.body.innerHTML = `
      <main class="tone-app">
        <div><span style="font-size:13px;background:#fee2e2;color:#b91c1c;border-radius:999px;padding:2px 8px;">Failed</span></div>
        <div><span style="font-size:13px;background:#fee2e2;color:#b91c1c;border-radius:999px;padding:2px 8px;">Failed</span></div>
      </main>
    `;
    expect(
      inspectToneDocument({ includeZeroSizeElements: true }).issues.filter(
        (i) => i.ruleId === "TONE-VIS-STATUS-SLOP"
      )
    ).toEqual([]);
  });

  it("23. evaluates CSS Color 4 color-mix() via Canvas fallback and memoizes repeated parses", () => {
    clearCssColorCache();
    let currentFill = "";
    const getImageData = vi.fn(() => ({ data: new Uint8ClampedArray([128, 0, 128, 255]) }));
    const fakeCtx = {
      get fillStyle() {
        return currentFill;
      },
      set fillStyle(val: string) {
        currentFill = val === "color-mix(in srgb, red 50%, blue)" ? "#800080" : val;
      },
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      getImageData,
    } as unknown as CanvasRenderingContext2D;

    const createEl = document.createElement.bind(document);
    vi.spyOn(document, "createElement").mockImplementation((tagName: string) => {
      const el = createEl(tagName);
      if (tagName.toLowerCase() === "canvas") {
        vi.spyOn(el as HTMLCanvasElement, "getContext").mockReturnValue(fakeCtx);
      }
      return el;
    });

    const first = parseCssColor("color-mix(in srgb, red 50%, blue)");
    const second = parseCssColor("color-mix(in srgb, red 50%, blue)");
    expect(first).toEqual({ r: 128, g: 0, b: 128, a: 1 });
    expect(second).toEqual({ r: 128, g: 0, b: 128, a: 1 });
    expect(getImageData).toHaveBeenCalledTimes(1);
  });

  it("24. supports tree-shaking inspectToneDocument into a pure HUD-free standalone IIFE bundle", async () => {
    const { build } = await import("esbuild");
    const built = await build({
      stdin: {
        contents: `import { inspectToneDocument, serializeInspectorReport } from "./packages/vanilla/src/inspector.ts";
globalThis.__toneInspectorCore = { inspectToneDocument, serializeInspectorReport };`,
        resolveDir: process.cwd(),
        loader: "ts",
      },
      bundle: true,
      format: "iife",
      minify: true,
      write: false,
      target: "es2022",
    });
    const code = built.outputFiles[0]?.text ?? "";
    expect(code.length).toBeGreaterThan(5000);
    expect(code).not.toContain(".ti-dock");
    expect(code).not.toContain("attachShadow");
    expect(code).not.toContain("Copy Report");
    expect(code).toContain("TONE-VIS-STATUS-SLOP");
    expect(code).toContain("TONE-VIS-DIALOG-ACTIONS");
    expect(code).toContain("TONE-VIS-BILINGUAL-LEAK");
    expect(code).toContain("TONE-VIS-G2");
  });

  it("25. TONE-VIS-DARK-ELEVATION exempts dark-mode control parts & properly inked --tone-primary blocks while catching unmigrated white cards", () => {
    applyCleanDarkTheme();
    document.documentElement.style.setProperty("--tone-primary", "#f0f0ec");
    document.documentElement.style.setProperty("--tone-primary-hover", "#ddddd8");
    setViewport(1280, 800);

    document.body.innerHTML = `
      <main id="root-main" style="background: #111110;">
        <div id="slider-thumb" role="slider" style="background: #fdfdfc; width: 18px; height: 18px;"></div>
        <div id="progress-wrap" role="progressbar" style="background: #222220; width: 200px; height: 8px;">
          <div id="progress-fill" style="background: #eeeeec; width: 140px; height: 8px;"></div>
        </div>
        <div id="swatch" data-tone-swatch="true" style="background: #f0f0ec; width: 32px; height: 32px;"></div>
        <div id="primary-card" style="background: #f0f0ec; color: #111110; width: 160px; height: 180px;">9%</div>
        <div id="unmigrated-white-card" style="background: #ffffff; color: #f0f0ec; width: 240px; height: 120px;">Broken card</div>
      </main>
    `;

    mockElementRect(document.getElementById("root-main")!, 0, 0, 1280, 600);
    mockElementRect(document.getElementById("slider-thumb")!, 10, 10, 18, 18);
    mockElementRect(document.getElementById("progress-wrap")!, 10, 40, 200, 8);
    mockElementRect(document.getElementById("progress-fill")!, 10, 40, 140, 8);
    mockElementRect(document.getElementById("swatch")!, 10, 60, 32, 32);
    mockElementRect(document.getElementById("primary-card")!, 10, 110, 160, 180);
    mockElementRect(document.getElementById("unmigrated-white-card")!, 200, 110, 240, 120);

    const report = inspectToneDocument({ includeElementRefs: false });
    const darkElevationIssues = report.issues.filter((i) => i.ruleId === "TONE-VIS-DARK-ELEVATION");
    const selectors = darkElevationIssues.map((i) => i.selector);

    expect(selectors).toContain("div#unmigrated-white-card");
    expect(selectors).not.toContain("div#slider-thumb");
    expect(selectors).not.toContain("div#progress-fill");
    expect(selectors).not.toContain("div#swatch");
    expect(selectors).not.toContain("div#primary-card");
  });

  it("26. flags TONE-VIS-G2 when root loses --tone-g2-scale compensation or pills/rects break Apple G² corner-shape", () => {
    applyCleanLightTheme();
    document.documentElement.style.setProperty("--tone-g2-scale", "1");

    const origCss = window.CSS;
    Object.defineProperty(window, "CSS", {
      configurable: true,
      value: {
        supports: (prop: string, val?: string) => prop === "corner-shape" && val === "squircle",
      },
    });

    const origGcs = window.getComputedStyle.bind(window);
    const gcsSpy = vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element) => {
      const base = origGcs(el);
      const id = (el as HTMLElement).id;
      return new Proxy(base, {
        get(target, prop, receiver) {
          if (prop === "getPropertyValue") {
            return (name: string) => {
              if (name === "corner-shape") {
                if (id === "bad-pill") return "superellipse(1.75)";
                if (id === "bad-rect") return "round";
                if (id === "good-pill") return "superellipse(1.06)";
                if (id === "good-rect") return "superellipse(1.75)";
              }
              return target.getPropertyValue(name);
            };
          }
          const val = Reflect.get(target, prop, receiver);
          return typeof val === "function" ? val.bind(target) : val;
        },
      }) as CSSStyleDeclaration;
    });

    try {
      document.body.innerHTML = `
        <div id="bad-pill" style="border-radius: 9999px; width: 120px; height: 32px;">Pill</div>
        <div id="bad-rect" style="border-radius: 15.5px; width: 140px; height: 40px;">Rect</div>
        <div id="good-pill" style="border-radius: 9999px; width: 120px; height: 32px;">Good Pill</div>
        <div id="good-rect" style="border-radius: 15.5px; width: 140px; height: 40px;">Good Rect</div>
      `;
      mockElementRect(document.getElementById("bad-pill")!, 0, 0, 120, 32);
      mockElementRect(document.getElementById("bad-rect")!, 0, 40, 140, 40);
      mockElementRect(document.getElementById("good-pill")!, 0, 90, 120, 32);
      mockElementRect(document.getElementById("good-rect")!, 0, 130, 140, 40);

      const report = inspectToneDocument({ includeElementRefs: false });
      const g2Issues = report.issues.filter((i) => i.ruleId === "TONE-VIS-G2");
      const selectors = g2Issues.map((i) => i.selector);

      expect(selectors).toContain(":root");
      expect(selectors).toContain("div#bad-pill");
      expect(selectors).toContain("div#bad-rect");
      expect(selectors).not.toContain("div#good-pill");
      expect(selectors).not.toContain("div#good-rect");
    } finally {
      gcsSpy.mockRestore();
      Object.defineProperty(window, "CSS", { configurable: true, value: origCss });
    }
  });

  it("27. flags clamped non-pill superellipse(1.75) bars in TONE-VIS-G2 without false-positives on 1:1 icon buttons, tiny chips, or true capsules", () => {
    applyCleanLightTheme();
    document.documentElement.style.setProperty("--tone-g2-scale", "1.55");

    const origCss = window.CSS;
    Object.defineProperty(window, "CSS", {
      configurable: true,
      value: {
        supports: (prop: string, val?: string) => prop === "corner-shape" && val === "squircle",
      },
    });

    const origGcs = window.getComputedStyle.bind(window);
    const gcsSpy = vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element) => {
      const base = origGcs(el);
      const id = (el as HTMLElement).id;
      return new Proxy(base, {
        get(target, prop, receiver) {
          if (prop === "getPropertyValue") {
            return (name: string) => {
              if (name === "corner-shape") {
                if (id === "true-capsule") return "superellipse(1.06)";
                return "superellipse(1.75)";
              }
              return target.getPropertyValue(name);
            };
          }
          const val = Reflect.get(target, prop, receiver);
          return typeof val === "function" ? val.bind(target) : val;
        },
      }) as CSSStyleDeclaration;
    });

    try {
      document.body.innerHTML = `
        <div id="clamped-bar" style="border-radius: 24.8px; background-color: rgb(255, 255, 255); border: 1px solid rgb(220, 220, 216);">Clamped Bar</div>
        <div id="clamped-toolbar" style="border-radius: 15.5px; background-color: rgb(255, 255, 255); border: 1px solid rgb(220, 220, 216);">Clamped 32px Bar</div>
        <button id="square-icon" style="border-radius: 15.5px; background-color: rgb(255, 255, 255); border: 1px solid rgb(220, 220, 216);">+</button>
        <span id="tiny-chip" style="border-radius: 9.3px; background-color: rgb(240, 240, 236);">18px</span>
        <button id="normal-md-btn" style="border-radius: 15.5px; background-color: rgb(255, 255, 255); border: 1px solid rgb(220, 220, 216);">Submit</button>
        <div id="true-capsule" style="border-radius: 9999px; background-color: rgb(255, 255, 255);">Capsule</div>
        <div id="invisible-wrap" style="border-radius: 24.8px;">Transparent</div>
      `;
      mockElementRect(document.getElementById("clamped-bar")!, 0, 0, 377, 42);
      mockElementRect(document.getElementById("clamped-toolbar")!, 0, 50, 141, 32);
      mockElementRect(document.getElementById("square-icon")!, 0, 90, 32, 32);
      mockElementRect(document.getElementById("tiny-chip")!, 0, 130, 64, 18);
      mockElementRect(document.getElementById("normal-md-btn")!, 0, 160, 120, 36);
      mockElementRect(document.getElementById("true-capsule")!, 0, 200, 120, 32);
      mockElementRect(document.getElementById("invisible-wrap")!, 0, 240, 300, 40);

      const report = inspectToneDocument({ includeElementRefs: false });
      const clampedIssues = report.issues.filter(
        (i) => i.ruleId === "TONE-VIS-G2" && i.severity === "warning"
      );
      const selectors = clampedIssues.map((i) => i.selector);

      expect(selectors).toContain("div#clamped-bar");
      expect(selectors).toContain("div#clamped-toolbar");
      expect(selectors).not.toContain("button#square-icon");
      expect(selectors).not.toContain("span#tiny-chip");
      expect(selectors).not.toContain("button#normal-md-btn");
      expect(selectors).not.toContain("div#true-capsule");
      expect(selectors).not.toContain("div#invisible-wrap");
    } finally {
      gcsSpy.mockRestore();
      Object.defineProperty(window, "CSS", { configurable: true, value: origCss });
    }
  });
});
