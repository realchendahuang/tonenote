import {
  TONE_ANIMATED_ICONS,
  ToneAnimatedIcon,
  ToneAspectRatio,
  ToneBadge,
  ToneButton,
  ToneButtonGroup,
  ToneCard,
  ToneCarousel,
  ToneCarouselSlide,
  ToneCopyButton,
  ToneIcon,
  ToneInlineEdit,
  ToneInput,
  ToneKbd,
  ToneLabel,
  ToneRating,
  ToneScrollArea,
  ToneSeparator,
  ToneSplitButton,
  ToneStatefulButton,
  ToneToggle,
  ToneToggleGroup,
  ToneToolbar,
  ToneToolbarButton,
  ToneToolbarGroup,
  ToneToolbarSeparator,
  type ToneIconWeight,
  type ToneRatingShape,
  type ToneRatingTone,
  type ToneSplitButtonVariant,
  type ToneStatefulButtonStatus,
} from "@registry/systems/brands/tone/primitives";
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
  Shield,
  Sparkles,
  Trash2,
  Underline,
  Undo2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

function ButtonDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [playing, setPlaying] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6 py-2">
      <ToneButton
        variant="primary"
        size="lg"
        onClick={() => setPlaying((prev) => !prev)}
        className="px-6 text-[14px] font-medium"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        <span>{playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}</span>
      </ToneButton>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneButton variant="primary">{isZh ? "主按钮" : "Primary"}</ToneButton>
        <ToneButton variant="secondary">{isZh ? "次级" : "Secondary"}</ToneButton>
        <ToneButton variant="outline">{isZh ? "线框" : "Outline"}</ToneButton>
        <ToneButton variant="ghost">{isZh ? "幽灵" : "Ghost"}</ToneButton>
        <ToneButton variant="destructive">{isZh ? "危险" : "Destructive"}</ToneButton>
        <ToneButton
          variant="outline"
          loading={loading}
          onClick={() => {
            setLoading(true);
            window.setTimeout(() => setLoading(false), 1100);
          }}
        >
          {loading ? (isZh ? "发布中" : "Shipping") : isZh ? "加载态" : "Loading"}
        </ToneButton>
      </div>
    </div>
  );
}

function ButtonGroupDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [lastAction, setLastAction] = React.useState<string>("archive");
  return (
    <div className="flex flex-col items-center gap-4 py-4">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <ToneButton
          variant="glass"
          size="icon"
          aria-label={isZh ? "返回" : "Back"}
          onClick={() => setLastAction("back")}
        >
          <ChevronLeft className="h-4 w-4" />
        </ToneButton>

        <ToneButtonGroup attached>
          <ToneButton
            variant={lastAction === "archive" ? "primary" : "glass"}
            onClick={() => setLastAction("archive")}
          >
            {isZh ? "归档" : "Archive"}
          </ToneButton>
          <ToneButton
            variant={lastAction === "report" ? "primary" : "glass"}
            onClick={() => setLastAction("report")}
          >
            {isZh ? "举报" : "Report"}
          </ToneButton>
        </ToneButtonGroup>

        <ToneButton
          variant="glass"
          size="icon"
          aria-label={isZh ? "更多操作" : "More actions"}
          onClick={() => setLastAction("more")}
        >
          <MoreHorizontal className="h-4 w-4" />
        </ToneButton>
      </div>
    </div>
  );
}

