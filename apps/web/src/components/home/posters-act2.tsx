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
    zhBackSentence: "同样的文档列表，被塞进层层粗框和杂色半透明底上。",
    enBackSentence: "The same document list trapped inside nested cages and noisy tint.",
  },
  "single-focus-restraint": {
    zhSentence: "同一视口只立一个主视觉焦点，色彩只标示焦点与异常。",
    enSentence: "One primary focus per viewport; color marks only focus and exceptions.",
    zhBackSentence: "同样的五个文档操作同时大喊，谁都不是主角。",
    enBackSentence: "The same five document actions all shout at once, so nothing leads.",
  },
  "consistency-and-conventions": {
    zhSentence: "对外顺应通用操作习惯，对内统一组件语言、术语与按钮顺序。",
    enSentence:
      "Follow common conventions outside; unify components, terms, and button order inside.",
    zhBackSentence: "同一个移出弹窗，圆角高矮各画各的，删除还占了取消的位置。",
    enBackSentence:
      "The same removal dialog mixes radii and heights, putting Delete where Cancel lives.",
  },
};

/* ==========================================================================
 * 04 · Space Over Chrome & Honest Surfaces (Full-Width Real Content Under Glass)
 * ========================================================================== */

type OverlayClarityChoice = Extract<ToneGlassClarity, "clear" | "regular" | "frosted">;

