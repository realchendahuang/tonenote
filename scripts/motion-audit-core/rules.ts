/* ==========================================================================
 * Tone UI Motion Audit Core — Pure-Accident Rule Definitions & Judge
 *
 * Absorbed from oil-motion-effect's accident-only motion checker and mapped
 * onto Tone UI's 12 orthogonal runtime motion rules (TONE-MOT-001..012):
 *   - Errors (exit 1): scale-from-zero, non-uniform-scale, scroll-flash-replay,
 *     reduced-motion-ignored, overlay-no-enter/exit, overlay-rapid-stuck,
 *     instant-mode-leak
 *   - Warnings (exit 0): overlay-timer-desync, transition-all/layout-props,
 *     overlay-a11y (focus/scroll-lock/esc/anchor), feel-accident signals
 *     (exit-slower/not-interruptible/no-press-feedback/script-driven),
 *     interactive motion & jank (tabs/accordion/loaf/film-static/errors)
 *   - Never polices curve aesthetics, easing taste, or intentional pacing.
 * ========================================================================== */

export type ToneMotionRuleId =
  | "TONE-MOT-001"
  | "TONE-MOT-002"
  | "TONE-MOT-003"
  | "TONE-MOT-004"
  | "TONE-MOT-005"
  | "TONE-MOT-006"
  | "TONE-MOT-007"
  | "TONE-MOT-008"
  | "TONE-MOT-009"
  | "TONE-MOT-010"
  | "TONE-MOT-011"
  | "TONE-MOT-012";

export const TONE_MOTION_RULE_IDS: readonly ToneMotionRuleId[] = [
  "TONE-MOT-001",
  "TONE-MOT-002",
  "TONE-MOT-003",
  "TONE-MOT-004",
  "TONE-MOT-005",
  "TONE-MOT-006",
  "TONE-MOT-007",
  "TONE-MOT-008",
  "TONE-MOT-009",
  "TONE-MOT-010",
  "TONE-MOT-011",
  "TONE-MOT-012",
];

export type MotionFindingSeverity = "error" | "warn";
export type MotionAuditMode = "normal" | "reduced" | "instant";

export interface MotionFinding {
  ruleId: ToneMotionRuleId;
  severity: MotionFindingSeverity;
  code: string;
  message: string;
  items: string[];
  count: number;
  selector?: string;
  mode: MotionAuditMode;
}

export interface NonUniformScaleInfo {
  ratio: number;
  sx: number;
  sy: number;
}

export interface AnimationRecord {
  at: number;
  type: string;
  name: string;
  duration: number;
  delay: number;
  iterations: number | null;
  easing: string;
  backendNodeId?: number;
  resolveTried?: boolean;
  target: string | null;
  props: string[];
  minScale: number | null;
  hasOriginTranslate: boolean;
  nonUniform: NonUniformScaleInfo | null;
  flashReplay: boolean;
  inEscOverlay: boolean;
  area: number;
  top?: number;
  inIframe: boolean;
  fixedOrSticky: boolean;
  isCore: boolean;
}

export interface StyleAuditSummary {
  transitionAll: string[];
  scaleFromZero: string[];
  layoutTransitions: string[];
  reducedMotionRules: number;
  unreadableSheets: number;
}

export interface LoadMotionSummary {
  count: number;
  offscreenCount: number;
  totalMs: number;
  coreTotalMs: number;
  staggered: number;
  lastTargets: string[];
  coreTargets: string[];
  scaleFromZero: string[];
  nonUniform: string[];
  layout: string[];
}

export interface ScrollCheckSummary {
  revealed: string[];
  steps: number;
  flashReplays: string[];
  total: number;
}

export interface ScriptMotionTrace {
  changes: number;
  ms: number;
}

export interface OverlayPhaseSnapshot {
  name: string;
  modal: boolean;
  gap: number | null;
  animations: number;
  maxMs: number;
  minScale: number | null;
  focusInside: boolean;
  focusOnTrigger: boolean;
  visible: boolean;
  locked: boolean;
  scrollable: boolean;
  js: ScriptMotionTrace | null;
}

export interface DiscoveredComponent {
  selector: string;
  label: string;
}

