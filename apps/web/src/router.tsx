import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import * as React from "react";
import { AppShell } from "@/components/app-shell";
import { ToneMotionRoot } from "@/components/tone-chrome";
import { getGalleryCopy } from "@/lib/i18n";
import { isSupportedLocale } from "@/lib/locale-url";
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
            to="/$lang"
            params={{ lang: locale }}
            className="tone-pressable tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
          >
            {copy.notFound.cta}
          </Link>
          <Link
            to="/$lang/themes"
            params={{ lang: locale }}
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

/* ============================================================================
 * 1. Bare Default Routes (Default zh; ?lang=zh|en redirects cleanly)
 * ============================================================================ */

const galleryLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "gallery-layout",
  component: () => (
    <AppShell>
      <React.Suspense fallback={<RouteLoadingFallback />}>
        <Outlet />
      </React.Suspense>
    </AppShell>
  ),
});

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

const indexRoute = createRoute({
  getParentRoute: () => galleryLayoutRoute,
  path: "/",
  validateSearch: validateHomeSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang",
        params: { lang: search.lang },
        replace: true,
      });
    }
  },
  component: () => <HomePage galleryKind="brand" />,
});

const componentsRoute = createRoute({
  getParentRoute: () => galleryLayoutRoute,
  path: "/components",
  validateSearch: validateHomeSearch,
  beforeLoad: ({ search }) => {
    const targetLang = isSupportedLocale(search.lang) ? search.lang : "zh";
    throw redirect({
      to: "/$lang/brands/$slug",
      params: { lang: targetLang, slug: "tone" },
      search: { scene: "primitives" },
      replace: true,
    });
  },
});

const brandsIndexRoute = createRoute({
  getParentRoute: () => galleryLayoutRoute,
  path: "/brands",
  validateSearch: validateHomeSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/brands",
        params: { lang: search.lang },
        replace: true,
      });
    }
  },
  component: () => <HomePage galleryKind="brand" />,
});

const themesIndexRoute = createRoute({
  getParentRoute: () => galleryLayoutRoute,
  path: "/themes",
  validateSearch: validateHomeSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/themes",
        params: { lang: search.lang },
        replace: true,
      });
    }
  },
  component: () => <HomePage galleryKind="theme" />,
});

const examplesIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/examples",
  validateSearch: validatePreviewSearch,
  beforeLoad: ({ search }) => {
    const targetLang = isSupportedLocale(search.lang) ? search.lang : "zh";
    throw redirect({
      to: "/$lang/brands/$slug",
      params: { lang: targetLang, slug: "tone" },
      search: { scene: "workspace", mode: search.mode },
      replace: true,
    });
  },
});

const examplesSceneRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/examples/$scene",
  validateSearch: validatePreviewSearch,
  beforeLoad: ({ params, search }) => {
    const targetLang = isSupportedLocale(search.lang) ? search.lang : "zh";
    throw redirect({
      to: "/$lang/brands/$slug",
      params: { lang: targetLang, slug: "tone" },
      search: { scene: resolveToneExampleScene(params.scene), mode: search.mode },
      replace: true,
    });
  },
});

const aboutRoute = createRoute({
  getParentRoute: () => galleryLayoutRoute,
  path: "/about",
  validateSearch: validateHomeSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/about",
        params: { lang: search.lang },
        replace: true,
      });
    }
  },
  component: AboutPage,
});

const brandDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/brands/$slug",
  validateSearch: validateSystemDetailSearch,
  beforeLoad: ({ params, search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/brands/$slug",
        params: { lang: search.lang, slug: params.slug },
        search: {
          view: search.view,
          scene: search.scene,
          mode: search.mode,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { slug } = brandDetailRoute.useParams();
    const { view, scene, mode } = brandDetailRoute.useSearch();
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
  getParentRoute: () => rootRoute,
  path: "/themes/$slug",
  validateSearch: validateSystemDetailSearch,
  beforeLoad: ({ params, search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/themes/$slug",
        params: { lang: search.lang, slug: params.slug },
        search: {
          view: search.view,
          scene: search.scene,
          mode: search.mode,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { slug } = themeDetailRoute.useParams();
    const { view, scene, mode } = themeDetailRoute.useSearch();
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
  getParentRoute: () => rootRoute,
  path: "/brands/$slug/preview/$scene",
  validateSearch: validatePreviewSearch,
  beforeLoad: ({ params, search }) => {
    if (isSupportedLocale(search.lang) && search.embed !== "1") {
      throw redirect({
        to: "/$lang/brands/$slug/preview/$scene",
        params: { lang: search.lang, slug: params.slug, scene: params.scene },
        search: {
          mode: search.mode,
          embed: search.embed,
          cjk: search.cjk,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { slug, scene } = brandPreviewRoute.useParams();
    const { mode, embed, cjk, lang } = brandPreviewRoute.useSearch();
    return (
      <BrandPreviewPage
        slug={slug}
        expectedKind="brand"
        scene={scene}
        initialMode={mode}
        embedded={embed === "1"}
        cjkOverride={cjk === "1" ? true : cjk === "0" ? false : undefined}
        langOverride={isSupportedLocale(lang) ? lang : undefined}
      />
    );
  },
});

const themePreviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/themes/$slug/preview/$scene",
  validateSearch: validatePreviewSearch,
  beforeLoad: ({ params, search }) => {
    if (isSupportedLocale(search.lang) && search.embed !== "1") {
      throw redirect({
        to: "/$lang/themes/$slug/preview/$scene",
        params: { lang: search.lang, slug: params.slug, scene: params.scene },
        search: {
          mode: search.mode,
          embed: search.embed,
          cjk: search.cjk,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { slug, scene } = themePreviewRoute.useParams();
    const { mode, embed, cjk, lang } = themePreviewRoute.useSearch();
    return (
      <BrandPreviewPage
        slug={slug}
        expectedKind="theme"
        scene={scene}
        initialMode={mode}
        embedded={embed === "1"}
        cjkOverride={cjk === "1" ? true : cjk === "0" ? false : undefined}
        langOverride={isSupportedLocale(lang) ? lang : undefined}
      />
    );
  },
});

/* ============================================================================
 * 2. Canonical Localized Prefix Routes (/zh/... & /en/...)
 * ============================================================================ */

const localeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/$lang",
  beforeLoad: ({ params }) => {
    if (!isSupportedLocale(params.lang)) {
      throw redirect({
        to: "/$lang",
        params: { lang: "zh" },
        replace: true,
      });
    }
  },
  component: () => <Outlet />,
});

const localeGalleryLayoutRoute = createRoute({
  getParentRoute: () => localeRoute,
  id: "locale-gallery-layout",
  component: () => (
    <AppShell>
      <React.Suspense fallback={<RouteLoadingFallback />}>
        <Outlet />
      </React.Suspense>
    </AppShell>
  ),
});

const localeIndexRoute = createRoute({
  getParentRoute: () => localeGalleryLayoutRoute,
  path: "/",
  validateSearch: validateHomeSearch,
  beforeLoad: ({ params, search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang",
        params: { lang: search.lang },
        replace: true,
      });
    }
    if (!isSupportedLocale(params.lang)) {
      throw redirect({
        to: "/$lang",
        params: { lang: "zh" },
        replace: true,
      });
    }
  },
  component: () => <HomePage galleryKind="brand" />,
});

const localeComponentsRoute = createRoute({
  getParentRoute: () => localeGalleryLayoutRoute,
  path: "/components",
  validateSearch: validateHomeSearch,
  beforeLoad: ({ params, search }) => {
    const targetLang = isSupportedLocale(search.lang)
      ? search.lang
      : isSupportedLocale(params.lang)
        ? params.lang
        : "zh";
    throw redirect({
      to: "/$lang/brands/$slug",
      params: { lang: targetLang, slug: "tone" },
      search: { scene: "primitives" },
      replace: true,
    });
  },
});

const localeBrandsIndexRoute = createRoute({
  getParentRoute: () => localeGalleryLayoutRoute,
  path: "/brands",
  validateSearch: validateHomeSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/brands",
        params: { lang: search.lang },
        replace: true,
      });
    }
  },
  component: () => <HomePage galleryKind="brand" />,
});

const localeThemesIndexRoute = createRoute({
  getParentRoute: () => localeGalleryLayoutRoute,
  path: "/themes",
  validateSearch: validateHomeSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/themes",
        params: { lang: search.lang },
        replace: true,
      });
    }
  },
  component: () => <HomePage galleryKind="theme" />,
});

const localeExamplesIndexRoute = createRoute({
  getParentRoute: () => localeRoute,
  path: "/examples",
  validateSearch: validatePreviewSearch,
  beforeLoad: ({ params, search }) => {
    const targetLang = isSupportedLocale(search.lang)
      ? search.lang
      : isSupportedLocale(params.lang)
        ? params.lang
        : "zh";
    throw redirect({
      to: "/$lang/brands/$slug",
      params: { lang: targetLang, slug: "tone" },
      search: { scene: "workspace", mode: search.mode },
      replace: true,
    });
  },
});

