import { useReducedMotion } from "@registry/systems/brands/tone/modules/portal";
import { resolveToneNavDirection } from "@registry/systems/brands/tone/modules/ui/page-transition";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
  redirect,
  type AnyRoute,
} from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import { MotionConfig } from "motion/react";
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
import { GalleryProvider, useGallery } from "@/state/gallery-store";

const OverviewPage = React.lazy(() =>
  import("@/routes/overview-page").then((m) => ({ default: m.OverviewPage }))
);
const ComponentsPage = React.lazy(() =>
  import("@/routes/components-page").then((m) => ({ default: m.ComponentsPage }))
);
const SystemPage = React.lazy(() =>
  import("@/routes/system-page").then((m) => ({ default: m.SystemPage }))
);
const AboutPage = React.lazy(() =>
  import("@/routes/about-page").then((m) => ({ default: m.AboutPage }))
);
const AiPage = React.lazy(() => import("@/routes/ai-page").then((m) => ({ default: m.AiPage })));

function SiteMotionRoot({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return <MotionConfig reducedMotion={reduced ? "always" : "user"}>{children}</MotionConfig>;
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
    <AppShell>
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
    </AppShell>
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

const rootRoute = createRootRoute({
  component: () => (
    <SiteMotionRoot>
      <GalleryProvider>
        <React.Suspense fallback={<RouteLoadingFallback />}>
          <Outlet />
        </React.Suspense>
      </GalleryProvider>
    </SiteMotionRoot>
  ),
  notFoundComponent: NotFoundPage,
});

/**
 * Generates the complete route branch (bare default, /zh, or /en).
 * Using explicit static `/zh` and `/en` parent routes ensures unknown single-segment
 * paths such as `/foundations`, `/showcases`, or `/foobar` fall through cleanly to `NotFoundPage`.
 */
function createStorefrontBranch<TParent extends AnyRoute>(
  parentRoute: TParent,
  branchId: "bare" | Locale,
  fixedLang?: Locale
) {
  const defaultTargetLang: Locale = fixedLang ?? "en";

  const galleryLayout = createRoute({
    getParentRoute: () => parentRoute,
    id: `${branchId}-gallery-layout`,
    component: () => (
      <AppShell>
        <React.Suspense fallback={<RouteLoadingFallback />}>
          <Outlet />
        </React.Suspense>
      </AppShell>
    ),
  });

  const indexRoute = createRoute({
    getParentRoute: () => galleryLayout,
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
    component: OverviewPage,
  });

  const componentsRoute = createRoute({
    getParentRoute: () => galleryLayout,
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
    getParentRoute: () => galleryLayout,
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
    getParentRoute: () => galleryLayout,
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
    getParentRoute: () => galleryLayout,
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
    getParentRoute: () => galleryLayout,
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
    component: AboutPage,
  });

  const aiRoute = createRoute({
    getParentRoute: () => galleryLayout,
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
    component: AiPage,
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
    galleryLayout.addChildren([
      indexRoute,
      componentsRoute,
      componentDetailRoute,
      systemRoute,
      systemTopicRoute,
      aboutRoute,
      aiRoute,
    ]),
    brandsIndexRoute,
    themesIndexRoute,
    brandDetailRoute,
    themeDetailRoute,
    themePreviewRoute,
  ] as const;
}

const zhLocaleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/zh",
  component: () => <Outlet />,
});

const enLocaleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/en",
  component: () => <Outlet />,
});

const routeTree = rootRoute.addChildren([
  ...createStorefrontBranch(rootRoute, "bare"),
  zhLocaleRoute.addChildren(createStorefrontBranch(zhLocaleRoute, "zh", "zh")),
  enLocaleRoute.addChildren(createStorefrontBranch(enLocaleRoute, "en", "en")),
]);

type DocumentWithViewTransition = Document & {
  startViewTransition?: unknown;
  activeViewTransition?: { finished?: Promise<void> } | null;
};

let navTransitionSeq = 0;

function clearNavTransitionDir() {
  if (typeof document === "undefined") return;
  delete document.documentElement.dataset.toneNavDir;
}

/**
 * Guard against legacy View Transitions Level 1 browsers (Safari 18.0-18.1, Chrome 111-124)
 * that support `document.startViewTransition` but NOT `:active-view-transition-type()`.
 * In those browsers, `@tanstack/router-core` bypasses `types()` and runs an unguarded transition,
 * breaking same-route 0ms, `prefers-reduced-motion`, `data-tone-motion="instant"`, and anchored chrome.
 */
function supportsTypedViewTransitions(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  const doc = document as DocumentWithViewTransition;
  if (typeof doc.startViewTransition !== "function") return false;
  if (!("activeViewTransition" in doc)) return false;
  return window.CSS?.supports?.("selector(:active-view-transition-type(a))") ?? false;
}

export const router = createRouter({
  routeTree,
  defaultNotFoundComponent: NotFoundPage,
  defaultViewTransition: supportsTypedViewTransitions()
    ? {
        types: ({ fromLocation, toLocation }) => {
          if (typeof window === "undefined" || typeof document === "undefined") return false;
          if (!fromLocation || fromLocation.pathname === toLocation.pathname) return false;
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
          if (document.documentElement.getAttribute("data-tone-motion") === "instant") return false;
          if (document.documentElement.classList.contains("tone-theme-switching")) return false;

          const dir = resolveToneNavDirection(fromLocation.pathname, toLocation.pathname);
          const seq = ++navTransitionSeq;
          document.documentElement.dataset.toneNavDir = dir;

          // Bind cleanup deterministically to the browser's ViewTransition `finished` promise
          // (no hardcoded setTimeout race with lazy chunks or rapid theme switches).
          queueMicrotask(() => {
            const vt = (document as DocumentWithViewTransition).activeViewTransition;
            if (vt?.finished && typeof vt.finished.finally === "function") {
              void vt.finished.finally(() => {
                if (navTransitionSeq === seq) {
                  clearNavTransitionDir();
                }
              });
            } else if (navTransitionSeq === seq) {
              clearNavTransitionDir();
            }
          });

          return [dir];
        },
      }
    : false,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
