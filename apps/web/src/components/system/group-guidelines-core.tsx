import { ToneEmptyState } from "@registry/systems/brands/tone/modules/empty-state";
import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
import { ToneGlass, ToneSlideToConfirm } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import {
  ToneNotificationCenter,
  type ToneNotificationItem,
} from "@registry/systems/brands/tone/modules/patterns";
import { useDialogA11y } from "@registry/systems/brands/tone/modules/portal";
import { isImeComposing } from "@registry/systems/brands/tone/modules/runtime";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneBanner } from "@registry/systems/brands/tone/modules/ui/banner";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneConfirmDialog } from "@registry/systems/brands/tone/modules/ui/confirm-dialog";
import { ToneDialog } from "@registry/systems/brands/tone/modules/ui/dialog";
import { ToneField } from "@registry/systems/brands/tone/modules/ui/field";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import {
  TonePopover,
  TonePopoverBody,
  TonePopoverFooter,
} from "@registry/systems/brands/tone/modules/ui/popover";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSelect } from "@registry/systems/brands/tone/modules/ui/select";
import { ToneSheet } from "@registry/systems/brands/tone/modules/ui/sheet";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneToaster, useToneToast } from "@registry/systems/brands/tone/modules/ui/toaster";
import { type Locale } from "@tonenote/core";
import {
  Archive,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Command,
  CornerDownLeft,
  FileText,
  Layers,
  Maximize2,
  Minimize2,
  Palette,
  PanelRight,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Tag,
  Terminal,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import * as React from "react";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  type SystemTokenItem,
  useCopyToken,
} from "@/components/system/system-stage-primitives";
import { type LocaleCopyFn, useLocaleCopy } from "@/lib/i18n/content-engine";

function guardImeEnter(e: React.KeyboardEvent<HTMLElement>): void {
  if (e.key === "Enter" && isImeComposing(e)) {
    e.preventDefault();
  }
}

/* -------------------------------------------------------------------------- */
/* 16. Writing & Format ("writing")                                           */
/* -------------------------------------------------------------------------- */

const NUMBER_PRESETS = [
  {
    id: "neg",
    raw: "-1284.5",
    labelZh: "负数 −1,284.5",
    labelEn: "Negative −1,284.5",
  },
  {
    id: "wan",
    raw: "128400",
    labelZh: "紧凑 12.8万",
    labelEn: "Compact 128.4K",
  },
  {
    id: "yi",
    raw: "428000000",
    labelZh: "超大数 4.3亿",
    labelEn: "Large 428M",
  },
  {
    id: "empty",
    raw: "",
    labelZh: "空值 → —",
    labelEn: "Empty / NaN → —",
  },
] as const;

function WritingTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-guidelines", locale);
  const [rawNum, setRawNum] = React.useState("-1284.5");
  const [fmtLocale, setFmtLocale] = React.useState<Locale>(locale);
  const [compact, setCompact] = React.useState(false);
  const [currencyMode, setCurrencyMode] = React.useState<"none" | "CNY" | "USD">("none");
  const [calibrated, setCalibrated] = React.useState(false);
  const [verbFeedback, setVerbFeedback] = React.useState<string | null>(null);

  React.useEffect(() => {
    setFmtLocale(locale);
  }, [locale]);

  const parsedNum = React.useMemo(() => {
    const trimmed = rawNum.trim();
    if (!trimmed) return null;
    const n = Number(trimmed);
    return Number.isFinite(n) ? n : Number.NaN;
  }, [rawNum]);

  const formattedOutput = formatToneNumber(parsedNum, {
    locale: fmtLocale,
    compact,
    currency: currencyMode === "none" ? undefined : currencyMode,
  });

  const counterpartCurrency = formatToneNumber(parsedNum, {
    locale: fmtLocale,
    compact,
    currency: fmtLocale === "zh" ? "CNY" : "USD",
  });

  const hasTrueMinus = formattedOutput.includes("\u2212");
  const isFallbackDash = formattedOutput === "—";

  const tokens: SystemTokenItem[] = [
    {
      token: "formatToneNumber()",
      value: "locale · compact · currency",
      note: t(
        "内置标准减号、空值占位与中英文缩写",
        "True minus, em-dash fallback & compact scales"
      ),
    },
    {
      token: "U+2212 (−)",
      value: "True Minus",
      note: t("负数采用标准排印减号 U+2212", "Typographic true minus for negatives"),
    },
    {
      token: "U+2014 (—)",
      value: "Em-Dash Fallback",
      note: t("null / undefined / NaN 统一显示 —", "Unified fallback for missing values"),
    },
    {
      token: "zh: 万 / 亿 · en: K / M",
      value: "Localized Compact",
      note: t("按语言切换万/亿与 K/M", "Locale-aware compact magnitude tiers"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      {/* Empty state & error alert (Single Primary CTA in this section) */}
      <SystemStageFrame id="interface-copy" label={t("界面文案", "Interface copy")}>
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Real ToneEmptyState */}
          <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-5">
            <ToneEmptyState
              compact
              illustration="empty"
              title={t("还没有访问密钥", "No API keys yet")}
              description={t(
                "创建一把密钥，就能把这台机器接到当前工作区。",
                "Create a key to connect this machine to the workspace."
              )}
              action={
                <ToneButton
                  size="sm"
                  variant="primary"
                  onClick={() =>
                    setVerbFeedback(t("正在创建新的 API 密钥…", "Creating a new API key…"))
                  }
                >
                  <Plus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("创建 API 密钥", "Create API key")}</span>
                </ToneButton>
              }
              className="h-full"
            />
          </div>

          {/* Right: Actionable error alert with reversible fix */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            <ToneAlert
              locale={locale}
              tone={calibrated ? "success" : "destructive"}
              title={
                calibrated
                  ? t("对比度已调到 4.7:1，可以发布", "Contrast is now 4.7:1—ready to publish")
                  : t("这个主题还不能发布", "This theme can’t be published yet")
              }
              action={
                <ToneButton
                  size="xs"
                  variant={calibrated ? "secondary" : "destructive"}
                  onClick={() => setCalibrated((v) => !v)}
                >
                  {calibrated
                    ? t("改回原来的颜色", "Restore old color")
                    : t("自动加深主色", "Darken accent")}
                </ToneButton>
              }
            >
              {calibrated ? (
                <span>
                  {t(
                    "主色已调到 #A84710，正文和按钮文字都达到 WCAG AA。",
                    "Accent set to #A84710; body and button text now pass WCAG AA."
                  )}
                </span>
              ) : (
                <span>
                  {t(
                    "主色 #C25A1E 在浅色背景上的对比度只有 2.8:1，低于 4.5:1 的下限，正文会看不清。",
                    "Accent #C25A1E has only 2.8:1 contrast on light canvas, below the 4.5:1 minimum."
                  )}
                </span>
              )}
            </ToneAlert>
          </div>
        </div>
      </SystemStageFrame>

      {/* Button wording pairs — Dedicated Stage (Secondary Left, Primary/Destructive Right, Zero Nested Sub-Cards) */}
      <SystemStageFrame
        id="button-wording"
        label={t("按钮措辞", "Button wording")}
        actions={
          verbFeedback ? (
            <span
              aria-live="polite"
              className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]"
            >
              {verbFeedback}
            </span>
          ) : undefined
        }
      >
        <div className="grid grid-cols-1 divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("删除与移除", "Delete vs Remove")}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <ToneButton
                size="xs"
                variant="secondary"
                onClick={() =>
                  setVerbFeedback(t("已从列表移除，项目还在", "Removed from list, project kept"))
                }
              >
                {t("移除成员", "Remove")}
              </ToneButton>
              <ToneButton
                size="xs"
                variant="destructive"
                onClick={() =>
                  setVerbFeedback(t("项目已删除，无法恢复", "Project deleted—cannot be undone"))
                }
              >
                <Trash2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("删除项目", "Delete")}</span>
              </ToneButton>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("保存与应用", "Save vs Apply")}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <ToneButton
                size="xs"
                variant="secondary"
                onClick={() =>
                  setVerbFeedback(t("筛选已应用，未保存", "Filter applied, not saved"))
                }
              >
                {t("应用筛选", "Apply")}
              </ToneButton>
              <ToneButton
                size="xs"
                variant="primary"
                onClick={() => setVerbFeedback(t("已保存，对所有人生效", "Saved for everyone"))}
              >
                {t("保存变更", "Save")}
              </ToneButton>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* Number formatting playground */}
      <SystemStageFrame
        id="number-format"
        label={t("数字格式", "Number format")}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <ToneSegmentedControl
              size="sm"
              value={fmtLocale}
              onChange={setFmtLocale}
              ariaLabel={t("数字格式化语言", "Number format locale")}
              options={[
                { value: "zh", label: "中文 (万/亿)" },
                { value: "en", label: "EN (K/M)" },
              ]}
            />
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="min-w-[180px] flex-1">
              <ToneInput
                locale={locale}
                size="sm"
                value={rawNum}
                onChange={(e) => setRawNum(e.target.value)}
                placeholder={t("输入任意数字", "Enter a number")}
                aria-label={t("待格式化数值", "Number to format")}
                clearable
                onClear={() => setRawNum("")}
              />
            </div>
            <ToneSwitch
              checked={compact}
              onCheckedChange={setCompact}
              label={t("紧凑单位", "Compact")}
            />
            <ToneSegmentedControl
              size="sm"
              value={currencyMode}
              onChange={setCurrencyMode}
              ariaLabel={t("货币格式", "Currency format")}
              options={[
                { value: "none", label: t("纯数字", "Plain") },
                { value: "CNY", label: "¥ CNY" },
                { value: "USD", label: "$ USD" },
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {NUMBER_PRESETS.map((p) => {
              const active = rawNum.trim() === p.raw;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setRawNum(p.raw);
                    if (p.id === "wan" || p.id === "yi") setCompact(true);
                    if (p.id === "neg") setCompact(false);
                  }}
                  className={[
                    "tone-focus tone-tabular tone-touch-target cursor-pointer rounded-[var(--tone-radius-pill)] px-3 py-1 text-[length:calc(13.5px*var(--tone-font-scale,1))] transition-colors",
                    active
                      ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)] ring-1 ring-[var(--tone-accent)]"
                      : "bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {t(p.labelZh, p.labelEn)}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span>{t("标准输出", "Formatted output")}</span>
                <span className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {hasTrueMinus
                    ? "U+2212 True Minus"
                    : isFallbackDash
                      ? "U+2014 Em-Dash"
                      : compact
                        ? fmtLocale === "zh"
                          ? "万 / 亿"
                          : "K / M / B"
                        : "tabular-nums"}
                </span>
              </div>
              <div className="tone-tabular mt-2 text-2xl font-semibold tracking-tight break-words text-[var(--tone-ink)]">
                {formattedOutput}
              </div>
            </div>

            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span>{t("双语与紧凑换算", "Bilingual & compact")}</span>
                <span className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))]">
                  {fmtLocale === "zh" ? "en-US" : "zh-CN"}
                </span>
              </div>
              <div className="mt-2.5 space-y-1.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
                <div className="flex items-center justify-between gap-2 text-[var(--tone-ink-secondary)]">
                  <span>{t("对应语言", "Counterpart locale")}</span>
                  <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
                    {formatToneNumber(parsedNum, {
                      locale: fmtLocale === "zh" ? "en" : "zh",
                      compact,
                      currency: currencyMode === "none" ? undefined : currencyMode,
                    })}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-[var(--tone-ink-secondary)]">
                  <span>{t("货币格式", "Currency format")}</span>
                  <span className="tone-tabular font-medium text-[var(--tone-ink)]">
                    {counterpartCurrency}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 23 · Charting Data (数据可视化)
 * ========================================================================== */

