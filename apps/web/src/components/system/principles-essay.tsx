import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneMark } from "@registry/systems/brands/tone/modules/ui/mark";
import { Link } from "@tanstack/react-router";
import {
  TONE_BRAND_HOUSE,
  TONE_P0_PRINCIPLES,
  TONE_P1_PRINCIPLES,
  type Locale,
  type TonePrinciple,
  type TonePrincipleId,
} from "@tonenote/core";
import { ArrowUpRight, FileText, Plus } from "lucide-react";
import * as React from "react";
import { getSystemTopic } from "@/components/system/system-topics";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { getLocalizedAiRoute, getLocalizedSystemTopicRoute } from "@/lib/locale-url";
import { padTwo, PRINCIPLE_ESSAY_COPY } from "./principles/copy";
import {
  AccessibleByDefaultDemo,
  ConsistencyAndConventionsDemo,
  ForgivingRecoveryDemo,
  ResponsiveFeedbackDemo,
} from "./principles/demos-interaction";
import {
  OccamsRazorDemo,
  ProgressiveDisclosureDemo,
  SeparationOfConcernsDemo,
} from "./principles/demos-structure";
import {
  IntuitionFirstDemo,
  RecognitionAndClarityDemo,
  SingleFocusRestraintDemo,
  SpaceAndMaterialDemo,
} from "./principles/demos-visual";
import {
  FlipButtonModeContext,
  FlipCardTitleContext,
  TactileFlipCard,
} from "./principles/flip-card";

/* ==========================================================================
 * 01 · Principles (设计原则) — 11 Core Principles with 4D Tactile Flip Cards
 *
 * Modularized into `./principles/{copy,flip-card,demos-structure,demos-visual,demos-interaction}`
 * and decoupled from `group-brand.tsx` / `system-stage-primitives.tsx` so the
 * homepage never pulls `/system` documentation chrome into its chunk graph.
 * ========================================================================== */

function PrincipleFigure({
  principleId,
  locale,
}: {
  principleId: TonePrincipleId;
  locale: Locale;
}) {
  switch (principleId) {
    case "occams-razor":
      return <OccamsRazorDemo locale={locale} />;
    case "separation-of-concerns":
      return <SeparationOfConcernsDemo locale={locale} />;
    case "progressive-disclosure":
      return <ProgressiveDisclosureDemo locale={locale} />;
    case "space-and-material":
      return <SpaceAndMaterialDemo locale={locale} />;
    case "single-focus-restraint":
      return <SingleFocusRestraintDemo locale={locale} />;
    case "intuition-first":
      return <IntuitionFirstDemo locale={locale} />;
    case "recognition-and-clarity":
      return <RecognitionAndClarityDemo locale={locale} />;
    case "consistency-and-conventions":
      return <ConsistencyAndConventionsDemo locale={locale} />;
    case "responsive-feedback":
      return <ResponsiveFeedbackDemo locale={locale} />;
    case "forgiving-recovery":
      return <ForgivingRecoveryDemo locale={locale} />;
    case "accessible-by-default":
    default:
      return <AccessibleByDefaultDemo locale={locale} />;
  }
}

/* ==========================================================================
 * Single Chapter Block
 * ========================================================================== */

