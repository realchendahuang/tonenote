import { ToneSparkline } from "@registry/systems/brands/tone/modules/charts";
import { ToneGlass, ToneGlassPill } from "@registry/systems/brands/tone/modules/glass";
import {
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneArcSlider } from "@registry/systems/brands/tone/modules/ui/arc-slider";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneButtonGroup } from "@registry/systems/brands/tone/modules/ui/button-group";
import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneNumberField } from "@registry/systems/brands/tone/modules/ui/number-field";
import { ToneOtpInput } from "@registry/systems/brands/tone/modules/ui/otp-input";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneProgressRing } from "@registry/systems/brands/tone/modules/ui/progress-ring";
import { ToneRating } from "@registry/systems/brands/tone/modules/ui/rating";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneSpinner } from "@registry/systems/brands/tone/modules/ui/spinner";
import {
  ToneStatefulButton,
  type ToneStatefulButtonStatus,
} from "@registry/systems/brands/tone/modules/ui/stateful-button";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneTabs } from "@registry/systems/brands/tone/modules/ui/tabs";
import { Link } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Cpu,
  Layers,
  Link2,
  Pause,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  SunDim,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { ArchitecturalOpticalBackdrop } from "@/components/docs/optical-demo-stage";
import { useLocaleCopy } from "@/lib/i18n";
import { getLocalizedComponentDetailRoute } from "@/lib/locale-url";

interface SpecimenTileProps {
  slug: string;
  label: string;
  meta?: React.ReactNode;
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
  className?: string;
  stageClassName?: string;
  backdrop?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Interactive architectural specimen tile:
 * - Inner controls stay 100% live & tactile (press, toggle, drag, switch, type).
 * - Corner label link navigates directly to the component documentation page.
 */
function SpecimenTile({
  slug,
  label,
  meta,
  locale,
  onPreloadSlug,
  className = "",
  stageClassName = "",
  backdrop,
  children,
}: SpecimenTileProps) {
  const detailRoute = getLocalizedComponentDetailRoute(locale);
  const t = useLocaleCopy("components-meta", locale);

  return (
    <article
      className={`tone-card tone-hover-card group relative flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)] ${className}`}
    >
      {backdrop}
      <div
        className={`relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 pt-4 pb-2 ${stageClassName}`}
      >
        {children}
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-1 pb-3">
        <Link
          to={detailRoute}
          params={{ name: slug }}
          onPointerEnter={() => onPreloadSlug?.(slug)}
          onFocus={() => onPreloadSlug?.(slug)}
          aria-label={t("查看 {label} 文档", "Open {label} documentation", { label })}
          className="tone-touch-target tone-focus group/cap inline-flex min-w-0 items-center gap-1 rounded-[var(--tone-radius-sm)] py-1 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
        >
          <span className="truncate">{label}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-3 shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-micro)] group-hover/cap:translate-x-0.5 group-hover/cap:-translate-y-0.5 group-hover/cap:text-[var(--tone-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </Link>
        {meta ? (
          <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {meta}
          </span>
        ) : null}
      </div>
    </article>
  );
}

/* --------------------------------------------------------------------------
 * Tile 1: Overlay Glass & Optical Material
 * -------------------------------------------------------------------------- */
function GlassSpecimenTile({
  locale,
  onPreloadSlug,
}: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const [clarity, setClarity] = React.useState<"clear" | "frosted">("frosted");

  return (
    <SpecimenTile
      slug="glass"
      label={t("浮层玻璃", "Overlay Glass")}
      meta={clarity === "frosted" ? "22px" : "8px"}
      locale={locale}
      onPreloadSlug={onPreloadSlug}
      className="h-[214px] lg:col-span-5"
      stageClassName="p-2.5 pb-1.5 sm:p-3 sm:pb-1.5"
    >
      <div
        data-tone-glass-clarity={clarity}
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-stage)] px-2.5 sm:px-4"
      >
        <ArchitecturalOpticalBackdrop showBars={false} />
        {/* High-contrast Swiss architectural geometry centered behind glass so backdrop blur reads crisply */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-between px-7 opacity-90"
        >
          <div className="flex items-end gap-1.5">
            <span className="h-12 w-2 rounded-full bg-[var(--tone-ink)]/16" />
            <span className="h-22 w-2.5 rounded-full bg-[var(--tone-accent)]/55" />
            <span className="h-15 w-2 rounded-full bg-[var(--tone-ink)]/14" />
          </div>
          <div className="size-18 rounded-full border border-[var(--tone-ink)]/14 bg-[var(--tone-accent)]/12" />
        </div>

        <ToneGlass
          tier="floating"
          rounded="xl"
          className="relative z-10 flex w-full max-w-[360px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3"
        >
          <div className="min-w-0">
            <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("光学浮层材质", "Optical Surface")}
            </div>
            <div className="text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-[1.35] text-[var(--tone-ink-secondary)] sm:truncate">
              {t("纯 CSS 折射与超椭圆", "Pure CSS blur & G² curve")}
            </div>
          </div>
          <ToneGlassPill
            interactive
            onClick={() => setClarity((prev) => (prev === "frosted" ? "clear" : "frosted"))}
            icon={<Layers className="size-3" strokeWidth={1.5} absoluteStrokeWidth />}
          >
            {clarity === "frosted" ? t("磨砂", "Frost") : t("清透", "Clear")}
          </ToneGlassPill>
        </ToneGlass>
      </div>
    </SpecimenTile>
  );
}

