import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import * as React from "react";
import { renderToString } from "react-dom/server";
import { createAppRouter, type AppRoutePages } from "./router";
import { AboutPage } from "./routes/about-page";
import { AiPage } from "./routes/ai-page";
import {
  ComponentsPage,
  preloadComponentsPrerenderData,
  seedToneManifestForPrerender,
} from "./routes/components-page";
import { OverviewPage } from "./routes/overview-page";
import { preloadSystemPrerenderData, SystemPage } from "./routes/system-page";

const EAGER_PAGES: AppRoutePages = {
  OverviewPage,
  ComponentsPage,
  SystemPage,
  AboutPage,
  AiPage,
};

export function seedPrerenderManifest(
  manifest: Parameters<typeof seedToneManifestForPrerender>[0]
): void {
  seedToneManifestForPrerender(manifest);
}

/**
 * Renders a single static route path to complete HTML synchronously during `pnpm build`.
 * Preloads both Layer-1 page modules (statically imported above) and Layer-2 catalog/system
 * chunk caches before calling `renderToString` so zero loading skeletons leak into static HTML.
 */
export async function renderStaticRoute(pathname: string): Promise<string> {
  const stripped = pathname.replace(/^\/(?:zh|en)(?=\/|$)/, "").replace(/\/+$/, "") || "/";
  const compMatch = stripped.match(/^\/components\/([^/]+)$/);
  if (compMatch?.[1]) {
    await preloadComponentsPrerenderData(compMatch[1]);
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
  });
  await router.load();
  return renderToString(<RouterProvider router={router} />);
}
