import { describe, expect, it } from "vitest";
import { isStandalonePatternDetailPath } from "@/components/app-shell";
import { ORDERED_PATTERN_INDEX } from "@/components/docs/catalog-index";
import { renderStaticRoute } from "@/entry-prerender";
import { FORBIDDEN_SKELETON_MARKERS } from "../../../../scripts/prerender-static";

const ALL_PATTERN_SLUGS = ORDERED_PATTERN_INDEX.map((entry) => entry.slug);
const SUSPENSE_ABORT_MARKER = "does not support Suspense";

/** Mirrors `scripts/prerender-static.ts#renderRouteSettled` for inner React.lazy boundaries (e.g. streamdown). */
async function renderRouteSettled(pathname: string): Promise<string> {
  let html = await renderStaticRoute(pathname);
  for (let attempt = 0; attempt < 20; attempt++) {
    if (!html.includes(SUSPENSE_ABORT_MARKER)) break;
    await new Promise((done) => setTimeout(done, 50));
    html = await renderStaticRoute(pathname);
  }
  return html;
}

describe("Standalone /patterns gallery and pure full-page /patterns/$slug views", () => {
  it("classifies only valid pattern detail paths as standalone in isStandalonePatternDetailPath", () => {
    expect(ALL_PATTERN_SLUGS).toHaveLength(10);
    for (const slug of ALL_PATTERN_SLUGS) {
      expect(isStandalonePatternDetailPath(`/en/patterns/${slug}`)).toBe(true);
      expect(isStandalonePatternDetailPath(`/zh/patterns/${slug}`)).toBe(true);
      expect(isStandalonePatternDetailPath(`/ja/patterns/${slug}/`)).toBe(true);
      expect(isStandalonePatternDetailPath(`/patterns/${slug}`)).toBe(true);
    }

    for (const nonStandalone of [
      "/",
      "/en",
      "/en/patterns",
      "/zh/patterns",
      "/en/patterns/nonexistent-pattern",
      "/zh/patterns/nonexistent-pattern",
      "/en/patterns/button",
      "/en/components/auth-glass-block",
      "/en/components/button",
      "/en/patterns/auth-glass-block/extra",
    ]) {
      expect(
        isStandalonePatternDetailPath(nonStandalone),
        `expected ${nonStandalone} not to be standalone`
      ).toBe(false);
    }
  });

  it("renders /en/patterns and /zh/patterns as sidebar-free galleries with all 10 cards opening in a new tab", async () => {
    for (const [locale, expectedTitle, expectedHint] of [
      ["en", "Patterns", "(opens in a new tab)"],
      ["zh", "整页范例", "（新标签页打开）"],
    ] as const) {
      const html = await renderStaticRoute(`/${locale}/patterns`);

      // Keeps normal site header & footer
      expect(html).toContain("tone-vt-persist-header");
      expect(html).toContain("<footer");

      // Zero DocsShell sidebar or doc pagination
      expect(html).not.toContain('aria-label="Documentation"');
      expect(html).not.toContain('aria-label="文档目录"');
      expect(html).not.toContain('aria-label="Component pagination"');
      expect(html).not.toContain('aria-label="组件上下翻页"');
      expect(html).not.toContain("<aside");

      // Gallery heading & section
      expect(html).toContain('id="patterns-catalog"');
      expect(html).toContain(`>${expectedTitle}</h1>`);

      // All 10 pattern cards render with target="_blank" and rel="noopener noreferrer"
      const catalogStart = html.indexOf('id="patterns-catalog"');
      const catalogEnd = html.indexOf("</section>", catalogStart);
      expect(catalogStart).toBeGreaterThan(-1);
      expect(catalogEnd).toBeGreaterThan(catalogStart);
      const catalogHtml = html.slice(catalogStart, catalogEnd);

      const cardLinks = [...catalogHtml.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
      expect(cardLinks).toHaveLength(10);

      for (const slug of ALL_PATTERN_SLUGS) {
        const expectedHref = `href="/${locale}/patterns/${slug}"`;
        const linkTag = cardLinks.find((tag) => tag.includes(expectedHref));
        expect(linkTag, `missing card link ${expectedHref}`).toBeDefined();
        expect(linkTag).toContain('target="_blank"');
        expect(linkTag).toContain('rel="noopener noreferrer"');
        expect(linkTag).toContain(expectedHint);
      }
    }
  });

  it("renders all 10 /patterns/<valid-slug> pages as pure standalone full-page views (en & zh)", async () => {
    for (const locale of ["en", "zh"] as const) {
      for (const slug of ALL_PATTERN_SLUGS) {
        const route = `/${locale}/patterns/${slug}`;
        const html = await renderRouteSettled(route);

        // Real full live block markup with zero skeleton/suspense fallbacks
        expect(html.length, `${route} rendered suspiciously short HTML`).toBeGreaterThan(1000);
        for (const marker of FORBIDDEN_SKELETON_MARKERS) {
          expect(html, `${route} leaked skeleton marker ${marker}`).not.toContain(marker);
        }
        expect(html, `${route} leaked suspense abort`).not.toContain(SUSPENSE_ABORT_MARKER);
        expect(html, `${route} leaked standalone loading fallback`).not.toContain(
          'aria-label="Loading…"'
        );
        expect(html, `${route} leaked zh loading fallback`).not.toContain('aria-label="加载中…"');

        // Zero site header, site footer, DocsShell sidebar, API/install docs, or floating controls
        expect(html, `${route} must not render site header backdrop`).not.toContain(
          "site-header-backdrop"
        );
        expect(html, `${route} must not render site nav links`).not.toContain("data-nav-section=");
        expect(html, `${route} must not render site theme studio trigger`).not.toContain(
          "data-theme-studio-trigger"
        );
        expect(html, `${route} must not render site language switcher`).not.toContain(
          "data-lang-switcher-trigger"
        );
        expect(html, `${route} must not render site footer`).not.toContain("chendahuang.com");
        expect(html, `${route} must not render site footer links`).not.toContain(
          "/packs/tone/SKILL.md"
        );
        expect(html, `${route} must not render DocsShell sidebar`).not.toContain(
          'aria-label="Documentation"'
        );
        expect(html, `${route} must not render zh DocsShell sidebar`).not.toContain(
          'aria-label="文档目录"'
        );
        expect(html, `${route} must not render API/install doc sections`).not.toContain(
          'id="installation"'
        );
        expect(html, `${route} must not render API reference section`).not.toContain(
          'id="api-reference"'
        );
        expect(html, `${route} must not render floating back-to-patterns links`).not.toContain(
          `href="/${locale}/patterns"`
        );
        expect(html, `${route} must not render floating site nav links`).not.toContain(
          `href="/${locale}/components"`
        );

        // Semantic full-page landmarks: exactly one <main> and primary <h1>
        const mainOpenMatches = html.match(/<main\b/g) ?? [];
        const h1OpenMatches = html.match(/<h1\b/g) ?? [];
        expect(mainOpenMatches.length, `${route} must render exactly one <main>`).toBe(1);
        expect(h1OpenMatches.length, `${route} must render a primary <h1>`).toBeGreaterThanOrEqual(
          1
        );
      }
    }
  });

  it("renders /patterns/nonexistent-pattern with normal site navigation and 404 recovery links", async () => {
    for (const [locale, expectedHeading] of [
      ["en", "Pattern not found"],
      ["zh", "没有找到该场景"],
    ] as const) {
      const html = await renderStaticRoute(`/${locale}/patterns/nonexistent-pattern`);

      expect(html).toContain("tone-vt-persist-header");
      expect(html).toContain("<footer");
      expect(html).toContain("404");
      expect(html).toContain(expectedHeading);
      expect(html).toContain(`href="/${locale}/patterns"`);
      expect(html).toContain(`href="/${locale}/guidelines"`);
      expect(html).not.toContain('aria-label="Documentation"');
      expect(html).not.toContain('aria-label="文档目录"');
    }
  });
});
