import type * as React from "react";
import { ensureSiteMessages } from "@/lib/i18n";
import { ensureExtraSceneTranslations } from "@/lib/i18n/scenes-loader";
import { normalizePathname, resolveLocaleFromLocation } from "@/lib/locale-url";

/**
 * Shared route chunk loaders so `router.tsx` and `app-shell.tsx` can warm
 * top-level route chunks on hover/focus/idle without circular imports or
 * Suspense spinner flashes when switching header tabs.
 */

export interface ResolvedRoutePageCache {
  OverviewPage?: React.ComponentType;
  ComponentsPage?: React.ComponentType<{ initialComponent?: string }>;
  SystemPage?: React.ComponentType<{ topicSlug?: string }>;
  AboutPage?: React.ComponentType;
  AiPage?: React.ComponentType;
  SkillPage?: React.ComponentType;
  ShowcasePage?: React.ComponentType;
  ComparisonsPage?: React.ComponentType;
}

const RESOLVED_ROUTE_PAGES: ResolvedRoutePageCache = {};

export function getResolvedRoutePage<K extends keyof ResolvedRoutePageCache>(
  key: K
): ResolvedRoutePageCache[K] {
  return RESOLVED_ROUTE_PAGES[key];
}

export const loadOverviewPage = () =>
  import("@/routes/overview-page").then((m) => {
    RESOLVED_ROUTE_PAGES.OverviewPage = m.OverviewPage;
    return { default: m.OverviewPage };
  });

export const loadComponentsPage = () =>
  import("@/routes/components-page").then((m) => {
    RESOLVED_ROUTE_PAGES.ComponentsPage = m.ComponentsPage;
    return { default: m.ComponentsPage };
  });

export const loadSystemPage = () =>
  import("@/routes/system-page").then((m) => {
    RESOLVED_ROUTE_PAGES.SystemPage = m.SystemPage;
    return { default: m.SystemPage };
  });

export const loadAboutPage = () =>
  import("@/routes/about-page").then((m) => {
    RESOLVED_ROUTE_PAGES.AboutPage = m.AboutPage;
    return { default: m.AboutPage };
  });

export const loadAiPage = () =>
  import("@/routes/ai-page").then((m) => {
    RESOLVED_ROUTE_PAGES.AiPage = m.AiPage;
    return { default: m.AiPage };
  });

export const loadSkillPage = () =>
  import("@/routes/skill-page").then((m) => {
    RESOLVED_ROUTE_PAGES.SkillPage = m.SkillPage;
    return { default: m.SkillPage };
  });

export const loadShowcasePage = () =>
  import("@/routes/showcase-page").then((m) => {
    RESOLVED_ROUTE_PAGES.ShowcasePage = m.ShowcasePage;
    return { default: m.ShowcasePage };
  });

export const loadComparisonsPage = () =>
  import("@/routes/comparisons-page").then((m) => {
    RESOLVED_ROUTE_PAGES.ComparisonsPage = m.ComparisonsPage;
    return { default: m.ComparisonsPage };
  });

export type PreloadableSection =
  | "home"
  | "components"
  | "system"
  | "ai"
  | "skill"
  | "showcase"
  | "comparisons"
  | "about";

interface NetworkConnectionHint {
  saveData?: boolean;
  effectiveType?: string;
}

export function shouldSkipSpeculativePreload(): boolean {
  if (typeof navigator === "undefined") return true;
  const conn = (navigator as Navigator & { connection?: NetworkConnectionHint }).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return conn.effectiveType === "slow-2g" || conn.effectiveType === "2g";
}

export function preloadRouteSection(section: PreloadableSection): void {
  if (shouldSkipSpeculativePreload()) return;
  switch (section) {
    case "home":
      void loadOverviewPage();
      break;
    case "components":
      void loadComponentsPage();
      break;
    case "system":
      void loadSystemPage();
      break;
    case "ai":
      void loadAiPage();
      break;
    case "skill":
      void loadSkillPage();
      break;
    case "showcase":
      void loadShowcasePage();
      break;
    case "comparisons":
      void loadComparisonsPage();
      break;
    case "about":
      void loadAboutPage();
      break;
  }
}

/**
 * Warms the matching route chunk, active locale dictionary, and component/system sub-chunk
 * on initial browser load so prerendered static HTML stays visibly painted until interactive
 * React mounts cleanly with zero loading spinner or locale fallback flash.
 */
export async function preloadInitialRoute(pathname: string, searchStr = ""): Promise<void> {
  const stripped = normalizePathname(pathname);
  const locale = resolveLocaleFromLocation(pathname, searchStr);
  try {
    const tasks: Array<Promise<unknown>> = [ensureSiteMessages(locale)];
    if (stripped === "/") {
      tasks.push(ensureExtraSceneTranslations(locale), loadOverviewPage());
    } else if (stripped === "/ai") {
      tasks.push(loadAiPage());
    } else if (stripped === "/skill") {
      tasks.push(loadSkillPage());
    } else if (stripped === "/showcase") {
      tasks.push(loadShowcasePage());
    } else if (stripped === "/comparisons") {
      tasks.push(loadComparisonsPage());
    } else if (stripped === "/about") {
      tasks.push(loadAboutPage());
    } else if (stripped === "/components" || stripped.startsWith("/components/")) {
      tasks.push(
        import("@/routes/components-page").then(async (mod) => {
          RESOLVED_ROUTE_PAGES.ComponentsPage = mod.ComponentsPage;
          const compMatch = stripped.match(/^\/components\/([^/]+)$/);
          if (compMatch?.[1]) {
            await mod.preloadComponentsPrerenderData(compMatch[1]);
          }
        })
      );
    } else if (stripped === "/system" || stripped.startsWith("/system/")) {
      tasks.push(
        import("@/routes/system-page").then(async (mod) => {
          RESOLVED_ROUTE_PAGES.SystemPage = mod.SystemPage;
          const topicMatch = stripped.match(/^\/system\/([^/]+)$/);
          if (topicMatch?.[1]) {
            await mod.preloadSystemPrerenderData(topicMatch[1]);
          }
        })
      );
    }
    await Promise.all(tasks);
  } catch {
    // Non-fatal: React.Suspense fallback / route error boundary handles any transient chunk load error.
  }
}