export interface OverlayAuditItem extends DiscoveredComponent {
  kind: "overlay";
  found: boolean;
  error?: string;
  open?: OverlayPhaseSnapshot;
  close?: OverlayPhaseSnapshot | null;
  closeJs?: ScriptMotionTrace | null;
  closed?: boolean;
  escCloses?: boolean;
  timerDesync?: boolean;
  locked?: boolean | null;
  focusInside?: boolean | null;
  focusReturned?: boolean | null;
  rapidStuck?: boolean;
  sheetOpen?: string | null;
  sheetClose?: string | null;
}

export interface ToggleAuditItem extends DiscoveredComponent {
  kind: "tabs" | "accordion";
  animations: number;
  endMs: number;
  pressFeedback: boolean | null;
  layout: string[];
  /** Absolute vertical shift (px) of the clicked trigger's document top across state switch (P1-09). */
  triggerTopShiftPx?: number | null;
  sheet?: string | null;
}

export interface PressAuditItem extends DiscoveredComponent {
  kind: "button";
  pressFeedback: boolean;
}

export type ComponentAuditItem = OverlayAuditItem | ToggleAuditItem | PressAuditItem;

export interface SkippedAuditItem extends DiscoveredComponent {
  reason: string;
}

export interface ComponentAuditSummary {
  discovered: {
    overlays: number;
    tabs: number;
    accordions: number;
    buttons: number;
  };
  items: ComponentAuditItem[];
  skipped: SkippedAuditItem[];
}

export interface ActionAuditResult {
  action: string;
  animations: AnimationRecord[];
  iframeAnimations: AnimationRecord[];
  nonUniform: string[];
  layout: string[];
  pressFeedback: boolean | null;
  restarted?: string[];
  sheet: string | null;
}

export interface FilmAuditResult {
  type: "timeline" | "scroll";
  target: string | null;
  ms?: number;
  frames: number;
  distinct: number;
  animations?: number;
  sheet: string | null;
}

export interface ReducedMotionCheckSummary {
  moving: string[];
  overlays: string[];
  actions: string[];
}

export interface InstantMotionCheckSummary {
  leaking: string[];
  overlays: string[];
  actions: string[];
}

export interface MotionAuditRawData {
  url: string;
  viewport: { width: number; height: number };
  styles: StyleAuditSummary;
  load: LoadMotionSummary;
  loops: string[];
  scroll: ScrollCheckSummary | null;
  actions: ActionAuditResult[];
  audit: ComponentAuditSummary | null;
  films: FilmAuditResult[];
  reduced: ReducedMotionCheckSummary | null;
  instant: InstantMotionCheckSummary | null;
  longFrames: number[];
  errors: string[];
  contactSheets: string[];
  iframeNotes: string[];
}

export interface MotionAuditReport extends MotionAuditRawData {
  passed: boolean;
  errorCount: number;
  warningCount: number;
  loafCount: number;
  worstLoafMs: number;
  findings: MotionFinding[];
}

/**
 * Only layout-reflow geometry properties trigger layout-props warnings.
 * Deliberately exempts `max-height` and `min-height` used for small local disclosures.
 */
export const LAYOUT_PROP_RE = /^(width|height|top|left|right|bottom|inset)$/i;
export const SPATIAL_MOTION_PROP_RE = /transform|translate|scale|rotate/i;

export function isScriptDrivenMotion(trace: ScriptMotionTrace | null | undefined): boolean {
  return Boolean(trace && trace.changes >= 3 && trace.ms >= 40);
}

export function isScaleFromZeroAccident(record: AnimationRecord): boolean {
  if (record.inIframe) return false;
  if (record.minScale === null || record.area <= 0.02) return false;
  return record.minScale < 0.15 || (record.minScale < 0.5 && !record.hasOriginTranslate);
}

export function isMovingAnimation(
  record: AnimationRecord,
  options?: { includeIframe?: boolean }
): boolean {
  const includeIframe = Boolean(options && typeof options === "object" && options.includeIframe);
  if ((!includeIframe && record.inIframe) || record.duration <= 0) return false;
  return (
    record.props.some((p) => SPATIAL_MOTION_PROP_RE.test(p)) ||
    (record.type === "CSSTransition" && SPATIAL_MOTION_PROP_RE.test(record.name))
  );
}

export function isAnyTimedAnimation(
  record: AnimationRecord,
  options?: { includeIframe?: boolean }
): boolean {
  const includeIframe = Boolean(options && typeof options === "object" && options.includeIframe);
  if (!includeIframe && record.inIframe) return false;
  return record.duration > 0;
}

