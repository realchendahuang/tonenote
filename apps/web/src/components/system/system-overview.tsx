import type { Locale } from "@tonenote/core";
import type * as React from "react";
import { CatalogPreviewCard } from "@/components/docs/catalog-preview-card";
import {
  CONTENT_OVERVIEW_COL,
  ContentPageHeader,
  ContentPrevNextNav,
} from "@/components/site/content-shell";
import { SystemThumbnail } from "@/components/system/system-thumbnails";
import {
  getTopicsByGroup,
  SYSTEM_GROUPS,
  SYSTEM_TOPICS,
  type SystemTopic,
} from "@/components/system/system-topics";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { getLocalizedSystemTopicRoute } from "@/lib/locale-url";

export function SystemOverview({
  locale,
  onPreloadTopic,
}: {
  locale: Locale;
  onPreloadTopic?: (topic: SystemTopic) => void;
}): React.ReactElement {
  const t = useLocaleCopy("system-meta", locale);
  const detailRoute = getLocalizedSystemTopicRoute(locale);
  const firstTopic = SYSTEM_TOPICS[0];

  return (
    <article id="system-overview" className={CONTENT_OVERVIEW_COL}>
      <ContentPageHeader title={t("设计系统", "Design System")} className="border-b-0 pb-1" />

      <section
        id="system-catalog"
        aria-label={t("设计系统目录", "Design system directory")}
        className="min-w-0 scroll-mt-[calc(5rem+var(--tone-safe-top))]"
      >
        <div className="space-y-10">
          {SYSTEM_GROUPS.map((group) => {
            const items = getTopicsByGroup(group.id);

            return (
              <section
                key={group.id}
                id={`group-${group.id}`}
                className="min-w-0 scroll-mt-[calc(5rem+var(--tone-safe-top))] space-y-3"
              >
                <h2 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {t(group.titleZh, group.titleEn)}
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((topic) => {
                    const title = t(topic.titleZh, topic.titleEn);
                    return (
                      <CatalogPreviewCard
                        key={topic.slug}
                        to={detailRoute}
                        params={{ topic: topic.slug }}
                        title={title}
                        stageAriaLabel={title}
                        linkAriaLabel={title}
                        className="[contain-intrinsic-size:auto_222px]"
                        stageClassName="h-[172px]"
                        onPreload={() => onPreloadTopic?.(topic)}
                      >
                        <SystemThumbnail slug={topic.slug} locale={locale} />
                      </CatalogPreviewCard>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      {firstTopic ? (
        <ContentPrevNextNav
          ariaLabel={t("上下翻页", "Pagination")}
          next={{
            label: t("下一篇", "Next"),
            title: t(firstTopic.titleZh, firstTopic.titleEn),
            to: detailRoute,
            params: { topic: firstTopic.slug },
            onPointerEnter: () => onPreloadTopic?.(firstTopic),
            onFocus: () => onPreloadTopic?.(firstTopic),
          }}
        />
      ) : null}
    </article>
  );
}
