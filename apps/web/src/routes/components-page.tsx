import type { Locale } from "@tonenote/core";
import * as React from "react";
import {
  CatalogDetailView,
  preloadCatalogDetailPrerenderData,
  preloadCatalogSlug,
} from "@/components/docs/catalog-detail-view";
import {
  COMPONENT_INDEX_CATEGORIES,
  COMPONENT_ONLY_INDEX,
  ORDERED_COMPONENT_INDEX,
  findComponentIndexEntry,
  getCatalogKind,
  getComponentIndexCategory,
  type CatalogChunkId,
} from "@/components/docs/catalog-index";
import {
  loadCatalogChunk,
  resolvedCatalogBySlug,
  resolvedCatalogChunks,
} from "@/components/docs/catalog-loader";
import { CatalogPreviewCard } from "@/components/docs/catalog-preview-card";
import {
  CONTENT_OVERVIEW_COL,
  ContentPageHeader,
  ContentPrevNextNav,
} from "@/components/site/content-shell";
import { DocsShell } from "@/components/site/docs-shell";
import { PlainLink } from "@/components/site/plain-link";
import {
  CATALOG_CHUNK_TO_CONTENT_SECTION,
  ensureContentLocale,
  hasLoadedContentDictionary,
  needsContentLocale,
  useLocaleCopy,
} from "@/lib/i18n";
import {
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { getComponentIndexCategoryLabel } from "@/lib/taxonomy";
import { useGallery } from "@/state/gallery-store";

export { seedToneManifestForPrerender } from "@/components/docs/catalog-detail-view";

export async function preloadComponentsPrerenderData(slug?: string): Promise<void> {
  await preloadCatalogDetailPrerenderData(slug, "component");
}

function ComponentIndexGallery() {
  const { locale } = useGallery();
  const t = useLocaleCopy("components-meta", locale);
  const detailRoute = getLocalizedComponentDetailRoute(locale);
  const firstComponent = ORDERED_COMPONENT_INDEX[0];
  const [, setChunkVersion] = React.useState(0);

  React.useEffect(() => {
    if (!shouldSyncDocumentTitle()) return;
    document.title = t("组件 ｜ Tone UI", "Components — Tone UI");
  }, [t]);

  const groups = React.useMemo(
    () =>
      COMPONENT_INDEX_CATEGORIES.map((category) => ({
        category,
        items: COMPONENT_ONLY_INDEX.filter(
          (item) => getComponentIndexCategory(item) === category.id
        ),
      })).filter((g) => g.items.length > 0),
    []
  );

  const mountedRef = React.useRef(true);
  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const ensureChunkLoaded = React.useCallback(
    (chunk: CatalogChunkId) => {
      const section = CATALOG_CHUNK_TO_CONTENT_SECTION[chunk];
      if (needsContentLocale(locale) && !hasLoadedContentDictionary(locale, section)) {
        void ensureContentLocale(locale, section);
      }
      if (resolvedCatalogChunks.has(chunk)) return;
      void loadCatalogChunk(chunk)
        .then(() => {
          if (mountedRef.current) {
            setChunkVersion((v) => v + 1);
          }
        })
        .catch(() => {});
    },
    [locale]
  );

  React.useEffect(() => {
    if (!needsContentLocale(locale)) return;
    for (const chunk of resolvedCatalogChunks.keys()) {
      const section = CATALOG_CHUNK_TO_CONTENT_SECTION[chunk];
      if (!hasLoadedContentDictionary(locale, section)) {
        void ensureContentLocale(locale, section);
      }
    }
  }, [locale]);

  return (
    <DocsShell onPreloadSlug={preloadCatalogSlug}>
      <article className={CONTENT_OVERVIEW_COL}>
        <ContentPageHeader title={t("组件", "Components")} className="border-b-0 pb-1" />

        {/* Clean Catalog Grid */}
        <section
          id="system-catalog"
          aria-label={t("组件目录", "Component catalog")}
          className="min-w-0 scroll-mt-[calc(5rem+var(--tone-safe-top))]"
        >
          <div className="space-y-10">
            {groups.map(({ category, items }) => (
              <section
                key={category.id}
                id={`group-${category.id}`}
                className="min-w-0 scroll-mt-[calc(5rem+var(--tone-safe-top))] space-y-3"
              >
                <h2 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {getComponentIndexCategoryLabel(category.id, locale)}
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => {
                    const docEntry = resolvedCatalogBySlug.get(item.slug);
                    const title = t(item.nameZh, item.name);
                    return (
                      <CatalogPreviewCard
                        key={item.slug}
                        to={detailRoute}
                        slug={item.slug}
                        title={title}
                        stageAriaLabel={t("{name} 预览", "{name} preview", {
                          name: title,
                        })}
                        linkAriaLabel={t("查看「{name}」详情", "View {name} details", {
                          name: title,
                        })}
                        className="[contain-intrinsic-size:auto_244px]"
                        stageClassName="h-[172px] px-4 py-5"
                        ready={Boolean(docEntry)}
                        onReveal={() => ensureChunkLoaded(item.chunk)}
                        onPreload={() => preloadCatalogSlug(item.slug)}
                      >
                        {docEntry ? (
                          docEntry.renderThumbnail ? (
                            docEntry.renderThumbnail(locale)
                          ) : (
                            docEntry.renderDemo(locale)
                          )
                        ) : (
                          <div
                            aria-hidden="true"
                            className="tone-skeleton h-16 w-32 rounded-[var(--tone-radius-md)]"
                          />
                        )}
                      </CatalogPreviewCard>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </section>

        {firstComponent ? (
          <ContentPrevNextNav
            ariaLabel={t("上一个 / 下一个组件", "Component pagination")}
            next={{
              label: t("下一个", "Next"),
              title: t(firstComponent.nameZh, firstComponent.name),
              to: detailRoute,
              params: { name: firstComponent.slug },
              onPointerEnter: () => preloadCatalogSlug(firstComponent.slug),
              onFocus: () => preloadCatalogSlug(firstComponent.slug),
            }}
          />
        ) : null}
      </article>
    </DocsShell>
  );
}

function toRouteTitleKey(raw: string): string {
  const url = new URL(raw, window.location.origin);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  return `${path}|${url.searchParams.get("lang") ?? ""}`;
}

function shouldSyncDocumentTitle(): boolean {
  if (typeof window === "undefined") return false;
  const win = window as Window & { __toneClientNavigated?: boolean };
  if (win.__toneClientNavigated) return true;
  try {
    const navEntry = window.performance?.getEntriesByType?.("navigation")?.[0];
    if (!navEntry?.name) return true;
    if (toRouteTitleKey(window.location.href) === toRouteTitleKey(navEntry.name)) return false;
    win.__toneClientNavigated = true;
    return true;
  } catch {
    return true;
  }
}

function UnknownComponentView({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);

  React.useEffect(() => {
    if (!shouldSyncDocumentTitle()) return;
    document.title = t("未找到组件 ｜ Tone UI", "Component Not Found — Tone UI");
  }, [t]);

  return (
    <DocsShell>
      <div className="mx-auto flex w-full max-w-[760px] flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="w-full rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] px-6 py-20">
          <p className="font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
            404
          </p>
          <h1 className="tone-display-heading mt-2 text-[length:calc(28px*var(--tone-font-scale,1))] leading-[1.15] text-[var(--tone-ink)] sm:text-[length:calc(34px*var(--tone-font-scale,1))]">
            {t("没有找到该组件", "Component not found")}
          </h1>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <PlainLink
              to={getLocalizedComponentsRoute(locale)}
              className="tone-touch-target tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
            >
              {t("浏览全部组件", "All Components")}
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

export function ComponentsPage({ initialComponent }: { initialComponent?: string }) {
  const { locale } = useGallery();
  if (!initialComponent) {
    return <ComponentIndexGallery />;
  }
  const indexEntry = findComponentIndexEntry(initialComponent);
  if (!indexEntry || getCatalogKind(indexEntry) !== "component") {
    return <UnknownComponentView locale={locale} />;
  }
  return <CatalogDetailView entry={indexEntry} kind="component" />;
}
