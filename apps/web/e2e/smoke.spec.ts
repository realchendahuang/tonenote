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
});
