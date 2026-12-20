import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import { ArrowUpRight } from "lucide-react";
import * as React from "react";
import { SystemTopicIcon } from "@/components/system/system-shell";
import {
  getTopicsByGroup,
  SYSTEM_GROUPS,
  SYSTEM_TOPICS,
  type SystemGroupId,
} from "@/components/system/system-topics";
import { pickLocalized, useLocaleCopy } from "@/lib/i18n";
import { getLocalizedComponentsRoute, getLocalizedSystemTopicRoute } from "@/lib/locale-url";
import { preloadRouteSection } from "@/routes/route-loaders";

type AtlasFilterId = "all" | SystemGroupId;

export function SystemAtlasSection({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const tSystemMeta = useLocaleCopy("system-meta", locale);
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
        label: allLabel,
      },
      ...SYSTEM_GROUPS.map((group) => ({
        value: group.id as AtlasFilterId,
        label: tSystemMeta(group.shortZh, group.shortEn),
      })),
    ],
    [allLabel, tSystemMeta]
  );

  const visibleTopics = React.useMemo(
    () => (activeGroup === "all" ? SYSTEM_TOPICS : getTopicsByGroup(activeGroup)),
    [activeGroup]
  );

  const atlasTitle = pickLocalized(locale, {
    en: "Design system index",
    zh: "设计规范索引",
    ja: "デザインシステム仕様一覧",
    "zh-tw": "設計規範索引",
    ko: "디자인 시스템 규격",
    fr: "Index du système",
    de: "System-Index",
    es: "Índice del sistema",
    pt: "Índice do sistema",
    ar: "فهرس نظام التصميم",
  });

  return (
    <article
      id="system-atlas"
      aria-label={atlasTitle}
      className="min-w-0 scroll-mt-[calc(4rem+var(--tone-safe-top)+1rem)] border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12"
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="tone-display-heading shrink-0 text-[length:calc(22px*var(--tone-font-scale,1))] leading-[1.24] text-[var(--tone-ink)] sm:text-[length:calc(26px*var(--tone-font-scale,1))]">
          {atlasTitle}
        </h2>

        <div className="tone-no-scrollbar max-w-full overflow-x-auto py-1 sm:w-auto sm:overflow-visible sm:py-0">
          <ToneSegmentedControl<AtlasFilterId>
            ariaLabel={t("筛选规范分组", "Filter specification group")}
            size="sm"
            locale={locale}
            value={activeGroup}
            onChange={setActiveGroup}
            className="w-max flex-nowrap"
            options={filterOptions}
          />
        </div>
      </div>

      {/* Exact 9x3 grid on md+ desktop (27 specs -> zero orphan slots, zero truncation); balanced odd last item on 2-col */}
      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2 md:grid-cols-3">
        {visibleTopics.map((topic) => (
          <Link
            key={topic.slug}
            to={getLocalizedSystemTopicRoute(locale)}
            params={{ topic: topic.slug }}
            onPointerEnter={() => preloadRouteSection("system")}
            onFocus={() => preloadRouteSection("system")}
            className="tone-focus group flex min-h-[44px] min-w-0 items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border-b border-[var(--tone-border-subtle)] px-2 py-2.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] last:odd:sm:col-span-2 md:last:odd:col-span-1"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <SystemTopicIcon
                name={topic.iconName}
                className="size-4 shrink-0 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
              />
              <span className="truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                {tSystemMeta(topic.titleZh, topic.titleEn)}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="tone-hover-reveal tone-rtl-flip hidden size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-[translate,transform,opacity,color] duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)] sm:block rtl:group-hover:-translate-x-0.5"
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
            />
          </Link>
        ))}
      </div>

      <div className="mt-5 flex justify-end">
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
          <span>
            {pickLocalized(locale, {
              en: "Browse components",
              zh: "浏览组件",
              ja: "コンポーネントを見る",
              "zh-tw": "瀏覽元件",
              ko: "컴포넌트 보기",
              fr: "Voir les composants",
              de: "Komponenten ansehen",
              es: "Ver componentes",
              pt: "Ver componentes",
              ar: "استعرض المكوّنات",
            })}
          </span>
          <ArrowUpRight
            size={15}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            aria-hidden="true"
            className="tone-rtl-flip"
          />
        </ToneButton>
      </div>
    </article>
  );
}
