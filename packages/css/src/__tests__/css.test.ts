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
});
