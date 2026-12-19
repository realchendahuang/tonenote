import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { TONE_PRINCIPLES, type Locale, type TonePrincipleId } from "@tonenote/core";
import { Check, Download, Laptop } from "lucide-react";
import * as React from "react";
import {
  ACT1_POSTER_COPY,
  ProgressiveDisclosurePosterBack,
  ProgressiveDisclosurePosterFront,
  RecognitionPosterBack,
  RecognitionPosterFront,
  SeparationPosterBack,
  SeparationPosterFront,
} from "@/components/home/posters-act1";
import {
  ACT2_POSTER_COPY,
  ConsistencyPosterBack,
  ConsistencyPosterFront,
  SingleFocusPosterBack,
  SingleFocusPosterFront,
  SpaceMaterialPosterBack,
  SpaceMaterialPosterFront,
} from "@/components/home/posters-act2";
import {
  ACT3_POSTER_COPY,
  AccessibilityPosterBack,
  AccessibilityPosterFront,
  ForgivingRecoveryPosterBack,
  ForgivingRecoveryPosterFront,
  ResponsiveFeedbackPosterBack,
  ResponsiveFeedbackPosterFront,
} from "@/components/home/posters-act3";
import { useLocaleCopy } from "@/lib/i18n";

export type PrincipleIconName =
  | "Scissors"
  | "LayoutPanelLeft"
  | "SlidersHorizontal"
  | "Layers"
  | "Palette"
  | "Eye"
  | "Shapes"
  | "Zap"
  | "RotateCcw"
  | "Accessibility";

export interface PrincipleHomeCardMeta {
  readonly id: TonePrincipleId;
  readonly act: 1 | 2 | 3;
  readonly code: string;
  readonly iconName: PrincipleIconName;
  readonly systemTopic: string;
  readonly zhName: string;
  readonly enName: string;
  readonly zhSentence: string;
  readonly enSentence: string;
  readonly zhBackSentence: string;
  readonly enBackSentence: string;
}

export const PRINCIPLE_HOME_CARDS: readonly PrincipleHomeCardMeta[] = [
  {
    id: "occams-razor",
    act: 1,
    code: "P0-01",
    iconName: "Scissors",
    systemTopic: "principles",
    zhName: "奥卡姆剃刀",
    enName: "Occam's Razor",
    zhSentence: "凡删去后不影响理解与操作的界面元素与概念，一律不留。",
    enSentence: "Remove any element or concept whose absence preserves clarity and action.",
    zhBackSentence: "同样的客户端下载，堆满横幅、废话、凑数标签与三重套框。",
    enBackSentence:
      "The same installer download buried in banners, filler copy, tag soup, and nested boxes.",
  },
  {
    id: "separation-of-concerns",
    act: 1,
    code: "P0-02",
    iconName: "LayoutPanelLeft",
    systemTopic: "layout",
    zhName: "关注点分离",
    enName: "Separation of Concerns",
    ...ACT1_POSTER_COPY["separation-of-concerns"],
  },
  {
    id: "progressive-disclosure",
    act: 1,
    code: "P0-03",
    iconName: "SlidersHorizontal",
    systemTopic: "settings",
    zhName: "渐进披露",
    enName: "Progressive Disclosure",
    ...ACT1_POSTER_COPY["progressive-disclosure"],
  },
  {
    id: "space-and-material",
    act: 2,
    code: "P0-04",
    iconName: "Layers",
    systemTopic: "materials",
    zhName: "层次诚实",
    enName: "Honest Hierarchy",
    ...ACT2_POSTER_COPY["space-and-material"],
  },
  {
    id: "single-focus-restraint",
    act: 2,
    code: "P0-05",
    iconName: "Palette",
    systemTopic: "color",
    zhName: "单一焦点",
    enName: "Single Focus",
    ...ACT2_POSTER_COPY["single-focus-restraint"],
  },
  {
    id: "recognition-and-clarity",
    act: 2,
    code: "P0-06",
    iconName: "Eye",
    systemTopic: "writing",
    zhName: "清晰可辨",
    enName: "Clear & Recognizable",
    ...ACT1_POSTER_COPY["recognition-and-clarity"],
  },
  {
    id: "consistency-and-conventions",
    act: 3,
    code: "P1-07",
    iconName: "Shapes",
    systemTopic: "shape",
    zhName: "习惯一致",
    enName: "Habit & Consistency",
    ...ACT2_POSTER_COPY["consistency-and-conventions"],
  },
  {
    id: "responsive-feedback",
    act: 3,
    code: "P1-08",
    iconName: "Zap",
    systemTopic: "motion",
    zhName: "即时反馈",
    enName: "Instant Feedback",
    ...ACT3_POSTER_COPY["responsive-feedback"],
  },
  {
    id: "forgiving-recovery",
    act: 3,
    code: "P1-09",
    iconName: "RotateCcw",
    systemTopic: "modality",
    zhName: "容错可逆",
    enName: "Reversible & Forgiving",
    ...ACT3_POSTER_COPY["forgiving-recovery"],
  },
  {
    id: "accessible-by-default",
    act: 3,
    code: "P1-10",
    iconName: "Accessibility",
    systemTopic: "accessibility",
    zhName: "人人可用",
    enName: "Accessible by Default",
    ...ACT3_POSTER_COPY["accessible-by-default"],
  },
] as const;

