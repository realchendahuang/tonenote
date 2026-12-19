import { expect, test } from "@playwright/test";

test.describe("Tone UI live browser smoke & interaction checks", () => {
  test("loads home page, toggles command menu via keyboard, and navigates to Rich Text Editor docs", async ({
    page,
  }) => {
    await page.goto("/en", { waitUntil: "networkidle" });
    await expect(page).toHaveTitle(/Tone/i);
    await expect(page.getByRole("button", { name: /Search/i }).first()).toBeVisible();

    const modKey = process.platform === "darwin" ? "Meta+k" : "Control+k";
    await page.keyboard.press(modKey);
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");

    await page.goto("/en/components/rich-text-editor");
    await expect(page.getByRole("heading", { name: /Rich Text Editor/i })).toBeVisible();
    await expect(page.getByRole("toolbar")).toBeVisible();
  });

  test("interacts with DataPulseSpecimenTile and /en/components/sparkline docs", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 860 });
    await page.goto("/en/components", { waitUntil: "networkidle" });

    const tileHeading = page.getByText("Sparkline & Metrics").first();
    await expect(tileHeading).toBeVisible();

    const rangeControl = page.getByRole("radiogroup", { name: "Time range" }).first();
    await expect(rangeControl).toBeVisible();
    await expect(page.getByText("+2.4%").first()).toBeVisible();

    await rangeControl.getByRole("radio", { name: "30D" }).click();
    await expect(page.getByText("+8.1%").first()).toBeVisible();

    const sparklineSvg = page.getByRole("img", { name: "Metric trend" }).first();
    await expect(sparklineSvg).toBeVisible();
    const svgCheck = await sparklineSvg.evaluate((svg) => {
      const vb = svg.getAttribute("viewBox") || "";
      const paths = Array.from(svg.querySelectorAll("path")).map((p) => p.getAttribute("d") || "");
      return {
        viewBox: vb,
        hasPaths: paths.length > 0,
        hasNaN: paths.some((d) => /NaN/i.test(d)),
      };
    });
    expect(svgCheck.hasPaths).toBe(true);
    expect(svgCheck.hasNaN).toBe(false);

    // Hover midpoint of sparkline to trigger interactive crosshair, active dot & glass tooltip
    const box = await sparklineSvg.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
      // Vertical SVG <line> has x1 === x2 (0px width), so assert attachment + visible dot & tooltip
      await expect(sparklineSvg.locator("line")).toHaveCount(1);
      await expect(sparklineSvg.locator('circle[r="2.8"]')).toBeVisible();
      const sparklineTooltip = sparklineSvg.locator("..").locator(".tone-glass-floating").first();
      await expect(sparklineTooltip).toBeVisible();
      await expect(sparklineTooltip).toContainText(/%/);
    }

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
    await studioDialog.getByRole("radio", { name: "Typography" }).click();
    await expect(studioDialog.locator("[data-font-preset]").first()).toBeVisible();
    await expect(studioDialog.locator("[data-tone-font-size-slider]")).toBeVisible();
    await studioDialog.getByRole("radio", { name: "Shape" }).click();
    await expect(studioDialog.locator("[data-radius-preset]").first()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(studioDialog).toBeHidden();

    // Mobile system drawer top search filters across collapsed groups
    await page.goto("/zh/system/tokens", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "打开系统目录" }).click();
    const sysDrawer = page.locator("#system-mobile-drawer");
    await expect(sysDrawer).toBeVisible();

    const searchInput = sysDrawer.locator("[data-system-search-input]");
    await expect(searchInput).toBeVisible();
    await searchInput.fill("charting");
    const chartingLink = sysDrawer.locator('a[href$="/zh/system/charting"]');
    await expect(chartingLink).toBeVisible();
    await chartingLink.click();
    await expect(page).toHaveURL(/\/zh\/system\/charting/);
  });

  test("preserves hash anchor scroll position on /system and /system/tokens and keeps zh-tw shell Chinese", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    await page.goto("/en/system/tokens#token-chain", { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    const tokenHashState = await page.evaluate(() => ({
      hash: window.location.hash,
      scrollY: window.scrollY,
    }));
    expect(tokenHashState.hash).toBe("#token-chain");
    expect(tokenHashState.scrollY).toBeGreaterThan(80);

    await page.goto("/en/system#group-resilience", { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    const overviewHashState = await page.evaluate(() => ({
      hash: window.location.hash,
      scrollY: window.scrollY,
    }));
    expect(overviewHashState.hash).toBe("#group-resilience");
    expect(overviewHashState.scrollY).toBeGreaterThan(80);

    // zh-tw system shell stays Traditional Chinese (zero English fallback leak in sidebar/pager)
    await page.goto("/zh-tw/system/tokens", { waitUntil: "networkidle" });
    const sidebarNav = page.locator('aside nav[aria-label="設計系統目錄"]');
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

    await page.goto("/en/showcase", { waitUntil: "networkidle" });
    await expect(page.locator("main a[target='_blank']").first()).toBeVisible();

    await page.goto("/ar", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("header.tone-vt-persist-header")).toContainText("المكوّنات");
  });
});
