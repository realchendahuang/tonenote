import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import * as React from "react";
import { renderToString } from "react-dom/server";
import { ensureSiteMessages, getLoadedContentPairCount } from "./lib/i18n";
import { normalizePathname, resolveLocaleFromLocation } from "./lib/locale-url";
import { createAppRouter, type AppRoutePages } from "./router";
import { AboutPage } from "./routes/about-page";
import { AiPage } from "./routes/ai-page";
import { ComparisonsPage } from "./routes/comparisons-page";
import {
  ComponentsPage,
  preloadComponentsPrerenderData,
  seedToneManifestForPrerender,
} from "./routes/components-page";
import { OverviewPage } from "./routes/overview-page";
import { PatternsPage, preloadPatternsPrerenderData } from "./routes/patterns-page";
import { ensureRouteContentLocales } from "./routes/route-loaders";
import { ShowcasePage } from "./routes/showcase-page";
import { preloadSystemPrerenderData, SystemPage } from "./routes/system-page";

const EAGER_PAGES: AppRoutePages = {
  OverviewPage,
  ComponentsPage,
  PatternsPage,
  SystemPage,
  AboutPage,
  AiPage,
  ShowcasePage,
  ComparisonsPage,
};

export function seedPrerenderManifest(
  manifest: Parameters<typeof seedToneManifestForPrerender>[0]
): void {
  seedToneManifestForPrerender(manifest);
}

export function getPrerenderContentStats(): { loadedPairs: number } {
  return { loadedPairs: getLoadedContentPairCount() };
}

/**
 * Renders a single static route path to complete HTML synchronously during `pnpm build`.
 * Preloads Layer-1 page modules, active locale catalogs, per-section content dictionaries,
 * and Layer-2 catalog/system chunk caches before calling `renderToString` so zero loading
 * skeletons or English fallback flashes leak into static HTML.
 */
export async function renderStaticRoute(pathname: string): Promise<string> {
  const stripped = normalizePathname(pathname);
  const locale = resolveLocaleFromLocation(pathname);
  await Promise.all([ensureSiteMessages(locale), ensureRouteContentLocales(locale, pathname)]);
  if (stripped === "/components") {
    await preloadComponentsPrerenderData();
  } else if (stripped === "/patterns") {
    await preloadPatternsPrerenderData();
  } else {
    const compMatch = stripped.match(/^\/components\/([^/]+)$/);
    const patMatch = stripped.match(/^\/patterns\/([^/]+)$/);
    if (compMatch?.[1]) {
      await preloadComponentsPrerenderData(compMatch[1]);
    } else if (patMatch?.[1]) {
      await preloadPatternsPrerenderData(patMatch[1]);
    }
  }
  const sysMatch = stripped.match(/^\/guidelines\/([^/]+)$/);
  if (sysMatch?.[1]) {
    await preloadSystemPrerenderData(sysMatch[1]);
  }

  const history = createMemoryHistory({
    initialEntries: [pathname],
  });
  const router = createAppRouter({
    history,
    eagerPages: EAGER_PAGES,
    isServer: true,
  });
  await router.load();
  return renderToString(<RouterProvider router={router} />);
}
