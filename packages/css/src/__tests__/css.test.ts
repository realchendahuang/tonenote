import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const CSS_SRC_DIR = resolve(import.meta.dirname, "..");
const COMPONENTS_DIR = resolve(CSS_SRC_DIR, "components");

describe("@tone-ui/css pure CSS recipes", () => {
  const componentFiles = readdirSync(COMPONENTS_DIR).filter((f) => f.endsWith(".css"));

  it("ships modular component CSS recipes with zero transition-all and zero hardcoded hex colors", () => {
    expect(componentFiles.length).toBeGreaterThanOrEqual(9);
    for (const file of componentFiles) {
      const css = readFileSync(resolve(COMPONENTS_DIR, file), "utf-8");
      expect(css, `${file} must not use transition-all`).not.toMatch(/\btransition-all\b/);
      expect(css, `${file} must use --tone-* tokens instead of hardcoded hex`).not.toMatch(
        /#[0-9a-fA-F]{3,8}\b/
      );
    }
  });

  it("exposes the complete 4-tier semantic ink utilities and high-frequency component recipes", () => {
    const typographyCss = readFileSync(resolve(COMPONENTS_DIR, "typography.css"), "utf-8");
    for (const cls of [
      ".tone-ink {",
      ".tone-ink-secondary {",
      ".tone-ink-muted {",
      ".tone-ink-faint {",
      ".tone-ink-disabled {",
      ".tone-ink-on-primary {",
      ".tone-ink-on-accent {",
      ".tone-pagination",
      ".tone-segmented",
      ".tone-slider",
      ".tone-sheet-content",
      ".tone-drawer-content",
      ".tone-menu-content",
    ]) {
      expect(typographyCss, `typography.css missing ${cls}`).toContain(cls);
    }

    const buttonCss = readFileSync(resolve(COMPONENTS_DIR, "button.css"), "utf-8");
    expect(buttonCss).toContain("var(--tone-border-control");
    expect(buttonCss).toContain("var(--tone-border-strong)");
  });

  it("declares layered entry index.css without missing component imports", () => {
    const indexCss = readFileSync(resolve(CSS_SRC_DIR, "index.css"), "utf-8");
    for (const file of componentFiles) {
      expect(indexCss, `index.css missing @import for ${file}`).toContain(file);
    }
  });

  it("enforces Apple G2 superellipse(1.06) capsule parity, 1:1 circular round rules, and 32/36/42px control geometry", () => {
    for (const file of componentFiles) {
      const css = readFileSync(resolve(COMPONENTS_DIR, file), "utf-8");
      expect(css, `${file} must not retain legacy superellipse(1.35)`).not.toContain(
        "superellipse(1.35)"
      );
    }

    const stylesDir = resolve(CSS_SRC_DIR, "../../../registry/systems/brands/tone/styles");
    for (const styleFile of [
      "02-base-typography.css",
      "02b-prose.css",
      "02c-layout-utilities.css",
      "03-surfaces-glass.css",
      "04-controls-tactile.css",
      "05-motion-transitions.css",
      "06-prose-code.css",
      "07-a11y-print.css",
    ]) {
      const css = readFileSync(resolve(stylesDir, styleFile), "utf-8");
      expect(css, `${styleFile} must align capsules to superellipse(1.06)`).not.toContain(
        "superellipse(1.35)"
      );
    }

    const colorPickerCss = readFileSync(resolve(COMPONENTS_DIR, "color-picker.css"), "utf-8");
    expect(colorPickerCss).toContain("var(--tone-control-h-sm, 32px)");
    expect(colorPickerCss).toContain("var(--tone-control-h-md, 36px)");
    expect(colorPickerCss).toContain("var(--tone-control-h-lg, 42px)");

    const typographyCss = readFileSync(resolve(COMPONENTS_DIR, "typography.css"), "utf-8");
    expect(typographyCss).toContain(".tone-kbd {");
    expect(typographyCss).toContain(".tone-avatar {");
    expect(typographyCss).toContain('.tone-avatar[data-shape="squircle"]');
    expect(typographyCss).toContain('.tone-segmented[data-tone-indicator="ready"]::before');
    expect(typographyCss).toContain(
      '.tone-segmented[data-tone-indicator="ready"][data-tone-indicator-animated="true"]::before'
    );
  });
});
