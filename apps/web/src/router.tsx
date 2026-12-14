import { ToneMotionRoot } from "@registry/systems/brands/tone/modules/ui/motion-root";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
  redirect,
  type AnyRoute,
  type RouterHistory,
} from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { AppShell } from "@/components/app-shell";
import { column } from "@/components/site/frame";
import { getGalleryCopy } from "@/lib/i18n";
import {
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedSystemRoute,
  isSupportedLocale,
} from "@/lib/locale-url";
import {
  loadAboutPage,
  loadAiPage,
  loadComponentsPage,
  loadOverviewPage,
  loadSystemPage,
} from "@/routes/route-loaders";
import { GalleryProvider, useGallery } from "@/state/gallery-store";

const LazyOverviewPage = React.lazy(loadOverviewPage);
const LazyComponentsPage = React.lazy(loadComponentsPage);
const LazySystemPage = React.lazy(loadSystemPage);
const LazyAboutPage = React.lazy(loadAboutPage);
const LazyAiPage = React.lazy(loadAiPage);

export interface AppRoutePages {
  OverviewPage: React.ComponentType;
  ComponentsPage: React.ComponentType<{ initialComponent?: string }>;
  SystemPage: React.ComponentType<{ topicSlug?: string }>;
  AboutPage: React.ComponentType;
  AiPage: React.ComponentType;
}

const DEFAULT_LAZY_PAGES: AppRoutePages = {
  OverviewPage: LazyOverviewPage,
  ComponentsPage: LazyComponentsPage,
  SystemPage: LazySystemPage,
  AboutPage: LazyAboutPage,
  AiPage: LazyAiPage,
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

function NotFoundPage() {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);
  const isZh = locale === "zh";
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
          {isZh ? "设计系统" : "Design System"}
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
}

export interface SystemDetailSearch {
  view?: string;
  scene?: string;
  mode?: string;
  lang?: string;
}

function validateHomeSearch(search: Record<string, unknown>): HomeSearch {
  return {
    lang: asSearchParam(search.lang),
  };
}

function validateSystemDetailSearch(search: Record<string, unknown>): SystemDetailSearch {
  return {
    view: asSearchParam(search.view),
    scene: asSearchParam(search.scene),
    mode: asSearchParam(search.mode),
    lang: asSearchParam(search.lang),
  };
}

/**
 * Generates the complete route branch (bare default, /zh, or /en).
 * `<AppShell>` lives once at `rootRoute` so `<HeaderDock>` and `<HeaderLangSwitch>`
 * stay mounted across `/`, `/en/*`, and `/zh/*`, enabling unbroken shared-element
 * spring animations on every navigation and language switch.
 */
function createStorefrontBranch<TParent extends AnyRoute>(
  parentRoute: TParent,
  pages: AppRoutePages,
  fixedLang?: Locale
) {
  const defaultTargetLang: Locale = fixedLang ?? "en";
  const { OverviewPage, ComponentsPage, SystemPage, AboutPage, AiPage } = pages;

  const indexRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}`,
          replace: true,
        });
      }
    },
    component: () => <OverviewPage />,
  });

  const componentsRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/components",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}/components`,
          replace: true,
        });
      }
    },
    component: () => <ComponentsPage />,
  });

  const componentDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/components/$name",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ params, search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}/components/${params.name}`,
          replace: true,
        });
      }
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
    beforeLoad: ({ search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}/system`,
          replace: true,
        });
      }
    },
    component: () => <SystemPage />,
  });

  const systemTopicRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/system/$topic",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ params, search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}/system/${params.topic}`,
          replace: true,
        });
      }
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
    beforeLoad: ({ search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}/about`,
          replace: true,
        });
      }
    },
    component: () => <AboutPage />,
  });

  const aiRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/ai",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}/ai`,
          replace: true,
        });
      }
    },
    component: () => <AiPage />,
  });

  // Legacy multi-brand gallery routes redirect to localized /system (aligned with Worker 301)
  const brandsIndexRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/brands",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      throw redirect({
        href: `/${targetLang}/system`,
        replace: true,
      });
    },
  });

  const themesIndexRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/themes",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      throw redirect({
        href: `/${targetLang}/system`,
        replace: true,
      });
    },
  });

  const brandDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/brands/$slug",
    validateSearch: validateSystemDetailSearch,
    beforeLoad: ({ search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      throw redirect({
        href: `/${targetLang}/system`,
        replace: true,
      });
    },
  });

  const themeDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/themes/$slug",
    validateSearch: validateSystemDetailSearch,
    beforeLoad: ({ search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      throw redirect({
        href: `/${targetLang}/system`,
        replace: true,
      });
    },
  });

  const themePreviewRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/themes/$slug/preview/$scene",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      throw redirect({
        href: `/${targetLang}/system`,
        replace: true,
      });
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
    brandsIndexRoute,
    themesIndexRoute,
    brandDetailRoute,
    themeDetailRoute,
    themePreviewRoute,
  ] as const;
}

function buildRouteTree(pages: AppRoutePages) {
  const root = createRootRoute({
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

  return root.addChildren([
    ...createStorefrontBranch(root, pages),
    zhLocaleRoute.addChildren(createStorefrontBranch(zhLocaleRoute, pages, "zh")),
    enLocaleRoute.addChildren(createStorefrontBranch(enLocaleRoute, pages, "en")),
  ]);
}

export function createAppRouter(options?: { history?: RouterHistory; eagerPages?: AppRoutePages }) {
  const tree = buildRouteTree(options?.eagerPages ?? DEFAULT_LAZY_PAGES);
  return createRouter({
    routeTree: tree,
    history: options?.history,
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
export const router = createAppRouter();

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
