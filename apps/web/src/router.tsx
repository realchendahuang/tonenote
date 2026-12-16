import { ToneMotionRoot } from "@registry/systems/brands/tone/modules/ui/motion-root";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
  redirect,
  type AnyRoute,
  type ErrorComponentProps,
  type RouterHistory,
} from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { AppShell } from "@/components/app-shell";
import { column } from "@/components/site/frame";
import { getGalleryCopy, isChineseLocale } from "@/lib/i18n";
import {
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedSystemRoute,
  getNonCanonicalLocalePrefix,
  normalizeLocaleInput,
  resolveLocaleFromLocation,
  stripLocalePrefix,
} from "@/lib/locale-url";
import {
  getResolvedRoutePage,
  loadAboutPage,
  loadAiPage,
  loadComparisonsPage,
  loadComponentsPage,
  loadOverviewPage,
  loadShowcasePage,
  loadSkillPage,
  loadSystemPage,
  type ResolvedRoutePageCache,
} from "@/routes/route-loaders";
import { GalleryProvider, useGallery } from "@/state/gallery-store";

const LazyOverviewPage = React.lazy(loadOverviewPage);
const LazyComponentsPage = React.lazy(loadComponentsPage);
const LazySystemPage = React.lazy(loadSystemPage);
const LazyAboutPage = React.lazy(loadAboutPage);
const LazyAiPage = React.lazy(loadAiPage);
const LazySkillPage = React.lazy(loadSkillPage);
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
  SystemPage: React.ComponentType<{ topicSlug?: string }>;
  AboutPage: React.ComponentType;
  AiPage: React.ComponentType;
  SkillPage: React.ComponentType;
  ShowcasePage: React.ComponentType;
  ComparisonsPage: React.ComponentType;
}

const DEFAULT_LAZY_PAGES: AppRoutePages = {
  OverviewPage: createSyncFirstPage("OverviewPage", LazyOverviewPage),
  ComponentsPage: createSyncFirstPage("ComponentsPage", LazyComponentsPage),
  SystemPage: createSyncFirstPage("SystemPage", LazySystemPage),
  AboutPage: createSyncFirstPage("AboutPage", LazyAboutPage),
  AiPage: createSyncFirstPage("AiPage", LazyAiPage),
  SkillPage: createSyncFirstPage("SkillPage", LazySkillPage),
  ShowcasePage: createSyncFirstPage("ShowcasePage", LazyShowcasePage),
  ComparisonsPage: createSyncFirstPage("ComparisonsPage", LazyComparisonsPage),
};

function SiteMotionRoot({ children }: { children: React.ReactNode }) {
  return <ToneMotionRoot>{children}</ToneMotionRoot>;
}

