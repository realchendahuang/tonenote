import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import {
  resolveToneTransition,
  TONE_EASE_EXIT,
  TONE_EASE_EXIT_SPATIAL,
  TONE_EASE_OUT,
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
  type ToneMotionMode,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import type { Locale } from "@tonenote/core";
import { AlertTriangle, Check, Pause, Play, RotateCcw, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { SystemStageFrame } from "@/components/system/system-stage-primitives";
import { useLocaleCopy } from "@/lib/i18n/content-engine";

type FrameCheckpoint = "16" | "33" | "50" | "100";
type PlaybackSpeed = "1x" | "0.2x";

interface ResponseTrack {
  readonly id: string;
  readonly token: string;
  readonly kindZh: string;
  readonly kindEn: string;
  readonly durationMs: number;
  readonly cssEase: string;
  readonly verdictTone: "success" | "neutral" | "warning";
  readonly verdictZh: string;
  readonly verdictEn: string;
  readonly noteZh: string;
  readonly noteEn: string;
  /** Exact analytical progress (%) computed from `packages/tokens/src/schema/motion.ts`. */
  readonly frames: Readonly<Record<FrameCheckpoint, number>>;
  readonly accentBar: boolean;
}

const RESPONSE_TRACKS: readonly ResponseTrack[] = [
  {
    id: "ease-out",
    token: "--tone-ease-out · 160ms",
    kindZh: "指数减速（点击与切换首选）",
    kindEn: "Exponential ease-out (clicks & switches)",
    durationMs: 160,
    cssEase: "var(--tone-ease-out)",
    verdictTone: "success",
    verdictZh: "首帧 39.8%",
    verdictEn: "39.8% at F1",
    noteZh: "按下后第 1 帧即走完近 40%，零滞后、零过冲。",
    noteEn: "Covers nearly 40% on frame 1 with zero perceived lag and zero overshoot.",
    frames: { "16": 39.8, "33": 69.5, "50": 85.7, "100": 98.9 },
    accentBar: true,
  },
  {
    id: "ease-dialog",
    token: "--tone-ease-dialog-spring · 200ms",
    kindZh: "弹窗指数减速（浮层显现）",
    kindEn: "Dialog deceleration (modal & popover reveal)",
    durationMs: 200,
    cssEase: "var(--tone-ease-dialog-spring)",
    verdictTone: "success",
    verdictZh: "首帧 41.7%",
    verdictEn: "41.7% at F1",
    noteZh: "瞬时到位、尾段极静收束，适合对话框与菜单显现。",
    noteEn: "Snaps forward immediately with a quiet settling tail for dialogs and menus.",
    frames: { "16": 41.7, "33": 68.2, "50": 82.6, "100": 97.2 },
    accentBar: true,
  },
  {
    id: "spring-snappy",
    token: "TONE_SPRING_SNAPPY · 240ms",
    kindZh: "零初速弹簧（k=520 · c=38 · m=0.9）",
    kindEn: "Zero-velocity spring (k=520 · c=38 · m=0.9)",
    durationMs: 240,
    cssEase: "var(--tone-ease-spring-snappy)",
    verdictTone: "neutral",
    verdictZh: "慢 6.7×",
    verdictEn: "6.7× slower F1",
    noteZh: "第 1 帧仅 5.9%；仅用于可打断连续态、Tab 滑块与手势接力。",
    noteEn: "Only 5.9% on frame 1; reserve for interruptible indicators and handoffs.",
    frames: { "16": 5.9, "33": 19.8, "50": 36.0, "100": 74.7 },
    accentBar: false,
  },
  {
    id: "spring-gentle",
    token: "TONE_SPRING_GENTLE · 370ms",
    kindZh: "零初速柔弹（k=320 · c=34 · m=1.0）",
    kindEn: "Zero-velocity gentle spring (k=320 · c=34 · m=1.0)",
    durationMs: 370,
    cssEase: "var(--tone-ease-spring-soft)",
    verdictTone: "warning",
    verdictZh: "慢 12.3×",
    verdictEn: "12.3× slower F1",
    noteZh: "第 1 帧仅 3.4%，严禁用于点击微交互或弹层离场。",
    noteEn: "Only 3.4% on frame 1; never use for click micro-interactions or exits.",
    frames: { "16": 3.4, "33": 12.1, "50": 23.0, "100": 55.0 },
    accentBar: false,
  },
];

const EXIT_COMPARISON = [
  {
    id: "exit-default",
    token: "--tone-ease-exit",
    bezier: "[0.4, 0, 1, 1]",
    durationMs: 120,
    p16: "3.1%",
    p50: "23.9%",
    p100: "74.6%",
    summaryZh: "Dialog / Popover / Collapse / 页面退场（加速收尾，零拖泥带水）",
    summaryEn: "Dialogs, popovers, collapses & page exits (accelerating out, zero tail drag)",
  },
  {
    id: "exit-spatial",
    token: "--tone-ease-exit-spatial",
    bezier: "[0.55, 0, 1, 0.45]",
    durationMs: 150,
    p16: "0.6%",
    p50: "5.7%",
    p100: "25.6%",
    summaryZh: "Drawer / Sheet / Toast 滑出视口（锐利加速离场，干净利落）",
    summaryEn: "Drawers, sheets & dismissed toasts sliding off-screen with crisp acceleration",
  },
] as const;

const MARQUEE_DEMO_TOKENS = [
  "--tone-dur-instant",
  "--tone-dur-micro",
  "--tone-ease-out",
  "--tone-ease-exit",
  "TONE_SPRING_SNAPPY",
  "ToneCollapse",
] as const;

function StableToggleLabel({
  active,
  activeLabel,
  inactiveLabel,
}: {
  active: boolean;
  activeLabel: React.ReactNode;
  inactiveLabel: React.ReactNode;
}) {
  return (
    <span className="inline-grid place-items-center">
      <span
        className={active ? "[grid-area:1/1]" : "invisible [grid-area:1/1]"}
        aria-hidden={!active || undefined}
      >
        {activeLabel}
      </span>
      <span
        className={!active ? "[grid-area:1/1]" : "invisible [grid-area:1/1]"}
        aria-hidden={active || undefined}
      >
        {inactiveLabel}
      </span>
    </span>
  );
}

export function MotionFirstFrameLab({
  locale,
  motionMode,
}: {
  locale: Locale;
  motionMode: ToneMotionMode;
}) {
  const t = useLocaleCopy("system-interaction", locale);
  const [checkpoint, setCheckpoint] = React.useState<FrameCheckpoint>("16");
  const [speed, setSpeed] = React.useState<PlaybackSpeed>("0.2x");
  const [racePhase, setRacePhase] = React.useState<"checkpoint" | "reset" | "playing">(
    "checkpoint"
  );
  const [exitPreviewOpen, setExitPreviewOpen] = React.useState(true);
  const timerRef = React.useRef<number | null>(null);
  const rafRef = React.useRef<number | null>(null);

  const clearPlayback = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  React.useEffect(() => clearPlayback, [clearPlayback]);

  const handleSelectCheckpoint = (next: FrameCheckpoint) => {
    clearPlayback();
    setCheckpoint(next);
    setRacePhase("checkpoint");
  };

  const handleReplayRace = () => {
    clearPlayback();
    if (motionMode !== "normal") {
      setRacePhase("checkpoint");
      return;
    }
    setRacePhase("reset");
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = window.requestAnimationFrame(() => {
        setRacePhase("playing");
        const factor = speed === "0.2x" ? 5 : 1;
        timerRef.current = window.setTimeout(
          () => {
            setRacePhase("checkpoint");
          },
          370 * factor + 260
        );
      });
    });
  };

  const slowFactor = speed === "0.2x" ? 5 : 1;

  return (
    <SystemStageFrame
      id="first-frame-response"
      label={t("首帧反应力实验室", "First-frame response lab")}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <ToneSegmentedControl<PlaybackSpeed>
            size="sm"
            value={speed}
            onChange={setSpeed}
            ariaLabel={t("播放倍速", "Playback speed")}
            options={[
              { value: "1x", label: "1×" },
              { value: "0.2x", label: t("0.2× 慢放", "0.2× slow") },
            ]}
          />
          <ToneButton size="xs" variant="primary" onClick={handleReplayRace}>
            <Play size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{t("并行重播", "Play race")}</span>
          </ToneButton>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            {t("指数减速 vs 零初速弹簧", "Exponential ease-out vs zero-velocity spring")}
          </div>
          <ToneSegmentedControl<FrameCheckpoint>
            size="sm"
            value={checkpoint}
            onChange={handleSelectCheckpoint}
            ariaLabel={t("帧刻度检视", "Frame checkpoint")}
            options={[
              { value: "16", label: "16ms · F1" },
              { value: "33", label: "33ms · F2" },
              { value: "50", label: "50ms · F3" },
              { value: "100", label: "100ms" },
            ]}
          />
        </div>

        <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          {RESPONSE_TRACKS.map((track) => {
            const pct = track.frames[checkpoint];
            const scaleVal =
              racePhase === "reset" ? 0 : racePhase === "playing" ? 1 : Math.min(1, pct / 100);
            const transitionCss =
              motionMode !== "normal"
                ? "none"
                : racePhase === "reset"
                  ? "none"
                  : racePhase === "playing"
                    ? `transform ${track.durationMs * slowFactor}ms ${track.cssEase}`
                    : "transform var(--tone-dur-control) var(--tone-ease-out)";

            return (
              <div key={track.id} className="space-y-1.5 px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {track.token}
                    </span>
                    <span className="ml-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t(track.kindZh, track.kindEn)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {track.verdictTone === "neutral" ? (
                      <span className="tone-tabular text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                        {t(track.verdictZh, track.verdictEn)}
                      </span>
                    ) : (
                      <ToneBadge tone={track.verdictTone}>
                        {t(track.verdictZh, track.verdictEn)}
                      </ToneBadge>
                    )}
                    <span className="tone-tabular min-w-[48px] text-right text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {racePhase === "playing" ? "…" : `${pct.toFixed(1)}%`}
                    </span>
                  </div>
                </div>
                <div className="relative h-2 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
                  <div
                    style={{
                      transform: `scaleX(${scaleVal})`,
                      transformOrigin: "left center",
                      transition: transitionCss,
                    }}
                    className={[
                      "h-full w-full rounded-[var(--tone-radius-pill)]",
                      track.accentBar ? "bg-[var(--tone-primary)]" : "bg-[var(--tone-ink-muted)]",
                    ].join(" ")}
                  />
                </div>
                <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {t(track.noteZh, track.noteEn)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Accelerating exit curve summary + live toggle */}
        <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-3">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("加速离场曲线（比进场短 30–40%）", "Accelerating exits (30–40% faster)")}
            </div>
            <ToneButton
              size="xs"
              variant="secondary"
              aria-expanded={exitPreviewOpen}
              onClick={() => setExitPreviewOpen((v) => !v)}
            >
              <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <StableToggleLabel
                active={exitPreviewOpen}
                activeLabel={t("演示加速退场", "Trigger exit")}
                inactiveLabel={t("重新显现", "Show again")}
              />
            </ToneButton>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--tone-border-subtle)] md:grid-cols-2 md:divide-x md:divide-y-0">
            {EXIT_COMPARISON.map((curve) => (
              <div key={curve.id} className="px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <code className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {curve.token}
                  </code>
                  <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                    {curve.durationMs}ms · {curve.bezier}
                  </span>
                </div>
                <div className="mt-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {t(curve.summaryZh, curve.summaryEn)}
                </div>
                <div className="tone-tabular mt-2 flex items-center gap-3 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span>16ms: {curve.p16}</span>
                  <span>50ms: {curve.p50}</span>
                  <span>100ms: {curve.p100}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex min-h-[56px] items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/40 px-4 py-2.5">
            <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("进 160ms ease-out · 出 120ms ease-exit", "In 160ms ease-out · Out 120ms exit")}
            </span>
            <AnimatePresence initial={false} mode="wait">
              {exitPreviewOpen ? (
                <motion.div
                  key="exit-pill"
                  initial={motionMode !== "normal" ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: resolveToneTransition(
                      { duration: 0.16, ease: TONE_EASE_OUT },
                      motionMode
                    ),
                  }}
                  exit={
                    motionMode !== "normal"
                      ? {
                          opacity: 0,
                          transition:
                            motionMode === "instant"
                              ? TONE_INSTANT_TRANSITION
                              : TONE_REDUCED_TRANSITION,
                        }
                      : {
                          opacity: 0,
                          y: 8,
                          transition: { duration: 0.12, ease: TONE_EASE_EXIT },
                        }
                  }
                  className="inline-flex items-center gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                >
                  <ShieldCheck
                    size={14}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="text-[var(--tone-success-ink)]"
                  />
                  <span>{t("配置已校验", "Config verified")}</span>
                </motion.div>
              ) : (
                <motion.span
                  key="exit-empty"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition:
                      motionMode === "instant" ? TONE_INSTANT_TRANSITION : TONE_REDUCED_TRANSITION,
                  }}
                  exit={{ opacity: 0, transition: TONE_INSTANT_TRANSITION }}
                  className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                >
                  {t("已无拖尾离场", "Exited cleanly")}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SystemStageFrame>
  );
}

type GuardrailId = "aspect" | "collapse" | "exit" | "a11y" | "reduced" | "marquee";

interface GuardrailSpec {
  readonly id: GuardrailId;
  readonly ruleCode: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly avoidZh: string;
  readonly avoidEn: string;
  readonly recommendZh: string;
  readonly recommendEn: string;
  readonly api: string;
}

const GUARDRAILS: readonly GuardrailSpec[] = [
  {
    id: "aspect",
    ruleCode: "TONE-MOT-002",
    titleZh: "跨宽高比防拉伸",
    titleEn: "Aspect-ratio morph guard",
    avoidZh: "宽高比差值 > 1.25× 时直接用非等比 scale(sx, sy) FLIP，压扁文字与图像。",
    avoidEn: "Non-uniform scale(sx, sy) FLIP when ratio delta > 1.25× stretches text & media.",
    recommendZh: "超阈值自动切换 clip-path 裁切 + 等比微缩 (0.96 → 1)，正文零畸变。",
    recommendEn:
      "Switch to clip-path inset morph + uniform scale (0.96 → 1) with zero text distortion.",
    api: "toneFlip() -> toneMorphClip()",
  },
  {
    id: "collapse",
    ruleCode: "TONE-MOT-009",
    titleZh: "折叠禁过渡 height",
    titleEn: "Zero-reflow disclosure",
    avoidZh: "直接过渡 height/width 触发每帧全树重排，且进出对称 160ms 显笨重。",
    avoidEn: "Transitioning height/width forces layout reflow every frame.",
    recommendZh: "使用 grid-template-rows: 0fr → 1fr，配 180ms 展开 / 120ms 加速收起。",
    recommendEn: "Animate grid-template-rows: 0fr → 1fr with 180ms enter / 120ms exit.",
    api: "ToneCollapse · .tone-collapse",
  },
  {
    id: "exit",
    ruleCode: "TONE-MOT-008",
    titleZh: "可打断离场，禁裸 setTimeout",
    titleEn: "Interruptible exit (no raw timer)",
    avoidZh: "固定 setTimeout(160) 卸载 DOM，在慢放或 60ms 连点下截断/卡死。",
    avoidEn: "Fixed setTimeout(160) unmounts early in slow-mo and races rapid clicks.",
    recommendZh: "监听 WAAPI finished / transitionend 并配 AbortController，随时反向接力。",
    recommendEn: "Await WAAPI finished / transitionend with AbortController for instant reversal.",
    api: "toneExit() · tonePlay()",
  },
  {
    id: "a11y",
    ruleCode: "TONE-MOT-010",
    titleZh: "模态弹窗无障碍五件套",
    titleEn: "Modal a11y 5-part closure",
    avoidZh: "仅用 hidden 或 v-if 显隐，漏掉背景滚锁、焦点入内与关闭归还触发器。",
    avoidEn: "Toggling hidden/v-if without scroll lock, focus trap, Esc, or focus restoration.",
    recommendZh: "统一闭环：aria-modal + Esc + 焦点入内 + 背景滚锁 + 关闭归还焦点。",
    recommendEn: "Enforce aria-modal, Escape, initial focus, body scroll lock & trigger restore.",
    api: "ToneDialog · useDialogA11y()",
  },
  {
    id: "reduced",
    ruleCode: "TONE-MOT-004",
    titleZh: "真 prefers-reduced-motion",
    titleEn: "True prefers-reduced-motion",
    avoidZh: "把时长设为 1ms / 0.01ms 敷衍，或用 scale: 1 触发 Chromium 隐式过渡。",
    avoidEn: "1ms duration hacks or scale: 1 traps still emit motion frames in Chromium.",
    recommendZh: "位移/缩放/旋转一律 0ms 且 scale: none，仅保留 120ms 轻柔透明度淡入。",
    recommendEn: "Strip transform/scale/rotate to 0ms + scale: none; keep calm 120ms opacity fade.",
    api: "resolveToneTransition() · 07-a11y-print.css",
  },
  {
    id: "marquee",
    ruleCode: "TONE-MOT-003",
    titleZh: "滚入预隐与无缝跑马灯",
    titleEn: "Pre-hidden scroll & marquee",
    avoidZh: "可见后重播淡入造成闪灭；跑马灯漏算半个 gap 或 :focus-within 锁死按钮。",
    avoidEn: "Replaying opacity on visible elements flashes; :focus-within deadlocks pause.",
    recommendZh: "首屏前同步预隐；跑马灯位移 calc(-50% - gap / 2) 并放行内部控制按钮。",
    recommendEn: "Pre-hide before paint; translate calc(-50% - gap / 2) without focus deadlock.",
    api: "ToneMarquee · --tone-marquee-duration",
  },
];

export function MotionGuardrailsLab({
  locale,
  motionMode,
}: {
  locale: Locale;
  motionMode: ToneMotionMode;
}) {
  const t = useLocaleCopy("system-interaction", locale);
  const [activeId, setActiveId] = React.useState<GuardrailId>("aspect");
  const [morphExpanded, setMorphExpanded] = React.useState(false);
  const [collapseOpen, setCollapseOpen] = React.useState(true);
  const [exitOpen, setExitOpen] = React.useState(true);
  const [exitToggleCount, setExitToggleCount] = React.useState(0);
  const [reducedPreview, setReducedPreview] = React.useState<"normal" | "reduced">("reduced");
  const [reducedVisible, setReducedVisible] = React.useState(true);
  const [marqueePaused, setMarqueePaused] = React.useState(false);

  const active = GUARDRAILS.find((g) => g.id === activeId) ?? GUARDRAILS[0];
  const disableTransform = motionMode !== "normal";

  return (
    <SystemStageFrame
      id="motion-guardrails"
      label={t("6 条动效工程避坑清单", "6 motion engineering guardrails")}
      actions={
        <code className="tone-tabular font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {active.ruleCode}
        </code>
      }
    >
      <div className="space-y-4">
        <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
          <ToneSegmentedControl<GuardrailId>
            ariaLabel={t("选择动效护栏项", "Select motion guardrail")}
            size="sm"
            locale={locale}
            value={activeId}
            onChange={setActiveId}
            className="flex-wrap"
            options={GUARDRAILS.map((item) => ({
              value: item.id,
              label: t(item.titleZh, item.titleEn),
            }))}
          />
        </div>

        {/* Active Guardrail: Wrong vs Right + Interactive Mini Demo */}
        <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-3">
            <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t(active.titleZh, active.titleEn)}
            </span>
            <code className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {active.api}
            </code>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--tone-border-subtle)] md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="px-4 py-3.5">
              <div className="flex items-center gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-danger-ink)]">
                <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("反例", "Avoid")}</span>
              </div>
              <p className="mt-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                {t(active.avoidZh, active.avoidEn)}
              </p>
            </div>

            <div className="px-4 py-3.5">
              <div className="flex items-center gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                <Check size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("正例", "Do")}</span>
              </div>
              <p className="mt-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                {t(active.recommendZh, active.recommendEn)}
              </p>
            </div>
          </div>

          {/* Interactive specimen per guardrail */}
          <div className="border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/40 px-4 py-3.5">
            {active.id === "aspect" ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 space-y-1.5">
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t(
                      "clip-path 展开（比例差 1.6×，文字零拉伸）",
                      "clip-path reveal (1.6× aspect delta, zero text stretch)"
                    )}
                  </div>
                  <div
                    style={{
                      clipPath: morphExpanded
                        ? "inset(0% 0% 0% 0% round var(--tone-radius-md))"
                        : "inset(0% 34% 0% 0% round var(--tone-radius-md))",
                      transition: disableTransform
                        ? "none"
                        : "clip-path var(--tone-dur-surface) var(--tone-ease-out)",
                    }}
                    className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  >
                    {t(
                      "核心文档库 · 同步正常率 98.47% · 37 ms",
                      "Core handbook · 98.47% synced · 37 ms"
                    )}
                  </div>
                </div>
                <ToneButton
                  size="xs"
                  variant="secondary"
                  aria-expanded={morphExpanded}
                  onClick={() => setMorphExpanded((v) => !v)}
                >
                  <StableToggleLabel
                    active={morphExpanded}
                    activeLabel={t("收窄裁切", "Crop card")}
                    inactiveLabel={t("展开全宽", "Reveal")}
                  />
                </ToneButton>
              </div>
            ) : active.id === "collapse" ? (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t(
                      "ToneCollapse（进 180ms · 出 120ms 加速）",
                      "ToneCollapse (180ms in · 120ms accelerating out)"
                    )}
                  </span>
                  <ToneButton
                    size="xs"
                    variant="secondary"
                    aria-expanded={collapseOpen}
                    onClick={() => setCollapseOpen((v) => !v)}
                  >
                    <StableToggleLabel
                      active={collapseOpen}
                      activeLabel={t("收起", "Collapse")}
                      inactiveLabel={t("展开", "Expand")}
                    />
                  </ToneButton>
                </div>
                <ToneCollapse open={collapseOpen}>
                  <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
                    {t(
                      "内部轨道基于 grid-template-rows: 0fr → 1fr，零高度重排抖动。",
                      "Driven by grid-template-rows: 0fr → 1fr with zero height reflow jank."
                    )}
                  </div>
                </ToneCollapse>
              </div>
            ) : active.id === "exit" ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-h-[36px] items-center gap-2.5">
                  <AnimatePresence initial={false} mode="wait">
                    {exitOpen ? (
                      <motion.div
                        key="interrupt-card"
                        initial={disableTransform ? { opacity: 0 } : { opacity: 0, y: 6 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          transition: resolveToneTransition(
                            { duration: 0.16, ease: TONE_EASE_OUT },
                            motionMode
                          ),
                        }}
                        exit={
                          disableTransform
                            ? {
                                opacity: 0,
                                transition:
                                  motionMode === "instant"
                                    ? TONE_INSTANT_TRANSITION
                                    : TONE_REDUCED_TRANSITION,
                              }
                            : {
                                opacity: 0,
                                y: 6,
                                transition: { duration: 0.12, ease: TONE_EASE_EXIT_SPATIAL },
                              }
                        }
                        className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      >
                        {t("可随时打断离场", "Interruptible surface")}
                      </motion.div>
                    ) : (
                      <motion.span
                        key="interrupt-gone"
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: 1,
                          transition:
                            motionMode === "instant"
                              ? TONE_INSTANT_TRANSITION
                              : TONE_REDUCED_TRANSITION,
                        }}
                        exit={{ opacity: 0, transition: TONE_INSTANT_TRANSITION }}
                        className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                      >
                        {t("已取消旧收尾", "Previous exit aborted")}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span className="tone-tabular text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("连点次数 {exitToggleCount}", "Toggles {exitToggleCount}", {
                      exitToggleCount,
                    })}
                  </span>
                </div>
                <ToneButton
                  size="xs"
                  variant="secondary"
                  onClick={() => {
                    setExitOpen((v) => !v);
                    setExitToggleCount((n) => n + 1);
                  }}
                >
                  {t("快速切换测试", "Rapid toggle")}
                </ToneButton>
              </div>
            ) : active.id === "a11y" ? (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {[
                  { zh: 'aria-modal="true"', en: 'aria-modal="true"' },
                  { zh: "Esc 键关闭", en: "Escape to close" },
                  { zh: "焦点入内与圈禁", en: "Focus trap" },
                  { zh: "背景防滚锁", en: "Scroll lock" },
                  { zh: "关闭归还焦点", en: "Focus restore" },
                ].map((check) => (
                  <span
                    key={check.en}
                    className="inline-flex items-center gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]"
                  >
                    <Check
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="text-[var(--tone-success-ink)]"
                    />
                    <span>{t(check.zh, check.en)}</span>
                  </span>
                ))}
              </div>
            ) : active.id === "reduced" ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <ToneSegmentedControl<"normal" | "reduced">
                    size="sm"
                    value={reducedPreview}
                    onChange={setReducedPreview}
                    ariaLabel={t("降级对比模式", "Reduced comparison mode")}
                    options={[
                      { value: "reduced", label: t("减弱态 (120ms 淡入)", "Reduced (120ms)") },
                      { value: "normal", label: t("标准态 (含位移)", "Normal (with shift)") },
                    ]}
                  />
                  <ToneButton
                    size="xs"
                    variant="secondary"
                    aria-expanded={reducedVisible}
                    onClick={() => setReducedVisible((v) => !v)}
                  >
                    <StableToggleLabel
                      active={reducedVisible}
                      activeLabel={t("隐藏", "Hide")}
                      inactiveLabel={t("显现", "Show")}
                    />
                  </ToneButton>
                </div>
                <div className="flex min-h-[34px] items-center">
                  <AnimatePresence initial={false} mode="wait">
                    {reducedVisible ? (
                      <motion.span
                        key={`reduced-preview-${reducedPreview}`}
                        initial={
                          disableTransform || reducedPreview === "reduced"
                            ? { opacity: 0 }
                            : { opacity: 0, x: 14 }
                        }
                        animate={
                          disableTransform || reducedPreview === "reduced"
                            ? {
                                opacity: 1,
                                transition:
                                  motionMode === "instant"
                                    ? TONE_INSTANT_TRANSITION
                                    : TONE_REDUCED_TRANSITION,
                              }
                            : {
                                opacity: 1,
                                x: 0,
                                transition: { duration: 0.16, ease: TONE_EASE_OUT },
                              }
                        }
                        exit={
                          disableTransform || reducedPreview === "reduced"
                            ? {
                                opacity: 0,
                                transition:
                                  motionMode === "instant"
                                    ? TONE_INSTANT_TRANSITION
                                    : TONE_REDUCED_TRANSITION,
                              }
                            : {
                                opacity: 0,
                                x: -10,
                                transition: { duration: 0.12, ease: TONE_EASE_EXIT },
                              }
                        }
                        className="inline-flex items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-1 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      >
                        <AlertTriangle
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          className="text-[var(--tone-ink-muted)]"
                        />
                        <span>
                          {reducedPreview === "reduced"
                            ? t("0px 位移 · scale: none", "0px shift · scale: none")
                            : t("14px 空间位移 · 160ms", "14px shift · 160ms")}
                        </span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="reduced-hidden"
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: 1,
                          transition:
                            motionMode === "instant"
                              ? TONE_INSTANT_TRANSITION
                              : TONE_REDUCED_TRANSITION,
                        }}
                        exit={{ opacity: 0, transition: TONE_INSTANT_TRANSITION }}
                        className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                      >
                        {t("点击显现验证无位移淡入", "Click Show to verify 0px fade")}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                    {marqueePaused
                      ? t("已手动暂停", "Paused manually")
                      : t(
                          "无缝轨道循环 · calc(-50% - gap / 2)",
                          "Seamless loop · calc(-50% - gap / 2)"
                        )}
                  </div>
                  <div className="tone-marquee tone-marquee-fade" data-pause-on-hover="true">
                    <div
                      className="tone-marquee-track"
                      style={{
                        animationDuration: "var(--tone-marquee-duration, 18s)",
                        animationPlayState:
                          marqueePaused || disableTransform ? "paused" : "running",
                      }}
                    >
                      <div className="flex shrink-0 items-center gap-2.5 pr-2.5">
                        {MARQUEE_DEMO_TOKENS.map((token) => (
                          <code
                            key={`a-${token}`}
                            className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2.5 py-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]"
                          >
                            {token}
                          </code>
                        ))}
                      </div>
                      <div
                        data-tone-marquee-clone="true"
                        aria-hidden="true"
                        className="flex shrink-0 items-center gap-2.5 pr-2.5"
                      >
                        {MARQUEE_DEMO_TOKENS.map((token) => (
                          <code
                            key={`b-${token}`}
                            className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2.5 py-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]"
                          >
                            {token}
                          </code>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <ToneButton
                  size="xs"
                  variant="secondary"
                  data-marquee-control="true"
                  aria-pressed={marqueePaused}
                  onClick={() => setMarqueePaused((v) => !v)}
                >
                  <StableToggleLabel
                    active={marqueePaused}
                    activeLabel={
                      <span className="inline-flex items-center gap-1.5">
                        <Play size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{t("恢复播放", "Resume")}</span>
                      </span>
                    }
                    inactiveLabel={
                      <span className="inline-flex items-center gap-1.5">
                        <Pause size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{t("暂停轨道", "Pause")}</span>
                      </span>
                    }
                  />
                </ToneButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </SystemStageFrame>
  );
}