const CATEGORICAL_SWATCHES = [
  { step: 1, token: "--tone-chart-1", group: "neutral" as const },
  { step: 2, token: "--tone-chart-2", group: "neutral" as const },
  { step: 3, token: "--tone-chart-3", group: "neutral" as const },
  { step: 4, token: "--tone-chart-4", group: "ink" as const },
  { step: 5, token: "--tone-chart-5", group: "ink" as const },
  { step: 6, token: "--tone-chart-6", group: "ink" as const },
  { step: 7, token: "--tone-chart-7", group: "ink" as const },
  { step: 8, token: "--tone-chart-8", group: "ink" as const },
] as const;

const SEQUENTIAL_SWATCHES = [1, 2, 3, 4, 5] as const;

const CHART_MONTHS = [
  { id: "m1", zh: "1月", en: "Jan", current: 54, baseline: 44, secondary: 36 },
  { id: "m2", zh: "2月", en: "Feb", current: 72, baseline: 51, secondary: 45 },
  { id: "m3", zh: "3月", en: "Mar", current: 68, baseline: 49, secondary: 52 },
  { id: "m4", zh: "4月", en: "Apr", current: 94, baseline: 58, secondary: 61 },
  { id: "m5", zh: "5月", en: "May", current: 102, baseline: 63, secondary: 59 },
  { id: "m6", zh: "6月", en: "Jun", current: 114, baseline: 67, secondary: 74 },
] as const;

const HEATMAP_WEEKS: ReadonlyArray<ReadonlyArray<1 | 2 | 3 | 4 | 5>> = [
  [1, 2, 3, 2, 4, 3, 1],
  [2, 3, 4, 5, 4, 2, 1],
  [1, 2, 2, 3, 4, 3, 2],
  [2, 4, 5, 4, 5, 3, 2],
  [1, 3, 4, 3, 4, 5, 3],
];

const HEATMAP_DAYS_ZH = ["一", "二", "三", "四", "五", "六", "日"] as const;
const HEATMAP_DAYS_EN = ["M", "T", "W", "T", "F", "S", "S"] as const;

const DIVERGING_METRICS = [
  { id: "retention", zh: "30 日留存", en: "30d Retention", delta: 9.4 },
  { id: "conversion", zh: "工作区激活", en: "Activation", delta: 6.8 },
  { id: "latency", zh: "P95 延迟", en: "P95 Latency", delta: -4.6 },
  { id: "errors", zh: "回归报错", en: "Error Rate", delta: -11.5 },
] as const;

function chartX(idx: number): number {
  return 36 + idx * 66;
}

function chartY(val: number): number {
  return 136 - (val / 120) * 112;
}

function buildChartPolyline(key: "current" | "baseline" | "secondary"): string {
  return CHART_MONTHS.map((pt, i) => `${i === 0 ? "M" : "L"} ${chartX(i)} ${chartY(pt[key])}`).join(
    " "
  );
}

type ChartSeriesFocus = "all" | "current" | "secondary" | "baseline";

function ChartingTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-guidelines", locale);
  const [seriesFocus, setSeriesFocus] = React.useState<ChartSeriesFocus>("all");
  const [activeMonthIdx, setActiveMonthIdx] = React.useState<number>(5);
  const [hoveredCell, setHoveredCell] = React.useState<{
    week: number;
    day: number;
    level: number;
  } | null>(null);
  const { copiedKey, copy } = useCopyToken();

  const activePoint = CHART_MONTHS[activeMonthIdx] ?? CHART_MONTHS[5];
  const seriesOpacity = (key: Exclude<ChartSeriesFocus, "all">) =>
    seriesFocus === "all" || seriesFocus === key ? 1 : 0.22;

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-chart-1..3",
      value: "3 Architectural Neutrals",
      note: t("基准与背景序列优先用中性灰", "Architectural neutrals for baselines"),
      swatch: "var(--tone-chart-2)",
    },
    {
      token: "--tone-chart-4..8",
      value: "5 OKLCH Semantic Inks",
      note: t("红橙/翡翠/琥珀/靛蓝/钴蓝五色序列", "Tomato, Jade, Amber, Indigo, Blue"),
      swatch: "var(--tone-chart-4)",
    },
    {
      token: "--tone-chart-seq-1..5",
      value: "5-Step Sequential",
      note: t("热力矩阵与密度梯度", "Heatmap & density progression"),
      swatch: "var(--tone-chart-seq-4)",
    },
    {
      token: "--tone-chart-div-pos / neg",
      value: "Teal / Crimson",
      note: t("发散涨跌配 +/- 符号双编码", "Diverging deltas with +/- signs"),
      swatch: "var(--tone-chart-div-pos)",
    },
    {
      token: "--tone-border-subtle",
      value: "1px Gridline",
      note: t("极淡横向网格线，去掉多余装饰", "Faint horizontal gridlines only"),
      swatch: "var(--tone-border-subtle)",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
          <ToneSegmentedControl
            ariaLabel={t("高亮图表序列", "Focus chart series")}
            size="sm"
            value={seriesFocus}
            onChange={setSeriesFocus}
            options={[
              { value: "all", label: t("全部序列", "All series") },
              { value: "current", label: t("当期", "Current") },
              { value: "secondary", label: t("原生端", "Native") },
              { value: "baseline", label: t("对比基线", "Baseline") },
            ]}
          />
        </div>
      </SystemControlBar>

      <SystemStageFrame
        id="charting-stage"
        label={t("图表色阶与双编码", "Chart palettes & dual encoding")}
      >
        <div className="space-y-5">
          {/* Top: Categorical Multi-Series Trend + Interactive Swatch Strip */}
          <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t("活跃组件使用趋势", "Active adoption")}
                  </span>
                  <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t(activePoint.zh, activePoint.en)}
                  </span>
                </div>
                <div className="tone-tabular mt-1 flex flex-wrap items-center gap-3 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded-[var(--tone-radius-pill)] bg-[var(--tone-chart-4)]" />
                    <span>{t("当期", "Current")}</span>
                    <span className="tone-tabular text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {activePoint.current}k
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 border-t-[1.5px] border-dotted border-[var(--tone-chart-5)]" />
                    <span>{t("原生端", "Native")}</span>
                    <span className="tone-tabular text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {activePoint.secondary}k
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 border-t-[1.5px] border-dashed border-[var(--tone-chart-2)]" />
                    <span>{t("对比基线", "Baseline")}</span>
                    <span className="tone-tabular text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {activePoint.baseline}k
                    </span>
                  </span>
                </div>
              </div>
              {(() => {
                const deltaPct = Math.round(
                  ((activePoint.current - activePoint.baseline) / activePoint.baseline) * 100
                );
                const isUp = deltaPct >= 0;
                return (
                  <ToneBadge tone={isUp ? "success" : "warning"} className="tone-tabular">
                    {isUp ? `+${deltaPct}%` : `${deltaPct}%`}
                  </ToneBadge>
                );
              })()}
            </div>

            <div className="tone-scrollbar overflow-x-auto">
              <svg
                viewBox="0 0 400 162"
                className="h-44 w-full min-w-[300px]"
                role="img"
                aria-label={t("三序列趋势对比图", "Three-series trend chart")}
              >
                {/* Minimal horizontal gridlines */}
                {[0, 40, 80, 120].map((tick) => {
                  const y = chartY(tick);
                  return (
                    <g key={tick}>
                      <line
                        x1={30}
                        y1={y}
                        x2={384}
                        y2={y}
                        stroke={tick === 0 ? "var(--tone-border)" : "var(--tone-border-subtle)"}
                        strokeWidth={1}
                      />
                      <text
                        x={26}
                        y={y + 4}
                        textAnchor="end"
                        fill="var(--tone-ink-muted)"
                        fontSize={12}
                        className="tone-tabular"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {/* Active vertical crosshair */}
                <line
                  x1={chartX(activeMonthIdx)}
                  y1={20}
                  x2={chartX(activeMonthIdx)}
                  y2={136}
                  stroke="var(--tone-border-strong)"
                  strokeWidth={1}
                  strokeDasharray="2 3"
                />

                {/* Baseline series: warm neutral */}
                <path
                  d={buildChartPolyline("baseline")}
                  fill="none"
                  stroke="var(--tone-chart-2)"
                  strokeWidth={1.6}
                  strokeDasharray="5 3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={seriesOpacity("baseline")}
                />

                {/* Secondary series: Radix Jade */}
                <path
                  d={buildChartPolyline("secondary")}
                  fill="none"
                  stroke="var(--tone-chart-5)"
                  strokeWidth={1.75}
                  strokeDasharray="2 3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={seriesOpacity("secondary")}
                />

                {/* Primary series: Radix Tomato */}
                <path
                  d={buildChartPolyline("current")}
                  fill="none"
                  stroke="var(--tone-chart-4)"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={seriesOpacity("current")}
                />

                {/* Interactive Points + Distinct Dual-Encoded Markers */}
                {CHART_MONTHS.map((pt, idx) => {
                  const cx = chartX(idx);
                  const isActive = idx === activeMonthIdx;
                  const cyCur = chartY(pt.current);
                  const cySec = chartY(pt.secondary);
                  const cyBase = chartY(pt.baseline);
                  return (
                    <g
                      key={pt.id}
                      tabIndex={0}
                      role="button"
                      aria-label={(() => {
                        const label = t(pt.zh, pt.en);
                        return t("{zh}：当期 {current}k", "{en}: {current}k", {
                          zh: label,
                          en: label,
                          current: pt.current,
                        });
                      })()}
                      onMouseEnter={() => setActiveMonthIdx(idx)}
                      onFocus={() => setActiveMonthIdx(idx)}
                      onClick={() => setActiveMonthIdx(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveMonthIdx(idx);
                        }
                      }}
                      className="tone-focus cursor-pointer"
                    >
                      <rect x={cx - 26} y={16} width={52} height={138} fill="transparent" />

                      {/* Baseline diamond marker */}
                      <polygon
                        points={`${cx},${cyBase - 3.5} ${cx + 3.5},${cyBase} ${cx},${cyBase + 3.5} ${cx - 3.5},${cyBase}`}
                        fill="var(--tone-bg)"
                        stroke="var(--tone-chart-2)"
                        strokeWidth={1.5}
                        opacity={seriesOpacity("baseline")}
                      />

                      {/* Secondary square marker */}
                      <rect
                        x={cx - 3}
                        y={cySec - 3}
                        width={6}
                        height={6}
                        rx={1}
                        fill="var(--tone-bg)"
                        stroke="var(--tone-chart-5)"
                        strokeWidth={1.5}
                        opacity={seriesOpacity("secondary")}
                      />

                      {/* Primary circle marker */}
                      <circle
                        cx={cx}
                        cy={cyCur}
                        r={isActive ? 4.2 : 3.2}
                        fill={isActive ? "var(--tone-chart-4)" : "var(--tone-bg)"}
                        stroke="var(--tone-chart-4)"
                        strokeWidth={1.8}
                        opacity={seriesOpacity("current")}
                      />

                      <text
                        x={cx}
                        y={156}
                        textAnchor="middle"
                        fill={isActive ? "var(--tone-ink)" : "var(--tone-ink-muted)"}
                        fontSize={12}
                        fontWeight={isActive ? 600 : 400}
                        className="tone-tabular"
                      >
                        {t(pt.zh, pt.en)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* 8-Step Categorical Click-to-Copy Swatch Bar */}
            <div className="mt-3 border-t border-[var(--tone-border-subtle)] pt-3">
              <div className="mb-2 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                {t("分类色板", "Categorical")}
              </div>
              <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                {CATEGORICAL_SWATCHES.map((sw) => {
                  const copied = copiedKey === sw.token;
                  return (
                    <button
                      key={sw.token}
                      type="button"
                      onClick={() => copy(sw.token, `var(${sw.token})`)}
                      className="tone-focus group flex min-h-[44px] min-w-0 cursor-pointer flex-col justify-center gap-1 rounded-[var(--tone-radius-sm)] py-1 text-center"
                    >
                      <div
                        style={{ backgroundColor: `var(${sw.token})` }}
                        className="h-6 w-full rounded-[var(--tone-radius-sm)] ring-1 ring-[var(--tone-border-strong)] transition-transform duration-[var(--tone-dur-micro)] ring-inset group-hover:-translate-y-0.5"
                      />
                      <span className="tone-tabular block truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {copied ? "✓" : `c-${sw.step}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Grid: 5-Step Sequential Heatmap + 3-Step Diverging Delta Bars */}
          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Sequential Heatmap */}
            <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("每周活跃度", "Weekly activity")}
                </span>
                {hoveredCell ? (
                  <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {`${t("第", "W")}${hoveredCell.week + 1}${t("周", "")} · ${hoveredCell.level}/5`}
                  </span>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <div className="grid grid-cols-7 gap-1.5 text-center text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {HEATMAP_DAYS_ZH.map((zh, i) => {
                    const en = HEATMAP_DAYS_EN[i]!;
                    return <span key={`${en}-${i}`}>{t(zh, en)}</span>;
                  })}
                </div>
                <div className="space-y-1.5">
                  {HEATMAP_WEEKS.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-cols-7 gap-1.5">
                      {week.map((level, dIdx) => (
                        <button
                          key={`${wIdx}-${dIdx}`}
                          type="button"
                          onMouseEnter={() => setHoveredCell({ week: wIdx, day: dIdx, level })}
                          onFocus={() => setHoveredCell({ week: wIdx, day: dIdx, level })}
                          onClick={() => copy(`seq-${level}`, `var(--tone-chart-seq-${level})`)}
                          style={{ backgroundColor: `var(--tone-chart-seq-${level})` }}
                          className="tone-focus flex h-9 w-full cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] ring-1 ring-[var(--tone-border-subtle)] transition-transform duration-[var(--tone-dur-micro)] ring-inset hover:scale-[1.04] sm:h-7"
                          aria-label={t(
                            "第 {v0} 周第 {v1} 天 · 强度 {level}",
                            "Week {v0} Day {v1} Level {level}",
                            { v0: wIdx + 1, v1: dIdx + 1, level }
                          )}
                        >
                          <span
                            className={[
                              "tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-medium",
                              level === 5
                                ? "text-[var(--tone-ink-on-accent)]"
                                : level === 4
                                  ? "text-[var(--tone-ink)] dark:text-[var(--tone-ink-on-accent)]"
                                  : "text-[var(--tone-ink)]",
                            ].join(" ")}
                          >
                            {level}
                          </span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-2.5">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("低", "Low")}
                </span>
                <div className="flex items-center gap-0.5">
                  {SEQUENTIAL_SWATCHES.map((step) => (
                    <button
                      key={step}
                      type="button"
                      onClick={() => copy(`seq-leg-${step}`, `var(--tone-chart-seq-${step})`)}
                      className="tone-focus tone-touch-target inline-flex min-h-[36px] min-w-[28px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)]"
                      aria-label={`--tone-chart-seq-${step}`}
                      title={`--tone-chart-seq-${step}`}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: `var(--tone-chart-seq-${step})` }}
                        className="block h-3.5 w-6 rounded-[var(--tone-radius-sm)] ring-1 ring-[var(--tone-border-strong)] ring-inset"
                      />
                    </button>
                  ))}
                </div>
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("高", "High")}
                </span>
              </div>
            </div>

            {/* Diverging Delta Bars */}
            <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("核心指标变化", "Key metric changes")}
                </span>
              </div>

              <div className="space-y-3">
                {DIVERGING_METRICS.map((m) => {
                  const isPos = m.delta >= 0;
                  const widthPct = Math.min(100, (Math.abs(m.delta) / 16) * 100);
                  const formatted = `${formatToneNumber(m.delta, { locale, decimals: 1, signDisplay: "always" })}%`;

                  return (
                    <div key={m.id} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))]">
                        <span className="truncate font-medium text-[var(--tone-ink-secondary)]">
                          {t(m.zh, m.en)}
                        </span>
                        <span
                          className={[
                            "tone-tabular inline-flex shrink-0 items-center gap-1 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold",
                            isPos
                              ? "text-[var(--tone-success-ink)]"
                              : "text-[var(--tone-danger-ink)]",
                          ].join(" ")}
                        >
                          {isPos ? (
                            <ArrowUpRight
                              size={12}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                            />
                          ) : (
                            <ArrowDownRight
                              size={12}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                            />
                          )}
                          <span>{formatted}</span>
                        </span>
                      </div>

                      <div className="relative grid h-5 grid-cols-2 items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1">
                        {/* Zero axis hairline */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[var(--tone-border-strong)]"
                        />
                        {/* Negative left half */}
                        <div className="flex justify-end pr-0.5">
                          {!isPos && (
                            <div
                              style={{
                                width: `${widthPct}%`,
                                backgroundColor: "var(--tone-chart-div-neg)",
                                backgroundImage:
                                  "repeating-linear-gradient(-45deg, transparent 0 4px, color-mix(in srgb, var(--tone-bg-surface) 28%, transparent) 4px 6px)",
                              }}
                              className="h-3 rounded-l-[var(--tone-radius-sm)] transition-[width] duration-[var(--tone-dur-control)]"
                            />
                          )}
                        </div>
                        {/* Positive right half */}
                        <div className="flex justify-start pl-0.5">
                          {isPos && (
                            <div
                              style={{
                                width: `${widthPct}%`,
                                backgroundColor: "var(--tone-chart-div-pos)",
                              }}
                              className="h-3 rounded-r-[var(--tone-radius-sm)] transition-[width] duration-[var(--tone-dur-control)]"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-2.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    style={{
                      backgroundColor: "var(--tone-chart-div-neg)",
                      backgroundImage:
                        "repeating-linear-gradient(-45deg, transparent 0 3px, color-mix(in srgb, var(--tone-bg-surface) 32%, transparent) 3px 5px)",
                    }}
                    className="h-3 w-3 rounded-[var(--tone-radius-sm)]"
                  />
                  <span>{t("下降", "Down")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-[var(--tone-radius-sm)] bg-[var(--tone-chart-div-pos)]" />
                  <span>{t("上升", "Up")}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 24 · Entering Data & Forms (数据输入与表单)
 * ========================================================================== */

function validateWorkEmail(value: string, t: LocaleCopyFn): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return t(
      "请输入工作邮箱 — 用于接收团队邀请，例如 alex@studio.dev",
      "Work email required — used for team invites, e.g. alex@studio.dev"
    );
  }
  if (!trimmed.includes("@")) {
    return t(
      "缺少 @ 符号 — 请输入完整邮箱地址，例如 alex@studio.dev",
      "Missing @ symbol — enter a full email such as alex@studio.dev"
    );
  }
  const parts = trimmed.split("@");
  const domain = parts[1] ?? "";
  if (!parts[0] || !domain.includes(".") || domain.endsWith(".")) {
    return t(
      "域名格式不完整 — 补全有效后缀（如 .com / .dev）即可通过",
      "Incomplete domain — add a valid domain suffix such as .com or .dev"
    );
  }
  return null;
}

function validateSlug(value: string, t: LocaleCopyFn): string | null {
  const trimmed = value.trim();
  if (trimmed.length < 3) {
    return t(
      "标识过短 — 至少输入 3 个字符（如 tone-core）",
      "Slug too short — enter at least 3 characters (e.g. tone-core)"
    );
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(trimmed)) {
    return t(
      "含非法字符 — 仅支持小写字母、数字与单个连字符，请改为如 tone-studio",
      "Invalid characters — use lowercase letters, digits, and hyphens (e.g. tone-studio)"
    );
  }
  return null;
}

function EnteringDataTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-guidelines", locale);
  const [markerStyle, setMarkerStyle] = React.useState<"optional" | "asterisk">("optional");
  const [email, setEmail] = React.useState("");
  const [slugVal, setSlugVal] = React.useState("");
  const [role, setRole] = React.useState("design");
  const [note, setNote] = React.useState("");

  const [emailTouched, setEmailTouched] = React.useState(false);
  const [slugTouched, setSlugTouched] = React.useState(false);
  const [emailWasInvalid, setEmailWasInvalid] = React.useState(false);
  const [slugWasInvalid, setSlugWasInvalid] = React.useState(false);
  const [submitted, setSubmitted] = React.useState<{
    email: string;
    slug: string;
    role: string;
  } | null>(null);

  const rawEmailErr = validateWorkEmail(email, t);
  const rawSlugErr = validateSlug(slugVal, t);

  // Reward Early, Punish Late: only show errors after blur/submit; clear live onChange once valid.
  const emailError = emailTouched ? rawEmailErr : null;
  const slugError = slugTouched ? rawSlugErr : null;

  const emailRecovered = emailTouched && emailWasInvalid && !rawEmailErr;
  const slugRecovered = slugTouched && slugWasInvalid && !rawSlugErr;

  const handleReset = () => {
    setEmail("");
    setSlugVal("");
    setRole("design");
    setNote("");
    setEmailTouched(false);
    setSlugTouched(false);
    setEmailWasInvalid(false);
    setSlugWasInvalid(false);
    setSubmitted(null);
  };

  const handleFillInvalid = () => {
    setEmail("alex@");
    setSlugVal("Tone Studio!");
    setEmailTouched(true);
    setSlugTouched(true);
    setEmailWasInvalid(true);
    setSlugWasInvalid(true);
    setSubmitted(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    setSlugTouched(true);
    if (rawEmailErr) setEmailWasInvalid(true);
    if (rawSlugErr) setSlugWasInvalid(true);
    if (rawEmailErr || rawSlugErr) {
      setSubmitted(null);
      return;
    }
    setSubmitted({ email: email.trim(), slug: slugVal.trim(), role });
  };

  const isFormDirty = Boolean(email || slugVal || note || emailTouched || slugTouched || submitted);

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-danger",
      value: "Radix Red",
      note: t("失焦或提交后显示的错误框", "Error border revealed onBlur/onSubmit"),
      swatch: "var(--tone-danger)",
    },
    {
      token: "--tone-success-ink",
      value: "Radix Jade",
      note: t("校验通过后即时给出回执", "Immediate confirmation once valid"),
      swatch: "var(--tone-success-ink)",
    },
    {
      token: "--tone-input-trough",
      value: "Inset Surface",
      note: t("输入框凹槽区分可编辑区域", "Subtle trough for editable inputs"),
      swatch: "var(--tone-bg-surface)",
    },
    {
      token: "--tone-control-h",
      value: "36px (default)",
      note: t("输入框与下拉、按钮严格同高", "Unified height across form controls"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex flex-wrap items-center gap-2">
          <ToneSegmentedControl
            size="sm"
            value={markerStyle}
            onChange={setMarkerStyle}
            options={[
              {
                value: "optional",
                label: t("只标选填项", "Mark optional"),
              },
              {
                value: "asterisk",
                label: t("必填加红星", "Asterisk on all"),
              },
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ToneButton variant="secondary" size="xs" onClick={handleFillInvalid}>
            {t("填入无效样本", "Fill invalid")}
          </ToneButton>
          {isFormDirty && (
            <ToneButton variant="ghost" size="xs" onClick={handleReset}>
              <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("重置", "Reset")}</span>
            </ToneButton>
          )}
        </div>
      </SystemControlBar>

      <SystemStageFrame id="data-entry-form" label={t("表单校验与录入", "Validation & data entry")}>
        <form
          onSubmit={handleSubmit}
          onKeyDown={guardImeEnter}
          noValidate
          className="mx-auto max-w-xl space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ToneField
              name="work-email"
              label={
                <span className="inline-flex items-center gap-1.5">
                  <span>{t("工作邮箱", "Work email")}</span>
                  {emailRecovered && (
                    <span className="inline-flex items-center gap-0.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-success-ink)]">
                      <Check size={12} strokeWidth={2} absoluteStrokeWidth />
                      {t("已修正", "Fixed")}
                    </span>
                  )}
                </span>
              }
              required={markerStyle === "asterisk"}
              error={emailError}
            >
              <ToneInput
                type="email"
                value={email}
                locale={locale}
                placeholder="alex@studio.dev"
                error={Boolean(emailError)}
                onChange={(e) => {
                  const next = e.target.value;
                  setEmail(next);
                  setSubmitted(null);
                  if (emailTouched && validateWorkEmail(next, t)) {
                    setEmailWasInvalid(true);
                  }
                }}
                onBlur={() => {
                  if (email.length > 0 || emailTouched) {
                    setEmailTouched(true);
                    if (validateWorkEmail(email, t)) setEmailWasInvalid(true);
                  }
                }}
              />
            </ToneField>

            <ToneField
              name="workspace-slug"
              label={
                <span className="inline-flex items-center gap-1.5">
                  <span>{t("工作区标识", "Workspace slug")}</span>
                  {slugRecovered && (
                    <span className="inline-flex items-center gap-0.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-success-ink)]">
                      <Check size={12} strokeWidth={2} absoluteStrokeWidth />
                      {t("已修正", "Fixed")}
                    </span>
                  )}
                </span>
              }
              required={markerStyle === "asterisk"}
              hint={
                !slugError
                  ? t("小写字母、数字与连字符", "Lowercase letters, digits, hyphens")
                  : undefined
              }
              error={slugError}
            >
              <ToneInput
                value={slugVal}
                locale={locale}
                placeholder="tone-studio"
                error={Boolean(slugError)}
                onChange={(e) => {
                  const next = e.target.value;
                  setSlugVal(next);
                  setSubmitted(null);
                  if (slugTouched && validateSlug(next, t)) {
                    setSlugWasInvalid(true);
                  }
                }}
                onBlur={() => {
                  if (slugVal.length > 0 || slugTouched) {
                    setSlugTouched(true);
                    if (validateSlug(slugVal, t)) setSlugWasInvalid(true);
                  }
                }}
              />
            </ToneField>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ToneField
              name="team-role"
              label={t("团队职能", "Team role")}
              required={markerStyle === "asterisk"}
            >
              <ToneSelect
                value={role}
                onValueChange={(val) => {
                  setRole(val);
                  setSubmitted(null);
                }}
                locale={locale}
                options={[
                  { value: "design", label: t("设计系统", "Design Systems") },
                  { value: "eng", label: t("前端工程", "Frontend Engineering") },
                  { value: "product", label: t("产品规划", "Product Management") },
                  { value: "mobile", label: t("移动开发", "Mobile Engineering") },
                ]}
              />
            </ToneField>

            <ToneField
              name="billing-note"
              label={t("账单备注", "Billing note")}
              optionalLabel={markerStyle === "optional" ? t("选填", "Optional") : undefined}
            >
              <ToneInput
                value={note}
                locale={locale}
                placeholder={t("例如：成本中心 #204", "e.g. Cost center #204")}
                onChange={(e) => setNote(e.target.value)}
              />
            </ToneField>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[var(--tone-border-subtle)] pt-4">
            {isFormDirty && (
              <ToneButton type="button" variant="ghost" size="sm" onClick={handleReset}>
                {t("清空", "Clear")}
              </ToneButton>
            )}
            <ToneButton type="submit" variant="primary" size="sm">
              {t("创建工作区", "Create workspace")}
            </ToneButton>
          </div>

          {submitted && (
            <div
              role="status"
              aria-live="polite"
              className="flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))]"
            >
              <span className="inline-flex min-w-0 items-center gap-2 text-[var(--tone-ink)]">
                <CheckCircle2
                  size={15}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="shrink-0 text-[var(--tone-success-ink)]"
                />
                <span className="truncate">
                  {submitted.slug} · {submitted.email}
                </span>
              </span>
              <span className="shrink-0 font-medium text-[var(--tone-success-ink)]">
                {t("已创建", "Created")}
              </span>
            </div>
          )}
        </form>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 25 · Feedback & Alerts (反馈与通知)
 * ========================================================================== */

type FeedbackTierId = "inline" | "banner" | "toast" | "inbox";

function createInitialNotifications(t: LocaleCopyFn): ToneNotificationItem[] {
  return [
    {
      id: "n-1",
      title: t("林溪 在「组件库」里提到了你", "Lin mentioned you in Components"),
      body: t(
        "暗色模式下的边线对比度已经调好，麻烦确认一下。",
        "The dark-mode border contrast is fixed — please take a look."
      ),
      category: "mention",
      timestamp: t("2 分钟前", "2m ago"),
      read: false,
      actor: t("林溪", "Lin"),
    },
    {
      id: "n-2",
      title: t("等你确认：同步到 Figma", "Waiting on you: sync to Figma"),
      body: t("最新改动已打包完成，确认后会同步到团队库。", "Latest changes are ready to sync."),
      category: "approval",
      timestamp: t("18 分钟前", "18m ago"),
      read: false,
      actor: "CI",
    },
    {
      id: "n-3",
      title: t("v1.0 已通过全部检查", "v1.0 passed every check"),
      body: t("全部条目在亮色与暗色下都已验收。", "Verified in both light and dark modes."),
      category: "system",
      timestamp: t("1 小时前", "1h ago"),
      read: true,
      actor: "Tone",
    },
  ];
}

function FeedbackStageInner({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-guidelines", locale);
  const { toast } = useToneToast();
  const [activeTier, setActiveTier] = React.useState<FeedbackTierId>("inline");
  const [inlineErrorActive, setInlineErrorActive] = React.useState(true);
  const [bannerVisible, setBannerVisible] = React.useState(true);
  const [bannerKey, setBannerKey] = React.useState(1);
  const [undoCount, setUndoCount] = React.useState(0);
  const [quietHours, setQuietHours] = React.useState(false);
  const [notifications, setNotifications] = React.useState<ToneNotificationItem[]>(() =>
    createInitialNotifications(t)
  );
  const prevLocaleRef = React.useRef(locale);

  React.useEffect(() => {
    if (prevLocaleRef.current === locale) return;
    prevLocaleRef.current = locale;
    setNotifications(createInitialNotifications(t));
  }, [locale, t]);

  const triggerToastWithUndo = () => {
    setActiveTier("toast");
    toast({
      title: t("已归档「Q4 评审草稿」", 'Archived "Q4 Review Draft"'),
      tone: "success",
      duration: 4500,
      action: {
        label: t("撤销", "Undo"),
        onClick: () => {
          setUndoCount((c) => c + 1);
        },
      },
    });
  };

  const triggerBanner = () => {
    setActiveTier("banner");
    setBannerVisible(true);
    setBannerKey((k) => k + 1);
  };

  const triggerInline = () => {
    setActiveTier("inline");
    setInlineErrorActive((v) => !v);
  };

  const pushUnreadNotification = () => {
    setActiveTier("inbox");
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: t("新评论：视觉规范评审", "New comment: Visual spec review"),
        body: t(
          "第三版封面已经上传，方便的时候看一下。",
          "The third cover draft is uploaded — have a look when you can."
        ),
        category: "update",
        timestamp: t("刚刚", "Just now"),
        read: false,
        actor: t("陈舟", "Chen"),
      },
      ...prev,
    ]);
  };

  const scopeRows = [
    {
      id: "inline" as const,
      tier: t("就地提示", "Inline"),
      scope: t("字段或卡片旁", "Next to a field"),
      urgency: t("直到改好", "Until fixed"),
      rule: t("紧贴出错的输入框", "Points at the input"),
    },
    {
      id: "banner" as const,
      tier: t("页顶提醒", "Page banner"),
      scope: t("整个页面", "Whole page"),
      urgency: t("常驻，可手动关闭", "Stays until dismissed"),
      rule: t("存储空间、离线、维护中", "Quota, offline, maintenance"),
    },
    {
      id: "toast" as const,
      tier: t("轻提示", "Toast"),
      scope: t("操作结果", "Action result"),
      urgency: t("几秒后自动消失", "Fades in seconds"),
      rule: t("成功确认与撤销", "Confirmations and undo"),
    },
    {
      id: "inbox" as const,
      tier: t("通知中心", "Inbox"),
      scope: t("异步消息", "Async messages"),
      urgency: t("有未读才提醒", "Badge only when unread"),
      rule: t("提及、审批、构建结果", "Mentions, approvals, builds"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex flex-wrap items-center gap-2">
          <ToneButton
            size="xs"
            variant={activeTier === "inline" ? "primary" : "secondary"}
            onClick={triggerInline}
          >
            {t("就地报错", "Inline error")}
          </ToneButton>
          <ToneButton
            size="xs"
            variant={activeTier === "banner" ? "primary" : "secondary"}
            onClick={triggerBanner}
          >
            {t("页顶提醒", "Page banner")}
          </ToneButton>
          <ToneButton
            size="xs"
            variant={activeTier === "toast" ? "primary" : "secondary"}
            onClick={triggerToastWithUndo}
          >
            {t("轻提示 + 撤销", "Toast with undo")}
          </ToneButton>
          <ToneButton
            size="xs"
            variant={activeTier === "inbox" ? "primary" : "secondary"}
            onClick={pushUnreadNotification}
          >
            {t("未读通知", "Inbox item")}
          </ToneButton>
        </div>
        {undoCount > 0 && (
          <ToneBadge tone="success" className="tone-tabular">
            {t("已撤销 {undoCount} 次", "Undone ×{undoCount}", { undoCount })}
          </ToneBadge>
        )}
      </SystemControlBar>

      <SystemStageFrame
        id="feedback-tiers"
        label={t("反馈层级与通知", "Feedback tiers & notifications")}
        actions={
          <ToneNotificationCenter
            items={notifications}
            locale={locale}
            align="end"
            quietHours={quietHours}
            onQuietHoursChange={setQuietHours}
            onMarkRead={(id) =>
              setNotifications((prev) =>
                prev.map((item) => (item.id === id ? { ...item, read: true } : item))
              )
            }
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((item) => ({ ...item, read: true })))
            }
          />
        }
      >
        <div className="space-y-4">
          {/* Tier 2: Page-top Banner */}
          {bannerVisible ? (
            <ToneBanner
              key={bannerKey}
              tone="warning"
              locale={locale}
              dismissible
              onDismiss={() => setBannerVisible(false)}
              title={t("存储空间已用到 92%", "Storage at 92%")}
              action={
                <ToneButton
                  size="xs"
                  variant="secondary"
                  onClick={() => {
                    setBannerVisible(false);
                    toast({
                      title: t("已清理 1.4 GB 过期产物", "Cleared 1.4 GB stale artifacts"),
                      tone: "info",
                    });
                  }}
                >
                  {t("清理缓存", "Clean cache")}
                </ToneButton>
              }
            >
              {t(
                "存储空间快满了，清理后可以继续上传。",
                "Almost full — clear some space to keep uploading."
              )}
            </ToneBanner>
          ) : (
            <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] ring-1 ring-[var(--tone-border-subtle)] ring-inset">
              <span>{t("页顶提醒已关闭", "Banner dismissed")}</span>
              <ToneButton size="xs" variant="ghost" onClick={triggerBanner}>
                {t("重新显示", "Restore")}
              </ToneButton>
            </div>
          )}

          {/* Tier 1: Local Inline Error */}
          <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <ToneField
              name="webhook-endpoint"
              label={t("通知回调地址", "Notification endpoint")}
              error={
                inlineErrorActive
                  ? t(
                      "需要以 https:// 开头，否则通知无法送达",
                      "Must start with https:// or notifications won't be delivered"
                    )
                  : null
              }
            >
              <ToneInput
                readOnly
                value={
                  inlineErrorActive
                    ? "http://hooks.internal.local/v1"
                    : "https://hooks.tonenote.dev/v1"
                }
                error={inlineErrorActive}
                locale={locale}
              />
            </ToneField>
            <div className="flex items-center justify-between gap-2">
              <span
                aria-live="polite"
                className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]"
              >
                {!inlineErrorActive ? t("地址已可用", "Endpoint ready") : null}
              </span>
              <ToneButton size="xs" variant="secondary" onClick={triggerInline}>
                {inlineErrorActive ? t("改用 HTTPS", "Use HTTPS") : t("制造错误", "Force error")}
              </ToneButton>
            </div>
          </div>

          {/* Scope & Urgency Matrix */}
          <div className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
            <table className="w-full min-w-[520px] border-collapse text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
              <thead>
                <tr className="border-b border-[var(--tone-border-subtle)] text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <th className="px-3.5 py-2.5 font-medium">{t("方式", "Type")}</th>
                  <th className="px-3.5 py-2.5 font-medium">{t("出现位置", "Where")}</th>
                  <th className="px-3.5 py-2.5 font-medium">{t("停留时间", "How long")}</th>
                  <th className="px-3.5 py-2.5 font-medium">{t("适用场景", "Use for")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                {scopeRows.map((row) => {
                  const selected = activeTier === row.id;
                  return (
                    <tr
                      key={row.id}
                      onClick={() => {
                        if (row.id === "inline") triggerInline();
                        else if (row.id === "banner") triggerBanner();
                        else if (row.id === "toast") triggerToastWithUndo();
                        else pushUnreadNotification();
                      }}
                      className={[
                        "cursor-pointer transition-colors",
                        selected
                          ? "bg-[var(--tone-bg-selected)]"
                          : "hover:bg-[var(--tone-bg-hover)]",
                      ].join(" ")}
                    >
                      <td className="px-3.5 py-3 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        <button
                          type="button"
                          aria-pressed={selected}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (row.id === "inline") triggerInline();
                            else if (row.id === "banner") triggerBanner();
                            else if (row.id === "toast") triggerToastWithUndo();
                            else pushUnreadNotification();
                          }}
                          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] text-start font-semibold text-[var(--tone-ink)]"
                        >
                          {row.tier}
                        </button>
                      </td>
                      <td className="px-3.5 py-3 text-[var(--tone-ink-secondary)]">{row.scope}</td>
                      <td className="px-3.5 py-3 text-[var(--tone-ink-muted)]">{row.urgency}</td>
                      <td className="px-3.5 py-3 text-[var(--tone-ink-secondary)]">{row.rule}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </SystemStageFrame>
    </div>
  );
}

function FeedbackTopic({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const t = useLocaleCopy("system-guidelines", locale);

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-info / --tone-info-soft",
      value: "Radix Blue",
      note: t("中性系统通知与同步回执", "Neutral informational banners & toasts"),
      swatch: "var(--tone-info)",
    },
    {
      token: "--tone-warning / --tone-warning-soft",
      value: "Radix Amber",
      note: t("配额提醒与可恢复警告", "Quota warnings & recoverable alerts"),
      swatch: "var(--tone-warning)",
    },
    {
      token: "--tone-danger / --tone-danger-soft",
      value: "Radix Red",
      note: t("阻断性错误（Inline / Banner）", "Blocking errors (Inline / Banner)"),
      swatch: "var(--tone-danger)",
    },
    {
      token: "--tone-z-toast",
      value: "70",
      note: t("Toast 堆叠高于弹窗与弹层", "Toast stack sits above dialogs & popovers"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <ToneToaster position="inline">
        <FeedbackStageInner locale={locale} />
      </ToneToaster>
      {children ? <div className="min-w-0 space-y-10 pt-5">{children}</div> : null}
      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 27 · Modality & Presentation (模态与呈现)
 * ========================================================================== */

type ReleaseStatus = "draft" | "review" | "ready";

function ModalityTopic({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const t = useLocaleCopy("system-guidelines", locale);
  const defaultReviewer = t("陈舟", "Chen Zhou");
  const defaultNotes = t(
    "已完成明暗双模式对比度审计与移动端 390px 验收。",
    "Light/dark contrast audit and 390px mobile pass complete."
  );
  const [status, setStatus] = React.useState<ReleaseStatus>("review");
  const [reviewer, setReviewer] = React.useState(defaultReviewer);
  const [notes, setNotes] = React.useState(defaultNotes);

  React.useEffect(() => {
    setReviewer((prev) => (prev === "陈舟" || prev === "Chen Zhou" ? defaultReviewer : prev));
    setNotes((prev) =>
      prev === "已完成明暗双模式对比度审计与移动端 390px 验收。" ||
      prev === "Light/dark contrast audit and 390px mobile pass complete."
        ? defaultNotes
        : prev
    );
  }, [defaultReviewer, defaultNotes]);

  const [popoverOpen, setPopoverOpen] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [fullscreenOpen, setFullscreenOpen] = React.useState(false);
  const [published, setPublished] = React.useState(false);
  const [lastEvent, setLastEvent] = React.useState<string>("");

  const fullscreenTriggerRef = React.useRef<HTMLButtonElement | null>(null);
  const fullscreenExitRef = React.useRef<HTMLButtonElement | null>(null);

  const closeFullscreen = React.useCallback(
    (reason: "esc" | "button") => {
      setFullscreenOpen(false);
      setLastEvent(
        reason === "esc"
          ? t("已按 Esc 退出全屏", "Left fullscreen via Esc")
          : t("已退出全屏", "Left fullscreen")
      );
      window.requestAnimationFrame(() => {
        fullscreenTriggerRef.current?.focus();
      });
    },
    [t]
  );

  const fullscreenPanelRef = React.useRef<HTMLDivElement | null>(null);
  const closeFullscreenOnEsc = React.useCallback(() => closeFullscreen("esc"), [closeFullscreen]);
  const { zIndex: fullscreenZIndex } = useDialogA11y(
    fullscreenOpen,
    fullscreenPanelRef,
    closeFullscreenOnEsc,
    { lockScroll: true, restoreFocus: true, closeOnEscape: true }
  );

  const statusMeta: Record<
    ReleaseStatus,
    { labelZh: string; labelEn: string; tone: "neutral" | "warning" | "success" }
  > = {
    draft: { labelZh: "草稿", labelEn: "Draft", tone: "neutral" },
    review: { labelZh: "评审中", labelEn: "In Review", tone: "warning" },
    ready: { labelZh: "可发布", labelEn: "Ready", tone: "success" },
  };

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "Popover · --tone-z-popover",
      value: "60 · Non-Modal",
      note: t("轻量浮层就地调整，不打断当前页面", "Lightweight anchored edit"),
    },
    {
      token: "Sheet · --tone-z-modal",
      value: "50 · Side Context",
      note: t("侧滑抽屉，保留主画布参照", "Side drawer preserving canvas"),
    },
    {
      token: "Dialog · role=dialog",
      value: "50 · Blocking",
      note: t("明确决策与焦点陷阱", "Explicit blocking decision"),
    },
    {
      token: "Fullscreen Focus",
      value: "Inset 0 · Esc Exit",
      note: t("长时专注编辑，退出归还焦点", "Distraction-free focus + Esc return"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemStageFrame
        id="modality-spectrum"
        label={t("打断程度对照", "Modality spectrum")}
        actions={
          published || lastEvent ? (
            <div className="flex items-center gap-2">
              {lastEvent ? (
                <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {lastEvent}
                </span>
              ) : null}
              {published ? (
                <ToneButton
                  size="xs"
                  variant="ghost"
                  onClick={() => {
                    setPublished(false);
                    setStatus("review");
                    setLastEvent("");
                  }}
                >
                  <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("重置", "Reset")}</span>
                </ToneButton>
              ) : null}
            </div>
          ) : undefined
        }
      >
        <div className="space-y-4">
          {/* Single Compact Workspace Card */}
          <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t("ToneNote v2.4 发布检查单", "ToneNote v2.4 Release Checklist")}
                  </span>
                  <ToneBadge tone={published ? "success" : statusMeta[status].tone}>
                    {published
                      ? t("已发布", "Published")
                      : t(statusMeta[status].labelZh, statusMeta[status].labelEn)}
                  </ToneBadge>
                </div>
                <p className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {notes}
                </p>
                <div className="flex items-center gap-2 pt-1 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span>{t("负责人：", "Owner:")}</span>
                  <span className="font-medium text-[var(--tone-ink)]">{reviewer}</span>
                </div>
              </div>
            </div>

            {/* 4 Interactive Modality Triggers (Risk-Matched) */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {/* 1. Non-modal Popover (instant reversible status) */}
                <TonePopover
                  open={popoverOpen}
                  onOpenChange={(open) => {
                    setPopoverOpen(open);
                    if (!open) {
                      setLastEvent(t("浮层已关闭", "Popover closed"));
                    }
                  }}
                  locale={locale}
                  title={t("切换状态", "Change status")}
                  trigger={
                    <ToneButton size="sm" variant="secondary">
                      <Tag size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{t("切换状态", "Change status")}</span>
                    </ToneButton>
                  }
                >
                  <TonePopoverBody className="w-56 space-y-1">
                    {(["draft", "review", "ready"] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setStatus(opt);
                          setPublished(false);
                          setPopoverOpen(false);
                          setLastEvent(
                            t("状态改成了「{v0}」", 'Status is now "{v0}"', {
                              v0: t(statusMeta[opt].labelZh, statusMeta[opt].labelEn),
                            })
                          );
                        }}
                        className={[
                          "tone-focus tone-touch-target flex min-h-[38px] w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] px-2.5 py-2 text-left text-[length:calc(13.5px*var(--tone-font-scale,1))] transition-colors",
                          status === opt
                            ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                            : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]",
                        ].join(" ")}
                      >
                        <span>{t(statusMeta[opt].labelZh, statusMeta[opt].labelEn)}</span>
                        {status === opt && (
                          <Check
                            size={13}
                            strokeWidth={2}
                            absoluteStrokeWidth
                            className="text-[var(--tone-accent)]"
                          />
                        )}
                      </button>
                    ))}
                  </TonePopoverBody>
                  <TonePopoverFooter>
                    <span className="mr-auto">
                      <ToneKbd>Esc</ToneKbd>
                    </span>
                    <ToneButton size="xs" variant="ghost" onClick={() => setPopoverOpen(false)}>
                      {t("完成", "Done")}
                    </ToneButton>
                  </TonePopoverFooter>
                </TonePopover>

                {/* 2. Side Sheet (contextual editing) */}
                <ToneButton
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setSheetOpen(true);
                    setLastEvent(t("侧滑面板已打开", "Side panel opened"));
                  }}
                >
                  <PanelRight size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("侧滑编辑", "Edit in sheet")}</span>
                </ToneButton>

                {/* 3. Fullscreen Focus (long-form editing) */}
                <ToneButton
                  ref={fullscreenTriggerRef}
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setFullscreenOpen(true);
                    setLastEvent(t("已进入全屏", "Entered fullscreen"));
                  }}
                >
                  <Maximize2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("全屏写作", "Fullscreen edit")}</span>
                </ToneButton>
              </div>

              {/* 4. Blocking Dialog (reserved strictly for irreversible public release) */}
              <ToneButton
                size="sm"
                variant="primary"
                disabled={published}
                onClick={() => {
                  setDialogOpen(true);
                  setLastEvent(t("发布确认弹窗已打开", "Publish dialog opened"));
                }}
              >
                <span>
                  {published ? t("已发布 v2.4", "v2.4 published") : t("发布 v2.4", "Publish v2.4")}
                </span>
              </ToneButton>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* Side Sheet */}
      <ToneSheet
        open={sheetOpen}
        onClose={() => {
          setSheetOpen(false);
          setLastEvent(t("侧滑面板已关闭", "Side panel closed"));
        }}
        side="right"
        locale={locale}
        title={t("编辑评审信息", "Edit review details")}
        footer={
          <>
            <ToneButton
              size="sm"
              variant="secondary"
              onClick={() => {
                setSheetOpen(false);
                setLastEvent(t("已取消", "Canceled"));
              }}
            >
              {t("取消", "Cancel")}
            </ToneButton>
            <ToneButton
              size="sm"
              variant="primary"
              onClick={() => {
                setSheetOpen(false);
                setLastEvent(t("已保存修改", "Changes saved"));
              }}
            >
              {t("保存变更", "Save changes")}
            </ToneButton>
          </>
        }
      >
        <div className="space-y-4">
          <ToneField label={t("负责人", "Owner")}>
            <ToneInput
              value={reviewer}
              locale={locale}
              onKeyDown={guardImeEnter}
              onChange={(e) => setReviewer(e.target.value)}
            />
          </ToneField>
          <ToneField label={t("发布说明", "Release notes")}>
            <ToneInput
              value={notes}
              locale={locale}
              onKeyDown={guardImeEnter}
              onChange={(e) => setNotes(e.target.value)}
            />
          </ToneField>
        </div>
      </ToneSheet>

      {/* Blocking Dialog — Irreversible public release with clear consequences */}
      <ToneDialog
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          setLastEvent(t("确认弹窗已关闭", "Dialog dismissed"));
        }}
        locale={locale}
        maxWidth="sm"
        title={t("正式发布 ToneNote v2.4？", "Publish ToneNote v2.4?")}
        description={t(
          "发布后该版本号不可撤回，所有已接入项目将收到更新通知。",
          "This version cannot be unpublished once live, and connected projects will be notified."
        )}
        footer={
          <>
            <ToneButton
              size="sm"
              variant="secondary"
              onClick={() => {
                setDialogOpen(false);
                setLastEvent(t("已取消", "Canceled"));
              }}
            >
              {t("取消", "Cancel")}
            </ToneButton>
            <ToneButton
              size="sm"
              variant="primary"
              onClick={() => {
                setStatus("ready");
                setPublished(true);
                setDialogOpen(false);
                setLastEvent(t("已正式发布 v2.4", "Published v2.4"));
              }}
            >
              {t("发布 v2.4", "Publish v2.4")}
            </ToneButton>
          </>
        }
      >
        <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3.5 py-3 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
          <div className="font-medium text-[var(--tone-ink)]">
            {t("负责人：", "Owner: ")}
            {reviewer}
          </div>
          <div className="mt-1">{notes}</div>
        </div>
      </ToneDialog>

      {/* Fullscreen Focus Container */}
      {fullscreenOpen && (
        <div
          ref={fullscreenPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t("全屏写作页", "Fullscreen editor")}
          style={{ zIndex: fullscreenZIndex }}
          className="fixed inset-0 flex flex-col bg-[var(--tone-bg)]"
        >
          <ToneGlass
            as="header"
            tier="bar"
            rounded="md"
            className="flex items-center justify-between gap-3 rounded-none border-x-0 border-t-0 px-4 py-3 sm:px-6"
          >
            <span className="min-w-0 truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("ToneNote v2.4 发布检查单", "ToneNote v2.4 Release Checklist")}
            </span>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden items-center gap-1 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] sm:inline-flex">
                <ToneKbd>Esc</ToneKbd>
                <span>{t("退出", "Exit")}</span>
              </span>
              <ToneButton
                ref={fullscreenExitRef}
                size="sm"
                variant="secondary"
                onClick={() => closeFullscreen("button")}
              >
                <Minimize2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("退出全屏", "Exit fullscreen")}</span>
              </ToneButton>
            </div>
          </ToneGlass>

          <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-4 px-5 py-8">
            <ToneField label={t("发布说明", "Release notes")}>
              <ToneInput
                value={notes}
                locale={locale}
                onKeyDown={guardImeEnter}
                onChange={(e) => setNotes(e.target.value)}
              />
            </ToneField>
            <ToneField label={t("负责人", "Owner")}>
              <ToneInput
                value={reviewer}
                locale={locale}
                onKeyDown={guardImeEnter}
                onChange={(e) => setReviewer(e.target.value)}
              />
            </ToneField>
            <div className="flex items-center justify-end gap-2 pt-2">
              <ToneButton size="sm" variant="secondary" onClick={() => closeFullscreen("button")}>
                {t("取消", "Cancel")}
              </ToneButton>
              <ToneButton size="sm" variant="primary" onClick={() => closeFullscreen("button")}>
                {t("保存并返回画布", "Save & return")}
              </ToneButton>
            </div>
          </div>
        </div>
      )}

      {children ? <div className="min-w-0 space-y-10 pt-5">{children}</div> : null}

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 30 · Undo & Destructive Confirmation (撤销与破坏性确认)
 * ========================================================================== */

const WORKSPACE_TARGET_NAME = "tonenote-prod";

function UndoDestructiveTopic({
  locale,
  embedded = false,
}: {
  locale: Locale;
  embedded?: boolean;
}) {
  const t = useLocaleCopy("system-guidelines", locale);

  // Tier 1: Reversible Archive -> Instant + Undo bar (no modal!)
  const [archived, setArchived] = React.useState(false);
  const [undoSeconds, setUndoSeconds] = React.useState(0);
  const undoInterval = React.useRef<number | null>(null);

  // Tier 2: Single-item irreversible -> ConfirmDialog (Cancel focused first)
  const [draftDeleted, setDraftDeleted] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  // Tier 3: Workspace-wide destruction -> Typed Name OR Slide-to-Confirm
  const [unlockMode, setUnlockMode] = React.useState<"type" | "slide">("type");
  const [typedName, setTypedName] = React.useState("");
  const [destroyed, setDestroyed] = React.useState(false);

  React.useEffect(() => {
    return () => {
      if (undoInterval.current) window.clearInterval(undoInterval.current);
    };
  }, []);

  const handleArchiveNow = () => {
    if (undoInterval.current) window.clearInterval(undoInterval.current);
    setArchived(true);
    setUndoSeconds(8);
    undoInterval.current = window.setInterval(() => {
      setUndoSeconds((s) => {
        if (s <= 1) {
          if (undoInterval.current) window.clearInterval(undoInterval.current);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };

  const handleUndoArchive = () => {
    if (undoInterval.current) window.clearInterval(undoInterval.current);
    setArchived(false);
    setUndoSeconds(0);
  };

  const handleResetAll = () => {
    handleUndoArchive();
    setDraftDeleted(false);
    setConfirmOpen(false);
    setTypedName("");
    setDestroyed(false);
  };

  const exactMatch = typedName.trim() === WORKSPACE_TARGET_NAME;
  const hasInteracted = archived || draftDeleted || destroyed || typedName.length > 0;

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "Tier 1 · Reversible",
      value: "Instant + Undo Bar",
      note: t("可撤销操作直接执行，并提供撤销入口", "Immediate execution with Undo"),
    },
    {
      token: "Tier 2 · Single Delete",
      value: "ToneConfirmDialog",
      note: t("默认聚焦取消，明确危险动词", "Cancel focused first, clear verb"),
      swatch: "var(--tone-danger)",
    },
    {
      token: "Tier 3 · Global Destroy",
      value: "Exact Match / Slide",
      note: t("输入精确名称或滑动确认", "Typed exact name or ToneSlideToConfirm"),
      swatch: "var(--tone-danger-solid)",
    },
    {
      token: "role='alertdialog'",
      value: "ARIA Modal",
      note: t("高危确认声明 alertdialog 语义", "Semantic alertdialog for danger prompts"),
    },
  ];

  return (
    <section
      id={embedded ? "undo-destructive-tiers" : undefined}
      data-system-toc={embedded ? t("可撤销与破坏性分级", "Undo & destructive tiers") : undefined}
      className={
        embedded
          ? "min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-5 border-t border-[var(--tone-border-subtle)] pt-10 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
          : "min-w-0 space-y-5"
      }
    >
      {embedded ? (
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("可撤销与破坏性分级", "Undo & destructive tiers")}
        </h2>
      ) : null}
      <SystemStageFrame
        id={embedded ? "undo-destructive-tiers-stage" : "undo-destructive-tiers"}
        tocLabel={!embedded ? t("可撤销与破坏性分级", "Undo & destructive tiers") : undefined}
        actions={
          hasInteracted ? (
            <ToneButton size="xs" variant="ghost" onClick={handleResetAll}>
              <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("重新开始", "Start over")}</span>
            </ToneButton>
          ) : undefined
        }
      >
        <div className="space-y-4">
          {/* Tier 1: Low-risk Reversible -> Immediate + Undo Bar */}
          <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("可以撤销的操作", "Reversible actions")}
            </div>

            {!archived ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
                <div className="min-w-0">
                  <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("Q4 设计评审纪要", "Q4 Design Review Notes")}
                  </div>
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("林溪 · 2 小时前更新", "Lin Xi · Updated 2h ago")}
                  </div>
                </div>
                <ToneButton size="xs" variant="secondary" onClick={handleArchiveNow}>
                  <Archive size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("移出并归档", "Archive")}</span>
                </ToneButton>
              </div>
            ) : (
              <ToneGlass
                tier="floating"
                rounded="lg"
                className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  <CheckCircle2
                    size={14}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="shrink-0 text-[var(--tone-success)]"
                  />
                  <span className="truncate">
                    {t("已归档「Q4 设计评审纪要」", 'Archived "Q4 Design Review Notes"')}
                  </span>
                  {undoSeconds > 0 && (
                    <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      ({undoSeconds}s)
                    </span>
                  )}
                </div>
                <ToneButton size="xs" variant="primary" onClick={handleUndoArchive}>
                  <Undo2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("撤销归档", "Undo")}</span>
                </ToneButton>
              </ToneGlass>
            )}
          </div>

          {/* Tier 2: Medium-risk Single-Item Irreversible -> ConfirmDialog */}
          <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("永久删除单项", "Permanent single delete")}
            </div>

            {!draftDeleted ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
                <div className="min-w-0">
                  <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("旧版变量迁移草稿", "Legacy Token Migration Draft")}
                  </div>
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("含 14 条评论 · 3 天前", "14 comments · 3d ago")}
                  </div>
                </div>
                <ToneButton size="xs" variant="destructive" onClick={() => setConfirmOpen(true)}>
                  <Trash2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("彻底删除草稿", "Delete draft")}</span>
                </ToneButton>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span>{t("草稿已永久删除", "Draft permanently deleted")}</span>
                <ToneButton size="xs" variant="ghost" onClick={() => setDraftDeleted(false)}>
                  {t("重置", "Reset")}
                </ToneButton>
              </div>
            )}
          </div>

          {/* Tier 3: High-risk Global Destruction -> Exact Name OR Slide-to-Confirm */}
          <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("删除工作区", "Destroy workspace")}
              </span>
              <ToneSegmentedControl
                size="sm"
                value={unlockMode}
                onChange={(v) => {
                  setUnlockMode(v);
                  setDestroyed(false);
                }}
                options={[
                  { value: "type", label: t("输入名称", "Type name") },
                  {
                    value: "slide",
                    label: t("滑动确认", "Slide gesture"),
                  },
                ]}
              />
            </div>

            {!destroyed ? (
              unlockMode === "type" ? (
                <div className="space-y-2.5 border-t border-[var(--tone-border-subtle)] pt-3">
                  <div className="flex items-center justify-between gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                    <span>
                      {t(
                        "输入 {WORKSPACE_TARGET_NAME} 以确认删除",
                        "Type {WORKSPACE_TARGET_NAME} to confirm",
                        { WORKSPACE_TARGET_NAME }
                      )}
                    </span>
                    {exactMatch ? (
                      <span className="font-medium text-[var(--tone-success-ink)]">
                        {t("名称已匹配", "Matched")}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <div className="min-w-0 flex-1">
                      <ToneInput
                        value={typedName}
                        locale={locale}
                        placeholder={WORKSPACE_TARGET_NAME}
                        aria-label={t(
                          "输入 {WORKSPACE_TARGET_NAME} 以确认删除",
                          "Type {WORKSPACE_TARGET_NAME} to confirm",
                          { WORKSPACE_TARGET_NAME }
                        )}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            if (isImeComposing(e)) {
                              e.preventDefault();
                              return;
                            }
                            if (exactMatch) {
                              e.preventDefault();
                              setDestroyed(true);
                            }
                          }
                        }}
                        onChange={(e) => setTypedName(e.target.value)}
                      />
                    </div>
                    <ToneButton
                      variant="destructive"
                      size="sm"
                      disabled={!exactMatch}
                      onClick={() => setDestroyed(true)}
                      className="shrink-0"
                    >
                      <Trash2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{t("删除工作区", "Destroy workspace")}</span>
                    </ToneButton>
                  </div>
                </div>
              ) : (
                <div className="border-t border-[var(--tone-border-subtle)] pt-3">
                  <ToneSlideToConfirm
                    fill
                    size="md"
                    label={t(
                      "右滑确认删除 {WORKSPACE_TARGET_NAME}",
                      "Slide to destroy {WORKSPACE_TARGET_NAME}",
                      { WORKSPACE_TARGET_NAME }
                    )}
                    successLabel={t("已确认删除", "Destruction confirmed")}
                    onConfirm={() => {
                      setDestroyed(true);
                    }}
                  />
                </div>
              )
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] px-3.5 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-danger-ink)]">
                <span className="font-medium">
                  {t(
                    "工作区 {WORKSPACE_TARGET_NAME} 已开始删除",
                    "Workspace {WORKSPACE_TARGET_NAME} queued for permanent deletion",
                    { WORKSPACE_TARGET_NAME }
                  )}
                </span>
                <ToneButton
                  size="xs"
                  variant="secondary"
                  onClick={() => {
                    setDestroyed(false);
                    setTypedName("");
                  }}
                >
                  {t("重置", "Reset")}
                </ToneButton>
              </div>
            )}
          </div>
        </div>
      </SystemStageFrame>

      {/* Real ToneConfirmDialog for Tier 2 */}
      <ToneConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          setDraftDeleted(true);
        }}
        destructive
        locale={locale}
        title={t("永久删除「旧版变量迁移草稿」？", 'Delete "Legacy Token Migration Draft"?')}
        message={t(
          "删除后该草稿及关联评论将无法恢复。",
          "This draft and its comments cannot be recovered."
        )}
        cancelLabel={t("取消", "Cancel")}
        confirmLabel={t("彻底删除草稿", "Delete draft")}
      />

      {!embedded ? (
        <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
      ) : null}
    </section>
  );
}