export function nonUniformTargetsOf(animations: readonly AnimationRecord[]): string[] {
  return [
    ...new Set(
      animations
        .filter((a) => !a.inIframe && a.nonUniform !== null && a.nonUniform.ratio >= 1.35)
        .map(
          (a) =>
            `${a.target || a.name} (scaleX=${a.nonUniform!.sx}, scaleY=${a.nonUniform!.sy}, ratio ${a.nonUniform!.ratio}x)`
        )
    ),
  ];
}

export function layoutTargetsOf(animations: readonly AnimationRecord[]): string[] {
  return [
    ...new Set(
      animations
        .filter(
          (a) =>
            !a.inIframe &&
            a.area > 0.05 &&
            (a.props.some((p) => LAYOUT_PROP_RE.test(p)) ||
              (a.type === "CSSTransition" && LAYOUT_PROP_RE.test(a.name)))
        )
        .map((a) => {
          const hitProps =
            a.type === "CSSTransition"
              ? a.name
              : a.props.filter((p) => LAYOUT_PROP_RE.test(p)).join(", ");
          return `${a.target || "?"}: ${hitProps}`;
        })
    ),
  ];
}

export function finiteEndMs(animations: readonly AnimationRecord[]): number {
  let max = 0;
  for (const a of animations) {
    if (a.inIframe) continue;
    if (a.iterations === Infinity || a.iterations === null) continue;
    const end = a.delay + a.duration * (a.iterations || 1);
    if (end > max) max = end;
  }
  return Math.round(max);
}

export function summarizeLoadAnimations(
  animations: readonly AnimationRecord[],
  viewportHeight = Infinity
): LoadMotionSummary {
  const host = animations.filter((a) => !a.inIframe);
  const fold = host.filter((a) => a.top === undefined || a.top < viewportHeight * 1.15);
  const finite = fold.filter((a) => a.iterations !== Infinity && a.iterations !== null);
  const totalMs = Math.round(
    Math.max(0, ...finite.map((a) => a.delay + a.duration * (a.iterations || 1)))
  );
  const coreFinite = finite.filter((a) => a.isCore);
  const coreTotalMs = Math.round(
    Math.max(0, ...coreFinite.map((a) => a.delay + a.duration * (a.iterations || 1)))
  );
  const sorted = [...finite].sort((a, b) => b.delay + b.duration - (a.delay + a.duration));
  const coreSorted = [...coreFinite].sort((a, b) => b.delay + b.duration - (a.delay + a.duration));

  return {
    count: fold.length,
    offscreenCount: host.length - fold.length,
    totalMs,
    coreTotalMs,
    staggered: new Set(
      finite
        .filter((a) => a.props.includes("opacity") || /opacity/i.test(a.name))
        .map((a) => a.target)
    ).size,
    lastTargets: sorted
      .slice(0, 3)
      .map((a) => `${a.target || a.name} (${Math.round(a.delay + a.duration)}ms)`),
    coreTargets: coreSorted
      .slice(0, 3)
      .map((a) => `${a.target || a.name} (${Math.round(a.delay + a.duration)}ms)`),
    scaleFromZero: [
      ...new Set(finite.filter(isScaleFromZeroAccident).map((a) => a.target || a.name)),
    ],
    nonUniform: nonUniformTargetsOf(fold),
    layout: layoutTargetsOf(fold),
  };
}

function overlayDisplayName(item: OverlayAuditItem): string {
  return `${item.label || item.selector} (${item.open?.name || "overlay"})`;
}

/**
 * Pure accident judge mapping runtime & static motion evidence to TONE-MOT-001..012.
 * Never judges aesthetic curve taste or valid Tone UI durations.
 */
