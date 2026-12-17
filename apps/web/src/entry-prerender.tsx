import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import * as React from "react";
import { renderToString } from "react-dom/server";
import { ensureSiteMessages } from "./lib/i18n";
import { ensureExtraSceneTranslations } from "./lib/i18n/scenes-loader";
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
import { ShowcasePage } from "./routes/showcase-page";
import { SkillPage } from "./routes/skill-page";
import { preloadSystemPrerenderData, SystemPage } from "./routes/system-page";

const EAGER_PAGES: AppRoutePages = {
  OverviewPage,
  ComponentsPage,
  SystemPage,
  AboutPage,
  AiPage,
  SkillPage,
  ShowcasePage,
  ComparisonsPage,
};

export function seedPrerenderManifest(
  manifest: Parameters<typeof seedToneManifestForPrerender>[0]
): void {
  seedToneManifestForPrerender(manifest);
}

/**
 * Renders a single static route path to complete HTML synchronously during `pnpm build`.
 * Preloads Layer-1 page modules, active locale catalogs, and Layer-2 catalog/system
 * chunk caches before calling `renderToString` so zero loading skeletons leak into static HTML.
 */
export async function renderStaticRoute(pathname: string): Promise<string> {
  const stripped = normalizePathname(pathname);
  const locale = resolveLocaleFromLocation(pathname);
  await ensureSiteMessages(locale);
  if (stripped === "/") {
    await ensureExtraSceneTranslations(locale);
  }
  if (stripped === "/components") {
    await preloadComponentsPrerenderData();
  } else {
    const compMatch = stripped.match(/^\/components\/([^/]+)$/);
    if (compMatch?.[1]) {
      await preloadComponentsPrerenderData(compMatch[1]);
    }
  }
  const sysMatch = stripped.match(/^\/system\/([^/]+)$/);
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