/* ==========================================================================
 * 28 · Searching & Commands (搜索与命令)
 * ========================================================================== */

type CommandCategory = "all" | "actions" | "pages" | "tokens";

interface MiniCommandItem {
  id: string;
  category: Exclude<CommandCategory, "all">;
  titleZh: string;
  titleEn: string;
  meta: string;
  shortcut?: string;
  icon: "command" | "palette" | "layers" | "terminal" | "settings" | "file";
}

const MINI_COMMANDS: readonly MiniCommandItem[] = [
  {
    id: "cmd-dark",
    category: "actions",
    titleZh: "切换深色模式",
    titleEn: "Toggle Dark Mode",
    meta: "dark-mode · theme",
    shortcut: "⌘D",
    icon: "palette",
  },
  {
    id: "cmd-glass",
    category: "pages",
    titleZh: "玻璃与材质",
    titleEn: "Glass & Materials",
    meta: "/system/materials · glass",
    icon: "layers",
  },
  {
    id: "cmd-dialog",
    category: "pages",
    titleZh: "弹窗与浮层",
    titleEn: "Dialogs & Overlays",
    meta: "/components/dialog · modal",
    icon: "file",
  },
  {
    id: "cmd-ai-token",
    category: "tokens",
    titleZh: "--tone-ai 紫靛语义变量",
    titleEn: "--tone-ai Semantic Indigo Token",
    meta: "--tone-ai / --tone-ai-ink",
    icon: "palette",
  },
  {
    id: "cmd-invite",
    category: "actions",
    titleZh: "邀请团队成员",
    titleEn: "Invite Teammates",
    meta: "team · members",
    shortcut: "⌘⇧I",
    icon: "command",
  },
  {
    id: "cmd-density",
    category: "tokens",
    titleZh: "界面密度：紧凑 / 标准 / 宽松",
    titleEn: "UI Density Levels",
    meta: "compact · default · spacious",
    icon: "settings",
  },
];

