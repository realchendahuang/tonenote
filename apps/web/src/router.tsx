import { ToneMotionRoot } from "@registry/systems/brands/tone/modules/ui/motion-root";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  redirect,
  type AnyRoute,
  type ErrorComponentProps,
  type RouterHistory,
} from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { AppShell } from "@/components/app-shell";
import { findComponentIndexEntry, getCatalogKind } from "@/components/docs/catalog-index";
import { column } from "@/components/site/frame";
import { PlainLink } from "@/components/site/plain-link";
import { getGalleryCopy, pickLocalized } from "@/lib/i18n";
import {
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedSystemRoute,
  getNonCanonicalLocalePrefix,
  normalizeLocaleInput,
  resolveLocaleFromLocation,
  stripLocalePrefix,
  SUPPORTED_LOCALES,
} from "@/lib/locale-url";
import {
  getResolvedRoutePage,
  loadAboutPage,
  loadAiPage,
  loadComparisonsPage,
  loadComponentsPage,
  loadOverviewPage,
  loadPatternsPage,
  loadShowcasePage,
  loadSystemPage,
  type ResolvedRoutePageCache,
} from "@/routes/route-loaders";
import { GalleryProvider, useGallery } from "@/state/gallery-store";

const LazyOverviewPage = React.lazy(loadOverviewPage);
const LazyComponentsPage = React.lazy(loadComponentsPage);
const LazyPatternsPage = React.lazy(loadPatternsPage);
const LazySystemPage = React.lazy(loadSystemPage);
const LazyAboutPage = React.lazy(loadAboutPage);
const LazyAiPage = React.lazy(loadAiPage);
const LazyShowcasePage = React.lazy(loadShowcasePage);
const LazyComparisonsPage = React.lazy(loadComparisonsPage);

/**
 * Renders the already-preloaded page synchronously when `preloadInitialRoute()` (or hover preload)
 * resolved the chunk ahead of mount, avoiding React 19's 1-frame `React.lazy` Suspense blank flash.
 */
function createSyncFirstPage<K extends keyof ResolvedRoutePageCache, P extends object>(
  key: K,
  LazyFallback: React.ComponentType<P>
): React.ComponentType<P> {
  return function SyncFirstRoutePage(props: P) {
    const SyncComp = getResolvedRoutePage(key) as React.ComponentType<P> | undefined;
    if (SyncComp) {
      return <SyncComp {...props} />;
    }
    return <LazyFallback {...props} />;
  };
}

export interface AppRoutePages {
  OverviewPage: React.ComponentType;
  ComponentsPage: React.ComponentType<{ initialComponent?: string }>;
  PatternsPage: React.ComponentType<{ initialPattern?: string }>;
  SystemPage: React.ComponentType<{ topicSlug?: string }>;
  AboutPage: React.ComponentType;
  AiPage: React.ComponentType;
  ShowcasePage: React.ComponentType;
  ComparisonsPage: React.ComponentType<{ track?: "design-system" | "genui" }>;
}

const DEFAULT_LAZY_PAGES: AppRoutePages = {
  OverviewPage: createSyncFirstPage("OverviewPage", LazyOverviewPage),
  ComponentsPage: createSyncFirstPage("ComponentsPage", LazyComponentsPage),
  PatternsPage: createSyncFirstPage("PatternsPage", LazyPatternsPage),
  SystemPage: createSyncFirstPage("SystemPage", LazySystemPage),
  AboutPage: createSyncFirstPage("AboutPage", LazyAboutPage),
  AiPage: createSyncFirstPage("AiPage", LazyAiPage),
  ShowcasePage: createSyncFirstPage("ShowcasePage", LazyShowcasePage),
  ComparisonsPage: createSyncFirstPage("ComparisonsPage", LazyComparisonsPage),
};

function SiteMotionRoot({ children }: { children: React.ReactNode }) {
  return <ToneMotionRoot>{children}</ToneMotionRoot>;
}