export function judgeMotionReport(raw: MotionAuditRawData): MotionAuditReport {
  const findings: MotionFinding[] = [];
  const push = (
    ruleId: ToneMotionRuleId,
    severity: MotionFindingSeverity,
    code: string,
    message: string,
    items: readonly string[] = [],
    mode: MotionAuditMode = "normal"
  ) => {
    const deduped = [...new Set(items.filter(Boolean))];
    findings.push({
      ruleId,
      severity,
      code,
      message,
      items: deduped.slice(0, 6),
      count: deduped.length,
      ...(deduped[0] ? { selector: deduped[0] } : {}),
      mode,
    });
  };

  // TONE-MOT-001 (error): scale-from-zero / overlay-scale-zero
  const scaleZeroItems = [
    ...raw.load.scaleFromZero,
    ...raw.actions.flatMap((a) =>
      a.animations
        .filter(isScaleFromZeroAccident)
        .map((x) => `${a.action} -> ${x.target || x.name}`)
    ),
  ];
  if (scaleZeroItems.length > 0) {
    push(
      "TONE-MOT-001",
      "error",
      "scale-from-zero",
      "Large element scaled in from near-zero without origin travel; start around 0.95-0.97 with opacity.",
      scaleZeroItems
    );
  } else if (raw.styles.scaleFromZero.length > 0) {
    push(
      "TONE-MOT-001",
      "warn",
      "keyframes-scale-from-zero",
      "Stylesheet declares @keyframes scaling below 0.5x; ensure it is never applied to large content containers.",
      raw.styles.scaleFromZero
    );
  }

  // TONE-MOT-002 (error): non-uniform-scale (>= 1.35x aspect distortion on >= 80px content containers)
  const nonUniformItems = [
    ...raw.load.nonUniform,
    ...raw.actions.flatMap((a) => a.nonUniform.map((x) => `${a.action} -> ${x}`)),
  ];
  if (nonUniformItems.length > 0) {
    push(
      "TONE-MOT-002",
      "error",
      "non-uniform-scale",
      "Large content container underwent non-uniform scale distortion (>= 1.35x); use uniform micro-scale + clip-path or toneFlip() guardrail.",
      nonUniformItems
    );
  }

  // TONE-MOT-003 (error): scroll-flash-replay
  if (raw.scroll && raw.scroll.flashReplays.length > 0) {
    push(
      "TONE-MOT-003",
      "error",
      "scroll-flash-replay",
      `Scroll reveal flashed ${raw.scroll.flashReplays.length} already-visible element(s) back to opacity < 0.25 before fading in; pre-hide synchronously before first paint.`,
      raw.scroll.flashReplays
    );
  }

  // TONE-MOT-004 (error): reduced-motion-ignored / overlay-reduced / action-reduced
  if (raw.reduced) {
    if (raw.reduced.moving.length > 0) {
      push(
        "TONE-MOT-004",
        "error",
        "reduced-motion-ignored",
        `Under prefers-reduced-motion: reduce, ${raw.reduced.moving.length} element(s) still ran spatial transform/scale/rotate animation (> 0ms); strip spatial motion (never use 1ms/0.01ms hacks).`,
        raw.reduced.moving,
        "reduced"
      );
    }
    if (raw.reduced.overlays.length > 0) {
      push(
        "TONE-MOT-004",
        "error",
        "overlay-reduced",
        "Under prefers-reduced-motion: reduce, overlay(s) still translated, scaled, or rotated instead of calm opacity cross-fade.",
        raw.reduced.overlays,
        "reduced"
      );
    }
    if (raw.reduced.actions.length > 0) {
      push(
        "TONE-MOT-004",
        "error",
        "action-reduced",
        "Under prefers-reduced-motion: reduce, interactive action(s) still triggered spatial transform/scale/rotate animation.",
        raw.reduced.actions,
        "reduced"
      );
    }
  }

  // TONE-MOT-007 (error): data-tone-motion="instant" leak
  if (raw.instant) {
    const instantLeaks = [...raw.instant.leaking, ...raw.instant.overlays, ...raw.instant.actions];
    if (instantLeaks.length > 0) {
      push(
        "TONE-MOT-007",
        "error",
        "instant-mode-leak",
        `Under data-tone-motion="instant", ${instantLeaks.length} animation(s)/transition(s) still had duration > 0ms instead of 0ms instant cut.`,
        instantLeaks,
        "instant"
      );
    }
  }

  // Overlay & interactive component audit findings
  if (raw.audit) {
    const overlays = raw.audit.items.filter(
      (item): item is OverlayAuditItem =>
        item.kind === "overlay" && item.found && Boolean(item.open)
    );

    const noEnter = overlays.filter(
      (x) => !x.open!.animations && !isScriptDrivenMotion(x.open!.js)
    );
    if (noEnter.length > 0) {
      push(
        "TONE-MOT-005",
        "error",
        "overlay-no-enter",
        "Overlay(s) popped in abruptly with zero enter transition or script motion.",
        noEnter.map(overlayDisplayName)
      );
    }

    const noExit = overlays.filter(
      (x) =>
        x.closed &&
        (!x.close || !x.close.animations) &&
        !isScriptDrivenMotion(x.close?.js ?? x.closeJs)
    );
    if (noExit.length > 0) {
      push(
        "TONE-MOT-005",
        "error",
        "overlay-no-exit",
        "Overlay(s) vanished instantly on close with zero exit transition (e.g. abrupt hidden/v-if removal).",
        noExit.map(overlayDisplayName)
      );
    }

    const scaleZeroOv = overlays.filter((x) => x.open!.minScale !== null && x.open!.minScale < 0.5);
    if (scaleZeroOv.length > 0) {
      push(
        "TONE-MOT-001",
        "error",
        "overlay-scale-zero",
        "Overlay(s) scaled in from < 0.5; use 0.95-0.97 + opacity.",
        scaleZeroOv.map(overlayDisplayName)
      );
    }

    const rapidStuck = overlays.filter((x) => Boolean(x.rapidStuck));
    if (rapidStuck.length > 0) {
      push(
        "TONE-MOT-006",
        "error",
        "overlay-rapid-stuck",
        "Overlay(s) got stuck visible after rapid open + 60ms close interruption.",
        rapidStuck.map(overlayDisplayName)
      );
    }

    // TONE-MOT-008 (warn): overlay-timer-desync
    const desync = overlays.filter((x) => Boolean(x.timerDesync));
    if (desync.length > 0) {
      push(
        "TONE-MOT-008",
        "warn",
        "overlay-timer-desync",
        "Overlay exit transition was cut off early by a fixed setTimeout under slow-motion; finish via transitionend/WAAPI finished instead.",
        desync.map(overlayDisplayName)
      );
    }

    // TONE-MOT-010 (warn): overlay accessibility & anchoring
    const focusFailed = overlays.filter(
      (x) => x.open!.modal && x.closed && (x.focusReturned === false || x.focusInside === false)
    );
    if (focusFailed.length > 0) {
      push(
        "TONE-MOT-010",
        "warn",
        "overlay-focus",
        "Modal overlay(s) did not move focus inside on open or return focus to trigger on close.",
        focusFailed.map(overlayDisplayName)
      );
    }

    const scrollUnlocked = overlays.filter(
      (x) => x.open!.modal && x.open!.scrollable && x.locked === false
    );
    if (scrollUnlocked.length > 0) {
      push(
        "TONE-MOT-010",
        "warn",
        "overlay-scroll-lock",
        "Modal overlay(s) left scrollable background page unlocked while open.",
        scrollUnlocked.map(overlayDisplayName)
      );
    }

    const noEsc = overlays.filter((x) => x.escCloses === false);
    if (noEsc.length > 0) {
      push(
        "TONE-MOT-010",
        "warn",
        "overlay-esc",
        "Overlay(s) did not close when pressing Escape.",
        noEsc.map(overlayDisplayName)
      );
    }

    const farAnchored = overlays.filter(
      (x) => !x.open!.modal && x.open!.gap !== null && x.open!.gap > 48
    );
    if (farAnchored.length > 0) {
      push(
        "TONE-MOT-010",
        "warn",
        "overlay-not-anchored",
        "Non-modal popover/menu opened > 48px away from its trigger.",
        farAnchored.map((x) => `${overlayDisplayName(x)}: gap ${x.open!.gap}px`)
      );
    }

    // TONE-MOT-011 (warn): exit-slower / script-driven / no-press-feedback
    const slowerExit = overlays.filter(
      (x) => x.close?.animations && x.open!.animations && x.close.maxMs > x.open!.maxMs
    );
    if (slowerExit.length > 0) {
      push(
        "TONE-MOT-011",
        "warn",
        "overlay-exit-slower",
        "Overlay exit took longer than enter; exit should be 30-40% shorter and accelerate cleanly.",
        slowerExit.map(
          (x) => `${overlayDisplayName(x)}: enter ${x.open!.maxMs}ms, exit ${x.close!.maxMs}ms`
        )
      );
    }

    const scriptDriven = overlays.filter(
      (x) =>
        (!x.open!.animations && isScriptDrivenMotion(x.open!.js)) ||
        (x.closed && !x.close?.animations && isScriptDrivenMotion(x.close?.js ?? x.closeJs))
    );
    if (scriptDriven.length > 0) {
      push(
        "TONE-MOT-011",
        "warn",
        "overlay-script-driven",
        "Overlay enter/exit is driven frame-by-frame by JS outside Web Animations API; inspect contact sheet manually.",
        scriptDriven.map(
          (x) =>
            `${overlayDisplayName(x)}: enter ~${x.open!.js?.ms ?? 0}ms, exit ~${(x.close?.js ?? x.closeJs)?.ms ?? 0}ms`
        )
      );
    }

    const deadButtons = raw.audit.items.filter(
      (x): x is PressAuditItem => x.kind === "button" && !x.pressFeedback
    );
    if (deadButtons.length > 0) {
      push(
        "TONE-MOT-011",
        "warn",
        "no-press-feedback",
        "Above-the-fold button(s) showed no visual feedback while pressed.",
        deadButtons.map((x) => x.label || x.selector)
      );
    }

    // TONE-MOT-012 (warn): tabs-no-motion / accordion-no-motion / audit-skipped
    const deadTabs = raw.audit.items.filter(
      (x): x is ToggleAuditItem => x.kind === "tabs" && x.animations === 0
    );
    if (deadTabs.length > 0) {
      push(
        "TONE-MOT-012",
        "warn",
        "tabs-no-motion",
        "Tab list switched active state abruptly without any indicator or panel transition.",
        deadTabs.map((x) => x.label || x.selector)
      );
    }

    const deadAccordions = raw.audit.items.filter(
      (x): x is ToggleAuditItem => x.kind === "accordion" && x.animations === 0
    );
    if (deadAccordions.length > 0) {
      push(
        "TONE-MOT-012",
        "warn",
        "accordion-no-motion",
        "Accordion / disclosure toggled height abruptly with zero transition.",
        deadAccordions.map((x) => x.label || x.selector)
      );
    }

    const shiftedTriggers = raw.audit.items.filter(
      (x): x is ToggleAuditItem =>
        (x.kind === "tabs" || x.kind === "accordion") &&
        typeof x.triggerTopShiftPx === "number" &&
        x.triggerTopShiftPx > 1
    );
    if (shiftedTriggers.length > 0) {
      push(
        "TONE-MOT-009",
        "error",
        "trigger-vertical-jump",
        "Clicking tab/disclosure trigger shifted its vertical anchor by > 1px (P1-09: avoid vertical-centering containers like my-auto / justify-center around tabbed or collapsible content).",
        shiftedTriggers.map(
          (x) => `${x.label || x.selector} (Δtop=${x.triggerTopShiftPx?.toFixed(1)}px)`
        )
      );
    }

    if (raw.audit.skipped.length > 0) {
      push(
        "TONE-MOT-012",
        "warn",
        "audit-skipped",
        "Some discovered interactive controls could not be exercised during auto-audit.",
        raw.audit.skipped.map((x) => `${x.label || x.selector}: ${x.reason}`)
      );
    }
  }

  // TONE-MOT-009 (warn): transition-all & layout-props
  if (raw.styles.transitionAll.length > 0) {
    push(
      "TONE-MOT-009",
      "warn",
      "transition-all",
      "Stylesheet declares `transition: all`, which animates unintended layout/color properties; transition explicit properties only.",
      raw.styles.transitionAll
    );
  }

  const layoutAnimated = [
    ...new Set([
      ...raw.styles.layoutTransitions,
      ...raw.load.layout,
      ...raw.actions.flatMap((a) => a.layout),
      ...(raw.audit?.items.flatMap((it) => ("layout" in it ? it.layout : [])) ?? []),
    ]),
  ];
  if (layoutAnimated.length > 0) {
    push(
      "TONE-MOT-009",
      "warn",
      "layout-props",
      "Large container (> 5% viewport area) transitions layout-reflow geometry (width/height/top/left); prefer transform, opacity, clip-path, or grid-template-rows.",
      layoutAnimated
    );
  }

  // Action-specific interruptibility & press feedback
  for (const act of raw.actions) {
    if (act.pressFeedback === false) {
      push(
        "TONE-MOT-011",
        "warn",
        "no-press-feedback",
        `Action "${act.action}" showed no immediate press feedback.`,
        [act.action]
      );
    }
    if (act.restarted && act.restarted.length > 0) {
      push(
        "TONE-MOT-011",
        "warn",
        "not-interruptible",
        `Rapid spam on "${act.action}" restarted keyframe animation from scratch instead of interrupting smoothly.`,
        act.restarted
      );
    }
  }

  // TONE-MOT-012 (warn): missing reduced-motion stylesheet rules, LoAF jank, static films, console errors
  if (
    raw.styles.reducedMotionRules === 0 &&
    raw.reduced === null &&
    (raw.load.count > 0 || raw.actions.some((a) => a.animations.length > 0))
  ) {
    push(
      "TONE-MOT-012",
      "warn",
      "reduced-motion-missing",
      "Stylesheets contain animations/transitions but no `@media (prefers-reduced-motion: reduce)` rule."
    );
  }

  const jankyLoafs = raw.longFrames.filter((ms) => ms > 100);
  if (jankyLoafs.length > 0) {
    push(
      "TONE-MOT-012",
      "warn",
      "loaf-jank",
      `Detected ${jankyLoafs.length} Long Animation Frame(s) exceeding 100ms (worst: ${Math.max(...jankyLoafs)}ms).`,
      jankyLoafs.map((ms) => `${ms}ms`)
    );
  }

  const staticFilms = raw.films.filter((f) => f.distinct < 2);
  if (staticFilms.length > 0) {
    push(
      "TONE-MOT-012",
      "warn",
      "film-static",
      "Film recording captured zero visual change across frames.",
      staticFilms.map((f) => `${f.type} ${f.target || "viewport"}`)
    );
  }

  if (raw.styles.unreadableSheets > 0) {
    push(
      "TONE-MOT-012",
      "warn",
      "unreadable-stylesheets",
      `Skipped ${raw.styles.unreadableSheets} cross-origin/unreadable stylesheet(s) during CSS motion scan (CORS restricted).`,
      [`${raw.styles.unreadableSheets} unreadable stylesheet(s)`]
    );
  }

  if (raw.errors.length > 0) {
    push(
      "TONE-MOT-012",
      "warn",
      "console-errors",
      "Runtime console/page errors occurred during motion audit.",
      raw.errors
    );
  }

  const errorCount = findings.filter((f) => f.severity === "error").length;
  const warningCount = findings.filter((f) => f.severity === "warn").length;
  const loafCount = raw.longFrames.filter((d) => d > 50).length;
  const worstLoafMs = raw.longFrames.length > 0 ? Math.max(...raw.longFrames) : 0;

  return {
    ...raw,
    passed: errorCount === 0,
    errorCount,
    warningCount,
    loafCount,
    worstLoafMs,
    findings,
  };
}

