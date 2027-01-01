// @vitest-environment happy-dom
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { cleanup, render, waitFor } from "@testing-library/react";
import {
  ACTIVE_SITE_LOCALES,
  formatToneNumber,
  getToneLocaleDisplayName,
  getToneLocaleMeta,
  isActiveSiteLocale,
  listActiveSiteLocaleMetas,
  listPlannedSiteLocaleMetas,
  resolveToneLocaleDirection,
  stripToneLocalePrefix,
  TONE_LOCALE_CATALOG,
} from "@tonenote/core";
import * as React from "react";
import { describe, expect, it } from "vitest";
import {
  getSiteMessages,
  hasFullPageLocalization,
  isChineseLocale,
  pickLocalized,
  preloadAllSiteMessages,
  registerSiteMessages,
} from "@/lib/i18n";
import {
  buildLocalizedHref,
  getLocaleFromPathname,
  getNonCanonicalLocalePrefix,
  normalizePathname,
  resolveLocaleFromLocation,
  stripLocalePrefix,
} from "@/lib/locale-url";
import { createAppRouter, type AppRoutePages } from "@/router";
import { useGallery } from "@/state/gallery-store";

describe("Multi-locale core registry & routing architecture (all 10 locales incl. RTL)", () => {
  it("activates all 10 catalog locales across Global, East Asia, Europe, and RTL", () => {
    expect(ACTIVE_SITE_LOCALES).toEqual([
      "en",
      "zh",
      "ja",
      "zh-tw",
      "ko",
      "fr",
      "de",
      "es",
      "pt",
      "ar",
    ]);
    expect(TONE_LOCALE_CATALOG).toHaveLength(10);
    expect(listActiveSiteLocaleMetas()).toHaveLength(10);
    expect(listPlannedSiteLocaleMetas()).toHaveLength(0);

    for (const code of ACTIVE_SITE_LOCALES) {
      expect(isActiveSiteLocale(code)).toBe(true);
      const meta = getToneLocaleMeta(code);
      expect(meta.code).toBe(code);
      expect(meta.nativeName.length).toBeGreaterThan(0);
      expect(getToneLocaleDisplayName(meta, code).length).toBeGreaterThan(0);
    }

    expect(getToneLocaleMeta("ja").htmlLang).toBe("ja");
    expect(getToneLocaleMeta("zh-tw").htmlLang).toBe("zh-TW");
    expect(getToneLocaleMeta("zh-tw").triggerCode).toBe("繁");
    expect(getToneLocaleMeta("ar").dir).toBe("rtl");
    expect(getToneLocaleMeta("ar").triggerCode).toBe("AR");
  });

  it("derives writing direction (LTR / RTL) across BCP-47 locale tags", () => {
    expect(resolveToneLocaleDirection("en")).toBe("ltr");
    expect(resolveToneLocaleDirection("zh-CN")).toBe("ltr");
    expect(resolveToneLocaleDirection("zh-TW")).toBe("ltr");
    expect(resolveToneLocaleDirection("ja")).toBe("ltr");
    expect(resolveToneLocaleDirection("ko")).toBe("ltr");
    expect(resolveToneLocaleDirection("fr")).toBe("ltr");
    expect(resolveToneLocaleDirection("de")).toBe("ltr");
    expect(resolveToneLocaleDirection("es")).toBe("ltr");
    expect(resolveToneLocaleDirection("pt")).toBe("ltr");
    expect(resolveToneLocaleDirection("ar")).toBe("rtl");
    expect(resolveToneLocaleDirection("ar-SA")).toBe("rtl");
    expect(resolveToneLocaleDirection("he")).toBe("rtl");
  });

  it("formats compact numbers with native East Asian and Latin magnitude tiers", () => {
    expect(formatToneNumber(125_000, { locale: "en", compact: true })).toBe("125K");
    expect(formatToneNumber(125_000, { locale: "zh", compact: true })).toBe("12.5万");
    expect(formatToneNumber(125_000_000, { locale: "ja", compact: true })).toBe("1.3億");
    expect(formatToneNumber(125_000_000, { locale: "zh-tw", compact: true })).toBe("1.3億");
    expect(formatToneNumber(125_000, { locale: "ko", compact: true })).toBe("12.5만");
  });

  it("strips and rewrites localized paths across single-, hyphenated-, and mixed-case prefixes while preserving query & hash", () => {
    expect(getLocaleFromPathname("/zh-tw/components/button")).toBe("zh-tw");
    expect(getLocaleFromPathname("/zh-TW/about")).toBe("zh-tw");
    expect(getLocaleFromPathname("/ZH/components")).toBe("zh");
    expect(getLocaleFromPathname("/ar/about")).toBe("ar");
    expect(getLocaleFromPathname("/ko/guidelines/color")).toBe("ko");
    expect(getLocaleFromPathname("/components")).toBeUndefined();

    expect(getNonCanonicalLocalePrefix("/zh-TW/about")).toEqual({
      raw: "zh-TW",
      canonical: "zh-tw",
    });
    expect(getNonCanonicalLocalePrefix("/zh-tw/about")).toBeNull();

    expect(stripLocalePrefix("/zh-tw/guidelines/tokens")).toBe("/guidelines/tokens");
    expect(stripLocalePrefix("/zh-TW/about")).toBe("/about");
    expect(stripLocalePrefix("/ar/about")).toBe("/about");
    expect(stripToneLocalePrefix("/de/components")).toBe("/components");

    expect(normalizePathname("/en/ai/")).toBe("/ai");
    expect(normalizePathname("/zh-TW/components///")).toBe("/components");
    expect(normalizePathname("/en/")).toBe("/");

    expect(resolveLocaleFromLocation("/en/about", "?lang=ar&mode=dark")).toBe("ar");
    expect(resolveLocaleFromLocation("/en/about", "?lang=ZH&mode=dark")).toBe("zh");
    expect(resolveLocaleFromLocation("/en/about", "?lang=zh-TW")).toBe("zh-tw");
    expect(resolveLocaleFromLocation("/zh-tw/about")).toBe("zh-tw");
    expect(resolveLocaleFromLocation("/zh-TW/about")).toBe("zh-tw");

    expect(
      buildLocalizedHref(
        "/en/components/button",
        "zh-tw",
        "?mode=dark&lang=en&accent=cobalt",
        "#api"
      )
    ).toBe("/zh-tw/components/button?mode=dark&accent=cobalt#api");
    expect(buildLocalizedHref("/zh-tw/about", "ar", "", "links")).toBe("/ar/about#links");
    expect(buildLocalizedHref("/", "ko")).toBe("/ko");
  });

  it("re-renders memoized GalleryProvider consumers when secondary locale messages load asynchronously", async () => {
    const Noop = () => null;
    const LocaleProbe = React.memo(function LocaleProbe() {
      const { locale } = useGallery();
      const messages = getSiteMessages(locale);
      return React.createElement(
        "output",
        { "data-testid": "async-locale-nav" },
        messages.nav.components
      );
    });

    const stubPages: AppRoutePages = {
      OverviewPage: Noop,
      ComponentsPage: Noop,
      PatternsPage: Noop,
      SystemPage: Noop,
      AboutPage: LocaleProbe,
      AiPage: Noop,
      ShowcasePage: Noop,
      ComparisonsPage: Noop,
    };

    const history = createMemoryHistory({
      initialEntries: ["/ko/about"],
    });
    const router = createAppRouter({
      history,
      eagerPages: stubPages,
      isServer: false,
    });
    await router.load();

    const { getByTestId } = render(React.createElement(RouterProvider, { router }));
    try {
      await waitFor(() => {
        expect(getByTestId("async-locale-nav").textContent).toBe("컴포넌트");
      });
    } finally {
      cleanup();
    }
  });

  it("loads native site messages across all 10 active locales, blocks prototype lookups, and reports localization coverage accurately", async () => {
    await preloadAllSiteMessages();

    for (const code of ACTIVE_SITE_LOCALES) {
      const msg = getSiteMessages(code);
      expect(msg.nav.home.length).toBeGreaterThan(0);
      expect(msg.nav.components.length).toBeGreaterThan(0);
      expect(msg.about.heading.length).toBeGreaterThan(0);
      expect(msg.languageSwitcher.panelTitle.length).toBeGreaterThan(0);
    }

    expect(getSiteMessages("ja").nav.home).toBe("ホーム");
    expect(getSiteMessages("zh-tw").nav.components).toBe("元件");
    expect(getSiteMessages("ko").nav.components).toBe("컴포넌트");
    expect(getSiteMessages("fr").nav.home).toBe("Accueil");
    expect(getSiteMessages("de").nav.components).toBe("Komponenten");
    expect(getSiteMessages("es").nav.home).toBe("Inicio");
    expect(getSiteMessages("pt").nav.home).toBe("Início");
    expect(getSiteMessages("ar").nav.components).toBe("المكوّنات");
    expect(getSiteMessages("it").nav.home).toBe("Home");

    // Prototype-chain safety: never return Object.prototype / Function constructor
    expect(getSiteMessages("constructor").nav.home).toBe("Home");
    expect(getSiteMessages("__proto__").nav.home).toBe("Home");
    expect(getSiteMessages("toString").nav.home).toBe("Home");
    registerSiteMessages("__proto__", getSiteMessages("zh"));
    registerSiteMessages("constructor", getSiteMessages("zh"));
    expect(({} as { nav?: unknown }).nav).toBeUndefined();
    expect(pickLocalized("constructor", { en: "Safe" })).toBe("Safe");
    expect(pickLocalized("__proto__", { en: "Safe" })).toBe("Safe");

    expect(isChineseLocale("zh")).toBe(true);
    expect(isChineseLocale("zh-tw")).toBe(true);
    expect(isChineseLocale("ja")).toBe(false);

    expect(pickLocalized("ar", { en: "Links", zh: "链接", ar: "الروابط" })).toBe("الروابط");
    expect(pickLocalized("ko", { en: "Tokens", zh: "变量" })).toBe("Tokens");
    expect(pickLocalized("zh-tw", { en: "Tokens", zh: "变量" })).toBe("变量");

    for (const code of ACTIVE_SITE_LOCALES) {
      for (const bucket of [
        "home",
        "components",
        "patterns",
        "system",
        "ai",
        "showcase",
        "comparisons",
        "about",
        "other",
      ] as const) {
        expect(hasFullPageLocalization(code, bucket)).toBe(true);
      }
    }
  });

  it("redirects ?lang= and mixed-case /zh-TW routes while preserving query params and #hash", async () => {
    const Noop = () => null;
    const stubPages: AppRoutePages = {
      OverviewPage: Noop,
      ComponentsPage: Noop,
      PatternsPage: Noop,
      SystemPage: Noop,
      AboutPage: Noop,
      AiPage: Noop,
      ShowcasePage: Noop,
      ComparisonsPage: Noop,
    };

    const langHistory = createMemoryHistory({
      initialEntries: ["/components/button?lang=ZH&mode=dark&accent=cobalt#api"],
    });
    const langRouter = createAppRouter({
      history: langHistory,
      eagerPages: stubPages,
      isServer: false,
    });
    await langRouter.load();
    expect(langRouter.state.location.pathname).toBe("/zh/components/button");
    expect(langRouter.state.location.searchStr).toContain("mode=dark");
    expect(langRouter.state.location.searchStr).toContain("accent=cobalt");
    expect(langRouter.state.location.searchStr).not.toContain("lang=");
    expect(langRouter.state.location.hash).toBe("api");

    const caseHistory = createMemoryHistory({
      initialEntries: ["/zh-TW/about?mode=dark#links"],
    });
    const caseRouter = createAppRouter({
      history: caseHistory,
      eagerPages: stubPages,
      isServer: false,
    });
    await caseRouter.load();
    expect(caseRouter.state.location.pathname).toBe("/zh-tw/about");
    expect(caseRouter.state.location.searchStr).toContain("mode=dark");
    expect(caseRouter.state.location.hash).toBe("links");

    const skillHistory = createMemoryHistory({
      initialEntries: ["/zh/skill"],
    });
    const skillRouter = createAppRouter({
      history: skillHistory,
      eagerPages: stubPages,
      isServer: false,
    });
    await skillRouter.load();
    expect(skillRouter.state.location.pathname).toBe("/zh/ai");
  });
});