function RouteLoadingFallback() {
  const { locale } = useGallery();
  return (
    <div
      role="status"
      aria-label={pickLocalized(locale, {
        en: "Loading",
        zh: "加载中",
        "zh-tw": "載入中",
        ja: "読み込み中",
        ko: "불러오는 중",
        fr: "Chargement",
        de: "Wird geladen",
        es: "Cargando",
        pt: "Carregando",
        ar: "جارٍ التحميل",
      })}
      style={{ fontFamily: "var(--tone-font-mono)" }}
      className="tone-vt-main flex min-h-[45vh] w-full items-center justify-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]"
    >
      <span className="inline-flex items-center gap-2">
        <span
          aria-hidden="true"
          className="tone-spinner size-3 rounded-full border-[1.5px] border-[var(--tone-border-strong)] border-t-[var(--tone-accent)]"
        />
        <span>Tone UI</span>
      </span>
    </div>
  );
}

function isChunkLoadError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : typeof error === "string" ? error : "";
  return /dynamically imported module|importing a module script|chunkloaderror|loading chunk|failed to fetch/i.test(
    msg
  );
}

function RouteErrorFallback({ error, reset }: ErrorComponentProps) {
  const locale: Locale =
    typeof window !== "undefined"
      ? resolveLocaleFromLocation(window.location.pathname, window.location.search)
      : "en";
  const chunkError = isChunkLoadError(error);

  return (
    <main
      role="alert"
      className={`${column} tone-vt-main flex flex-1 flex-col items-center justify-center px-6 py-24 text-center sm:px-10`}
    >
      <h1 className="tone-display-heading text-[28px] leading-[1.15] tracking-[-0.01em] text-[var(--tone-ink)] sm:text-[36px]">
        {chunkError
          ? pickLocalized(locale, {
              en: "Page assets updated — reload to continue",
              zh: "页面资源已更新，请刷新重载",
              "zh-tw": "頁面資源已更新，請重新載入以繼續",
              ja: "ページのリソースが更新されました — 再読み込みして続行してください",
              ko: "페이지 리소스가 업데이트되었습니다 — 새로고침이 필요합니다",
              fr: "Les ressources de la page ont été mises à jour — rechargez pour continuer",
              de: "Seitenressourcen aktualisiert — zum Fortfahren neu laden",
              es: "Recursos de la página actualizados — recarga para continuar",
              pt: "Recursos da página atualizados — recarregue para continuar",
              ar: "تم تحديث موارد الصفحة — أعِد التحميل للمتابعة",
            })
          : pickLocalized(locale, {
              en: "Something went wrong rendering this page",
              zh: "页面渲染出现异常",
              "zh-tw": "頁面繪製發生異常",
              ja: "このページの表示中に問題が発生しました",
              ko: "이 페이지를 표시하는 중 오류가 발생했습니다",
              fr: "Une erreur est survenue lors de l'affichage de cette page",
              de: "Beim Darstellen dieser Seite ist ein Fehler aufgetreten",
              es: "Ocurrió un error al mostrar esta página",
              pt: "Ocorreu um erro ao exibir esta página",
              ar: "حدث خطأ أثناء عرض هذه الصفحة",
            })}
      </h1>
      <p className="mt-3 max-w-md text-[14px] leading-[1.6] text-[var(--tone-ink-secondary)]">
        {chunkError
          ? pickLocalized(locale, {
              en: "A static chunk failed to load after a deploy or network drop. Reload to fetch the latest bundle.",
              zh: "当前标签页引用的静态分包已过期或网络中断，刷新即可加载最新版本。",
              "zh-tw": "目前分頁參照的靜態資源已過期或網路中斷，重新載入即可取得最新版本。",
              ja: "デプロイやネットワーク切断により静的チャンクを読み込めませんでした。再読み込みすると最新バージョンを取得します。",
              ko: "배포 또는 네트워크 연결 중단으로 정적 청크를 불러오지 못했습니다. 페이지를 새로고침하면 최신 번들을 가져옵니다.",
              fr: "Un bloc statique n'a pas pu être chargé après un déploiement ou une coupure réseau. Rechargez la page pour récupérer la dernière version.",
              de: "Nach einer Bereitstellung oder Netzwerkunterbrechung konnte ein statisches Paket nicht geladen werden. Laden Sie die Seite neu, um die aktuelle Version abzurufen.",
              es: "No se pudo cargar un bloque estático tras un despliegue o una caída de red. Recarga para obtener la última versión.",
              pt: "Não foi possível carregar um pacote estático após uma atualização ou queda de rede. Recarregue para obter a versão mais recente.",
              ar: "تعذّر تحميل حزمة ثابتة بعد التحديث أو انقطاع الشبكة. أعِد تحميل الصفحة لجلب أحدث إصدار.",
            })
          : pickLocalized(locale, {
              en: "Try retrying the current view or reloading the page.",
              zh: "你可以尝试重新加载当前视图，或刷新页面恢复。",
              "zh-tw": "您可以嘗試重試目前檢視，或重新載入頁面以恢復。",
              ja: "現在のビューを再試行するか、ページを再読み込みしてください。",
              ko: "현재 화면을 다시 시도하거나 페이지를 새로고침해 주시기 바랍니다.",
              fr: "Essayez de recharger cette vue ou d'actualiser la page.",
              de: "Versuchen Sie, die aktuelle Ansicht erneut zu laden oder die Seite zu aktualisieren.",
              es: "Intenta volver a cargar esta vista o recargar la página.",
              pt: "Tente recarregar esta visualização ou atualizar a página.",
              ar: "جرّب إعادة محاولة العرض الحالي أو إعادة تحميل الصفحة.",
            })}
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            if (typeof window !== "undefined") {
              window.location.reload();
            }
          }}
          className="tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
        >
          {pickLocalized(locale, {
            en: "Reload page",
            zh: "刷新页面",
            "zh-tw": "重新載入頁面",
            ja: "ページを再読み込み",
            ko: "페이지 새로고침",
            fr: "Recharger la page",
            de: "Seite neu laden",
            es: "Recargar página",
            pt: "Recarregar página",
            ar: "إعادة تحميل الصفحة",
          })}
        </button>
        <button
          type="button"
          onClick={() => reset()}
          className="tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {pickLocalized(locale, {
            en: "Retry view",
            zh: "重试视图",
            "zh-tw": "重試檢視",
            ja: "ビューを再試行",
            ko: "화면 다시 시도",
            fr: "Réessayer la vue",
            de: "Ansicht erneut laden",
            es: "Reintentar vista",
            pt: "Tentar novamente",
            ar: "إعادة المحاولة",
          })}
        </button>
      </div>
    </main>
  );
}