export function formatMotionMarkdownSection(report: MotionAuditReport): string {
  const lines: string[] = [
    "## Motion Safety Audit (`TONE-MOT-001..012`)",
    "",
    `- **Verdict**: ${report.passed ? "PASS" : "FAIL"} (${report.errorCount} error(s), ${report.warningCount} warning(s))`,
    `- **Viewport**: ${report.viewport.width}×${report.viewport.height} · Load animations: ${report.load.count} (${report.load.totalMs}ms) · LoAF >50ms: ${report.loafCount} (worst ${report.worstLoafMs}ms)`,
  ];

  if (report.audit) {
    const d = report.audit.discovered;
    const openedOverlays = report.audit.items.filter(
      (it): it is OverlayAuditItem => it.kind === "overlay" && it.found
    ).length;
    lines.push(
      `- **Auto-Audit**: overlays=${openedOverlays}/${d.overlays} · tabs=${d.tabs} · accordions=${d.accordions} · buttons=${d.buttons}`
    );
  }

  if (report.contactSheets.length > 0) {
    lines.push(`- **Contact Sheets**: ${report.contactSheets.map((s) => `\`${s}\``).join(", ")}`);
  }

  if (report.findings.length === 0) {
    lines.push(
      "- No motion engineering accidents detected across normal / reduced / instant modes."
    );
  } else {
    lines.push("");
    for (const f of report.findings) {
      const icon = f.severity === "error" ? "[ERROR]" : "[WARN]";
      lines.push(`- ${icon} \`${f.ruleId}\` (\`${f.code}\`, mode=${f.mode}): ${f.message}`);
      for (const item of f.items) {
        lines.push(`  - ${item}`);
      }
      if (f.count > f.items.length) {
        lines.push(`  - ...and ${f.count - f.items.length} more`);
      }
    }
  }

  if (report.iframeNotes.length > 0) {
    lines.push("");
    lines.push("- **Iframe Isolation Notes (excluded from host verdict)**:");
    for (const note of report.iframeNotes) {
      lines.push(`  - ${note}`);
    }
  }

  return `${lines.join("\n")}\n`;
}