const SUBSTATION_LOGS = [
  {
    zh: "Q4 产品发布说明",
    en: "Q4 Release Notes",
    rzh: "产品发布",
    ren: "Product Release",
    loadZh: "1,284 字",
    loadEn: "1,284 words",
    deltaZh: "10:24",
    deltaEn: "10:24",
  },
  {
    zh: "设计规范走查记录",
    en: "Design Review Notes",
    rzh: "设计团队",
    ren: "Design Team",
    loadZh: "860 字",
    loadEn: "860 words",
    deltaZh: "09:15",
    deltaEn: "09:15",
  },
  {
    zh: "新版本官网文案",
    en: "Landing Page Copy",
    rzh: "官网改版",
    ren: "Website",
    loadZh: "1,542 字",
    loadEn: "1,542 words",
    deltaZh: "昨天",
    deltaEn: "Yesterday",
  },
  {
    zh: "用户访谈纪要",
    en: "User Interview Log",
    rzh: "产品调研",
    ren: "Research",
    loadZh: "640 字",
    loadEn: "640 words",
    deltaZh: "12/16",
    deltaEn: "Dec 16",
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
      {/* Real opaque ToneNote document rows passing underneath the single floating glass bar */}
      <div className="divide-y divide-[var(--tone-border-subtle)] px-4 pt-2 pb-5 sm:px-6 sm:pb-6">
        {SUBSTATION_LOGS.map((row) => (
          <div
            key={row.en}
            className="flex flex-nowrap items-center justify-between gap-3 py-3.5 sm:gap-4 sm:py-4"
          >
            <div className="min-w-0">
              <div className="truncate text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)]">
                {t(row.zh, row.en)}
              </div>
              <div className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                {t(row.rzh, row.ren)}
              </div>
            </div>
            <div className="tone-tabular flex shrink-0 items-baseline gap-3 sm:gap-6">
              <span className="text-[length:var(--tone-text-base)] font-semibold whitespace-nowrap text-[var(--tone-ink)]">
                {t(row.loadZh, row.loadEn)}
              </span>
              <span className="w-16 shrink-0 text-right text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                {t(row.deltaZh, row.deltaEn)}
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
        className="pointer-events-none absolute inset-0 grid grid-cols-6 opacity-30"
      >
        <div data-tone-swatch="true" className="bg-[var(--tone-ai-solid)]" />
        <div data-tone-swatch="true" className="bg-[var(--tone-warning-solid)]" />
        <div data-tone-swatch="true" className="bg-[var(--tone-danger-solid)]" />
        <div data-tone-swatch="true" className="bg-[var(--tone-info-solid)]" />
        <div data-tone-swatch="true" className="bg-[var(--tone-success-solid)]" />
        <div data-tone-swatch="true" className="bg-[var(--tone-ai-solid)]" />
      </div>

      <div className="relative z-10 rounded-[var(--tone-radius-lg)] border-2 border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]/30 p-2">
        <div className="rounded-[var(--tone-radius-md)] border-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]/35 p-2">
          <div className="space-y-1.5 pb-12">
            {SUBSTATION_LOGS.map((row) => (
              <div
                key={row.en}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]/65 px-3 py-2"
              >
                <div className="min-w-0">
                  <div className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                    {t(row.zh, row.en)}
                  </div>
                  <div className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]">
                    {t(row.rzh, row.ren)}
                  </div>
                </div>
                <div className="tone-tabular flex items-baseline gap-4">
                  <span className="text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink)]">
                    {t(row.loadZh, row.loadEn)}
                  </span>
                  <span className="w-16 text-right text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]">
                    {t(row.deltaZh, row.deltaEn)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute inset-x-4 bottom-3 flex justify-center">
            <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]/55 px-2 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink)]">
              <span className="px-2 py-0.5">{t("澄透", "Clear")}</span>
              <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2 py-0.5">
                {t("标准", "Regular")}
              </span>
              <span className="px-2 py-0.5">{t("雾面", "Frosted")}</span>
            </div>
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

      {/* Real ToneNote document publish row using the exact 1% focal accent */}
      <div className="space-y-3 border-t border-[var(--tone-border-subtle)] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
            {t("Q4 产品发布说明 · 待发布", "Q4 Release Notes · Draft")}
          </span>
          <div
            data-no-flip="true"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-3.5 sm:gap-2.5 pointer-coarse:gap-5"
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
                  className={`tone-focus tone-touch-target inline-flex size-7 cursor-pointer items-center justify-center rounded-full transition-transform duration-[var(--tone-dur-micro)] ${
                    selected
                      ? "ring-2 ring-[var(--tone-ink)] ring-offset-2 ring-offset-[var(--tone-bg-card)]"
                      : "opacity-75 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: item.bgVar }}
                />
              );
            })}
          </div>
        </div>

        <div
          data-no-flip="true"
          onClick={(e) => e.stopPropagation()}
          className="flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex flex-wrap items-center gap-1">
            {[
              t("删除", "Delete"),
              t("导出", "Export"),
              t("预览", "Preview"),
              t("暂存", "Draft"),
            ].map((label) => (
              <ToneButton
                key={label}
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  setPublished(false);
                }}
              >
                {label}
              </ToneButton>
            ))}
          </div>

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
              <span>{t("发布文档", "Publish doc")}</span>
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
      label: t("删除", "Delete"),
      cls: "bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)]",
    },
    {
      label: t("导出", "Export"),
      cls: "bg-[var(--tone-ai-solid)] text-[var(--tone-ink-on-ai)]",
    },
    {
      label: t("预览", "Preview"),
      cls: "bg-[var(--tone-info-solid)] text-[var(--tone-ink-on-info)]",
    },
    {
      label: t("暂存", "Draft"),
      cls: "bg-[var(--tone-warning-solid)] text-[var(--tone-ink-on-warning)]",
    },
    {
      label: t("发布文档", "Publish doc"),
      cls: "bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div aria-hidden="true" className="grid h-20 w-full grid-cols-5 gap-2">
        <span
          data-tone-swatch="true"
          className="rounded-[var(--tone-radius-md)] bg-[var(--tone-danger-solid)]"
        />
        <span
          data-tone-swatch="true"
          className="rounded-[var(--tone-radius-md)] bg-[var(--tone-ai-solid)]"
        />
        <span
          data-tone-swatch="true"
          className="rounded-[var(--tone-radius-md)] bg-[var(--tone-info-solid)]"
        />
        <span
          data-tone-swatch="true"
          className="rounded-[var(--tone-radius-md)] bg-[var(--tone-warning-solid)]"
        />
        <span
          data-tone-swatch="true"
          className="rounded-[var(--tone-radius-md)] bg-[var(--tone-success-solid)]"
        />
      </div>

      <div className="space-y-3 border-t border-[var(--tone-border)] pt-4">
        <div className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
          {t("Q4 产品发布说明 · 待发布", "Q4 Release Notes · Draft")}
        </div>

        <div className="flex flex-wrap gap-2">
          {buttons.map((btn) => (
            <span
              key={btn.label}
              data-tone-swatch="true"
              className={`inline-flex h-9 items-center justify-center rounded-[var(--tone-radius-md)] px-3.5 text-[length:var(--tone-text-sm)] font-semibold shadow-[var(--tone-bevel-solid)] ${btn.cls}`}
            >
              {btn.label}
            </span>
          ))}
        </div>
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
  const [dialogMode, setDialogMode] = React.useState<DialogConventionMode>("destructive");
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
            ? t("发布《Q4 产品发布说明》？", "Publish Q4 Release Notes?")
            : t("移出《Q4 产品发布说明》？", "Remove Q4 Release Notes?")}
        </div>
        <p className="mt-1 text-[length:var(--tone-text-caption)] leading-[1.5] text-[var(--tone-ink-muted)]">
          {dialogMode === "confirm"
            ? t("文档将立即对团队成员可见。", "Immediately visible to everyone on the team.")
            : t("移入回收站，30 天内可随时恢复。", "Moved to trash and restorable for 30 days.")}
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
            className="min-h-9 min-w-[80px]"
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
            className="min-h-9 min-w-[96px]"
          >
            {confirmed ? (
              <>
                <Check size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("已完成", "Done")}</span>
              </>
            ) : dialogMode === "destructive" ? (
              <span>{t("移出文档", "Remove")}</span>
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
        {t("移出《Q4 产品发布说明》？", "Remove Q4 Release Notes?")}
      </div>
      <p className="mt-2 rounded-[20px] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-3.5 py-2 text-[length:var(--tone-text-caption)] leading-[1.5] text-[var(--tone-ink-muted)]">
        {t("移入回收站，30 天内可随时恢复。", "Moved to trash and restorable for 30 days.")}
      </p>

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
