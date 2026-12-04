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
import { ToneMotionRoot } from "@/components/tone-chrome";
import { getGalleryCopy } from "@/lib/i18n";
import {
  getLocalizedDetailRoute,
  getLocalizedHomeRoute,
  getLocalizedThemesRoute,
  isSupportedLocale,
} from "@/lib/locale-url";
import { GalleryProvider, useGallery } from "@/state/gallery-store";

const HomePage = React.lazy(() =>
  import("./routes/home-page").then((m) => ({ default: m.HomePage }))
);
const AboutPage = React.lazy(() =>
  import("./routes/about-page").then((m) => ({ default: m.AboutPage }))
);
const BrandDetailPage = React.lazy(() =>
  import("./routes/brand-detail-page").then((m) => ({ default: m.BrandDetailPage }))
);
const BrandPreviewPage = React.lazy(() =>
  import("./routes/brand-preview-page").then((m) => ({ default: m.BrandPreviewPage }))
);
const AiDeliveryDialog = React.lazy(() =>
  import("@/components/ai-delivery-dialog").then((m) => ({ default: m.AiDeliveryDialog }))
);
const QuickCompareDrawer = React.lazy(() =>
  import("@/components/quick-compare-drawer").then((m) => ({ default: m.QuickCompareDrawer }))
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
        <span>ToneNote</span>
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

function LazyCompareModal() {
  const { compareDrawerOpen, pinnedCompareSlugs } = useGallery();
  if (!compareDrawerOpen || pinnedCompareSlugs.length < 2) return null;
  return (
    <React.Suspense fallback={null}>
      <QuickCompareDrawer />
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
            to={getLocalizedThemesRoute(locale)}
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

function resolveToneExampleScene(raw?: string): string {
  if (
    raw === "workspace" ||
    raw === "content-or-chat" ||
    raw === "auth-and-settings" ||
    raw === "landing" ||
    raw === "primitives"
  ) {
    return raw;
  }
  return "workspace";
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
        <LazyCompareModal />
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
    component: () => <HomePage galleryKind="brand" />,
  });

  const componentsRoute = createRoute({
    getParentRoute: () => galleryLayout,
    path: "/components",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      throw redirect({
        to: getLocalizedDetailRoute(targetLang, "brand"),
        params: { slug: "tone" },
        search: { scene: "primitives" },
        replace: true,
      });
    },
  });

  const brandsIndexRoute = createRoute({
    getParentRoute: () => galleryLayout,
    path: "/brands",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}/brands`,
          replace: true,
        });
      }
    },
    component: () => <HomePage galleryKind="brand" />,
  });

  const themesIndexRoute = createRoute({
    getParentRoute: () => galleryLayout,
    path: "/themes",
    validateSearch: validateHomeSearch,
    beforeLoad: ({ search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: `/${search.lang}/themes`,
          replace: true,
        });
      }
    },
    component: () => <HomePage galleryKind="theme" />,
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

  const examplesIndexRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/examples",
    validateSearch: validatePreviewSearch,
    beforeLoad: ({ search }) => {
      const targetLang = isSupportedLocale(search.lang) ? search.lang : defaultTargetLang;
      throw redirect({
        to: getLocalizedDetailRoute(targetLang, "brand"),
        params: { slug: "tone" },
        search: { scene: "workspace", mode: search.mode },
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
      throw redirect({
        to: getLocalizedDetailRoute(targetLang, "brand"),
        params: { slug: "tone" },
        search: { scene: resolveToneExampleScene(params.scene), mode: search.mode },
        replace: true,
      });
    },
  });

  const brandDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/brands/$slug",
    validateSearch: validateSystemDetailSearch,
    beforeLoad: ({ params, search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: buildQueryHref(`/${search.lang}/brands/${params.slug}`, {
            view: search.view,
            scene: search.scene,
            mode: search.mode,
          }),
          replace: true,
        });
      }
    },
    component: () => {
      const { slug } = brandDetailRoute.useParams() as { slug: string };
      const { view, scene, mode } = brandDetailRoute.useSearch() as SystemDetailSearch;
      return (
        <BrandDetailPage
          slug={slug}
          expectedKind="brand"
          initialView={view === "detail" ? "detail" : "fullscreen"}
          initialScene={scene}
          initialMode={mode}
        />
      );
    },
  });

  const themeDetailRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/themes/$slug",
    validateSearch: validateSystemDetailSearch,
    beforeLoad: ({ params, search }) => {
      if (isSupportedLocale(search.lang)) {
        throw redirect({
          href: buildQueryHref(`/${search.lang}/themes/${params.slug}`, {
            view: search.view,
            scene: search.scene,
            mode: search.mode,
          }),
          replace: true,
        });
      }
    },
    component: () => {
      const { slug } = themeDetailRoute.useParams() as { slug: string };
      const { view, scene, mode } = themeDetailRoute.useSearch() as SystemDetailSearch;
      return (
        <BrandDetailPage
          slug={slug}
          expectedKind="theme"
          initialView={view === "detail" ? "detail" : "fullscreen"}
          initialScene={scene}
          initialMode={mode}
        />
      );
    },
  });

  const brandPreviewRoute = createRoute({
    getParentRoute: () => parentRoute,
    path: "/brands/$slug/preview/$scene",
    validateSearch: validatePreviewSearch,
    beforeLoad: ({ params, search }) => {
      if (isSupportedLocale(search.lang) && search.embed !== "1") {
        throw redirect({
          href: buildQueryHref(`/${search.lang}/brands/${params.slug}/preview/${params.scene}`, {
            mode: search.mode,
            embed: search.embed,
            cjk: search.cjk,
          }),
          replace: true,
        });
      }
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
    beforeLoad: ({ params, search }) => {
      if (isSupportedLocale(search.lang) && search.embed !== "1") {
        throw redirect({
          href: buildQueryHref(`/${search.lang}/themes/${params.slug}/preview/${params.scene}`, {
            mode: search.mode,
            embed: search.embed,
            cjk: search.cjk,
          }),
          replace: true,
        });
      }
    },
    component: () => {
      const { slug, scene } = themePreviewRoute.useParams() as { slug: string; scene: string };
      const { mode, embed, cjk, lang } = themePreviewRoute.useSearch() as PreviewSearch;
      const resolvedLang = isSupportedLocale(lang) ? lang : fixedLang;
      return (
        <BrandPreviewPage
          slug={slug}
          expectedKind="theme"
          scene={scene}
          initialMode={mode}
          embedded={embed === "1"}
          cjkOverride={cjk === "1" ? true : cjk === "0" ? false : undefined}
          langOverride={resolvedLang}
        />
      );
    },
  });

  return [
    galleryLayout.addChildren([
      indexRoute,
      componentsRoute,
      brandsIndexRoute,
      themesIndexRoute,
      aboutRoute,
    ]),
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
