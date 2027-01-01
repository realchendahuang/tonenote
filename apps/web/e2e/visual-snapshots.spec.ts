import { expect, test, type Page } from "@playwright/test";

interface GoldenRoute {
  slug: string;
  path: string;
  locale?: "en" | "zh";
}

const GOLDEN_ROUTES: readonly GoldenRoute[] = [
  { slug: "home", path: "/en" },
  { slug: "components-index", path: "/en/components" },
  { slug: "button", path: "/en/components/button" },
  { slug: "zh-button", path: "/zh/components/button", locale: "zh" },
  { slug: "radio-group", path: "/en/components/radio-group" },
  { slug: "checkbox", path: "/en/components/checkbox" },
  { slug: "switch", path: "/en/components/switch" },
  { slug: "number-keyboard", path: "/en/components/number-keyboard" },
  { slug: "date-picker", path: "/en/components/date-picker" },
  { slug: "time-picker", path: "/en/components/time-picker" },
  { slug: "callout", path: "/en/components/callout" },
  { slug: "tabs", path: "/en/components/tabs" },
  { slug: "glass", path: "/en/components/glass" },
  { slug: "system-tokens", path: "/en/guidelines/tokens" },
  { slug: "zh-system", path: "/zh/guidelines", locale: "zh" },
  { slug: "zh-system-principles", path: "/zh/guidelines/principles", locale: "zh" },
  { slug: "ai", path: "/en/ai" },
];

const MOBILE_GOLDEN_ROUTES: readonly GoldenRoute[] = [
  { slug: "mobile-home", path: "/en" },
  { slug: "mobile-button", path: "/en/components/button" },
  { slug: "mobile-zh-system-tokens", path: "/zh/guidelines/tokens", locale: "zh" },
  { slug: "mobile-zh-system", path: "/zh/guidelines", locale: "zh" },
  { slug: "mobile-zh-system-principles", path: "/zh/guidelines/principles", locale: "zh" },
];

const FIXED_TIME = new Date("2026-12-14T09:30:00Z");

async function prepareDeterministicPage(
  page: Page,
  mode: "dark" | "light",
  routes: readonly GoldenRoute[]
): Promise<void> {
  const localeByPath = Object.fromEntries(routes.map((r) => [r.path, r.locale ?? "en"]));
  await page.clock.install({ time: FIXED_TIME });
  await page.emulateMedia({ colorScheme: mode, reducedMotion: "reduce" });
  await page.addInitScript(
    ({ m, locales }) => {
      const loc = locales[window.location.pathname] ?? "en";
      window.localStorage.setItem("tone-ui-color-mode", m);
      window.localStorage.setItem("tonenote-locale", loc);
      document.documentElement.setAttribute("data-tone-motion", "instant");
      document.documentElement.classList.toggle("dark", m === "dark");
      document.documentElement.setAttribute("data-theme", m);
      if (m === "dark") {
        document.documentElement.setAttribute("data-tone-mode", "dark");
      } else {
        document.documentElement.removeAttribute("data-tone-mode");
      }
    },
    { m: mode, locales: localeByPath }
  );
}

async function settleAndStabilize(
  page: Page,
  mode: "dark" | "light",
  locale: "en" | "zh"
): Promise<void> {
  await page.evaluate(
    async ({ m, loc }) => {
      window.localStorage.setItem("tonenote-locale", loc);
      document.documentElement.classList.toggle("dark", m === "dark");
      document.documentElement.setAttribute("data-theme", m);
      if (m === "dark") {
        document.documentElement.setAttribute("data-tone-mode", "dark");
      } else {
        document.documentElement.removeAttribute("data-tone-mode");
      }
      document.documentElement.setAttribute("data-tone-motion", "instant");

      const styleId = "__tone_snapshot_stabilizer__";
      if (!document.getElementById(styleId)) {
        const style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
        *, *::before, *::after {
          animation: none !important;
          transition: none !important;
          caret-color: transparent !important;
        }
      `;
        document.head.appendChild(style);
      }

      if (document.fonts) {
        await document.fonts.ready;
      }
      await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    },
    { m: mode, loc: locale }
  );
}

for (const mode of ["dark", "light"] as const) {
  test.describe(`Golden Visual Snapshots (${mode.toUpperCase()} · 1440×900)`, () => {
    test(`matches golden baselines across ${GOLDEN_ROUTES.length} core routes (${mode})`, async ({
      page,
    }) => {
      test.setTimeout(270_000);
      await prepareDeterministicPage(page, mode, GOLDEN_ROUTES);

      for (const route of GOLDEN_ROUTES) {
        await page.goto(route.path, { waitUntil: "networkidle" });
        await settleAndStabilize(page, mode, route.locale ?? "en");

        await expect(page).toHaveScreenshot(`${route.slug}-${mode}.png`, {
          fullPage: false,
          animations: "disabled",
          maxDiffPixelRatio: 0.01,
        });
      }
    });
  });

  test.describe(`Mobile Golden Visual Snapshots (${mode.toUpperCase()} · 390×844)`, () => {
    test(`matches mobile baselines across ${MOBILE_GOLDEN_ROUTES.length} core routes (${mode})`, async ({
      page,
    }) => {
      test.setTimeout(150_000);
      await page.setViewportSize({ width: 390, height: 844 });
      await prepareDeterministicPage(page, mode, MOBILE_GOLDEN_ROUTES);

      for (const route of MOBILE_GOLDEN_ROUTES) {
        await page.goto(route.path, { waitUntil: "networkidle" });
        await settleAndStabilize(page, mode, route.locale ?? "en");

        await expect(page).toHaveScreenshot(`${route.slug}-${mode}.png`, {
          fullPage: false,
          animations: "disabled",
          maxDiffPixelRatio: 0.01,
        });
      }
    });
  });
}