function NotFoundPage() {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);
  return (
    <main
      className={`${column} tone-vt-main flex flex-1 flex-col items-center justify-center px-6 py-24 text-center sm:px-10`}
    >
      <p className="font-mono text-[length:var(--tone-text-caption)] tracking-[0.08em] text-[var(--tone-ink-faint)]">
        {copy.notFound.eyebrow}
      </p>
      <h1 className="tone-display-heading mt-3 text-[36px] leading-[1.08] tracking-[-0.01em] text-[var(--tone-ink)] sm:text-[44px]">
        {copy.notFound.title}
      </h1>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <PlainLink
          to={getLocalizedHomeRoute(locale)}
          className="tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
        >
          {copy.notFound.cta}
        </PlainLink>
        <PlainLink
          to={getLocalizedComponentsRoute(locale)}
          className="tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {copy.notFound.ctaThemes}
        </PlainLink>
        <PlainLink
          to={getLocalizedSystemRoute(locale)}
          className="tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {copy.notFound.ctaSystem}
        </PlainLink>
      </div>
    </main>
  );
}

function asSearchParam(val: unknown): string | undefined {
  if (typeof val === "string") return val;
  if (typeof val === "number" || typeof val === "boolean") return String(val);
  return undefined;
}

export interface HomeSearch {
  lang?: string;
  [key: string]: unknown;
}

export interface SystemDetailSearch {
  view?: string;
  scene?: string;
  mode?: string;
  lang?: string;
  [key: string]: unknown;
}

function validateHomeSearch(search: Record<string, unknown>): HomeSearch {
  return {
    ...search,
    lang: asSearchParam(search.lang),
  };
}

export interface AiSearch {
  lang?: string;
  tab?: string;
  stage?: string;
  [key: string]: unknown;
}

