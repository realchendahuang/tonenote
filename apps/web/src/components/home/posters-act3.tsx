import { ToneGlass, ToneSlideToConfirm } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import {
  TONE_INSTANT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import type { Locale } from "@tonenote/core";
import { AlertTriangle, Archive, ArrowLeft, ArrowRight, Check, RotateCcw, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { isChineseLocale, useLocaleCopy } from "@/lib/i18n";

export interface Act3PosterCopy {
  readonly zhSentence: string;
  readonly enSentence: string;
  readonly zhBackSentence: string;
  readonly enBackSentence: string;
}

export const ACT3_POSTER_COPY = {
  "responsive-feedback": {
    zhSentence: "每次交互立有回响，过渡轻快可打断，加载与数字不跳动。",
    enSentence: "Every action responds at once; transitions stay light, interruptible, and steady.",
    zhBackSentence: "迟到横幅顶偏按钮，数字宽窄不一乱跳。",
    enBackSentence: "Late banners shove buttons while digits jitter.",
  },
  "forgiving-recovery": {
    zhSentence: "可逆动作配撤销，不可逆动作先呈后果，空态与报错指明出路。",
    enSentence:
      "Undo for reversible actions; consequences first for irreversible ones; errors point forward.",
    zhBackSentence: "小事弹框打断，删除却紧挨着保存。",
    enBackSentence: "Nag modals for drafts; Delete 4px from Save.",
  },
  "accessible-by-default": {
    zhSentence: "在不同视力、设备、输入方式与语言方向下，界面同样清晰可达。",
    enSentence: "Clear and reachable across vision, devices, input methods, and text direction.",
    zhBackSentence: "浅灰配浅底、热区过小、没有键盘焦点框。",
    enBackSentence: "Faint gray text, 24px targets, stripped focus outlines.",
  },
} as const satisfies Record<
  "responsive-feedback" | "forgiving-recovery" | "accessible-by-default",
  Act3PosterCopy
>;

/* ==========================================================================
 * 08 · Instant Feedback — Alder Grid Live Sync (Zero Jargon Labels)
 * ========================================================================== */

const BUS_METRICS = [
  { id: "m1", zh: "北风母线", en: "Northwind Bus", base: 111.1 },
  { id: "m2", zh: "港湾联络线", en: "Harbor Tie", base: 482.6 },
  { id: "m3", zh: "雪松调峰站", en: "Cedar Peak", base: 888.8 },
] as const;

export function ResponsiveFeedbackPosterFront({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const tx = reduced ? TONE_INSTANT_TRANSITION : TONE_SPRING_SNAPPY;

  const [syncCount, setSyncCount] = React.useState(0);
  const [justSynced, setJustSynced] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSync = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSyncCount((c) => c + 1);
    setJustSynced(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setJustSynced(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="tone-tabular text-[length:calc(32px*var(--tone-font-scale,1))] leading-none font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          <span className="me-2 text-[length:var(--tone-text-caption)] font-normal tracking-normal text-[var(--tone-ink-muted)]">
            {t("修订", "Rev")}
          </span>
          {(1284 + syncCount).toLocaleString("en-US")}
        </div>

        <ToneButton
          size="md"
          variant="primary"
          onClick={handleSync}
          className="min-w-[128px] shrink-0"
        >
          <AnimatePresence mode="wait" initial={false}>
            {justSynced ? (
              <motion.span
                key="synced"
                initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                transition={tx}
                className="inline-flex items-center gap-1.5"
              >
                <Check size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("已同步", "Synced")}</span>
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                transition={tx}
                className="inline-flex items-center gap-1.5"
              >
                <Zap size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("同步节点", "Sync nodes")}</span>
              </motion.span>
            )}
          </AnimatePresence>
        </ToneButton>
      </div>

      <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
        <motion.div
          key={syncCount}
          initial={reduced || syncCount === 0 ? { scaleX: 1 } : { scaleX: 0.12 }}
          animate={{ scaleX: 1 }}
          transition={
            reduced ? TONE_INSTANT_TRANSITION : { duration: 0.18, ease: [0.23, 1, 0.32, 1] }
          }
          style={{ transformOrigin: "left center" }}
          className="h-full w-full rounded-full bg-[var(--tone-primary)]"
        />
      </div>

      <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)]">
        {BUS_METRICS.map((row) => (
          <div
            key={row.id}
            className="flex items-baseline justify-between py-2 text-[length:var(--tone-text-caption)]"
          >
            <span className="text-[var(--tone-ink-secondary)]">{t(row.zh, row.en)}</span>
            <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
              {(row.base + (syncCount % 9) * 0.1).toFixed(1)}
              <span className="ms-1 font-normal text-[var(--tone-ink-muted)]">MW</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResponsiveFeedbackPosterBack({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);

  return (
    <div className="space-y-3">
      <div className="rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-danger)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-danger-ink)]">
        {t("↑ 迟到横幅插入，将按钮顶偏 44px", "↑ Late banner shoves controls down 44px")}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[length:calc(24px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink-muted)]">
          {t("修订", "Rev")} 1,284
        </span>
        <span className="inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]">
          {t("同步中，请稍候…", "Still syncing, wait…")}
        </span>
      </div>

      <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border)] text-[length:var(--tone-text-sm)]">
        <div className="flex justify-between py-1.5">
          <span className="text-[var(--tone-ink-secondary)]">{t("北风母线", "Northwind Bus")}</span>
          <span
            style={{ fontVariantNumeric: "proportional-nums" }}
            className="pe-4 font-semibold text-[var(--tone-ink)]"
          >
            111.1 MW
          </span>
        </div>
        <div className="flex justify-between py-1.5">
          <span className="text-[var(--tone-ink-secondary)]">{t("港湾联络线", "Harbor Tie")}</span>
          <span
            style={{ fontVariantNumeric: "proportional-nums" }}
            className="pe-1.5 font-semibold text-[var(--tone-ink)]"
          >
            482.6 MW
          </span>
        </div>
        <div className="flex justify-between py-1.5">
          <span className="text-[var(--tone-ink-secondary)]">{t("雪松调峰站", "Cedar Peak")}</span>
          <span
            style={{ fontVariantNumeric: "proportional-nums" }}
            className="font-semibold text-[var(--tone-danger-ink)]"
          >
            888.8 MW
          </span>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 09 · Safe Recovery — Archive Undo Pill + Slide to Purge
 * ========================================================================== */

interface RecoveryItem {
  readonly id: string;
  readonly titleZh: string;
  readonly titleEn: string;
}

const RECOVERY_ITEMS: readonly RecoveryItem[] = [
  { id: "weekly", titleZh: "港湾联络线巡检单", titleEn: "Harbor Tie inspection" },
  { id: "nav", titleZh: "雪松调峰站草稿", titleEn: "Cedar Peak draft" },
  { id: "release", titleZh: "Q4 检修公告", titleEn: "Q4 maintenance notice" },
];

const SEEDED_ARCHIVED = RECOVERY_ITEMS[2]!;

export function ForgivingRecoveryPosterFront({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const tx = reduced ? TONE_INSTANT_TRANSITION : TONE_SPRING_SNAPPY;

  const [archivedIds, setArchivedIds] = React.useState<string[]>([SEEDED_ARCHIVED.id]);
  const [lastArchived, setLastArchived] = React.useState<RecoveryItem | null>(SEEDED_ARCHIVED);

  const visible = RECOVERY_ITEMS.filter((item) => !archivedIds.includes(item.id));

  const handleArchive = (e: React.MouseEvent<HTMLButtonElement>, row: RecoveryItem) => {
    e.stopPropagation();
    setArchivedIds((prev) => (prev.includes(row.id) ? prev : [...prev, row.id]));
    setLastArchived(row);
  };

  const handleUndo = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!lastArchived) return;
    const targetId = lastArchived.id;
    setArchivedIds((prev) => prev.filter((id) => id !== targetId));
    setLastArchived(null);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="divide-y divide-[var(--tone-border-subtle)]">
        <AnimatePresence initial={false}>
          {visible.map((row) => (
            <motion.div
              key={row.id}
              layout={!reduced}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, x: 14 }}
              transition={tx}
              className="flex items-center justify-between gap-2 py-2"
            >
              <span className="truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                {t(row.titleZh, row.titleEn)}
              </span>
              <button
                type="button"
                aria-label={t("归档", "Archive")}
                onClick={(e) => handleArchive(e, row)}
                className="tone-focus tone-pressable tone-touch-target inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Archive size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {visible.length === 0 ? (
          <div className="py-3 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            {t("已全部归档", "All archived")}
          </div>
        ) : null}
      </div>

      {/* Live Floating Glass Undo Toast */}
      <div className="flex min-h-[40px] items-center justify-center">
        <AnimatePresence mode="wait">
          {lastArchived ? (
            <motion.div
              key={lastArchived.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
              transition={tx}
            >
              <ToneGlass tier="floating" rounded="pill" interactive>
                <div className="flex items-center gap-2.5 px-3.5 py-1.5 text-[length:var(--tone-text-sm)]">
                  <span className="truncate text-[var(--tone-ink-secondary)]">
                    {t(lastArchived.titleZh, lastArchived.titleEn)}
                  </span>
                  <button
                    type="button"
                    onClick={handleUndo}
                    className="tone-focus inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full font-semibold text-[var(--tone-ink)] hover:text-[var(--tone-accent)]"
                  >
                    <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{t("撤销", "Undo")}</span>
                  </button>
                </div>
              </ToneGlass>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div
        data-no-flip="true"
        onClick={(e) => e.stopPropagation()}
        className="border-t border-[var(--tone-border-subtle)] pt-4"
      >
        <ToneSlideToConfirm
          size="md"
          label={t("滑动清空缓存 · 1.4 GB", "Slide to purge cache · 1.4 GB")}
          pendingLabel={t("清空中…", "Purging…")}
          successLabel={t("已清空", "Purged")}
          locale={locale}
          onConfirm={async () => {
            await new Promise((resolve) => window.setTimeout(resolve, 360));
          }}
          className="w-full"
        />
      </div>
    </div>
  );
}

export function ForgivingRecoveryPosterBack({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);

  return (
    <div className="space-y-3">
      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] bg-[var(--tone-bg-surface)] p-3.5">
        <div className="flex items-center gap-2 text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink)]">
          <AlertTriangle
            size={15}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-danger-ink)]"
          />
          <span>{t("确定归档草稿吗？", "Archive this draft?")}</span>
        </div>
        <div className="mt-2.5 flex justify-end gap-2">
          <span className="inline-flex h-7 items-center rounded-full border border-[var(--tone-border-strong)] px-3 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]">
            {t("取消", "Cancel")}
          </span>
          <span className="inline-flex h-7 items-center rounded-full bg-[var(--tone-danger)] px-3 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-on-accent)]">
            {t("确认归档", "Archive")}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1 rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3">
        <span className="inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
          {t("保存", "Save")}
        </span>
        <span className="inline-flex h-9 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-danger)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-accent)]">
          {t("永久删除电网", "Delete grid")}
        </span>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 10 · Accessible by Default — Live Computed WCAG Ratio, Scale & RTL Mirror
 * ========================================================================== */

type SpecimenScale = "100" | "125";
type SpecimenDir = "ltr" | "rtl";

function parseRgbChannels(cssColor: string): [number, number, number] | null {
  const m = cssColor.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  const hex = cssColor.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const raw =
      hex[1]!.length === 3
        ? hex[1]!
            .split("")
            .map((ch) => ch + ch)
            .join("")
        : hex[1]!;
    return [
      parseInt(raw.slice(0, 2), 16),
      parseInt(raw.slice(2, 4), 16),
      parseInt(raw.slice(4, 6), 16),
    ];
  }
  return null;
}

function srgbToLinear(v: number): number {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function computeContrastRatio(fg: string, bg: string): number | null {
  const a = parseRgbChannels(fg);
  const b = parseRgbChannels(bg);
  if (!a || !b) return null;
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export function AccessibilityPosterFront({ locale }: { locale: Locale }) {
  const isZh = isChineseLocale(locale);
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const tx = reduced ? TONE_INSTANT_TRANSITION : TONE_SPRING_SNAPPY;

  const [scale, setScale] = React.useState<SpecimenScale>("100");
  const [dirMode, setDirMode] = React.useState<SpecimenDir>("ltr");
  const [confirmed, setConfirmed] = React.useState(false);
  const [contrastLabel, setContrastLabel] = React.useState("19.9:1");
  const probeRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const measure = () => {
      const el = probeRef.current;
      if (!el) return;
      const rootStyle = getComputedStyle(el);
      const ratio = computeContrastRatio(rootStyle.color, rootStyle.backgroundColor);
      if (ratio !== null && Number.isFinite(ratio)) {
        setContrastLabel(`${ratio.toFixed(1)}:1`);
      }
    };
    measure();
    const observer = new MutationObserver(measure);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "data-tone-mode", "style"],
    });
    return () => observer.disconnect();
  }, []);

  const isRtl = dirMode === "rtl";
  const specimenLang = isRtl ? "ar" : isZh ? "zh" : "en";
  const scaleFactor = scale === "125" ? "1.18" : "1";

  const title = isRtl ? "ملخص الشبكة" : t("电网简报", "Grid brief");
  const body = isRtl
    ? "الحمل الحالي مستقر عند 418.6 ميغاواط دون انقطاعات."
    : t(
        "当前主网负荷稳定在 418.6 MW，无越限告警。",
        "Load holds steady at 418.6 MW with zero active faults."
      );
  const cta = confirmed
    ? isRtl
      ? "تم الإرسال"
      : t("已发送", "Sent")
    : isRtl
      ? "إرسال التقرير"
      : t("发送简报", "Send brief");

  return (
    <div className="flex flex-col gap-4">
      <div
        data-no-flip="true"
        onClick={(e) => e.stopPropagation()}
        className="flex flex-wrap items-center justify-between gap-2"
      >
        <ToneSegmentedControl<SpecimenScale>
          ariaLabel={t("文字缩放", "Text scale")}
          size="sm"
          locale={locale}
          value={scale}
          onChange={setScale}
          options={[
            { value: "100", label: "100%" },
            { value: "125", label: "125%" },
          ]}
        />

        <ToneSegmentedControl<SpecimenDir>
          ariaLabel={t("书写方向", "Reading direction")}
          size="sm"
          locale={locale}
          value={dirMode}
          onChange={setDirMode}
          options={[
            { value: "ltr", label: "LTR" },
            { value: "rtl", label: "RTL" },
          ]}
        />
      </div>

      <motion.div
        ref={probeRef}
        layout={!reduced}
        transition={tx}
        dir={isRtl ? "rtl" : "ltr"}
        lang={specimenLang}
        data-tone-bilingual-exempt="true"
        style={{ "--tone-font-scale": scaleFactor } as React.CSSProperties}
        className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-4 text-[var(--tone-ink)]"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <ArrowLeft
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
              className="tone-rtl-flip shrink-0 text-[var(--tone-ink-secondary)]"
            />
            <span className="truncate text-[length:var(--tone-text-base)] font-semibold">
              {title}
            </span>
          </div>

          <span
            dir="ltr"
            className="tone-tabular shrink-0 font-mono text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]"
          >
            AAA · {contrastLabel}
          </span>
        </div>

        <p className="mt-2.5 text-start text-[length:var(--tone-text-caption)] leading-[1.55] text-[var(--tone-ink-secondary)]">
          {body}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
            Tab
          </kbd>

          <ToneButton
            variant={confirmed ? "secondary" : "primary"}
            size="md"
            onClick={(e) => {
              e.stopPropagation();
              setConfirmed((prev) => !prev);
            }}
            className="min-h-[44px] shrink-0"
          >
            {confirmed ? (
              <Check size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            ) : null}
            <span>{cta}</span>
            {!confirmed ? (
              <ArrowRight
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="tone-rtl-flip shrink-0"
              />
            ) : null}
          </ToneButton>
        </div>
      </motion.div>
    </div>
  );
}

export function AccessibilityPosterBack({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div aria-hidden="true" data-tone-swatch="true" className="min-w-0">
          <div className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-border-strong)]">
            {t("浅灰标题配浅底", "Faint gray title on pale ground")}
          </div>
          <div className="mt-1 text-[length:var(--tone-text-sm)] text-[var(--tone-border-strong)]">
            {t("强光环境下几乎无法辨认。", "Nearly unreadable in daylight.")}
          </div>
        </div>
        <span className="tone-tabular shrink-0 font-mono text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-danger-ink)]">
          2.1:1
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border)] pt-3">
        <div className="flex items-center gap-1">
          {["1", "2", "3", "4"].map((num) => (
            <span
              key={num}
              className="inline-flex size-6 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
            >
              {num}
            </span>
          ))}
          <span className="tone-tabular ms-1.5 text-[length:var(--tone-text-xs)] text-[var(--tone-danger-ink)]">
            24px
          </span>
        </div>

        <span
          aria-hidden="true"
          data-tone-swatch="true"
          className="inline-flex h-8 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-[length:var(--tone-text-xs)] text-[var(--tone-border-strong)]"
        >
          {t("无焦点框", "No focus")}
        </span>
      </div>
    </div>
  );
}
