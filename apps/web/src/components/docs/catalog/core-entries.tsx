import {
  TONE_ANIMATED_ICONS,
  ToneAnimatedIcon,
  ToneIcon,
  type ToneIconWeight,
} from "@registry/systems/brands/tone/modules/icons";
import { TONE_DURATIONS, TONE_EASE_OUT } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneAspectRatio } from "@registry/systems/brands/tone/modules/ui/aspect-ratio";
import { ToneAudioPlayer } from "@registry/systems/brands/tone/modules/ui/audio-player";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneButtonGroup } from "@registry/systems/brands/tone/modules/ui/button-group";
import { ToneCard } from "@registry/systems/brands/tone/modules/ui/card";
import { ToneCarousel, ToneCarouselSlide } from "@registry/systems/brands/tone/modules/ui/carousel";
import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import {
  ToneDensityToggle,
  type ToneDensity,
} from "@registry/systems/brands/tone/modules/ui/density-toggle";
import {
  ToneFontSizeControl,
  type ToneFontSizeStep,
} from "@registry/systems/brands/tone/modules/ui/font-size-control";
import { ToneHoverHighlight } from "@registry/systems/brands/tone/modules/ui/hover-highlight";
import { ToneInlineEdit } from "@registry/systems/brands/tone/modules/ui/inline-edit";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import { ToneLabel } from "@registry/systems/brands/tone/modules/ui/label";
import { ToneMark, ToneSealDot } from "@registry/systems/brands/tone/modules/ui/mark";
import { ToneMorphCard } from "@registry/systems/brands/tone/modules/ui/morph-card";
import { ToneMotionRoot } from "@registry/systems/brands/tone/modules/ui/motion-root";
import { ToneCollapse, TonePresence } from "@registry/systems/brands/tone/modules/ui/presence";
import {
  ToneRating,
  type ToneRatingShape,
  type ToneRatingTone,
} from "@registry/systems/brands/tone/modules/ui/rating";
import { ToneScrollArea } from "@registry/systems/brands/tone/modules/ui/scroll-area";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSeparator } from "@registry/systems/brands/tone/modules/ui/separator";
import { ToneSoundProvider, useToneSound } from "@registry/systems/brands/tone/modules/ui/sound";
import {
  ToneSplitButton,
  type ToneSplitButtonVariant,
} from "@registry/systems/brands/tone/modules/ui/split-button";
import {
  ToneStatefulButton,
  type ToneStatefulButtonStatus,
} from "@registry/systems/brands/tone/modules/ui/stateful-button";
import { ToneToggle } from "@registry/systems/brands/tone/modules/ui/toggle";
import { ToneToggleGroup } from "@registry/systems/brands/tone/modules/ui/toggle-group";
import {
  ToneToolbar,
  ToneToolbarButton,
  ToneToolbarGroup,
  ToneToolbarSeparator,
} from "@registry/systems/brands/tone/modules/ui/toolbar";
import type { Locale } from "@tonenote/core";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowRight,
  Bell,
  Bold,
  Bookmark,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  CloudSun,
  Columns2,
  Crosshair,
  FileEdit,
  Heart,
  Italic,
  Link2,
  MoreHorizontal,
  Navigation,
  Pin,
  Redo2,
  Rows2,
  Send,
  Wrench,
  Shield,
  Trash2,
  Underline,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import { ALDER_BRAND, ALDER_MEMBERS } from "./demo-universe";
import type { ComponentDocEntry } from "./types";

function ButtonDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [loading, setLoading] = React.useState(false);
  const loadingTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (loadingTimerRef.current !== null) {
        window.clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-3 py-2">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneButton variant="primary">{t("主按钮", "Primary")}</ToneButton>
        <ToneButton variant="secondary">{t("次级", "Secondary")}</ToneButton>
        <ToneButton variant="ghost">{t("幽灵", "Ghost")}</ToneButton>
        <ToneButton variant="destructive">{t("危险", "Destructive")}</ToneButton>
        <ToneButton variant="link">{t("链接", "Link")}</ToneButton>
        <ToneButton variant="accent">{t("品牌强调", "Accent")}</ToneButton>
        <ToneButton
          variant="secondary"
          loading={loading}
          onClick={() => {
            if (loadingTimerRef.current !== null) {
              window.clearTimeout(loadingTimerRef.current);
            }
            setLoading(true);
            loadingTimerRef.current = window.setTimeout(() => {
              loadingTimerRef.current = null;
              setLoading(false);
            }, 1100);
          }}
        >
          {t("加载态", "Loading")}
        </ToneButton>
        <ToneButton variant="primary" disabled>
          {t("禁用", "Disabled")}
        </ToneButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneButton variant="secondary" size="xs">
          xs
        </ToneButton>
        <ToneButton variant="secondary" size="sm">
          sm
        </ToneButton>
        <ToneButton variant="secondary" size="md">
          md
        </ToneButton>
        <ToneButton variant="secondary" size="lg">
          lg
        </ToneButton>
        <ToneButton variant="secondary" size="icon" aria-label={t("发送", "Send")}>
          <Send className="h-4 w-4" />
        </ToneButton>
        <ToneButton variant="primary" size="sm">
          <Send className="h-3.5 w-3.5" />
          <span>{t("发送", "Send")}</span>
        </ToneButton>
        <ToneButton variant="secondary" size="sm">
          <span>{t("下一步", "Continue")}</span>
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </ToneButton>
      </div>
    </div>
  );
}

function ButtonGroupDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [orientation, setOrientation] = React.useState<"horizontal" | "vertical">("horizontal");
  const [lastAction, setLastAction] = React.useState<"back" | "archive" | "report" | "more">(
    "archive"
  );
  const actionLabels = {
    back: t("返回", "Back"),
    archive: t("归档", "Archive"),
    report: t("举报", "Report"),
    more: t("更多操作", "More actions"),
  };

  return (
    <div className="flex flex-col items-center gap-4 py-4">
      <ToneSegmentedControl
        size="sm"
        value={orientation}
        onChange={setOrientation}
        ariaLabel={t("排列方向", "Orientation")}
        options={[
          { value: "horizontal", label: "horizontal" },
          { value: "vertical", label: "vertical" },
        ]}
      />
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <ToneButton
          variant="secondary"
          size="icon"
          aria-label={actionLabels.back}
          aria-pressed={lastAction === "back"}
          onClick={() => setLastAction("back")}
        >
          <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
        </ToneButton>

        <ToneButtonGroup attached orientation={orientation}>
          <ToneButton
            variant="ghost"
            aria-pressed={lastAction === "archive"}
            onClick={() => setLastAction("archive")}
          >
            {actionLabels.archive}
          </ToneButton>
          <ToneButton
            variant="ghost"
            aria-pressed={lastAction === "report"}
            onClick={() => setLastAction("report")}
          >
            {actionLabels.report}
          </ToneButton>
          <ToneButton variant="ghost" disabled>
            {t("导出", "Export")}
          </ToneButton>
        </ToneButtonGroup>

        <ToneButton
          variant="secondary"
          size="icon"
          aria-label={actionLabels.more}
          aria-pressed={lastAction === "more"}
          onClick={() => setLastAction("more")}
        >
          <MoreHorizontal className="h-4 w-4" />
        </ToneButton>
      </div>
      <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        {lastAction} · {actionLabels[lastAction]}
      </span>
    </div>
  );
}

function BadgeDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [showIcon, setShowIcon] = React.useState(true);
  const iconProp = showIcon ? undefined : null;
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ToneBadge tone="neutral">{t("中性", "Neutral")}</ToneBadge>
        <ToneBadge tone="accent" icon={iconProp}>
          Accent
        </ToneBadge>
        <ToneBadge tone="info" icon={iconProp}>
          {t("信息", "Info")}
        </ToneBadge>
        <ToneBadge tone="success" icon={iconProp}>
          {t("正常", "Active")}
        </ToneBadge>
        <ToneBadge tone="warning" icon={iconProp}>
          {t("待处理", "Pending")}
        </ToneBadge>
        <ToneBadge tone="destructive" icon={iconProp}>
          {t("异常", "Failed")}
        </ToneBadge>
        <ToneBadge tone="ai" icon={iconProp}>
          AI
        </ToneBadge>
      </div>
      <ToneToggle pressed={showIcon} onPressedChange={setShowIcon} variant="outline" size="sm">
        {t("1.5px 线性语义图标 (icon)", "1.5px semantic micro-icons")}
      </ToneToggle>
    </div>
  );
}

function CardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [pinned, setPinned] = React.useState(false);

  return (
    <div className="w-full max-w-[480px] space-y-3 py-4">
      <div className="flex flex-col items-stretch justify-center gap-4 sm:flex-row">
        <ToneCard
          variant="default"
          className="flex shrink-0 flex-col justify-between p-4 text-start sm:w-[176px]"
        >
          <div>
            <div className="flex items-center justify-between gap-1 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              <span className="inline-flex items-center gap-1">
                <span>{t("核心手册", "Core handbook")}</span>
                <Navigation className="h-3 w-3 fill-current opacity-80" />
              </span>
            </div>
            <div className="tone-tabular mt-1 text-[length:calc(42px*var(--tone-font-scale,1))] leading-none font-light tracking-[-0.04em] text-[var(--tone-ink)]">
              14.3°
            </div>
          </div>
          <div className="mt-5 space-y-0.5">
            <CloudSun className="h-4 w-4 text-[var(--tone-ink)]" />
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("晴 · 西北风 6.8 m/s", "Clear · NW 6.8 m/s")}
            </div>
            <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              H:17.2° L:3.4°
            </div>
          </div>
        </ToneCard>

        <ToneCard
          variant="subtle"
          className="flex min-w-0 flex-1 flex-col justify-between p-4 text-start"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
              {t("星期二", "Tuesday")}
            </span>
            <span className="tone-tabular text-2xl leading-none font-semibold tracking-tight text-[var(--tone-ink)]">
              19
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            <div className="flex items-start gap-2.5">
              <CalendarClock
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tone-accent-ink)]"
                strokeWidth={1.5}
              />
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-[var(--tone-ink)]">
                  {t("同步策略评审", "Sync policy review")}
                </div>
                <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("09:40 · 同步值班", "09:40 · Sync ops")}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Wrench
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tone-warning-ink)]"
                strokeWidth={1.5}
              />
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-[var(--tone-ink)]">
                  {t("文档维护窗口", "Maintenance window")}
                </div>
                <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  14:15 · #docs-ops
                </div>
              </div>
            </div>
          </div>
        </ToneCard>
      </div>

      <button
        type="button"
        aria-pressed={pinned}
        onClick={() => setPinned((v) => !v)}
        className="tone-focus block w-full cursor-pointer rounded-[var(--tone-radius-lg)] text-start"
      >
        <ToneCard
          interactive
          className={[
            "flex items-center justify-between gap-3 px-4 py-3",
            pinned ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]" : "",
          ].join(" ")}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <Pin
              className={[
                "h-3.5 w-3.5 shrink-0",
                pinned
                  ? "fill-current text-[var(--tone-accent-ink)]"
                  : "text-[var(--tone-ink-muted)]",
              ].join(" ")}
            />
            <span className="truncate text-sm font-medium text-[var(--tone-ink)]">
              {t("设计规范手册 v3", "Design Handbook v3")}
            </span>
          </div>
          <ToneBadge tone={pinned ? "accent" : "neutral"}>
            {pinned ? t("已置顶", "Pinned") : t("置顶", "Pin")}
          </ToneBadge>
        </ToneCard>
      </button>
    </div>
  );
}

function ToggleDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const motionMode = useToneMotionMode();
  const labelTx = useToneMotionTransition({
    duration: TONE_DURATIONS.control,
    ease: TONE_EASE_OUT,
  });
  const [pinned, setPinned] = React.useState(true);
  const [bookmarked, setBookmarked] = React.useState(false);
  const [italic, setItalic] = React.useState(false);
  const pinOn = t("已置顶", "Pinned");
  const pinOff = t("置顶", "Pin");
  const bookmarkOn = t("已收藏", "Saved");
  const bookmarkOff = t("收藏", "Save");
  const pinLabel = pinned ? pinOn : pinOff;
  const bookmarkLabel = bookmarked ? bookmarkOn : bookmarkOff;

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <ToneToggle pressed={pinned} onPressedChange={setPinned} variant="outline">
        <Pin
          className={pinned ? "h-3.5 w-3.5 rotate-0 fill-current/20" : "h-3.5 w-3.5 -rotate-45"}
        />
        <span className="relative inline-grid items-center justify-items-center overflow-hidden">
          <span
            aria-hidden="true"
            className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
          >
            {pinOn}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
          >
            {pinOff}
          </span>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={pinLabel}
              initial={
                motionMode === "normal"
                  ? { opacity: 0, y: 6 }
                  : motionMode === "instant"
                    ? false
                    : { opacity: 0 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                motionMode === "normal"
                  ? { opacity: 0, y: -6 }
                  : motionMode === "instant"
                    ? undefined
                    : { opacity: 0 }
              }
              transition={labelTx}
              className="col-start-1 row-start-1 inline-block whitespace-nowrap"
            >
              {pinLabel}
            </motion.span>
          </AnimatePresence>
        </span>
      </ToneToggle>
      <ToneToggle pressed={bookmarked} onPressedChange={setBookmarked} variant="outline">
        <Bookmark className={bookmarked ? "h-3.5 w-3.5 fill-current" : "h-3.5 w-3.5"} />
        <span className="relative inline-grid items-center justify-items-center overflow-hidden">
          <span
            aria-hidden="true"
            className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
          >
            {bookmarkOn}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
          >
            {bookmarkOff}
          </span>
          <span className="col-start-1 row-start-1 whitespace-nowrap">{bookmarkLabel}</span>
        </span>
      </ToneToggle>
      <ToneToggle pressed={italic} onPressedChange={setItalic} variant="default" ariaLabel="Italic">
        <Italic className="h-3.5 w-3.5" />
      </ToneToggle>
    </div>
  );
}

function ToggleGroupDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [align, setAlign] = React.useState<string[]>(["left"]);
  const [marks, setMarks] = React.useState<string[]>(["bold"]);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ToneToggleGroup
        value={align}
        onValueChange={(next) => next.length > 0 && setAlign(next)}
        ariaLabel={t("对齐方式", "Alignment")}
        items={[
          { value: "left", icon: <AlignLeft className="h-3.5 w-3.5" />, ariaLabel: "Left" },
          { value: "center", icon: <AlignCenter className="h-3.5 w-3.5" />, ariaLabel: "Center" },
          { value: "right", icon: <AlignRight className="h-3.5 w-3.5" />, ariaLabel: "Right" },
        ]}
      />
      <ToneToggleGroup
        multiple
        value={marks}
        onValueChange={setMarks}
        ariaLabel={t("文本格式", "Formatting")}
        items={[
          { value: "bold", icon: <Bold className="h-3.5 w-3.5" />, ariaLabel: "Bold" },
          { value: "italic", icon: <Italic className="h-3.5 w-3.5" />, ariaLabel: "Italic" },
          {
            value: "underline",
            icon: <Underline className="h-3.5 w-3.5" />,
            ariaLabel: "Underline",
          },
        ]}
      />
    </div>
  );
}

function ToolbarDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [bold, setBold] = React.useState(true);
  const [italic, setItalic] = React.useState(false);
  const [linked, setLinked] = React.useState(false);
  const [historyStep, setHistoryStep] = React.useState(3);

  return (
    <div className="flex flex-col items-center gap-3">
      <ToneToolbar ariaLabel={t("编辑工具栏", "Formatting toolbar")}>
        <ToneToolbarGroup>
          <ToneToolbarButton
            aria-label={t("撤销", "Undo")}
            onClick={() => setHistoryStep((s) => Math.max(0, s - 1))}
          >
            <Undo2 className="h-3.5 w-3.5" />
          </ToneToolbarButton>
          <ToneToolbarButton
            aria-label={t("重做", "Redo")}
            onClick={() => setHistoryStep((s) => s + 1)}
          >
            <Redo2 className="h-3.5 w-3.5" />
          </ToneToolbarButton>
        </ToneToolbarGroup>
        <ToneToolbarSeparator />
        <ToneToolbarGroup>
          <ToneToolbarButton active={bold} onClick={() => setBold((v) => !v)} aria-label="Bold">
            <Bold className="h-3.5 w-3.5" />
          </ToneToolbarButton>
          <ToneToolbarButton
            active={italic}
            onClick={() => setItalic((v) => !v)}
            aria-label="Italic"
          >
            <Italic className="h-3.5 w-3.5" />
          </ToneToolbarButton>
          <ToneToolbarButton active={linked} onClick={() => setLinked((v) => !v)} aria-label="Link">
            <Link2 className="h-3.5 w-3.5" />
          </ToneToolbarButton>
        </ToneToolbarGroup>
      </ToneToolbar>

      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-2 text-sm text-[var(--tone-ink)]">
        <span
          className={[
            bold ? "font-semibold" : "",
            italic ? "italic" : "",
            linked ? "text-[var(--tone-accent-ink)] underline" : "",
          ].join(" ")}
        >
          Release checklist v2.4
        </span>
        <span className="ms-2.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          rev #{historyStep}
        </span>
      </div>
    </div>
  );
}

/**
 * Pure monochrome Swiss architectural proportion viewfinder — zero clipart SVG.
 */
function AspectRatioDemo() {
  const [ratio, setRatio] = React.useState<"16/9" | "4/3" | "21/9">("16/9");
  const numeric = ratio === "16/9" ? 16 / 9 : ratio === "4/3" ? 4 / 3 : 21 / 9;

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex justify-center">
        <ToneSegmentedControl
          size="sm"
          value={ratio}
          onChange={setRatio}
          ariaLabel="Aspect ratio"
          options={[
            { value: "16/9", label: "16/9" },
            { value: "4/3", label: "4/3" },
            { value: "21/9", label: "21/9" },
          ]}
        />
      </div>
      <ToneAspectRatio
        ratio={numeric}
        className="tone-precision-grid tone-crosshair-corners relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
      >
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full text-[var(--tone-border-strong)]"
          aria-hidden="true"
        >
          <line x1="0" y1="0" x2="320" y2="180" stroke="currentColor" strokeWidth="0.75" />
          <line x1="320" y1="0" x2="0" y2="180" stroke="currentColor" strokeWidth="0.75" />
          <rect
            x="40"
            y="24"
            width="240"
            height="132"
            fill="none"
            stroke="currentColor"
            strokeDasharray="3 3"
            strokeWidth="0.75"
          />
        </svg>
        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-1">
          <Crosshair className="h-3.5 w-3.5 text-[var(--tone-accent-ink)]" strokeWidth={1.5} />
          <span
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1 text-sm font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
          >
            {ratio.replace("/", " : ")}
          </span>
        </div>
      </ToneAspectRatio>
    </div>
  );
}

function StatefulButtonDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [status, setStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const timerRef = React.useRef<number | null>(null);

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  React.useEffect(() => clearTimer, [clearTimer]);

  const trigger = () => {
    if (status === "loading") return;
    clearTimer();
    setStatus("loading");
    timerRef.current = window.setTimeout(() => {
      setStatus("success");
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setStatus("idle");
      }, 1500);
    }, 850);
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToneStatefulButton
        locale={locale}
        status={status}
        onClick={trigger}
        idleLabel={t("发布版本", "Publish release")}
        loadingLabel={t("发布中...", "Publishing...")}
        successLabel={t("已发布", "Published")}
        errorLabel={t("失败", "Failed")}
      />
      <ToneButton variant="secondary" size="sm" onClick={() => setStatus("error")}>
        {t("模拟失败", "Simulate error")}
      </ToneButton>
    </div>
  );
}

/**
 * Restored full 24 Spring Animated Icons + 3 Optical Icon Weights wall from orig showcase.tsx.
 */
function AnimatedIconDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [iconWeight, setIconWeight] = React.useState<ToneIconWeight>("duotone");
  const [activeAnimIcons, setActiveAnimIcons] = React.useState<Partial<Record<string, boolean>>>({
    bookmark: true,
    heart: true,
    layers: true,
  });

  const weightSpecimens = [
    { id: "bell", label: t("通知", "Bell"), icon: Bell },
    { id: "bookmark", label: t("收藏", "Bookmark"), icon: Bookmark },
    { id: "heart", label: t("喜欢", "Heart"), icon: Heart },
    { id: "shield", label: t("安全", "Shield"), icon: Shield },
    { id: "pin", label: t("置顶", "Pin"), icon: Pin },
  ];

  return (
    <div className="w-full space-y-5">
      {/* Optical Icon Weight Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-3">
          {weightSpecimens.map((item) => (
            <span
              key={item.id}
              className="inline-flex items-center gap-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink)]"
            >
              <ToneIcon icon={item.icon} size="md" weight={iconWeight} />
              <span className="text-[var(--tone-ink-muted)]">{item.label}</span>
            </span>
          ))}
        </div>
        <ToneSegmentedControl
          size="sm"
          value={iconWeight}
          onChange={setIconWeight}
          ariaLabel={t("图标权重", "Icon weight")}
          options={[
            { value: "outline", label: "outline" },
            { value: "duotone", label: "duotone" },
            { value: "filled", label: "filled" },
          ]}
        />
      </div>

      {/* Full 24 Spring Animated Icons Wall */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
        {TONE_ANIMATED_ICONS.map(({ name, component: IconComp }) => {
          const isOn = activeAnimIcons[name] ?? false;
          return (
            <ToneButton
              key={name}
              variant="secondary"
              aria-pressed={isOn}
              onClick={() => setActiveAnimIcons((prev) => ({ ...prev, [name]: !prev[name] }))}
              className={[
                "h-auto flex-col gap-1.5 rounded-[var(--tone-radius-lg)] py-3",
                isOn
                  ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] shadow-none"
                  : "text-[var(--tone-ink-secondary)] shadow-none hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              <IconComp size={18} active={isOn} />
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="max-w-full truncate px-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-normal text-[var(--tone-ink-muted)]"
              >
                {name}
              </span>
            </ToneButton>
          );
        })}
      </div>
    </div>
  );
}

function SplitButtonDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [variant, setVariant] = React.useState<ToneSplitButtonVariant>("primary");
  const [notifyChannel, setNotifyChannel] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const [lastAction, setLastAction] = React.useState("");
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const runPrimary = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setLoading(true);
    setLastAction(t("正在发布…", "Publishing…"));
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setLoading(false);
      setLastAction(t("已发布", "Published"));
    }, 850);
  };

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex justify-center">
        <ToneSegmentedControl
          size="sm"
          value={variant}
          onChange={setVariant}
          ariaLabel={t("按钮变体", "Split button variant")}
          options={[
            { value: "primary", label: "primary" },
            { value: "secondary", label: "secondary" },
            { value: "accent", label: "accent" },
            { value: "destructive", label: "destructive" },
          ]}
        />
      </div>

      <div className="flex flex-col items-center gap-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
        <ToneSplitButton
          variant={variant}
          loading={loading}
          locale={locale}
          onPrimaryClick={runPrimary}
          items={[
            {
              id: "draft",
              label: t("存为草稿", "Save as draft"),
              shortcut: "⌘S",
              icon: <FileEdit className="h-3.5 w-3.5" />,
              onSelect: () => setLastAction(t("已存为草稿", "Saved as draft")),
            },
            {
              id: "schedule",
              label: t("定时发布", "Schedule release"),
              description: t("明日 09:00 UTC+8", "Tomorrow 09:00 UTC"),
              icon: <CalendarClock className="h-3.5 w-3.5" />,
              onSelect: () => setLastAction(t("已排期明日 09:00", "Scheduled for 09:00")),
            },
            { type: "separator" },
            {
              type: "checkbox",
              id: "notify",
              label: t("同时通知发布频道", "Notify release channel"),
              checked: notifyChannel,
              onCheckedChange: setNotifyChannel,
            },
            { type: "separator" },
            {
              id: "discard",
              label: t("丢弃待发变更", "Discard draft"),
              icon: <Trash2 className="h-3.5 w-3.5" />,
              destructive: true,
              onSelect: () => setLastAction(t("已丢弃待发变更", "Draft discarded")),
            },
          ]}
        >
          <Send className="h-3.5 w-3.5" />
          <span>{t("立即发布", "Publish")}</span>
        </ToneSplitButton>
        {lastAction ? (
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {lastAction}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function InlineEditDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const defaultTitle = t("Q3 基础设施路线图", "Q3 Infrastructure Roadmap");
  const defaultSummary = t(
    "多地数据库灾备与边缘缓存升级计划。",
    "Multi-region database failover and edge cache rollout."
  );
  const prevDefaultTitleRef = React.useRef(defaultTitle);
  const prevDefaultSummaryRef = React.useRef(defaultSummary);
  const [title, setTitle] = React.useState(defaultTitle);
  const [summary, setSummary] = React.useState(defaultSummary);

  React.useEffect(() => {
    const prevTitle = prevDefaultTitleRef.current;
    if (prevTitle !== defaultTitle) {
      setTitle((prev) => (prev === prevTitle ? defaultTitle : prev));
      prevDefaultTitleRef.current = defaultTitle;
    }
    const prevSummary = prevDefaultSummaryRef.current;
    if (prevSummary !== defaultSummary) {
      setSummary((prev) => (prev === prevSummary ? defaultSummary : prev));
      prevDefaultSummaryRef.current = defaultSummary;
    }
  }, [defaultTitle, defaultSummary]);

  return (
    <div className="w-full max-w-md space-y-1.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <ToneInlineEdit
        value={title}
        size="lg"
        locale={locale}
        placeholder={t("输入文档标题...", "Enter document title...")}
        validate={(next) =>
          next.length < 3 ? t("标题至少 3 个字符", "Title needs at least 3 chars") : null
        }
        onSave={setTitle}
      />

      <ToneInlineEdit
        value={summary}
        multiline
        size="md"
        locale={locale}
        placeholder={t("补充摘要说明...", "Add summary...")}
        onSave={setSummary}
      />
    </div>
  );
}

function RatingDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [score, setScore] = React.useState(4.5);
  const [shape, setShape] = React.useState<ToneRatingShape>("star");
  const [tone, setTone] = React.useState<ToneRatingTone>("default");
  const labels = [
    t("较差", "Poor"),
    t("一般", "Fair"),
    t("良好", "Good"),
    t("优秀", "Great"),
    t("卓越", "Excellent"),
  ];

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ToneSegmentedControl
          size="sm"
          value={shape}
          onChange={setShape}
          ariaLabel={t("评分图形", "Rating shape")}
          options={[
            { value: "star", label: "star" },
            { value: "circle", label: "circle" },
          ]}
        />
        <ToneSegmentedControl
          size="sm"
          value={tone}
          onChange={setTone}
          ariaLabel={t("评分色调", "Rating tone")}
          options={[
            { value: "default", label: "default" },
            { value: "accent", label: "accent" },
            { value: "warning", label: "warning" },
          ]}
        />
      </div>

      <div className="flex flex-col items-center gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
        <ToneRating
          value={score}
          onChange={setScore}
          allowHalf
          clearable
          shape={shape}
          tone={tone}
          size="lg"
          showValue
          labels={labels}
          locale={locale}
        />
        <div className="flex w-full items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <span>{t("综合评分（只读）", "Average (read-only)")}</span>
          <ToneRating
            locale={locale}
            value={4.5}
            allowHalf
            readOnly
            size="sm"
            shape={shape}
            showValue
          />
        </div>
      </div>
    </div>
  );
}

function CarouselDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [index, setIndex] = React.useState(0);
  const [slidesPerView, setSlidesPerView] = React.useState<1 | 2>(1);
  const [placement, setPlacement] = React.useState<"below" | "overlay">("below");

  const plates = [
    {
      code: "01",
      tag: t("主节点", "Primary"),
      title: t("东京边缘集群 · hnd1", "Tokyo Edge · hnd1"),
      metric: "p95 14ms · 99.99%",
    },
    {
      code: "02",
      tag: t("亚太节点", "APAC"),
      title: t("新加坡集群 · sin1", "Singapore · sin1"),
      metric: "p95 21ms · 99.98%",
    },
    {
      code: "03",
      tag: t("欧洲节点", "EU"),
      title: t("法兰克福集群 · fra1", "Frankfurt · fra1"),
      metric: "p95 28ms · 99.98%",
    },
    {
      code: "04",
      tag: t("北美节点", "US West"),
      title: t("旧金山集群 · sfo1", "San Francisco · sfo1"),
      metric: "p95 19ms · 99.99%",
    },
  ];

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneSegmentedControl
          size="sm"
          value={String(slidesPerView) as "1" | "2"}
          onChange={(next) => {
            setSlidesPerView(next === "2" ? 2 : 1);
            setIndex(0);
          }}
          ariaLabel={t("每屏帧数", "Slides per view")}
          options={[
            { value: "1", label: "1 / view" },
            { value: "2", label: "2 / view" },
          ]}
        />
        <div className="inline-flex items-center gap-2.5">
          <ToneSegmentedControl
            size="sm"
            value={placement}
            onChange={setPlacement}
            ariaLabel={t("指示器位置", "Indicators placement")}
            options={[
              { value: "below", label: "below" },
              { value: "overlay", label: "overlay" },
            ]}
          />
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {index + 1} / {plates.length - slidesPerView + 1}
          </span>
        </div>
      </div>

      <ToneCarousel
        index={index}
        onIndexChange={setIndex}
        slidesPerView={slidesPerView}
        indicatorsPlacement={placement}
        loop
        locale={locale}
      >
        {plates.map((plate) => (
          <ToneCarouselSlide key={plate.code}>
            <div className="flex min-h-[148px] flex-col justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
              <div className="flex items-center justify-between gap-2">
                <ToneBadge tone="neutral">{plate.tag}</ToneBadge>
              </div>
              <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {plate.title}
              </div>
              <div className="border-t border-[var(--tone-border-subtle)] pt-2.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {plate.metric}
              </div>
            </div>
          </ToneCarouselSlide>
        ))}
      </ToneCarousel>
    </div>
  );
}

function ButtonThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [loading, setLoading] = React.useState(false);
  const [clicks, setClicks] = React.useState(0);
  const [active, setActive] = React.useState(false);
  const [confirmed, setConfirmed] = React.useState(false);
  const loadTimerRef = React.useRef<number | null>(null);
  const confirmTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (loadTimerRef.current !== null) window.clearTimeout(loadTimerRef.current);
      if (confirmTimerRef.current !== null) window.clearTimeout(confirmTimerRef.current);
    };
  }, []);

  return (
    <div className="grid grid-cols-2 items-center justify-items-stretch gap-1.5">
      <ToneButton
        variant="primary"
        size="sm"
        loading={loading}
        onClick={() => {
          if (loadTimerRef.current !== null) window.clearTimeout(loadTimerRef.current);
          setLoading(true);
          loadTimerRef.current = window.setTimeout(() => {
            loadTimerRef.current = null;
            setLoading(false);
          }, 650);
        }}
      >
        {t("主按钮", "Primary")}
      </ToneButton>
      <ToneButton variant="secondary" size="sm" onClick={() => setClicks((c) => c + 1)}>
        {clicks > 0 ? `${t("次级", "Secondary")} ${clicks}` : t("次级", "Secondary")}
      </ToneButton>
      <ToneButton
        variant="ghost"
        size="sm"
        aria-pressed={active}
        onClick={() => setActive((v) => !v)}
      >
        {active ? <Check className="h-3 w-3" /> : null}
        <span>{t("幽灵", "Ghost")}</span>
      </ToneButton>
      <ToneButton
        variant="destructive"
        size="sm"
        onClick={() => {
          if (confirmTimerRef.current !== null) window.clearTimeout(confirmTimerRef.current);
          setConfirmed(true);
          confirmTimerRef.current = window.setTimeout(() => {
            confirmTimerRef.current = null;
            setConfirmed(false);
          }, 900);
        }}
      >
        {confirmed ? t("已确认", "Confirmed") : t("危险", "Destructive")}
      </ToneButton>
    </div>
  );
}

function ButtonGroupThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [selected, setSelected] = React.useState<"archive" | "report">("archive");

  return (
    <ToneButtonGroup attached>
      <ToneButton
        variant="ghost"
        aria-pressed={selected === "archive"}
        size="sm"
        onClick={() => setSelected("archive")}
      >
        {t("归档", "Archive")}
      </ToneButton>
      <ToneButton
        variant="ghost"
        aria-pressed={selected === "report"}
        size="sm"
        onClick={() => setSelected("report")}
      >
        {t("举报", "Report")}
      </ToneButton>
    </ToneButtonGroup>
  );
}

const BADGE_CYCLE = [
  "success",
  "warning",
  "info",
  "accent",
  "destructive",
  "ai",
  "neutral",
] as const;

function BadgeThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [toneIdx, setToneIdx] = React.useState(0);
  const [showTag, setShowTag] = React.useState(true);
  const tone = BADGE_CYCLE[toneIdx] ?? "success";
  const toneLabel: Record<(typeof BADGE_CYCLE)[number], string> = {
    success: t("正常", "Active"),
    warning: t("待处理", "Pending"),
    info: t("信息", "Info"),
    accent: "Accent",
    destructive: t("异常", "Failed"),
    ai: "AI",
    neutral: t("中性", "Neutral"),
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => setToneIdx((i) => (i + 1) % BADGE_CYCLE.length)}
        className="tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-pill)]"
      >
        <ToneBadge tone={tone}>{toneLabel[tone]}</ToneBadge>
      </button>
      {showTag ? (
        <ToneBadge tone="neutral" className="gap-1">
          <span>v1.0</span>
          <button
            type="button"
            aria-label={t("移除", "Dismiss")}
            onClick={() => setShowTag(false)}
            className="tone-focus inline-flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
          >
            <X className="h-2.5 w-2.5" />
          </button>
        </ToneBadge>
      ) : (
        <ToneButton variant="ghost" size="xs" onClick={() => setShowTag(true)}>
          v1.0
        </ToneButton>
      )}
    </div>
  );
}

function CardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [selected, setSelected] = React.useState(false);

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => setSelected((v) => !v)}
      className="tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-lg)] text-start"
    >
      <ToneCard
        interactive
        className={[
          "w-44 p-3",
          selected ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]" : "",
        ].join(" ")}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            {t("存储配额", "Quota")}
          </span>
          <ToneBadge tone={selected ? "accent" : "success"}>
            {selected ? t("已选", "Selected") : t("正常", "OK")}
          </ToneBadge>
        </div>
        <div className="tone-tabular mt-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {selected ? "32.8 / 50 GB" : "14.2 / 50 GB"}
        </div>
      </ToneCard>
    </button>
  );
}

function SeparatorThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [orientation, setOrientation] = React.useState<"vertical" | "horizontal">("vertical");

  return (
    <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start text-[length:calc(13px*var(--tone-font-scale,1))]">
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-[var(--tone-ink)]">
          {t(ALDER_BRAND.zh, ALDER_BRAND.en)}
        </span>
        <button
          type="button"
          onClick={() => setOrientation((o) => (o === "vertical" ? "horizontal" : "vertical"))}
          aria-label={
            orientation === "vertical"
              ? t("切换为水平分割", "Switch to horizontal separator")
              : t("切换为垂直分割", "Switch to vertical separator")
          }
          title={
            orientation === "vertical" ? t("垂直分割", "Vertical") : t("水平分割", "Horizontal")
          }
          className="tone-focus inline-flex size-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
        >
          {orientation === "vertical" ? (
            <Columns2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          ) : (
            <Rows2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          )}
        </button>
      </div>
      <ToneSeparator className="my-2" />
      {orientation === "vertical" ? (
        <div className="flex h-4 items-center gap-2 text-[var(--tone-ink-muted)]">
          <span>{t("文档", "Docs")}</span>
          <ToneSeparator orientation="vertical" />
          <span>{t("检索", "Search")}</span>
          <ToneSeparator orientation="vertical" />
          <span>{t("归档", "Archive")}</span>
        </div>
      ) : (
        <div className="space-y-1 text-[var(--tone-ink-muted)]">
          <div>{t("文档", "Docs")}</div>
          <ToneSeparator orientation="horizontal" />
          <div>{t("检索", "Search")}</div>
        </div>
      )}
    </div>
  );
}

function KbdThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [pressedKey, setPressedKey] = React.useState<"search" | "submit" | null>(null);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const flash = (key: "search" | "submit") => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPressedKey(key);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setPressedKey(null);
    }, 320);
  };

  return (
    <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 text-[length:calc(13px*var(--tone-font-scale,1))]">
      <button
        type="button"
        onClick={() => flash("search")}
        className="tone-focus flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] px-1 py-0.5 hover:bg-[var(--tone-bg-hover)]"
      >
        <span className="text-[var(--tone-ink-muted)]">{t("搜索", "Search")}</span>
        <span
          className={[
            "inline-flex gap-0.5 transition-transform duration-[var(--tone-dur-control)]",
            pressedKey === "search" ? "translate-y-[1px] scale-95" : "",
          ].join(" ")}
        >
          <ToneKbd inverted={pressedKey === "search"}>⌘</ToneKbd>
          <ToneKbd inverted={pressedKey === "search"}>K</ToneKbd>
        </span>
      </button>
      <button
        type="button"
        onClick={() => flash("submit")}
        className="tone-focus flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] px-1 py-0.5 hover:bg-[var(--tone-bg-hover)]"
      >
        <span className="text-[var(--tone-ink-muted)]">{t("提交", "Submit")}</span>
        <span
          className={[
            "inline-flex transition-transform duration-[var(--tone-dur-control)]",
            pressedKey === "submit" ? "translate-y-[1px] scale-95" : "",
          ].join(" ")}
        >
          <ToneKbd inverted={pressedKey !== "submit"}>↵</ToneKbd>
        </span>
      </button>
    </div>
  );
}

function LabelThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const inputId = React.useId();
  const [value, setValue] = React.useState(ALDER_MEMBERS[0].email);

  return (
    <div className="w-48 space-y-1.5 text-start">
      <ToneLabel htmlFor={inputId} required>
        {t("工作邮箱", "Work email")}
      </ToneLabel>
      <ToneInput
        id={inputId}
        locale={locale}
        size="sm"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}

function StatefulButtonThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [status, setStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const timerRef = React.useRef<number | null>(null);

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  React.useEffect(() => clearTimer, [clearTimer]);

  return (
    <ToneStatefulButton
      locale={locale}
      size="sm"
      status={status}
      idleLabel={t("发布", "Publish")}
      loadingLabel={t("发布中…", "Saving…")}
      successLabel={t("已上线", "Shipped")}
      errorLabel={t("失败", "Failed")}
      onClick={() => {
        if (status === "loading") return;
        clearTimer();
        setStatus("loading");
        timerRef.current = window.setTimeout(() => {
          setStatus("success");
          timerRef.current = window.setTimeout(() => {
            timerRef.current = null;
            setStatus("idle");
          }, 1200);
        }, 700);
      }}
    />
  );
}

function ToolbarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [bold, setBold] = React.useState(true);
  const [italic, setItalic] = React.useState(false);
  const [linked, setLinked] = React.useState(false);
  const [step, setStep] = React.useState(1);

  return (
    <ToneToolbar ariaLabel={t("格式工具栏", "Formatting toolbar")}>
      <ToneToolbarGroup>
        <ToneToolbarButton
          aria-label={t("撤销", "Undo")}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
        >
          <Undo2 className="h-3 w-3" />
        </ToneToolbarButton>
        <ToneToolbarButton
          active={bold}
          aria-label={t("粗体", "Bold")}
          onClick={() => {
            setBold((v) => !v);
            setStep((s) => s + 1);
          }}
        >
          <Bold className="h-3 w-3" />
        </ToneToolbarButton>
        <ToneToolbarButton
          active={italic}
          aria-label={t("斜体", "Italic")}
          onClick={() => {
            setItalic((v) => !v);
            setStep((s) => s + 1);
          }}
        >
          <Italic className="h-3 w-3" />
        </ToneToolbarButton>
        <ToneToolbarButton
          active={linked}
          aria-label={t("链接", "Link")}
          onClick={() => {
            setLinked((v) => !v);
            setStep((s) => s + 1);
          }}
        >
          <Link2 className="h-3 w-3" />
        </ToneToolbarButton>
      </ToneToolbarGroup>
    </ToneToolbar>
  );
}

function AspectRatioThumb() {
  const [ratio, setRatio] = React.useState<"16/9" | "4/3" | "1/1">("16/9");
  const frameWidth = ratio === "16/9" ? "w-32" : ratio === "4/3" ? "w-24" : "w-16";
  const numeric = ratio === "16/9" ? 16 / 9 : ratio === "4/3" ? 4 / 3 : 1;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={frameWidth}>
        <ToneAspectRatio
          ratio={numeric}
          className="tone-precision-grid relative overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
        >
          <div className="flex h-full items-center justify-center">
            <span className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {ratio.replace("/", ":")}
            </span>
          </div>
        </ToneAspectRatio>
      </div>
      <ToneSegmentedControl
        size="sm"
        value={ratio}
        onChange={setRatio}
        ariaLabel="Aspect ratio"
        options={[
          { value: "16/9", label: "16:9" },
          { value: "4/3", label: "4:3" },
          { value: "1/1", label: "1:1" },
        ]}
      />
    </div>
  );
}

function ScrollAreaThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const rows = [
    { ver: "v1.0.4", meta: t("最新", "latest"), latest: true },
    { ver: "v1.0.3", meta: t("2天前", "2d"), latest: false },
    { ver: "v1.0.2", meta: t("4天前", "4d"), latest: false },
    { ver: "v1.0.1", meta: t("6天前", "6d"), latest: false },
    { ver: "v1.0.0", meta: t("1周前", "1w"), latest: false },
    { ver: "v0.9.8", meta: t("2周前", "2w"), latest: false },
  ];

  return (
    <div
      data-tone-interactive="true"
      className="w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
    >
      <ToneScrollArea className="h-[88px] w-full" scrollbarVisibility="always">
        <div className="divide-y divide-[var(--tone-border-subtle)] px-2.5 py-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] leading-snug">
          {rows.map((row) => (
            <div key={row.ver} className="flex items-center justify-between py-1">
              <span
                className={row.latest ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"}
              >
                {row.ver}
              </span>
              <span
                className={
                  row.latest ? "text-[var(--tone-accent-ink)]" : "text-[var(--tone-ink-muted)]"
                }
              >
                {row.meta}
              </span>
            </div>
          ))}
        </div>
      </ToneScrollArea>
    </div>
  );
}

function AnimatedIconThumb() {
  const [activeMap, setActiveMap] = React.useState<Partial<Record<string, boolean>>>({
    layers: true,
  });
  const [hoverName, setHoverName] = React.useState<string | null>(null);

  return (
    <div className="grid grid-cols-4 gap-2">
      {(["bell", "layers", "heart", "zap"] as const).map((name) => {
        const isActive = activeMap[name] ?? false;
        return (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-pressed={isActive}
            onMouseEnter={() => setHoverName(name)}
            onMouseLeave={() => setHoverName((cur) => (cur === name ? null : cur))}
            onClick={() => setActiveMap((prev) => ({ ...prev, [name]: !prev[name] }))}
            className={[
              "tone-focus tone-pressable flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]",
              isActive
                ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]"
                : "border-[var(--tone-border)] hover:border-[var(--tone-border-strong)]",
            ].join(" ")}
          >
            <ToneAnimatedIcon
              name={name}
              size={15}
              active={isActive}
              hovered={hoverName === name}
            />
          </button>
        );
      })}
    </div>
  );
}

function SplitButtonThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [loading, setLoading] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <ToneSplitButton
        variant="primary"
        size="sm"
        loading={loading}
        locale={locale}
        onPrimaryClick={() => {
          if (timerRef.current !== null) window.clearTimeout(timerRef.current);
          setLoading(true);
          timerRef.current = window.setTimeout(() => {
            timerRef.current = null;
            setLoading(false);
            setStatus(t("已发布", "Published"));
          }, 650);
        }}
        items={[
          {
            id: "draft",
            label: t("存为草稿", "Save draft"),
            shortcut: "⌘S",
            onSelect: () => setStatus(t("已存草稿", "Draft saved")),
          },
          {
            id: "schedule",
            label: t("定时发布", "Schedule"),
            onSelect: () => setStatus(t("已排期", "Scheduled")),
          },
          { type: "separator" },
          {
            id: "discard",
            label: t("丢弃", "Discard"),
            destructive: true,
            onSelect: () => setStatus(t("已丢弃", "Discarded")),
          },
        ]}
      >
        {status || t("立即发布", "Publish")}
      </ToneSplitButton>
    </div>
  );
}

function InlineEditThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const defaultTitle = t("Q3 路线图", "Q3 Roadmap");
  const prevDefaultRef = React.useRef(defaultTitle);
  const [value, setValue] = React.useState(defaultTitle);

  React.useEffect(() => {
    const prev = prevDefaultRef.current;
    if (prev !== defaultTitle) {
      setValue((cur) => (cur === prev ? defaultTitle : cur));
      prevDefaultRef.current = defaultTitle;
    }
  }, [defaultTitle]);

  return (
    <div className="w-48 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-start">
      <ToneInlineEdit
        value={value}
        size="sm"
        locale={locale}
        placeholder={t("输入标题…", "Enter title...")}
        onSave={setValue}
      />
    </div>
  );
}

function RatingThumb({ locale }: { locale: Locale }) {
  const [score, setScore] = React.useState(4.5);

  return (
    <div className="flex items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
      <ToneRating
        locale={locale}
        value={score}
        onChange={setScore}
        allowHalf
        clearable
        size="sm"
        showValue
      />
    </div>
  );
}

function CarouselThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const slides = ["hnd1", "sin1", "fra1", "sfo1"];
  const [index, setIndex] = React.useState(0);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div className="flex w-48 flex-col items-center gap-1.5">
      <div className="flex h-16 w-full items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2">
        <button
          type="button"
          aria-label={t("上一张", "Previous slide")}
          onClick={prev}
          className="tone-focus tone-pressable flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--tone-border)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-strong)] hover:text-[var(--tone-ink)]"
        >
          <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>
        <div className="flex flex-col items-center">
          <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            0{index + 1} / 0{slides.length}
          </span>
          <span className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {slides[index]}
          </span>
        </div>
        <button
          type="button"
          aria-label={t("下一张", "Next slide")}
          onClick={next}
          className="tone-focus tone-pressable flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--tone-border)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-strong)] hover:text-[var(--tone-ink)]"
        >
          <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>
      </div>
      <div className="flex items-center gap-1">
        {slides.map((slide, idx) => (
          <button
            key={slide}
            type="button"
            aria-label={`${idx + 1} / ${slides.length}`}
            aria-pressed={idx === index}
            onClick={() => setIndex(idx)}
            className={[
              "tone-focus h-1.5 cursor-pointer rounded-[var(--tone-radius-pill)] transition-transform duration-[var(--tone-dur-control)]",
              idx === index ? "w-4 bg-[var(--tone-ink)]" : "w-1.5 bg-[var(--tone-border-strong)]",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}

export const CORE_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "button",
    name: "Button",
    nameZh: "按钮",
    exportName: "ToneButton",
    category: "core",
    registryItem: "button",
    keywords: ["btn", "action", "submit", "loading", "cta", "按钮", "操作"],
    code: `import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <ToneButton variant="primary">Primary</ToneButton>
      <ToneButton variant="secondary">Secondary</ToneButton>
      <ToneButton variant="ghost">Ghost</ToneButton>
      <ToneButton variant="destructive">Delete</ToneButton>
      <ToneButton variant="link">Link</ToneButton>
      <ToneButton variant="accent">Accent</ToneButton>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "ghost" | "destructive" | "link" | "accent"',
        defaultValue: '"primary"',
        descriptionZh: "6 种核心语义按钮风格。",
        descriptionEn: "Seven canonical semantic button variants.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
        defaultValue: '"md"',
        descriptionZh: "按钮尺寸。",
        descriptionEn: "Button size scale.",
      },
      {
        name: "loading",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "显示加载动画并禁用交互。",
        descriptionEn: "Show spinner and disable interaction.",
      },
      {
        name: "backdropRef",
        type: "RefObject<HTMLElement | null>",
        descriptionZh: "已弃用，仅为兼容保留的空操作属性。",
        descriptionEn: "Deprecated compatibility prop kept as a no-op.",
      },
      {
        name: "cohesion",
        type: "boolean",
        descriptionZh: "已弃用，仅为兼容保留的空操作属性。",
        descriptionEn: "Deprecated compatibility prop kept as a no-op.",
      },
    ],
    renderDemo: (locale) => <ButtonDemo locale={locale} />,
    renderThumbnail: (locale) => <ButtonThumb locale={locale} />,
  },
  {
    slug: "button-group",
    name: "Button Group",
    nameZh: "按钮组",
    exportName: "ToneButtonGroup",
    category: "core",
    registryItem: "button-group",
    keywords: ["group", "attached", "split", "按钮组", "组合"],
    code: `import { ToneButton } from "@/components/ui/button";
import { ToneButtonGroup } from "@/components/ui/button-group";

export function Example() {
  return (
    <ToneButtonGroup attached>
      <ToneButton variant="ghost" aria-pressed>Archive</ToneButton>
      <ToneButton variant="ghost">Report</ToneButton>
    </ToneButtonGroup>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "排列方向。",
        descriptionEn: "Group orientation.",
      },
      {
        name: "attached",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "共用不透明纸面宿主容器并用细线分隔，激活项呈现液态玻璃胶囊。",
        descriptionEn:
          "Share one clean opaque paper host with hairline dividers and a liquid active pill.",
      },
    ],
    renderDemo: (locale) => <ButtonGroupDemo locale={locale} />,
    renderThumbnail: (locale) => <ButtonGroupThumb locale={locale} />,
  },
  {
    slug: "badge",
    name: "Badge",
    nameZh: "徽章",
    exportName: "ToneBadge",
    category: "core",
    registryItem: "badge",
    keywords: ["tag", "pill", "status", "chip", "徽章", "标签", "状态"],
    code: `import { ToneBadge } from "@/components/ui/badge";

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToneBadge tone="neutral">Neutral</ToneBadge>
      <ToneBadge tone="accent">Accent</ToneBadge>
      <ToneBadge tone="info">Info</ToneBadge>
      <ToneBadge tone="success">Active</ToneBadge>
      <ToneBadge tone="warning">Pending</ToneBadge>
      <ToneBadge tone="destructive">Failed</ToneBadge>
      <ToneBadge tone="ai">AI</ToneBadge>
    </div>
  );
}`,
    props: [
      {
        name: "tone",
        type: '"neutral" | "accent" | "info" | "success" | "warning" | "destructive" | "ai"',
        defaultValue: '"neutral"',
        descriptionZh:
          "7 种纯语义色调：中性元数据采用静谧浅砂纸面，状态语义默认自动挂载 1.5px 线性微图标。",
        descriptionEn:
          "Seven pure semantic tones: quiet warm-sand chip for neutral metadata, and chromeless 1.5px linear micro-icons for semantic states.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"sm"',
        descriptionZh: "徽章字号与图标尺寸规格。",
        descriptionEn: "Badge typography and micro-icon size scale.",
      },
      {
        name: "icon",
        type: "React.ReactNode | null",
        descriptionZh: "自定义 1.5px 前置线性微图标；省略时自动匹配语义图标，传 null 隐藏图标。",
        descriptionEn:
          "Custom 1.5px leading icon; omit for the canonical semantic icon or pass null for text-only.",
      },
    ],
    renderDemo: (locale) => <BadgeDemo locale={locale} />,
    renderThumbnail: (locale) => <BadgeThumb locale={locale} />,
  },
  {
    slug: "card",
    name: "Card",
    nameZh: "卡片",
    exportName: "ToneCard",
    category: "core",
    registryItem: "card",
    keywords: ["container", "panel", "surface", "box", "卡片", "容器"],
    wideStage: true,
    code: `import { ToneCard } from "@/components/ui/card";

export function Example() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <ToneCard className="p-4">
        <div className="text-sm font-semibold">Tokyo</div>
        <div className="mt-1 text-4xl font-light">22°</div>
        <div className="mt-4 text-[14px] text-[var(--tone-ink-muted)]">Clear · H:24° L:16°</div>
      </ToneCard>
      <ToneCard variant="subtle" className="p-4">
        <div className="text-sm font-semibold">Schedule</div>
        <div className="mt-2 text-[14px] text-[var(--tone-ink-muted)]">10:00 · Architecture sync</div>
      </ToneCard>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"default" | "subtle"',
        defaultValue: '"default"',
        descriptionZh: "主力不透明纸面（default，.tone-card）或静谧次级底槽（subtle）。",
        descriptionEn: "Primary opaque paper card (default, .tone-card) or recessed subtle panel.",
      },
      {
        name: "radius",
        type: '"md" | "lg"',
        defaultValue: '"lg"',
        descriptionZh: "圆角规格（默认 lg 对应 16px）。",
        descriptionEn: "Corner radius scale (defaults to lg, 16px).",
      },
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用悬浮边框与抬升反馈。",
        descriptionEn: "Enable hover elevation feedback.",
      },
    ],
    renderDemo: (locale) => <CardDemo locale={locale} />,
    renderThumbnail: (locale) => <CardThumb locale={locale} />,
  },
  {
    slug: "separator",
    name: "Separator",
    nameZh: "分割线",
    exportName: "ToneSeparator",
    category: "core",
    registryItem: "separator",
    keywords: ["divider", "hr", "line", "rule", "分割线", "分隔"],
    code: `import { ToneSeparator } from "@/components/ui/separator";

export function Example() {
  return (
    <div className="w-full max-w-xs space-y-3 text-sm">
      <div className="font-medium">ToneNote</div>
      <ToneSeparator />
      <div className="flex h-5 items-center gap-3 text-[14px]">
        <span>Docs</span>
        <ToneSeparator orientation="vertical" />
        <span>Search</span>
        <ToneSeparator orientation="vertical" />
        <span>Archive</span>
      </div>
    </div>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "水平或垂直分割方向。",
        descriptionEn: "Separator orientation.",
      },
      {
        name: "className",
        type: "string",
        descriptionZh: "自定义间距与颜色类。",
        descriptionEn: "Optional custom class name.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          {resolveLocaleCopy(locale, "components-meta", ALDER_BRAND.zh, ALDER_BRAND.en)}
        </div>
        <ToneSeparator className="my-3.5" />
        <div className="flex h-5 items-center gap-3 text-sm font-medium text-[var(--tone-ink-secondary)]">
          <span>{resolveLocaleCopy(locale, "components-core", "文档", "Docs")}</span>
          <ToneSeparator orientation="vertical" />
          <span>{resolveLocaleCopy(locale, "components-core", "检索", "Search")}</span>
          <ToneSeparator orientation="vertical" />
          <span>{resolveLocaleCopy(locale, "components-core", "归档", "Archive")}</span>
        </div>
      </div>
    ),
    renderThumbnail: (locale) => <SeparatorThumb locale={locale} />,
  },
  {
    slug: "kbd",
    name: "Kbd",
    nameZh: "快捷键",
    exportName: "ToneKbd",
    category: "core",
    registryItem: "kbd",
    keywords: ["shortcut", "keycap", "hotkey", "keyboard", "快捷键", "按键"],
    code: `import { ToneKbd } from "@/components/ui/kbd";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <ToneKbd>⌘</ToneKbd>
      <ToneKbd>K</ToneKbd>
      <ToneKbd inverted>Enter</ToneKbd>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"default" | "outline" | "ghost" | "plain" | "inverted"',
        defaultValue: '"default"',
        descriptionZh: "样式变体；置于带边框输入框或按钮内时优先用 plain（无框浅灰）。",
        descriptionEn:
          "Visual variant; prefer plain (borderless muted hint) inside bordered inputs or buttons.",
      },
      {
        name: "inverted",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "深底反白高对比样式。",
        descriptionEn: "Inverted contrast styling.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        descriptionZh: "键帽符号或快捷键文本。",
        descriptionEn: "Keycap label.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-xs divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4">
        {[
          {
            label: resolveLocaleCopy(locale, "components-core", "全局指令面板", "Command palette"),
            keys: ["⌘", "K"],
            inverted: false,
          },
          {
            label: resolveLocaleCopy(locale, "components-core", "快速切换文件", "Quick switch"),
            keys: ["⇧", "⌘", "P"],
            inverted: false,
          },
          {
            label: resolveLocaleCopy(locale, "components-core", "执行选中命令", "Run command"),
            keys: ["Enter"],
            inverted: true,
          },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between py-3 text-sm">
            <span className="text-[var(--tone-ink-secondary)]">{row.label}</span>
            <span className="inline-flex items-center gap-1">
              {row.keys.map((k) => (
                <ToneKbd key={k} inverted={row.inverted}>
                  {k}
                </ToneKbd>
              ))}
            </span>
          </div>
        ))}
      </div>
    ),
    renderThumbnail: (locale) => <KbdThumb locale={locale} />,
  },
  {
    slug: "label",
    name: "Label",
    nameZh: "标签",
    exportName: "ToneLabel",
    category: "core",
    registryItem: "label",
    keywords: ["form", "caption", "required", "field", "标签", "表单标签"],
    code: `import { ToneLabel } from "@/components/ui/label";
import { ToneInput } from "@/components/ui/input";

export function Example() {
  return (
    <div className="w-full max-w-xs space-y-1.5">
      <ToneLabel htmlFor="email" required>Email</ToneLabel>
      <ToneInput id="email" placeholder="zhiyao@tonenote.app" />
    </div>
  );
}`,
    props: [
      {
        name: "required",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "标记必填星号。",
        descriptionEn: "Display required indicator.",
      },
      {
        name: "optionalLabel",
        type: "string",
        descriptionZh: "可选字段提示文案。",
        descriptionEn: "Optional suffix label.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-sm space-y-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <div className="space-y-1.5">
          <ToneLabel htmlFor="demo-label-email" required>
            {resolveLocaleCopy(locale, "components-core", "工作邮箱", "Work email")}
          </ToneLabel>
          <ToneInput locale={locale} id="demo-label-email" defaultValue={ALDER_MEMBERS[0].email} />
        </div>
        <div className="space-y-1.5">
          <ToneLabel
            htmlFor="demo-label-note"
            optionalLabel={resolveLocaleCopy(locale, "components-core", "可选", "Optional")}
          >
            {resolveLocaleCopy(locale, "components-core", "备注说明", "Release note")}
          </ToneLabel>
          <ToneInput
            locale={locale}
            id="demo-label-note"
            placeholder={resolveLocaleCopy(
              locale,
              "components-core",
              "仅团队成员可见",
              "Visible to team members"
            )}
          />
        </div>
      </div>
    ),
    renderThumbnail: (locale) => <LabelThumb locale={locale} />,
  },
  {
    slug: "copy-button",
    name: "Copy Button",
    nameZh: "复制按钮",
    exportName: "ToneCopyButton",
    category: "core",
    registryItem: "copy-button",
    keywords: ["clipboard", "copy", "snippet", "复制", "剪贴板"],
    code: `import { ToneCopyButton } from "@/components/ui/copy-button";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <ToneCopyButton value="npx shadcn@latest add @tone/button" />
      <ToneCopyButton value="tn_live_7d3c" variant="ghost" />
    </div>
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "点击后写入剪贴板的文本。",
        descriptionEn: "Text copied to clipboard.",
      },
      {
        name: "variant",
        type: '"primary" | "secondary" | "ghost" | "destructive" | "link" | "accent"',
        defaultValue: '"secondary"',
        descriptionZh: "按钮语义样式。",
        descriptionEn: "Button semantic variant.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-md space-y-2.5">
        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2">
          <code className="truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
            npx shadcn@latest add @tone/button
          </code>
          <ToneCopyButton
            value="npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json"
            size="sm"
            locale={locale}
          />
        </div>
        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2">
          <code className="truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
            tn_live_7d3c9b4a
          </code>
          <ToneCopyButton value="tn_live_7d3c9b4a" variant="ghost" size="sm" locale={locale} />
        </div>
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5">
        <span className="truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          tonenote.app
        </span>
        <ToneCopyButton value="tonenote.app" size="sm" variant="ghost" locale={locale} />
      </div>
    ),
  },
  {
    slug: "stateful-button",
    name: "Stateful Button",
    nameZh: "多态按钮",
    exportName: "ToneStatefulButton",
    category: "core",
    registryItem: "stateful-button",
    keywords: ["async", "loading", "success", "submit", "状态按钮", "异步"],
    code: `import * as React from "react";
import { ToneStatefulButton } from "@/components/ui/stateful-button";

export function Example() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "success">("idle");
  return (
    <ToneStatefulButton
      status={status}
      idleLabel="Publish"
      loadingLabel="Publishing..."
      successLabel="Published"
      onClick={() => {
        setStatus("loading");
        setTimeout(() => setStatus("success"), 800);
      }}
    />
  );
}`,
    props: [
      {
        name: "status",
        type: '"idle" | "loading" | "success" | "error"',
        defaultValue: '"idle"',
        descriptionZh: "当前异步执行状态。",
        descriptionEn: "Current async button state.",
      },
      {
        name: "variant",
        type: '"primary" | "secondary" | "accent" | "destructive"',
        defaultValue: '"primary"',
        descriptionZh: "按钮语义变体，与 ToneButton / ToneSplitButton 像素齐整。",
        descriptionEn: "Semantic button variant aligned with ToneButton and ToneSplitButton.",
      },
      {
        name: "idleLabel",
        type: "string",
        descriptionZh: "默认状态文案。",
        descriptionEn: "Default idle label.",
      },
    ],
    renderDemo: (locale) => <StatefulButtonDemo locale={locale} />,
    renderThumbnail: (locale) => <StatefulButtonThumb locale={locale} />,
  },
  {
    slug: "toggle",
    name: "Toggle",
    nameZh: "切换按钮",
    exportName: "ToneToggle",
    category: "core",
    registryItem: "toggle",
    keywords: ["pressed", "button", "pin", "format", "切换按钮", "按压"],
    code: `import { ToneToggle } from "@/components/ui/toggle";
import { Pin } from "lucide-react";

export function Example() {
  return (
    <ToneToggle defaultPressed variant="outline">
      <Pin className="h-3.5 w-3.5" />
      Pinned
    </ToneToggle>
  );
}`,
    props: [
      {
        name: "pressed",
        type: "boolean",
        descriptionZh: "受控按下状态。",
        descriptionEn: "Controlled pressed state.",
      },
      {
        name: "variant",
        type: '"default" | "outline"',
        defaultValue: '"default"',
        descriptionZh: "透明宿主（default）或独立描边（outline），按下态统一液态玻璃胶囊。",
        descriptionEn: "Transparent host (default) or bordered (outline) with liquid active pill.",
      },
    ],
    renderDemo: (locale) => <ToggleDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex items-center gap-2">
        <ToneToggle defaultPressed variant="outline" size="sm">
          <Pin className="h-3 w-3" />
          <span>{resolveLocaleCopy(locale, "components-core", "已置顶", "Pinned")}</span>
        </ToneToggle>
        <ToneToggle variant="default" size="sm" ariaLabel="Italic">
          <Italic className="h-3 w-3" />
        </ToneToggle>
      </div>
    ),
  },
  {
    slug: "toggle-group",
    name: "Toggle Group",
    nameZh: "切换按钮组",
    exportName: "ToneToggleGroup",
    category: "core",
    registryItem: "toggle-group",
    keywords: ["segmented", "format", "align", "multiple", "切换组", "排版"],
    code: `import { ToneToggleGroup } from "@/components/ui/toggle-group";
import { AlignLeft, AlignCenter, AlignRight } from "lucide-react";

export function Example() {
  return (
    <ToneToggleGroup
      defaultValue={["left"]}
      items={[
        { value: "left", icon: <AlignLeft className="h-3.5 w-3.5" />, ariaLabel: "Left" },
        { value: "center", icon: <AlignCenter className="h-3.5 w-3.5" />, ariaLabel: "Center" },
        { value: "right", icon: <AlignRight className="h-3.5 w-3.5" />, ariaLabel: "Right" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneToggleGroupOption>",
        descriptionZh: "切换项列表。",
        descriptionEn: "Toggle items definition.",
      },
      {
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "是否允许多选。",
        descriptionEn: "Allow multiple pressed items.",
      },
    ],
    renderDemo: (locale) => <ToggleGroupDemo locale={locale} />,
    renderThumbnail: () => (
      <ToneToggleGroup
        defaultValue={["bold"]}
        size="sm"
        items={[
          { value: "bold", icon: <Bold className="h-3 w-3" />, ariaLabel: "Bold" },
          { value: "italic", icon: <Italic className="h-3 w-3" />, ariaLabel: "Italic" },
          { value: "underline", icon: <Underline className="h-3 w-3" />, ariaLabel: "Underline" },
        ]}
      />
    ),
  },
  {
    slug: "toolbar",
    name: "Toolbar",
    nameZh: "工具栏",
    exportName: "ToneToolbar",
    category: "core",
    registryItem: "toolbar",
    keywords: ["editor", "actions", "bar", "roving", "工具栏", "编辑器"],
    code: `import {
  ToneToolbar,
  ToneToolbarGroup,
  ToneToolbarButton,
  ToneToolbarSeparator,
} from "@/components/ui/toolbar";
import { Bold, Italic, Undo2, Redo2 } from "lucide-react";

export function Example() {
  return (
    <ToneToolbar>
      <ToneToolbarGroup>
        <ToneToolbarButton aria-label="Undo"><Undo2 className="h-3.5 w-3.5" /></ToneToolbarButton>
        <ToneToolbarButton aria-label="Redo"><Redo2 className="h-3.5 w-3.5" /></ToneToolbarButton>
      </ToneToolbarGroup>
      <ToneToolbarSeparator />
      <ToneToolbarGroup>
        <ToneToolbarButton active aria-label="Bold"><Bold className="h-3.5 w-3.5" /></ToneToolbarButton>
        <ToneToolbarButton aria-label="Italic"><Italic className="h-3.5 w-3.5" /></ToneToolbarButton>
      </ToneToolbarGroup>
    </ToneToolbar>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "工具栏布局方向（不透明纸面宿主 + 液态玻璃激活胶囊）。",
        descriptionEn: "Toolbar orientation with opaque paper host and liquid active pills.",
      },
    ],
    renderDemo: (locale) => <ToolbarDemo locale={locale} />,
    renderThumbnail: (locale) => <ToolbarThumb locale={locale} />,
  },
  {
    slug: "aspect-ratio",
    name: "Aspect Ratio",
    nameZh: "宽高比容器",
    exportName: "ToneAspectRatio",
    category: "core",
    registryItem: "aspect-ratio",
    keywords: ["ratio", "media", "video", "16:9", "frame", "宽高比", "比例"],
    code: `import { ToneAspectRatio } from "@/components/ui/aspect-ratio";

export function Example() {
  return (
    <div className="w-full max-w-sm">
      <ToneAspectRatio
        ratio={16 / 9}
        className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]"
      >
        <div className="flex h-full items-center justify-center font-mono text-sm">
          16 : 9
        </div>
      </ToneAspectRatio>
    </div>
  );
}`,
    props: [
      {
        name: "ratio",
        type: "number",
        defaultValue: "16 / 9",
        descriptionZh: "宽与高的比值（如 16/9、4/3、21/9）。",
        descriptionEn: "Width divided by height.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        descriptionZh: "自适应铺满容器的媒体或画布内容。",
        descriptionEn: "Media element filling the aspect frame.",
      },
    ],
    renderDemo: () => <AspectRatioDemo />,
    renderThumbnail: () => <AspectRatioThumb />,
  },
  {
    slug: "scroll-area",
    name: "Scroll Area",
    nameZh: "滚动容器",
    exportName: "ToneScrollArea",
    category: "core",
    registryItem: "scroll-area",
    keywords: ["scrollbar", "overflow", "viewport", "scroll", "滚动条", "滚动区域"],
    code: `import { ToneScrollArea } from "@/components/ui/scroll-area";

export function Example() {
  return (
    <ToneScrollArea className="h-44 w-full max-w-xs rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] p-3">
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className="py-1.5 text-sm">Release v1.{10 - i}.0</div>
      ))}
    </ToneScrollArea>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"vertical" | "horizontal" | "both"',
        defaultValue: '"vertical"',
        descriptionZh: "滚动条方向。",
        descriptionEn: "Scrollable axes.",
      },
      {
        name: "scrollbarVisibility",
        type: '"hover" | "always" | "auto"',
        defaultValue: '"hover"',
        descriptionZh: "滚动条显示时机。",
        descriptionEn: "Scrollbar visibility policy.",
      },
    ],
    renderDemo: (locale) => {
      const releases = [
        {
          ver: "v1.0.4",
          note: resolveLocaleCopy(
            locale,
            "components-core",
            "优化玻璃边缘细节",
            "Refined glass surface edges"
          ),
          tag: "latest",
        },
        {
          ver: "v1.0.3",
          note: resolveLocaleCopy(
            locale,
            "components-core",
            "新增表单字段组件",
            "Added form field helper"
          ),
          tag: "2d",
        },
        {
          ver: "v1.0.2",
          note: resolveLocaleCopy(
            locale,
            "components-core",
            "修复移动端底部弹窗滚动",
            "Fixed mobile sheet scroll"
          ),
          tag: "4d",
        },
        {
          ver: "v1.0.1",
          note: resolveLocaleCopy(
            locale,
            "components-core",
            "统一卡片与按钮圆角",
            "Unified card & button radii"
          ),
          tag: "6d",
        },
        {
          ver: "v1.0.0",
          note: resolveLocaleCopy(
            locale,
            "components-core",
            "全新升级组件交互与键盘导航",
            "Upgraded keyboard navigation"
          ),
          tag: "1w",
        },
        {
          ver: "v11.9.4",
          note: resolveLocaleCopy(
            locale,
            "components-core",
            "新增可选交互提示音",
            "Optional interaction sounds"
          ),
          tag: "2w",
        },
        {
          ver: "v11.9.2",
          note: resolveLocaleCopy(
            locale,
            "components-core",
            "支持长列表流畅滚动",
            "Smooth large table scrolling"
          ),
          tag: "3w",
        },
      ];
      return (
        <div className="w-full max-w-sm overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-sm">
            <span className="font-medium text-[var(--tone-ink)]">
              {resolveLocaleCopy(locale, "components-core", "版本记录", "Changelog")}
            </span>
            <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              7 releases
            </span>
          </div>
          <ToneScrollArea className="h-48 w-full">
            <div className="divide-y divide-[var(--tone-border-subtle)] px-3.5 py-1">
              {releases.map((r) => (
                <div key={r.ver} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                  <div className="min-w-0">
                    <div className="font-mono font-medium text-[var(--tone-ink)]">{r.ver}</div>
                    <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {r.note}
                    </div>
                  </div>
                  <span
                    className={[
                      "shrink-0 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]",
                      r.tag === "latest"
                        ? "text-[var(--tone-accent-ink)]"
                        : "text-[var(--tone-ink-muted)]",
                    ].join(" ")}
                  >
                    {r.tag}
                  </span>
                </div>
              ))}
            </div>
          </ToneScrollArea>
        </div>
      );
    },
    renderThumbnail: (locale) => <ScrollAreaThumb locale={locale} />,
  },
  {
    slug: "animated-icon",
    name: "Animated Icon",
    nameZh: "微动效图标",
    exportName: "ToneAnimatedIcon",
    category: "core",
    registryItem: "icons",
    keywords: ["icon", "svg", "motion", "spring", "lucide", "图标", "动效图标"],
    wideStage: true,
    code: `import { ToneAnimatedIcon } from "@/components/tone/icons";

export function Example() {
  return <ToneAnimatedIcon name="layers" size={20} active />;
}`,
    props: [
      {
        name: "name",
        type: "ToneAnimatedIconName",
        descriptionZh: "内置 24 款微动效图标名称。",
        descriptionEn: "Built-in animated icon identifier.",
      },
      {
        name: "active",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "触发激活态路径动画。",
        descriptionEn: "Trigger active state animation.",
      },
    ],
    renderDemo: (locale) => <AnimatedIconDemo locale={locale} />,
    renderThumbnail: () => <AnimatedIconThumb />,
  },
  {
    slug: "split-button",
    name: "Split Button",
    nameZh: "分段下拉按钮",
    exportName: "ToneSplitButton",
    category: "core",
    registryItem: "split-button",
    keywords: ["button", "dropdown", "actions", "menu", "split", "分段按钮", "下拉操作"],
    code: `import * as React from "react";
import { ToneSplitButton } from "@/components/ui/split-button";

export function Example() {
  const [status, setStatus] = React.useState("idle");
  return (
    <ToneSplitButton
      variant="primary"
      onPrimaryClick={() => setStatus("published")}
      items={[
        { id: "draft", label: "Save as draft", shortcut: "⌘S", onSelect: () => setStatus("draft") },
        { id: "schedule", label: "Schedule release", onSelect: () => setStatus("scheduled") },
        { type: "separator" },
        { id: "discard", label: "Discard draft", destructive: true, onSelect: () => setStatus("discarded") },
      ]}
    >
      {status === "published" ? "Published" : "Publish"}
    </ToneSplitButton>
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneSplitButtonItem>",
        descriptionZh: "右侧菜单动作列表（支持分组、复选、单选与子菜单）。",
        descriptionEn:
          "Dropdown menu items supporting separators, checkboxes, radios, and submenus.",
      },
      {
        name: "onPrimaryClick",
        type: "(e: React.MouseEvent<HTMLButtonElement>) => void",
        descriptionZh: "点击左侧主操作按钮的回调。",
        descriptionEn: "Handler for the primary button segment.",
      },
      {
        name: "variant",
        type: '"primary" | "secondary" | "destructive" | "accent"',
        defaultValue: '"primary"',
        descriptionZh: "语义外观变体。",
        descriptionEn: "Semantic visual variant.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "按钮高度与字号尺寸。",
        descriptionEn: "Control height and typography scale.",
      },
      {
        name: "loading",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "主操作加载态，自动锁定交互。",
        descriptionEn: "Shows loading spinner on the primary action.",
      },
      {
        name: "mobileSheet",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "移动端自动切换为底部抽屉操作列表。",
        descriptionEn: "Fall back to a bottom action sheet on mobile viewports.",
      },
    ],
    renderDemo: (locale) => <SplitButtonDemo locale={locale} />,
    renderThumbnail: (locale) => <SplitButtonThumb locale={locale} />,
  },
  {
    slug: "inline-edit",
    name: "Inline Edit",
    nameZh: "行内编辑",
    exportName: "ToneInlineEdit",
    category: "core",
    registryItem: "inline-edit",
    keywords: ["editable", "rename", "inplace", "text", "click-to-edit", "行内编辑", "原地修改"],
    code: `import * as React from "react";
import { ToneInlineEdit } from "@/components/ui/inline-edit";

export function Example() {
  const [title, setTitle] = React.useState("Q3 Infrastructure Roadmap");
  return (
    <ToneInlineEdit
      value={title}
      size="lg"
      validate={(v) => (v.length < 3 ? "At least 3 characters" : null)}
      onSave={setTitle}
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "受控文本值。",
        descriptionEn: "Controlled text value.",
      },
      {
        name: "onSave",
        type: "(value: string) => void | Promise<void>",
        descriptionZh: "确认提交回调，返回 Promise 时自动显示保存中状态。",
        descriptionEn: "Commit handler; displays saving spinner while async Promise resolves.",
      },
      {
        name: "validate",
        type: "(value: string) => string | null | undefined",
        descriptionZh: "同步校验函数，返回错误文案时阻止提交。",
        descriptionEn: "Validator returning an inline error message to block commit.",
      },
      {
        name: "multiline",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用多行文本域编辑模式（Cmd/Ctrl+Enter 提交）。",
        descriptionEn: "Switch to multi-line textarea mode.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "display"',
        defaultValue: '"md"',
        descriptionZh: "文本字号与留白规格，与静态展示基线对齐。",
        descriptionEn: "Typography and padding scale aligned between display and input.",
      },
      {
        name: "submitOnBlur",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "失焦时是否自动提交更改。",
        descriptionEn: "Commit changes when focus leaves the input.",
      },
    ],
    renderDemo: (locale) => <InlineEditDemo locale={locale} />,
    renderThumbnail: (locale) => <InlineEditThumb locale={locale} />,
  },
  {
    slug: "rating",
    name: "Rating",
    nameZh: "评分",
    exportName: "ToneRating",
    category: "core",
    registryItem: "rating",
    keywords: ["stars", "score", "review", "feedback", "half-star", "评分", "星级"],
    code: `import * as React from "react";
import { ToneRating } from "@/components/ui/rating";

export function Example() {
  const [score, setScore] = React.useState(4.5);
  return (
    <ToneRating
      value={score}
      onChange={setScore}
      allowHalf
      clearable
      showValue
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "number",
        descriptionZh: "受控分值（allowHalf 时支持 0.5 步长）。",
        descriptionEn:
          "Controlled rating value supporting 0.5 increments when allowHalf is enabled.",
      },
      {
        name: "onChange",
        type: "(value: number) => void",
        descriptionZh: "分值变更回调。",
        descriptionEn: "Callback invoked when rating changes.",
      },
      {
        name: "max",
        type: "number",
        defaultValue: "5",
        descriptionZh: "总星数 / 最大分值。",
        descriptionEn: "Maximum rating count.",
      },
      {
        name: "allowHalf",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "允许半星精度选择与键盘步进。",
        descriptionEn: "Enable half-step selection via pointer split and arrow keys.",
      },
      {
        name: "shape",
        type: '"star" | "circle"',
        defaultValue: '"star"',
        descriptionZh: "1.5px 描边几何图形。",
        descriptionEn: "Optical 1.5px geometric glyph shape.",
      },
      {
        name: "tone",
        type: '"default" | "accent" | "warning"',
        defaultValue: '"default"',
        descriptionZh: "填充色调，默认单色墨黑。",
        descriptionEn: "Glyph fill tone; defaults to monochrome ink.",
      },
      {
        name: "showValue",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "在右侧显示等宽分值读数（如 4.5 / 5）。",
        descriptionEn: "Show tabular numeric readout beside glyphs.",
      },
    ],
    renderDemo: (locale) => <RatingDemo locale={locale} />,
    renderThumbnail: (locale) => <RatingThumb locale={locale} />,
  },
  {
    slug: "carousel",
    name: "Carousel",
    nameZh: "轮播画廊",
    exportName: "ToneCarousel",
    category: "core",
    registryItem: "carousel",
    keywords: ["slider", "gallery", "snap", "slides", "swiper", "轮播", "画廊"],
    wideStage: true,
    code: `import { ToneCarousel, ToneCarouselSlide } from "@/components/ui/carousel";

export function Example() {
  return (
    <ToneCarousel loop slidesPerView={1}>
      <ToneCarouselSlide>
        <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] p-6">Slide 01</div>
      </ToneCarouselSlide>
      <ToneCarouselSlide>
        <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] p-6">Slide 02</div>
      </ToneCarouselSlide>
    </ToneCarousel>
  );
}`,
    props: [
      {
        name: "index",
        type: "number",
        descriptionZh: "受控当前幻灯片索引（从 0 开始）。",
        descriptionEn: "Controlled zero-based slide index.",
      },
      {
        name: "onIndexChange",
        type: "(index: number) => void",
        descriptionZh: "切换帧时的索引回调。",
        descriptionEn: "Callback fired when the active slide changes.",
      },
      {
        name: "slidesPerView",
        type: "number",
        defaultValue: "1",
        descriptionZh: "视口内同时可见的帧数。",
        descriptionEn: "Number of slides visible per viewport width.",
      },
      {
        name: "loop",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "是否首尾循环切换。",
        descriptionEn: "Wrap around between first and last slide.",
      },
      {
        name: "autoPlay",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "自动轮播（悬停、聚焦或减弱动态时自动暂停）。",
        descriptionEn: "Auto-advance slides, pausing on hover, focus, or reduced motion.",
      },
      {
        name: "indicatorsPlacement",
        type: '"below" | "overlay"',
        defaultValue: '"below"',
        descriptionZh: "页码指示点置于轨道下方或浮于底部玻璃胶囊。",
        descriptionEn: "Render indicator dots below the track or as an overlay glass capsule.",
      },
    ],
    renderDemo: (locale) => <CarouselDemo locale={locale} />,
    renderThumbnail: (locale) => <CarouselThumb locale={locale} />,
  },
  {
    slug: "audio-player",
    name: "Audio Player",
    nameZh: "音频波形播放器",
    exportName: "ToneAudioPlayer",
    category: "core",
    registryItem: "audio-player",
    keywords: [
      "audio",
      "voice",
      "waveform",
      "podcast",
      "media",
      "player",
      "音频",
      "语音",
      "波形",
      "播放器",
    ],
    code: `import { ToneAudioPlayer } from "@/components/ui/audio-player";

export function Example() {
  return (
    <ToneAudioPlayer
      title="Architecture Sync · Q4"
      subtitle="Voice memo · 48 kHz"
      duration={94}
    />
  );
}`,
    props: [
      {
        name: "src",
        type: "string",
        descriptionZh: "音频源地址；省略时进入确定性波形演示时钟模式。",
        descriptionEn: "Audio source URL; runs a deterministic preview clock when omitted.",
      },
      {
        name: "title",
        type: "React.ReactNode",
        descriptionZh: "音轨标题（标准尺寸展示）。",
        descriptionEn: "Track title shown in standard size.",
      },
      {
        name: "peaks",
        type: "readonly number[]",
        descriptionZh: "归一化波形柱振幅数组（范围 0.12–1）。",
        descriptionEn: "Normalized waveform bar amplitudes in [0.12, 1].",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"md"',
        descriptionZh: "紧凑行内胶囊或标准卡片形态。",
        descriptionEn: "Compact inline bar or standard card layout.",
      },
      {
        name: "tone",
        type: '"primary" | "accent"',
        defaultValue: '"primary"',
        descriptionZh: "播放按钮与已播放波形的语义色调。",
        descriptionEn: "Semantic tint for play button and elapsed waveform.",
      },
      {
        name: "playbackRates",
        type: "readonly number[]",
        defaultValue: "[1, 1.25, 1.5, 2]",
        descriptionZh: "倍速按钮循环切换的倍速档位。",
        descriptionEn: "Playback speeds cycled by the speed button.",
      },
    ],
    renderDemo: (locale) => (
      <div className="flex w-full max-w-md flex-col gap-3">
        <ToneAudioPlayer
          locale={locale}
          title={resolveLocaleCopy(
            locale,
            "components-core",
            "设计评审语音纪要",
            "Design Review Memo"
          )}
          subtitle={resolveLocaleCopy(
            locale,
            "components-core",
            "林知遥 · 48 kHz",
            "Zhiyao Lin · 48 kHz"
          )}
          duration={94}
        />
        <ToneAudioPlayer locale={locale} size="sm" tone="accent" duration={42} />
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="w-56">
        <ToneAudioPlayer locale={locale} size="sm" duration={64} playbackRates={[1]} />
      </div>
    ),
  },
  {
    slug: "mark",
    name: "Brand Mark",
    nameZh: "品牌标识",
    exportName: "ToneMark",
    category: "core",
    registryItem: "mark",
    keywords: ["brand", "logo", "mark", "seal", "dot", "status", "品牌标识", "徽标", "状态点"],
    code: `import { ToneMark, ToneSealDot } from "@/components/ui/mark";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <ToneMark variant="surface" className="h-8 w-8" />
      <ToneMark variant="mono" className="h-8 w-8" />
      <ToneSealDot tone="success" />
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"surface" | "mono"',
        defaultValue: '"surface"',
        descriptionZh: "标识渲染模式（无边框纸面或单色反相 squircle 容器）。",
        descriptionEn: "Surface mark or inverted monochrome squircle container.",
      },
      {
        name: "tone",
        type: '"neutral" | "accent" | "info" | "success" | "warning" | "destructive" | "ai"',
        defaultValue: '"accent"',
        descriptionZh: "`ToneSealDot` 的 7 种语义状态色调。",
        descriptionEn: "Semantic status tone for `ToneSealDot`.",
      },
    ],
    renderDemo: (locale) => (
      <div className="flex flex-wrap items-center justify-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <ToneMark variant="surface" className="h-10 w-10" />
          <span className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            surface
          </span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <ToneMark variant="mono" className="h-10 w-10" />
          <span className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            mono
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2">
          {(["neutral", "accent", "info", "success", "warning", "destructive", "ai"] as const).map(
            (tone) => (
              <ToneSealDot key={tone} tone={tone} />
            )
          )}
          <span className="ms-1 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {resolveLocaleCopy(locale, "components-core", "状态点", "SealDot")}
          </span>
        </div>
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex items-center gap-3.5">
        <ToneMark variant="surface" className="h-8 w-8" />
        <ToneMark variant="mono" className="h-8 w-8" />
        <div className="flex items-center gap-1.5">
          <ToneSealDot tone="success" />
          <ToneSealDot tone="warning" />
          <ToneSealDot tone="destructive" />
        </div>
      </div>
    ),
  },
  {
    slug: "hover-highlight",
    name: "Hover Highlight",
    nameZh: "滑移高亮列表",
    exportName: "ToneHoverHighlight",
    category: "core",
    registryItem: "hover-highlight",
    keywords: ["hover", "glide", "layoutId", "list", "highlight", "滑移高亮", "悬停背景"],
    code: `import { ToneHoverHighlight } from "@/components/ui/hover-highlight";

export function Example() {
  return (
    <ToneHoverHighlight
      activeId="overview"
      items={[
        { id: "overview", label: "Overview", meta: "⌘1" },
        { id: "tokens", label: "Tokens", meta: "⌘2" },
        { id: "components", label: "Components", meta: "⌘3" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<{ id: string; label: ReactNode; meta?: ReactNode; icon?: ReactNode }>",
        descriptionZh: "列表或导航项配置集合。",
        descriptionEn: "Interactive list or navigation items.",
      },
      {
        name: "activeId",
        type: "string",
        descriptionZh: "当前激活项 ID。",
        descriptionEn: "Currently active item ID.",
      },
      {
        name: "orientation",
        type: '"vertical" | "horizontal"',
        defaultValue: '"vertical"',
        descriptionZh: "排列方向。",
        descriptionEn: "Layout orientation.",
      },
    ],
    renderDemo: (locale) => <HoverHighlightDemo locale={locale} />,
    renderThumbnail: (locale) => <HoverHighlightThumb locale={locale} />,
  },
  {
    slug: "morph-card",
    name: "Morph Card",
    nameZh: "形变卡片",
    exportName: "ToneMorphCard",
    category: "core",
    registryItem: "morph-card",
    keywords: ["morph", "shared-element", "card", "dialog", "motion", "形变卡片", "共享元素"],
    code: `import { ToneMorphCard } from "@/components/ui/morph-card";

export function Example() {
  return (
    <ToneMorphCard
      id="release-v1"
      title="v1.3 Release Notes"
      meta="12 updates"
      summary={<p>Unified optical tokens and keyboard polish.</p>}
      detail={<p>Full changelog and migration guide inside.</p>}
    />
  );
}`,
    props: [
      {
        name: "id",
        type: "string",
        descriptionZh: "共享元素转场的唯一标识。",
        descriptionEn: "Unique identifier for shared-element morphing.",
      },
      {
        name: "maxWidth",
        type: '"sm" | "md" | "lg" | "xl"',
        defaultValue: '"md"',
        descriptionZh: "展开后弹窗的最大宽度预设。",
        descriptionEn: "Maximum width of the expanded dialog.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-sm">
        <ToneMorphCard
          id="morph-demo-card"
          locale={locale}
          title={resolveLocaleCopy(locale, "components-core", "设计令牌审计", "Token Audit")}
          meta={resolveLocaleCopy(locale, "components-core", "今日更新", "Updated today")}
          badge={
            <ToneBadge tone="success">
              {resolveLocaleCopy(locale, "components-core", "通过", "Pass")}
            </ToneBadge>
          }
          summary={
            <p className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
              {resolveLocaleCopy(
                locale,
                "components-core",
                "点击卡片平滑展开详情，比例差异大时自动切换为无拉伸裁切过渡。",
                "Click to expand cleanly; automatically switches to clip morph when aspect ratio diverges."
              )}
            </p>
          }
          detail={
            <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
              {resolveLocaleCopy(
                locale,
                "components-core",
                "所有语义颜色、圆角、阴影与微动效参数统一由单一 schema 派生，确保明暗双模一致性。",
                "All semantic colors, radii, elevation, and motion tokens derive from a single schema for strict light/dark parity."
              )}
            </p>
          }
        />
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="w-48 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-start">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {resolveLocaleCopy(locale, "components-core", "令牌审计", "Token Audit")}
          </span>
          <ToneSealDot tone="success" />
        </div>
        <p className="mt-1 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {resolveLocaleCopy(locale, "components-core", "点击展开详情", "Click to expand")}
        </p>
      </div>
    ),
  },
  {
    slug: "motion-root",
    name: "Motion Root",
    nameZh: "动效根容器",
    exportName: "ToneMotionRoot",
    category: "core",
    registryItem: "motion-root",
    keywords: ["motion", "reduced-motion", "config", "a11y", "动效根容器", "动效配置"],
    code: `import { ToneMotionRoot } from "@/components/ui/motion-root";

export function App() {
  return (
    <ToneMotionRoot>
      <main>...</main>
    </ToneMotionRoot>
  );
}`,
    props: [
      {
        name: "children",
        type: "ReactNode",
        descriptionZh: "受三态动效降级策略（normal / reduced / instant）保护的子树。",
        descriptionEn: "Subtree governed by Tone three-state motion degradation.",
      },
    ],
    renderDemo: (locale) => <MotionRootDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
        <ToneSealDot tone="accent" />
        <span>{resolveLocaleCopy(locale, "components-core", "三态动效", "MotionRoot")}</span>
      </div>
    ),
  },
  {
    slug: "presence",
    name: "Presence & Collapse",
    nameZh: "进退场容器",
    exportName: "TonePresence",
    category: "core",
    registryItem: "presence",
    keywords: ["presence", "collapse", "animate", "enter", "exit", "reveal", "进退场", "折叠动画"],
    code: `import { ToneCollapse, TonePresence } from "@/components/ui/presence";

export function Example({ open }: { open: boolean }) {
  return (
    <ToneCollapse open={open}>
      <div className="p-3">Zero-reflow grid collapse</div>
    </ToneCollapse>
  );
}`,
    props: [
      {
        name: "show",
        type: "boolean",
        descriptionZh: "控制 `TonePresence` 显示或退场。",
        descriptionEn: "Controls visibility for `TonePresence`.",
      },
      {
        name: "variant",
        type: '"fade-scale" | "slide-up" | "slide-down" | "collapse" | "pop"',
        defaultValue: '"fade-scale"',
        descriptionZh: "进退场过渡预设。",
        descriptionEn: "Enter/exit transition preset.",
      },
      {
        name: "open",
        type: "boolean",
        descriptionZh: "控制 `ToneCollapse` 零重排展开/收起。",
        descriptionEn: "Controls `ToneCollapse` expansion state.",
      },
    ],
    renderDemo: (locale) => <PresenceDemo locale={locale} />,
    renderThumbnail: (locale) => <PresenceThumb locale={locale} />,
  },
  {
    slug: "sound",
    name: "Sound Provider",
    nameZh: "微声效反馈",
    exportName: "ToneSoundProvider",
    category: "core",
    registryItem: "sound",
    keywords: ["sound", "audio", "acoustic", "tick", "feedback", "微声效", "音效", "触感声音"],
    code: `import { ToneSoundProvider, useToneSound } from "@/components/ui/sound";

function Trigger() {
  const { play } = useToneSound();
  return <button onClick={() => play("tick")}>Play cue</button>;
}

export function Example() {
  return (
    <ToneSoundProvider defaultEnabled={false}>
      <Trigger />
    </ToneSoundProvider>
  );
}`,
    props: [
      {
        name: "defaultEnabled",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "默认关闭（严格 opt-in 微声效策略）。",
        descriptionEn: "Opt-in default state (`false`).",
      },
      {
        name: "enabled",
        type: "boolean",
        descriptionZh: "受控开关状态。",
        descriptionEn: "Controlled enabled state.",
      },
      {
        name: "onEnabledChange",
        type: "(enabled: boolean) => void",
        descriptionZh: "声效开关变更回调。",
        descriptionEn: "Callback fired when enabled state changes.",
      },
    ],
    renderDemo: (locale) => <SoundDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
        <Volume2 className="size-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.5} />
        <span>
          {resolveLocaleCopy(locale, "components-core", "微声效 · Opt-in", "Sound · Opt-in")}
        </span>
      </div>
    ),
  },
  {
    slug: "density-toggle",
    name: "Density Toggle",
    nameZh: "密度切换",
    exportName: "ToneDensityToggle",
    category: "core",
    registryItem: "density-toggle",
    keywords: ["density", "compact", "spacious", "toggle", "密度切换", "紧凑", "舒展"],
    code: `import * as React from "react";
import { ToneDensityToggle, type ToneDensity } from "@/components/ui/density-toggle";

export function Example() {
  const [density, setDensity] = React.useState<ToneDensity>("default");
  return <ToneDensityToggle density={density} onChange={setDensity} />;
}`,
    props: [
      {
        name: "density",
        type: '"compact" | "default" | "spacious"',
        descriptionZh: "当前界面密度档位。",
        descriptionEn: "Current interface density step.",
      },
      {
        name: "onChange",
        type: "(d: ToneDensity) => void",
        descriptionZh: "切换密度档位回调。",
        descriptionEn: "Callback when density changes.",
      },
      {
        name: "showSpacious",
        type: "boolean",
        descriptionZh: "是否展示「舒展」档位。",
        descriptionEn: "Whether to include the spacious option.",
      },
    ],
    renderDemo: (locale) => <DensityToggleDemo locale={locale} />,
    renderThumbnail: (locale) => <DensityToggleDemo locale={locale} />,
  },
  {
    slug: "font-size-control",
    name: "Font Size Control",
    nameZh: "字号调节",
    exportName: "ToneFontSizeControl",
    category: "core",
    registryItem: "font-size-control",
    keywords: ["font", "size", "typography", "scale", "字号调节", "字体大小"],
    code: `import * as React from "react";
import { ToneFontSizeControl, type ToneFontSizeStep } from "@/components/ui/font-size-control";

export function Example() {
  const [size, setSize] = React.useState<ToneFontSizeStep>(14);
  return <ToneFontSizeControl size={size} onChange={setSize} />;
}`,
    props: [
      {
        name: "size",
        type: "13 | 14 | 15 | 16",
        descriptionZh: "当前基准字号档位（像素）。",
        descriptionEn: "Active base font size step in px.",
      },
      {
        name: "onChange",
        type: "(size: 13 | 14 | 15 | 16) => void",
        descriptionZh: "字号档位变更回调。",
        descriptionEn: "Callback when font size step changes.",
      },
    ],
    renderDemo: (locale) => <FontSizeControlDemo locale={locale} />,
    renderThumbnail: (locale) => <FontSizeControlDemo locale={locale} compact />,
  },
];

function HoverHighlightDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [activeId, setActiveId] = React.useState("overview");
  return (
    <div className="w-full max-w-xs rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
      <ToneHoverHighlight
        activeId={activeId}
        onSelect={setActiveId}
        items={[
          { id: "overview", label: t("总览", "Overview"), meta: "⌘1" },
          { id: "tokens", label: t("设计令牌", "Tokens"), meta: "⌘2" },
          { id: "components", label: t("组件库", "Components"), meta: "⌘3" },
          { id: "audit", label: t("规范校验", "Audit"), meta: "⌘4" },
        ]}
      />
    </div>
  );
}

function HoverHighlightThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [activeId, setActiveId] = React.useState("tokens");
  return (
    <div className="w-44 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5">
      <ToneHoverHighlight
        activeId={activeId}
        onSelect={setActiveId}
        items={[
          { id: "overview", label: t("总览", "Overview") },
          { id: "tokens", label: t("令牌", "Tokens") },
          { id: "audit", label: t("校验", "Audit") },
        ]}
      />
    </div>
  );
}

function MotionRootDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [mode, setMode] = React.useState<"normal" | "reduced" | "instant">("normal");
  return (
    <ToneMotionRoot>
      <div className="flex w-full max-w-sm flex-col items-center gap-3">
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          ariaLabel={t("动效档位", "Motion tier")}
          value={mode}
          onChange={setMode}
          options={[
            { value: "normal", label: t("标准", "Normal") },
            { value: "reduced", label: t("减弱", "Reduced") },
            { value: "instant", label: t("瞬时", "Instant") },
          ]}
        />
        <p className="text-center font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          data-tone-motion=&quot;{mode}&quot;
        </p>
      </div>
    </ToneMotionRoot>
  );
}

function PresenceDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [open, setOpen] = React.useState(true);
  const [variant, setVariant] = React.useState<"fade-scale" | "slide-up" | "collapse" | "pop">(
    "fade-scale"
  );
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          ariaLabel={t("进退场预设", "Presence variant")}
          value={variant}
          onChange={setVariant}
          options={[
            { value: "fade-scale", label: "fade-scale" },
            { value: "slide-up", label: "slide-up" },
            { value: "collapse", label: "collapse" },
            { value: "pop", label: "pop" },
          ]}
        />
        <ToneButton size="sm" variant="secondary" onClick={() => setOpen((v) => !v)}>
          {open ? t("收起", "Hide") : t("展开", "Show")}
        </ToneButton>
      </div>
      <div className="min-h-[64px] w-full">
        <TonePresence show={open} variant={variant}>
          <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3 text-center text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
            {t("零重排进退场容器内容", "Zero-reflow animated presence surface")}
          </div>
        </TonePresence>
      </div>
    </div>
  );
}

function PresenceThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [open, setOpen] = React.useState(true);
  return (
    <div className="flex w-44 flex-col gap-2">
      <ToneButton size="sm" variant="secondary" onClick={() => setOpen((v) => !v)}>
        {open ? t("收起", "Hide") : t("展开", "Show")}
      </ToneButton>
      <ToneCollapse open={open}>
        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-center text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          ToneCollapse
        </div>
      </ToneCollapse>
    </div>
  );
}