function validateAiSearch(search: Record<string, unknown>): AiSearch {
  return {
    ...search,
    lang: asSearchParam(search.lang),
    tab: asSearchParam(search.tab),
    stage: asSearchParam(search.stage),
  };
}

function validateSystemDetailSearch(search: Record<string, unknown>): SystemDetailSearch {
  return {
    ...search,
    view: asSearchParam(search.view),
    scene: asSearchParam(search.scene),
    mode: asSearchParam(search.mode),
    lang: asSearchParam(search.lang),
  };
}

function buildLocalizedRedirect(pathname: string, targetLocale: Locale, searchStr = "", hash = "") {
  const rest = stripLocalePrefix(pathname);
  const to = rest === "/" ? `/${targetLocale}` : `/${targetLocale}${rest}`;
  const search: Record<string, string> = {};
  if (searchStr) {
    const params = new URLSearchParams(searchStr);
    params.delete("lang");
    for (const [k, v] of params.entries()) {
      search[k] = v;
    }
  }
  const cleanHash = hash ? hash.replace(/^#/, "") : undefined;
  return redirect({
    to,
    search,
    hash: cleanHash,
    replace: true,
  });
}

function redirectLegacyLang(
  location: { pathname: string; searchStr: string; hash: string },
  rawLang: string | undefined
): void {
  const targetLang = normalizeLocaleInput(rawLang);
  if (targetLang) {
    throw buildLocalizedRedirect(location.pathname, targetLang, location.searchStr, location.hash);
  }
}

/**
 * Generates the complete route branch (bare default, /zh, /en, ...).
 * `<AppShell>` lives once at `rootRoute` so `<HeaderDock>` and `<HeaderLangSwitch>`
 * stay mounted across all locale branches, enabling unbroken shared-element
 * spring animations on every navigation and language switch.
 */
function createStorefrontBranch<TParent extends AnyRoute>(
  parentRoute: TParent,
  pages: AppRoutePages,
  fixedLang?: Locale
) {
  const defaultTargetLang: Locale = fixedLang ?? "en";
  const {
    OverviewPage,
    ComponentsPage,
    PatternsPage,
    SystemPage,
    AboutPage,
    AiPage,
    ShowcasePage,
    ComparisonsPage,
  } = pages;

  const indexRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <OverviewPage />,
  });

  const componentsRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/components",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <ComponentsPage />,
  });

  const patternsRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/patterns",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <PatternsPage />,
  });

  const componentDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/components/$name",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search, params }) => {
      redirectLegacyLang(location, search.lang);
      const slug = (params as { name?: string }).name;
      const entry = findComponentIndexEntry(slug);
      if (entry && getCatalogKind(entry) === "pattern") {
        throw redirect({
          href:
            location.pathname.replace(/\/components\/[^/]+/, `/patterns/${entry.slug}`) +
            (location.searchStr || "") +
            (location.hash || ""),
          replace: true,
        });
      }
    },
    component: () => {
      const { name } = componentDetailRoute.useParams() as { name: string };
      return <ComponentsPage initialComponent={name} />;
    },
  });

  const patternDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/patterns/$name",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => {
      const { name } = patternDetailRoute.useParams() as { name: string };
      return <PatternsPage initialPattern={name} />;
    },
  });

  const systemRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/system",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <SystemPage />,
  });

  const systemTopicRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/system/$topic",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => {
      const { topic } = systemTopicRoute.useParams() as { topic: string };
      return <SystemPage topicSlug={topic} />;
    },
  });

  const aboutRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/about",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <AboutPage />,
  });

  const aiRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/ai",
    validateSearch: validateAiSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <AiPage />,
  });

  const redirectLegacyToAi = (
    location: { searchStr: string; hash: string },
    rawLang: string | undefined
  ) => {
    const targetLang = normalizeLocaleInput(rawLang) ?? defaultTargetLang;
    throw buildLocalizedRedirect("/ai", targetLang, location.searchStr, location.hash);
  };

  // Legacy standalone /skill page merged into /ai (aligned with static 301)
  const skillRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/skill",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyToAi(location, search.lang);
    },
  });

  const showcaseRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/showcase",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <ShowcasePage />,
  });

  const comparisonsRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/comparisons",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <ComparisonsPage track="design-system" />,
  });

  const comparisonsGenuiRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/comparisons/genui",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <ComparisonsPage track="genui" />,
  });

  const redirectLegacyToSystem = (
    location: { searchStr: string; hash: string },
    rawLang: string | undefined
  ) => {
    const targetLang = normalizeLocaleInput(rawLang) ?? defaultTargetLang;
    throw buildLocalizedRedirect("/system", targetLang, location.searchStr, location.hash);
  };

  // Legacy multi-brand gallery routes redirect to localized /system (aligned with Worker 301)
  const brandsIndexRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/brands",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyToSystem(location, search.lang);
    },
  });

  const themesIndexRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/themes",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyToSystem(location, search.lang);
    },
  });

  const brandDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/brands/$slug",
    validateSearch: validateSystemDetailSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyToSystem(location, search.lang);
    },
  });

  const themeDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/themes/$slug",
    validateSearch: validateSystemDetailSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyToSystem(location, search.lang);
    },
  });

  const themePreviewRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/themes/$slug/preview/$scene",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyToSystem(location, search.lang);
    },
  });

  return [
    indexRoute,
    componentsRoute,
    componentDetailRoute,
    patternsRoute,
    patternDetailRoute,
    systemRoute,
    systemTopicRoute,
    aboutRoute,
    aiRoute,
    skillRoute,
    showcaseRoute,
    comparisonsRoute,
    comparisonsGenuiRoute,
    brandsIndexRoute,
    themesIndexRoute,
    brandDetailRoute,
    themeDetailRoute,
    themePreviewRoute,
  ] as const;
}

