import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  type AnimationRecord,
  buildContactSheetHtml,
  formatMotionMarkdownSection,
  isAnyTimedAnimation,
  isMovingAnimation,
  judgeMotionReport,
  type MotionAuditRawData,
  parseMotionAction,
  parseTimelineSpec,
  runMotionAudit,
  TONE_MOTION_RULE_IDS,
} from "../motion-audit-core/index.ts";
import { CdpClient, hasNativeWebSocket } from "../skill-cli/cdp-client.ts";
import { createChrome, findChromeOrNull } from "../skill-cli/chrome.ts";
import { runVerify } from "../skill-cli/verify.ts";
import { TONE_WORKDIR_GITIGNORE_CONTENT } from "../skill-cli/workspace.ts";

async function withTempDir<T>(prefix: string, fn: (dir: string) => Promise<T>): Promise<T> {
  const dir = mkdtempSync(path.join(tmpdir(), prefix));
  try {
    return await fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function makeEmptyRawData(overrides: Partial<MotionAuditRawData> = {}): MotionAuditRawData {
  return {
    url: "http://127.0.0.1:4197/demo",
    viewport: { width: 1440, height: 900 },
    styles: {
      transitionAll: [],
      scaleFromZero: [],
      layoutTransitions: [],
      reducedMotionRules: 1,
      unreadableSheets: 0,
    },
    load: {
      count: 0,
      offscreenCount: 0,
      totalMs: 0,
      coreTotalMs: 0,
      staggered: 0,
      lastTargets: [],
      coreTargets: [],
      scaleFromZero: [],
      nonUniform: [],
      layout: [],
    },
    loops: [],
    scroll: null,
    actions: [],
    audit: null,
    films: [],
    reduced: { moving: [], overlays: [], actions: [] },
    instant: { leaking: [], overlays: [], actions: [] },
    longFrames: [],
    errors: [],
    contactSheets: [],
    iframeNotes: [],
    ...overrides,
  };
}

describe("motion-audit-core pure judge & parsers (TONE-MOT-001..012)", () => {
  it("parses motion action DSL, timeline specs, and contact-sheet HTML", () => {
    expect(parseMotionAction("click:#open-modal")).toEqual({
      raw: "click:#open-modal",
      type: "click",
      arg: "#open-modal",
    });
    expect(parseMotionAction("key:Escape")).toEqual({
      raw: "key:Escape",
      type: "key",
      arg: "Escape",
    });
    expect(() => parseMotionAction("teleport:#foo")).toThrow(/Unsupported motion action/i);

    expect(parseTimelineSpec("1500@#hero")).toEqual({ ms: 1500, focus: "#hero" });
    expect(parseTimelineSpec("800")).toEqual({ ms: 800, focus: "" });
    expect(() => parseTimelineSpec("0")).toThrow(/Invalid --motion-timeline/i);

    const sheet = buildContactSheetHtml({
      label: "open dialog",
      frames: [
        { data: "AAA", t: 10 },
        { data: "AAA", t: 10.1 },
        { data: "BBB", t: 10.5 },
      ],
      t0: 10,
      slow: 10,
    });
    expect(sheet.pickedCount).toBe(2);
    expect(sheet.html).toContain("50ms");
    expect(sheet.html).toContain("#f2f2ef");
  });

  it("maps every accident class cleanly onto TONE-MOT-001..012 and passes clean reports", () => {
    const clean = judgeMotionReport(makeEmptyRawData());
    expect(clean.passed).toBe(true);
    expect(clean.errorCount).toBe(0);
    expect(clean.warningCount).toBe(0);
    expect(formatMotionMarkdownSection(clean)).toContain("PASS");

    const sampleAnim: AnimationRecord = {
      at: 0,
      type: "CSSAnimation",
      name: "pop",
      duration: 200,
      delay: 0,
      iterations: 1,
      easing: "ease",
      target: "div.card",
      props: ["transform"],
      minScale: 0,
      hasOriginTranslate: false,
      nonUniform: { ratio: 1.8, sx: 1.8, sy: 1 },
      flashReplay: false,
      inEscOverlay: false,
      area: 0.2,
      inIframe: false,
      fixedOrSticky: false,
      isCore: true,
    };

    const broken = judgeMotionReport(
      makeEmptyRawData({
        styles: {
          transitionAll: [".bad"],
          scaleFromZero: [],
          layoutTransitions: [".panel: width"],
          reducedMotionRules: 0,
          unreadableSheets: 0,
        },
        load: {
          count: 1,
          offscreenCount: 0,
          totalMs: 200,
          coreTotalMs: 200,
          staggered: 0,
          lastTargets: ["div.card (200ms)"],
          coreTargets: ["div.card (200ms)"],
          scaleFromZero: ["div.card"],
          nonUniform: ["div.card (scaleX=1.8, scaleY=1, ratio 1.8x)"],
          layout: [],
        },
        scroll: {
          revealed: [],
          steps: 1,
          flashReplays: ["section.hero"],
          total: 1,
        },
        actions: [
          {
            action: "spam:#btn",
            animations: [sampleAnim],
            iframeAnimations: [],
            nonUniform: [],
            layout: [],
            pressFeedback: false,
            restarted: ["div.card"],
            sheet: null,
          },
        ],
        audit: {
          discovered: { overlays: 1, tabs: 1, accordions: 1, buttons: 1 },
          items: [
            {
              kind: "overlay",
              selector: "#open",
              label: "Open",
              found: true,
              open: {
                name: "div.modal[role=dialog]",
                modal: true,
                gap: 0,
                animations: 0,
                maxMs: 0,
                minScale: 0.2,
                focusInside: false,
                focusOnTrigger: false,
                visible: true,
                locked: false,
                scrollable: true,
                js: null,
              },
              close: {
                name: "div.modal[role=dialog]",
                modal: true,
                gap: 0,
                animations: 0,
                maxMs: 0,
                minScale: null,
                focusInside: false,
                focusOnTrigger: false,
                visible: false,
                locked: false,
                scrollable: true,
                js: null,
              },
              closed: true,
              escCloses: false,
              timerDesync: true,
              locked: false,
              focusInside: false,
              focusReturned: false,
              rapidStuck: true,
            },
            {
              kind: "tabs",
              selector: "#tab-2",
              label: "Settings",
              animations: 0,
              endMs: 0,
              pressFeedback: true,
              layout: [],
            },
            {
              kind: "accordion",
              selector: "#acc-1",
              label: "FAQ",
              animations: 0,
              endMs: 0,
              pressFeedback: true,
              layout: [],
            },
            {
              kind: "button",
              selector: "#cta",
              label: "Save",
              pressFeedback: false,
            },
          ],
          skipped: [],
        },
        reduced: {
          moving: ["div.card"],
          overlays: ["Open"],
          actions: [],
        },
        instant: {
          leaking: ["div.card"],
          overlays: [],
          actions: [],
        },
        longFrames: [142],
        errors: ["console.error: boom"],
      })
    );

    expect(broken.passed).toBe(false);
    const hitRuleIds = new Set(broken.findings.map((f) => f.ruleId));
    for (const expectedRuleId of TONE_MOTION_RULE_IDS) {
      expect(hitRuleIds.has(expectedRuleId), `Expected ${expectedRuleId} to be triggered`).toBe(
        true
      );
    }
    expect(broken.loafCount).toBe(1);
    expect(broken.worstLoafMs).toBe(142);

    // Iframe isolation predicates: excluded by default, selectable via { includeIframe: true },
    // and immune to Array.prototype.filter passing numeric index as 2nd argument
    const iframeAnim: AnimationRecord = { ...sampleAnim, inIframe: true };
    expect(isMovingAnimation(iframeAnim)).toBe(false);
    expect(isAnyTimedAnimation(iframeAnim)).toBe(false);
    expect(isMovingAnimation(iframeAnim, { includeIframe: true })).toBe(true);
    expect(isAnyTimedAnimation(iframeAnim, { includeIframe: true })).toBe(true);
    expect([sampleAnim, iframeAnim].filter((a) => isMovingAnimation(a))).toHaveLength(1);
    expect(
      [sampleAnim, iframeAnim].filter(
        (a) => a.inIframe && isMovingAnimation(a, { includeIframe: true })
      )
    ).toHaveLength(1);
  });
});

const LOCAL_CHROME = findChromeOrNull();
const CAN_RUN_CDP_E2E = Boolean(LOCAL_CHROME && hasNativeWebSocket());

describe.skipIf(!CAN_RUN_CDP_E2E)("motion-audit-core real native CDP runtime verification", () => {
  let sharedBrowser: ReturnType<typeof createChrome> | null = null;
  let sharedClient: CdpClient | null = null;

  beforeAll(async () => {
    if (!CAN_RUN_CDP_E2E || !LOCAL_CHROME) return;
    sharedBrowser = createChrome({
      chromePath: LOCAL_CHROME,
      timeoutMs: (ms) => ms,
      prefix: "tone-motion-test-",
      label: "tone-motion-test",
    });
    const wsUrl = await sharedBrowser.launch();
    sharedClient = await CdpClient.connect(wsUrl);
  }, 30_000);

  afterAll(async () => {
    const ws = sharedClient?.getWebSocket() ?? null;
    try {
      await sharedBrowser?.stop(ws);
    } finally {
      sharedClient?.close();
    }
  });

  it("passes a well-engineered Tone UI motion page across normal, prefers-reduced-motion, and instant modes with 0 errors and 0 warnings", async () => {
    await withTempDir("tone-motion-clean-", async (dir) => {
      const htmlPath = path.join(dir, "clean.html");
      writeFileSync(
        htmlPath,
        `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Tone Clean Motion Page</title>
<style>
  :root {
    --tone-bg: #f7f7f5;
    --tone-bg-surface: #ffffff;
    --tone-bg-elevated: #ffffff;
    --tone-ink: #1a1918;
    --tone-border: rgba(26, 25, 24, 0.14);
    --tone-dur-micro: 110ms;
    --tone-dur-control: 160ms;
    --tone-dur-surface: 200ms;
    --tone-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
    --tone-ease-exit: cubic-bezier(0.4, 0, 1, 1);
  }
  body {
    margin: 0;
    padding: 32px;
    min-height: 1800px;
    background: var(--tone-bg);
    color: var(--tone-ink);
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }
  .btn {
    padding: 10px 18px;
    border-radius: 10px;
    border: 1px solid var(--tone-border);
    background: var(--tone-bg-surface);
    color: var(--tone-ink);
    font-size: 14px;
    cursor: pointer;
    transition: transform var(--tone-dur-micro) var(--tone-ease-out), background-color var(--tone-dur-micro) var(--tone-ease-out);
  }
  .btn:active {
    transform: scale(0.97);
    background-color: #ecece8;
  }
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(17, 17, 16, 0.36);
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--tone-dur-surface) var(--tone-ease-out);
  }
  .backdrop[data-open="true"] {
    opacity: 1;
    pointer-events: auto;
  }
  .dialog {
    position: fixed;
    top: 50%;
    left: 50%;
    width: 380px;
    padding: 24px;
    border-radius: 16px;
    background: var(--tone-bg-surface);
    border: 1px solid var(--tone-border);
    opacity: 0;
    transform: translate3d(-50%, -50%, 0);
    scale: 0.96;
    transition: opacity var(--tone-dur-surface) var(--tone-ease-out), scale var(--tone-dur-surface) var(--tone-ease-out);
  }
  .dialog[data-state="open"] {
    opacity: 1;
    scale: 1;
  }
  .dialog[data-state="closing"] {
    opacity: 0;
    scale: 0.96;
    transition: opacity 120ms var(--tone-ease-exit), scale 120ms var(--tone-ease-exit);
  }
  .tabs {
    position: relative;
    display: inline-flex;
    gap: 8px;
    margin-top: 24px;
    padding-bottom: 6px;
  }
  .tab {
    border: 0;
    background: transparent;
    padding: 6px 12px;
    font-size: 14px;
    cursor: pointer;
    color: var(--tone-ink);
  }
  .indicator {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 2px;
    width: 72px;
    background: var(--tone-ink);
    transform: translate3d(0, 0, 0);
    transition: transform var(--tone-dur-control) var(--tone-ease-out);
  }
  .scroll-stage {
    margin-top: 240px;
    height: 900px;
    padding: 24px;
    border-radius: 16px;
    background: var(--tone-bg-surface);
    border: 1px solid var(--tone-border);
  }
  .scroll-bar {
    height: 12px;
    width: 100%;
    background: var(--tone-ink);
    transform-origin: left center;
    transform: scaleX(0.1);
  }
  @media (prefers-reduced-motion: reduce) {
    :root {
      --tone-dur-micro: 0ms;
      --tone-dur-control: 0ms;
      --tone-dur-surface: 120ms;
    }
    .btn:active {
      transform: none !important;
      transition: background-color 0ms !important;
    }
    .dialog,
    .dialog[data-state="open"],
    .dialog[data-state="closing"] {
      scale: none !important;
      transition: opacity 120ms ease !important;
    }
    .indicator {
      transition: none !important;
    }
  }
  [data-tone-motion="instant"],
  [data-tone-motion="instant"] * {
    transition-duration: 0ms !important;
    animation-duration: 0ms !important;
  }
</style>
</head>
<body>
  <button id="open-dialog" class="btn" aria-haspopup="dialog">Open settings</button>
  <div class="tabs" role="tablist">
    <button id="tab-1" class="tab" role="tab" aria-selected="true">Overview</button>
    <button id="tab-2" class="tab" role="tab" aria-selected="false">Billing</button>
    <span id="tab-indicator" class="indicator"></span>
  </div>
  <div id="scrim" class="backdrop"></div>
  <div id="modal" class="dialog" role="dialog" aria-modal="true" hidden>
    <h2 style="margin-top:0;font-size:18px">Workspace Settings</h2>
    <p style="font-size:14px">Calm, interruptible dialog choreography.</p>
    <button id="close-dialog" class="btn" type="button">Done</button>
  </div>
  <section id="scroll-stage" class="scroll-stage">
    <h2 style="margin-top:0">Scroll Scrub Stage</h2>
    <div id="scroll-bar" class="scroll-bar"></div>
  </section>
  <script>
    const openBtn = document.getElementById("open-dialog");
    const closeBtn = document.getElementById("close-dialog");
    const modal = document.getElementById("modal");
    const scrim = document.getElementById("scrim");
    let isOpen = false;
    let closingHandler = null;

    function clearClosing() {
      if (closingHandler) {
        modal.removeEventListener("transitionend", closingHandler);
        closingHandler = null;
      }
    }

    function openModal() {
      clearClosing();
      isOpen = true;
      document.body.style.overflowY = "hidden";
      modal.hidden = false;
      modal.removeAttribute("data-state");
      void modal.offsetWidth;
      scrim.setAttribute("data-open", "true");
      modal.setAttribute("data-state", "open");
      closeBtn.focus();
    }

    function closeModal() {
      if (!isOpen) return;
      isOpen = false;
      clearClosing();
      scrim.removeAttribute("data-open");
      document.body.style.overflowY = "";
      if (document.documentElement.getAttribute("data-tone-motion") === "instant") {
        modal.removeAttribute("data-state");
        modal.hidden = true;
        openBtn.focus();
        return;
      }
      modal.setAttribute("data-state", "closing");
      const finish = () => {
        if (isOpen) return;
        clearClosing();
        modal.hidden = true;
        modal.removeAttribute("data-state");
        openBtn.focus();
      };
      closingHandler = (e) => {
        if (e.target === modal && e.propertyName === "opacity") finish();
      };
      modal.addEventListener("transitionend", closingHandler);
      if (modal.getAnimations().length === 0) finish();
    }

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) closeModal();
    });

    const tab1 = document.getElementById("tab-1");
    const tab2 = document.getElementById("tab-2");
    const indicator = document.getElementById("tab-indicator");
    tab2.addEventListener("click", () => {
      tab1.setAttribute("aria-selected", "false");
      tab2.setAttribute("aria-selected", "true");
      indicator.style.transform = "translate3d(92px, 0, 0)";
    });
    tab1.addEventListener("click", () => {
      tab1.setAttribute("aria-selected", "true");
      tab2.setAttribute("aria-selected", "false");
      indicator.style.transform = "translate3d(0, 0, 0)";
    });

    const stage = document.getElementById("scroll-stage");
    const bar = document.getElementById("scroll-bar");
    window.addEventListener("scroll", () => {
      const top = stage.getBoundingClientRect().top + window.scrollY;
      const p = Math.max(0, Math.min(1, (window.scrollY - (top - window.innerHeight * 0.8)) / stage.offsetHeight));
      bar.style.transform = "scaleX(" + (0.1 + 0.9 * p).toFixed(3) + ")";
    });
  </script>
</body>
</html>`,
        "utf8"
      );

      const outDir = path.join(dir, ".tone", "verify");
      const verifyResult = await runVerify({
        target: htmlPath,
        origin: "https://tonenote.chendahuang.com",
        out: outDir,
        modes: "light",
        size: "1280x800",
        engine: "cdp",
        motion: true,
        motionAudit: true,
        motionScrollFilms: ["#scroll-stage"],
        motionSlow: 4,
      });

      expect(verifyResult.exitCode).toBe(0);
      expect(verifyResult.report.passed).toBe(true);
      expect(verifyResult.report.motion).toBeDefined();
      expect(verifyResult.report.motion!.passed).toBe(true);
      expect(verifyResult.report.motion!.findings).toEqual([]);
      expect(verifyResult.report.motion!.errorCount).toBe(0);
      expect(verifyResult.report.motion!.warningCount).toBe(0);
      expect(verifyResult.report.motion!.films).toHaveLength(1);
      expect(verifyResult.report.motion!.films[0]!.frames).toBe(13);
      expect(verifyResult.report.motion!.films[0]!.distinct).toBeGreaterThanOrEqual(3);
      expect(verifyResult.report.motion!.contactSheets.length).toBeGreaterThanOrEqual(2);
      expect(existsSync(path.join(dir, ".tone", ".gitignore"))).toBe(true);
      expect(readFileSync(path.join(dir, ".tone", ".gitignore"), "utf8")).toBe(
        TONE_WORKDIR_GITIGNORE_CONTENT
      );
      expect(existsSync(path.join(outDir, "motion", "motion-report.json"))).toBe(true);
      expect(readFileSync(path.join(outDir, "report.md"), "utf8")).toContain("Motion Safety Audit");
    });
  }, 60_000);

  it("catches real motion engineering accidents: scale-from-zero, non-uniform-scale, scroll-flash-replay, reduced-motion 1ms leak, instant leak, and CSS var() layout reflow", async () => {
    await withTempDir("tone-motion-faults-1-", async (dir) => {
      const htmlPath = path.join(dir, "faults-load-scroll.html");
      writeFileSync(
        htmlPath,
        `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Motion Faults Suite 1</title>
<style>
  :root {
    --dur: 180ms;
  }
  body { margin: 0; padding: 24px; min-height: 2400px; font-family: sans-serif; }
  @keyframes popZero {
    from { opacity: 0; transform: scale(0); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes stretchWarp {
    from { transform: scale(2.1, 0.7); }
    to { transform: scale(1, 1); }
  }
  @keyframes flashIn {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .hero-zero {
    width: 340px;
    height: 160px;
    background: #eee;
    animation: popZero 240ms ease-out both;
  }
  .warped-card {
    margin-top: 20px;
    width: 320px;
    height: 140px;
    background: #ddd;
    animation: stretchWarp 240ms ease-out both;
  }
  .big-layout-box {
    margin-top: 20px;
    width: 600px;
    height: 220px;
    background: #fafafa;
    transition: width var(--dur) ease, all var(--dur) ease;
  }
  /* Small max-height disclosure must be exempted from layout-props */
  .small-disclosure {
    width: 140px;
    height: 36px;
    transition: max-height 160ms ease;
  }
  .below-fold {
    margin-top: 900px;
    width: 480px;
    height: 180px;
    background: #e5e5e0;
    opacity: 1;
  }
  .below-fold.replay {
    animation: flashIn 260ms ease-out both;
  }
  /* Deliberate 1ms reduced-motion anti-pattern (must be caught by TONE-MOT-004) */
  @media (prefers-reduced-motion: reduce) {
    .hero-zero {
      animation-duration: 1ms;
    }
  }
</style>
</head>
<body>
  <div class="hero-zero">Zero-scale card</div>
  <div class="warped-card">Stretched aspect-ratio card text</div>
  <div class="big-layout-box">Large layout transition panel</div>
  <div class="small-disclosure">Small exempt disclosure</div>
  <section id="below" class="below-fold">Already visible before scroll</section>
  <script>
    const target = document.getElementById("below");
    let fired = false;
    window.addEventListener("scroll", () => {
      if (!fired && window.scrollY > 300) {
        fired = true;
        target.classList.add("replay");
      }
    });
  </script>
</body>
</html>`,
        "utf8"
      );

      const report = await runMotionAudit({
        target: htmlPath,
        outDir: path.join(dir, ".tone", "motion"),
        viewport: { width: 1280, height: 800 },
        audit: false,
        scrollCheck: true,
        reducedCheck: true,
        instantCheck: true,
        writeSheets: false,
        writeReport: false,
        existingClient: sharedClient ?? undefined,
      });

      expect(report.passed).toBe(false);
      const codes = new Set(report.findings.map((f) => f.code));
      const ruleIds = new Set(report.findings.map((f) => f.ruleId));

      expect(codes.has("scale-from-zero")).toBe(true);
      expect(ruleIds.has("TONE-MOT-001")).toBe(true);

      expect(codes.has("non-uniform-scale")).toBe(true);
      expect(ruleIds.has("TONE-MOT-002")).toBe(true);

      expect(codes.has("scroll-flash-replay")).toBe(true);
      expect(ruleIds.has("TONE-MOT-003")).toBe(true);

      expect(codes.has("reduced-motion-ignored")).toBe(true);
      expect(ruleIds.has("TONE-MOT-004")).toBe(true);

      expect(codes.has("instant-mode-leak")).toBe(true);
      expect(ruleIds.has("TONE-MOT-007")).toBe(true);

      expect(codes.has("transition-all")).toBe(true);
      expect(codes.has("layout-props")).toBe(true);
      expect(ruleIds.has("TONE-MOT-009")).toBe(true);
      // Confirm small max-height disclosure was NOT flagged in layoutTransitions
      expect(
        report.styles.layoutTransitions.some((entry) => entry.includes("small-disclosure"))
      ).toBe(false);
    });
  }, 60_000);

  it("catches real overlay & control accidents: overlay-no-exit, overlay-timer-desync, overlay-rapid-stuck, overlay-focus/scroll-lock, tabs-no-motion, and no-press-feedback", async () => {
    await withTempDir("tone-motion-faults-2-", async (dir) => {
      const htmlPath = path.join(dir, "faults-overlays.html");
      writeFileSync(
        htmlPath,
        `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Motion Faults Suite 2</title>
<style>
  body { margin: 0; padding: 32px; min-height: 1800px; font-family: sans-serif; }
  button { padding: 10px 16px; margin-right: 12px; font-size: 14px; }
  .dialog-abrupt {
    position: fixed;
    top: 120px;
    left: 120px;
    width: 360px;
    padding: 20px;
    background: #fff;
    border: 1px solid #ccc;
  }
  .dialog-desync {
    position: fixed;
    top: 160px;
    left: 160px;
    width: 360px;
    padding: 20px;
    background: #fff;
    border: 1px solid #ccc;
    opacity: 0;
    transition: opacity 240ms ease;
  }
  .dialog-desync.open { opacity: 1; }
  .dialog-stuck {
    position: fixed;
    top: 180px;
    left: 180px;
    width: 360px;
    padding: 20px;
    background: #fff;
    border: 1px solid #ccc;
    opacity: 0;
    transition: opacity 160ms ease;
  }
  .dialog-stuck.open { opacity: 1; }
</style>
</head>
<body>
  <button id="btn-abrupt" aria-haspopup="dialog">Open abrupt dialog</button>
  <button id="btn-desync" aria-haspopup="dialog">Open timer dialog</button>
  <button id="btn-stuck" aria-haspopup="dialog">Open stuck dialog</button>

  <div role="tablist" style="margin-top:24px">
    <button id="t1" role="tab" aria-selected="true">Tab A</button>
    <button id="t2" role="tab" aria-selected="false">Tab B</button>
  </div>

  <div id="ov-abrupt" class="dialog-abrupt" role="dialog" aria-modal="true" hidden>
    <h3>Abrupt Modal</h3>
    <p>No enter or exit animation, no scroll lock, no focus trap.</p>
  </div>

  <div id="ov-desync" class="dialog-desync" role="dialog" aria-modal="true" hidden>
    <h3>Timer-Desync Modal</h3>
    <p>Exit cut short by a naked 140ms setTimeout while slow-mo expects 1120ms.</p>
  </div>

  <div id="ov-stuck" class="dialog-stuck" role="dialog" aria-modal="true" hidden>
    <h3>Rapid-Stuck Modal</h3>
    <p>Ignores Escape during first 200ms of opening.</p>
  </div>

  <script>
    let active = null;
    let stuckOpenedAt = 0;

    document.getElementById("btn-abrupt").addEventListener("click", () => {
      active = "abrupt";
      document.getElementById("ov-abrupt").hidden = false;
    });

    document.getElementById("btn-desync").addEventListener("click", () => {
      active = "desync";
      const el = document.getElementById("ov-desync");
      el.hidden = false;
      void el.offsetWidth;
      el.classList.add("open");
    });

    document.getElementById("btn-stuck").addEventListener("click", () => {
      active = "stuck";
      stuckOpenedAt = Date.now();
      const el = document.getElementById("ov-stuck");
      el.hidden = false;
      void el.offsetWidth;
      el.classList.add("open");
    });

    window.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (active === "abrupt") {
        document.getElementById("ov-abrupt").hidden = true;
        active = null;
      } else if (active === "desync") {
        const el = document.getElementById("ov-desync");
        el.classList.remove("open");
        // Deliberate naked setTimeout shorter than 240ms*slow (1200ms) with wide margin
        setTimeout(() => { el.hidden = true; }, 120);
        active = null;
      } else if (active === "stuck") {
        // Deliberately ignore rapid Escape within 180ms of open so 60ms rapid toggle gets stuck
        if (Date.now() - stuckOpenedAt < 180) return;
        const el = document.getElementById("ov-stuck");
        el.classList.remove("open");
        el.addEventListener("transitionend", () => { el.hidden = true; }, { once: true });
        active = null;
      }
    });

    document.getElementById("t2").addEventListener("click", () => {
      document.getElementById("t1").setAttribute("aria-selected", "false");
      document.getElementById("t2").setAttribute("aria-selected", "true");
    });
  </script>
</body>
</html>`,
        "utf8"
      );

      const report = await runMotionAudit({
        target: htmlPath,
        outDir: path.join(dir, ".tone", "motion"),
        viewport: { width: 1280, height: 800 },
        slow: 6,
        audit: true,
        scrollCheck: false,
        reducedCheck: false,
        instantCheck: false,
        writeSheets: false,
        writeReport: false,
        existingClient: sharedClient ?? undefined,
      });

      expect(report.passed).toBe(false);
      const codes = new Set(report.findings.map((f) => f.code));
      const ruleIds = new Set(report.findings.map((f) => f.ruleId));

      expect(codes.has("overlay-no-enter")).toBe(true);
      expect(codes.has("overlay-no-exit")).toBe(true);
      expect(ruleIds.has("TONE-MOT-005")).toBe(true);

      expect(codes.has("overlay-rapid-stuck")).toBe(true);
      expect(ruleIds.has("TONE-MOT-006")).toBe(true);

      expect(codes.has("overlay-timer-desync")).toBe(true);
      expect(ruleIds.has("TONE-MOT-008")).toBe(true);

      expect(codes.has("overlay-focus")).toBe(true);
      expect(codes.has("overlay-scroll-lock")).toBe(true);
      expect(ruleIds.has("TONE-MOT-010")).toBe(true);

      expect(codes.has("no-press-feedback")).toBe(true);
      expect(ruleIds.has("TONE-MOT-011")).toBe(true);

      expect(codes.has("tabs-no-motion")).toBe(true);
      expect(ruleIds.has("TONE-MOT-012")).toBe(true);
    });
  }, 60_000);
});
