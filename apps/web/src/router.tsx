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
import { getGalleryCopy } from "@/lib/i18n";
import { isSupportedLocale } from "@/lib/locale-url";
import { GalleryProvider, useGallery } from "@/state/gallery-store";

const HomePage = React.lazy(() =>
  import("./routes/home-page").then((m) => ({ default: m.HomePage }))
);
const AboutPage = React.lazy(() =>
  import("./routes/about-page").then((m) => ({ default: m.AboutPage }))
);
const ComparePage = React.lazy(() =>
  import("./routes/compare-page").then((m) => ({ default: m.ComparePage }))
);
const PlaygroundPage = React.lazy(() =>
  import("./routes/playground-page").then((m) => ({ default: m.PlaygroundPage }))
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
      className="flex min-h-[45vh] w-full items-center justify-center font-mono text-xs text-[var(--gallery-muted)]"
    >
      <span className="inline-flex items-center gap-2">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
        <span>ToneNote</span>
      </span>
    </div>
  );
}

function LazyDeliveryModal() {
  const { deliveryBrandSlug } = useGallery();
  if (!deliveryBrandSlug) return null;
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
        <p className="font-mono text-[11px] tracking-[0.12em] text-[var(--gallery-faint)]">
          {copy.notFound.eyebrow}
        </p>
        <h1
          style={{ fontFamily: "var(--gallery-font-serif)" }}
          className="mt-3 text-2xl font-normal tracking-tight text-[var(--gallery-ink)] sm:text-3xl"
        >
          {copy.notFound.title}
        </h1>
        <p className="mt-3 text-xs leading-relaxed text-[var(--gallery-muted)]">
          {copy.notFound.body}
        </p>
        <Link
          to="/$lang"
          params={{ lang: locale }}
          className="mt-6 inline-flex items-center rounded-full bg-[var(--gallery-ink)] px-4 py-2 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85"
        >
          {copy.notFound.cta}
        </Link>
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

export interface CompareSearch {
  a?: string;
  b?: string;
  scene?: string;
  tone?: string;
  lang?: string;
}

export interface PlaygroundSearch {
  base?: string;
  mode?: string;
  accent?: string;
  bg?: string;
  surface?: string;
  radius?: string;
  font?: string;
  lang?: string;
}

function validateHomeSearch(search: Record<string, unknown>): HomeSearch {
  return {
    lang: asSearchParam(search.lang),
  };
}

function validateCompareSearch(search: Record<string, unknown>): CompareSearch {
  return {
    a: asSearchParam(search.a),
    b: asSearchParam(search.b),
    scene: asSearchParam(search.scene),
    tone: asSearchParam(search.tone),
    lang: asSearchParam(search.lang),
  };
}

function validatePlaygroundSearch(search: Record<string, unknown>): PlaygroundSearch {
  return {
    base: asSearchParam(search.base),
    mode: asSearchParam(search.mode),
    accent: asSearchParam(search.accent),
    bg: asSearchParam(search.bg),
    surface: asSearchParam(search.surface),
    radius: asSearchParam(search.radius),
    font: asSearchParam(search.font),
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
      <React.Suspense fallback={<RouteLoadingFallback />}>
        <Outlet />
      </React.Suspense>
      <LazyDeliveryModal />
    </GalleryProvider>
  ),
  notFoundComponent: NotFoundPage,
});

/* ============================================================================
 * 1. Bare Backward-Compatible Routes (Default zh; ?lang=zh|en redirects cleanly)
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

const compareRoute = createRoute({
  getParentRoute: () => galleryLayoutRoute,
  path: "/compare",
  validateSearch: validateCompareSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/compare",
        params: { lang: search.lang },
        search: {
          a: search.a,
          b: search.b,
          scene: search.scene,
          tone: search.tone,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { a, b, scene, tone } = compareRoute.useSearch();
    return <ComparePage initialA={a} initialB={b} initialScene={scene} initialTone={tone} />;
  },
});

const playgroundRoute = createRoute({
  getParentRoute: () => galleryLayoutRoute,
  path: "/playground",
  validateSearch: validatePlaygroundSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/playground",
        params: { lang: search.lang },
        search: {
          base: search.base,
          mode: search.mode,
          accent: search.accent,
          bg: search.bg,
          surface: search.surface,
          radius: search.radius,
          font: search.font,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { base, mode, accent, bg, surface, radius, font } = playgroundRoute.useSearch();
    return (
      <PlaygroundPage
        initialBase={base}
        initialMode={mode}
        initialAccent={accent}
        initialBg={bg}
        initialSurface={surface}
        initialRadius={radius}
        initialFont={font}
      />
    );
  },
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

const localeCompareRoute = createRoute({
  getParentRoute: () => localeGalleryLayoutRoute,
  path: "/compare",
  validateSearch: validateCompareSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/compare",
        params: { lang: search.lang },
        search: {
          a: search.a,
          b: search.b,
          scene: search.scene,
          tone: search.tone,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { a, b, scene, tone } = localeCompareRoute.useSearch();
    return <ComparePage initialA={a} initialB={b} initialScene={scene} initialTone={tone} />;
  },
});

const localePlaygroundRoute = createRoute({
  getParentRoute: () => localeGalleryLayoutRoute,
  path: "/playground",
  validateSearch: validatePlaygroundSearch,
  beforeLoad: ({ search }) => {
    if (isSupportedLocale(search.lang)) {
      throw redirect({
        to: "/$lang/playground",
        params: { lang: search.lang },
        search: {
          base: search.base,
          mode: search.mode,
          accent: search.accent,
          bg: search.bg,
          surface: search.surface,
          radius: search.radius,
          font: search.font,
        },
        replace: true,
      });
    }
  },
  component: () => {
    const { base, mode, accent, bg, surface, radius, font } = localePlaygroundRoute.useSearch();
    return (
      <PlaygroundPage
        initialBase={base}
        initialMode={mode}
        initialAccent={accent}
        initialBg={bg}
        initialSurface={surface}
        initialRadius={radius}
        initialFont={font}
      />
    );
  },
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
  galleryLayoutRoute.addChildren([indexRoute, compareRoute, playgroundRoute, aboutRoute]),
  brandDetailRoute,
  brandPreviewRoute,
  localeRoute.addChildren([
    localeGalleryLayoutRoute.addChildren([
      localeIndexRoute,
      localeCompareRoute,
      localePlaygroundRoute,
      localeAboutRoute,
    ]),
    localeBrandDetailRoute,
    localeBrandPreviewRoute,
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
