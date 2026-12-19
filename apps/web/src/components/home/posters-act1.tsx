import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { TONE_INSTANT_TRANSITION } from "@registry/systems/brands/tone/modules/motion-tokens";
import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import type { Locale } from "@tonenote/core";
import {
  Activity,
  AlertTriangle,
  Check,
  ChevronDown,
  CreditCard,
  Download,
  FileText,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

export type Act1PosterId =
  | "separation-of-concerns"
  | "progressive-disclosure"
  | "recognition-and-clarity";

export interface Act1PosterCopyEntry {
  readonly zhSentence: string;
  readonly enSentence: string;
  readonly zhBackSentence: string;
  readonly enBackSentence: string;
}

export const ACT1_POSTER_COPY: Readonly<Record<Act1PosterId, Act1PosterCopyEntry>> = {
  "separation-of-concerns": {
    zhSentence: "不同目的的内容各自独立，同一视图不混排无关任务。",
    enSentence: "Keep distinct purposes separate; never mix unrelated tasks in one view.",
    zhBackSentence: "告警、文档与账单全挤在同一屏。",
    enBackSentence: "Alerts, docs, and billing collide in one screen.",
  },
  "progressive-disclosure": {
    zhSentence: "高频操作直达眼前，默认项静默生效，低频高阶按需展开。",
    enSentence: "Frequent actions up front, defaults silent, advanced tools on demand.",
    zhBackSentence: "所有底层参数铺满首屏，主操作反而被淹没。",
    enBackSentence: "Raw parameters flood the screen and bury the primary action.",
  },
  "recognition-and-clarity": {
    zhSentence: "控件靠外形就能看出用法，选项摆出来选，文案直说对象与动作。",
    enSentence: "Clear affordances, visible choices, concrete verb-object labels.",
    zhBackSentence: "让人背神秘代号，最后点一个含糊的「提交」。",
    enBackSentence: "Cryptic codes typed from memory, ending in Submit.",
  },
};

/* ==========================================================================
 * 02 · Separation of Concerns — Alder Grid (Alerts | Docs | Billing)
 * ========================================================================== */

type RoomId = "alerts" | "docs" | "billing";

export function SeparationPosterFront({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const [room, setRoom] = React.useState<RoomId>("alerts");

  const roomTransition = reduced
    ? TONE_INSTANT_TRANSITION
    : { duration: 0.16, ease: [0.23, 1, 0.32, 1] as const };

  return (
    <div className="flex flex-col gap-4">
      <div data-no-flip="true" onClick={(e) => e.stopPropagation()} className="flex justify-start">
        <ToneSegmentedControl<RoomId>
          ariaLabel={t("切换视图", "Switch view")}
          size="sm"
          locale={locale}
          value={room}
          onChange={setRoom}
          options={[
            {
              value: "alerts",
              label: t("告警", "Alerts"),
              icon: <Activity size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            },
            {
              value: "docs",
              label: t("文档", "Docs"),
              icon: <FileText size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            },
            {
              value: "billing",
              label: t("账单", "Billing"),
              icon: <CreditCard size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            },
          ]}
        />
      </div>

      <div className="min-h-[168px] border-t border-[var(--tone-border-subtle)] pt-3">
        <AnimatePresence mode="wait" initial={false}>
          {room === "alerts" ? (
            <motion.div
              key="alerts"
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
              transition={roomTransition}
              className="divide-y divide-[var(--tone-border-subtle)]"
            >
              {[
                {
                  node: t("北风母线", "Northwind Bus"),
                  note: t("负荷峰值已恢复正常", "Peak load normalized"),
                  time: "10:24",
                },
                {
                  node: t("港湾联络线", "Harbor Tie"),
                  note: t("固件 4.2 滚动完成", "Firmware 4.2 rolled out"),
                  time: "09:15",
                },
                {
                  node: t("雪松调峰站", "Cedar Peak"),
                  note: t("例行巡检报告已归档", "Routine check archived"),
                  time: t("昨天", "Yesterday"),
                },
              ].map((row) => (
                <div
                  key={row.node}
                  className="flex items-center justify-between gap-3 py-2.5 text-[length:var(--tone-text-caption)]"
                >
                  <div className="flex min-w-0 items-baseline gap-2.5">
                    <span className="shrink-0 font-medium text-[var(--tone-ink)]">{row.node}</span>
                    <span className="truncate text-[var(--tone-ink-secondary)]">{row.note}</span>
                  </div>
                  <span className="tone-tabular shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                    {row.time}
                  </span>
                </div>
              ))}
            </motion.div>
          ) : null}

          {room === "docs" ? (
            <motion.div
              key="docs"
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
              transition={roomTransition}
              className="space-y-2.5 py-2"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)]">
                  {t("Q4 负荷调度预案", "Q4 Dispatch Runbook")}
                </span>
                <span className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                  {t("已保存", "Saved")}
                </span>
              </div>
              <p className="text-[length:var(--tone-text-caption)] leading-[1.6] text-[var(--tone-ink-secondary)]">
                {t(
                  "冬季尖峰时段优先切入港湾联络线备用母线，保持主网频率在 50.0 ± 0.05 Hz。",
                  "Route peak winter demand to Harbor Tie reserve first to hold line frequency within 50.0 ± 0.05 Hz."
                )}
              </p>
            </motion.div>
          ) : null}

          {room === "billing" ? (
            <motion.div
              key="billing"
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
              transition={roomTransition}
              className="flex flex-wrap items-baseline justify-between gap-3 py-3"
            >
              <div>
                <div className="tone-tabular text-[length:calc(28px*var(--tone-font-scale,1))] leading-none font-semibold text-[var(--tone-ink)]">
                  {t("¥1,680", "$240")}
                  <span className="ms-1 text-[length:var(--tone-text-sm)] font-normal text-[var(--tone-ink-muted)]">
                    {t("/ 月", "/ mo")}
                  </span>
                </div>
                <div className="mt-1.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                  {t("下次续费 · 1 月 1 日", "Renews Jan 1")}
                </div>
              </div>
              <span className="tone-tabular font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
                Visa •••• 4242
              </span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function SeparationPosterBack({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)] px-3 py-1.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-warning-ink)]">
        <span className="inline-flex min-w-0 items-center gap-1.5">
          <AlertTriangle
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0"
          />
          <span className="truncate">
            {t("账单 3 天到期 · 14 条群聊 · 2 处文档冲突", "Invoice due · 14 chats · Doc conflict")}
          </span>
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 text-[length:var(--tone-text-xs)]">
          <div className="mb-1.5 flex items-center justify-between font-medium text-[var(--tone-ink)]">
            <span>{t("群聊", "Chat")}</span>
            <ToneBadge tone="destructive" size="sm" icon={null}>
              14
            </ToneBadge>
          </div>
          <div className="truncate text-[var(--tone-ink-muted)]">
            {t("陈：报警谁看一下", "Chen: check alert")}
          </div>
        </div>

        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 text-[length:var(--tone-text-xs)]">
          <div className="mb-1.5 truncate font-medium text-[var(--tone-ink)]">Runbook.md</div>
          <div className="truncate text-[var(--tone-danger-ink)]">
            {t("2 处冲突未保存", "2 conflicts")}
          </div>
        </div>

        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 text-[length:var(--tone-text-xs)]">
          <div className="mb-1.5 font-medium text-[var(--tone-ink)]">{t("账单", "Billing")}</div>
          <div className="tone-tabular text-[var(--tone-ink-muted)]">Visa • 4242</div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 03 · Essential First, Advanced on Demand — Alder Grid Report Export
 * ========================================================================== */

type ExportFormat = "png" | "svg" | "pdf";
type ExportScale = "1x" | "2x" | "3x";
type ColorSpace = "srgb" | "p3";

export function ProgressiveDisclosurePosterFront({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const [format, setFormat] = React.useState<ExportFormat>("pdf");
  const [scale, setScale] = React.useState<ExportScale>("2x");
  const [colorSpace, setColorSpace] = React.useState<ColorSpace>("p3");
  const [transparentBg, setTransparentBg] = React.useState(false);
  const [advancedOpen, setAdvancedOpen] = React.useState(false);
  const [exported, setExported] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleExport = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setExported(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setExported(false);
      timerRef.current = null;
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="truncate text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)]">
          {t("电网季报 · Q4", "Grid Report · Q4")}
        </span>
        <span className="tone-tabular shrink-0 font-mono text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
          A4 · 2.4 MB
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div data-no-flip="true" onClick={(e) => e.stopPropagation()}>
          <ToneSegmentedControl<ExportFormat>
            ariaLabel={t("导出格式", "Export format")}
            size="sm"
            value={format}
            onChange={setFormat}
            options={[
              { value: "pdf", label: "PDF" },
              { value: "png", label: "PNG" },
              { value: "svg", label: "SVG" },
            ]}
          />
        </div>

        <ToneButton size="md" variant="primary" onClick={handleExport} className="shrink-0">
          {exported ? (
            <>
              <Check size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("已导出", "Exported")}</span>
            </>
          ) : (
            <>
              <Download size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("导出", "Export")}</span>
            </>
          )}
        </ToneButton>
      </div>

      <div className="border-t border-[var(--tone-border-subtle)] pt-3">
        <button
          type="button"
          data-no-flip="true"
          aria-expanded={advancedOpen}
          onClick={(e) => {
            e.stopPropagation();
            setAdvancedOpen((prev) => !prev);
          }}
          className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
        >
          <span>{t("高级选项", "Advanced")}</span>
          <ChevronDown
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className={`transition-transform duration-[var(--tone-dur-control)] ${
              advancedOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <ToneCollapse open={advancedOpen}>
          <div
            data-no-flip="true"
            onClick={(e) => e.stopPropagation()}
            className="mt-3 space-y-2.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
                {t("倍率", "Scale")}
              </span>
              <ToneSegmentedControl<ExportScale>
                ariaLabel={t("输出倍率", "Resolution scale")}
                size="sm"
                value={scale}
                onChange={setScale}
                options={[
                  { value: "1x", label: "1x" },
                  { value: "2x", label: "2x" },
                  { value: "3x", label: "3x" },
                ]}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
                {t("色域", "Color space")}
              </span>
              <ToneSegmentedControl<ColorSpace>
                ariaLabel={t("色彩空间", "Color space")}
                size="sm"
                value={colorSpace}
                onChange={setColorSpace}
                options={[
                  { value: "srgb", label: "sRGB" },
                  { value: "p3", label: "P3" },
                ]}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
                {t("透明背景", "Transparent")}
              </span>
              <ToneSwitch
                checked={transparentBg}
                onCheckedChange={setTransparentBg}
                aria-label={t("透明背景", "Transparent background")}
              />
            </div>
          </div>
        </ToneCollapse>
      </div>
    </div>
  );
}

export function ProgressiveDisclosurePosterBack({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);

  const controls = [
    { label: "ICC Profile", value: "P3 v4" },
    { label: "DPI", value: "300" },
    { label: "Bit Depth", value: "16-bit" },
    { label: "Zlib", value: "Lv.7" },
    { label: "Chroma", value: "4:4:4" },
    { label: "Resampler", value: "Lanczos3" },
    { label: "Bleed", value: "3.0mm" },
    { label: "EXIF", value: "OFF" },
    { label: "SHA-256", value: "OFF" },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-1.5">
        {controls.map((ctrl) => (
          <div
            key={ctrl.label}
            className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 py-1.5"
          >
            <div className="truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
              {ctrl.label}
            </div>
            <div className="tone-tabular truncate font-mono text-[length:var(--tone-text-xs)] text-[var(--tone-ink)]">
              {ctrl.value}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-1.5 border-t border-[var(--tone-border)] pt-2.5">
        <span className="inline-flex h-7 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
          JSON
        </span>
        <span className="inline-flex h-7 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
          {t("重置", "Reset")}
        </span>
        <span className="inline-flex h-7 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
          {t("导出", "Export")}
        </span>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 06 · Recognition Over Recall — Pure Appearance Preview (Single Concern)
 * ========================================================================== */

type AppearanceMode = "light" | "dark" | "system";

export function RecognitionPosterFront({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const { derivedTheme } = useGallery();
  const [appearance, setAppearance] = React.useState<AppearanceMode>("dark");
  const [applied, setApplied] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  const lightPreviewStyle = derivedTheme.lightVars as React.CSSProperties;
  const darkPreviewStyle = derivedTheme.darkVars as React.CSSProperties;

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleApply = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setApplied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setApplied(false);
      timerRef.current = null;
    }, 1400);
  };

  const tiles: ReadonlyArray<{
    readonly id: AppearanceMode;
    readonly label: string;
    readonly cta: string;
    readonly icon: React.ReactNode;
  }> = [
    {
      id: "light",
      label: t("浅色", "Light"),
      cta: t("应用浅色外观", "Apply Light theme"),
      icon: <Sun size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
    },
    {
      id: "dark",
      label: t("深色", "Dark"),
      cta: t("应用深色外观", "Apply Dark theme"),
      icon: <Moon size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
    },
    {
      id: "system",
      label: t("系统", "System"),
      cta: t("跟随系统外观", "Match system theme"),
      icon: <Monitor size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
    },
  ];

  const activeTile = tiles.find((item) => item.id === appearance) ?? tiles[0]!;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-3 gap-2.5">
        {tiles.map((tile) => {
          const active = appearance === tile.id;
          return (
            <button
              key={tile.id}
              type="button"
              data-no-flip="true"
              aria-pressed={active}
              onClick={(e) => {
                e.stopPropagation();
                setAppearance(tile.id);
                setApplied(false);
              }}
              className={`tone-focus tone-pressable flex cursor-pointer flex-col gap-2 rounded-[var(--tone-radius-md)] p-1.5 text-left transition-colors duration-[var(--tone-dur-micro)] ${
                active
                  ? "bg-[var(--tone-bg-selected)] ring-1 ring-[var(--tone-ink)]"
                  : "bg-[var(--tone-bg-subtle)] hover:bg-[var(--tone-bg-hover)]"
              }`}
            >
              {tile.id === "light" ? (
                <div
                  aria-hidden="true"
                  style={lightPreviewStyle}
                  className="flex h-16 w-full flex-col justify-between overflow-hidden rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] p-2"
                >
                  <span className="size-1.5 rounded-full bg-[var(--tone-border-strong)]" />
                  <div className="space-y-1">
                    <span className="block h-1.5 w-8 rounded-full bg-[var(--tone-ink)]" />
                    <span className="block h-1 w-full rounded-full bg-[var(--tone-border-strong)]" />
                  </div>
                </div>
              ) : null}

              {tile.id === "dark" ? (
                <div
                  aria-hidden="true"
                  style={darkPreviewStyle}
                  className="flex h-16 w-full flex-col justify-between overflow-hidden rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg)] p-2"
                >
                  <span className="size-1.5 rounded-full bg-[var(--tone-border-strong)]" />
                  <div className="space-y-1">
                    <span className="block h-1.5 w-8 rounded-full bg-[var(--tone-ink)]" />
                    <span className="block h-1 w-full rounded-full bg-[var(--tone-border-strong)]" />
                  </div>
                </div>
              ) : null}

              {tile.id === "system" ? (
                <div
                  aria-hidden="true"
                  className="grid h-16 w-full grid-cols-2 overflow-hidden rounded-[var(--tone-radius-sm)]"
                >
                  <div
                    style={lightPreviewStyle}
                    className="flex flex-col justify-between bg-[var(--tone-bg-surface)] p-1.5"
                  >
                    <span className="size-1.5 rounded-full bg-[var(--tone-border-strong)]" />
                    <span className="block h-1.5 w-full rounded-full bg-[var(--tone-ink)]" />
                  </div>
                  <div
                    style={darkPreviewStyle}
                    className="flex flex-col justify-between bg-[var(--tone-bg)] p-1.5"
                  >
                    <span className="size-1.5 rounded-full bg-[var(--tone-border-strong)]" />
                    <span className="block h-1.5 w-full rounded-full bg-[var(--tone-ink)]" />
                  </div>
                </div>
              ) : null}

              <div className="flex items-center justify-between gap-1 px-0.5">
                <span className="inline-flex min-w-0 items-center gap-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                  {tile.icon}
                  <span className="truncate">{tile.label}</span>
                </span>
                {active ? (
                  <Check
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="shrink-0 text-[var(--tone-ink)]"
                  />
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex justify-end border-t border-[var(--tone-border-subtle)] pt-3.5">
        <ToneButton size="md" variant="primary" onClick={handleApply}>
          {applied ? (
            <>
              <Check size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("已应用", "Applied")}</span>
            </>
          ) : (
            <span>{activeTile.cta}</span>
          )}
        </ToneButton>
      </div>
    </div>
  );
}

export function RecognitionPosterBack({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);

  return (
    <div className="space-y-2.5">
      {[
        { keyName: "theme_mode", hint: "0x00 | 0x01 | 0x02", value: "mode=0x01" },
        { keyName: "contrast_lvl", hint: "enum[1..4]", value: "lvl=2" },
      ].map((field) => (
        <div key={field.keyName} className="space-y-1">
          <div className="flex items-baseline justify-between gap-2 font-mono text-[length:var(--tone-text-xs)]">
            <span className="font-medium text-[var(--tone-ink)]">{field.keyName}</span>
            <span className="text-[var(--tone-ink-muted)]">{field.hint}</span>
          </div>
          <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-2 font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
            {field.value}
          </div>
        </div>
      ))}

      <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border)] pt-3">
        <span className="text-[length:var(--tone-text-xs)] text-[var(--tone-danger-ink)]">
          {t("大小写敏感 · 错误静默回退", "Case-sensitive · fails silently")}
        </span>
        <span className="inline-flex h-8 shrink-0 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
          {t("提交", "Submit")}
        </span>
      </div>
    </div>
  );
}
