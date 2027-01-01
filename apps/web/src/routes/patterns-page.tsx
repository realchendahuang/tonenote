import type { Locale } from "@tonenote/core";
import * as React from "react";
import {
  CatalogDetailView,
  preloadCatalogDetailPrerenderData,
  preloadCatalogSlug,
} from "@/components/docs/catalog-detail-view";
import {
  ORDERED_PATTERN_INDEX,
  findComponentIndexEntry,
  getCatalogKind,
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
import { pickLocalized, useLocaleCopy } from "@/lib/i18n";
import {
  getLocalizedPatternDetailRoute,
  getLocalizedPatternsRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

export async function preloadPatternsPrerenderData(slug?: string): Promise<void> {
  await preloadCatalogDetailPrerenderData(slug, "pattern");
}

function UnknownPatternView({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const guidelinesLabel = pickLocalized(locale, {
    en: "Guidelines",
    zh: "设计规范",
    "zh-tw": "設計規範",
    ja: "ガイドライン",
    ko: "가이드라인",
    fr: "Directives",
    de: "Richtlinien",
    es: "Directrices",
    pt: "Diretrizes",
    ar: "الإرشادات",
  });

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
              {guidelinesLabel}
            </PlainLink>
          </div>
        </div>
      </div>
    </DocsShell>
  );
}

function PatternsIndexGallery() {
  const { locale } = useGallery();
  const t = useLocaleCopy("components-meta", locale);
  const detailRoute = getLocalizedPatternDetailRoute(locale);
  const firstPattern = ORDERED_PATTERN_INDEX[0];
  const pageTitle = pickLocalized(locale, {
    en: "Patterns",
    zh: "整页范例",
    "zh-tw": "整頁範例",
    ja: "パターン",
    ko: "패턴",
    fr: "Modèles",
    de: "Muster",
    es: "Patrones",
    pt: "Padrões",
    ar: "الأنماط",
  });

  React.useEffect(() => {
    document.title = `${pageTitle} ｜ Tone UI`;
  }, [pageTitle]);

  return (
    <DocsShell mode="patterns" onPreloadSlug={preloadCatalogSlug}>
      <article className={CONTENT_OVERVIEW_COL}>
        <ContentPageHeader title={pageTitle} className="border-b-0 pb-1" />

        {/* Flat 2-column showcase grid for the 10 full-page workspace examples */}
        <section
          id="patterns-catalog"
          aria-label={pageTitle}
          className="min-w-0 scroll-mt-[calc(5rem+var(--tone-safe-top))]"
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ORDERED_PATTERN_INDEX.map((item) => {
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
                  className="[contain-intrinsic-size:auto_392px]"
                  stageClassName="min-h-[248px] grow p-3 sm:min-h-[292px] sm:p-4"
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
