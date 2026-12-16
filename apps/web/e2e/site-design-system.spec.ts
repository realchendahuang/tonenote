import { expect, test } from "@playwright/test";

const CORE_ROUTES = [
  "/en",
  "/zh",
  "/en/components",
  "/en/components/button",
  "/zh/system",
  "/zh/system/tokens",
  "/zh/system/principles",
  "/en/ai",
  "/en/showcase",
  "/zh/showcase",
  "/en/comparisons",
  "/zh/comparisons",
  "/en/about",
] as const;

test.describe("Tone UI Official Website Live Design System Compliance", () => {
  test("core routes render with zero console/page errors and consume pure --tone-* tokens", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
    page.on("response", (res) => {
      if (res.status() >= 400) {
        errors.push(`http ${res.status()}: ${res.url()}`);
      }
    });
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
    });

    for (const route of CORE_ROUTES) {
      await page.goto(route, { waitUntil: "networkidle" });
      const audit = await page.evaluate(() => {
        const htmlStyle = getComputedStyle(document.documentElement);
        const header = document.querySelector("header");
        const headerStyle = header ? getComputedStyle(header) : null;
        const backdrop = header?.querySelector<HTMLElement>(":scope > div[aria-hidden='true']");
        const backdropStyle = backdrop ? getComputedStyle(backdrop) : null;
        return {
          toneBg: htmlStyle.getPropertyValue("--tone-bg").trim(),
          siteBg: htmlStyle.getPropertyValue("--site-bg").trim(),
          headerPosition: headerStyle?.position,
          headerZIndex: headerStyle?.zIndex,
          backdropPosition: backdropStyle?.position,
        };
      });

      expect(audit.toneBg, `${route}: --tone-bg must resolve`).toBeTruthy();
      expect(audit.siteBg, `${route}: legacy --site-bg must not exist`).toBe("");
      expect(audit.headerPosition, `${route}: header must remain sticky`).toBe("sticky");
      expect(audit.headerZIndex, `${route}: header must use --tone-z-header (30)`).toBe("30");
      expect(audit.backdropPosition, `${route}: glass backdrop must stay absolute`).toBe(
        "absolute"
      );
    }

    expect(errors).toEqual([]);
  });

  test("enforces Scrollbar Discipline on /system and /components sidebars and code blocks", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.goto("/zh/system", { waitUntil: "networkidle" });
    const systemSidebarNav = page.locator("aside nav[aria-label='设计系统目录']");
    await expect(systemSidebarNav).toBeVisible();
    const systemScrollbar = await systemSidebarNav.evaluate((el) => ({
      className: el.className,
      scrollbarWidth: getComputedStyle(el).scrollbarWidth,
    }));
    expect(systemScrollbar.className).toContain("tone-no-scrollbar");
    expect(systemScrollbar.scrollbarWidth).toBe("none");

    await page.goto("/en/components/button", { waitUntil: "networkidle" });
    const docsSidebarNav = page.locator("aside nav[aria-label='Documentation']");
    await expect(docsSidebarNav).toBeVisible();
    const docsScrollbar = await docsSidebarNav.evaluate((el) => ({
      className: el.className,
      scrollbarWidth: getComputedStyle(el).scrollbarWidth,
    }));
    expect(docsScrollbar.className).toContain("tone-no-scrollbar");
    expect(docsScrollbar.scrollbarWidth).toBe("none");

    await page.getByRole("radio", { name: "Code" }).click();
    const codePre = page.locator("#preview pre");
    await expect(codePre).toBeVisible();
    const codeScrollbar = await codePre.evaluate((el) => ({
      className: el.className,
      scrollbarWidth: getComputedStyle(el).scrollbarWidth,
    }));
    expect(codeScrollbar.className).toContain("tone-scrollbar");
    expect(codeScrollbar.scrollbarWidth).toBe("thin");
  });

  test("Theme Studio and Font Studio open from separate header buttons, render authentic self-styled single-column font rows, and close via Escape", async ({
    page,
  }) => {
    await page.goto("/en", { waitUntil: "networkidle" });

    // Header exposes two distinct, non-overlapping buttons for Font and Color studios
    const fontTrigger = page.locator("[data-font-studio-trigger]");
    const colorTrigger = page.locator("[data-theme-studio-trigger]");
    await expect(fontTrigger).toBeVisible();
    await expect(colorTrigger).toBeVisible();
    const triggerCheck = await page.evaluate(() => {
      const f = document.querySelector("[data-font-studio-trigger]");
      const c = document.querySelector("[data-theme-studio-trigger]");
      if (!f || !c) return null;
      const fr = f.getBoundingClientRect();
      const cr = c.getBoundingClientRect();
      return {
        distinctSvg: f.innerHTML !== c.innerHTML,
        nonOverlapping: fr.right <= cr.left + 0.5,
      };
    });
    expect(triggerCheck?.distinctSvg).toBe(true);
    expect(triggerCheck?.nonOverlapping).toBe(true);

    const beforeAccent = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--tone-accent").trim()
    );

    await colorTrigger.click();
    const studioDialog = page.getByRole("dialog", { name: "Theme Studio" });
    await expect(studioDialog).toBeVisible();

    const studioZ = await studioDialog.evaluate((el) => Number(getComputedStyle(el).zIndex));
    expect(studioZ).toBeGreaterThanOrEqual(60);

    // Click a non-default accent swatch inside Color Studio
    const cobaltBtn = studioDialog.getByRole("button", { name: /Blue|Cobalt|Indigo/i }).first();
    await cobaltBtn.click();

    const afterAccent = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--tone-accent").trim()
    );
    expect(afterAccent).not.toBe(beforeAccent);

    await page.keyboard.press("Escape");
    await expect(studioDialog).not.toBeVisible();
    await expect(colorTrigger).toBeFocused();

    // Open dedicated Font Studio from the separate header Font button
    await fontTrigger.click();
    const fontDialog = page.getByRole("dialog", { name: "Typography" });
    await expect(fontDialog).toBeVisible();
    await expect(studioDialog).not.toBeVisible();

    // Verify all 4 font options stack 1-per-row, render in their own typeface, and preload stylesheets
    const fontAudit = await fontDialog.evaluate((dialog) => {
      const buttons = Array.from(dialog.querySelectorAll<HTMLButtonElement>("[data-font-preset]"));
      const rows = buttons.map((btn) => {
        const r = btn.getBoundingClientRect();
        return {
          id: btn.dataset.fontPreset ?? "",
          top: Math.round(r.top),
          left: Math.round(r.left),
          width: Math.round(r.width),
          fontFamily: getComputedStyle(btn).fontFamily,
          lineCount: btn.querySelectorAll("span.truncate").length,
        };
      });
      const loadedSheets = Array.from(
        document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')
      ).map((l) => l.getAttribute("href") ?? "");
      return { rows, loadedSheets };
    });

    expect(fontAudit.rows.map((r) => r.id)).toEqual(["misans", "harmony", "oppo", "system"]);
    for (let i = 1; i < fontAudit.rows.length; i++) {
      expect(fontAudit.rows[i]!.top).toBeGreaterThan(fontAudit.rows[i - 1]!.top + 24);
      expect(Math.abs(fontAudit.rows[i]!.left - fontAudit.rows[0]!.left)).toBeLessThanOrEqual(1);
    }
    expect(fontAudit.rows[0]!.fontFamily).toContain("Tone CJK Sans");
    expect(fontAudit.rows[0]!.fontFamily).toContain("Tone Specimen MiSans");
    expect(fontAudit.rows[1]!.fontFamily).toContain("Tone CJK Harmony");
    expect(fontAudit.rows[1]!.fontFamily).toContain("Tone Specimen Harmony");
    expect(fontAudit.rows[2]!.fontFamily).toContain("Tone CJK OPPO");
    expect(fontAudit.rows[2]!.fontFamily).toContain("Tone Specimen OPPO");
    expect(fontAudit.rows[3]!.fontFamily).toContain("PingFang SC");
    expect(fontAudit.rows[3]!.fontFamily).not.toContain("Tone CJK");
    expect(fontAudit.loadedSheets).toContain("/fonts/tone-fonts-cjk-misans.css");
    expect(fontAudit.loadedSheets).toContain("/fonts/tone-fonts-cjk-harmony.css");
    expect(fontAudit.loadedSheets).toContain("/fonts/tone-fonts-cjk-oppo.css");
    expect(fontAudit.loadedSheets).toContain("/fonts/tone-fonts-specimen-latin.css");

    // Switch curated typography preset inside Font Studio (HarmonyOS -> Reset font without losing accent)
    const harmonyBtn = fontDialog.getByRole("button", { name: /HarmonyOS/i });
    await harmonyBtn.click();
    await expect(harmonyBtn).toHaveAttribute("aria-pressed", "true");
    const harmonyFont = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--tone-font-sans").trim()
    );
    expect(harmonyFont).toContain("Tone CJK Harmony");

    await fontDialog.getByRole("button", { name: "Reset font" }).click();
    const resetState = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      return {
        font: cs.getPropertyValue("--tone-font-sans").trim(),
        accent: cs.getPropertyValue("--tone-accent").trim(),
      };
    });
    expect(resetState.font).toContain("Tone CJK Sans");
    expect(resetState.accent).toBe(afterAccent);

    await page.keyboard.press("Escape");
    await expect(fontDialog).not.toBeVisible();
    await expect(fontTrigger).toBeFocused();
  });

  test("custom canvas/accent preserves @media print white-paper, prefers-contrast:more escalation, and slate popover/input tokens", async ({
    page,
  }) => {
    await page.goto("/en/components/button", { waitUntil: "networkidle" });

    // Pick Slate canvas + Blue/Cobalt accent, then switch to Dark mode
    await page.locator("[data-theme-studio-trigger]").click();
    const studioDialog = page.getByRole("dialog", { name: "Theme Studio" });
    await studioDialog.getByRole("button", { name: /Slate/i }).click();
    await studioDialog
      .getByRole("button", { name: /Blue|Cobalt/i })
      .first()
      .click();
    await page.keyboard.press("Escape");

    await page.getByRole("button", { name: "Switch to dark mode" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-tone-mode", "dark");

    // 1. Slate dark mode updates --tone-bg-popover, --tone-bg-input, --tone-border-control & --tone-glass-bar-bg (1:1 with deriveToneOklchTheme)
    const slateTokens = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      return {
        bg: cs.getPropertyValue("--tone-bg").trim(),
        popover: cs.getPropertyValue("--tone-bg-popover").trim(),
        input: cs.getPropertyValue("--tone-bg-input").trim(),
        borderControl: cs.getPropertyValue("--tone-border-control").trim(),
        glassBarBg: cs.getPropertyValue("--tone-glass-bar-bg").trim(),
        inlineStyles: document.documentElement.style.length,
        themeColor: document.querySelector('meta[name="theme-color"]')?.getAttribute("content"),
      };
    });
    expect(slateTokens.bg).toBe("#0d1117");
    expect(slateTokens.popover).toBe("#1b2230");
    expect(slateTokens.input).toBe("#111620");
    expect(slateTokens.borderControl).toBe("#627187");
    expect(slateTokens.glassBarBg).toBe("rgba(13, 17, 23, 0.82)");
    expect(slateTokens.inlineStyles).toBe(0);
    expect(slateTokens.themeColor).toBe("#0d1117");

    // 2. @media print MUST still switch to white paper & pure black ink even with customized dark theme
    await page.emulateMedia({ media: "print" });
    const printCustom = await page.evaluate(() => {
      const htmlCs = getComputedStyle(document.documentElement);
      const bodyCs = getComputedStyle(document.body);
      return {
        toneBg: htmlCs.getPropertyValue("--tone-bg").trim(),
        toneInk: htmlCs.getPropertyValue("--tone-ink").trim(),
        bodyBg: bodyCs.backgroundColor,
        bodyColor: bodyCs.color,
      };
    });
    expect(printCustom.toneBg).toMatch(/^#(?:fff|ffffff)$/i);
    expect(printCustom.toneInk).toMatch(/^#(?:000|000000)$/i);
    expect(printCustom.bodyBg).toBe("rgb(255, 255, 255)");
    expect(printCustom.bodyColor).toBe("rgb(0, 0, 0)");
    await page.emulateMedia({ media: "screen" });

    // 3. prefers-contrast: more MUST still escalate inks & borders under customized dark theme
    await page.emulateMedia({ contrast: "more" });
    const highContrast = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      const backdrop = document.querySelector<HTMLElement>("header > div[aria-hidden='true']");
      return {
        ink: cs.getPropertyValue("--tone-ink").trim(),
        borderStrong: cs.getPropertyValue("--tone-border-strong").trim(),
        backdropShadow: backdrop ? getComputedStyle(backdrop).boxShadow : null,
      };
    });
    expect(highContrast.ink).toMatch(/^#(?:fff|ffffff)$/i);
    expect(highContrast.borderStrong).toMatch(
      /^rgba?\(255,\s*255,\s*255,\s*0?\.56\)$|^#ffffff8f$/i
    );
    expect(highContrast.backdropShadow).toBe("none");
  });

  test("scroll sidebars & mobile controls preserve unclipped focus rings, concentric segmented fit, and touch targets", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en/components", { waitUntil: "networkidle" });

    const desktopAudit = await page.evaluate(() => {
      const grp = document.querySelector<HTMLElement>(
        "[role='radiogroup'][aria-label='View mode']"
      );
      const btn = grp?.querySelector<HTMLElement>("button");
      const grpR = grp?.getBoundingClientRect();
      const btnR = btn?.getBoundingClientRect();
      const docsNav = document.querySelector<HTMLElement>("aside nav[aria-label='Documentation']");
      const docsStyle = docsNav ? getComputedStyle(docsNav) : null;
      return {
        btnFitsInsideGroup:
          Boolean(grpR && btnR) &&
          btnR!.height <= grpR!.height - 3.5 &&
          btnR!.top >= grpR!.top + 1.5 &&
          btnR!.bottom <= grpR!.bottom - 1.5,
        docsNavPadY: docsStyle
          ? [parseFloat(docsStyle.paddingTop), parseFloat(docsStyle.paddingBottom)]
          : [0, 0],
      };
    });
    expect(desktopAudit.btnFitsInsideGroup).toBe(true);
    expect(desktopAudit.docsNavPadY[0]).toBeGreaterThanOrEqual(4);
    expect(desktopAudit.docsNavPadY[1]).toBeGreaterThanOrEqual(4);

    await page.goto("/zh/system", { waitUntil: "networkidle" });
    const sysPadY = await page.evaluate(() => {
      const nav = document.querySelector<HTMLElement>("aside nav[aria-label='设计系统目录']");
      if (!nav) return [0, 0];
      const cs = getComputedStyle(nav);
      return [parseFloat(cs.paddingTop), parseFloat(cs.paddingBottom)];
    });
    expect(sysPadY[0]).toBeGreaterThanOrEqual(4);
    expect(sysPadY[1]).toBeGreaterThanOrEqual(4);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/en/components", { waitUntil: "networkidle" });
    const mobileMenuBtn = page.locator(
      'header.tone-vt-persist-header button[aria-controls="mobile-nav-drawer"]'
    );
    await expect(mobileMenuBtn).toBeVisible();
    const mobileAudit = await page.evaluate(() => {
      const visibleHeaderButtons = Array.from(
        document.querySelectorAll<HTMLElement>("header.tone-vt-persist-header button")
      ).filter((btn) => {
        const cs = getComputedStyle(btn);
        const rect = btn.getBoundingClientRect();
        return (
          cs.display !== "none" && cs.visibility !== "hidden" && rect.width > 0 && rect.height > 0
        );
      });
      const visibleTouchTargets = visibleHeaderButtons.map((btn) => {
        const rect = btn.getBoundingClientRect();
        return {
          label: btn.getAttribute("aria-label") ?? "",
          hasTouchTargetClass: btn.classList.contains("tone-touch-target"),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        };
      });
      const catStrip = document.querySelector<HTMLElement>("article .tone-no-scrollbar");
      const cs = catStrip ? getComputedStyle(catStrip) : null;
      return {
        visibleTouchTargets,
        catPadY: cs ? [parseFloat(cs.paddingTop), parseFloat(cs.paddingBottom)] : [0, 0],
      };
    });
    expect(mobileAudit.visibleTouchTargets.length).toBeGreaterThanOrEqual(1);
    for (const target of mobileAudit.visibleTouchTargets) {
      expect(target.hasTouchTargetClass, `${target.label} must carry .tone-touch-target`).toBe(
        true
      );
      expect(target.width, `${target.label} visible width`).toBeGreaterThanOrEqual(32);
      expect(target.height, `${target.label} visible height`).toBeGreaterThanOrEqual(32);
    }
    expect(mobileAudit.catPadY[0]).toBeGreaterThanOrEqual(4);
    expect(mobileAudit.catPadY[1]).toBeGreaterThanOrEqual(4);
  });

  test("mobile /zh/system sticky sub-bar & drawer adhere to z-index ladder and dialog a11y", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/zh/system/tokens", { waitUntil: "networkidle" });

    const trigger = page.getByRole("button", { name: "打开系统目录" });
    await expect(trigger).toBeVisible();

    const subBarStyle = await trigger.evaluate((el) => {
      const bar = el.closest(".tone-glass-bar");
      if (!bar) return null;
      const cs = getComputedStyle(bar);
      return { position: cs.position, zIndex: cs.zIndex };
    });
    expect(subBarStyle).toEqual({ position: "sticky", zIndex: "20" });

    await trigger.click();
    const drawer = page.getByRole("dialog", { name: "设计系统目录" });
    await expect(drawer).toBeVisible();
    const drawerZ = await drawer.evaluate((el) => Number(getComputedStyle(el).zIndex));
    expect(drawerZ).toBeGreaterThanOrEqual(50);

    await page.keyboard.press("Escape");
    await expect(drawer).not.toBeVisible();
  });

  test("print media hides navigation chrome via .tone-no-print and switches canvas to white paper", async ({
    page,
  }) => {
    await page.goto("/en/components/button", { waitUntil: "networkidle" });
    await page.emulateMedia({ media: "print" });

    const printAudit = await page.evaluate(() => {
      const header = document.querySelector("header");
      const sidebar = document.querySelector("aside");
      const htmlStyle = getComputedStyle(document.documentElement);
      return {
        headerDisplay: header ? getComputedStyle(header).display : null,
        sidebarDisplay: sidebar ? getComputedStyle(sidebar).display : null,
        toneBg: htmlStyle.getPropertyValue("--tone-bg").trim(),
      };
    });

    expect(printAudit.headerDisplay).toBe("none");
    expect(printAudit.sidebarDisplay).toBe("none");
    expect(printAudit.toneBg).toMatch(/^#(?:fff|ffffff)$/i);
  });

  test("toggles dark mode cleanly and degrades glass header under forced-colors", async ({
    page,
  }) => {
    await page.goto("/en/components/button", { waitUntil: "networkidle" });

    // Toggle dark mode via header button (wait for ViewTransition commit)
    await page.getByRole("button", { name: "Switch to dark mode" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-tone-mode", "dark");

    const darkState = await page.evaluate(() => ({
      toneBg: getComputedStyle(document.documentElement).getPropertyValue("--tone-bg").trim(),
      bodyBg: getComputedStyle(document.body).backgroundColor,
    }));
    expect(darkState.toneBg).toBe("#111110");
    expect(darkState.bodyBg).toBe("rgb(17, 17, 16)");

    // Emulate forced-colors: active -> header .tone-glass-bar must drop backdrop-filter without doubling borders
    await page.emulateMedia({ forcedColors: "active" });
    const forcedGlass = await page.evaluate(() => {
      const backdrop = document.querySelector<HTMLElement>("header > div[aria-hidden='true']");
      if (!backdrop) return null;
      const cs = getComputedStyle(backdrop);
      return {
        hasClass: backdrop.classList.contains("tone-glass-bar"),
        backdropFilter: cs.backdropFilter,
        borderTopWidth: cs.borderTopWidth,
      };
    });
    expect(forcedGlass).toEqual({
      hasClass: true,
      backdropFilter: "none",
      borderTopWidth: "0px",
    });
  });

  test("Theme Studio header icon buttons avoid desktop hit overlap and expand to 44px touch targets on coarse pointers", async ({
    page,
    browser,
  }) => {
    const headerLabels = ["Randomize (R)", "Copy shareable link", "Reset", "Close"] as const;

    // 1. Desktop (fine pointer): compact 26x26 buttons with zero bounding-box or ::after overlap
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/en?accent=cobalt", { waitUntil: "networkidle" });
    await page.locator("[data-theme-studio-trigger]").click();
    const desktopStudio = page.getByRole("dialog", { name: "Theme Studio" });
    await expect(desktopStudio).toBeVisible();
    await expect
      .poll(() => desktopStudio.evaluate((el) => getComputedStyle(el).transform))
      .toBe("none");

    const desktopMetrics = await desktopStudio.evaluate((dialog, labels) => {
      const rects = labels.map((label) => {
        const btn = dialog.querySelector<HTMLElement>(`button[aria-label="${label}"]`);
        if (!btn) return null;
        const r = btn.getBoundingClientRect();
        const afterContent = getComputedStyle(btn, "::after").content;
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return {
          label,
          left: r.left,
          right: r.right,
          width: r.width,
          height: r.height,
          hasAfterHitBox: afterContent !== "none" && afterContent !== "",
          hitOwnTarget: Boolean(hit && btn.contains(hit)),
        };
      });
      return rects;
    }, headerLabels);

    expect(desktopMetrics.every((m) => m !== null)).toBe(true);
    for (let i = 0; i < desktopMetrics.length; i++) {
      const cur = desktopMetrics[i]!;
      expect(cur.width, `${cur.label} desktop width`).toBeCloseTo(26, 0);
      expect(cur.height, `${cur.label} desktop height`).toBeCloseTo(26, 0);
      expect(cur.hasAfterHitBox, `${cur.label} must not attach overlapping ::after`).toBe(false);
      expect(cur.hitOwnTarget, `${cur.label} desktop center must hit itself`).toBe(true);
      if (i > 0) {
        const prev = desktopMetrics[i - 1]!;
        expect(
          prev.right,
          `${prev.label} must not overlap ${cur.label} on desktop`
        ).toBeLessThanOrEqual(cur.left + 0.1);
      }
    }

    // 2. Coarse pointer (touch device across 320px/360px/390px with Reset + collisionHint):
    // every header icon button expands to >= 44x44px with zero overlap, fits inside dialog, and keeps color name legible
    for (const width of [320, 360, 390] as const) {
      const touchContext = await browser.newContext({
        hasTouch: true,
        viewport: { width, height: 844 },
      });
      const touchPage = await touchContext.newPage();
      try {
        await touchPage.goto("/en?accent=apple-red&canvas=slate", { waitUntil: "networkidle" });
        await touchPage.locator('button[aria-controls="mobile-nav-drawer"]').tap();
        await touchPage.locator("#mobile-nav-drawer [data-theme-studio-trigger]").tap();
        const touchStudio = touchPage.getByRole("dialog", { name: "Theme Studio" });
        await expect(touchStudio).toBeVisible();
        await expect
          .poll(() => touchStudio.evaluate((el) => getComputedStyle(el).transform))
          .toBe("none");

        const touchAudit = await touchStudio.evaluate((dialog, labels) => {
          const dialogRect = dialog.getBoundingClientRect();
          const coarseMatches = window.matchMedia("(pointer: coarse)").matches;
          const nameEl = dialog.querySelector<HTMLElement>("span.truncate");
          const warnEl = dialog.querySelector<HTMLElement>('[aria-label*="Near danger"]');
          const rects = labels.map((label) => {
            const btn = dialog.querySelector<HTMLElement>(`button[aria-label="${label}"]`);
            if (!btn) return null;
            const r = btn.getBoundingClientRect();
            const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            return {
              label,
              left: r.left,
              right: r.right,
              width: r.width,
              height: r.height,
              fitsInsideDialog:
                r.left >= dialogRect.left - 0.5 && r.right <= dialogRect.right + 0.5,
              hitOwnTarget: Boolean(hit && btn.contains(hit)),
            };
          });
          return {
            coarseMatches,
            dialogFitsViewport: dialogRect.left >= 0 && dialogRect.right <= window.innerWidth + 0.5,
            nameText: nameEl?.textContent?.trim() ?? "",
            nameClientWidth: nameEl ? nameEl.clientWidth : 0,
            nameScrollWidth: nameEl ? nameEl.scrollWidth : 0,
            warnVisible: Boolean(warnEl && warnEl.getBoundingClientRect().width > 0),
            rects,
          };
        }, headerLabels);

        expect(touchAudit.coarseMatches, `width=${width}`).toBe(true);
        expect(touchAudit.dialogFitsViewport, `width=${width} dialog must fit viewport`).toBe(true);
        expect(touchAudit.warnVisible, `width=${width} collision icon visible`).toBe(true);
        expect(touchAudit.nameText, `width=${width} color name`).toBe("Red");
        expect(
          touchAudit.nameScrollWidth,
          `width=${width} color name must not be truncated`
        ).toBeLessThanOrEqual(touchAudit.nameClientWidth + 1);
        expect(touchAudit.rects.every((m) => m !== null)).toBe(true);
        for (let i = 0; i < touchAudit.rects.length; i++) {
          const cur = touchAudit.rects[i]!;
          expect(cur.width, `width=${width} ${cur.label} coarse width`).toBeGreaterThanOrEqual(44);
          expect(cur.height, `width=${width} ${cur.label} coarse height`).toBeGreaterThanOrEqual(
            44
          );
          expect(cur.fitsInsideDialog, `width=${width} ${cur.label} fits dialog`).toBe(true);
          expect(cur.hitOwnTarget, `width=${width} ${cur.label} center hits self`).toBe(true);
          if (i > 0) {
            const prev = touchAudit.rects[i - 1]!;
            expect(
              prev.right,
              `width=${width} ${prev.label} must not overlap ${cur.label}`
            ).toBeLessThanOrEqual(cur.left + 0.5);
          }
        }
      } finally {
        await touchContext.close();
      }
    }
  });

  test("Theme Studio Copy CSS matches live rendering 1:1 and preserves @media print & prefers-contrast:more in downstream apps", async ({
    browser,
    baseURL,
  }) => {
    const ctx = await browser.newContext({
      permissions: ["clipboard-read", "clipboard-write"],
      viewport: { width: 1280, height: 800 },
    });
    const page = await ctx.newPage();
    try {
      await page.goto(`${baseURL}/en?accent=cobalt&canvas=slate&mode=dark`, {
        waitUntil: "networkidle",
      });
      await page.locator("[data-theme-studio-trigger]").click();
      const studio = page.getByRole("dialog", { name: "Theme Studio" });
      await expect(studio).toBeVisible();
      await studio.getByRole("button", { name: "Copy CSS" }).click();

      const copiedCss = await page.evaluate(() => navigator.clipboard.readText());
      expect(copiedCss).toContain("--tone-bg-popover: #1b2230;");
      expect(copiedCss).toContain("--tone-bg-input: #111620;");
      expect(copiedCss).toContain("--tone-border-control: #627187;");
      expect(copiedCss).toContain("--tone-glass-bar-bg: rgba(13, 17, 23, 0.82);");

      // Custom canvas/accent Copy CLI must emit offline tone.mjs command (never ignored static query params)
      await studio.getByTitle("Copy shadcn CLI command").click();
      const customCli = await page.evaluate(() => navigator.clipboard.readText());
      expect(customCli).toContain("node ~/.agents/skills/tone-ui/scripts/tone.mjs theme");
      expect(customCli).toContain("--canvas slate");
      expect(customCli).toContain("--font misans");
      expect(customCli).toContain("--out src/styles/tone-theme-override.css");
      expect(customCli).not.toContain("/r/tone/theme.json?");

      // Static 6-preset (cobalt + sand + misans) Copy CLI must target pre-generated /r/tone/themes/cobalt.json
      await studio.getByRole("button", { name: /Sand/i }).click();
      await studio.getByTitle("Copy shadcn CLI command").click();
      const staticPresetCli = await page.evaluate(() => navigator.clipboard.readText());
      expect(staticPresetCli).toBe(
        'npx shadcn@latest add "https://tonenote.chendahuang.com/r/tone/themes/cobalt.json"'
      );

      // Font Studio Copy Font CLI must target /r/tone/fonts-<preset>.json
      await page.locator("[data-font-studio-trigger]").click();
      const fontStudio = page.getByRole("dialog", { name: "Typography" });
      await expect(fontStudio).toBeVisible();
      await fontStudio.getByRole("button", { name: /HarmonyOS/i }).click();
      await fontStudio.getByRole("button", { name: "Copy Font CLI" }).click();
      const fontCli = await page.evaluate(() => navigator.clipboard.readText());
      expect(fontCli).toBe(
        'npx shadcn@latest add "https://tonenote.chendahuang.com/r/tone/fonts-harmony.json"'
      );
      await fontStudio.getByRole("button", { name: "Reset font" }).click();
      await page.keyboard.press("Escape");

      // Restore slate canvas for live computed style parity check below
      await page.locator("[data-theme-studio-trigger]").click();
      await expect(studio).toBeVisible();
      await studio.getByRole("button", { name: /Slate/i }).click();
      await page.keyboard.press("Escape");

      // Compare every dark-mode declaration in copied CSS against live documentElement computed style
      const diffs = await page.evaluate((css) => {
        const cs = getComputedStyle(document.documentElement);
        const out: Array<{ key: string; copied: string; live: string }> = [];
        for (const block of css.matchAll(/\.dark[^{]*\{([\s\S]*?)\}/g)) {
          for (const decl of block[1]!.matchAll(/(--tone-[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
            const [, key, val] = decl;
            const live = cs.getPropertyValue(key!).trim();
            if (live !== val!.trim()) {
              out.push({ key: key!, copied: val!.trim(), live });
            }
          }
        }
        return out;
      }, copiedCss);
      expect(diffs).toEqual([]);

      // Simulate a downstream app importing tokens.css followed by copiedCss
      const tokensResp = await page.request.get(`${baseURL}/packs/tone/tokens.css`);
      expect(tokensResp.status()).toBe(200);
      const tokensCss = await tokensResp.text();

      const consumer = await ctx.newPage();
      await consumer.setContent(
        `<!doctype html><html class="dark" data-tone-mode="dark"><head><style>${tokensCss}</style><style>${copiedCss}</style></head><body>consumer</body></html>`
      );
      const screenTokens = await consumer.evaluate(() => {
        const cs = getComputedStyle(document.documentElement);
        return {
          bg: cs.getPropertyValue("--tone-bg").trim(),
          popover: cs.getPropertyValue("--tone-bg-popover").trim(),
          input: cs.getPropertyValue("--tone-bg-input").trim(),
          borderControl: cs.getPropertyValue("--tone-border-control").trim(),
          glassBarBg: cs.getPropertyValue("--tone-glass-bar-bg").trim(),
        };
      });
      expect(screenTokens).toEqual({
        bg: "#0d1117",
        popover: "#1b2230",
        input: "#111620",
        borderControl: "#627187",
        glassBarBg: "rgba(13, 17, 23, 0.82)",
      });

      await consumer.emulateMedia({ media: "print" });
      const printTokens = await consumer.evaluate(() => {
        const cs = getComputedStyle(document.documentElement);
        return {
          bg: cs.getPropertyValue("--tone-bg").trim(),
          ink: cs.getPropertyValue("--tone-ink").trim(),
        };
      });
      expect(printTokens).toEqual({ bg: "#ffffff", ink: "#000000" });

      await consumer.emulateMedia({ media: "screen", contrast: "more" });
      const contrastTokens = await consumer.evaluate(() => {
        const cs = getComputedStyle(document.documentElement);
        return {
          ink: cs.getPropertyValue("--tone-ink").trim(),
          borderStrong: cs.getPropertyValue("--tone-border-strong").trim(),
        };
      });
      expect(contrastTokens).toEqual({
        ink: "#ffffff",
        borderStrong: "rgba(255, 255, 255, 0.56)",
      });
    } finally {
      await ctx.close();
    }
  });

  test("Layering & Z-Index demo aligns with .tone-modal-scrim (zero blur) and isolates z=80 layers beneath sticky header", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/zh/system/layering", { waitUntil: "networkidle" });
    const scrim = page.locator(".tone-modal-scrim").first();
    await expect(scrim).toBeVisible();
    const scrimAudit = await scrim.evaluate((el) => {
      const cs = getComputedStyle(el);
      const stage = el.closest<HTMLElement>(".isolate") ?? el.parentElement;
      const tooltip = [...(stage?.querySelectorAll("button") ?? [])].find(
        (b) => getComputedStyle(b).zIndex === "80"
      );
      let headerWinsOverTooltip = false;
      if (stage && tooltip) {
        const r0 = tooltip.getBoundingClientRect();
        window.scrollBy(0, r0.top + r0.height / 2 - 32);
        const r = tooltip.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, 32);
        const header = document.querySelector("header");
        headerWinsOverTooltip = Boolean(header && hit && header.contains(hit));
      }
      return {
        backdropFilter: cs.backdropFilter,
        className: el.className,
        stageIsolation: stage ? getComputedStyle(stage).isolation : null,
        headerWinsOverTooltip,
      };
    });
    expect(scrimAudit.backdropFilter).toBe("none");
    expect(scrimAudit.className).not.toContain("backdrop-blur");
    expect(scrimAudit.stageIsolation).toBe("isolate");
    expect(scrimAudit.headerWinsOverTooltip).toBe(true);
  });

  test("mobile /en/ai keeps all interactive buttons & links inside 390px viewport and theme-init.js honors ?mode=dark", async ({
    page,
    context,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/en/ai", { waitUntil: "networkidle" });
    const clipped = await page.evaluate(() => {
      const vw = window.innerWidth;
      const out: string[] = [];
      for (const el of document.querySelectorAll("main button, main a")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (el.closest(".overflow-x-auto")) continue;
        if (r.right > vw + 1) {
          out.push(
            `${el.getAttribute("aria-label") || el.textContent?.trim()}: right=${Math.round(r.right)} > ${vw}`
          );
        }
      }
      return out;
    });
    expect(clipped).toEqual([]);

    // Pre-hydration theme-init.js must honor ?mode=dark even when localStorage is "light"
    await page.evaluate(() => window.localStorage.setItem("tone-ui-color-mode", "light"));
    const preHydrationPage = await context.newPage();
    try {
      // Abort entry script across both vite dev (`/src/main.tsx`) and production preview (`/assets/index-*.js`)
      await preHydrationPage.route(
        (url) => /\/src\/main\.tsx(?:\?|$)|\/assets\/index-[^/]+\.js(?:\?|$)/.test(url.pathname),
        (route) => route.abort()
      );
      await preHydrationPage.goto("/en?accent=cobalt&canvas=slate&mode=dark", {
        waitUntil: "domcontentloaded",
      });
      const preState = await preHydrationPage.evaluate(() => ({
        hasDarkClass: document.documentElement.classList.contains("dark"),
        dataToneMode: document.documentElement.getAttribute("data-tone-mode"),
        inlineStyleCount: document.documentElement.style.length,
        dynamicStyleText: document.getElementById("tone-dynamic-theme")?.textContent ?? "",
      }));
      expect({
        hasDarkClass: preState.hasDarkClass,
        dataToneMode: preState.dataToneMode,
        inlineStyleCount: preState.inlineStyleCount,
      }).toEqual({
        hasDarkClass: true,
        dataToneMode: "dark",
        inlineStyleCount: 0,
      });
      expect(preState.dynamicStyleText).toContain("--tone-accent:#0068c0;");
      expect(preState.dynamicStyleText).toContain("--tone-bg:#0d1117;");
    } finally {
      await preHydrationPage.close();
    }
  });

  test("Home Scene 03 (Typography) switches real specimen typeface visibly across all 4 presets in EN and ZH", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 860 });

    // 1. English homepage Scene 03 (Tone Type — 永和 1.0 + Aa 永 tiers)
    await page.goto("/#typography", { waitUntil: "networkidle" });
    const card = page.locator('[data-scene-card="typography"]');
    await card.scrollIntoViewIfNeeded();
    const headline = card.locator("[data-typography-specimen-headline]");
    await expect(headline).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    const enExpectations: Array<{
      id: string;
      button: RegExp;
      familyIncludes: string;
      loadedFace: string | null;
    }> = [
      {
        id: "misans",
        button: /MiSans VF/i,
        familyIncludes: "Tone Specimen MiSans",
        loadedFace: "Tone Specimen MiSans",
      },
      {
        id: "harmony",
        button: /HarmonyOS/i,
        familyIncludes: "Tone Specimen Harmony",
        loadedFace: "Tone Specimen Harmony",
      },
      {
        id: "oppo",
        button: /OPPO Sans/i,
        familyIncludes: "Tone Specimen OPPO",
        loadedFace: "Tone Specimen OPPO",
      },
      {
        id: "system",
        button: /System Native/i,
        familyIncludes: "PingFang SC",
        loadedFace: null,
      },
    ];

    const enShots = new Map<string, Buffer>();
    for (const item of enExpectations) {
      await card.getByRole("radio", { name: item.button }).click();
      await expect(headline).toHaveAttribute("data-font-preset", item.id);
      await page.evaluate(async (face) => {
        if (face) {
          await document.fonts.load(`600 48px "${face}"`, "Tone Type 1.0 Aa");
        }
        await document.fonts.ready;
      }, item.loadedFace);

      const audit = await card.evaluate((el) => {
        const h = el.querySelector<HTMLElement>("[data-typography-specimen-headline]")!;
        const tier = el.querySelector<HTMLElement>('[data-typography-specimen-tier="400"]')!;
        const loadedFaces = Array.from(document.fonts)
          .filter((f) => f.status === "loaded")
          .map((f) => f.family.replace(/^["']|["']$/g, ""));
        return {
          headlineFamily: getComputedStyle(h).fontFamily,
          tierFamily: getComputedStyle(tier).fontFamily,
          scrollWidth: h.scrollWidth,
          clientWidth: h.clientWidth,
          loadedFaces,
        };
      });

      expect(audit.headlineFamily).toContain(item.familyIncludes);
      expect(audit.tierFamily).toContain(item.familyIncludes);
      if (item.loadedFace) {
        expect(audit.loadedFaces).toContain(item.loadedFace);
      } else {
        expect(audit.headlineFamily).not.toContain("Tone Specimen");
      }
      expect(audit.scrollWidth).toBeLessThanOrEqual(audit.clientWidth + 2);
      enShots.set(item.id, await headline.screenshot());
    }

    // Confirm real pixel-level glyph changes between presets (not frozen on Instrument Sans)
    expect(Buffer.compare(enShots.get("misans")!, enShots.get("harmony")!)).not.toBe(0);
    expect(Buffer.compare(enShots.get("harmony")!, enShots.get("oppo")!)).not.toBe(0);
    expect(Buffer.compare(enShots.get("oppo")!, enShots.get("system")!)).not.toBe(0);

    // 2. Chinese homepage Scene 03 (永和九年 —— Tone 1.0 + 永 Aa tiers)
    await page.goto("/zh#typography", { waitUntil: "networkidle" });
    const zhCard = page.locator('[data-scene-card="typography"]');
    await zhCard.scrollIntoViewIfNeeded();
    const zhHeadline = zhCard.locator("[data-typography-specimen-headline]");
    await expect(zhHeadline).toBeVisible();

    await zhCard.getByRole("radio", { name: /小米 MiSans/i }).click();
    await page.evaluate(() => document.fonts.ready);
    const zhMisansShot = await zhHeadline.screenshot();

    await zhCard.getByRole("radio", { name: /华为鸿蒙/i }).click();
    await expect(zhHeadline).toHaveAttribute("data-font-preset", "harmony");
    await page.evaluate(async () => {
      await document.fonts.load('600 48px "Tone CJK Harmony"', "永和九年");
      await document.fonts.load('600 48px "Tone Specimen Harmony"', "Tone 1.0 Aa");
      await document.fonts.ready;
    });
    const zhHarmonyFamily = await zhHeadline.evaluate((el) => getComputedStyle(el).fontFamily);
    expect(zhHarmonyFamily).toContain("Tone CJK Punct Harmony");
    expect(zhHarmonyFamily).toContain("Tone CJK Harmony");
    expect(zhHarmonyFamily).toContain("Tone Specimen Harmony");
    const zhHarmonyShot = await zhHeadline.screenshot();
    expect(Buffer.compare(zhMisansShot, zhHarmonyShot)).not.toBe(0);
  });

  test("ToneWheelPicker supports smooth desktop mouse drag, discrete wheel notches, gentle trackpad nudges, and click selection without scroll-snap lockup", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en#instruments", { waitUntil: "networkidle" });

    const picker = page.locator('[data-tone-wheel-picker="true"]').first();
    await picker.scrollIntoViewIfNeeded();
    await expect(picker).toBeVisible();
    await page.waitForTimeout(450);

    const readHour = () =>
      picker.evaluate((el) => {
        const col = el.querySelector<HTMLElement>('[role="listbox"]');
        if (!col) return null;
        return {
          selected: col.querySelector('[aria-selected="true"]')?.textContent?.trim() ?? "",
          scrollTop: Math.round(col.scrollTop),
          scrollBehavior: getComputedStyle(col).scrollBehavior,
          cursor: getComputedStyle(col).cursor,
          rect: col.getBoundingClientRect().toJSON(),
        };
      });

    const initial = await readHour();
    expect(initial).toBeTruthy();
    expect(initial!.selected).toBe("09");
    expect(initial!.scrollBehavior).toBe("auto");
    expect(initial!.cursor).toBe("grab");

    const cx = initial!.rect.x + initial!.rect.width / 2;
    const cy = initial!.rect.y + initial!.rect.height / 2;

    // 1. Mouse click-and-drag DOWN (+102px => scrolls UP toward earlier hours)
    await page.mouse.move(cx, cy);
    await page.mouse.down();
    for (let i = 1; i <= 10; i += 1) {
      await page.mouse.move(cx, cy + i * 10);
      await page.waitForTimeout(16);
    }
    await page.mouse.up();
    await page.waitForTimeout(350);
    const afterDragDown = await readHour();
    expect(Number(afterDragDown!.selected)).toBeLessThan(9);

    // 2. Mouse click-and-drag UP (-102px => scrolls DOWN toward later hours)
    await page.mouse.move(cx, cy);
    await page.mouse.down();
    for (let i = 1; i <= 10; i += 1) {
      await page.mouse.move(cx, cy - i * 10);
      await page.waitForTimeout(16);
    }
    await page.mouse.up();
    await page.waitForTimeout(350);
    const afterDragUp = await readHour();
    expect(Number(afterDragUp!.selected)).toBeGreaterThan(Number(afterDragDown!.selected));

    // 3. Slow gentle trackpad nudges (-10px spaced 150ms apart) must advance instead of bouncing back
    const beforeGentle = Number((await readHour())!.selected);
    await page.mouse.move(cx, cy);
    for (let i = 0; i < 3; i += 1) {
      await page.mouse.wheel(0, -10);
      await page.waitForTimeout(160);
    }
    await page.waitForTimeout(300);
    const afterGentle = Number((await readHour())!.selected);
    expect(afterGentle).toBeLessThan(beforeGentle);

    // 4. Discrete mouse wheel notch (+100px) advances cleanly by 1 step
    await page.mouse.wheel(0, 100);
    await page.waitForTimeout(260);
    const afterNotchDown = Number((await readHour())!.selected);
    expect(afterNotchDown).toBe(afterGentle + 1);

    // 5. Direct click on an adjacent option still works cleanly
    const targetOption = String(afterNotchDown + 1).padStart(2, "0");
    await picker
      .locator('[role="listbox"]')
      .first()
      .getByRole("option", { name: targetOption })
      .click();
    await page.waitForTimeout(260);
    expect((await readHour())!.selected).toBe(targetOption);
  });
});
