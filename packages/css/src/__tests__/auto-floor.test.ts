import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { auditBrandComplianceRules } from "../../../core/src/audit.ts";
import {
  buildTailwindV4ThemeCss,
  buildToneTailwindBridgeCss,
  buildToneTailwindInlineBlock,
} from "../../../core/src/export-tailwind.ts";
import type { SystemManifest } from "../../../core/src/types.ts";

const ROOT = resolve(import.meta.dirname, "../../../..");
const CSS_SRC_DIR = resolve(import.meta.dirname, "..");
const AUTO_FLOOR_PATH = resolve(CSS_SRC_DIR, "components/auto-floor.css");
const FEEDBACK_CSS_PATH = resolve(CSS_SRC_DIR, "components/feedback.css");
const INDEX_CSS_PATH = resolve(CSS_SRC_DIR, "index.css");
const TONE_PACK_DIR = resolve(ROOT, "registry/systems/brands/tone");
const TACTILE_CSS_PATH = resolve(TONE_PACK_DIR, "styles/04-controls-tactile.css");

describe("Tone UI CSS Gravity Floor (auto-floor.css) & Tailwind v4 @theme Bridge", () => {
  const autoFloorCss = readFileSync(AUTO_FLOOR_PATH, "utf-8");
  const indexCss = readFileSync(INDEX_CSS_PATH, "utf-8");

  it("imports auto-floor.css cleanly in index.css without double-wrapping its internal @layer blocks", () => {
    expect(indexCss).toContain("@layer tone.tokens, tone.base, tone.components, tone.utilities;");
    expect(indexCss).toContain('@import "./components/auto-floor.css";');
    expect(indexCss).not.toMatch(/@import\s+["']\.\/components\/auto-floor\.css["']\s+layer\(/);

    const pkgJson = JSON.parse(readFileSync(resolve(CSS_SRC_DIR, "../package.json"), "utf-8")) as {
      exports: Record<string, string>;
    };
    expect(pkgJson.exports["./components/auto-floor.css"]).toBe("./src/components/auto-floor.css");
  });

  it("uses zero transition-all, zero hardcoded hex colors, and passes Tone UI compliance audit", () => {
    expect(autoFloorCss).not.toMatch(/\btransition-all\b/);
    expect(autoFloorCss).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);

    const audit = auditBrandComplianceRules({ slug: "tone", css: autoFloorCss });
    expect(audit.violations).toEqual([]);
    expect(audit.passed).toBe(true);
  });

  it("provides bare-HTML semantic floor under .tone-app inside @layer tone.base", () => {
    expect(autoFloorCss).toContain("@layer tone.base {");
    expect(autoFloorCss).toContain(".tone-app {");
    expect(autoFloorCss).toContain("var(--tone-corner-shape");
    expect(autoFloorCss).toContain("var(--tone-shadow-focus)");
    expect(autoFloorCss).toContain(".tone-scrollbar");

    const bareTags = [
      ".tone-app h1",
      ".tone-app h2",
      ".tone-app h3",
      ".tone-app h4",
      ".tone-app p",
      ".tone-app a",
      ".tone-app button",
      ".tone-app\n        input",
      ".tone-app select",
      ".tone-app textarea",
      ".tone-app table",
      ".tone-app th",
      ".tone-app td",
      ".tone-app dialog",
      ".tone-app hr",
      ".tone-app fieldset",
      ".tone-app details",
      ".tone-app code",
      ".tone-app pre",
      ".tone-app kbd",
    ];
    for (const selector of bareTags) {
      expect(autoFloorCss).toContain(selector);
    }

    // Bare UI links stay un-underlined inside .tone-app; prose underlines live strictly on .tone-prose a
    expect(autoFloorCss).toMatch(
      /:where\(\.tone-app a\)\s*\{[\s\S]*?text-decoration-line:\s*none;/
    );
    expect(autoFloorCss).toMatch(
      /:where\(\.tone-app \.tone-prose a\)\s*\{[\s\S]*?text-decoration-line:\s*underline;/
    );
  });

  it("ships coarse-grained layout slot recipes in auto-floor.css and delegates borderless empty wells to feedback.css / 04-controls-tactile.css", () => {
    expect(autoFloorCss).toContain("@layer tone.components {");
    const slotRecipes = [
      ".tone-page",
      ".tone-stack",
      ".tone-section",
      ".tone-section-header",
      ".tone-settings-group",
      ".tone-settings-row",
      ".tone-metric-grid",
      ".tone-toolbar",
    ];
    for (const cls of slotRecipes) {
      expect(autoFloorCss).toContain(`${cls} {`);
    }

    // auto-floor.css must NOT re-declare or override .tone-empty-state with dashed borders
    expect(autoFloorCss).not.toMatch(/\.tone-empty-state\s*\{/);
    expect(autoFloorCss).not.toMatch(/border[^;]*dashed/);

    // Canonical borderless .tone-empty-state / .tone-status-view lives in feedback.css
    const feedbackCss = readFileSync(FEEDBACK_CSS_PATH, "utf-8");
    const emptyStateBlock = feedbackCss.match(
      /\.tone-empty-state,\s*\.tone-status-view\s*\{[\s\S]*?\}/
    );
    expect(emptyStateBlock?.[0]).toBeTruthy();
    expect(emptyStateBlock?.[0]).toContain("border: 0;");
    expect(emptyStateBlock?.[0]).toContain("background-color: var(--tone-bg-subtle);");
    expect(emptyStateBlock?.[0]).toContain("border-radius: var(--tone-radius-lg);");
    expect(emptyStateBlock?.[0]).not.toContain("dashed");

    // Canonical borderless .tone-empty-well lives in styles/04-controls-tactile.css
    const tactileCss = readFileSync(TACTILE_CSS_PATH, "utf-8");
    const emptyWellBlock = tactileCss.match(/\.tone-empty-well\s*\{[\s\S]*?\}/);
    expect(emptyWellBlock?.[0]).toBeTruthy();
    expect(emptyWellBlock?.[0]).toContain("border: 0;");
    expect(emptyWellBlock?.[0]).toContain("background-color: var(--tone-bg-subtle);");
    expect(emptyWellBlock?.[0]).toContain("border-radius: var(--tone-radius-lg);");
    expect(emptyWellBlock?.[0]).not.toContain("dashed");
  });

  it("includes nested-card auto-healing and micro-text / heavy-weight self-healing guardrails", () => {
    expect(autoFloorCss).toContain('.tone-card .tone-card:not([data-tone-nested="preserve"])');
    expect(autoFloorCss).toContain(
      '[data-slot="card"] [data-slot="card"]:not([data-tone-nested="preserve"])'
    );
    expect(autoFloorCss).toContain("background-color: var(--tone-bg-subtle);");
    expect(autoFloorCss).toContain("box-shadow: none;");
    expect(autoFloorCss).toContain("border-radius: var(--tone-radius-md);");

    expect(autoFloorCss).toContain("@layer tone.utilities {");
    expect(autoFloorCss).toContain("data-tone-preserve-weight");
    expect(autoFloorCss).toContain("data-tone-preserve-size");
    expect(autoFloorCss).toContain("prefers-reduced-motion: reduce");
    expect(autoFloorCss).toContain('[data-tone-motion="instant"]');
    expect(autoFloorCss).toContain('.tone-app[data-tone-motion="instant"]');
  });

  it("compiles auto-floor.css into dist/tone.css with proper top-level cascade layers", () => {
    const distToneCssPath = resolve(ROOT, "packages/css/dist/tone.css");
    if (!existsSync(distToneCssPath)) return;

    const compiled = readFileSync(distToneCssPath, "utf-8");
    expect(compiled).toContain("@layer tone.tokens, tone.base, tone.components, tone.utilities;");
    expect(compiled).toContain(".tone-app {");
    expect(compiled).toContain(".tone-settings-group {");
    expect(compiled).toContain('.tone-card .tone-card:not([data-tone-nested="preserve"])');
  });

  it("enhances Tailwind CSS v4 @theme bridge with Tone radii, shadows, fonts, and shadcn gravity aliases", () => {
    const manifest = JSON.parse(
      readFileSync(resolve(TONE_PACK_DIR, "pack.json"), "utf-8")
    ) as SystemManifest;
    const tokensCss = readFileSync(resolve(TONE_PACK_DIR, "tokens.css"), "utf-8");

    const twCss = buildTailwindV4ThemeCss({ manifest, tokensCss }, { includeCjk: true });
    expect(twCss).toContain("@custom-variant dark");
    expect(twCss).toContain('[data-tone-mode="dark"]');
    expect(twCss).toContain("@theme {");
    expect(twCss).toContain(".dark {");
    expect(twCss).toContain("@theme inline {");
    expect(twCss.match(/--color-background:/g)?.length).toBe(1);

    // Existing --color-tone-* tokens preserved
    for (const existingVar of [
      "--color-tone-bg: var(--tone-bg);",
      "--color-tone-surface: var(--tone-bg-surface);",
      "--color-tone-ink: var(--tone-ink);",
      "--color-tone-border: var(--tone-border);",
      "--radius-tone-md: var(--tone-radius-md);",
      "--shadow-tone-sm: var(--tone-shadow-sm);",
    ]) {
      expect(twCss).toContain(existingVar);
    }

    // New Tailwind gravity mappings (radii, shadows, fonts, shadcn aliases)
    for (const gravityPrefix of [
      "--font-sans: var(--tone-font-sans,",
      "--font-mono: var(--tone-font-mono,",
      "--font-display: var(--tone-font-display,",
      "--radius-sm: var(--tone-radius-sm,",
      "--radius-md: var(--tone-radius-md,",
      "--radius-lg: var(--tone-radius-lg,",
      "--radius-xl: var(--tone-radius-xl,",
      "--shadow-xs: var(--tone-shadow-xs,",
      "--shadow-sm: var(--tone-shadow-sm,",
      "--shadow-md: var(--tone-shadow-md,",
      "--shadow-lg: var(--tone-shadow-lg,",
      "--color-background: var(--tone-bg, var(--color-brand-bg));",
      "--color-foreground: var(--tone-ink, var(--color-brand-ink));",
      "--color-card: var(--tone-bg-card, var(--color-brand-surface));",
      "--color-muted-foreground: var(--tone-ink-muted, var(--color-brand-ink-muted));",
      "--color-border: var(--tone-border, var(--color-brand-border));",
      "--color-ring: var(--tone-ring, var(--color-brand-ring));",
    ]) {
      expect(twCss).toContain(gravityPrefix);
    }

    // Standalone bridge avoids duplicate @theme inline declarations and includes Tone shadows
    const bridgeCss = buildToneTailwindBridgeCss(tokensCss);
    expect(bridgeCss).toContain("--shadow-xs: var(--tone-shadow-xs);");
    expect(bridgeCss).toContain("--shadow-sm: var(--tone-shadow-sm);");
    expect(bridgeCss).toContain("--shadow-md: var(--tone-shadow-md);");
    expect(bridgeCss).toContain("--shadow-lg: var(--tone-shadow-lg);");
    expect(bridgeCss).toContain("--brand-accent-foreground: var(--tone-ink-on-accent);");
    expect(bridgeCss.match(/--color-background:/g)?.length).toBe(1);

    // Inline helper respects includeGravityAliases opt-out
    const strippedInline = buildToneTailwindInlineBlock(tokensCss, {
      includeGravityAliases: false,
    });
    expect(strippedInline).toContain("--color-tone-bg: var(--tone-bg);");
    expect(strippedInline).not.toContain("--color-background:");

    // Regression guard: zero self-referential CSS custom property cycles inside @theme inline
    const inlineMatch = twCss.match(/@theme inline \{([\s\S]*?)\n\}/);
    expect(inlineMatch).not.toBeNull();
    const inlineDecls = (inlineMatch?.[1] ?? "")
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.startsWith("--"));
    expect(inlineDecls.length).toBeGreaterThan(20);
    for (const decl of inlineDecls) {
      const m = decl.match(/^(--[a-z0-9-]+)\s*:\s*([\s\S]+);$/);
      expect(m).not.toBeNull();
      const [, prop, value] = m!;
      expect(value).not.toMatch(new RegExp(`var\\(\\s*${prop}(?=[\\s,)])`));
    }
  });
});
