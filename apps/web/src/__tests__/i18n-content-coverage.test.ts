// @vitest-environment happy-dom
import { existsSync } from "node:fs";
import { cleanup, render, waitFor } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it } from "vitest";
import {
  CONTENT_SECTIONS,
  ContentLocaleProvider,
  EXTRA_CONTENT_LOCALES,
  ensureContentLocale,
  getLoadedContentDictionary,
  interpolateCopy,
  listAvailableContentPairs,
  makeDisambiguatedKey,
  needsContentLocale,
  registerContentDictionary,
  resolveLocaleCopy,
  resolveLocaleKey,
  useLocaleCopy,
  useLocaleKeyCopy,
} from "@/lib/i18n";
import {
  DEFAULT_CATALOG_DIR,
  loadSectionCatalog,
  verifyDictionaryAgainstCatalog,
  verifyLocaleSection,
} from "../../../../scripts/i18n-verify";

describe("Content localization engine (zero-overhead en/zh + lazy section chunks)", () => {
  it("short-circuits en and zh with zero dynamic loading and interpolates {vars} safely", async () => {
    expect(needsContentLocale("en")).toBe(false);
    expect(needsContentLocale("zh")).toBe(false);
    expect(needsContentLocale("zh-CN")).toBe(false);
    for (const loc of EXTRA_CONTENT_LOCALES) {
      expect(needsContentLocale(loc)).toBe(true);
    }

    expect(await ensureContentLocale("en", "home")).toBeUndefined();
    expect(await ensureContentLocale("zh", "home")).toBeUndefined();

    expect(
      resolveLocaleCopy("en", "system-meta", "搜索 {count} 项规范", "Search {count} topics", {
        count: 40,
      })
    ).toBe("Search 40 topics");
    expect(
      resolveLocaleCopy("zh", "system-meta", "搜索 {count} 项规范", "Search {count} topics", {
        count: 40,
      })
    ).toBe("搜索 40 项规范");

    // Prototype-chain safety & untouched unknown placeholders
    expect(interpolateCopy("Hello {toString} {missing} {name}", { name: "Tone" })).toBe(
      "Hello {toString} {missing} Tone"
    );
  });

  it("prioritizes disambiguated `${en}\\u0000${zh}` keys over plain `en` keys and respects script fallbacks", () => {
    registerContentDictionary("ja", "system-meta", {
      Foundations: "基盤",
      [makeDisambiguatedKey("Foundations", "视觉基础")]: "ビジュアル基盤",
      "Search {length} topics…": "{length} 件の仕様を検索…",
    });

    // Homonym disambiguation hit
    expect(resolveLocaleCopy("ja", "system-meta", "视觉基础", "Foundations")).toBe(
      "ビジュアル基盤"
    );
    // Plain `en` key hit when `zh` differs
    expect(resolveLocaleCopy("ja", "system-meta", "基础", "Foundations")).toBe("基盤");
    // Interpolation on translated value
    expect(
      resolveLocaleCopy("ja", "system-meta", "搜索 {length} 项规范…", "Search {length} topics…", {
        length: 40,
      })
    ).toBe("40 件の仕様を検索…");

    // Unregistered fallback: zh-tw -> zh, non-Chinese -> en
    expect(resolveLocaleCopy("zh-tw", "ai", "中文回退", "English fallback")).toBe("中文回退");
    expect(resolveLocaleCopy("ko", "ai", "中文回退", "English fallback")).toBe("English fallback");
  });

  it("re-renders useLocaleCopy consumers automatically when a dictionary registers asynchronously", async () => {
    function Probe() {
      const t = useLocaleCopy("comparisons");
      return React.createElement(
        "output",
        { "data-testid": "content-copy" },
        t("对比 {count} 个体系", "Compare {count} systems", { count: 5 })
      );
    }

    const { getByTestId } = render(
      React.createElement(ContentLocaleProvider, { locale: "fr" }, React.createElement(Probe))
    );

    try {
      expect(getByTestId("content-copy").textContent).toBe("Compare 5 systems");

      registerContentDictionary("fr", "comparisons", {
        "Compare {count} systems": "Comparer {count} systèmes",
      });

      await waitFor(() => {
        expect(getByTestId("content-copy").textContent).toBe("Comparer 5 systèmes");
      });
    } finally {
      cleanup();
    }
  });

  it("resolves short-ID schema keys cleanly across en, zh, and extra locales", async () => {
    const base = {
      "u.title": { zh: "横向对比 {n} 项", en: "Compare {n} tracks" },
      "s.brand": { zh: "**Tone UI**", en: "**Tone UI**" },
    } as const;

    expect(
      resolveLocaleKey("en", "comparisons", "u.title", base["u.title"].zh, base["u.title"].en, {
        n: 2,
      })
    ).toBe("Compare 2 tracks");
    expect(
      resolveLocaleKey("zh", "comparisons", "u.title", base["u.title"].zh, base["u.title"].en, {
        n: 2,
      })
    ).toBe("横向对比 2 项");

    function ShortIdProbe() {
      const t = useLocaleKeyCopy("comparisons", base);
      return React.createElement(
        "output",
        { "data-testid": "short-id-copy" },
        `${t("u.title", { n: 2 })} | ${t("s.brand")}`
      );
    }

    registerContentDictionary("de", "comparisons", {
      "u.title": "{n} Bereiche vergleichen",
    });

    const { getByTestId } = render(
      React.createElement(
        ContentLocaleProvider,
        { locale: "de" },
        React.createElement(ShortIdProbe)
      )
    );
    try {
      expect(getByTestId("short-id-copy").textContent).toBe("2 Bereiche vergleichen | **Tone UI**");
    } finally {
      cleanup();
    }
  });
});