export const PRINCIPLE_HOME_IDS = new Set<string>(TONE_PRINCIPLES.map((p) => p.id));

export const BESPOKE_POSTER_IDS = new Set<TonePrincipleId>(
  PRINCIPLE_HOME_CARDS.map((card) => card.id)
);

/* ==========================================================================
 * 01 · Occam's Razor — Hero Full-Width Before / After Specimen (ToneNote)
 * ========================================================================== */

function OccamsRazorFront({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const [downloaded, setDownloaded] = React.useState(false);

  return (
    <div className="mx-auto w-full max-w-[740px] py-2 sm:py-4">
      {/* Subtle ghost silhouettes marking everything removed */}
      <div
        aria-hidden="true"
        className="tone-razor-ghost mb-3 h-8 rounded-[var(--tone-radius-md)]"
      />

      <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 py-5 shadow-[var(--tone-shadow-md)] sm:px-8 sm:py-6 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-md)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.25] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(24px*var(--tone-font-scale,1))]">
              {t("ToneNote 2.4", "ToneNote 2.4")}
            </div>
            <div className="tone-tabular mt-1 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
              macOS · 42 MB
            </div>
          </div>

          <ToneButton
            size="lg"
            variant="primary"
            onClick={(e) => {
              e.stopPropagation();
              setDownloaded((d) => !d);
            }}
            className="shrink-0"
          >
            {downloaded ? (
              <>
                <Check size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("已开始", "Started")}</span>
              </>
            ) : (
              <>
                <Download size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("下载", "Download")}</span>
              </>
            )}
          </ToneButton>
        </div>
      </div>

      <div aria-hidden="true" className="mt-3 flex flex-wrap gap-1.5">
        {[46, 52, 44, 50, 44].map((width, idx) => (
          <span
            key={idx}
            style={{ width: `${width}px` }}
            className="tone-razor-ghost inline-block h-5 rounded-full"
          />
        ))}
      </div>

      <div aria-hidden="true" className="mt-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((slot) => (
          <div
            key={slot}
            className="tone-razor-ghost h-11 rounded-[var(--tone-radius-md)] sm:h-12"
          />
        ))}
      </div>
    </div>
  );
}