/* --------------------------------------------------------------------------
 * Tile 2: Buttons, Stateful Action & Button Group
 * -------------------------------------------------------------------------- */
function ActionSpecimenTile({
  locale,
  onPreloadSlug,
}: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const [status, setStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const [groupChoice, setGroupChoice] = React.useState<"preview" | "share">("preview");
  const timersRef = React.useRef<number[]>([]);

  React.useEffect(() => {
    return () => {
      for (const id of timersRef.current) window.clearTimeout(id);
    };
  }, []);

  const triggerPublish = () => {
    if (status === "loading") return;
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
    setStatus("loading");
    timersRef.current.push(
      window.setTimeout(() => {
        setStatus("success");
        timersRef.current.push(window.setTimeout(() => setStatus("idle"), 1600));
      }, 850)
    );
  };

  return (
    <SpecimenTile
      slug="button"
      label={t("按钮与多态交互", "Buttons & Actions")}
      locale={locale}
      onPreloadSlug={onPreloadSlug}
      className="h-[214px] lg:col-span-4"
    >
      <div className="flex w-full max-w-[300px] flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ToneStatefulButton
            status={status}
            size="sm"
            locale={locale}
            idleLabel={t("发布组件", "Publish")}
            loadingLabel={t("发布中", "Shipping")}
            successLabel={t("已上线", "Shipped")}
            onClick={triggerPublish}
          />
          <ToneCopyButton
            value="npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json"
            size="sm"
            locale={locale}
            label={t("复制命令", "Copy CLI")}
            copiedLabel={t("已复制", "Copied")}
          />
        </div>

        <ToneButtonGroup attached>
          <ToneButton
            variant="secondary"
            size="sm"
            aria-pressed={groupChoice === "preview"}
            onClick={() => setGroupChoice("preview")}
            className="tone-touch-target"
          >
            {t("预览", "Preview")}
          </ToneButton>
          <ToneButton
            variant="secondary"
            size="sm"
            aria-pressed={groupChoice === "share"}
            onClick={() => setGroupChoice("share")}
            className="tone-touch-target"
          >
            {t("分享", "Share")}
          </ToneButton>
        </ToneButtonGroup>
      </div>
    </SpecimenTile>
  );
}

/* --------------------------------------------------------------------------
 * Tile 3: Switches & Semantic Status Badges
 * -------------------------------------------------------------------------- */
function ToggleBadgeSpecimenTile({
  locale,
  onPreloadSlug,
}: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const [liveSync, setLiveSync] = React.useState(true);
  const [haptics, setHaptics] = React.useState(false);

  return (
    <SpecimenTile
      slug="switch"
      label={t("开关与徽章", "Switch & Badges")}
      locale={locale}
      onPreloadSlug={onPreloadSlug}
      className="h-[214px] lg:col-span-3"
    >
      <div className="flex w-full max-w-[208px] flex-col gap-3">
        <div className="flex flex-col gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-stage)] px-3 py-2.5">
          <ToneSwitch
            checked={liveSync}
            onCheckedChange={setLiveSync}
            locale={locale}
            label={t("实时同步", "Live sync")}
          />
          <ToneSwitch
            checked={haptics}
            onCheckedChange={setHaptics}
            locale={locale}
            label={t("微震反馈", "Haptics")}
          />
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-2.5">
          <ToneBadge
            tone={liveSync ? "success" : "neutral"}
            icon={
              liveSync ? (
                <Link2 size={13} strokeWidth={1.5} absoluteStrokeWidth />
              ) : (
                <Pause size={13} strokeWidth={1.5} absoluteStrokeWidth />
              )
            }
          >
            {liveSync ? t("已连接", "Live") : t("待机", "Idle")}
          </ToneBadge>
          <ToneBadge
            tone={haptics ? "ai" : "neutral"}
            icon={
              haptics ? (
                <Cpu size={13} strokeWidth={1.5} absoluteStrokeWidth />
              ) : (
                <SlidersHorizontal size={13} strokeWidth={1.5} absoluteStrokeWidth />
              )
            }
          >
            {haptics ? t("微震开启", "Tactile") : t("静默模式", "Silent")}
          </ToneBadge>
        </div>
      </div>
    </SpecimenTile>
  );
}

/* --------------------------------------------------------------------------
 * Tile 4: Precision Arc Dial & Rolling Readout
 * -------------------------------------------------------------------------- */
function ArcDialSpecimenTile({
  locale,
  onPreloadSlug,
}: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const [level, setLevel] = React.useState(68);

  return (
    <SpecimenTile
      slug="arc-slider"
      label={t("弧形滑块", "Arc Slider")}
      locale={locale}
      onPreloadSlug={onPreloadSlug}
      className="h-[214px] lg:col-span-3"
    >
      <div className="flex w-full max-w-[210px] flex-col items-center gap-1">
        <ToneArcSlider
          value={level}
          onValueChange={setLevel}
          min={0}
          max={100}
          arc="top"
          tone="accent"
          ticks={19}
          width={196}
          locale={locale}
          aria-label={t("亮度调节", "Intensity")}
          startIcon={
            <SunDim
              aria-hidden="true"
              className="size-3.5 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          }
          endIcon={
            <Sun
              aria-hidden="true"
              className="size-3.5 text-[var(--tone-ink-secondary)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          }
        />
        <div className="-mt-1 flex items-baseline gap-0.5 text-[length:calc(28px*var(--tone-font-scale,1))] leading-none font-semibold tracking-tight text-[var(--tone-ink)]">
          <ToneRollingNumber value={level} suffix="%" locale={locale} />
        </div>
      </div>
    </SpecimenTile>
  );
}

/* --------------------------------------------------------------------------
 * Tile 5: Segmented Control + Slider + Command Input
 * -------------------------------------------------------------------------- */
function ControlsSuiteSpecimenTile({
  locale,
  onPreloadSlug,
}: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const [mode, setMode] = React.useState<"design" | "code" | "tokens">("design");
  const [radius, setRadius] = React.useState<number>(64);
  const [cmd, setCmd] = React.useState("");

  const handleModeChange = (next: "design" | "code" | "tokens") => {
    setMode(next);
    setRadius(next === "design" ? 64 : next === "code" ? 82 : 46);
  };

  return (
    <SpecimenTile
      slug="segmented-control"
      label={t("分段控制与表单", "Controls & Inputs")}
      locale={locale}
      onPreloadSlug={onPreloadSlug}
      className="h-[214px] lg:col-span-5"
    >
      <div className="flex w-full max-w-[372px] flex-col gap-3">
        <div className="flex justify-center">
          <ToneSegmentedControl
            value={mode}
            onChange={handleModeChange}
            size="sm"
            locale={locale}
            ariaLabel={t("视图模式", "Workbench mode")}
            options={[
              { value: "design", label: t("设计", "Design") },
              { value: "code", label: t("代码", "Code") },
              { value: "tokens", label: t("令牌", "Tokens") },
            ]}
          />
        </div>

        <ToneSlider
          value={radius}
          onValueChange={setRadius}
          min={0}
          max={100}
          showValue
          tone="primary"
          locale={locale}
          aria-label={t("曲率平滑度", "Smoothing")}
          label={t("曲率权重", "Smoothing")}
          formatValue={(v) => `${v}%`}
        />

        <ToneInput
          size="sm"
          value={cmd}
          onChange={(e) => setCmd(e.target.value)}
          locale={locale}
          placeholder={t("输入指令或筛选令牌…", "Filter tokens or actions…")}
          aria-label={t("快捷指令", "Quick command")}
          leadingIcon={
            <Search
              aria-hidden="true"
              className="size-3.5 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          }
        />
      </div>
    </SpecimenTile>
  );
}

/* --------------------------------------------------------------------------
 * Tile 6: Metric Pulse & Interactive Sparkline
 * -------------------------------------------------------------------------- */
const SPARKLINE_SERIES = {
  "7d": {
    value: 99.4,
    delta: "+2.4%",
    points: [82, 86, 84, 91, 95, 93, 99.4],
  },
  "30d": {
    value: 96.8,
    delta: "+8.1%",
    points: [68, 72, 75, 71, 79, 84, 83, 89, 92, 96.8],
  },
} as const;

function DataPulseSpecimenTile({
  locale,
  onPreloadSlug,
}: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const [range, setRange] = React.useState<"7d" | "30d">("7d");
  const current = SPARKLINE_SERIES[range];

  return (
    <SpecimenTile
      slug="sparkline"
      label={t("趋势图与指标", "Sparkline & Metrics")}
      locale={locale}
      onPreloadSlug={onPreloadSlug}
      className="h-[214px] lg:col-span-4"
    >
      <div className="flex w-full max-w-[300px] flex-col gap-3">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center justify-between gap-2">
            <span className="shrink-0 text-[length:calc(26px*var(--tone-font-scale,1))] leading-none font-semibold tracking-tight text-[var(--tone-ink)] lg:text-[length:calc(22px*var(--tone-font-scale,1))] xl:text-[length:calc(26px*var(--tone-font-scale,1))]">
              <ToneRollingNumber value={current.value} decimals={1} suffix="%" locale={locale} />
            </span>

            <ToneSegmentedControl<"7d" | "30d">
              value={range}
              onChange={setRange}
              size="sm"
              locale={locale}
              ariaLabel={t("时间范围", "Time range")}
              className="shrink-0 lg:[&_button]:px-2.5 xl:[&_button]:px-3.5"
              options={[
                { value: "7d", label: t("7天", "7D") },
                { value: "30d", label: t("30天", "30D") },
              ]}
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="min-w-0 truncate text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("无障碍对比度达标率", "WCAG contrast pass rate")}
            </span>
            <span className="tone-tabular inline-flex shrink-0 items-center gap-0.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 shrink-0"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
              <span>{current.delta}</span>
            </span>
          </div>
        </div>

        <div className="flex w-full items-center justify-center rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-stage)] px-2.5 py-2">
          <ToneSparkline
            data={current.points}
            width={260}
            height={54}
            variant="area"
            interactive
            responsive
            showEndDot
            valueFormatter={(v) => `${v}%`}
            colorVar="var(--tone-accent)"
            ariaLabel={t("趋势曲线", "Metric trend")}
            className="w-full"
          />
        </div>
      </div>
    </SpecimenTile>
  );
}

/* --------------------------------------------------------------------------
 * Tile 7: AI-Native Prompt Composer & Tool Trace
 * -------------------------------------------------------------------------- */
function AiNativeSpecimenTile({
  locale,
  onPreloadSlug,
}: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const presets = React.useMemo(
    () => [t("生成设置页表单", "Build settings form"), t("检查深色对比度", "Audit dark contrast")],
    [t]
  );
  const [prompt, setPrompt] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const timerRef = React.useRef<number>(0);

  React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleSend = () => {
    if (!prompt.trim() || sent) return;
    setSent(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setSent(false);
      setPrompt("");
    }, 1200);
  };

  return (
    <SpecimenTile
      slug="prompt-composer"
      label={t("AI 指令与工具轨迹", "AI Composer & Trace")}
      locale={locale}
      onPreloadSlug={onPreloadSlug}
      className="min-h-[208px] lg:col-span-5"
    >
      <div className="flex w-full max-w-[388px] flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ToneBadge
            tone="ai"
            icon={
              sent ? (
                <ToneSpinner size="sm" role="presentation" aria-hidden="true" className="h-3 w-3" />
              ) : (
                <ShieldCheck size={13} strokeWidth={1.5} absoluteStrokeWidth />
              )
            }
          >
            {sent ? t("正在生成", "Running") : t("规范已就绪", "Rules Ready")}
          </ToneBadge>
          <div className="flex items-center gap-1.5">
            {presets.map((item) => (
              <ToneButton
                key={item}
                variant="secondary"
                size="xs"
                onClick={() => setPrompt(item)}
                className="rounded-[var(--tone-radius-pill)]"
              >
                {item}
              </ToneButton>
            ))}
          </div>
        </div>

        <div className="tone-card-nested flex flex-col gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-3 py-2.5 shadow-[var(--tone-input-trough)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-control-accent)] focus-within:shadow-[var(--tone-shadow-input-focus)]">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return;
              if (e.key === "Enter" && prompt.trim()) handleSend();
            }}
            placeholder={t(
              "描述你想构建的界面，自动套用令牌…",
              "Describe a view to craft with tokens…"
            )}
            aria-label={t("AI 提示词输入", "AI prompt input")}
            className="tone-input-focus min-h-[36px] w-full min-w-0 bg-transparent py-1 text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-muted)] sm:min-h-0 sm:py-0 sm:text-[length:calc(13.5px*var(--tone-font-scale,1))]"
          />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPrompt((prev) => (prev ? `${prev} @tokens` : "@tokens "))}
                className="tone-touch-target tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                {t("@规范令牌", "@tokens")}
              </button>
              <button
                type="button"
                onClick={() => setPrompt(t("生成零漂移令牌规范", "Enforce zero-drift token rules"))}
                className="tone-touch-target tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                {t("零漂移", "Zero-drift")}
              </button>
            </div>
            <ToneButton
              variant="primary"
              size="icon-sm"
              onClick={handleSend}
              disabled={!prompt.trim() || sent}
              aria-label={t("发送指令", "Send prompt")}
              className="tone-touch-target size-7 shrink-0 rounded-[var(--tone-radius-pill)] [corner-shape:round]"
            >
              {sent ? (
                <Check className="size-3.5" strokeWidth={2} absoluteStrokeWidth />
              ) : (
                <ArrowUp className="size-3.5" strokeWidth={2} absoluteStrokeWidth />
              )}
            </ToneButton>
          </div>
        </div>
      </div>
    </SpecimenTile>
  );
}