function buildRouteTree(pages: AppRoutePages) {
  const root = createRootRoute({
    beforeLoad: ({ location }) => {
      const nonCanonical = getNonCanonicalLocalePrefix(location.pathname);
      if (nonCanonical) {
        throw buildLocalizedRedirect(
          location.pathname,
          nonCanonical.canonical,
          location.searchStr,
          location.hash
        );
      }
    },
    component: () => (
      <SiteMotionRoot>
        <GalleryProvider>
          <AppShell>
            <React.Suspense fallback={<RouteLoadingFallback />}>
              <Outlet />
            </React.Suspense>
          </AppShell>
        </GalleryProvider>
      </SiteMotionRoot>
    ),
    errorComponent: RouteErrorFallback,
    notFoundComponent: NotFoundPage,
  });

  const localeBranches = SUPPORTED_LOCALES.map((localeCode) => {
    const localeRoute = createRoute({
      getParentRoute: () => root,
      path: `/${localeCode}`,
      component: () => <Outlet />,
    });
    return localeRoute.addChildren(createStorefrontBranch(localeRoute, pages, localeCode));
  });

  return root.addChildren([...createStorefrontBranch(root, pages), ...localeBranches]);
}

export function createAppRouter(options?: {
  history?: RouterHistory;
  eagerPages?: AppRoutePages;
  isServer?: boolean;
}) {
  const tree = buildRouteTree(options?.eagerPages ?? DEFAULT_LAZY_PAGES);
  return createRouter({
    routeTree: tree,
    history: options?.history,
    isServer: options?.isServer,
    defaultErrorComponent: RouteErrorFallback,
    defaultNotFoundComponent: NotFoundPage,
    scrollRestoration: true,
    defaultViewTransition: false,
  });
}

/**
 * Keep `defaultViewTransition: false` at the SPA router level:
 * - Cross-section routes (`Home` 0-sidebar <-> `Components` 248px-sidebar <-> `System` 260px-sidebar)
 *   have incompatible layouts; native `document.startViewTransition` both morphs/warps `.tone-vt-main`
 *   and freezes `<header>` as a static bitmap, swallowing live spring indicator transitions.
 * - Instead, `<AppShell>` stays mounted at `rootRoute` so header indicators glide natively at 60/120fps,
 *   while section content resolves cleanly without layout jumping.
 */
export type AppRouter = ReturnType<typeof createAppRouter>;
