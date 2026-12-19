import { ToneGlass, type ToneGlassClarity } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import {
  TONE_INSTANT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { type Locale } from "@tonenote/core";
import { Check } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";

export type Act2PosterId =
  | "space-and-material"
  | "single-focus-restraint"
  | "consistency-and-conventions";

export interface Act2PosterCopy {
  readonly zhSentence: string;
  readonly enSentence: string;
  readonly zhBackSentence: string;
  readonly enBackSentence: string;
}

export const ACT2_POSTER_COPY: Readonly<Record<Act2PosterId, Act2PosterCopy>> = {
  "space-and-material": {
    zhSentence: "靠留白与对齐分层，不堆框线；材质忠于真实的上下层级。",
    enSentence: "Layer with space and alignment, not borders; materials match true depth.",
    zhBackSentence: "框里套框，正文糊在杂色半透明底上。",
    enBackSentence: "Nested cages with prose smeared over noisy tint.",
  },
  "single-focus-restraint": {
    zhSentence: "同一视口只立一个主视觉焦点，色彩只标示焦点与异常。",
    enSentence: "One primary focus per viewport; color marks only focus and exceptions.",
    zhBackSentence: "五个按钮同时大喊，谁都不是主角。",
    enBackSentence: "When every action shouts, nothing leads.",
  },
  "consistency-and-conventions": {
    zhSentence: "对外顺应通用操作习惯，对内统一组件语言、术语与按钮顺序。",
    enSentence:
      "Follow common conventions outside; unify components, terms, and button order inside.",
    zhBackSentence: "圆角高矮各画各的，删除还装在取消的位置。",
    enBackSentence: "Mismatched radii, uneven heights, Delete where Cancel lives.",
  },
};

/* ==========================================================================
 * 04 · Space Over Chrome & Honest Surfaces (Full-Width Real Content Under Glass)
 * ========================================================================== */

type OverlayClarityChoice = Extract<ToneGlassClarity, "clear" | "regular" | "frosted">;

const SUBSTATION_LOGS = [
  {
    zh: "北风母线",
    en: "Northwind Bus",
    rzh: "北区",
    ren: "North Sector",
    load: "418.6 MWh",
    delta: "+1.8%",
  },
  {
    zh: "港湾联络线",
    en: "Harbor Tie",
    rzh: "沿海环网",
    ren: "Coastal Ring",
    load: "293.1 MWh",
    delta: "−0.4%",
  },
  {
    zh: "桤木西站",
    en: "Alder West",
    rzh: "山谷主干",
    ren: "Valley Core",
    load: "512.4 MWh",
    delta: "+3.2%",
  },
  {
    zh: "雪松调峰站",
    en: "Cedar Peak",
    rzh: "高地馈线",
    ren: "Highland Feed",
    load: "184.9 MWh",
    delta: "+0.6%",
  },
] as const;

export function SpaceMaterialPosterFront({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const tx = reduced ? TONE_INSTANT_TRANSITION : TONE_SPRING_SNAPPY;
  const [clarity, setClarity] = React.useState<OverlayClarityChoice>("regular");

  return (
    <div className="relative mx-auto w-full max-w-[900px] overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg)]">
      {/* Real opaque Alder Grid table rows passing underneath the single floating glass bar */}
      <div className="divide-y divide-[var(--tone-border-subtle)] px-4 pt-2 pb-5 sm:px-6 sm:pb-6">
        {SUBSTATION_LOGS.map((row) => (
          <div
            key={row.en}
            className="flex flex-wrap items-center justify-between gap-4 py-3.5 sm:py-4"
          >
            <div className="min-w-0">
              <div className="text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)]">
                {t(row.zh, row.en)}
              </div>
              <div className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                {t(row.rzh, row.ren)}
              </div>
            </div>
            <div className="tone-tabular flex items-baseline gap-6">
              <span className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]">
                {row.load}
              </span>
              <span className="w-12 text-right text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                {row.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Single Honest Floating ToneGlass Overlay Bar */}
      <motion.div
        initial={false}
        animate={{ y: clarity === "clear" ? -2 : clarity === "frosted" ? 1 : 0 }}
        transition={tx}
        data-no-flip="true"
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-4 bottom-3 z-10 flex justify-center sm:bottom-5"
      >
        <ToneGlass
          tier="floating"
          rounded="pill"
          interactive
          glintMode="both"
          data-tone-glass-clarity={clarity}
          className="inline-flex items-center gap-1 px-2 py-1.5"
        >
          <ToneSegmentedControl<OverlayClarityChoice>
            ariaLabel={t("浮层玻璃通透度", "Overlay glass clarity")}
            size="sm"
            value={clarity}
            onChange={setClarity}
            options={[
              { value: "clear", label: t("澄透", "Clear") },
              { value: "regular", label: t("标准", "Regular") },
              { value: "frosted", label: t("雾面", "Frosted") },
            ]}
          />
        </ToneGlass>
      </motion.div>
    </div>
  );
}

export function SpaceMaterialPosterBack({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);

  return (
    <div className="relative mx-auto w-full max-w-[900px] overflow-hidden rounded-[var(--tone-radius-md)] border-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-recessed)] p-2.5 sm:p-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-6 opacity-35"
      >
        <div data-tone-swatch="true" className="bg-[var(--tone-ai-solid)]" />
        <div data-tone-swatch="true" className="bg-[var(--tone-warning-solid)]" />
        <div data-tone-swatch="true" className="bg-[var(--tone-danger-solid)]" />
        <div data-tone-swatch="true" className="bg-[var(--tone-info-solid)]" />
        <div data-tone-swatch="true" className="bg-[var(--tone-success-solid)]" />
        <div data-tone-swatch="true" className="bg-[var(--tone-ai-solid)]" />
      </div>

      <div className="relative z-10 rounded-[var(--tone-radius-lg)] border-2 border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]/30 p-2.5">
        <div className="rounded-[var(--tone-radius-md)] border-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]/35 p-2.5">
          <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]/72 p-4">
            <div className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]">
              {t("北风母线", "Northwind Bus")} · 418.6 MWh
            </div>
            <p className="mt-1.5 text-[length:var(--tone-text-caption)] leading-[1.55] text-[var(--tone-ink)]">
              {t(
                "把本应落在实底纸面上的电网读数塞进四层粗框与半透明色带中。",
                "Power telemetry forced through four thick cages and noisy tinted streaks."
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 05 · Single Focus & 90/9/1 — Real Visible 1% Focal Accent
 * ========================================================================== */

type AccentDemoId = "terracotta" | "cobalt" | "forest";

const ACCENT_SWATCHES: ReadonlyArray<{
  readonly id: AccentDemoId;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly bgVar: string;
  readonly fgVar: string;
}> = [
  {
    id: "terracotta",
    labelZh: "陶土红",
    labelEn: "Terracotta",
    bgVar: "var(--tone-danger-solid)",
    fgVar: "var(--tone-ink-on-danger)",
  },
  {
    id: "cobalt",
    labelZh: "钴蓝",
    labelEn: "Cobalt",
    bgVar: "var(--tone-info-solid)",
    fgVar: "var(--tone-ink-on-info)",
  },
  {
    id: "forest",
    labelZh: "森绿",
    labelEn: "Forest",
    bgVar: "var(--tone-success-solid)",
    fgVar: "var(--tone-ink-on-success)",
  },
];

export function SingleFocusPosterFront({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const [swatch, setSwatch] = React.useState<AccentDemoId>("terracotta");
  const [published, setPublished] = React.useState(false);

  const active = ACCENT_SWATCHES.find((s) => s.id === swatch) ?? ACCENT_SWATCHES[0]!;

  return (
    <div className="flex flex-col gap-5">
      {/* Proportional 90 / 9 / 1 visual bar — 1% uses real functional hue so it never collapses to ink */}
      <div className="grid grid-cols-[minmax(0,1fr)_56px_28px] gap-2">
        <div className="flex h-20 flex-col justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
          <span className="tone-tabular text-[length:calc(22px*var(--tone-font-scale,1))] leading-none font-semibold text-[var(--tone-ink)]">
            90%
          </span>
          <span className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
            {t("画布", "Ground")}
          </span>
        </div>

        <div
          data-tone-swatch="true"
          className="flex h-20 flex-col justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] p-2.5 text-[var(--tone-ink-on-primary)]"
        >
          <span className="tone-tabular text-[length:var(--tone-text-caption)] leading-none font-semibold">
            9%
          </span>
          <span className="text-[length:var(--tone-text-xs)]">{t("字墨", "Ink")}</span>
        </div>

        <div
          data-tone-swatch="true"
          style={{ backgroundColor: active.bgVar, color: active.fgVar }}
          className="flex h-20 flex-col items-center justify-between rounded-[var(--tone-radius-md)] py-2.5"
        >
          <span className="tone-tabular text-[length:var(--tone-text-xs)] leading-none font-semibold">
            1%
          </span>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
        </div>
      </div>

      {/* Real Alder Grid publish row using the exact 1% focal accent */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-4">
        <div
          data-no-flip="true"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-2"
        >
          {ACCENT_SWATCHES.map((item) => {
            const selected = item.id === swatch;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={t(item.labelZh, item.labelEn)}
                aria-pressed={selected}
                onClick={(e) => {
                  e.stopPropagation();
                  setSwatch(item.id);
                  setPublished(false);
                }}
                className={`tone-focus tone-touch-target inline-flex size-6 cursor-pointer items-center justify-center rounded-full transition-transform duration-[var(--tone-dur-micro)] ${
                  selected
                    ? "ring-2 ring-[var(--tone-ink)] ring-offset-2 ring-offset-[var(--tone-bg-card)]"
                    : "opacity-75 hover:opacity-100"
                }`}
                style={{ backgroundColor: item.bgVar }}
              />
            );
          })}
        </div>

        <div
          data-no-flip="true"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-2"
        >
          <ToneButton
            size="sm"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              setPublished(false);
            }}
          >
            {t("暂存", "Draft")}
          </ToneButton>

          <button
            type="button"
            data-tone-swatch="true"
            style={{ backgroundColor: active.bgVar, color: active.fgVar }}
            onClick={(e) => {
              e.stopPropagation();
              setPublished((prev) => !prev);
            }}
            className="tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-4 text-[length:var(--tone-text-caption)] font-medium shadow-[var(--tone-bevel-solid)]"
          >
            {published ? (
              <>
                <Check size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("已发布", "Published")}</span>
              </>
            ) : (
              <span>{t("发布", "Publish")}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function SingleFocusPosterBack({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);

  const buttons = [
    {
      label: t("AI 生成", "AI Magic"),
      cls: "bg-[var(--tone-ai-solid)] text-[var(--tone-ink-on-ai)]",
    },
    {
      label: t("彻底删除", "Delete"),
      cls: "bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)]",
    },
    {
      label: t("发布", "Publish"),
      cls: "bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]",
    },
    {
      label: t("限时升级", "Upgrade"),
      cls: "bg-[var(--tone-warning-solid)] text-[var(--tone-ink-on-warning)]",
    },
    {
      label: t("推广", "Boost"),
      cls: "bg-[var(--tone-info-solid)] text-[var(--tone-ink-on-info)]",
    },
  ];

  return (
    <div className="space-y-4">
      <div aria-hidden="true" className="grid h-3 w-full grid-cols-5 gap-1">
        <span data-tone-swatch="true" className="rounded-full bg-[var(--tone-ai-solid)]" />
        <span data-tone-swatch="true" className="rounded-full bg-[var(--tone-danger-solid)]" />
        <span data-tone-swatch="true" className="rounded-full bg-[var(--tone-success-solid)]" />
        <span data-tone-swatch="true" className="rounded-full bg-[var(--tone-warning-solid)]" />
        <span data-tone-swatch="true" className="rounded-full bg-[var(--tone-info-solid)]" />
      </div>

      <div className="flex flex-wrap gap-2">
        {buttons.map((btn) => (
          <span
            key={btn.label}
            data-tone-swatch="true"
            className={`inline-flex h-10 items-center justify-center rounded-[var(--tone-radius-md)] px-3.5 text-[length:var(--tone-text-sm)] font-semibold shadow-[var(--tone-bevel-solid)] ${btn.cls}`}
          >
            {btn.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
 * 07 · Conventions & Consistency — Zero Meta Callouts, True R16/R10 & h-9
 * ========================================================================== */

type DialogConventionMode = "confirm" | "destructive";

export function ConsistencyPosterFront({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const [dialogMode, setDialogMode] = React.useState<DialogConventionMode>("confirm");
  const [confirmed, setConfirmed] = React.useState(false);

  return (
    <div className="flex flex-col gap-5">
      <div data-no-flip="true" onClick={(e) => e.stopPropagation()} className="flex justify-start">
        <ToneSegmentedControl<DialogConventionMode>
          ariaLabel={t("对话框场景切换", "Dialog mode")}
          size="sm"
          value={dialogMode}
          onChange={(next) => {
            setDialogMode(next);
            setConfirmed(false);
          }}
          options={[
            { value: "confirm", label: t("常规", "Standard") },
            { value: "destructive", label: t("危险", "Destructive") },
          ]}
        />
      </div>

      <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-4">
        <div className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]">
          {dialogMode === "confirm"
            ? t("发布北风母线调度？", "Publish Northwind schedule?")
            : t("移出北风母线？", "Remove Northwind bus?")}
        </div>
        <p className="mt-1 text-[length:var(--tone-text-caption)] leading-[1.5] text-[var(--tone-ink-muted)]">
          {dialogMode === "confirm"
            ? t(
                "变更会立即下发至所有值班终端。",
                "Changes sync to all operator consoles immediately."
              )
            : t(
                "节点移入回收站，30 天内可随时恢复。",
                "Moved to trash and restorable for 30 days."
              )}
        </p>

        <div
          data-no-flip="true"
          onClick={(e) => e.stopPropagation()}
          className="mt-4 flex items-center justify-end gap-2"
        >
          <ToneButton
            size="md"
            variant="secondary"
            onClick={(e) => {
              e.stopPropagation();
              setConfirmed(false);
            }}
            className="h-9 min-w-[80px]"
          >
            {t("取消", "Cancel")}
          </ToneButton>

          <ToneButton
            size="md"
            variant={dialogMode === "destructive" ? "destructive" : "primary"}
            onClick={(e) => {
              e.stopPropagation();
              setConfirmed((prev) => !prev);
            }}
            className="h-9 min-w-[96px]"
          >
            {confirmed ? (
              <>
                <Check size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("已完成", "Done")}</span>
              </>
            ) : dialogMode === "destructive" ? (
              <span>{t("移出节点", "Remove")}</span>
            ) : (
              <span>{t("确认发布", "Publish")}</span>
            )}
          </ToneButton>
        </div>
      </div>
    </div>
  );
}

export function ConsistencyPosterBack({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);

  return (
    <div className="rounded-none border-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-4">
      <div className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]">
        {t("移出北风母线？", "Remove Northwind bus?")}
      </div>

      <div className="mt-3 flex flex-wrap items-end gap-2">
        <span className="tone-tabular inline-flex h-7 items-center rounded-none border border-[var(--tone-border-strong)] px-2.5 font-mono text-[length:var(--tone-text-xs)] text-[var(--tone-ink)]">
          0px
        </span>
        <span className="tone-tabular inline-flex h-11 items-center rounded-full border-2 border-[var(--tone-border-strong)] px-4 font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink)]">
          999px
        </span>
        <span className="tone-tabular inline-flex h-9 items-center rounded-[18px] border border-dashed border-[var(--tone-border-strong)] px-3 font-mono text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]">
          18px
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--tone-border-strong)] pt-3">
        <span
          data-tone-swatch="true"
          className="inline-flex h-10 items-center rounded-none bg-[var(--tone-danger-solid)] px-4 text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink-on-danger)]"
        >
          {t("彻底删除", "Delete")}
        </span>
        <span className="inline-flex h-7 items-center rounded-full border border-[var(--tone-border-strong)] px-3 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]">
          {t("取消", "Cancel")}
        </span>
      </div>
    </div>
  );
}
