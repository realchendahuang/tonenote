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
  "/en/comparisons/genui",
  "/zh/comparisons/genui",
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

  test("Unified Theme Studio opens from single header slider button, switches Color / Typography / Shape tabs & 1-click Brand Archetypes, scales full-site typography while isolating studio chrome, and closes via Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/en", { waitUntil: "networkidle" });

    // Header exposes one unified Theme Studio trigger (no separate misleading Aa button)
    await expect(page.locator("[data-font-studio-trigger]")).toHaveCount(0);
    const studioTrigger = page.locator("[data-theme-studio-trigger]");
    await expect(studioTrigger).toBeVisible();

    const beforeAccent = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--tone-accent").trim()
    );

    await studioTrigger.click();
    const studioDialog = page.getByRole("dialog", { name: "Theme Studio" });
    await expect(studioDialog).toBeVisible();
    await expect(studioDialog).toHaveAttribute("data-tone-studio-isolated", "true");

    const studioZ = await studioDialog.evaluate((el) => Number(getComputedStyle(el).zIndex));
    expect(studioZ).toBeGreaterThanOrEqual(50);

    // 1. 1-click Brand Archetype presets live in the progressive-disclosure Presets menu
    const selectPreset = async (label: string) => {
      await studioDialog.locator("[data-theme-presets-trigger]").click();
      await page.getByRole("menuitem", { name: label }).click();
      await expect(studioDialog.locator("[data-theme-presets-trigger]")).toContainText(label);
    };

    await selectPreset("Editorial");
    const editorialState = await page.evaluate(() => {
      const root = document.documentElement;
      const cs = getComputedStyle(root);
      return {
        font: cs.getPropertyValue("--tone-font-sans").trim(),
        bg: cs.getPropertyValue("--tone-bg").trim(),
        fontSizeAttr: root.getAttribute("data-tone-font-size"),
        densityAttr: root.getAttribute("data-tone-density"),
        weightAttr: root.getAttribute("data-tone-font-weight"),
        radiusAttr: root.getAttribute("data-tone-radius"),
      };
    });
    expect(editorialState.font).toContain("Tone CJK Harmony");
    expect(editorialState.fontSizeAttr).toBe("17");
    expect(editorialState.densityAttr).toBe("spacious");
    expect(editorialState.weightAttr).toBeNull();
    expect(editorialState.radiusAttr).toBe("lg");

    await selectPreset("Swiss");
    const swissState = await page.evaluate(() => {
      const root = document.documentElement;
      const cs = getComputedStyle(root);
      return {
        font: cs.getPropertyValue("--tone-font-sans").trim(),
        fontSizeAttr: root.getAttribute("data-tone-font-size"),
        densityAttr: root.getAttribute("data-tone-density"),
        radiusAttr: root.getAttribute("data-tone-radius"),
      };
    });
    expect(swissState.font).toContain("PingFang SC");
    expect(swissState.fontSizeAttr).toBe("14");
    expect(swissState.densityAttr).toBe("compact");
    expect(swissState.radiusAttr).toBe("sm");

    await selectPreset("Accessible");
    const crispState = await page.evaluate(() => {
      const root = document.documentElement;
      return {
        fontSizeAttr: root.getAttribute("data-tone-font-size"),
        densityAttr: root.getAttribute("data-tone-density"),
        weightAttr: root.getAttribute("data-tone-font-weight"),
        radiusAttr: root.getAttribute("data-tone-radius"),
      };
    });
    expect(crispState).toEqual({
      fontSizeAttr: "18",
      densityAttr: "spacious",
      weightAttr: "bold",
      radiusAttr: null,
    });

    // Return to default Tone archetype
    await selectPreset("Tone");

    // Verify 0px dialog height jump across Color / Typography / Shape tabs
    const measureDialogHeight = () =>
      studioDialog.evaluate((el) => Math.round(el.getBoundingClientRect().height));
    const colorHeight = await measureDialogHeight();
    await studioDialog.getByRole("tab", { name: "Typography" }).click();
    const typoHeight = await measureDialogHeight();
    await studioDialog.getByRole("tab", { name: "Shape" }).click();
    const shapeHeight = await measureDialogHeight();
    expect(typoHeight, "Typography height matches Color height").toBe(colorHeight);
    expect(shapeHeight, "Shape height matches Color height").toBe(colorHeight);
    await studioDialog.getByRole("tab", { name: "Color" }).click();

    // Click a non-default accent swatch inside Color tab
    const cobaltBtn = studioDialog.getByRole("button", { name: /Blue|Cobalt|Indigo/i }).first();
    await cobaltBtn.click();

    const afterAccent = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--tone-accent").trim()
    );
    expect(afterAccent).not.toBe(beforeAccent);

    // 2. Switch to Typography tab inside the same unified Theme Studio popover
    await studioDialog.getByRole("tab", { name: "Typography" }).click();

    // Verify all 4 font options stack 1-per-row, render in their own typeface, and preload stylesheets
    const fontAudit = await studioDialog.evaluate((dialog) => {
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

    // 3. True full-site font scaling (12px -> 20px via slider) + Studio Chrome self-isolation
    const fontSliderInput = studioDialog
      .locator("[data-tone-font-size-slider] input[type='range']")
      .first();
    await expect(fontSliderInput).toBeAttached();

    const measurePageAndStudio = () =>
      page.evaluate(() => {
        const heroHeading = document.querySelector<HTMLElement>(
          "main [data-scene-card] h2, main h2, main h1"
        );
        const bodyPara = document.querySelector<HTMLElement>("main p") ?? document.body;
        const componentText = document.querySelector<HTMLElement>(
          "main [data-scene-card] button, main [data-scene-card] a, main button, main a"
        );
        const studio = document.querySelector<HTMLElement>('[data-tone-studio-isolated="true"]');
        const studioTitle = studio?.querySelector<HTMLElement>("span.truncate");
        return {
          fontSizeAttr: document.documentElement.getAttribute("data-tone-font-size"),
          heroPx: heroHeading ? parseFloat(getComputedStyle(heroHeading).fontSize) : 0,
          bodyPx: parseFloat(getComputedStyle(bodyPara).fontSize),
          componentPx: componentText ? parseFloat(getComputedStyle(componentText).fontSize) : 0,
          studioWidth: studio ? Math.round(studio.getBoundingClientRect().width) : 0,
          studioTitlePx: studioTitle ? parseFloat(getComputedStyle(studioTitle).fontSize) : 0,
          studioScale: studio
            ? getComputedStyle(studio).getPropertyValue("--tone-font-scale").trim()
            : "",
        };
      });

    // Move slider to 12px (min) via keyboard Home
    await fontSliderInput.focus();
    await page.keyboard.press("Home");
    await expect(page.locator("html")).toHaveAttribute("data-tone-font-size", "12");
    const at12 = await measurePageAndStudio();

    // Move slider to 20px (max) via keyboard End
    await page.keyboard.press("End");
    await expect(page.locator("html")).toHaveAttribute("data-tone-font-size", "20");
    const at20 = await measurePageAndStudio();

    expect(at12.heroPx).toBeGreaterThan(0);
    expect(at20.heroPx).toBeGreaterThan(at12.heroPx * 1.45);
    expect(at12.bodyPx).toBeGreaterThan(0);
    expect(at20.bodyPx).toBeGreaterThan(at12.bodyPx * 1.45);
    expect(at12.componentPx).toBeGreaterThan(0);
    expect(at20.componentPx).toBeGreaterThan(at12.componentPx * 1.35);
    // Studio dialog stays rock-steady and unwarped across 12px -> 20px
    expect(Math.abs(at20.studioWidth - at12.studioWidth)).toBeLessThanOrEqual(1);
    expect(at20.studioTitlePx).toBeCloseTo(at12.studioTitlePx, 1);
    expect(at20.studioScale).toBe("1");

    // 4. Switch curated typography preset + 3-tier Optical Weight (Light / Regular / Bold)
    const harmonyBtn = studioDialog.getByRole("button", { name: /HarmonyOS/i });
    await harmonyBtn.click();
    await expect(harmonyBtn).toHaveAttribute("aria-pressed", "true");

    await studioDialog.getByRole("radio", { name: "Light" }).click();
    const lightWeight = await page.evaluate(() => ({
      attr: document.documentElement.getAttribute("data-tone-font-weight"),
      token: getComputedStyle(document.documentElement)
        .getPropertyValue("--tone-weight-regular")
        .trim(),
      bodyWeight: getComputedStyle(document.body).fontWeight,
    }));
    expect(lightWeight).toEqual({ attr: "light", token: "350", bodyWeight: "350" });

    await studioDialog.getByRole("radio", { name: "Regular" }).click();
    const normalWeight = await page.evaluate(() => ({
      attr: document.documentElement.getAttribute("data-tone-font-weight"),
      token: getComputedStyle(document.documentElement)
        .getPropertyValue("--tone-weight-regular")
        .trim(),
      bodyWeight: getComputedStyle(document.body).fontWeight,
    }));
    expect(normalWeight).toEqual({ attr: null, token: "400", bodyWeight: "400" });

    await studioDialog.getByRole("radio", { name: "Bold" }).click();
    const boldWeight = await page.evaluate(() => ({
      attr: document.documentElement.getAttribute("data-tone-font-weight"),
      token: getComputedStyle(document.documentElement)
        .getPropertyValue("--tone-weight-regular")
        .trim(),
      bodyWeight: getComputedStyle(document.body).fontWeight,
    }));
    expect(boldWeight).toEqual({ attr: "bold", token: "500", bodyWeight: "500" });

    // Reset all customizations (unified single Reset all button in Theme Studio header)
    await studioDialog.getByRole("button", { name: "Reset all" }).click();
    const resetTypographyState = await page.evaluate(() => {
      const root = document.documentElement;
      const cs = getComputedStyle(root);
      return {
        font: cs.getPropertyValue("--tone-font-sans").trim(),
        accent: cs.getPropertyValue("--tone-accent").trim(),
        fontSizeAttr: root.getAttribute("data-tone-font-size"),
        weightAttr: root.getAttribute("data-tone-font-weight"),
      };
    });
    expect(resetTypographyState.font).toContain("Tone CJK Sans");
    expect(resetTypographyState.fontSizeAttr).toBeNull();
    expect(resetTypographyState.weightAttr).toBeNull();

    // 5. Switch to Shape tab: 5-tier Concentric Radius + 3-tier Density
    await studioDialog.getByRole("tab", { name: "Shape" }).click();

    await studioDialog.locator('[data-radius-preset="none"]').click();
    const noneRadius = await page.evaluate(() => {
      const root = document.documentElement;
      const cs = getComputedStyle(root);
      const card = document.querySelector<HTMLElement>("main .tone-card");
      const btn = document.querySelector<HTMLElement>(
        'main button[class*="tone-radius-md"], main a[class*="tone-radius-md"], main button[class*="tone-radius-sm"]'
      );
      return {
        attr: root.getAttribute("data-tone-radius"),
        radiusMd: cs.getPropertyValue("--tone-radius-md").trim(),
        radiusLg: cs.getPropertyValue("--tone-radius-lg").trim(),
        concentric: cs.getPropertyValue("--tone-radius-concentric").trim(),
        cardRadius: card ? getComputedStyle(card).borderTopLeftRadius : null,
        btnRadius: btn ? getComputedStyle(btn).borderTopLeftRadius : null,
      };
    });
    expect(noneRadius.attr).toBe("none");
    expect(noneRadius.radiusMd).toBe("0px");
    expect(noneRadius.radiusLg).toBe("0px");
    expect(noneRadius.concentric).toBe("0px");
    if (noneRadius.cardRadius !== null) expect(noneRadius.cardRadius).toBe("0px");
    if (noneRadius.btnRadius !== null) expect(noneRadius.btnRadius).toBe("0px");

    await studioDialog.locator('[data-radius-preset="md"]').click();
    const mdRadius = await page.evaluate(() => ({
      attr: document.documentElement.getAttribute("data-tone-radius"),
      radiusMd: getComputedStyle(document.documentElement)
        .getPropertyValue("--tone-radius-md")
        .trim(),
    }));
    expect(mdRadius).toEqual({ attr: null, radiusMd: "10px" });

    await studioDialog.locator('[data-radius-preset="full"]').click();
    const fullRadius = await page.evaluate(() => {
      const root = document.documentElement;
      const cs = getComputedStyle(root);
      const card = document.querySelector<HTMLElement>("main .tone-card");
      const btn = document.querySelector<HTMLElement>(
        'main button[class*="tone-radius-md"], main a[class*="tone-radius-md"]'
      );
      return {
        attr: root.getAttribute("data-tone-radius"),
        radiusMd: cs.getPropertyValue("--tone-radius-md").trim(),
        radiusLg: cs.getPropertyValue("--tone-radius-lg").trim(),
        cardRadiusPx: card ? parseFloat(getComputedStyle(card).borderTopLeftRadius) : null,
        btnRadiusPx: btn ? parseFloat(getComputedStyle(btn).borderTopLeftRadius) : null,
      };
    });
    expect(fullRadius.attr).toBe("full");
    expect(fullRadius.radiusMd).toBe("18px");
    expect(fullRadius.radiusLg).toBe("26px");
    if (fullRadius.cardRadiusPx !== null)
      expect(fullRadius.cardRadiusPx).toBeGreaterThanOrEqual(18);
    if (fullRadius.btnRadiusPx !== null) expect(fullRadius.btnRadiusPx).toBeGreaterThanOrEqual(18);

    // 3-tier Density updating --tone-control-h
    await studioDialog.getByRole("radio", { name: "Compact" }).click();
    const compactH = await page.evaluate(() => ({
      attr: document.documentElement.getAttribute("data-tone-density"),
      h: parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--tone-control-h")
      ),
    }));
    expect(compactH).toEqual({ attr: "compact", h: 30 });

    await studioDialog.getByRole("radio", { name: "Default" }).click();
    const defaultH = await page.evaluate(() => ({
      attr: document.documentElement.getAttribute("data-tone-density"),
      h: parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--tone-control-h")
      ),
    }));
    expect(defaultH).toEqual({ attr: null, h: 36 });

    await studioDialog.getByRole("radio", { name: "Spacious" }).click();
    const spaciousH = await page.evaluate(() => ({
      attr: document.documentElement.getAttribute("data-tone-density"),
      h: parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--tone-control-h")
      ),
    }));
    expect(spaciousH).toEqual({ attr: "spacious", h: 44 });

    await studioDialog.getByRole("button", { name: "Reset all" }).click();
    const resetShape = await page.evaluate(() => ({
      radiusAttr: document.documentElement.getAttribute("data-tone-radius"),
      densityAttr: document.documentElement.getAttribute("data-tone-density"),
    }));
    expect(resetShape).toEqual({ radiusAttr: null, densityAttr: null });

    await page.keyboard.press("Escape");
    await expect(studioDialog).not.toBeVisible();
    await expect(studioTrigger).toBeFocused();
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

    const docsNavPadY = await page.evaluate(() => {
      const docsNav = document.querySelector<HTMLElement>("aside nav[aria-label='Documentation']");
      const docsStyle = docsNav ? getComputedStyle(docsNav) : null;
      return docsStyle
        ? [parseFloat(docsStyle.paddingTop), parseFloat(docsStyle.paddingBottom)]
        : [0, 0];
    });
    expect(docsNavPadY[0]).toBeGreaterThanOrEqual(4);
    expect(docsNavPadY[1]).toBeGreaterThanOrEqual(4);

    await page.goto("/en/components/button", { waitUntil: "networkidle" });
    const btnFitsInsideGroup = await page.evaluate(() => {
      const grp = document.querySelector<HTMLElement>("[role='radiogroup']");
      const btn = grp?.querySelector<HTMLElement>("button");
      const grpR = grp?.getBoundingClientRect();
      const btnR = btn?.getBoundingClientRect();
      return (
        Boolean(grpR && btnR) &&
        btnR!.height <= grpR!.height - 3.5 &&
        btnR!.top >= grpR!.top + 1.5 &&
        btnR!.bottom <= grpR!.bottom - 1.5
      );
    });
    expect(btnFitsInsideGroup).toBe(true);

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
      const catStrip = document.querySelector<HTMLElement>(
        "article .tone-no-scrollbar:has([aria-label='Component categories'])"
      );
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
    expect(darkState.toneBg).toBe("#0a0a0b");
    expect(darkState.bodyBg).toBe("rgb(10, 10, 11)");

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
    const headerLabels = ["Reset all", "Close"] as const;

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
      expect(cur.width, `${cur.label} desktop width`).toBeCloseTo(32, 0);
      expect(cur.height, `${cur.label} desktop height`).toBeCloseTo(32, 0);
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
          const nameEl = dialog.querySelector<HTMLElement>("[data-tone-color-name]");
          const warnEl = Array.from(dialog.querySelectorAll<HTMLElement>('[role="note"]')).find(
            (el) => el.textContent?.includes("Near danger")
          );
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
    test.setTimeout(60_000);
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
      const clickCopyItem = async (label: string) => {
        await studio.locator("[data-theme-copy-trigger]").click();
        await page.getByRole("menuitem", { name: label }).click();
      };

      await clickCopyItem("Copy CSS variables");

      const copiedCss = await page.evaluate(() => navigator.clipboard.readText());
      expect(copiedCss).toContain("--tone-bg-popover: #1b2230;");
      expect(copiedCss).toContain("--tone-bg-input: #111620;");
      expect(copiedCss).toContain("--tone-border-control: #627187;");
      expect(copiedCss).toContain("--tone-glass-bar-bg: rgba(13, 17, 23, 0.82);");

      // Custom canvas/accent Copy CLI must emit offline tone.mjs command (never ignored static query params)
      await clickCopyItem("Copy shadcn CLI command");
      const customCli = await page.evaluate(() => navigator.clipboard.readText());
      expect(customCli).toContain("node ~/.agents/skills/tone-ui/scripts/tone.mjs theme");
      expect(customCli).toContain("--canvas slate");
      expect(customCli).toContain("--font misans");
      expect(customCli).toContain("--out src/styles/tone-theme-override.css");
      expect(customCli).not.toContain("/r/tone/theme.json?");

      // Static 6-preset (cobalt + sand + misans) Copy CLI must target pre-generated /r/tone/themes/cobalt.json
      await studio.getByRole("button", { name: /Sand/i }).click();
      await clickCopyItem("Copy shadcn CLI command");
      const staticPresetCli = await page.evaluate(() => navigator.clipboard.readText());
      expect(staticPresetCli).toBe(
        'npx shadcn@latest add "https://tonenote.chendahuang.com/r/tone/themes/cobalt.json"'
      );

      // Unified 7-dimension Copy CLI, Copy AI, and Share URL zero-FOUC parity
      await studio.getByRole("tab", { name: "Typography" }).click();
      await studio.getByRole("button", { name: /HarmonyOS/i }).click();
      const sizeInput = studio.locator("[data-tone-font-size-slider] input[type='range']").first();
      await sizeInput.focus();
      await page.keyboard.press("ArrowRight"); // 15 -> 16
      await expect(page.locator("html")).toHaveAttribute("data-tone-font-size", "16");
      await studio.getByRole("radio", { name: "Bold" }).click();

      await studio.getByRole("tab", { name: "Shape" }).click();
      await studio.locator('[data-radius-preset="lg"]').click();
      await studio.getByRole("radio", { name: "Spacious" }).click();

      await clickCopyItem("Copy shadcn CLI command");
      const fullCli = await page.evaluate(() => navigator.clipboard.readText());
      expect(fullCli).toContain("node ~/.agents/skills/tone-ui/scripts/tone.mjs theme");
      expect(fullCli).toContain("--font harmony");
      expect(fullCli).toContain("--size 16");
      expect(fullCli).toContain("--density spacious");
      expect(fullCli).toContain("--weight bold");
      expect(fullCli).toContain("--radius lg");

      await clickCopyItem("Copy AI agent theme prompt");
      const aiPrompt = await page.evaluate(() => navigator.clipboard.readText());
      expect(aiPrompt).toContain("Apply this Tone UI theme (7 dimensions):");
      expect(aiPrompt).toContain("- font: harmony");
      expect(aiPrompt).toContain("- fontSize: 16px");
      expect(aiPrompt).toContain("- density: spacious");
      expect(aiPrompt).toContain("- fontWeight: bold");
      expect(aiPrompt).toContain("- radius: lg");
      expect(aiPrompt).toContain("--size 16 --density spacious --weight bold --radius lg");

      // Share URL must encode all 7 dimensions and hydrate pre-hydration (zero FOUC)
      await clickCopyItem("Copy shareable theme URL");
      const shareUrl = await page.evaluate(() => navigator.clipboard.readText());
      expect(shareUrl).toContain("font=harmony");
      expect(shareUrl).toContain("size=16");
      expect(shareUrl).toContain("density=spacious");
      expect(shareUrl).toContain("weight=bold");
      expect(shareUrl).toContain("radius=lg");
      expect(shareUrl).toContain("mode=dark");

      const zeroFoucPage = await ctx.newPage();
      try {
        await zeroFoucPage.route(
          (url) => /\/src\/main\.tsx(?:\?|$)|\/assets\/index-[^/]+\.js(?:\?|$)/.test(url.pathname),
          (route) => route.abort()
        );
        await zeroFoucPage.goto(shareUrl, { waitUntil: "domcontentloaded" });
        const hydrated = await zeroFoucPage.evaluate(() => ({
          mode: document.documentElement.getAttribute("data-tone-mode"),
          size: document.documentElement.getAttribute("data-tone-font-size"),
          density: document.documentElement.getAttribute("data-tone-density"),
          weight: document.documentElement.getAttribute("data-tone-font-weight"),
          radius: document.documentElement.getAttribute("data-tone-radius"),
        }));
        expect(hydrated).toEqual({
          mode: "dark",
          size: "16",
          density: "spacious",
          weight: "bold",
          radius: "lg",
        });
      } finally {
        await zeroFoucPage.close();
      }

      await studio.getByRole("button", { name: "Reset all" }).click();

      // Switch back to Color tab and restore cobalt accent + slate canvas for live computed style parity check below
      await studio.getByRole("tab", { name: "Color" }).click();
      await studio.getByRole("button", { name: /Slate/i }).click();
      await studio
        .getByRole("button", { name: /Blue|Cobalt/i })
        .first()
        .click();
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
    await page.goto("/zh/system/shape#stacking-order", { waitUntil: "networkidle" });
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
      // Abort entry script across vite dev (`/src/main.tsx`) and production preview (`/app/index.js` or `/assets/index-*.js`)
      await preHydrationPage.route(
        (url) =>
          /\/src\/main\.tsx(?:\?|$)|\/(?:app\/index|assets\/index-[^/]+)\.js(?:\?|$)/.test(
            url.pathname
          ),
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

  test("extreme 7-dimension theme combinations (20px+spacious+bold+full Light & 12px+compact+light+none Dark) keep zero horizontal page overflow and zero clipped studio controls", async ({
    page,
  }) => {
    const scenarios = [
      {
        name: "20px + spacious + bold + full (Light)",
        url: "/en?accent=terracotta&canvas=paper&font=harmony&size=20&density=spacious&weight=bold&radius=full&mode=light",
        expected: {
          mode: null,
          size: "20",
          density: "spacious",
          weight: "bold",
          radius: "full",
        },
      },
      {
        name: "12px + compact + light + none (Dark)",
        url: "/en?accent=cobalt&canvas=slate&font=system&size=12&density=compact&weight=light&radius=none&mode=dark",
        expected: {
          mode: "dark",
          size: "12",
          density: "compact",
          weight: "light",
          radius: "none",
        },
      },
    ] as const;

    await page.setViewportSize({ width: 1280, height: 800 });

    for (const s of scenarios) {
      await page.goto(s.url, { waitUntil: "networkidle" });

      const pageAudit = await page.evaluate(() => ({
        mode: document.documentElement.getAttribute("data-tone-mode"),
        size: document.documentElement.getAttribute("data-tone-font-size"),
        density: document.documentElement.getAttribute("data-tone-density"),
        weight: document.documentElement.getAttribute("data-tone-font-weight"),
        radius: document.documentElement.getAttribute("data-tone-radius"),
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));

      expect(
        {
          mode: pageAudit.mode,
          size: pageAudit.size,
          density: pageAudit.density,
          weight: pageAudit.weight,
          radius: pageAudit.radius,
        },
        s.name
      ).toEqual(s.expected);
      expect(pageAudit.scrollWidth, `${s.name}: zero horizontal page overflow`).toBeLessThanOrEqual(
        pageAudit.innerWidth + 1
      );

      // Open Theme Studio and verify all 3 tabs fit inside viewport with zero clipped controls
      await page.locator("[data-theme-studio-trigger]").click();
      const studio = page.getByRole("dialog", { name: "Theme Studio" });
      await expect(studio).toBeVisible();
      await expect.poll(() => studio.evaluate((el) => getComputedStyle(el).transform)).toBe("none");

      for (const tabName of ["Color", "Typography", "Shape"] as const) {
        await studio.getByRole("tab", { name: tabName }).click();
        const tabAudit = await studio.evaluate((dialog) => {
          const dRect = dialog.getBoundingClientRect();
          const clippedButtons: string[] = [];
          for (const btn of dialog.querySelectorAll<HTMLElement>("button")) {
            const r = btn.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            if (r.left < dRect.left - 1 || r.right > dRect.right + 1) {
              clippedButtons.push(
                btn.getAttribute("aria-label") || btn.textContent?.trim() || "btn"
              );
            }
          }
          return {
            fitsViewport:
              dRect.left >= 0 &&
              dRect.right <= window.innerWidth + 1 &&
              dRect.bottom <= window.innerHeight + 1,
            width: Math.round(dRect.width),
            clippedButtons,
          };
        });
        expect(tabAudit.fitsViewport, `${s.name} / ${tabName}: fits viewport`).toBe(true);
        expect(tabAudit.width, `${s.name} / ${tabName}: studio stays <= 560px`).toBeLessThanOrEqual(
          560
        );
        expect(tabAudit.clippedButtons, `${s.name} / ${tabName}: zero clipped controls`).toEqual(
          []
        );
      }

      await page.keyboard.press("Escape");
      await expect(studio).toBeHidden();
    }
  });
});
