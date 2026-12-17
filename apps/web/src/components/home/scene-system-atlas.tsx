import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import { ArrowUpRight } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX } from "@/components/docs/catalog-index";
import { SystemTopicIcon } from "@/components/system/system-shell";
import {
  getTopicsByGroup,
  SYSTEM_GROUPS,
  SYSTEM_TOPICS,
  type SystemGroupId,
} from "@/components/system/system-topics";
import { isChineseLocale, getSiteMessages, pickLocalized } from "@/lib/i18n";
import {
  getLocalizedAiRoute,
  getLocalizedComponentsRoute,
  getLocalizedShowcaseRoute,
  getLocalizedSkillRoute,
  getLocalizedSystemRoute,
  getLocalizedSystemTopicRoute,
} from "@/lib/locale-url";
import { preloadRouteSection } from "@/routes/route-loaders";

type AtlasFilterId = "all" | SystemGroupId;

const ATLAS_SUPER_CORNER_STYLE = {
  cornerShape: "superellipse(1.75)",
} as React.CSSProperties;

export function SystemAtlasSection({ locale }: { locale: Locale }) {
  const isZh = isChineseLocale(locale);
  const isCjk = isChineseLocale(locale) || locale === "zh-tw" || locale === "ja";
  const messages = getSiteMessages(locale);
  const [activeGroup, setActiveGroup] = React.useState<AtlasFilterId>("all");

  const allLabel = pickLocalized(locale, {
    en: "All",
    zh: "全部",
    ja: "すべて",
    "zh-tw": "全部",
    ko: "전체",
    fr: "Tout",
    de: "Alle",
    es: "Todo",
    pt: "Tudo",
    ar: "الكل",
  });

  const filterOptions = React.useMemo(
    () => [
      {
        value: "all" as const,
        label: (
          <span>
            {allLabel}
            <span className="hidden sm:inline"> {SYSTEM_TOPICS.length}</span>
          </span>
        ),
      },
      ...SYSTEM_GROUPS.map((group) => {
        const count = getTopicsByGroup(group.id).length;
        return {
          value: group.id as AtlasFilterId,
          label: (
            <span>
              {isZh ? group.shortZh : group.shortEn}
              <span className="hidden sm:inline"> {count}</span>
            </span>
          ),
        };
      }),
    ],
    [allLabel, isZh]
  );

  const visibleTopics = React.useMemo(
    () => (activeGroup === "all" ? SYSTEM_TOPICS : getTopicsByGroup(activeGroup)),
    [activeGroup]
  );

  const { lead, tail } = pickLocalized(locale, {
    en: { lead: "Every part of the design system,", tail: "ready whenever you need it." },
    zh: { lead: "完整的设计规范都在这里，", tail: "按模块随查随用。" },
    ja: { lead: "デザインシステムの仕様をすべてここに、", tail: "モジュールごとにすぐ参照。" },
    "zh-tw": { lead: "完整的設計規範都在這裡，", tail: "依模組隨查隨用。" },
    ko: { lead: "디자인 시스템의 모든 규격을 한곳에,", tail: "필요할 때마다 바로 찾아보세요." },
    fr: {
      lead: "Chaque pièce du design system,",
      tail: "prête dès que vous en avez besoin.",
    },
    de: {
      lead: "Jeder Baustein des Designsystems,",
      tail: "jederzeit griffbereit.",
    },
    es: {
      lead: "Cada pieza del sistema de diseño,",
      tail: "lista cuando la necesites.",
    },
    pt: {
      lead: "Cada parte do design system,",
      tail: "pronta sempre que você precisar.",
    },
    ar: {
      lead: "كل أجزاء نظام التصميم هنا،",
      tail: "جاهزة متى احتجت إليها.",
    },
  });

  const atlasAriaLabel = pickLocalized(locale, {
    en: "Design system atlas",
    zh: "设计规范总览",
    ja: "デザインシステム仕様一覧",
    "zh-tw": "設計規範總覽",
    ko: "디자인 시스템 아틀라스",
    fr: "Atlas du design system",
    de: "Designsystem-Atlas",
    es: "Atlas del sistema de diseño",
    pt: "Atlas do design system",
    ar: "أطلس نظام التصميم",
  });

  return (
    <article
      id="system-atlas"
      aria-label={atlasAriaLabel}
      style={ATLAS_SUPER_CORNER_STYLE}
      className="min-w-0 scroll-mt-20 rounded-[24px] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 pt-5 pb-5 sm:rounded-[32px] sm:px-8 sm:pt-8 sm:pb-8 lg:rounded-[36px] lg:px-12 lg:pt-11 lg:pb-11 xl:px-14 xl:pt-12 xl:pb-12"
    >
      {/* Pure Editorial Two-Tone Headline Matching DesignSpecimenCard */}
      <h2
        className={`mb-5 max-w-[1040px] font-display font-medium sm:mb-7 lg:mb-9 ${
          isCjk
            ? "text-[21px] leading-[1.36] tracking-[-0.02em] sm:text-[28px] sm:leading-[1.26] sm:text-balance lg:text-[34px] lg:leading-[1.22] xl:text-[38px] xl:leading-[1.18]"
            : "text-[20px] leading-[1.26] tracking-[-0.025em] text-balance sm:text-[28px] sm:leading-[1.18] lg:text-[34px] lg:leading-[1.15] xl:text-[40px] xl:leading-[1.12]"
        }`}
      >
        <span className="text-[var(--tone-ink)]">{lead}</span>
        {!isCjk ? " " : null}
        <span
          className={
            isCjk
              ? "mt-0.5 block text-[var(--tone-ink-muted)] sm:mt-0 sm:inline"
              : "text-[var(--tone-ink-muted)]"
          }
        >
          {tail}
        </span>
      </h2>

      {/* Interactive 6-Way Group Filter (Clean Wrap on Mobile, Zero Cutoff) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
        <ToneSegmentedControl<AtlasFilterId>
          ariaLabel={isZh ? "筛选规范分组" : "Filter specification group"}
          size="sm"
          locale={locale}
          value={activeGroup}
          onChange={setActiveGroup}
          className="flex-wrap"
          options={filterOptions}
        />
      </div>

      {/* Dynamic 40-Topic Specification Grid (2-Col Compact on Mobile, 3-4 Col on Desktop) */}
      <div className="grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-3 xl:grid-cols-4">
        {visibleTopics.map((topic) => (
          <Link
            key={topic.slug}
            to={getLocalizedSystemTopicRoute(locale)}
            params={{ topic: topic.slug }}
            onPointerEnter={() => preloadRouteSection("system")}
            onFocus={() => preloadRouteSection("system")}
            className="tone-focus tone-pressable tone-press-card group flex min-w-0 items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-2.5 py-2.5 shadow-[var(--tone-shadow-xs)] ring-1 ring-[var(--tone-border-subtle)] transition-[box-shadow,background-color] duration-[var(--tone-dur-control)] hover:shadow-[var(--tone-shadow-card)] hover:ring-[var(--tone-border-strong)] sm:gap-2.5 sm:px-4 sm:py-3"
          >
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-control)] group-hover:bg-[var(--tone-bg-stage)] group-hover:text-[var(--tone-ink)] sm:size-8">
                <SystemTopicIcon name={topic.iconName} className="size-3.5 shrink-0 sm:size-4" />
              </span>
              <span className="truncate text-[13px] font-medium text-[var(--tone-ink)] sm:text-[14px]">
                {isZh ? topic.titleZh : topic.titleEn}
              </span>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className="tone-hover-reveal hidden size-3.5 shrink-0 text-[var(--tone-ink-muted)] transition-[translate,transform,opacity,color] duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)] sm:block"
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
            />
          </Link>
        ))}
      </div>

      {/* Bottom Action Row with Real ToneButton Links */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-5 sm:mt-8 sm:pt-6">
        <span className="tone-tabular text-[13.5px] font-medium text-[var(--tone-ink-muted)]">
          {pickLocalized(locale, {
            en: `${SYSTEM_TOPICS.length} specs · ${COMPONENT_CATALOG_INDEX.length} components`,
            zh: `${SYSTEM_TOPICS.length} 份规范 · ${COMPONENT_CATALOG_INDEX.length} 个组件`,
            ja: `${SYSTEM_TOPICS.length} 仕様 · ${COMPONENT_CATALOG_INDEX.length} コンポーネント`,
            "zh-tw": `${SYSTEM_TOPICS.length} 份規範 · ${COMPONENT_CATALOG_INDEX.length} 個元件`,
            ko: `${SYSTEM_TOPICS.length}개 규격 · ${COMPONENT_CATALOG_INDEX.length}개 컴포넌트`,
            fr: `${SYSTEM_TOPICS.length} specs · ${COMPONENT_CATALOG_INDEX.length} composants`,
            de: `${SYSTEM_TOPICS.length} Spezifikationen · ${COMPONENT_CATALOG_INDEX.length} Komponenten`,
            es: `${SYSTEM_TOPICS.length} guías · ${COMPONENT_CATALOG_INDEX.length} componentes`,
            pt: `${SYSTEM_TOPICS.length} specs · ${COMPONENT_CATALOG_INDEX.length} componentes`,
            ar: `${SYSTEM_TOPICS.length} مواصفة · ${COMPONENT_CATALOG_INDEX.length} مكوّناً`,
          })}
        </span>

        <div className="flex flex-wrap items-center gap-2.5">
          <ToneButton
            variant="primary"
            size="md"
            render={
              <Link
                to={getLocalizedSystemRoute(locale)}
                onPointerEnter={() => preloadRouteSection("system")}
                onFocus={() => preloadRouteSection("system")}
              />
            }
          >
            <span>{messages.nav.system}</span>
            <ArrowUpRight
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
            />
          </ToneButton>

          <ToneButton
            variant="secondary"
            size="md"
            render={
              <Link
                to={getLocalizedComponentsRoute(locale)}
                onPointerEnter={() => preloadRouteSection("components")}
                onFocus={() => preloadRouteSection("components")}
              />
            }
          >
            <span className="tone-tabular">
              {pickLocalized(locale, {
                en: `${COMPONENT_CATALOG_INDEX.length} Components`,
                zh: `${COMPONENT_CATALOG_INDEX.length} 个组件`,
                ja: `${COMPONENT_CATALOG_INDEX.length} コンポーネント`,
                "zh-tw": `${COMPONENT_CATALOG_INDEX.length} 個元件`,
                ko: `${COMPONENT_CATALOG_INDEX.length}개 컴포넌트`,
                fr: `${COMPONENT_CATALOG_INDEX.length} composants`,
                de: `${COMPONENT_CATALOG_INDEX.length} Komponenten`,
                es: `${COMPONENT_CATALOG_INDEX.length} componentes`,
                pt: `${COMPONENT_CATALOG_INDEX.length} componentes`,
                ar: `${COMPONENT_CATALOG_INDEX.length} مكوّناً`,
              })}
            </span>
            <ArrowUpRight
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
            />
          </ToneButton>

          <ToneButton
            variant="secondary"
            size="md"
            render={
              <Link
                to={getLocalizedSkillRoute(locale)}
                onPointerEnter={() => preloadRouteSection("skill")}
                onFocus={() => preloadRouteSection("skill")}
              />
            }
          >
            <span>{messages.nav.skill}</span>
            <ArrowUpRight
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
            />
          </ToneButton>

          <ToneButton
            variant="secondary"
            size="md"
            render={
              <Link
                to={getLocalizedAiRoute(locale)}
                onPointerEnter={() => preloadRouteSection("ai")}
                onFocus={() => preloadRouteSection("ai")}
              />
            }
          >
            <span>{messages.nav.ai}</span>
            <ArrowUpRight
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
            />
          </ToneButton>

          <ToneButton
            variant="secondary"
            size="md"
            render={
              <Link
                to={getLocalizedShowcaseRoute(locale)}
                onPointerEnter={() => preloadRouteSection("showcase")}
                onFocus={() => preloadRouteSection("showcase")}
              />
            }
          >
            <span>{messages.nav.showcase}</span>
            <ArrowUpRight
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
            />
          </ToneButton>
        </div>
      </div>
    </article>
  );
}
