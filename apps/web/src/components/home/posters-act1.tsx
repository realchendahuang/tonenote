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
    zhBackSentence: "同样的通知、文档与账单硬挤在同一屏。",
    enBackSentence: "The same notifications, docs, and billing collide in one screen.",
  },
  "progressive-disclosure": {
    zhSentence: "高频操作直达眼前，默认项静默生效，低频高阶按需展开。",
    enSentence: "Frequent actions up front, defaults silent, advanced tools on demand.",
    zhBackSentence: "同样的文档导出，参数铺满首屏淹没了主按钮。",
    enBackSentence: "The same document export floods the screen and buries the primary action.",
  },
  "recognition-and-clarity": {
    zhSentence: "控件靠外形就能看出用法，选项摆出来选，文案直说对象与动作。",
    enSentence: "Clear affordances, visible choices, concrete verb-object labels.",
    zhBackSentence: "同样是切换外观，却让人背代号并点含糊的「提交」。",
    enBackSentence: "The same theme setting asks for hex codes from memory and ends in Submit.",
  },
};

/* ==========================================================================
 * 02 · Separation of Concerns — ToneNote (Notifications | Docs | Billing)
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
              label: t("通知", "Activity"),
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
                  node: t("Q4 发布说明", "Q4 Release Notes"),
                  note: t("林溪解决了 2 条评论", "Lin resolved 2 comments"),
                  time: "10:24",
                },
                {
                  node: t("设计规范手册", "Design Handbook"),
                  note: t("已同步至团队空间", "Synced to team space"),
                  time: "09:15",
                },
                {
                  node: t("用户访谈纪要", "Interview Notes"),
                  note: t("已整理并归档", "Summarized and archived"),
                  time: t("昨天", "Yesterday"),
                },
              ].map((row) => (
                <div
                  key={row.node}
                  className="flex items-start justify-between gap-3 py-2.5 text-[length:var(--tone-text-caption)] sm:items-baseline"
                >
                  <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2.5">
                    <span className="shrink-0 font-medium text-[var(--tone-ink)]">{row.node}</span>
                    <span className="text-[var(--tone-ink-secondary)] sm:truncate">{row.note}</span>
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
                  {t("Q4 产品发布说明", "Q4 Release Notes")}
                </span>
                <span className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                  {t("已保存", "Saved")}
                </span>
              </div>
              <p className="text-[length:var(--tone-text-caption)] leading-[1.6] text-[var(--tone-ink-secondary)]">
                {t(
                  "本次更新重做离线检索与多端增量同步，支持导出 PDF、PNG 与 SVG。",
                  "This release overhauls offline search and delta sync, with PDF, PNG, and SVG export."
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
                  {t("¥68", "$10")}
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
    <div className="space-y-3">
      <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)] px-3 py-1.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-warning-ink)]">
        <AlertTriangle
          size={13}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className="shrink-0"
        />
        <span className="truncate">
          {t(
            "3 条未读通知 · Q4 发布说明已更新 · 1 月 1 日自动续费 ¥68",
            "3 unread updates · Release notes saved · $10 renews Jan 1"
          )}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3 text-[length:var(--tone-text-xs)]">
          <div className="mb-2 flex items-center justify-between gap-2 font-medium text-[var(--tone-ink)]">
            <span className="inline-flex items-center gap-1">
              <Activity size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("通知", "Activity")}</span>
            </span>
            <ToneBadge tone="destructive" size="sm" icon={null}>
              3
            </ToneBadge>
          </div>
          <div className="space-y-1 text-[var(--tone-ink-secondary)]">
            <div className="flex justify-between gap-2">
              <span className="truncate font-medium text-[var(--tone-ink)]">
                {t("Q4 发布说明", "Q4 Release Notes")}
              </span>
              <span className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]">10:24</span>
            </div>
            <div className="truncate text-[var(--tone-ink-muted)]">
              {t("林溪解决了 2 条评论", "Lin resolved 2 comments")}
            </div>
            <div className="flex justify-between gap-2 pt-0.5">
              <span className="truncate">{t("设计规范手册", "Design Handbook")}</span>
              <span className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]">09:15</span>
            </div>
          </div>
        </div>

        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3 text-[length:var(--tone-text-xs)]">
          <div className="mb-2 flex items-center justify-between gap-2 font-medium text-[var(--tone-ink)]">
            <span className="inline-flex min-w-0 items-center gap-1">
              <FileText
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="shrink-0"
              />
              <span className="truncate">{t("Q4 产品发布说明", "Q4 Release Notes")}</span>
            </span>
            <span className="shrink-0 text-[var(--tone-ink-muted)]">{t("已保存", "Saved")}</span>
          </div>
          <p className="line-clamp-3 leading-[1.5] text-[var(--tone-ink-secondary)]">
            {t(
              "本次更新重做离线检索与多端增量同步，支持导出 PDF、PNG 与 SVG。",
              "This release overhauls offline search and delta sync, with PDF, PNG, and SVG export."
            )}
          </p>
        </div>

        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3 text-[length:var(--tone-text-xs)]">
          <div className="mb-2 flex items-center gap-1 font-medium text-[var(--tone-ink)]">
            <CreditCard size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{t("账单", "Billing")}</span>
          </div>
          <div className="tone-tabular text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]">
            {t("¥68", "$10")}
            <span className="ms-1 text-[length:var(--tone-text-xs)] font-normal text-[var(--tone-ink-muted)]">
              {t("/ 月", "/ mo")}
            </span>
          </div>
          <div className="mt-1 text-[var(--tone-ink-muted)]">
            {t("下次续费 · 1 月 1 日", "Renews Jan 1")}
          </div>
          <div className="tone-tabular mt-0.5 font-mono text-[var(--tone-ink-secondary)]">
            Visa •••• 4242
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 03 · Essential First, Advanced on Demand — ToneNote Document Export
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
          {t("Q4 产品发布说明", "Q4 Release Notes")}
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
          className="tone-focus tone-touch-target inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] pe-2 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] sm:min-h-7"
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
    { label: t("格式", "Format"), value: "PDF / PNG / SVG" },
    { label: t("倍率", "Scale"), value: "2x" },
    { label: t("色域", "Color space"), value: "P3" },
    { label: t("透明背景", "Transparent"), value: "OFF" },
    { label: "ICC Profile", value: "P3 v4" },
    { label: "DPI", value: "300" },
    { label: "Bit Depth", value: "16-bit" },
    { label: "Zlib", value: "Lv.7" },
    { label: "Bleed", value: "3.0mm" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <span className="truncate text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)]">
          {t("Q4 产品发布说明", "Q4 Release Notes")}
        </span>
        <span className="tone-tabular shrink-0 font-mono text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
          A4 · 2.4 MB
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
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
              <div className="relative w-full">
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute end-1.5 top-1.5 z-10 inline-flex size-4 items-center justify-center rounded-full bg-[var(--tone-ink)] text-[var(--tone-bg)]"
                  >
                    <Check size={10} strokeWidth={2.2} />
                  </span>
                ) : null}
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
              </div>

              <div className="flex items-center justify-center gap-1 px-0.5 sm:justify-start">
                <span className="inline-flex min-w-0 items-center gap-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                  <span className="hidden shrink-0 sm:inline-flex">{tile.icon}</span>
                  <span className="truncate">{tile.label}</span>
                </span>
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
    <div className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-2 font-mono text-[length:var(--tone-text-xs)]">
          <span className="font-medium text-[var(--tone-ink)]">appearance_mode</span>
          <span className="text-[var(--tone-ink-muted)]">0x00 | 0x01 | 0x02</span>
        </div>
        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-2.5 font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
          0x01
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border)] pt-3.5">
        <span className="text-[length:var(--tone-text-xs)] text-[var(--tone-danger-ink)]">
          {t("区分大小写 · 输错静默回退", "Case-sensitive · fails silently")}
        </span>
        <span className="inline-flex h-9 shrink-0 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-4 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
          {t("提交", "Submit")}
        </span>
      </div>
    </div>
  );
}
