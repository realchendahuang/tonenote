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

  it("ships full standalone .tone-skeleton parity with delay wiring, RTL reversal, fade-in, forced-colors, and print rules", () => {
    const stylesDir = resolve(CSS_SRC_DIR, "../../../registry/systems/brands/tone/styles");
    const feedbackCss = readFileSync(resolve(COMPONENTS_DIR, "feedback.css"), "utf-8");
    const motionCss = readFileSync(resolve(stylesDir, "05-motion-transitions.css"), "utf-8");
    const a11yCss = readFileSync(resolve(stylesDir, "07-a11y-print.css"), "utf-8");

    for (const [label, css] of [
      ["feedback.css", feedbackCss],
      ["05-motion-transitions.css", motionCss],
    ] as const) {
      expect(css, `${label} missing .tone-skeleton`).toContain(".tone-skeleton {");
      expect(css, `${label} missing --tone-skel-delay on ::after`).toMatch(
        /\.tone-skeleton::after\s*\{[^}]*animation-delay:\s*var\(--tone-skel-delay,\s*0ms\)/s
      );
      expect(css, `${label} missing --tone-skeleton-shimmer token`).toContain(
        "var(--tone-skeleton-shimmer"
      );
      expect(css, `${label} missing --tone-dur-skeleton token`).toContain(
        "var(--tone-dur-skeleton"
      );
      expect(css, `${label} missing --tone-ease-skeleton token`).toContain(
        "var(--tone-ease-skeleton"
      );
      expect(css, `${label} missing RTL sweep keyframes`).toMatch(
        /@keyframes tone-skeleton-sweep-rtl\s*\{\s*from\s*\{[^}]*translate3d\(100%,\s*0,\s*0\)[^}]*\}\s*to\s*\{[^}]*translate3d\(-100%,\s*0,\s*0\)/s
      );
      expect(css, `${label} missing [dir="rtl"] sweep override`).toMatch(
        /\[dir="rtl"\]\s*\.tone-skeleton::after[\s\S]*?animation-name:\s*tone-skeleton-sweep-rtl/
      );
      expect(css, `${label} missing circle round variant`).toMatch(
        /\.tone-skeleton\[data-variant="circle"\]\s*\{[^}]*corner-shape:\s*round/s
      );
      expect(css, `${label} missing pill superellipse variant`).toMatch(
        /\.tone-skeleton\[data-variant="pill"\]\s*\{[^}]*corner-shape:\s*superellipse\(1\.06\)/s
      );
      expect(css, `${label} missing text variant`).toContain('.tone-skeleton[data-variant="text"]');
      expect(css, `${label} missing .tone-skeleton-fade-in reveal`).toMatch(
        /\.tone-skeleton-fade-in\s*\{[^}]*transition:\s*opacity\s+var\(--tone-dur-control,\s*150ms\)\s+var\(--tone-ease-out[^}]*@starting-style\s*\{[^}]*opacity:\s*0/s
      );
    }

    for (const [label, css] of [
      ["feedback.css", feedbackCss],
      ["07-a11y-print.css", a11yCss],
    ] as const) {
      expect(css, `${label} missing reduced-motion skeleton stop`).toMatch(
        /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.tone-skeleton::after[\s\S]*?\.tone-skeleton-fade-in[\s\S]*?animation:\s*none\s*!important/
      );
      expect(css, `${label} missing instant-mode skeleton stop`).toMatch(
        /\[data-tone-motion="instant"\]\s*\.tone-skeleton::after[\s\S]*?\[data-tone-motion="instant"\]\s*\.tone-skeleton-fade-in[\s\S]*?animation:\s*none\s*!important/
      );
      expect(css, `${label} missing forced-colors skeleton rules`).toMatch(
        /@media\s*\(forced-colors:\s*active\)[\s\S]*?\.tone-skeleton\s*\{[^}]*background-color:\s*Canvas[^}]*border:\s*1px solid GrayText[\s\S]*?\.tone-skeleton::after\s*\{[^}]*display:\s*none\s*!important/s
      );
      expect(css, `${label} missing print skeleton rules`).toMatch(
        /@media\s+print[\s\S]*?\.tone-skeleton\s*\{[^}]*animation:\s*none\s*!important[^}]*border:\s*1px solid var\(--tone-border\)[^}]*background-color:\s*var\(--tone-bg-subtle\)\s*!important[\s\S]*?\.tone-skeleton::after\s*\{[^}]*display:\s*none\s*!important/s
      );
    }
  });

  it("enforces Rounds 1-4 cross-framework G2 ladder, concentric scaling, spring physics, and dark specular parity", () => {
    const buttonCss = readFileSync(resolve(COMPONENTS_DIR, "button.css"), "utf-8");
    const cardCss = readFileSync(resolve(COMPONENTS_DIR, "card.css"), "utf-8");
    const inputCss = readFileSync(resolve(COMPONENTS_DIR, "input.css"), "utf-8");
    const interactiveCss = readFileSync(resolve(COMPONENTS_DIR, "interactive.css"), "utf-8");
    const overlaysCss = readFileSync(resolve(COMPONENTS_DIR, "overlays.css"), "utf-8");
    const colorPickerCss = readFileSync(resolve(COMPONENTS_DIR, "color-picker.css"), "utf-8");
    const feedbackCss = readFileSync(resolve(COMPONENTS_DIR, "feedback.css"), "utf-8");
    const typographyCss = readFileSync(resolve(COMPONENTS_DIR, "typography.css"), "utf-8");

    // 1. Complete xs / sm / md / lg + icon-* G2 radius ladder + attached-group focus elevation
    expect(buttonCss).toContain('.tone-btn[data-size="icon-xs"]');
    expect(buttonCss).toContain("calc(var(--tone-radius-md) * 0.8)");
    expect(buttonCss).toContain("calc(var(--tone-radius-md) * 1.2)");
    expect(buttonCss).toContain(".tone-btn-group > .tone-btn:focus-visible");
    expect(inputCss).toContain('.tone-textarea[data-size="sm"]');
    expect(inputCss).toContain('.tone-textarea[data-size="lg"]');
    expect(inputCss).toContain('.tone-input-group[data-size="sm"]');
    expect(inputCss).toContain('.tone-input-group[data-size="lg"]');
    expect(inputCss).toContain('[data-surface="soft"]');
    expect(inputCss).toContain('[data-surface="underline"]');
    expect(overlaysCss).toMatch(
      /\.tone-overlay-close\s*\{[^}]*border-radius:\s*calc\(var\(--tone-radius-md\)\s*\*\s*0\.8\)/s
    );
    expect(colorPickerCss).toMatch(
      /\.tone-color-picker-input\s*\{[^}]*border-radius:\s*calc\(var\(--tone-radius-md\)\s*\*\s*0\.8\)/s
    );
    expect(colorPickerCss).toMatch(
      /\.tone-color-picker-icon-btn\s*\{[^}]*border-radius:\s*calc\(var\(--tone-radius-md\)\s*\*\s*0\.8\)/s
    );

    // 2. Concentric radii scaled by var(--tone-g2-scale, 1) inside floating containers
    for (const [label, css] of [
      ["overlays.css", overlaysCss],
      ["interactive.css", interactiveCss],
      ["color-picker.css", colorPickerCss],
      ["typography.css", typographyCss],
    ] as const) {
      expect(css, `${label} missing G2-scaled concentric formula`).toContain(
        "var(--tone-g2-scale, 1)"
      );
    }

    // 3. Tactile spring physics, interactive card lift, dark specular bevels & reduced-motion skeleton hide
    expect(cardCss).toContain("translate: 0 -1px");
    expect(interactiveCss).toContain("var(--tone-ease-spring-snappy");
    expect(interactiveCss).toContain("scale: 0.94");
    expect(typographyCss).toContain("var(--tone-ease-spring-snappy");
    expect(typographyCss).toContain('.tone-separator[data-variant="fade"]');
    expect(typographyCss).toContain('.tone-kbd[data-variant="solid"]');
    expect(overlaysCss).toContain("var(--tone-specular-top), var(--tone-shadow-popover)");
    expect(feedbackCss).toMatch(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.tone-skeleton::after\s*\{[^}]*display:\s*none\s*!important[^}]*opacity:\s*0\s*!important/s
    );
    expect(feedbackCss).toMatch(
      /\[data-tone-motion="instant"\]\s*\.tone-skeleton::after\s*\{[^}]*display:\s*none\s*!important[^}]*opacity:\s*0\s*!important/s
    );
  });

  it("enforces Round 6 standalone parity: inset focus rings, hover guards, RTL logical properties & G² focus corner-shape", () => {
    const buttonCss = readFileSync(resolve(COMPONENTS_DIR, "button.css"), "utf-8");
    const autoFloorCss = readFileSync(resolve(COMPONENTS_DIR, "auto-floor.css"), "utf-8");
    const interactiveCss = readFileSync(resolve(COMPONENTS_DIR, "interactive.css"), "utf-8");
    const typographyCss = readFileSync(resolve(COMPONENTS_DIR, "typography.css"), "utf-8");

    // 1. Sticky-hover guards on attached button groups & custom scrollbar thumbs
    expect(buttonCss).toMatch(
      /@media\s*\(hover:\s*hover\)\s*\{\s*\.tone-btn-group\[data-attached="true"\]\s*>\s*\.tone-btn:hover\s*\{/s
    );
    expect(autoFloorCss).toMatch(
      /@media\s*\(hover:\s*hover\)\s*\{\s*\.tone-app::-webkit-scrollbar-thumb:hover\s*\{/s
    );

    // 2. Unclippable inset focus ring parity (.tone-focus-inset / clickable table rows + forced-colors)
    expect(interactiveCss).toContain(".tone-focus-inset:focus-visible,");
    expect(interactiveCss).toContain("tr.tone-focus:focus-visible {");
    expect(interactiveCss).toContain("inset 0 0 0 2px var(--tone-accent)");
    expect(interactiveCss).toMatch(
      /@media\s*\(forced-colors:\s*active\)[\s\S]*?\.tone-focus-inset:focus-visible/
    );

    // 3. RTL logical properties for Drawer & logical Sheet sides (start/end) + focus corner-shape
    expect(typographyCss).toMatch(/\.tone-drawer-content\s*\{[^}]*inset-inline:\s*0;/s);
    expect(typographyCss).toContain('.tone-sheet-content[data-side="start"]');
    expect(typographyCss).toContain('.tone-sheet-content[data-side="end"]');
    expect(interactiveCss).toMatch(
      /\.tone-accordion-trigger:focus-visible\s*\{[^}]*corner-shape:\s*var\(--tone-corner-shape/s
    );
    expect(typographyCss).toMatch(
      /\.tone-breadcrumb a:focus-visible\s*\{[^}]*corner-shape:\s*var\(--tone-corner-shape/s
    );
  });

  it("enforces unified Pure-CSS Liquid Glass parity across overlays, active droplet pills, Fresnel G² rims & solid fallbacks", () => {
    const overlaysCss = readFileSync(resolve(COMPONENTS_DIR, "overlays.css"), "utf-8");
    const interactiveCss = readFileSync(resolve(COMPONENTS_DIR, "interactive.css"), "utf-8");
    const typographyCss = readFileSync(resolve(COMPONENTS_DIR, "typography.css"), "utf-8");
    const colorPickerCss = readFileSync(resolve(COMPONENTS_DIR, "color-picker.css"), "utf-8");

    // 1. Standalone 3-primitive unified Liquid Glass (.tone-glass-bar / .tone-glass-floating / .tone-glass-pill-active)
    expect(overlaysCss).toContain(
      "@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))"
    );
    expect(overlaysCss).toContain("background-color: var(--tone-glass-bar-bg);");
    expect(overlaysCss).toContain("background-color: var(--tone-glass-floating-bg);");
    expect(overlaysCss).toContain("background-color: var(--tone-glass-pill-bg);");
    expect(overlaysCss).toContain("blur(var(--tone-glass-floating-blur");
    expect(overlaysCss).toContain("blur(var(--tone-glass-bar-blur");
    expect(overlaysCss).toContain("blur(var(--tone-glass-pill-blur");
    expect(overlaysCss).toMatch(/\.tone-glass-floating::before[\s\S]*?corner-shape:\s*inherit;/s);
    expect(overlaysCss).toMatch(
      /\[data-tone-surface="solid"\][\s\S]*?\.tone-glass-floating[\s\S]*?backdrop-filter:\s*none;/s
    );

    // 2. Overlay & active droplet pill recipes consume unified glass tokens inside @supports
    for (const [label, css, token] of [
      ["interactive.css (tabs/select)", interactiveCss, "--tone-glass-pill-bg"],
      ["interactive.css (select)", interactiveCss, "--tone-glass-floating-bg"],
      ["typography.css (pagination/segmented)", typographyCss, "--tone-glass-pill-bg"],
      ["typography.css (sheet/drawer/menu)", typographyCss, "--tone-glass-floating-bg"],
      ["color-picker.css (format pill)", colorPickerCss, "--tone-glass-pill-bg"],
    ] as const) {
      expect(css, `${label} missing @supports backdrop-filter`).toContain(
        "@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))"
      );
      expect(css, `${label} missing ${token}`).toContain(token);
      expect(css, `${label} must not emit data-tone-glass-clarity`).not.toContain(
        "data-tone-glass-clarity"
      );
    }
    expect(overlaysCss).not.toContain("data-tone-glass-clarity");
  });
});