function RouteLoadingFallback() {
  return (
    <div
      role="status"
      aria-label="Loading"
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
  const isZh = isChineseLocale(locale);
  const chunkError = isChunkLoadError(error);

  return (
    <main
      role="alert"
      className={`${column} tone-vt-main flex flex-1 flex-col items-center justify-center px-6 py-24 text-center sm:px-10`}
    >
      <p className="font-mono text-[length:var(--tone-text-caption)] tracking-[0.08em] text-[var(--tone-ink-faint)]">
        {chunkError ? "CHUNK_SYNC" : "RUNTIME_ERROR"}
      </p>
      <h1 className="tone-display-heading mt-3 text-[28px] leading-[1.15] tracking-[-0.01em] text-[var(--tone-ink)] sm:text-[36px]">
        {chunkError
          ? isZh
            ? "页面资源已更新，请刷新重载"
            : "Page assets updated — reload to continue"
          : isZh
            ? "页面渲染出现异常"
            : "Something went wrong rendering this page"}
      </h1>
      <p className="mt-3 max-w-md text-[14px] leading-[1.6] text-[var(--tone-ink-secondary)]">
        {chunkError
          ? isZh
            ? "当前标签页引用的静态分包已过期或网络中断，刷新即可加载最新版本。"
            : "A static chunk failed to load after a deploy or network drop. Reload to fetch the latest bundle."
          : isZh
            ? "你可以尝试重新加载当前视图，或刷新页面恢复。"
            : "Try retrying the current view or reloading the page."}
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
          {isZh ? "刷新页面" : "Reload page"}
        </button>
        <button
          type="button"
          onClick={() => reset()}
          className="tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {isZh ? "重试视图" : "Retry view"}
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
        <Link
          to={getLocalizedHomeRoute(locale)}
          className="tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
        >
          {copy.notFound.cta}
        </Link>
        <Link
          to={getLocalizedComponentsRoute(locale)}
          className="tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {copy.notFound.ctaThemes}
        </Link>
        <Link
          to={getLocalizedSystemRoute(locale)}
          className="tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {copy.notFound.ctaSystem}
        </Link>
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
    SystemPage,
    AboutPage,
    AiPage,
    SkillPage,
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

  const componentDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/components/$name",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => {
      const { name } = componentDetailRoute.useParams() as { name: string };
      return <ComponentsPage initialComponent={name} />;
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
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <AiPage />,
  });

  const skillRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/skill",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ location, search }) => {
      redirectLegacyLang(location, search.lang);
    },
    component: () => <SkillPage />,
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
    component: () => <ComparisonsPage />,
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
    systemRoute,
    systemTopicRoute,
    aboutRoute,
    aiRoute,
    skillRoute,
    showcaseRoute,
    comparisonsRoute,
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

  const zhLocaleRoute = createRoute({
    getParentRoute: () => root,
    path: "/zh",
    component: () => <Outlet />,
  });

  const enLocaleRoute = createRoute({
    getParentRoute: () => root,
    path: "/en",
    component: () => <Outlet />,
  });

  const jaLocaleRoute = createRoute({
    getParentRoute: () => root,
    path: "/ja",
    component: () => <Outlet />,
  });

  const zhTwLocaleRoute = createRoute({
    getParentRoute: () => root,
    path: "/zh-tw",
    component: () => <Outlet />,
  });

  const koLocaleRoute = createRoute({
    getParentRoute: () => root,
    path: "/ko",
    component: () => <Outlet />,
  });

  const frLocaleRoute = createRoute({
    getParentRoute: () => root,
    path: "/fr",
    component: () => <Outlet />,
  });

  const deLocaleRoute = createRoute({
    getParentRoute: () => root,
    path: "/de",
    component: () => <Outlet />,
  });

  const esLocaleRoute = createRoute({
    getParentRoute: () => root,
    path: "/es",
    component: () => <Outlet />,
  });

  const ptLocaleRoute = createRoute({
    getParentRoute: () => root,
    path: "/pt",
    component: () => <Outlet />,
  });

  const arLocaleRoute = createRoute({
    getParentRoute: () => root,
    path: "/ar",
    component: () => <Outlet />,
  });

  return root.addChildren([
    ...createStorefrontBranch(root, pages),
    zhLocaleRoute.addChildren(createStorefrontBranch(zhLocaleRoute, pages, "zh")),
    enLocaleRoute.addChildren(createStorefrontBranch(enLocaleRoute, pages, "en")),
    jaLocaleRoute.addChildren(createStorefrontBranch(jaLocaleRoute, pages, "ja")),
    zhTwLocaleRoute.addChildren(createStorefrontBranch(zhTwLocaleRoute, pages, "zh-tw")),
    koLocaleRoute.addChildren(createStorefrontBranch(koLocaleRoute, pages, "ko")),
    frLocaleRoute.addChildren(createStorefrontBranch(frLocaleRoute, pages, "fr")),
    deLocaleRoute.addChildren(createStorefrontBranch(deLocaleRoute, pages, "de")),
    esLocaleRoute.addChildren(createStorefrontBranch(esLocaleRoute, pages, "es")),
    ptLocaleRoute.addChildren(createStorefrontBranch(ptLocaleRoute, pages, "pt")),
    arLocaleRoute.addChildren(createStorefrontBranch(arLocaleRoute, pages, "ar")),
  ]);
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
