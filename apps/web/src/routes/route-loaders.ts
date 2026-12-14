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

export function preloadRouteSection(section: PreloadableSection): void {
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

let idlePreloadScheduled = false;

function preloadPrimaryRoutes(): void {
  void loadOverviewPage();
  void loadComponentsPage();
  void loadSystemPage();
}

export function schedulePrimaryRoutePreload(): void {
  if (idlePreloadScheduled || typeof window === "undefined") return;
  idlePreloadScheduled = true;
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
  };
  if (typeof win.requestIdleCallback === "function") {
    win.requestIdleCallback(preloadPrimaryRoutes, { timeout: 1500 });
  } else {
    window.setTimeout(preloadPrimaryRoutes, 800);
  }
}
