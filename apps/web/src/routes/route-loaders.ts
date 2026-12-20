import type { Locale } from "@tonenote/core";
import type * as React from "react";
import { ensureSiteMessages } from "@/lib/i18n";
import {
  CATALOG_CHUNK_TO_CONTENT_SECTION,
  ensureContentLocale,
  needsContentLocale,
  SYSTEM_GROUP_TO_CONTENT_SECTION,
  type ContentSectionId,
} from "@/lib/i18n/content-engine";
import { normalizePathname, resolveLocaleFromLocation } from "@/lib/locale-url";

/**
 * Shared route chunk loaders so `router.tsx` and `app-shell.tsx` can warm
 * top-level route chunks on hover/focus/idle without circular imports or
 * Suspense spinner flashes when switching header tabs.
 */

export interface ResolvedRoutePageCache {
  OverviewPage?: React.ComponentType;
  ComponentsPage?: React.ComponentType<{ initialComponent?: string }>;
  PatternsPage?: React.ComponentType<{ initialPattern?: string }>;
  SystemPage?: React.ComponentType<{ topicSlug?: string }>;
  AboutPage?: React.ComponentType;
  AiPage?: React.ComponentType;
  ShowcasePage?: React.ComponentType;
  ComparisonsPage?: React.ComponentType<{ track?: "design-system" | "genui" }>;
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

export const loadPatternsPage = () =>
  import("@/routes/patterns-page").then((m) => {
    RESOLVED_ROUTE_PAGES.PatternsPage = m.PatternsPage;
    return { default: m.PatternsPage };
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
  | "patterns"
  | "system"
  | "ai"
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

const PRELOAD_SECTION_CONTENT_MAP: Readonly<Partial<Record<PreloadableSection, ContentSectionId>>> =
  {
    home: "home",
    components: "components-meta",
    patterns: "components-meta",
    system: "system-meta",
    ai: "ai",
    comparisons: "comparisons",
  };

/**
 * Ensures all lazy content localization chunks required by `pathname` are loaded for `locale`.
 * - Zero overhead for `en` and `zh` (returns immediately without dynamic imports).
 * - Resolves `/system/$topic` group chunks and `/components/$name` catalog chunks dynamically
 *   so the initial home bundle never pulls in `catalog-index` or `system-topics`.
 */
export async function ensureRouteContentLocales(locale: Locale, pathname: string): Promise<void> {
  if (!needsContentLocale(locale)) return;
  const stripped = normalizePathname(pathname);

  if (stripped === "/") {
    await Promise.all([
      ensureContentLocale(locale, "home"),
      ensureContentLocale(locale, "system-brand"),
      ensureContentLocale(locale, "system-meta"),
    ]);
    return;
  }
  if (stripped === "/ai" || stripped === "/skill") {
    await ensureContentLocale(locale, "ai");
    return;
  }
  if (stripped === "/comparisons" || stripped === "/comparisons/genui") {
    await ensureContentLocale(locale, "comparisons");
    return;
  }
  if (stripped === "/system") {
    await ensureContentLocale(locale, "system-meta");
    return;
  }
  if (stripped.startsWith("/system/")) {
    const topicMatch = stripped.match(/^\/system\/([^/]+)$/);
    const rawSlug = topicMatch?.[1];
    await Promise.all([
      ensureContentLocale(locale, "system-meta"),
      rawSlug
        ? import("@/components/system/system-topics").then(async (mod) => {
            const resolvedSlug = mod.resolveSystemTopicSlug(rawSlug);
            const topic = resolvedSlug ? mod.getSystemTopic(resolvedSlug) : undefined;
            if (!topic) return;
            const sections = new Set<ContentSectionId>();
            const primarySection = SYSTEM_GROUP_TO_CONTENT_SECTION[topic.group];
            if (primarySection) sections.add(primarySection);
            if (topic.extraSections) {
              for (const sec of topic.extraSections) {
                const secGroup = mod.SYSTEM_CHUNK_TO_GROUP[sec.chunk];
                const extraSection = SYSTEM_GROUP_TO_CONTENT_SECTION[secGroup];
                if (extraSection) sections.add(extraSection);
              }
            }
            await Promise.all(
              Array.from(sections, (section) => ensureContentLocale(locale, section))
            );
          })
        : Promise.resolve(),
    ]);
    return;
  }
  if (stripped === "/components" || stripped === "/patterns") {
    await ensureContentLocale(locale, "components-meta");
    return;
  }
  if (stripped.startsWith("/components/") || stripped.startsWith("/patterns/")) {
    const detailMatch = stripped.match(/^\/(?:components|patterns)\/([^/]+)$/);
    const slug = detailMatch?.[1];
    await Promise.all([
      ensureContentLocale(locale, "components-meta"),
      slug
        ? import("@/components/docs/catalog-index").then(async (mod) => {
            const entry = mod.findComponentIndexEntry(slug);
            const chunkSection = entry ? CATALOG_CHUNK_TO_CONTENT_SECTION[entry.chunk] : undefined;
            if (chunkSection) {
              await ensureContentLocale(locale, chunkSection);
            }
          })
        : Promise.resolve(),
    ]);
  }
}

export function preloadRouteSection(section: PreloadableSection, locale?: Locale): void {
  if (shouldSkipSpeculativePreload()) return;
  if (locale && needsContentLocale(locale)) {
    const contentSection = PRELOAD_SECTION_CONTENT_MAP[section];
    if (contentSection) {
      void ensureContentLocale(locale, contentSection);
    }
  }
  switch (section) {
    case "home":
      void loadOverviewPage();
      break;
    case "components":
      void loadComponentsPage();
      break;
    case "patterns":
      void loadPatternsPage();
      break;
    case "system":
      void loadSystemPage();
      break;
    case "ai":
      void loadAiPage();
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
 * Warms the matching route chunk, active locale dictionary, content section chunks, and
 * component/system sub-chunk on initial browser load so prerendered static HTML stays visibly
 * painted until interactive React mounts cleanly with zero loading spinner or locale fallback flash.
 */
export async function preloadInitialRoute(pathname: string, searchStr = ""): Promise<void> {
  const stripped = normalizePathname(pathname);
  const locale = resolveLocaleFromLocation(pathname, searchStr);
  try {
    const tasks: Array<Promise<unknown>> = [
      ensureSiteMessages(locale),
      ensureRouteContentLocales(locale, pathname),
    ];
    if (stripped === "/") {
      tasks.push(loadOverviewPage());
    } else if (stripped === "/ai" || stripped === "/skill") {
      tasks.push(loadAiPage());
    } else if (stripped === "/showcase") {
      tasks.push(loadShowcasePage());
    } else if (stripped === "/comparisons" || stripped === "/comparisons/genui") {
      tasks.push(loadComparisonsPage());
    } else if (stripped === "/about") {
      tasks.push(loadAboutPage());
    } else if (stripped === "/patterns" || stripped.startsWith("/patterns/")) {
      tasks.push(
        import("@/routes/patterns-page").then(async (mod) => {
          RESOLVED_ROUTE_PAGES.PatternsPage = mod.PatternsPage;
          const patMatch = stripped.match(/^\/patterns\/([^/]+)$/);
          await mod.preloadPatternsPrerenderData(patMatch?.[1]);
        })
      );
    } else if (stripped === "/components" || stripped.startsWith("/components/")) {
      tasks.push(
        import("@/routes/components-page").then(async (mod) => {
          RESOLVED_ROUTE_PAGES.ComponentsPage = mod.ComponentsPage;
          const compMatch = stripped.match(/^\/components\/([^/]+)$/);
          await mod.preloadComponentsPrerenderData(compMatch?.[1]);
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
