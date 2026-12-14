/**
 * Shared route chunk loaders so `router.tsx` and `app-shell.tsx` can warm
 * top-level route chunks on hover/focus/idle without circular imports or
 * Suspense spinner flashes when switching header tabs.
 */

export const loadOverviewPage = () =>
  import("@/routes/overview-page").then((m) => ({ default: m.OverviewPage }));

export const loadComponentsPage = () =>
  import("@/routes/components-page").then((m) => ({ default: m.ComponentsPage }));

export const loadSystemPage = () =>
  import("@/routes/system-page").then((m) => ({ default: m.SystemPage }));

export const loadAboutPage = () =>
  import("@/routes/about-page").then((m) => ({ default: m.AboutPage }));

export const loadAiPage = () => import("@/routes/ai-page").then((m) => ({ default: m.AiPage }));

export type PreloadableSection = "home" | "components" | "system" | "ai" | "about";

interface NetworkConnectionHint {
  saveData?: boolean;
  effectiveType?: string;
}

function shouldSkipSpeculativePreload(): boolean {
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
    case "about":
      void loadAboutPage();
      break;
  }
}

/**
 * Warms the matching route chunk (and its component/system sub-chunk) on initial browser load
 * so prerendered static HTML stays visibly painted until interactive React mounts cleanly with
 * zero loading spinner flash.
 */
export async function preloadInitialRoute(pathname: string): Promise<void> {
  const stripped = pathname.replace(/^\/(?:zh|en)(?=\/|$)/, "").replace(/\/+$/, "") || "/";
  try {
    if (stripped === "/") {
      await loadOverviewPage();
      return;
    }
    if (stripped === "/ai") {
      await loadAiPage();
      return;
    }
    if (stripped === "/about") {
      await loadAboutPage();
      return;
    }
    if (stripped === "/components" || stripped.startsWith("/components/")) {
      const mod = await import("@/routes/components-page");
      const compMatch = stripped.match(/^\/components\/([^/]+)$/);
      if (compMatch?.[1]) {
        await mod.preloadComponentsPrerenderData(compMatch[1]);
      }
      return;
    }
    if (stripped === "/system" || stripped.startsWith("/system/")) {
      const mod = await import("@/routes/system-page");
      const topicMatch = stripped.match(/^\/system\/([^/]+)$/);
      if (topicMatch?.[1]) {
        await mod.preloadSystemPrerenderData(topicMatch[1]);
      }
    }
  } catch {
    // Non-fatal: React.Suspense fallback handles any transient chunk load error.
  }
}

/**
 * Intentionally avoids eager idle downloading of all 4 primary routes (which previously fetched
 * ~4 MB of unrelated vendor bundles on every visit). Navigation links warm target routes on
 * hover/focus via `preloadRouteSection()` while respecting `navigator.connection?.saveData`.
 */
export function schedulePrimaryRoutePreload(): void {
  // No-op: speculative route warming is driven strictly by user hover/focus intent.
}
