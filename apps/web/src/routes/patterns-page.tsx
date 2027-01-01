import type { Locale } from "@tonenote/core";
import * as React from "react";
import {
  ORDERED_PATTERN_INDEX,
  findComponentIndexEntry,
  getCatalogKind,
  type ComponentCatalogIndexEntry,
} from "@/components/docs/catalog-index";
import { CatalogPreviewCard } from "@/components/docs/catalog-preview-card";
import { PatternThumbnail } from "@/components/docs/catalog/pattern-thumbnails";
import { ContentPageHeader } from "@/components/site/content-shell";
import { PlainLink } from "@/components/site/plain-link";
import { pickLocalized, useLocaleCopy } from "@/lib/i18n";
import {
  getLocalizedPatternDetailRoute,
  getLocalizedPatternsRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

type HeavyDemosBlocksModule = typeof import("@/components/docs/catalog/heavy-demos-blocks");

let heavyBlocksModulePromise: Promise<HeavyDemosBlocksModule> | null = null;
let resolvedHeavyBlocksModule: HeavyDemosBlocksModule | null = null;

function preloadHeavyBlocksModule(): Promise<HeavyDemosBlocksModule> {
  if (resolvedHeavyBlocksModule) return Promise.resolve(resolvedHeavyBlocksModule);
  if (!heavyBlocksModulePromise) {
    heavyBlocksModulePromise = import("@/components/docs/catalog/heavy-demos-blocks")
      .then((mod) => {
        resolvedHeavyBlocksModule = mod;
        return mod;
      })
      .catch((err) => {
        heavyBlocksModulePromise = null;
        throw err;
      });
  }
  return heavyBlocksModulePromise;
}

const LazyStandalonePatternPage = React.lazy(() =>
  preloadHeavyBlocksModule().then((mod) => ({ default: mod.StandalonePatternPage }))
);

const NEW_TAB_HINT = {
  en: "(opens in a new tab)",
  zh: "（新标签页打开）",
  "zh-tw": "（於新分頁開啟）",
  ja: "（新しいタブで開きます）",
  ko: "（새 탭에서 열림）",
  fr: "(s'ouvre dans un nouvel onglet)",
  de: "(öffnet in einem neuen Tab)",
  es: "(se abre en una pestaña nueva)",
  pt: "(abre em uma nova aba)",
  ar: "(يُفتح في علامة تبويب جديدة)",
} as const;

const LOADING_LABEL = {
  en: "Loading…",
  zh: "加载中…",
  "zh-tw": "載入中…",
  ja: "読み込み中…",
  ko: "불러오는 중…",
  fr: "Chargement…",
  de: "Wird geladen…",
  es: "Cargando…",
  pt: "Carregando…",
  ar: "جارٍ التحميل…",
} as const;

export async function preloadPatternsPrerenderData(slug?: string): Promise<void> {
  if (!slug) return;
  const entry = findComponentIndexEntry(slug);
  if (!entry || getCatalogKind(entry) !== "pattern") return;
  await preloadHeavyBlocksModule();
}

function StandalonePatternFallback({ locale }: { locale: Locale }) {
  const label = pickLocalized(locale, LOADING_LABEL);
  return (
    <div
      role="status"
      aria-label={label}
      className="flex min-h-dvh w-full items-center justify-center bg-[var(--tone-bg)] text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]"
    >
      {label}
    </div>
  );
}

function StandalonePatternView({
  entry,
  locale,
}: {
  entry: ComponentCatalogIndexEntry;
  locale: Locale;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const displayName = t(entry.nameZh, entry.name);

  React.useEffect(() => {
    document.title = `${displayName} ｜ Tone UI`;
  }, [displayName]);

  if (resolvedHeavyBlocksModule) {
    const ResolvedStandalone = resolvedHeavyBlocksModule.StandalonePatternPage;
    return <ResolvedStandalone slug={entry.slug} locale={locale} />;
  }

  return (
    <React.Suspense fallback={<StandalonePatternFallback locale={locale} />}>
      <LazyStandalonePatternPage slug={entry.slug} locale={locale} />
    </React.Suspense>
  );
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
    <main className="tone-vt-main flex flex-1 flex-col bg-[var(--tone-bg)]">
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
    </main>
  );
}

function PatternsIndexGallery() {
  const { locale } = useGallery();
  const t = useLocaleCopy("components-meta", locale);
  const detailRoute = getLocalizedPatternDetailRoute(locale);
  const newTabSrLabel = pickLocalized(locale, NEW_TAB_HINT);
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
    <main className="tone-vt-main flex flex-1 flex-col bg-[var(--tone-bg)]">
      <article className="mx-auto flex w-full max-w-[1200px] min-w-0 flex-1 flex-col gap-6 px-4 pt-10 pb-20 sm:px-6 lg:px-8">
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
                  openInNewTab
                  newTabSrLabel={newTabSrLabel}
                  stageAriaLabel={t("{name} 预览", "{name} preview", { name: title })}
                  linkAriaLabel={t("查看「{name}」详情", "View {name} details", {
                    name: title,
                  })}
                  className="[contain-intrinsic-size:auto_392px]"
                  stageClassName="min-h-[248px] grow p-3 sm:min-h-[292px] sm:p-4"
                >
                  <div className="flex w-full items-center justify-center">
                    <PatternThumbnail slug={item.slug} locale={locale} />
                  </div>
                </CatalogPreviewCard>
              );
            })}
          </div>
        </section>
      </article>
    </main>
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
  return <StandalonePatternView entry={indexEntry} locale={locale} />;
}