function PrincipleEssayChapter({
  principle,
  locale,
  isFirst = false,
  isHome = false,
}: {
  principle: TonePrinciple;
  locale: Locale;
  isFirst?: boolean;
  isHome?: boolean;
}) {
  const t = useLocaleCopy("system-brand", locale);
  const tMeta = useLocaleCopy("system-meta", locale);
  const copy = PRINCIPLE_ESSAY_COPY[principle.id];
  const deepDiveTopic = copy.deepDiveSlug ? getSystemTopic(copy.deepDiveSlug) : undefined;
  const title = t(principle.zhName, principle.enName);
  const indexLabel = padTwo(principle.index + 1);

  if (isHome) {
    return (
      <article
        id={principle.id}
        data-system-toc={title}
        className={
          isFirst
            ? "scroll-mt-24"
            : "scroll-mt-24 border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12"
        }
      >
        <header className="space-y-2.5">
          <h3 className="tone-display-heading flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[length:calc(22px*var(--tone-font-scale,1))] leading-[1.24] text-[var(--tone-ink)] sm:text-[length:calc(25px*var(--tone-font-scale,1))]">
            <span
              aria-hidden="true"
              dir="ltr"
              className="tone-tabular font-sans text-[length:calc(13.5px*var(--tone-font-scale,1))] font-normal tracking-normal text-[var(--tone-ink-muted)] sm:text-[length:calc(14px*var(--tone-font-scale,1))]"
            >
              {indexLabel}
            </span>
            <span>{title}</span>
          </h3>

          <p className="text-[length:calc(16.5px*var(--tone-font-scale,1))] leading-[1.58] font-medium [text-wrap:pretty] text-[var(--tone-ink)] sm:text-[length:calc(18px*var(--tone-font-scale,1))]">
            {t(copy.zhThesis, copy.enThesis)}
          </p>
        </header>

        <figure className="mt-5 sm:mt-6">
          <FlipCardTitleContext.Provider value={title}>
            <PrincipleFigure principleId={principle.id} locale={locale} />
          </FlipCardTitleContext.Provider>

          <figcaption className="mt-4 max-w-[68ch] text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.82] [text-wrap:pretty] text-[var(--tone-ink-secondary)] sm:text-[length:calc(15.5px*var(--tone-font-scale,1))]">
            {t(copy.zhBody, copy.enBody)}
          </figcaption>
        </figure>
      </article>
    );
  }

  return (
    <article
      id={principle.id}
      data-system-toc={title}
      className={
        isFirst
          ? "scroll-mt-24"
          : "scroll-mt-24 border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12"
      }
    >
      <header className="max-w-[66ch] space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="tone-display-heading inline-flex items-baseline gap-2.5 text-[length:calc(22px*var(--tone-font-scale,1))] leading-[1.24] text-[var(--tone-ink)] sm:text-[length:calc(25px*var(--tone-font-scale,1))]">
            <span
              aria-hidden="true"
              className="tone-tabular font-sans text-[length:calc(14px*var(--tone-font-scale,1))] font-normal tracking-normal text-[var(--tone-ink-muted)] sm:text-[length:calc(15px*var(--tone-font-scale,1))]"
            >
              {indexLabel}
            </span>
            <span>{title}</span>
          </h3>

          {deepDiveTopic ? (
            <Link
              to={getLocalizedSystemTopicRoute(locale)}
              params={{ topic: deepDiveTopic.slug }}
              className="tone-touch-target tone-focus inline-flex items-center gap-0.5 rounded-[var(--tone-radius-sm)] py-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>{tMeta(deepDiveTopic.titleZh, deepDiveTopic.titleEn)}</span>
              <ArrowUpRight
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </div>

        <p className="text-[length:calc(16.5px*var(--tone-font-scale,1))] leading-[1.58] font-medium text-[var(--tone-ink)] sm:text-[length:calc(17.5px*var(--tone-font-scale,1))]">
          {t(copy.zhThesis, copy.enThesis)}
        </p>
      </header>

      <figure className="mt-5">
        <FlipCardTitleContext.Provider value={title}>
          <PrincipleFigure principleId={principle.id} locale={locale} />
        </FlipCardTitleContext.Provider>

        <figcaption className="mt-3.5 max-w-[66ch] text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.78] [text-wrap:pretty] text-[var(--tone-ink-secondary)]">
          {t(copy.zhBody, copy.enBody)}
        </figcaption>
      </figure>
    </article>
  );
}

/* ==========================================================================
 * Main Principles Topic
 * ========================================================================== */

export function PrinciplesTopic({
  locale,
  variant = "doc",
  children,
}: {
  locale: Locale;
  variant?: "doc" | "home";
  children?: React.ReactNode;
}) {
  const t = useLocaleCopy("system-brand", locale);
  const [extraDocs, setExtraDocs] = React.useState(0);
  const isHome = variant === "home";

  const part1 = TONE_P0_PRINCIPLES.slice(0, 3);
  const part2 = TONE_P0_PRINCIPLES.slice(3, 7);
  const part3 = TONE_P1_PRINCIPLES;

  const workspaceRows = [
    ...(extraDocs > 0
      ? [
          {
            title: t("未命名文档 {extraDocs}", "Untitled doc {extraDocs}", { extraDocs }),
            meta: t("1 分钟前", "1m ago"),
            active: true,
          },
        ]
      : []),
    {
      title: t("v1.4 发布清单", "v1.4 release checklist"),
      meta: t("12 分钟前", "12m ago"),
      active: true,
    },
    {
      title: t("移动端输入框适配", "Mobile input sizing notes"),
      meta: t("昨天", "Yesterday"),
      active: true,
    },
    {
      title: t("用户访谈记录", "User interview notes"),
      meta: t("3 天前", "3d ago"),
      active: false,
    },
  ].slice(0, 3);

  if (isHome) {
    const allPrinciples = [...part1, ...part2, ...part3];
    return (
      <FlipButtonModeContext.Provider value="peel">
        <div className="min-w-0 border-t border-[var(--tone-border-subtle)] pt-8 sm:pt-10">
          <header id="principles-intro" className="mb-7 space-y-2.5 sm:mb-9">
            <h2 className="tone-display-heading text-[length:calc(24px*var(--tone-font-scale,1))] leading-[1.22] tracking-[-0.02em] text-[var(--tone-ink)] sm:text-[length:calc(28px*var(--tone-font-scale,1))]">
              {t("我们的 11 条设计原则", "Our 11 Design Principles")}
            </h2>
            <p className="text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.82] [text-wrap:pretty] text-[var(--tone-ink-secondary)]">
              {t(
                "我们把反复打磨中攒下的经验，整理成了这十一条设计原则，希望能帮大家更容易做出好用的产品。",
                "We distilled our experience from repeated refinement into eleven design principles—hoping they help make better products a little easier to build."
              )}
            </p>
          </header>

          <div className="min-w-0 space-y-10 sm:space-y-12">
            {allPrinciples.map((principle, idx) => (
              <PrincipleEssayChapter
                key={principle.id}
                principle={principle}
                locale={locale}
                isFirst={idx === 0}
                isHome
              />
            ))}
          </div>
        </div>
      </FlipButtonModeContext.Provider>
    );
  }

  return (
    <div className="min-w-0 space-y-12 sm:space-y-14">
      {/* Part I — Structure */}
      <section
        id="supreme-principles"
        data-system-toc={t("结构取舍", "Structure")}
        className="scroll-mt-24 space-y-10 sm:space-y-12"
      >
        <div className="max-w-[66ch] space-y-1.5 border-s-2 border-[var(--tone-accent)] ps-4">
          <h2 className="tone-display-heading text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.25] text-[var(--tone-ink)] sm:text-[length:calc(22px*var(--tone-font-scale,1))]">
            {t("结构取舍", "Structure")}
          </h2>
          <p className="text-[length:calc(14.5px*var(--tone-font-scale,1))] leading-[1.75] text-[var(--tone-ink-secondary)]">
            {t(
              "先定删、分、藏三件事，再动手调样式。",
              "Decide what to cut, separate, and fold away before styling."
            )}
          </p>
        </div>

        <div className="space-y-12 sm:space-y-14">
          {part1.map((principle) => (
            <PrincipleEssayChapter key={principle.id} principle={principle} locale={locale} />
          ))}
        </div>
      </section>

      {/* Part II — Visual Order */}
      <section
        id="visual-order"
        data-system-toc={t("视觉与直觉", "Visual Order")}
        className="scroll-mt-24 space-y-10 pt-2 sm:space-y-12"
      >
        <div className="max-w-[66ch] space-y-1.5 border-s-2 border-[var(--tone-accent)] ps-4">
          <h2 className="tone-display-heading text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.25] text-[var(--tone-ink)] sm:text-[length:calc(22px*var(--tone-font-scale,1))]">
            {t("视觉与直觉", "Visual Order")}
          </h2>
          <p className="text-[length:calc(14.5px*var(--tone-font-scale,1))] leading-[1.75] text-[var(--tone-ink-secondary)]">
            {t(
              "前七条优先级最高。装饰和清晰冲突时，先按这七条定。",
              "These first seven rules take top priority whenever ornament conflicts with clarity."
            )}
          </p>
        </div>

        <div className="space-y-12 sm:space-y-14">
          {part2.map((principle) => (
            <PrincipleEssayChapter key={principle.id} principle={principle} locale={locale} />
          ))}
        </div>
      </section>

      {/* Part III — Interaction & Accessibility */}
      <section
        id="craft-rules"
        data-system-toc={t("交互与易用", "Interaction")}
        className="scroll-mt-24 space-y-10 pt-2 sm:space-y-12"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-s-2 border-[var(--tone-border-strong)] ps-4">
          <h2 className="tone-display-heading text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.25] text-[var(--tone-ink)] sm:text-[length:calc(22px*var(--tone-font-scale,1))]">
            {t("交互与易用", "Interaction & Access")}
          </h2>

          <div className="flex flex-wrap items-center gap-4 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium">
            <a
              href="#craft-benchmarks"
              className="tone-touch-target tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>{t("品质基准", "Craft Standards")}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </a>
            <Link
              to={getLocalizedAiRoute(locale)}
              className="tone-touch-target tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>{t("自动检查", "Auto Checks")}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="space-y-12 sm:space-y-14">
          {part3.map((principle) => (
            <PrincipleEssayChapter key={principle.id} principle={principle} locale={locale} />
          ))}
        </div>
      </section>

      {/* Boundary — Showcase vs. Workspace Flip Card */}
      <section
        id="showcase-and-work"
        data-system-toc={t("边界 · 官网与工作台", "Boundary · Showcase & Workspace")}
        className="scroll-mt-24 space-y-6 border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12"
      >
        <div className="max-w-[66ch] space-y-2.5">
          <h2 className="tone-display-heading text-[length:calc(22px*var(--tone-font-scale,1))] leading-[1.24] text-[var(--tone-ink)] sm:text-[length:calc(25px*var(--tone-font-scale,1))]">
            {t("官网和工作台分开做", "Keep showcases and workspaces separate")}
          </h2>
          <p className="text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.82] text-[var(--tone-ink-secondary)]">
            {t(
              "官网可以留更大的字号和留白来介绍产品；每天高频使用的工作台要尽量紧凑，一打开就能干活。两边沿用同一套基础样式，排版密度各自按场景来。",
              "Marketing pages can use larger headings and open space to introduce a product, while daily workspaces stay compact so real work comes first. Both share the same tokens with distinct density."
            )}
          </p>
        </div>

        <TactileFlipCard
          locale={locale}
          frontLabel={t("官网", "Showcase")}
          backLabel={t("工作台", "Workspace")}
          minHeightClass="min-h-[268px]"
          frontContent={
            <div className="relative flex min-h-[196px] flex-col justify-between gap-6 overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-6 ring-1 ring-[var(--tone-border-subtle)] ring-inset">
              <div aria-hidden="true" className="tone-optical-grid absolute inset-0 opacity-60" />
              <div
                style={{ fontSize: "var(--tone-text-display-sm)" }}
                className="tone-display-heading relative z-10 pt-1 leading-[1.14] text-balance text-[var(--tone-ink)]"
              >
                {t("简约克制，聚焦内容", "Simple, calm, and focused.")}
              </div>

              <ToneGlass
                tier="floating"
                rounded="md"
                className="relative z-10 flex items-center justify-between gap-3 px-4 py-3"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ToneMark className="h-7 w-7" variant="surface" />
                  <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {TONE_BRAND_HOUSE.systemName}
                  </span>
                </div>
                <ToneButton
                  variant="primary"
                  size="xs"
                  render={<a href="#occams-razor" />}
                  className="tone-touch-target"
                >
                  <span>{t("回到第 1 条", "Back to 01")}</span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                </ToneButton>
              </ToneGlass>
            </div>
          }
          backContent={
            <div className="flex min-h-[196px] flex-col justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("最近文档", "Recent docs")}
                </span>
                <ToneButton
                  variant="primary"
                  size="xs"
                  onClick={() => setExtraDocs((n) => (n >= 3 ? 0 : n + 1))}
                  className="tone-touch-target"
                >
                  <Plus
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <span>{t("新建", "New")}</span>
                </ToneButton>
              </div>

              <div className="mt-4 space-y-3">
                {workspaceRows.map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center justify-between gap-3 text-[length:calc(14px*var(--tone-font-scale,1))]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <FileText
                        size={14}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className={[
                          "shrink-0",
                          row.active ? "text-[var(--tone-accent)]" : "text-[var(--tone-ink-muted)]",
                        ].join(" ")}
                      />
                      <span className="truncate font-medium text-[var(--tone-ink)]">
                        {row.title}
                      </span>
                    </div>
                    <span className="shrink-0 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {row.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          }
        />
      </section>

      {children}
    </div>
  );
}