function SoundInner({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const { enabled, toggle, play } = useToneSound();
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <ToneButton size="sm" variant={enabled ? "primary" : "secondary"} onClick={toggle}>
        {enabled ? (
          <Volume2 className="size-3.5" strokeWidth={1.5} />
        ) : (
          <VolumeX className="size-3.5" strokeWidth={1.5} />
        )}
        <span>{enabled ? t("微声效已开启", "Sound on") : t("开启微声效", "Enable sound")}</span>
      </ToneButton>
      <ToneButton
        size="sm"
        variant="secondary"
        onClick={() => {
          play("tick", { force: true });
        }}
      >
        {t("试听 tick", "Play tick")}
      </ToneButton>
    </div>
  );
}

function SoundDemo({ locale }: { locale: Locale }) {
  return (
    <ToneSoundProvider defaultEnabled={false}>
      <SoundInner locale={locale} />
    </ToneSoundProvider>
  );
}

function DensityToggleDemo({ locale }: { locale: Locale }) {
  const [density, setDensity] = React.useState<ToneDensity>("default");
  return <ToneDensityToggle density={density} onChange={setDensity} locale={locale} />;
}

function FontSizeControlDemo({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const [size, setSize] = React.useState<ToneFontSizeStep>(14);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <ToneFontSizeControl size={size} onChange={setSize} locale={locale} />
      {compact ? null : (
        <p
          style={{ fontSize: `${size}px` }}
          className="text-[var(--tone-ink-secondary)] transition-[font-size] duration-[var(--tone-dur-micro)]"
        >
          {resolveLocaleCopy(
            locale,
            "components-core",
            "清风明月 · 正文字号预览",
            "Typography scale preview"
          )}
        </p>
      )}
    </div>
  );
}