function BadgeDemo({ locale }: { locale: Locale }) {
  const [variant, setVariant] = React.useState<"glass" | "soft" | "outline" | "solid">("glass");
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
        {(["glass", "soft", "outline", "solid"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVariant(v)}
            className={[
              "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-3 py-1 text-xs font-medium transition-colors",
              variant === v
                ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneBadge tone="neutral" variant={variant}>
          {locale === "zh" ? "中性" : "Neutral"}
        </ToneBadge>
        <ToneBadge tone="accent" variant={variant}>
          Accent
        </ToneBadge>
        <ToneBadge tone="success" variant={variant} dot>
          {locale === "zh" ? "正常" : "Active"}
        </ToneBadge>
        <ToneBadge tone="warning" variant={variant}>
          {locale === "zh" ? "待处理" : "Pending"}
        </ToneBadge>
        <ToneBadge tone="danger" variant={variant}>
          {locale === "zh" ? "异常" : "Failed"}
        </ToneBadge>
        <ToneBadge tone="ai" variant={variant}>
          AI
        </ToneBadge>
      </div>
    </div>
  );
}

function CardDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  return (
    <div className="flex w-full max-w-[440px] items-stretch justify-center gap-4 py-4">
      <ToneCard
        variant="glass"
        live
        className="flex w-[150px] shrink-0 flex-col justify-between rounded-[var(--tone-radius-xl)] p-4 text-left"
      >
        <div>
          <div className="flex items-center gap-1 text-xs font-semibold text-[var(--tone-ink)]">
            <span>{isZh ? "上海" : "Tokyo"}</span>
            <Navigation className="h-2.5 w-2.5 fill-current opacity-80" />
          </div>
          <div className="tone-tabular mt-0.5 text-[42px] leading-none font-light tracking-[-0.04em] text-[var(--tone-ink)]">
            22°
          </div>
        </div>
        <div className="mt-5 space-y-0.5">
          <CloudSun className="h-4 w-4 text-[var(--tone-ink)]" />
          <div className="text-xs font-medium text-[var(--tone-ink)]">
            {isZh ? "晴朗" : "Clear"}
          </div>
          <div className="tone-tabular text-[11px] text-[var(--tone-ink-muted)]">H:24° L:16°</div>
        </div>
      </ToneCard>

      <ToneCard
        variant="glass"
        live
        className="flex min-w-0 flex-1 flex-col justify-between rounded-[var(--tone-radius-xl)] p-4 text-left"
      >
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "星期一" : "Monday"}
          </span>
          <span className="tone-tabular text-2xl leading-none font-semibold tracking-tight text-[var(--tone-ink)]">
            7
          </span>
        </div>
        <div className="mt-4 space-y-2.5">
          <div className="border-l-2 border-[var(--tone-accent)] pl-2.5">
            <div className="truncate text-xs font-semibold text-[var(--tone-ink)]">
              {isZh ? "浮层玻璃内核" : "Overlay Glass Core"}
            </div>
            <div className="truncate text-[11px] text-[var(--tone-ink-muted)]">
              Idle 0-rAF · 60fps
            </div>
          </div>
          <div className="border-l-2 border-[var(--tone-warning)] pl-2.5">
            <div className="truncate text-xs font-semibold text-[var(--tone-ink)]">
              {isZh ? "Base UI 179 组件" : "179 Base UI Atoms"}
            </div>
            <div className="truncate text-[11px] text-[var(--tone-ink-muted)]">shadcn v3 · MIT</div>
          </div>
        </div>
      </ToneCard>
    </div>
  );
}

function ToggleDemo({ locale }: { locale: Locale }) {
  const [pinned, setPinned] = React.useState(true);
  const [bookmarked, setBookmarked] = React.useState(false);
  const [italic, setItalic] = React.useState(false);
  const pinOn = locale === "zh" ? "已置顶" : "Pinned";
  const pinOff = locale === "zh" ? "置顶" : "Pin";
  const bookmarkOn = locale === "zh" ? "已收藏" : "Saved";
  const bookmarkOff = locale === "zh" ? "收藏" : "Save";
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
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="col-start-1 row-start-1 inline-block whitespace-nowrap"
            >
              {pinLabel}
            </motion.span>
          </AnimatePresence>
        </span>
      </ToneToggle>
      <ToneToggle
        pressed={bookmarked}
        onPressedChange={setBookmarked}
        variant="outline"
        appearance="solid"
      >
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
  const [align, setAlign] = React.useState<string[]>(["left"]);
  const [marks, setMarks] = React.useState<string[]>(["bold"]);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ToneToggleGroup
        value={align}
        onValueChange={(next) => next.length > 0 && setAlign(next)}
        ariaLabel={locale === "zh" ? "对齐方式" : "Alignment"}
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
        ariaLabel={locale === "zh" ? "文本格式" : "Formatting"}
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
  const [bold, setBold] = React.useState(true);
  const [italic, setItalic] = React.useState(false);
  const [linked, setLinked] = React.useState(false);
  const [historyStep, setHistoryStep] = React.useState(3);

  return (
    <div className="flex flex-col items-center gap-3">
      <ToneToolbar ariaLabel={locale === "zh" ? "编辑工具栏" : "Formatting toolbar"}>
        <ToneToolbarGroup>
          <ToneToolbarButton
            aria-label={locale === "zh" ? "撤销" : "Undo"}
            onClick={() => setHistoryStep((s) => Math.max(0, s - 1))}
          >
            <Undo2 className="h-3.5 w-3.5" />
          </ToneToolbarButton>
          <ToneToolbarButton
            aria-label={locale === "zh" ? "重做" : "Redo"}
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

      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-2 text-xs text-[var(--tone-ink)]">
        <span
          className={[
            bold ? "font-semibold" : "",
            italic ? "italic" : "",
            linked ? "text-[var(--tone-accent-ink)] underline" : "",
          ].join(" ")}
        >
          Tone UI Optical Primitives
        </span>
        <span className="ml-2 font-mono text-[10px] text-[var(--tone-ink-faint)]">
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
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(["16/9", "4/3", "21/9"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRatio(r)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-3 py-1 font-mono text-xs font-medium transition-colors",
                ratio === r
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {r}
            </button>
          ))}
        </div>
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
          <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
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
  const [status, setStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const trigger = () => {
    if (status === "loading") return;
    setStatus("loading");
    window.setTimeout(() => {
      setStatus("success");
      window.setTimeout(() => setStatus("idle"), 1500);
    }, 850);
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToneStatefulButton
        locale={locale}
        status={status}
        onClick={trigger}
        idleLabel={locale === "zh" ? "发布版本" : "Publish release"}
        loadingLabel={locale === "zh" ? "发布中..." : "Publishing..."}
        successLabel={locale === "zh" ? "已发布" : "Published"}
        errorLabel={locale === "zh" ? "失败" : "Failed"}
      />
      <ToneButton variant="outline" size="sm" onClick={() => setStatus("error")}>
        {locale === "zh" ? "模拟失败" : "Simulate error"}
      </ToneButton>
    </div>
  );
}

/**
 * Restored full 24 Spring Animated Icons + 3 Optical Icon Weights wall from orig showcase.tsx.
 */
function AnimatedIconDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [iconWeight, setIconWeight] = React.useState<ToneIconWeight>("duotone");
  const [activeAnimIcons, setActiveAnimIcons] = React.useState<Partial<Record<string, boolean>>>({
    bookmark: true,
    heart: true,
    sparkles: true,
  });

  const weightSpecimens = [
    { id: "bell", label: isZh ? "通知" : "Bell", icon: Bell },
    { id: "bookmark", label: isZh ? "收藏" : "Bookmark", icon: Bookmark },
    { id: "heart", label: isZh ? "喜欢" : "Heart", icon: Heart },
    { id: "shield", label: isZh ? "安全" : "Shield", icon: Shield },
    { id: "sparkles", label: "AI", icon: Sparkles },
  ];

  return (
    <div className="w-full space-y-5">
      {/* Optical Icon Weight Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-3">
          {weightSpecimens.map((item) => (
            <span
              key={item.id}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--tone-ink)]"
            >
              <ToneIcon icon={item.icon} size="md" weight={iconWeight} />
              <span className="text-[var(--tone-ink-muted)]">{item.label}</span>
            </span>
          ))}
        </div>
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(["outline", "duotone", "filled"] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setIconWeight(w)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-0.5 font-mono text-[11px] font-medium transition-colors",
                iconWeight === w
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      {/* Full 24 Spring Animated Icons Wall */}
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
        {TONE_ANIMATED_ICONS.map(({ name, component: IconComp }) => {
          const isOn = activeAnimIcons[name] ?? false;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={isOn}
              onClick={() => setActiveAnimIcons((prev) => ({ ...prev, [name]: !prev[name] }))}
              className={[
                "tone-focus tone-hover-card flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[var(--tone-radius-lg)] border py-3 transition-colors",
                isOn
                  ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              <IconComp size={18} active={isOn} />
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="max-w-full truncate px-1 text-[10px] text-[var(--tone-ink-faint)]"
              >
                {name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SplitButtonDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [variant, setVariant] = React.useState<ToneSplitButtonVariant>("primary");
  const [notifyChannel, setNotifyChannel] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const [lastAction, setLastAction] = React.useState(isZh ? "等待触发操作" : "Ready to publish");

  React.useEffect(() => {
    setLastAction(isZh ? "等待触发操作" : "Ready to publish");
  }, [isZh]);

  const runPrimary = () => {
    setLoading(true);
    setLastAction(isZh ? "正在发布 v12.1.0..." : "Publishing v12.1.0...");
    window.setTimeout(() => {
      setLoading(false);
      setLastAction(
        isZh
          ? `已发布 v12.1.0${notifyChannel ? " · 已通知频道" : ""}`
          : `Published v12.1.0${notifyChannel ? " · channel notified" : ""}`
      );
    }, 850);
  };

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(["primary", "outline", "glass"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs font-medium transition-colors",
                variant === v
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
        <ToneSplitButton
          variant={variant}
          loading={loading}
          locale={locale}
          onPrimaryClick={runPrimary}
          items={[
            {
              id: "draft",
              label: isZh ? "存为草稿" : "Save as draft",
              shortcut: "⌘S",
              icon: <FileEdit className="h-3.5 w-3.5" />,
              onSelect: () => setLastAction(isZh ? "已保存为草稿" : "Saved as draft"),
            },
            {
              id: "schedule",
              label: isZh ? "定时发布" : "Schedule release",
              description: isZh ? "明日 09:00 UTC+8" : "Tomorrow 09:00 UTC",
              icon: <CalendarClock className="h-3.5 w-3.5" />,
              onSelect: () =>
                setLastAction(isZh ? "已排期至明日 09:00" : "Scheduled for tomorrow 09:00"),
            },
            { type: "separator" },
            {
              type: "checkbox",
              id: "notify",
              label: isZh ? "同步通知变更频道" : "Notify release channel",
              checked: notifyChannel,
              onCheckedChange: (checked) => {
                setNotifyChannel(checked);
                setLastAction(
                  isZh
                    ? `频道通知已${checked ? "开启" : "关闭"}`
                    : `Release notification ${checked ? "enabled" : "muted"}`
                );
              },
            },
            { type: "separator" },
            {
              id: "discard",
              label: isZh ? "丢弃待发变更" : "Discard draft",
              icon: <Trash2 className="h-3.5 w-3.5" />,
              destructive: true,
              onSelect: () => setLastAction(isZh ? "已丢弃草稿变更" : "Draft changes discarded"),
            },
          ]}
        >
          <Send className="h-3.5 w-3.5" />
          <span>{isZh ? "立即发布" : "Publish"}</span>
        </ToneSplitButton>

        <span className="font-mono text-[11px] text-[var(--tone-ink-muted)]">{lastAction}</span>
      </div>
    </div>
  );
}

function InlineEditDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const defaultTitle = isZh ? "空间设计系统 v12 规范" : "Spatial Design Spec v12";
  const defaultSummary = isZh
    ? "精工浮层玻璃与中性画布规范"
    : "Refined overlay glass and neutral canvas spec.";
  const [title, setTitle] = React.useState(defaultTitle);
  const [summary, setSummary] = React.useState(defaultSummary);

  React.useEffect(() => {
    setTitle((prev) =>
      prev === "空间设计系统 v12 规范" || prev === "Spatial Design Spec v12" ? defaultTitle : prev
    );
    setSummary((prev) =>
      prev === "精工浮层玻璃与中性画布规范" ||
      prev === "Refined overlay glass and neutral canvas spec."
        ? defaultSummary
        : prev
    );
  }, [defaultTitle, defaultSummary]);

  return (
    <div className="w-full max-w-md space-y-1.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <ToneInlineEdit
        value={title}
        size="lg"
        locale={locale}
        placeholder={isZh ? "输入文档标题..." : "Enter document title..."}
        validate={(next) =>
          next.length < 3 ? (isZh ? "标题至少 3 个字符" : "Title needs at least 3 chars") : null
        }
        onSave={setTitle}
      />

      <ToneInlineEdit
        value={summary}
        multiline
        size="md"
        locale={locale}
        placeholder={isZh ? "补充摘要说明..." : "Add summary..."}
        onSave={setSummary}
      />
    </div>
  );
}

function RatingDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [score, setScore] = React.useState(4.5);
  const [shape, setShape] = React.useState<ToneRatingShape>("star");
  const [tone, setTone] = React.useState<ToneRatingTone>("default");
  const labels = isZh
    ? ["较差", "一般", "良好", "优秀", "卓越"]
    : ["Poor", "Fair", "Good", "Great", "Excellent"];

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(["star", "circle"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setShape(s)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs font-medium transition-colors",
                shape === s
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(["default", "accent", "warning"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTone(t)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs font-medium transition-colors",
                tone === t
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {t}
            </button>
          ))}
        </div>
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
        <div className="flex w-full items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3 text-xs text-[var(--tone-ink-muted)]">
          <span>{isZh ? "组件文档综合评分（只读）" : "Docs average (read-only)"}</span>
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
  const isZh = locale === "zh";
  const [index, setIndex] = React.useState(0);
  const [slidesPerView, setSlidesPerView] = React.useState<1 | 2>(1);
  const [placement, setPlacement] = React.useState<"below" | "overlay">("below");

  const plates = [
    {
      code: "01",
      tag: isZh ? "透明浮层" : "Clear Overlay",
      title: isZh ? "纯 CSS 0 模糊折弯边缘" : "Pure CSS 0-Blur Bevels",
      desc: isZh
        ? "透明玻璃按钮与触发器以 0 模糊直接折弯背后 40px 网格线与页面排版，零廉价雾霾。"
        : "Clear glass buttons & triggers bend crisp 40px lines and type at 0 blur with zero haze.",
      metric: "blur 0",
    },
    {
      code: "02",
      tag: isZh ? "径向玻璃" : "Radial Glass",
      title: isZh ? "低模糊径向拉弯与放大镜" : "Radial Rim Pull & Magnifying Lenses",
      desc: isZh
        ? "焦点玻璃卡采用 3px 低模糊与 28px 径向内拉；滑块、开关按压即膨胀为 0 模糊水滴透镜。"
        : "Focal glass cards use 3px frost with 28px radial pull; controls swell into 0-frost lenses.",
      metric: "IOR 1.52",
    },
    {
      code: "03",
      tag: isZh ? "光学笔触" : "Optical 1.5px",
      title: isZh ? "等宽视觉线框系统" : "Uniform Stroke Geometry",
      desc: isZh
        ? "图标与指示环共享 1.5px 绝对描边与圆角端帽，缩放不发虚。"
        : "Icons and rings share 1.5px absolute stroke width with crisp rounded caps.",
      metric: "1.5px",
    },
    {
      code: "04",
      tag: isZh ? "交互物理" : "Spring Motion",
      title: isZh ? "零回弹阻尼曲线" : "Damped Tactile Springs",
      desc: isZh
        ? "遵循系统减弱动态偏好，桌面与移动端共用一致的跟手节奏。"
        : "Respects reduced-motion settings while keeping pointer and scroll snap crisp.",
      metric: "stiffness 420",
    },
  ];

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {([1, 2] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                setSlidesPerView(n);
                setIndex(0);
              }}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-mono text-xs transition-colors",
                slidesPerView === n
                  ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {n} / view
            </button>
          ))}
        </div>
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlacement((p) => (p === "below" ? "overlay" : "below"))}
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            indicators: {placement}
          </button>
          <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">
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
            <div className="flex h-40 flex-col justify-between rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
              <div className="flex items-center justify-between gap-2">
                <ToneBadge tone="neutral" variant="soft">
                  {plate.tag}
                </ToneBadge>
                <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">
                  {plate.code}
                </span>
              </div>
              <div className="space-y-1">
                <div className="text-sm font-semibold text-[var(--tone-ink)]">{plate.title}</div>
                <p className="text-xs leading-relaxed text-[var(--tone-ink-muted)]">{plate.desc}</p>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2 font-mono text-[10px] text-[var(--tone-ink-faint)]">
                <span>TN-BRAND-111</span>
                <span className="text-[var(--tone-ink-secondary)]">{plate.metric}</span>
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
    keywords: ["btn", "action", "submit", "loading", "glass", "cta", "按钮", "操作"],
    code: `import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <ToneButton variant="primary">Primary</ToneButton>
      <ToneButton variant="glass">Glass</ToneButton>
      <ToneButton variant="outline">Outline</ToneButton>
      <ToneButton variant="secondary">Secondary</ToneButton>
      <ToneButton variant="ghost">Ghost</ToneButton>
      <ToneButton variant="destructive">Delete</ToneButton>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"primary" | "glass" | "secondary" | "outline" | "ghost" | "destructive"',
        defaultValue: '"primary"',
        descriptionZh: "按钮样式风格。",
        descriptionEn: "Button visual style.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "icon"',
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
          {locale === "zh" ? "主按钮" : "Primary"}
        </ToneButton>
        <ToneButton variant="secondary" size="sm">
          {locale === "zh" ? "次级" : "Secondary"}
        </ToneButton>
        <ToneButton variant="outline" size="sm">
          {locale === "zh" ? "线框" : "Outline"}
        </ToneButton>
        <ToneButton variant="ghost" size="sm">
          {locale === "zh" ? "幽灵" : "Ghost"}
        </ToneButton>
        <ToneButton variant="destructive" size="sm">
          {locale === "zh" ? "危险" : "Destructive"}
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
      <ToneButton variant="glass">Archive</ToneButton>
      <ToneButton variant="glass">Report</ToneButton>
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
        descriptionZh: "是否共享一整块连续浮层玻璃与微线分隔。",
        descriptionEn: "Share one continuous overlay glass body with hairline dividers.",
      },
      {
        name: "variant",
        type: '"clear" | "tinted"',
        defaultValue: '"clear"',
        descriptionZh: "连续玻璃体材质（透明浮层或实色胶囊）。",
        descriptionEn: "Unified glass body material when attached.",
      },
      {
        name: "cohesion",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "开启相邻按钮之间的 SDF 液态融合桥。",
        descriptionEn: "Enable SDF liquid bridge fusion between adjacent buttons.",
      },
    ],
    renderDemo: (locale) => <ButtonGroupDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <ToneButtonGroup attached>
        <ToneButton variant="primary" size="sm">
          {locale === "zh" ? "归档" : "Archive"}
        </ToneButton>
        <ToneButton variant="glass" size="sm">
          {locale === "zh" ? "举报" : "Report"}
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
    <div className="flex flex-wrap gap-2">
      <ToneBadge tone="neutral">Neutral</ToneBadge>
      <ToneBadge tone="success" dot>Active</ToneBadge>
      <ToneBadge tone="warning" variant="outline">Pending</ToneBadge>
      <ToneBadge tone="danger" variant="solid">Failed</ToneBadge>
      <ToneBadge tone="ai">AI</ToneBadge>
    </div>
  );
}`,
    props: [
      {
        name: "tone",
        type: '"neutral" | "accent" | "success" | "warning" | "danger" | "info" | "ai"',
        defaultValue: '"neutral"',
        descriptionZh: "语义色调。",
        descriptionEn: "Semantic color tone.",
      },
      {
        name: "variant",
        type: '"soft" | "outline" | "solid"',
        defaultValue: '"soft"',
        descriptionZh: "柔和填充、描边或实色形态。",
        descriptionEn: "Surface style.",
      },
      {
        name: "dot",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "显示前置状态圆点。",
        descriptionEn: "Render leading status dot.",
      },
    ],
    renderDemo: (locale) => <BadgeDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <ToneBadge tone="success" dot>
          {locale === "zh" ? "正常" : "Active"}
        </ToneBadge>
        <ToneBadge tone="warning" variant="outline">
          {locale === "zh" ? "待处理" : "Pending"}
        </ToneBadge>
        <ToneBadge tone="accent">v12</ToneBadge>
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
    <ToneCard variant="glass" className="w-40 rounded-[var(--tone-radius-xl)] p-4">
      <div className="text-xs font-semibold">Tokyo</div>
      <div className="mt-1 text-4xl font-light">22°</div>
      <div className="mt-4 text-xs text-[var(--tone-ink-muted)]">Clear · H:24° L:16°</div>
    </ToneCard>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"default" | "glass" | "subtle" | "outline"',
        defaultValue: '"default"',
        descriptionZh: "default 为克制建筑素面卡；glass 启用纯 CSS 径向磨砂玻璃。",
        descriptionEn:
          "Clean architectural panel by default; glass enables pure CSS radial frosted glass.",
      },
      {
        name: "elevated",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用浮起阴影层次。",
        descriptionEn: "Apply elevated shadow.",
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
          <span className="text-[11px] font-semibold text-[var(--tone-ink)]">
            {locale === "zh" ? "存储配额" : "Quota"}
          </span>
          <ToneBadge tone="success" dot>
            {locale === "zh" ? "正常" : "OK"}
          </ToneBadge>
        </div>
        <div className="mt-1.5 font-mono text-[10px] text-[var(--tone-ink-muted)]">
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
      <div className="font-medium">Tone UI</div>
      <ToneSeparator />
      <div className="flex h-4 items-center gap-3 text-xs">
        <span>Tokens</span>
        <ToneSeparator orientation="vertical" />
        <span>Components</span>
        <ToneSeparator orientation="vertical" />
        <span>Showcases</span>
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
        <div className="space-y-1">
          <div className="text-sm font-semibold text-[var(--tone-ink)]">Tone UI</div>
          <p className="text-xs text-[var(--tone-ink-muted)]">
            {locale === "zh"
              ? "简洁直观的跨端界面组件库。"
              : "Clean UI components for web and native apps."}
          </p>
        </div>
        <ToneSeparator className="my-3.5" />
        <div className="flex h-4 items-center gap-3 text-xs font-medium text-[var(--tone-ink-secondary)]">
          <span>{locale === "zh" ? "样式" : "Styles"}</span>
          <ToneSeparator orientation="vertical" />
          <span>{locale === "zh" ? "组件" : "Components"}</span>
          <ToneSeparator orientation="vertical" />
          <span>{locale === "zh" ? "示例" : "Examples"}</span>
        </div>
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[10px]">
        <div className="font-semibold text-[var(--tone-ink)]">Tone UI</div>
        <ToneSeparator className="my-2" />
        <div className="flex h-3.5 items-center gap-2 text-[var(--tone-ink-muted)]">
          <span>Tokens</span>
          <ToneSeparator orientation="vertical" />
          <span>API</span>
          <ToneSeparator orientation="vertical" />
          <span>CLI</span>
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
            label: locale === "zh" ? "全局指令面板" : "Command palette",
            keys: ["⌘", "K"],
            inverted: false,
          },
          {
            label: locale === "zh" ? "快速切换文件" : "Quick switch",
            keys: ["⇧", "⌘", "P"],
            inverted: false,
          },
          {
            label: locale === "zh" ? "执行选中命令" : "Run command",
            keys: ["Enter"],
            inverted: true,
          },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between py-2.5 text-xs">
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
      <div className="w-40 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[10px]">
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">
            {locale === "zh" ? "搜索" : "Search"}
          </span>
          <span className="inline-flex gap-0.5">
            <ToneKbd>⌘</ToneKbd>
            <ToneKbd>K</ToneKbd>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">
            {locale === "zh" ? "提交" : "Submit"}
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
      <ToneInput id="email" placeholder="name@example.com" />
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
            {locale === "zh" ? "工作邮箱" : "Work email"}
          </ToneLabel>
          <ToneInput locale={locale} id="demo-label-email" defaultValue="dev@tonenote.dev" />
        </div>
        <div className="space-y-1.5">
          <ToneLabel
            htmlFor="demo-label-note"
            optionalLabel={locale === "zh" ? "可选" : "Optional"}
          >
            {locale === "zh" ? "备注说明" : "Release note"}
          </ToneLabel>
          <ToneInput
            locale={locale}
            id="demo-label-note"
            placeholder={locale === "zh" ? "仅团队成员可见" : "Visible to team members"}
          />
        </div>
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="w-40 space-y-1.5 text-left">
        <ToneLabel required>{locale === "zh" ? "工作邮箱" : "Work email"}</ToneLabel>
        <ToneInput locale={locale} defaultValue="dev@tone.dev" readOnly />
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
      <ToneCopyButton value="sk_live_94f2" variant="ghost" />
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
        type: '"ghost" | "outline" | "secondary"',
        defaultValue: '"outline"',
        descriptionZh: "按钮样式。",
        descriptionEn: "Button style variant.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-md space-y-2.5">
        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2">
          <code className="truncate font-mono text-xs text-[var(--tone-ink)]">
            npx shadcn@latest add @tone/button
          </code>
          <ToneCopyButton
            value="npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json"
            size="sm"
            locale={locale}
          />
        </div>
        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2">
          <code className="truncate font-mono text-xs text-[var(--tone-ink-secondary)]">
            sk_live_tonenote_94f2a8c
          </code>
          <ToneCopyButton
            value="sk_live_tonenote_94f2a8c"
            variant="ghost"
            size="sm"
            locale={locale}
          />
        </div>
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5">
        <span className="truncate font-mono text-[10px] text-[var(--tone-ink-muted)]">
          @tone/ui
        </span>
        <ToneCopyButton value="@tone/ui" size="sm" variant="ghost" locale={locale} />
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
        name: "idleLabel",
        type: "string",
        descriptionZh: "默认状态文案。",
        descriptionEn: "Default idle label.",
      },
    ],
    renderDemo: (locale) => <StatefulButtonDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex items-center gap-1.5">
        <ToneStatefulButton
          locale={locale}
          status="idle"
          idleLabel={locale === "zh" ? "发布" : "Publish"}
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
        type: '"default" | "outline" | "ghost"',
        defaultValue: '"default"',
        descriptionZh: "外观变体。",
        descriptionEn: "Visual variant.",
      },
    ],
    renderDemo: (locale) => <ToggleDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex items-center gap-2">
        <ToneToggle defaultPressed variant="outline" size="sm">
          <Pin className="h-3 w-3" />
          <span>{locale === "zh" ? "已置顶" : "Pinned"}</span>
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
        descriptionZh: "工具栏布局方向。",
        descriptionEn: "Toolbar orientation.",
      },
      {
        name: "surface",
        type: '"glass" | "solid"',
        defaultValue: '"glass"',
        descriptionZh: "液态玻璃（默认）或无障碍实色表面。",
        descriptionEn: "Liquid Glass (default) or accessible solid surface.",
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
      <ToneAspectRatio ratio={16 / 9} className="overflow-hidden rounded-xl border">
        <div className="flex h-full items-center justify-center font-mono text-xs">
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
        <span className="relative z-10 rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--tone-ink)]">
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
    <ToneScrollArea className="h-44 w-full max-w-xs rounded-lg border p-3">
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className="py-1.5 text-xs">Release v12.{10 - i}.0</div>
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
          ver: "v12.0.4",
          note: locale === "zh" ? "优化玻璃边缘质感" : "Refined glass surface edges",
          tag: "latest",
        },
        {
          ver: "v12.0.3",
          note: locale === "zh" ? "新增表单字段组件" : "Added form field helper",
          tag: "2d",
        },
        {
          ver: "v12.0.2",
          note: locale === "zh" ? "修复移动端底部弹窗滚动" : "Fixed mobile sheet scroll",
          tag: "4d",
        },
        {
          ver: "v12.0.1",
          note: locale === "zh" ? "统一卡片与按钮圆角" : "Unified card & button radii",
          tag: "6d",
        },
        {
          ver: "v12.0.0",
          note: locale === "zh" ? "全新升级组件交互与键盘导航" : "Upgraded keyboard navigation",
          tag: "1w",
        },
        {
          ver: "v11.9.4",
          note: locale === "zh" ? "新增可选交互提示音" : "Optional interaction sounds",
          tag: "2w",
        },
        {
          ver: "v11.9.2",
          note: locale === "zh" ? "支持长列表流畅滚动" : "Smooth large table scrolling",
          tag: "3w",
        },
      ];
      return (
        <div className="w-full max-w-sm overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2 text-xs">
            <span className="font-medium text-[var(--tone-ink)]">
              {locale === "zh" ? "版本记录" : "Changelog"}
            </span>
            <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">7 releases</span>
          </div>
          <ToneScrollArea className="h-44 w-full">
            <div className="divide-y divide-[var(--tone-border-subtle)] px-3.5 py-1">
              {releases.map((r) => (
                <div key={r.ver} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                  <div className="min-w-0">
                    <div className="font-mono font-medium text-[var(--tone-ink)]">{r.ver}</div>
                    <div className="truncate text-[11px] text-[var(--tone-ink-muted)]">
                      {r.note}
                    </div>
                  </div>
                  <span
                    className={[
                      "shrink-0 font-mono text-[10px]",
                      r.tag === "latest"
                        ? "text-[var(--tone-accent-ink)]"
                        : "text-[var(--tone-ink-faint)]",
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
    renderThumbnail: () => (
      <div className="relative h-20 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 font-mono text-[10px]">
        <div className="flex justify-between py-0.5 text-[var(--tone-ink)]">
          <span>v12.0.4</span>
          <span className="text-[var(--tone-accent-ink)]">latest</span>
        </div>
        <div className="flex justify-between py-0.5 text-[var(--tone-ink-muted)]">
          <span>v12.0.3</span>
          <span>2d</span>
        </div>
        <div className="flex justify-between py-0.5 text-[var(--tone-ink-faint)]">
          <span>v12.0.2</span>
          <span>4d</span>
        </div>
        <span className="absolute top-2 right-1 h-8 w-1 rounded-full bg-[var(--tone-ink-faint)]/65" />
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
        type: '"primary" | "secondary" | "outline" | "destructive" | "glass"',
        defaultValue: '"primary"',
        descriptionZh: "外观变体。",
        descriptionEn: "Visual style variant.",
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
      <div className="inline-flex h-8 items-stretch overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]">
        <span className="inline-flex items-center px-3 text-[11px] font-medium">
          {locale === "zh" ? "立即发布" : "Publish"}
        </span>
        <span className="w-px bg-current opacity-25" />
        <span className="inline-flex w-7 items-center justify-center">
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
      defaultValue="Spatial Design Spec v12"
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
        <span className="truncate text-[11px] font-medium text-[var(--tone-ink)]">
          {locale === "zh" ? "空间规范 v12" : "Design Spec v12"}
        </span>
        <Pencil className="h-3 w-3 shrink-0 text-[var(--tone-ink-muted)]" />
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
        descriptionZh: "1.5px 光学几何图形风格。",
        descriptionEn: "Optical 1.5px geometric glyph shape.",
      },
      {
        name: "tone",
        type: '"default" | "accent" | "warning"',
        defaultValue: '"default"',
        descriptionZh: "填充色调，默认克制单色墨黑。",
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
        <div className="rounded-xl border p-6">Slide 01</div>
      </ToneCarouselSlide>
      <ToneCarouselSlide>
        <div className="rounded-xl border p-6">Slide 02</div>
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
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--tone-border)] text-[10px] text-[var(--tone-ink-muted)]">
            ‹
          </span>
          <span className="font-mono text-[10px] font-medium text-[var(--tone-ink)]">01 / 04</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--tone-border)] text-[10px] text-[var(--tone-ink-muted)]">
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
];
