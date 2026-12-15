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
import {
  getLocalizedAiRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
  getLocalizedSystemTopicRoute,
} from "@/lib/locale-url";
import { preloadRouteSection } from "@/routes/route-loaders";

type AtlasFilterId = "all" | SystemGroupId;

const ATLAS_SUPER_CORNER_STYLE = {
  cornerShape: "superellipse(1.75)",
} as React.CSSProperties;

export function SystemAtlasSection({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [activeGroup, setActiveGroup] = React.useState<AtlasFilterId>("all");

  const filterOptions = React.useMemo(
    () => [
      {
        value: "all" as const,
        label: (
          <span>
            {isZh ? "全部" : "All"}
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
    [isZh]
  );

  const visibleTopics = React.useMemo(
    () => (activeGroup === "all" ? SYSTEM_TOPICS : getTopicsByGroup(activeGroup)),
    [activeGroup]
  );

  const lead = isZh ? "完整的设计规范都在这里，" : "Every part of the design system,";
  const tail = isZh ? "按模块随查随用。" : "ready whenever you need it.";

  return (
    <article
      id="system-atlas"
      aria-label={isZh ? "设计规范总览" : "Design system atlas"}
      style={ATLAS_SUPER_CORNER_STYLE}
      className="min-w-0 scroll-mt-20 rounded-[24px] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 pt-5 pb-5 sm:rounded-[32px] sm:px-8 sm:pt-8 sm:pb-8 lg:rounded-[36px] lg:px-12 lg:pt-11 lg:pb-11 xl:px-14 xl:pt-12 xl:pb-12"
    >
      {/* Pure Editorial Two-Tone Headline Matching DesignSpecimenCard */}
      <h2
        className={`mb-5 max-w-[1040px] font-display font-medium sm:mb-7 lg:mb-9 ${
          isZh
            ? "text-[21px] leading-[1.36] tracking-[-0.02em] sm:text-[28px] sm:leading-[1.26] sm:text-balance lg:text-[34px] lg:leading-[1.22] xl:text-[38px] xl:leading-[1.18]"
            : "text-[20px] leading-[1.26] tracking-[-0.025em] text-balance sm:text-[28px] sm:leading-[1.18] lg:text-[34px] lg:leading-[1.15] xl:text-[40px] xl:leading-[1.12]"
        }`}
      >
        <span className="text-[var(--tone-ink)]">{lead}</span>
        {!isZh ? " " : null}
        <span
          className={
            isZh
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
          {isZh
            ? `${SYSTEM_TOPICS.length} 份规范 · ${COMPONENT_CATALOG_INDEX.length} 个组件`
            : `${SYSTEM_TOPICS.length} specs · ${COMPONENT_CATALOG_INDEX.length} components`}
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
            <span>{isZh ? "设计系统" : "Design System"}</span>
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
              {isZh
                ? `${COMPONENT_CATALOG_INDEX.length} 个组件`
                : `${COMPONENT_CATALOG_INDEX.length} Components`}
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
                to={getLocalizedAiRoute(locale)}
                onPointerEnter={() => preloadRouteSection("ai")}
                onFocus={() => preloadRouteSection("ai")}
              />
            }
          >
            <span>{isZh ? "AI 接入" : "AI"}</span>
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