describe("Content localization catalog coverage & quality gates", () => {
  const availablePairs = listAvailableContentPairs();
  const hasExtractedCatalogs = existsSync(DEFAULT_CATALOG_DIR);

  it("discovers all 8x16 (128) lazy content dictionary chunks via Vite glob", () => {
    expect(availablePairs).toHaveLength(EXTRA_CONTENT_LOCALES.length * CONTENT_SECTIONS.length);
  });

  it.runIf(hasExtractedCatalogs)(
    "validates zh-tw Mainland blocklist and placeholder mismatch detection rules",
    () => {
      const sampleCatalog = loadSectionCatalog("system-meta");
      const firstInterpolated = sampleCatalog.entries.find((e) => e.placeholders.length > 0);
      expect(firstInterpolated).toBeDefined();

      const fakeDict: Record<string, string> = {};
      for (const entry of sampleCatalog.entries) {
        fakeDict[entry.disambiguatedKey] =
          entry === firstInterpolated ? "搜尋 {wrongVar} 規範…" : "組件默認值";
      }

      const result = verifyDictionaryAgainstCatalog(
        "zh-tw",
        "system-meta",
        sampleCatalog,
        fakeDict,
        "<synthetic>"
      );
      expect(result.ok).toBe(false);
      expect(result.placeholderMismatches.length).toBeGreaterThan(0);
      expect(result.zhTwViolations.some((v) => v.term === "組件")).toBe(true);
      expect(result.zhTwViolations.some((v) => v.term === "默認")).toBe(true);
    }
  );

  it.runIf(hasExtractedCatalogs)(
    "enforces 100% 8x16 (128-chunk) localization matrix completeness, placeholder parity, zh-tw redlines, and lazy chunk loading",
    async () => {
      const pairs = EXTRA_CONTENT_LOCALES.flatMap((locale) =>
        CONTENT_SECTIONS.map((section) => ({ locale, section }))
      );

      const results = await Promise.all(
        pairs.map(async ({ locale, section }) => {
          const [res] = await Promise.all([
            verifyLocaleSection(locale, section),
            ensureContentLocale(locale, section),
          ]);
          return {
            locale,
            section,
            res,
            loaded: Boolean(getLoadedContentDictionary(locale, section)),
          };
        })
      );

      const failures: string[] = [];
      for (const { locale, section, res, loaded } of results) {
        if (!res.ok || !loaded) {
          failures.push(
            `${locale}/${section}: exists=${res.fileExists} loaded=${loaded} covered=${res.coveredCount}/${res.totalExpected} missing=${res.missingKeys.length} empty=${res.emptyKeys.length} dup=${res.duplicateKeys.length} placeholders=${res.placeholderMismatches.length} zhTw=${res.zhTwViolations.length} untranslated=${res.untranslatedSuspects.length}`
          );
        }
      }

      expect(failures).toEqual([]);
    },
    30_000
  );
});
