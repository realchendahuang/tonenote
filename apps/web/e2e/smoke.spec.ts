import { expect, test } from "@playwright/test";

test.describe("Tone UI live browser smoke & interaction checks", () => {
  test("loads home page, toggles command menu via keyboard, and navigates to Rich Text Editor docs", async ({
    page,
  }) => {
    await page.goto("/en", { waitUntil: "networkidle" });
    await expect(page).toHaveTitle(/Tone/i);
    await expect(page.getByRole("button", { name: /Search/i }).first()).toBeVisible();
    await expect(page.locator("[data-rail-index]")).toHaveCount(0);
    await expect(page.locator("#system-atlas")).toHaveCount(0);
    await expect(page.locator('main a[href="/en/guidelines"]').first()).toBeVisible();

    const modKey = process.platform === "darwin" ? "Meta+k" : "Control+k";
    await page.keyboard.press(modKey);
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");

    await page.goto("/en/components/rich-text-editor");
    await expect(page.getByRole("heading", { name: /Rich Text Editor/i })).toBeVisible();
    await expect(page.getByRole("toolbar")).toBeVisible();
  });

  test("navigates between /en/components, /en/patterns, and /en/components/sparkline docs", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 860 });
    await page.goto("/en/components", { waitUntil: "networkidle" });

    await expect(page.getByRole("heading", { name: "Components" })).toBeVisible();
    await expect(page.locator("#system-catalog article").first()).toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Component pagination" }).getByRole("link").first()
    ).toBeVisible();

    await page.getByRole("link", { name: "Patterns" }).first().click();
    await expect(page).toHaveURL(/\/en\/patterns/);
    await expect(page.getByRole("heading", { name: "Patterns" })).toBeVisible();
    await expect(page.locator('aside nav[aria-label="Documentation"]')).toHaveCount(0);
    const patternCards = page.locator("#patterns-catalog article a");
    await expect(patternCards).toHaveCount(10);
    const firstPatternCard = patternCards.first();
    await expect(firstPatternCard).toBeVisible();
    await expect(firstPatternCard).toHaveAttribute("target", "_blank");
    await expect(firstPatternCard).toHaveAttribute("rel", /noopener/);

    const [standalonePage] = await Promise.all([
      page.context().waitForEvent("page"),
      firstPatternCard.click(),
    ]);
    await standalonePage.waitForLoadState("networkidle");
    await expect(standalonePage).toHaveURL(/\/en\/patterns\/auth-glass-block$/);
    await expect(standalonePage.locator(".site-header-backdrop")).toHaveCount(0);
    await expect(standalonePage.locator("header [data-nav-section]")).toHaveCount(0);
    await expect(standalonePage.locator('a[href="https://chendahuang.com"]')).toHaveCount(0);
    await expect(standalonePage.locator('aside nav[aria-label="Documentation"]')).toHaveCount(0);
    await expect(standalonePage.locator("#installation")).toHaveCount(0);
    await expect(standalonePage.locator("#api-reference")).toHaveCount(0);
    await expect(standalonePage.locator("main")).toHaveCount(1);
    await expect(standalonePage.locator("h1").first()).toBeVisible();
    await standalonePage.close();

    await page.goto("/en/components/settings-workspace-block", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/en\/patterns\/settings-workspace-block$/);
    await expect(page.locator(".site-header-backdrop")).toHaveCount(0);
    await expect(page.locator("header [data-nav-section]")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();

    await page.goto("/en/patterns/nonexistent-pattern", { waitUntil: "networkidle" });
    await expect(page.locator(".site-header-backdrop")).toBeVisible();
    await expect(page.getByRole("heading", { name: /Pattern not found/i })).toBeVisible();

    await page.goto("/en/components/nonexistent-widget", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: /Component not found/i })).toBeVisible();

    await page.goto("/en/components/sparkline", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: /Sparkline/i }).first()).toBeVisible();
    const codeTab = page.getByRole("radio", { name: "Code" }).first();
    await expect(codeTab).toBeVisible();
    await codeTab.click();
    await expect(page.locator("pre code").first()).toBeVisible();
  });

  test("exposes unified Theme Studio in mobile menu and cross-group search in mobile system drawer", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/en", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator("#mobile-nav-drawer")).toBeVisible();

    const mobileStudioTrigger = page.locator("#mobile-nav-drawer [data-theme-studio-trigger]");
    await expect(mobileStudioTrigger).toBeVisible();
    await mobileStudioTrigger.click();

    const studioDialog = page.locator('[role="dialog"].tone-glass-floating').first();
    await expect(studioDialog).toBeVisible();
    await expect(studioDialog).toHaveAttribute("data-tone-studio-isolated", "true");
    await expect(studioDialog.locator("[data-theme-presets-trigger]")).toBeVisible();
    await expect(studioDialog.locator("[data-theme-copy-trigger]")).toBeVisible();
    await studioDialog.getByRole("tab", { name: "Typography" }).click();
    await expect(studioDialog.locator("[data-font-preset]").first()).toBeVisible();
    await expect(studioDialog.locator("[data-tone-font-size-slider]")).toBeVisible();
    await studioDialog.getByRole("tab", { name: "Shape" }).click();
    await expect(studioDialog.locator("[data-radius-preset]").first()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(studioDialog).toBeHidden();

    // Mobile guidelines drawer top search filters across collapsed groups
    await page.goto("/zh/guidelines/tokens", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "打开规范目录" }).click();
    const sysDrawer = page.locator("#system-mobile-drawer");
    await expect(sysDrawer).toBeVisible();

    const searchInput = sysDrawer.locator("[data-system-search-input]");
    await expect(searchInput).toBeVisible();
    await searchInput.fill("charting");
    const chartingLink = sysDrawer.locator('a[href$="/zh/guidelines/charting"]');
    await expect(chartingLink).toBeVisible();
    await chartingLink.click();
    await expect(page).toHaveURL(/\/zh\/guidelines\/charting/);
  });

  test("preserves hash anchor scroll position on /guidelines and /guidelines/tokens and keeps zh-tw shell Chinese", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    await page.goto("/en/guidelines/tokens#token-chain", { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    const tokenHashState = await page.evaluate(() => ({
      hash: window.location.hash,
      scrollY: window.scrollY,
    }));
    expect(tokenHashState.hash).toBe("#token-chain");
    expect(tokenHashState.scrollY).toBeGreaterThan(80);

    await page.goto("/en/guidelines#group-resilience", { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    const overviewHashState = await page.evaluate(() => ({
      hash: window.location.hash,
      scrollY: window.scrollY,
    }));
    expect(overviewHashState.hash).toBe("#group-resilience");
    expect(overviewHashState.scrollY).toBeGreaterThan(80);

    // Legacy /en/system renders 404 without redirecting
    await page.goto("/en/system", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/en\/system$/);
    await expect(page.locator("#root")).toContainText("404");

    // zh-tw guidelines shell stays Traditional Chinese (zero English fallback leak in sidebar/pager)
    await page.goto("/zh-tw/guidelines/tokens", { waitUntil: "networkidle" });
    const sidebarNav = page.locator('aside nav[aria-label="設計規範目錄"]');
    await expect(sidebarNav).toBeVisible();
    await expect(sidebarNav).toContainText("總覽");
    await expect(page.locator('main nav[aria-label="上下翻頁"]')).toContainText("下一篇");
  });

  test("redirects /en/skill to /en/ai, renders /en/showcase cards, and /ar RTL layout", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 860 });

    await page.goto("/en/skill", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/en\/ai$/);
    await expect(page.getByRole("heading", { level: 1, name: "For AI" })).toBeVisible();

    // Legacy ?tab=genui links land cleanly on the prompts view with no Playground tab
    await page.goto("/en/ai?tab=genui", { waitUntil: "networkidle" });
    await expect(page.locator("#ai-flagship-heading")).toBeVisible();
    await expect(page.getByRole("radio", { name: "Playground" })).toHaveCount(0);

    await page.goto("/en/showcase", { waitUntil: "networkidle" });
    await expect(page.locator("main a[target='_blank']").first()).toBeVisible();

    await page.goto("/ar", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("header.tone-vt-persist-header")).toContainText("المكوّنات");
  });
});