function OccamsRazorBack({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);

  return (
    <div className="mx-auto w-full max-w-[740px] py-2 sm:py-4">
      {/* Anti-pattern purple glowing banner lives strictly inside "Before" */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
        <span className="flex flex-wrap items-center gap-2">
          <span className="tone-hero-indigo-specimen text-[length:var(--tone-text-xs)] font-semibold">
            {t("重磅推荐", "Featured")}
          </span>
          <span>
            {t("全新升级架构，立即体验桌面版", "Try our brand-new desktop release today")}
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ToneBadge tone="neutral" size="sm">
            NEW
          </ToneBadge>
          <ToneBadge tone="neutral" size="sm">
            {t("官方推荐", "Official")}
          </ToneBadge>
        </span>
      </div>

      <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]"
            >
              <Laptop size={18} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </span>
            <div className="min-w-0">
              <div className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t(
                  "ToneNote 2.4 桌面端官方正版安装包下载",
                  "ToneNote 2.4 Official Desktop Installer Download"
                )}
              </div>
              <div className="tone-tabular mt-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                macOS · 42 MB
              </div>
              <p className="mt-1 text-[length:var(--tone-text-caption)] leading-[1.5] text-[var(--tone-ink-muted)]">
                {t(
                  "点击右侧按钮即可将最新版本下载并安装到您的电脑，开启高效写作体验。",
                  "Click the button on the right to download and install the latest build on your computer."
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-8 items-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
              {t("立即下载", "Free download")}
            </span>
            <span className="inline-flex h-8 items-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
              {t("更新日志", "Changelog")}
            </span>
            <span className="inline-flex h-8 items-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
              {t("了解更多", "Learn more")}
            </span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {[
            t("官方正版", "Official"),
            t("安全认证", "Verified"),
            t("免费更新", "Free"),
            t("原生加速", "Native"),
            t("极速体验", "Fast"),
          ].map((tag) => (
            <ToneBadge key={tag} tone="neutral" size="sm">
              {tag}
            </ToneBadge>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            t("离线全文检索", "Offline search"),
            t("原生芯片加速", "Silicon boost"),
            t("多端增量同步", "Delta sync"),
          ].map((item) => (
            <div
              key={item}
              className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PrincipleHomeScene({
  id,
  locale,
  face = "front",
}: {
  id: TonePrincipleId;
  locale: Locale;
  face?: "front" | "back";
}): React.ReactElement {
  if (face === "back") {
    switch (id) {
      case "occams-razor":
        return <OccamsRazorBack locale={locale} />;
      case "separation-of-concerns":
        return <SeparationPosterBack locale={locale} />;
      case "progressive-disclosure":
        return <ProgressiveDisclosurePosterBack locale={locale} />;
      case "space-and-material":
        return <SpaceMaterialPosterBack locale={locale} />;
      case "single-focus-restraint":
        return <SingleFocusPosterBack locale={locale} />;
      case "recognition-and-clarity":
        return <RecognitionPosterBack locale={locale} />;
      case "consistency-and-conventions":
        return <ConsistencyPosterBack locale={locale} />;
      case "responsive-feedback":
        return <ResponsiveFeedbackPosterBack locale={locale} />;
      case "forgiving-recovery":
        return <ForgivingRecoveryPosterBack locale={locale} />;
      case "accessible-by-default":
        return <AccessibilityPosterBack locale={locale} />;
    }
  }

  switch (id) {
    case "occams-razor":
      return <OccamsRazorFront locale={locale} />;
    case "separation-of-concerns":
      return <SeparationPosterFront locale={locale} />;
    case "progressive-disclosure":
      return <ProgressiveDisclosurePosterFront locale={locale} />;
    case "space-and-material":
      return <SpaceMaterialPosterFront locale={locale} />;
    case "single-focus-restraint":
      return <SingleFocusPosterFront locale={locale} />;
    case "recognition-and-clarity":
      return <RecognitionPosterFront locale={locale} />;
    case "consistency-and-conventions":
      return <ConsistencyPosterFront locale={locale} />;
    case "responsive-feedback":
      return <ResponsiveFeedbackPosterFront locale={locale} />;
    case "forgiving-recovery":
      return <ForgivingRecoveryPosterFront locale={locale} />;
    case "accessible-by-default":
      return <AccessibilityPosterFront locale={locale} />;
  }
}
