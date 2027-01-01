import type { Locale } from "@tonenote/core";
import * as React from "react";
import {
  CatalogDetailView,
  preloadCatalogDetailPrerenderData,
  preloadCatalogSlug,
} from "@/components/docs/catalog-detail-view";
import {
  ORDERED_PATTERN_INDEX,
  PATTERN_CATALOG_INDEX,
  PATTERN_CATEGORIES,
  findComponentIndexEntry,
  getCatalogKind,
  getPatternCategory,
} from "@/components/docs/catalog-index";
import { CatalogPreviewCard } from "@/components/docs/catalog-preview-card";
import { PatternThumbnail } from "@/components/docs/catalog/pattern-thumbnails";
import {
  CONTENT_OVERVIEW_COL,
  ContentPageHeader,
  ContentPrevNextNav,
} from "@/components/site/content-shell";
import { DocsShell } from "@/components/site/docs-shell";
import { PlainLink } from "@/components/site/plain-link";
import { getSiteMessages, useLocaleCopy } from "@/lib/i18n";
import {
  getLocalizedPatternDetailRoute,
  getLocalizedPatternsRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { getPatternCategoryLabel } from "@/lib/taxonomy";
import { useGallery } from "@/state/gallery-store";

export async function preloadPatternsPrerenderData(slug?: string): Promise<void> {
  await preloadCatalogDetailPrerenderData(slug, "pattern");
}

function UnknownPatternView({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);

  React.useEffect(() => {
    document.title = t("未找到场景 ｜ Tone UI", "Pattern Not Found — Tone UI");
  }, [t]);

  return (
    <DocsShell mode="patterns">
      <div className="mx-auto flex w-full max-w-[760px] flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="w-full rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] px-6 py-20">
          <p className="font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
            404
          </p>
          <h1 className="tone-display-heading mt-2 text-[length:calc(28px*var(--tone-font-scale,1))] leading-[1.15] text-[var(--tone-ink)] sm:text-[length:calc(34px*var(--tone-font-scale,1))]">
            {t("没有找到该场景", "Pattern not found")}
          </h1>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <PlainLink
              to={getLocalizedPatternsRoute(locale)}
              className="tone-touch-target tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
            >
              {t("浏览全部场景", "All Patterns")}
            </PlainLink>
            <PlainLink
              to={getLocalizedSystemRoute(locale)}
              className="tone-touch-target tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
            >
              {t("设计系统", "Design System")}
            </PlainLink>
          </div>
        </div>
      </div>
    </DocsShell>
  );
}

function PatternsIndexGallery() {
  const { locale } = useGallery();
  const messages = getSiteMessages(locale);
  const t = useLocaleCopy("components-meta", locale);
  const detailRoute = getLocalizedPatternDetailRoute(locale);
  const firstPattern = ORDERED_PATTERN_INDEX[0];

  React.useEffect(() => {
    document.title = `${messages.nav.patterns} ｜ Tone UI`;
  }, [messages.nav.patterns]);

  const groups = React.useMemo(
    () =>
      PATTERN_CATEGORIES.map((category) => ({
        category,
        items: PATTERN_CATALOG_INDEX.filter((item) => getPatternCategory(item) === category.id),
      })).filter((g) => g.items.length > 0),
    []
  );

  return (
    <DocsShell mode="patterns" onPreloadSlug={preloadCatalogSlug}>
      <article className={CONTENT_OVERVIEW_COL}>
        <ContentPageHeader title={messages.nav.patterns} className="border-b-0 pb-1" />

        {/* Balanced zero-orphan gallery: pages 6x2, workflows 7x2, editorial 3x3, ai-scenes 4x3 */}
        <section
          id="patterns-catalog"
          aria-label={messages.nav.patterns}
          className="min-w-0 scroll-mt-[calc(5rem+var(--tone-safe-top))]"
        >
          <div className="space-y-10">
            {groups.map(({ category, items }) => {
              const isWideGroup = category.id === "pages";
              const isTwoColWorkflow = category.id === "workflows";
              const gridClassName = isWideGroup
                ? "grid grid-cols-1 gap-4 md:grid-cols-2"
                : isTwoColWorkflow
                  ? "grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                  : "grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3";
              return (
                <section
                  key={category.id}
                  id={`group-${category.id}`}
                  className="min-w-0 scroll-mt-[calc(5rem+var(--tone-safe-top))] space-y-3"
                >
                  <h2 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {getPatternCategoryLabel(category.id, locale)}
                  </h2>

                  <div className={gridClassName}>
                    {items.map((item) => {
                      const title = t(item.nameZh, item.name);
                      return (
                        <CatalogPreviewCard
                          key={item.slug}
                          to={detailRoute}
                          slug={item.slug}
                          title={title}
                          stageAriaLabel={t("{name} 预览", "{name} preview", { name: title })}
                          linkAriaLabel={t("查看「{name}」详情", "View {name} details", {
                            name: title,
                          })}
                          className={
                            isWideGroup
                              ? "[contain-intrinsic-size:auto_392px]"
                              : isTwoColWorkflow
                                ? "[contain-intrinsic-size:auto_340px]"
                                : "[contain-intrinsic-size:auto_264px]"
                          }
                          stageClassName={
                            isWideGroup
                              ? "min-h-[248px] grow p-3 sm:min-h-[292px] sm:p-4"
                              : isTwoColWorkflow
                                ? "min-h-[212px] grow p-3 sm:min-h-[236px]"
                                : "min-h-[196px] grow p-3 sm:min-h-[208px]"
                          }
                          onPreload={() => preloadCatalogSlug(item.slug)}
                        >
                          <div className="flex w-full items-center justify-center">
                            <PatternThumbnail slug={item.slug} locale={locale} />
                          </div>
                        </CatalogPreviewCard>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        {firstPattern ? (
          <ContentPrevNextNav
            ariaLabel={t("上一个 / 下一个场景", "Pattern pagination")}
            next={{
              label: t("下一个", "Next"),
              title: t(firstPattern.nameZh, firstPattern.name),
              to: detailRoute,
              params: { name: firstPattern.slug },
              onPointerEnter: () => preloadCatalogSlug(firstPattern.slug),
              onFocus: () => preloadCatalogSlug(firstPattern.slug),
            }}
          />
        ) : null}
      </article>
    </DocsShell>
  );
}

export function PatternsPage({ initialPattern }: { initialPattern?: string }) {
  const { locale } = useGallery();
  if (!initialPattern) {
    return <PatternsIndexGallery />;
  }
  const indexEntry = findComponentIndexEntry(initialPattern);
  if (!indexEntry || getCatalogKind(indexEntry) !== "pattern") {
    return <UnknownPatternView locale={locale} />;
  }
  return <CatalogDetailView entry={indexEntry} kind="pattern" />;
}