function renderCommandIcon(kind: MiniCommandItem["icon"]) {
  const props = { size: 14, strokeWidth: TONE_ICON_STROKE, absoluteStrokeWidth: true } as const;
  switch (kind) {
    case "palette":
      return <Palette {...props} />;
    case "layers":
      return <Layers {...props} />;
    case "terminal":
      return <Terminal {...props} />;
    case "settings":
      return <Settings {...props} />;
    case "file":
      return <FileText {...props} />;
    default:
      return <Command {...props} />;
  }
}

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return <>{text}</>;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);
  return (
    <>
      {before}
      <mark className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] px-1 font-semibold text-[var(--tone-accent-ink)]">
        {match}
      </mark>
      {after}
    </>
  );
}

function SearchingTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-guidelines", locale);
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<CommandCategory>("all");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [recentQueries, setRecentQueries] = React.useState<string[]>([
    "glass",
    "--tone-ai",
    "dark",
  ]);
  const [executedLabel, setExecutedLabel] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return MINI_COMMANDS.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      const hay = `${item.titleZh} ${item.titleEn} ${item.meta}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, category]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query, category]);

  const executeItem = (item: MiniCommandItem) => {
    const label = t(item.titleZh, item.titleEn);
    setExecutedLabel(label);
    const trimmed = query.trim();
    if (trimmed && !recentQueries.includes(trimmed)) {
      setRecentQueries((prev) => [trimmed, ...prev].slice(0, 4));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isImeComposing(e)) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) setActiveIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      executeItem(filtered[activeIndex]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setQuery("");
      setCategory("all");
    }
  };

  const resetSearch = () => {
    setQuery("");
    setCategory("all");
    setExecutedLabel(null);
    inputRef.current?.focus();
  };

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-dur-instant",
      value: "0ms",
      note: t("↑/↓ 键盘游标高亮零延迟切换", "0ms highlight on ↑/↓ keyboard cursor"),
    },
    {
      token: "--tone-accent-soft / ink",
      value: "Match Highlight",
      note: t("高亮匹配的关键词", "Subtle semantic query match highlight"),
      swatch: "var(--tone-accent-soft)",
    },
    {
      token: "--tone-bg-selected",
      value: "Active Row",
      note: t("当前键盘选中项底色", "Focused command row surface"),
      swatch: "var(--tone-bg-selected)",
    },
    {
      token: "isComposing guard",
      value: "IME Safe",
      note: t("中文选字回车不误触发执行", "Blocks premature Enter during CJK IME"),
    },
  ];

  const categories: ReadonlyArray<{ id: CommandCategory; zh: string; en: string }> = [
    { id: "all", zh: "全部", en: "All" },
    { id: "actions", zh: "命令", en: "Actions" },
    { id: "pages", zh: "页面", en: "Pages" },
    { id: "tokens", zh: "Token", en: "Tokens" },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex flex-wrap items-center gap-2">
          <ToneButton
            size="xs"
            variant="secondary"
            onClick={() => {
              setCategory("all");
              setQuery("glass");
              inputRef.current?.focus();
            }}
          >
            {t("试试 “glass”", 'Try "glass"')}
          </ToneButton>
          <ToneButton
            size="xs"
            variant="secondary"
            onClick={() => {
              setCategory("all");
              setQuery("zero-match");
              inputRef.current?.focus();
            }}
          >
            {t("模拟无结果", "Test no results")}
          </ToneButton>
          {(query || category !== "all") && (
            <ToneButton size="xs" variant="ghost" onClick={resetSearch}>
              <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("清空", "Clear")}</span>
            </ToneButton>
          )}
        </div>
        <span className="inline-flex items-center gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <ToneKbd>↑</ToneKbd>
          <ToneKbd>↓</ToneKbd>
          <ToneKbd>↵</ToneKbd>
          <ToneKbd>Esc</ToneKbd>
        </span>
      </SystemControlBar>

      <SystemStageFrame
        id="search-command"
        label={t("搜索与命令面板", "Search & command palette")}
        actions={
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {t("{length} 项", "{length} results", { length: filtered.length })}
          </span>
        }
      >
        <div className="mx-auto max-w-xl overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-md)]">
          {/* Search Input Row */}
          <div className="border-b border-[var(--tone-border-subtle)] px-2 py-1.5">
            <ToneInput
              ref={inputRef}
              locale={locale}
              surface="ghost"
              size="sm"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              clearable
              onClear={() => setQuery("")}
              leadingIcon={
                <Search
                  size={15}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="shrink-0 text-[var(--tone-ink-muted)]"
                />
              }
              trailing={
                !query ? (
                  <ToneKbd variant="plain" className="pointer-events-none pe-1">
                    ⌘K
                  </ToneKbd>
                ) : undefined
              }
              placeholder={t(
                "搜索命令、页面或 --tone 变量…",
                "Search actions, pages, or --tone tokens…"
              )}
              aria-label={t("搜索命令", "Search commands")}
            />
          </div>

          {/* Category Filter Chips + Recent Queries */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3.5 py-2">
            <ToneSegmentedControl
              ariaLabel={t("命令分类筛选", "Filter command category")}
              size="sm"
              value={category}
              onChange={setCategory}
              options={categories.map((cat) => ({
                value: cat.id,
                label: t(cat.zh, cat.en),
              }))}
            />

            {!query && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("最近：", "Recent:")}
                </span>
                {recentQueries.map((rq) => (
                  <button
                    key={rq}
                    type="button"
                    onClick={() => {
                      setQuery(rq);
                      inputRef.current?.focus();
                    }}
                    className="tone-focus tone-touch-target inline-flex min-h-[30px] cursor-pointer items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-strong)] hover:text-[var(--tone-ink)]"
                  >
                    {rq}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Results List OR Graceful Zero-Result Recovery */}
          <div className="p-2">
            {filtered.length > 0 ? (
              <ul
                role="listbox"
                aria-label={t("匹配命令", "Matching commands")}
                className="space-y-0.5"
              >
                {filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const title = t(item.titleZh, item.titleEn);
                  return (
                    <li key={item.id} role="option" aria-selected={isActive}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => executeItem(item)}
                        /* Zero-transition highlight per Tone motion spec */
                        className={[
                          "tone-focus flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left",
                          isActive
                            ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                            : "text-[var(--tone-ink-secondary)]",
                        ].join(" ")}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={
                              isActive
                                ? "shrink-0 text-[var(--tone-accent)]"
                                : "shrink-0 text-[var(--tone-ink-muted)]"
                            }
                          >
                            {renderCommandIcon(item.icon)}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium">
                              <HighlightMatch text={title} query={query} />
                            </span>
                            <span className="block truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                              <HighlightMatch text={item.meta} query={query} />
                            </span>
                          </span>
                        </span>

                        <span className="flex shrink-0 items-center gap-1.5">
                          {item.shortcut ? (
                            <ToneKbd>{item.shortcut}</ToneKbd>
                          ) : isActive ? (
                            <CornerDownLeft
                              size={12}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                              className="text-[var(--tone-ink-muted)]"
                            />
                          ) : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <ToneEmptyState
                compact
                icon={<Search size={17} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
                title={t("未找到与 “{query}” 匹配的结果", 'No matches for "{query}"', { query })}
                action={
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <ToneButton size="xs" variant="primary" onClick={resetSearch}>
                      {t("清除筛选与关键词", "Clear filters")}
                    </ToneButton>
                    <ToneButton
                      size="xs"
                      variant="secondary"
                      onClick={() => {
                        setCategory("all");
                        setQuery("dialog");
                      }}
                    >
                      dialog
                    </ToneButton>
                    <ToneButton
                      size="xs"
                      variant="secondary"
                      onClick={() => {
                        setCategory("all");
                        setQuery("--tone-ai");
                      }}
                    >
                      --tone-ai
                    </ToneButton>
                  </div>
                }
              />
            )}
          </div>

          {/* Execution Footer Receipt */}
          {executedLabel ? (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                <CheckCircle2
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="shrink-0 text-[var(--tone-success-ink)]"
                />
                <span className="truncate text-[var(--tone-ink)]">
                  {t("已执行：{executedLabel}", "Executed: {executedLabel}", { executedLabel })}
                </span>
              </span>
            </div>
          ) : null}
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * Group Export Router
 * ========================================================================== */

export function GuidelinesCoreGroupTopic({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
  embedded?: boolean;
}): React.ReactElement | null {
  switch (slug) {
    case "writing":
      return <WritingTopic locale={locale} />;
    case "charting":
      return <ChartingTopic locale={locale} />;
    case "entering-data":
      return <EnteringDataTopic locale={locale} />;
    case "feedback":
      return <FeedbackTopic locale={locale} />;
    case "modality":
      return (
        <ModalityTopic locale={locale}>
          <UndoDestructiveTopic locale={locale} embedded />
        </ModalityTopic>
      );
    case "searching":
      return <SearchingTopic locale={locale} />;
    default:
      return null;
  }
}
