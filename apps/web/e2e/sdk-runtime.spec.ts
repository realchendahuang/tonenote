import { expect, type Page, test } from "@playwright/test";

async function setThemeMode(page: Page, mode: "light" | "dark"): Promise<void> {
  await page.evaluate((m) => {
    const html = document.documentElement;
    if (m === "dark") {
      html.classList.add("dark");
      html.setAttribute("data-theme", "dark");
      html.setAttribute("data-tone-mode", "dark");
      html.setAttribute("data-tn-mode", "dark");
    } else {
      html.classList.remove("dark");
      html.setAttribute("data-theme", "light");
      html.setAttribute("data-tone-mode", "light");
      html.setAttribute("data-tn-mode", "light");
    }
    html.setAttribute("data-tone-motion", "instant");
    void html.offsetHeight;
  }, mode);
}

test.describe("Tone UI Runtime SDK & Generative UI Live E2E (/en/ai)", () => {
  test("exercises @tone-ui/sdk keyboard navigation, typeahead, Escape focus recovery, and live Agent Bridge DOM mutation", async ({
    page,
  }) => {
    const runtimeErrors: string[] = [];
    page.on("pageerror", (err) => runtimeErrors.push(`pageerror: ${err.message}`));
    page.on("console", (msg) => {
      if (msg.type() === "error") runtimeErrors.push(`console.error: ${msg.text()}`);
    });
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("favicon")) {
        runtimeErrors.push(`HTTP ${res.status()}: ${res.url()}`);
      }
    });

    await page.goto("/en/ai?tab=genui", { waitUntil: "networkidle" });
    await setThemeMode(page, "light");

    const demo = page.getByTestId("sdk-live-demo");
    await expect(demo).toBeVisible();

    const trigger = page.getByTestId("sdk-picker-trigger");
    const valueEl = page.getByTestId("sdk-picker-value");
    const content = page.getByTestId("sdk-picker-content");
    const snapshotPre = page.getByTestId("sdk-agent-snapshot");

    // 1. Verify initial mounted state
    await expect(valueEl).toHaveText("Obsidian");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(content).toBeHidden();

    // 2. Keyboard open + ArrowDown roving navigation + typeahead + Enter select
    await trigger.focus();
    await expect(trigger).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(content).toBeVisible();
    await expect(page.getByTestId("sdk-picker-option-obsidian")).toHaveAttribute(
      "data-highlighted",
      "true"
    );

    await page.keyboard.press("ArrowDown");
    await expect(page.getByTestId("sdk-picker-option-terracotta")).toHaveAttribute(
      "data-highlighted",
      "true"
    );

    // Typeahead "f" -> highlights Forest
    await page.keyboard.press("f");
    await expect(page.getByTestId("sdk-picker-option-forest")).toHaveAttribute(
      "data-highlighted",
      "true"
    );

    // Enter selects Forest and closes popup
    await page.keyboard.press("Enter");
    await expect(valueEl).toHaveText("Forest");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(content).toBeHidden();
    await expect(snapshotPre).toContainText('"forest"');
    await expect(snapshotPre).toContainText('"Forest"');

    // 3. Re-open via click, move focus into option, press Escape -> popup closes & focus returns to trigger
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(content).toBeVisible();
    const cobaltOption = page.getByTestId("sdk-picker-option-cobalt");
    await cobaltOption.focus();
    await expect(cobaltOption).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(content).toBeHidden();
    await expect(trigger).toBeFocused();

    // 4. Click live Agent Bridge button -> agent.act() mutates live DOM selection & snapshot
    const agentBtn = page.getByTestId("sdk-agent-select-btn");
    await agentBtn.click();
    await expect(valueEl).toHaveText("Cobalt");
    await expect(page.getByTestId("sdk-agent-selected-readout")).toHaveText("Cobalt");
    await expect(snapshotPre).toContainText('"cobalt"');
    await expect(snapshotPre).toContainText('"Cobalt"');

    expect(runtimeErrors, "Zero console/page/HTTP errors on /en/ai").toEqual([]);
  });

  test("exercises @tone-ui/json-render <ToneSpecRenderer> $bindState input/switch, dynamic visible Alert, and watch badge", async ({
    page,
  }) => {
    const runtimeErrors: string[] = [];
    page.on("pageerror", (err) => runtimeErrors.push(`pageerror: ${err.message}`));
    page.on("console", (msg) => {
      if (msg.type() === "error") runtimeErrors.push(`console.error: ${msg.text()}`);
    });
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("favicon")) {
        runtimeErrors.push(`HTTP ${res.status()}: ${res.url()}`);
      }
    });

    await page.goto("/en/ai?tab=genui", { waitUntil: "networkidle" });
    await setThemeMode(page, "light");

    const demo = page.getByTestId("json-render-live-demo");
    await expect(demo).toBeVisible();

    const watchBadge = page.getByTestId("json-render-watch-badge");
    const releaseInput = demo.locator('input[name="releaseName"]');
    const canarySwitch = demo.getByRole("switch");
    const canaryAlert = demo.getByText("Canary guard active");

    // 1. Initial declarative state
    await expect(releaseInput).toHaveValue("v1.0-rc1");
    await expect(demo).toContainText("Release: v1.0-rc1");
    await expect(demo).toContainText("Standard");
    await expect(canarySwitch).toHaveAttribute("aria-checked", "false");
    await expect(canaryAlert).toHaveCount(0);
    await expect(watchBadge).toContainText("watch: idle");

    // 2. Edit $bindState ToneInput -> updates live $template summary & watch indicator
    await releaseInput.fill("v1.1-prod");
    await expect(demo).toContainText("Release: v1.1-prod");
    await expect(watchBadge).toContainText("releaseName=v1.1-prod");

    // 3. Toggle $bindState ToneSwitch ON -> dynamic visible ToneAlert mounts & watch fires
    await canarySwitch.click();
    await expect(canarySwitch).toHaveAttribute("aria-checked", "true");
    await expect(demo).toContainText("Canary live");
    await expect(canaryAlert).toBeVisible();
    await expect(demo).toContainText("Release v1.1-prod routes 10% traffic first.");
    await expect(watchBadge).toContainText("canaryEnabled=true");

    // Optional Light + Dark verification screenshots when requested
    const shotDir = process.env.TONE_SDK_SCREENSHOT_DIR;
    if (shotDir) {
      const section = page.locator("#sdk-runtime-section");
      await section.scrollIntoViewIfNeeded();
      await section.screenshot({ path: `${shotDir}/ai-sdk-light.png` });
      await setThemeMode(page, "dark");
      await page.waitForTimeout(80);
      await section.screenshot({ path: `${shotDir}/ai-sdk-dark.png` });
      await setThemeMode(page, "light");
    }

    // 4. Toggle $bindState ToneSwitch OFF -> conditional visible ToneAlert unmounts cleanly
    await canarySwitch.click();
    await expect(canarySwitch).toHaveAttribute("aria-checked", "false");
    await expect(demo).toContainText("Standard");
    await expect(canaryAlert).toHaveCount(0);
    await expect(watchBadge).toContainText("canaryEnabled=false");

    expect(runtimeErrors, "Zero console/page/HTTP errors on /en/ai").toEqual([]);
  });
});