const localeExamplesSceneRoute = createRoute({
  getParentRoute: () => localeRoute,
  path: "/examples/$scene",
  validateSearch: validatePreviewSearch,
  beforeLoad: ({ params, search }) => {
    const targetLang = isSupportedLocale(search.lang)
      ? search.lang
      : isSupportedLocale(params.lang)
        ? params.lang
        : "zh";
    throw redirect({
      to: "/$lang/brands/$slug",
      params: { lang: targetLang, slug: "tone" },
      search: { scene: resolveToneExampleScene(params.scene), mode: search.mode },
      replace: true,
    });
  },
});

const localeAboutRoute = createRoute({
  getParentRoute: () => localeGalleryLayoutRoute,
  path: "/about",
  validateSearch: validateHomeSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/about",
        params: { lang: search.lang },
        replace: true,
      });
    }
  },
  component: AboutPage,
});

const localeBrandDetailRoute = createRoute({
  getParentRoute: () => localeRoute,
  path: "/brands/$slug",
  validateSearch: validateSystemDetailSearch,
  beforeLoad: ({ params, search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/brands/$slug",
        params: { lang: search.lang, slug: params.slug },
        search: {
          view: search.view,
          scene: search.scene,
          mode: search.mode,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { slug } = localeBrandDetailRoute.useParams();
    const { view, scene, mode } = localeBrandDetailRoute.useSearch();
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

const localeThemeDetailRoute = createRoute({
  getParentRoute: () => localeRoute,
  path: "/themes/$slug",
  validateSearch: validateSystemDetailSearch,
  beforeLoad: ({ params, search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/themes/$slug",
        params: { lang: search.lang, slug: params.slug },
        search: {
          view: search.view,
          scene: search.scene,
          mode: search.mode,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { slug } = localeThemeDetailRoute.useParams();
    const { view, scene, mode } = localeThemeDetailRoute.useSearch();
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

const localeBrandPreviewRoute = createRoute({
  getParentRoute: () => localeRoute,
  path: "/brands/$slug/preview/$scene",
  validateSearch: validatePreviewSearch,
  beforeLoad: ({ params, search }) => {
    if (isSupportedLocale(search.lang) && search.embed !== "1") {
      throw redirect({
        to: "/$lang/brands/$slug/preview/$scene",
        params: { lang: search.lang, slug: params.slug, scene: params.scene },
        search: {
          mode: search.mode,
          embed: search.embed,
          cjk: search.cjk,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { lang, slug, scene } = localeBrandPreviewRoute.useParams();
    const { mode, embed, cjk, lang: queryLang } = localeBrandPreviewRoute.useSearch();
    const resolvedLang = isSupportedLocale(queryLang)
      ? queryLang
      : isSupportedLocale(lang)
        ? lang
        : undefined;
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

const localeThemePreviewRoute = createRoute({
  getParentRoute: () => localeRoute,
  path: "/themes/$slug/preview/$scene",
  validateSearch: validatePreviewSearch,
  beforeLoad: ({ params, search }) => {
    if (isSupportedLocale(search.lang) && search.embed !== "1") {
      throw redirect({
        to: "/$lang/themes/$slug/preview/$scene",
        params: { lang: search.lang, slug: params.slug, scene: params.scene },
        search: {
          mode: search.mode,
          embed: search.embed,
          cjk: search.cjk,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { lang, slug, scene } = localeThemePreviewRoute.useParams();
    const { mode, embed, cjk, lang: queryLang } = localeThemePreviewRoute.useSearch();
    const resolvedLang = isSupportedLocale(queryLang)
      ? queryLang
      : isSupportedLocale(lang)
        ? lang
        : undefined;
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

const routeTree = rootRoute.addChildren([
  galleryLayoutRoute.addChildren([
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
  localeRoute.addChildren([
    localeGalleryLayoutRoute.addChildren([
      localeIndexRoute,
      localeComponentsRoute,
      localeBrandsIndexRoute,
      localeThemesIndexRoute,
      localeAboutRoute,
    ]),
    localeExamplesIndexRoute,
    localeExamplesSceneRoute,
    localeBrandDetailRoute,
    localeThemeDetailRoute,
    localeBrandPreviewRoute,
    localeThemePreviewRoute,
  ]),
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
