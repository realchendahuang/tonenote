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
import { ToneInlineEdit } from "@registry/systems/brands/tone/modules/ui/inline-edit";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import { ToneLabel } from "@registry/systems/brands/tone/modules/ui/label";
import {
  ToneRating,
  type ToneRatingShape,
  type ToneRatingTone,
} from "@registry/systems/brands/tone/modules/ui/rating";
import { ToneScrollArea } from "@registry/systems/brands/tone/modules/ui/scroll-area";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSeparator } from "@registry/systems/brands/tone/modules/ui/separator";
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
  Bell,
  Bold,
  Bookmark,
  CalendarClock,
  ChevronDown,
  ChevronLeft,
  CloudSun,
  Crosshair,
  FileEdit,
  Heart,
  Italic,
  Link2,
  MoreHorizontal,
  Navigation,
  Pause,
  Pencil,
  Pin,
  Play,
  Redo2,
  Send,
  Wrench,
  Shield,
  Trash2,
  Underline,
  Undo2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import { ALDER_BRAND, ALDER_MEMBERS } from "./demo-universe";
import type { ComponentDocEntry } from "./types";

function ButtonDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [playing, setPlaying] = React.useState(false);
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
    <div className="flex w-full max-w-xl flex-col items-center gap-6 py-2">
      <ToneButton
        variant="primary"
        size="lg"
        onClick={() => setPlaying((prev) => !prev)}
        className="px-6 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        <span>{playing ? t("暂停", "Pause") : t("播放", "Play")}</span>
      </ToneButton>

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
          {loading ? t("发布中", "Shipping") : t("加载态", "Loading")}
        </ToneButton>
      </div>
    </div>
  );
}

function ButtonGroupDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-core", locale);
  const [lastAction, setLastAction] = React.useState<string>("archive");
  return (
    <div className="flex flex-col items-center gap-4 py-4">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <ToneButton
          variant="secondary"
          size="icon"
          aria-label={t("返回", "Back")}
          onClick={() => setLastAction("back")}
        >
          <ChevronLeft className="h-4 w-4" />
        </ToneButton>

        <ToneButtonGroup attached>
          <ToneButton
            variant="ghost"
            aria-pressed={lastAction === "archive"}
            onClick={() => setLastAction("archive")}
          >
            {t("归档", "Archive")}
          </ToneButton>
          <ToneButton
            variant="ghost"
            aria-pressed={lastAction === "report"}
            onClick={() => setLastAction("report")}
          >
            {t("举报", "Report")}
          </ToneButton>
        </ToneButtonGroup>

        <ToneButton
          variant="secondary"
          size="icon"
          aria-label={t("更多操作", "More actions")}
          onClick={() => setLastAction("more")}
        >
          <MoreHorizontal className="h-4 w-4" />
        </ToneButton>
      </div>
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
  return (
    <div className="flex w-full max-w-[480px] items-stretch justify-center gap-4 py-4">
      <ToneCard
        variant="default"
        className="flex w-[176px] shrink-0 flex-col justify-between p-4 text-left"
      >
        <div>
          <div className="flex items-center justify-between gap-1 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            <span className="inline-flex items-center gap-1">
              <span>{t("格尔木 B3", "Golmud B3")}</span>
              <Navigation className="h-3 w-3 fill-current opacity-80" />
            </span>
            <ToneBadge tone="neutral">default</ToneBadge>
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
        className="flex min-w-0 flex-1 flex-col justify-between p-4 text-left"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
              {t("星期二", "Tuesday")}
            </span>
            <ToneBadge tone="neutral">subtle</ToneBadge>
          </div>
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
                {t("调频策略评审", "Frequency policy review")}
              </div>
              <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t("09:40 · 青海调度室", "09:40 · Qinghai Ops")}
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
                {t("B3 逆变器固件窗口", "B3 firmware window")}
              </div>
              <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                14:15 · #grid-ops
              </div>
            </div>
          </div>
        </div>
      </ToneCard>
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
        <span className="ml-2.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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
    sparkles: true,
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
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setLoading(false);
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

      <div className="flex flex-col items-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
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
              onSelect: () => {},
            },
            {
              id: "schedule",
              label: t("定时发布", "Schedule release"),
              description: t("明日 09:00 UTC+8", "Tomorrow 09:00 UTC"),
              icon: <CalendarClock className="h-3.5 w-3.5" />,
              onSelect: () => {},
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
              onSelect: () => {},
            },
          ]}
        >
          <Send className="h-3.5 w-3.5" />
          <span>{t("立即发布", "Publish")}</span>
        </ToneSplitButton>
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
                <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {plate.code}
                </span>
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
        descriptionEn: "Six canonical semantic button variants.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "icon" | "icon-sm" | "icon-lg"',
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
    ],
    renderDemo: (locale) => <ButtonDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex max-w-[240px] flex-wrap items-center justify-center gap-1.5">
        <ToneButton variant="primary" size="sm">
          {resolveLocaleCopy(locale, "components-core", "主按钮", "Primary")}
        </ToneButton>
        <ToneButton variant="secondary" size="sm">
          {resolveLocaleCopy(locale, "components-core", "次级", "Secondary")}
        </ToneButton>
        <ToneButton variant="ghost" size="sm">
          {resolveLocaleCopy(locale, "components-core", "幽灵", "Ghost")}
        </ToneButton>
        <ToneButton variant="destructive" size="sm">
          {resolveLocaleCopy(locale, "components-core", "危险", "Destructive")}
        </ToneButton>
      </div>
    ),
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
    renderThumbnail: (locale) => (
      <ToneButtonGroup attached>
        <ToneButton variant="ghost" aria-pressed size="sm">
          {resolveLocaleCopy(locale, "components-core", "归档", "Archive")}
        </ToneButton>
        <ToneButton variant="ghost" size="sm">
          {resolveLocaleCopy(locale, "components-core", "举报", "Report")}
        </ToneButton>
      </ToneButtonGroup>
    ),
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
    renderThumbnail: (locale) => (
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneBadge tone="success">
          {resolveLocaleCopy(locale, "components-core", "正常", "Active")}
        </ToneBadge>
        <ToneBadge tone="warning">
          {resolveLocaleCopy(locale, "components-core", "待处理", "Pending")}
        </ToneBadge>
        <ToneBadge tone="neutral">v1.0</ToneBadge>
      </div>
    ),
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
    renderThumbnail: (locale) => (
      <div className="w-44 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-left">
        <div className="flex items-center justify-between">
          <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            {resolveLocaleCopy(locale, "components-core", "存储配额", "Quota")}
          </span>
          <ToneBadge tone="success">
            {resolveLocaleCopy(locale, "components-core", "正常", "OK")}
          </ToneBadge>
        </div>
        <div className="mt-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          14.2 / 50 GB
        </div>
      </div>
    ),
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
      <div className="font-medium">Alder Grid</div>
      <ToneSeparator />
      <div className="flex h-5 items-center gap-3 text-[14px]">
        <span>Sites</span>
        <ToneSeparator orientation="vertical" />
        <span>Telemetry</span>
        <ToneSeparator orientation="vertical" />
        <span>Reports</span>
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
          <span>{resolveLocaleCopy(locale, "components-core", "场站", "Sites")}</span>
          <ToneSeparator orientation="vertical" />
          <span>{resolveLocaleCopy(locale, "components-core", "遥测", "Telemetry")}</span>
          <ToneSeparator orientation="vertical" />
          <span>{resolveLocaleCopy(locale, "components-core", "季报", "Reports")}</span>
        </div>
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="font-semibold text-[var(--tone-ink)]">
          {resolveLocaleCopy(locale, "components-meta", ALDER_BRAND.zh, ALDER_BRAND.en)}
        </div>
        <ToneSeparator className="my-2" />
        <div className="flex h-4 items-center gap-2 text-[var(--tone-ink-muted)]">
          <span>{resolveLocaleCopy(locale, "components-core", "场站", "Sites")}</span>
          <ToneSeparator orientation="vertical" />
          <span>{resolveLocaleCopy(locale, "components-core", "遥测", "Feed")}</span>
          <ToneSeparator orientation="vertical" />
          <span>{resolveLocaleCopy(locale, "components-core", "告警", "Ops")}</span>
        </div>
      </div>
    ),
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
    renderThumbnail: (locale) => (
      <div className="w-44 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">
            {resolveLocaleCopy(locale, "components-core", "搜索", "Search")}
          </span>
          <span className="inline-flex gap-0.5">
            <ToneKbd>⌘</ToneKbd>
            <ToneKbd>K</ToneKbd>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">
            {resolveLocaleCopy(locale, "components-core", "提交", "Submit")}
          </span>
          <ToneKbd inverted>↵</ToneKbd>
        </div>
      </div>
    ),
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
      <ToneInput id="email" placeholder="zhiyao@aldergrid.org" />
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
    renderThumbnail: (locale) => (
      <div className="w-48 space-y-1.5 text-left">
        <ToneLabel required>
          {resolveLocaleCopy(locale, "components-core", "工作邮箱", "Work email")}
        </ToneLabel>
        <ToneInput locale={locale} size="sm" defaultValue={ALDER_MEMBERS[0].email} readOnly />
      </div>
    ),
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
      <ToneCopyButton value="ag_live_7d3c" variant="ghost" />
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
            ag_live_7d3c9b4a
          </code>
          <ToneCopyButton value="ag_live_7d3c9b4a" variant="ghost" size="sm" locale={locale} />
        </div>
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5">
        <span className="truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          aldergrid.org
        </span>
        <ToneCopyButton value="aldergrid.org" size="sm" variant="ghost" locale={locale} />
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
    renderThumbnail: (locale) => (
      <div className="flex items-center gap-2">
        <ToneStatefulButton
          locale={locale}
          size="sm"
          status="idle"
          idleLabel={resolveLocaleCopy(locale, "components-core", "发布", "Publish")}
        />
        <ToneStatefulButton
          locale={locale}
          size="sm"
          status="success"
          idleLabel={resolveLocaleCopy(locale, "components-core", "发布", "Publish")}
          successLabel={resolveLocaleCopy(locale, "components-core", "已上线", "Shipped")}
        />
      </div>
    ),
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
    renderThumbnail: () => (
      <ToneToolbar>
        <ToneToolbarGroup>
          <ToneToolbarButton aria-label="Undo">
            <Undo2 className="h-3 w-3" />
          </ToneToolbarButton>
          <ToneToolbarButton active aria-label="Bold">
            <Bold className="h-3 w-3" />
          </ToneToolbarButton>
          <ToneToolbarButton aria-label="Italic">
            <Italic className="h-3 w-3" />
          </ToneToolbarButton>
          <ToneToolbarButton aria-label="Link">
            <Link2 className="h-3 w-3" />
          </ToneToolbarButton>
        </ToneToolbarGroup>
      </ToneToolbar>
    ),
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
    renderThumbnail: () => (
      <div className="tone-precision-grid relative flex h-20 w-36 items-center justify-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <svg
          viewBox="0 0 144 80"
          className="absolute inset-0 h-full w-full text-[var(--tone-border-strong)]"
          aria-hidden="true"
        >
          <line x1="0" y1="0" x2="144" y2="80" stroke="currentColor" strokeWidth="0.75" />
          <line x1="144" y1="0" x2="0" y2="80" stroke="currentColor" strokeWidth="0.75" />
        </svg>
        <span className="relative z-10 rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          16 : 9
        </span>
      </div>
    ),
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
    renderThumbnail: (locale) => (
      <div className="relative h-[88px] w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] leading-snug">
        <div className="flex justify-between py-0.5 text-[var(--tone-ink)]">
          <span>v1.0.4</span>
          <span className="text-[var(--tone-accent-ink)]">
            {resolveLocaleCopy(locale, "components-core", "最新", "latest")}
          </span>
        </div>
        <div className="flex justify-between py-0.5 text-[var(--tone-ink-muted)]">
          <span>v1.0.3</span>
          <span>{resolveLocaleCopy(locale, "components-core", "2天前", "2d")}</span>
        </div>
        <div className="flex justify-between py-0.5 text-[var(--tone-ink-muted)]">
          <span>v1.0.2</span>
          <span>{resolveLocaleCopy(locale, "components-core", "4天前", "4d")}</span>
        </div>
        <span className="absolute top-2 right-1 h-8 w-1 rounded-full bg-[var(--tone-border-strong)]" />
      </div>
    ),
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
    code: `import { ToneAnimatedIcon, TONE_ANIMATED_ICONS } from "@/components/tone/icons";

export function Example() {
  return <ToneAnimatedIcon name="sparkles" size={20} active />;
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
    renderThumbnail: () => (
      <div className="grid grid-cols-4 gap-2">
        {(["bell", "sparkles", "heart", "zap"] as const).map((name) => (
          <span
            key={name}
            className="flex h-9 w-9 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]"
          >
            <ToneAnimatedIcon name={name} size={15} active={name === "sparkles"} />
          </span>
        ))}
      </div>
    ),
  },
  {
    slug: "split-button",
    name: "Split Button",
    nameZh: "分段下拉按钮",
    exportName: "ToneSplitButton",
    category: "core",
    registryItem: "split-button",
    keywords: ["button", "dropdown", "actions", "menu", "split", "分段按钮", "下拉操作"],
    code: `import { ToneSplitButton } from "@/components/ui/split-button";