/* --------------------------------------------------------------------------
 * Tile 8: Animated Tabs + Linked Rating & Progress
 * -------------------------------------------------------------------------- */
function TabsRatingSpecimenTile({
  locale,
  onPreloadSlug,
}: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const [tab, setTab] = React.useState<"rating" | "rings">("rating");
  const [score, setScore] = React.useState(4.5);
  const motionMode = useToneMotionMode();
  const panelTx = useToneMotionTransition({
    duration: TONE_DURATIONS.micro,
    ease: TONE_EASE_OUT,
  });

  return (
    <SpecimenTile
      slug="tabs"
      label={t("选项卡与反馈", "Tabs & Feedback")}
      locale={locale}
      onPreloadSlug={onPreloadSlug}
      className="h-[208px] lg:col-span-4"
    >
      <div className="flex w-full max-w-[290px] flex-col items-center gap-3">
        <ToneTabs
          value={tab}
          onChange={setTab}
          size="sm"
          locale={locale}
          ariaLabel={t("反馈示例切换", "Feedback showcase")}
          items={[
            { value: "rating", label: t("评分", "Rating") },
            { value: "rings", label: t("环形进度", "Rings") },
          ]}
        />

        <div className="flex h-[74px] w-full items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {tab === "rating" ? (
              <motion.div
                key="rating"
                initial={
                  motionMode === "normal"
                    ? { opacity: 0, y: 4 }
                    : motionMode === "instant"
                      ? false
                      : { opacity: 0 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  motionMode === "normal"
                    ? { opacity: 0, y: -4 }
                    : motionMode === "instant"
                      ? undefined
                      : { opacity: 0 }
                }
                transition={panelTx}
                className="flex w-full flex-col items-center gap-3"
              >
                <ToneRating
                  value={score}
                  onChange={setScore}
                  allowHalf
                  showValue
                  size="md"
                  tone="accent"
                  locale={locale}
                />
                <div className="w-full max-w-[220px]">
                  <ToneProgress
                    value={Math.round(score * 20)}
                    tone="accent"
                    size="sm"
                    locale={locale}
                    ariaLabel={t("评分占比", "Score ratio")}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="rings"
                initial={
                  motionMode === "normal"
                    ? { opacity: 0, y: 4 }
                    : motionMode === "instant"
                      ? false
                      : { opacity: 0 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  motionMode === "normal"
                    ? { opacity: 0, y: -4 }
                    : motionMode === "instant"
                      ? undefined
                      : { opacity: 0 }
                }
                transition={panelTx}
                className="flex items-center justify-center gap-6"
              >
                <ToneProgressRing
                  value={86}
                  size="md"
                  tone="accent"
                  showValue
                  locale={locale}
                  label={t("完成度", "Coverage")}
                />
                <ToneProgressRing
                  value={94}
                  size="md"
                  tone="success"
                  showValue
                  locale={locale}
                  label={t("稳定性", "Stability")}
                />
                <ToneProgressRing
                  value={64}
                  size="md"
                  tone="neutral"
                  showValue
                  locale={locale}
                  label={t("负载", "Load")}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SpecimenTile>
  );
}

/* --------------------------------------------------------------------------
 * Tile 9: OTP Verification & Numeric Stepper
 * -------------------------------------------------------------------------- */
function PrecisionInputSpecimenTile({
  locale,
  onPreloadSlug,
}: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const [otp, setOtp] = React.useState("2026");
  const [stepVal, setStepVal] = React.useState<number | null>(16);

  return (
    <SpecimenTile
      slug="otp-input"
      label={t("验证码与步进", "OTP & Stepper")}
      locale={locale}
      onPreloadSlug={onPreloadSlug}
      className="h-[208px] bg-[var(--tone-bg-stage)] lg:col-span-3"
    >
      <div className="flex w-full max-w-[208px] flex-col items-center gap-3">
        <ToneOtpInput
          length={4}
          value={otp}
          onChange={setOtp}
          locale={locale}
          ariaLabel={t("四位验证码", "Verification code")}
        />
        <div className="w-full max-w-[148px]">
          <ToneNumberField
            size="sm"
            value={stepVal}
            onValueChange={setStepVal}
            min={8}
            max={48}
            step={2}
            suffix="px"
            locale={locale}
            aria-label={t("圆角步进", "Corner radius")}
          />
        </div>
      </div>
    </SpecimenTile>
  );
}

/* ==========================================================================
 * Exported Poster-Grade First-Screen Living Specimen Wall
 * ========================================================================== */

export function SpecimenBentoWall({
  locale,
  onPreloadSlug,
}: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const motionMode = useToneMotionMode();
  const enterTx = useToneMotionTransition(TONE_SPRING_SNAPPY);

  return (
    <motion.section
      aria-label={t("核心组件交互全景", "Interactive component showcase")}
      initial={motionMode === "instant" ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={enterTx}
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12"
    >
      {/* Row 1: Optical Glass (5) + Actions (4) + Switches & Badges (3) */}
      <GlassSpecimenTile locale={locale} onPreloadSlug={onPreloadSlug} />
      <ActionSpecimenTile locale={locale} onPreloadSlug={onPreloadSlug} />
      <ToggleBadgeSpecimenTile locale={locale} onPreloadSlug={onPreloadSlug} />

      {/* Row 2: Arc Dial (3) + Controls Suite (5) + Data Pulse Sparkline (4) */}
      <ArcDialSpecimenTile locale={locale} onPreloadSlug={onPreloadSlug} />
      <ControlsSuiteSpecimenTile locale={locale} onPreloadSlug={onPreloadSlug} />
      <DataPulseSpecimenTile locale={locale} onPreloadSlug={onPreloadSlug} />

      {/* Row 3: AI Native (5) + Tabs & Feedback (4) + OTP & Stepper (3) */}
      <AiNativeSpecimenTile locale={locale} onPreloadSlug={onPreloadSlug} />
      <TabsRatingSpecimenTile locale={locale} onPreloadSlug={onPreloadSlug} />
      <PrecisionInputSpecimenTile locale={locale} onPreloadSlug={onPreloadSlug} />
    </motion.section>
  );
}
