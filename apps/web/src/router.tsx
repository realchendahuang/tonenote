import { ToneMotionRoot } from "@registry/systems/brands/tone/primitives";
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
import * as React from "react";
import { AppShell } from "@/components/app-shell";
import { getGalleryCopy } from "@/lib/i18n";
import {
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  isSupportedLocale,
} from "@/lib/locale-url";
import { GalleryProvider, useGallery } from "@/state/gallery-store";

const OverviewPage = React.lazy(() =>
  import("@/routes/overview-page").then((m) => ({ default: m.OverviewPage }))
);
const FoundationsPage = React.lazy(() =>
  import("@/routes/foundations-page").then((m) => ({ default: m.FoundationsPage }))
);
const ComponentsPage = React.lazy(() =>
  import("@/routes/components-page").then((m) => ({ default: m.ComponentsPage }))
);
const ShowcasesPage = React.lazy(() =>
  import("@/routes/showcases-page").then((m) => ({ default: m.ShowcasesPage }))
);
const AboutPage = React.lazy(() =>
  import("@/routes/about-page").then((m) => ({ default: m.AboutPage }))
);
const BrandPreviewPage = React.lazy(() =>
  import("@/routes/brand-preview-page").then((m) => ({ default: m.BrandPreviewPage }))
);
const AiDeliveryDialog = React.lazy(() =>
  import("@/components/ai-delivery-dialog").then((m) => ({ default: m.AiDeliveryDialog }))
);

function RouteLoadingFallback() {
  return (
    <div
      role="status"
      aria-label="Loading"
      style={{ fontFamily: "var(--tone-font-mono)" }}
      className="flex min-h-[45vh] w-full items-center justify-center text-xs text-[var(--tone-ink-muted)]"
    >
      <span className="inline-flex items-center gap-2">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--tone-accent)]" />
        <span>Tone UI</span>
      </span>
    </div>
  );
}

function LazyDeliveryModal() {
  const { deliverySystemSlug } = useGallery();
  if (!deliverySystemSlug) return null;
  return (
    <React.Suspense fallback={null}>
      <AiDeliveryDialog />
    </React.Suspense>
  );
}

function NotFoundPage() {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);
  return (
    <AppShell>
      <div className="mx-auto flex max-w-lg flex-col items-center justify-center py-20 text-center">
        <p
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="text-[11px] tracking-[0.12em] text-[var(--tone-ink-faint)]"
        >
          {copy.notFound.eyebrow}
        </p>
        <h1 className="tone-display-heading mt-3 text-[length:var(--tone-text-2xl)] text-[var(--tone-ink)] sm:text-[length:var(--tone-text-3xl)]">
          {copy.notFound.title}
        </h1>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            to={getLocalizedHomeRoute(locale)}
            className="tone-pressable tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
          >
            {copy.notFound.cta}
          </Link>
          <Link
            to={getLocalizedComponentsRoute(locale)}
            className="tone-surface tone-pressable tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] px-4 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
          >
            {copy.notFound.ctaThemes}
          </Link>
        </div>
      </div>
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

export interface PreviewSearch {
  mode?: string;
  embed?: string;
  cjk?: string;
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

function validatePreviewSearch(search: Record<string, unknown>): PreviewSearch {
  return {
    mode: asSearchParam(search.mode),
    embed: asSearchParam(search.embed),
    cjk: asSearchParam(search.cjk),
    lang: asSearchParam(search.lang),
  };
}

const VALID_SHOWCASE_SCENES = new Set([
  "landing",
  "workspace",
  "content-or-chat",
  "auth-and-settings",
  "issues",
  "docs",
  "mobile",
  "spatial",
]);

function resolveShowcaseScene(raw?: string): string | undefined {
  if (raw && VALID_SHOWCASE_SCENES.has(raw)) {
    return raw;
  }
  return undefined;
}

function buildQueryHref(basePath: string, params: Record<string, string | undefined>): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined) sp.set(k, v);
  }
  const q = sp.toString();
  return q ? `${basePath}?${q}` : basePath;
}

const rootRoute = createRootRoute({
  component: () => (
    <ToneMotionRoot>
      <GalleryProvider>
        <React.Suspense fallback={<RouteLoadingFallback />}>
          <Outlet />
        </React.Suspense>
        <LazyDeliveryModal />
      </GalleryProvider>
    </ToneMotionRoot>
  ),
  notFoundComponent: NotFoundPage,
});

/**
 * Generates the complete route branch (bare default, /zh, or /en).
 * Using explicit static `/zh` and `/en` parent routes ensures unknown single-segment
 * paths such as `/foobar` fall through cleanly to `NotFoundPage` instead of redirecting.
 */
