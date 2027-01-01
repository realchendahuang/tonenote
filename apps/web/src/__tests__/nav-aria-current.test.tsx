import { describe, expect, it } from "vitest";
import { renderStaticRoute } from "@/entry-prerender";

function extractAriaCurrentLinks(html: string): Array<{
  href: string;
  section: string | null;
  tag: string;
}> {
  const matches = [...html.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)];
  return matches.map((m) => {
    const tag = m[0];
    const href = tag.match(/href="([^"]+)"/)?.[1] ?? "";
    const section = tag.match(/data-nav-section="([^"]+)"/)?.[1] ?? null;
    return { href, section, tag };
  });
}

describe("Navigation aria-current='page' scoping (zero leakage onto chrome/ancestors)", () => {
  it("marks only the primary Home nav link on /en (never header or footer logos)", async () => {
    const html = await renderStaticRoute("/en");
    const current = extractAriaCurrentLinks(html);
    expect(current).toHaveLength(1);
    expect(current[0]?.href).toBe("/en");
    expect(current[0]?.section).toBe("home");
  });

  it("marks only the primary AI nav link on /en/ai (never Home, logos, or footer links)", async () => {
    const html = await renderStaticRoute("/en/ai");
    const current = extractAriaCurrentLinks(html);
    expect(current).toHaveLength(1);
    expect(current[0]?.href).toBe("/en/ai");
    expect(current[0]?.section).toBe("ai");
  });

  it("does not leak aria-current='page' onto Home, logos, sidebar Introduction, or footer on /en/components/button", async () => {
    const html = await renderStaticRoute("/en/components/button");
    const current = extractAriaCurrentLinks(html);
    const hrefs = current.map((item) => item.href);

    expect(hrefs).not.toContain("/en");
    expect(current.filter((item) => item.href === "/en/components")).toHaveLength(1);
    expect(current.find((item) => item.href === "/en/components")?.section).toBe("components");
    expect(current.some((item) => item.href === "/en/components/button")).toBe(true);
    expect(current.length).toBeLessThanOrEqual(2);
  });

  it("does not leak aria-current='page' onto Home, logos, Overview, breadcrumbs, or footer on /en/guidelines/tokens", async () => {
    const html = await renderStaticRoute("/en/guidelines/tokens");
    const current = extractAriaCurrentLinks(html);
    const hrefs = current.map((item) => item.href);

    expect(hrefs).not.toContain("/en");
    expect(hrefs.some((href) => href.includes("#group-"))).toBe(false);
    expect(current.filter((item) => item.href === "/en/guidelines")).toHaveLength(1);
    expect(current.find((item) => item.href === "/en/guidelines")?.section).toBe("system");
    expect(current.some((item) => item.href === "/en/guidelines/tokens")).toBe(true);
    expect(current.length).toBeLessThanOrEqual(3);
  });

  it("marks only the primary Patterns nav link on /en/patterns and renders no site nav chrome on /en/patterns/auth-glass-block", async () => {
    const galleryHtml = await renderStaticRoute("/en/patterns");
    const galleryCurrent = extractAriaCurrentLinks(galleryHtml);
    expect(galleryCurrent).toHaveLength(1);
    expect(galleryCurrent[0]?.href).toBe("/en/patterns");
    expect(galleryCurrent[0]?.section).toBe("patterns");

    const standaloneHtml = await renderStaticRoute("/en/patterns/auth-glass-block");
    expect(standaloneHtml).not.toContain("tone-vt-persist-header");
    expect(standaloneHtml).not.toContain("data-nav-section=");
  });
});