export function Example() {
  return (
    <ToneSplitButton
      variant="primary"
      onPrimaryClick={() => console.log("publish")}
      items={[
        { id: "draft", label: "Save as draft", shortcut: "⌘S" },
        { id: "schedule", label: "Schedule release" },
        { type: "separator" },
        { id: "discard", label: "Discard draft", destructive: true },
      ]}
    >
      Publish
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
    renderThumbnail: (locale) => (
      <div className="inline-flex h-9 items-stretch overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]">
        <span className="inline-flex items-center px-3 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium">
          {resolveLocaleCopy(locale, "components-core", "立即发布", "Publish")}
        </span>
        <span className="w-px bg-current opacity-25" />
        <span className="inline-flex w-8 items-center justify-center">
          <ChevronDown className="h-3.5 w-3.5" />
        </span>
      </div>
    ),
  },
  {
    slug: "inline-edit",
    name: "Inline Edit",
    nameZh: "行内编辑",
    exportName: "ToneInlineEdit",
    category: "core",
    registryItem: "inline-edit",
    keywords: ["editable", "rename", "inplace", "text", "click-to-edit", "行内编辑", "原地修改"],
    code: `import { ToneInlineEdit } from "@/components/ui/inline-edit";

export function Example() {
  return (
    <ToneInlineEdit
      defaultValue="Q3 Infrastructure Roadmap"
      size="lg"
      validate={(v) => (v.length < 3 ? "At least 3 characters" : null)}
      onSave={(next) => console.log("saved:", next)}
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
    renderThumbnail: (locale) => (
      <div className="flex w-44 items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-left">
        <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {resolveLocaleCopy(locale, "components-core", "Q3 路线图", "Q3 Roadmap")}
        </span>
        <Pencil className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
      </div>
    ),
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
    renderThumbnail: (locale) => (
      <div className="flex items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
        <ToneRating locale={locale} value={4.5} allowHalf readOnly size="sm" showValue />
      </div>
    ),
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
    renderThumbnail: () => (
      <div className="flex w-48 flex-col items-center gap-1.5">
        <div className="flex h-16 w-full items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--tone-border)] text-[length:calc(14px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink-muted)]">
            ‹
          </span>
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            01 / 04
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--tone-border)] text-[length:calc(14px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink-muted)]">
            ›
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="h-1 w-3.5 rounded-full bg-[var(--tone-ink)]" />
          <span className="h-1 w-1 rounded-full bg-[var(--tone-border-strong)]" />
          <span className="h-1 w-1 rounded-full bg-[var(--tone-border-strong)]" />
        </div>
      </div>
    ),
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
      <div className="w-52">
        <ToneAudioPlayer locale={locale} size="sm" duration={64} playbackRates={[1]} />
      </div>
    ),
  },
];
