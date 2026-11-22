import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import { GalleryProvider } from "@/state/gallery-store";
import { AppShell } from "@/components/app-shell";
import { AiDeliveryDialog } from "@/components/ai-delivery-dialog";
import { isSupportedLocale } from "@/lib/locale-url";
import { HomePage } from "./routes/home-page";
import { BrandDetailPage } from "./routes/brand-detail-page";
import { BrandPreviewPage } from "./routes/brand-preview-page";
import { AboutPage } from "./routes/about-page";

function asSearchParam(val: unknown): string | undefined {
  if (typeof val === "string") return val;
  if (typeof val === "number" || typeof val === "boolean") return String(val);
  return undefined;
}

export interface HomeSearch {
  lang?: string;
}

export interface BrandDetailSearch {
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

function validateBrandDetailSearch(search: Record<string, unknown>): BrandDetailSearch {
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
    <GalleryProvider>
      <Outlet />
      <AiDeliveryDialog />
    </GalleryProvider>
  ),
});

/* ============================================================================
 * 1. Bare Backward-Compatible Routes (Default zh; ?lang=zh|en redirects cleanly)
 * ============================================================================ */

const galleryLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "gallery-layout",
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
});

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
  component: HomePage,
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
  validateSearch: validateBrandDetailSearch,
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
      <Outlet />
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
  component: HomePage,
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
  validateSearch: validateBrandDetailSearch,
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
    aboutRoute,
  ]),
  brandDetailRoute,
  brandPreviewRoute,
  localeRoute.addChildren([
    localeGalleryLayoutRoute.addChildren([
      localeIndexRoute,
      localeAboutRoute,
    ]),
    localeBrandDetailRoute,
    localeBrandPreviewRoute,
  ]),
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