function createStorefrontBranch<TParent extends AnyRoute>(
  parentRoute: TParent,
  branchId: "bare" | Locale,
  fixedLang?: Locale
) {
  const defaultTargetLang: Locale = fixedLang ?? "zh";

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

  const foundationsRoute = createRoute({
    getParentRoute: () => galleryLayout,
    path: "/foundations",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}/foundations`,
          replace: true,
        });
      }
    },
    component: FoundationsPage,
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

  const showcasesRoute = createRoute({
    getParentRoute: () => galleryLayout,
    path: "/showcases",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}/showcases`,
          replace: true,
        });
      }
    },
    component: () => <ShowcasesPage />,
  });

  const showcaseSceneRoute = createRoute({
    getParentRoute: () => galleryLayout,
    path: "/showcases/$scene",
    validateSearch: validatePreviewSearch,
    beforeLoad: ({ params, search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: buildQueryHref(`/${search.lang}/showcases/${params.scene}`, {
            mode: search.mode,
            cjk: search.cjk,
          }),
          replace: true,
        });
      }
    },
    component: () => {
      const { scene } = showcaseSceneRoute.useParams() as { scene: string };
      return <ShowcasesPage initialScene={scene} />;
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

  // Legacy gallery routes: safely redirect to Tone UI storefront entry points
  const brandsIndexRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/brands",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      throw redirect({
        href: `/${targetLang}`,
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
        href: `/${targetLang}`,
        replace: true,
      });
    },
  });

  const examplesIndexRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/examples",
    validateSearch: validatePreviewSearch,
    beforeLoad: ({ search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      throw redirect({
        href: `/${targetLang}/showcases`,
        replace: true,
      });
    },
  });

  const examplesSceneRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/examples/$scene",
    validateSearch: validatePreviewSearch,
    beforeLoad: ({ params, search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      if (params.scene === "primitives") {
        throw redirect({
          href: `/${targetLang}/components`,
          replace: true,
        });
      }
      const resolved = resolveShowcaseScene(params.scene);
      throw redirect({
        href: resolved ? `/${targetLang}/showcases/${resolved}` : `/${targetLang}/showcases`,
        replace: true,
      });
    },
  });

  const brandDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/brands/$slug",
    validateSearch: validateSystemDetailSearch,
    beforeLoad: ({ params, search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      if (params.slug === "tone") {
        const showcaseScene = resolveShowcaseScene(search.scene);
        throw redirect({
          href: showcaseScene
            ? `/${targetLang}/showcases/${showcaseScene}`
            : `/${targetLang}/components`,
          replace: true,
        });
      }
      throw redirect({
        href: `/${targetLang}`,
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
        href: `/${targetLang}`,
        replace: true,
      });
    },
  });

  const brandPreviewRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/brands/$slug/preview/$scene",
    validateSearch: validatePreviewSearch,
    beforeLoad: ({ params, search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      if (params.slug === "tone" && search.embed === "1") {
        return;
      }
      if (params.slug === "tone") {
        const showcaseScene = resolveShowcaseScene(params.scene);
        throw redirect({
          href: showcaseScene
            ? `/${targetLang}/showcases/${showcaseScene}`
            : `/${targetLang}/components`,
          replace: true,
        });
      }
      throw redirect({
        href: `/${targetLang}`,
        replace: true,
      });
    },
    component: () => {
      const { slug, scene } = brandPreviewRoute.useParams() as { slug: string; scene: string };
      const { mode, embed, cjk, lang } = brandPreviewRoute.useSearch() as PreviewSearch;
      const resolvedLang = isSupportedLocale(lang) ? lang : fixedLang;
      return (
        <BrandPreviewPage
          slug={slug}
          expectedKind="brand"
          scene={scene}
          initialMode={mode}
          embedded={embed === "1"}
          cjkOverride={cjk === "1" ? true : cjk === "0" ? false : undefined}
          langOverride={resolvedLang}
        />
      );
    },
  });

  const themePreviewRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/themes/$slug/preview/$scene",
    validateSearch: validatePreviewSearch,
    beforeLoad: ({ search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      throw redirect({
        href: `/${targetLang}`,
        replace: true,
      });
    },
  });

  return [
    galleryLayout.addChildren([
      indexRoute,
      foundationsRoute,
      componentsRoute,
      componentDetailRoute,
      showcasesRoute,
      showcaseSceneRoute,
      aboutRoute,
    ]),
    brandsIndexRoute,
    themesIndexRoute,
    examplesIndexRoute,
    examplesSceneRoute,
    brandDetailRoute,
    themeDetailRoute,
    brandPreviewRoute,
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

export const router = createRouter({
  routeTree,
  defaultNotFoundComponent: NotFoundPage,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
