import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { deflateRawSync, inflateRawSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { tonenoteGalleryIndex } from "../generated/gallery-index.ts";
import { tonenoteManifestIndex } from "../generated/manifest-index.ts";
import {
  appendCjkRulesToCss,
  blendHexColors,
  buildDtcgTokens,
  buildDualThemeComparisonCss,
  buildFigmaVariables,
  buildGalleryEntry,
  buildShadcnCssVariables,
  buildSingleFilePrompt,
  buildSystemZipBytes,
  buildSystemZipBytesCompressed,
  buildTailwindV4ThemeCss,
  buildToneTailwindBridgeCss,
  compositeOver,
  computeWcagContrast,
  contrastRatio,
  createZipArchive,
  exportCompose,
  exportMiniProgram,
  exportSwiftUI,
  extractBrandTokens,
  getThemeCluster,
  isCssColorValue,
  isOpaqueColorValue,
  normalizeColorOutput,
  normalizeHexOrNull,
  parseColor,
  parseColorSrgb,
  parseHexColor,
  parseHslColor,
  parseRgbColor,
  pickReadableForeground,
  relativeLuminance,
  renderDesignMd,
  renderSkillMd,
  renderTokensCss,
  scopeSystemCss,
  THEME_CLUSTER_GROUPS,
  THEME_CLUSTER_IDS,
  TONE_UI_VERSION,
  type SystemKind,
  type SystemManifest,
  type SystemOpenSourceProvenance,
  type SystemPack,
  type SystemReferenceLink,
} from "../index.ts";

function loadAllSystemPacksFromDisk(): SystemPack[] {
  const systemsRoot = resolve(import.meta.dirname, "../../../../registry/systems");
  const groups: Array<{ kind: SystemKind; root: string }> = [
    { kind: "brand", root: join(systemsRoot, "brands") },
    { kind: "theme", root: join(systemsRoot, "themes") },
  ];

  const packs: SystemPack[] = [];
  for (const group of groups) {
    const dirs = readdirSync(group.root, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
      .map((entry) => entry.name)
      .sort((a, b) => {
        const aId = (
          JSON.parse(readFileSync(join(group.root, a, "pack.json"), "utf-8")) as SystemManifest
        ).id;
        const bId = (
          JSON.parse(readFileSync(join(group.root, b, "pack.json"), "utf-8")) as SystemManifest
        ).id;
        return aId.localeCompare(bId);
      });

    for (const dir of dirs) {
      const base = join(group.root, dir);
      const manifest = JSON.parse(readFileSync(join(base, "pack.json"), "utf-8")) as SystemManifest;
      const examples: Record<string, string> = {};
      for (const scene of manifest.scenes) {
        if (scene.id === "primitives") continue;
        const scenePath = join(base, scene.file);
        if (existsSync(scenePath)) {
          examples[scene.id] = readFileSync(scenePath, "utf-8");
        }
      }
      packs.push({
        manifest,
        skillMd: readFileSync(join(base, "SKILL.md"), "utf-8"),
        designMd: readFileSync(join(base, "DESIGN.md"), "utf-8"),
        tokensCss: readFileSync(join(base, "tokens.css"), "utf-8"),
        primitivesCode: readFileSync(join(base, "primitives.tsx"), "utf-8"),
        examples,
      });
    }
  }
  return packs;
}

const tonenoteBundle = { systems: loadAllSystemPacksFromDisk() };

describe("@tonenote/core system pack engine", () => {
  it("separates brands and themes cleanly across disk, gallery-index, and manifest-index", () => {
    const diskSlugs = tonenoteBundle.systems.map((s) => s.manifest.slug);
    expect(diskSlugs.length).toBe(212);
    expect(tonenoteGalleryIndex.systems.map((s) => s.slug)).toEqual(diskSlugs);
    expect(tonenoteManifestIndex.systems.map((s) => s.slug)).toEqual(diskSlugs);
    expect(tonenoteManifestIndex.contentHash).toMatch(/^[a-f0-9]{16}$/);
    expect(tonenoteGalleryIndex.contentHash).toBe(tonenoteManifestIndex.contentHash);

    const brands = tonenoteManifestIndex.systems.filter((s) => s.kind === "brand");
    const themes = tonenoteManifestIndex.systems.filter((s) => s.kind === "theme");
    expect(brands).toHaveLength(111);
    expect(themes).toHaveLength(101);

    // Brands come first (TN-BRAND-001..N), Themes follow (TN-THEME-001..N)
    brands.forEach((b, idx) => {
      expect(b.id).toBe(`TN-BRAND-${String(idx + 1).padStart(3, "0")}`);
      expect(b.category).not.toBe("style-theme");
    });
    themes.forEach((t, idx) => {
      expect(t.id).toBe(`TN-THEME-${String(idx + 1).padStart(3, "0")}`);
      expect(t.category).toBe("style-theme");
    });

    expect(tonenoteManifestIndex.systems.filter((s) => s.openSource).length).toBeGreaterThanOrEqual(
      94
    );
    expect(
      tonenoteManifestIndex.systems.filter((s) => s.references && s.references.length > 0).length
    ).toBeGreaterThanOrEqual(146);

    for (const pack of tonenoteBundle.systems) {
      expect(pack.skillMd.length).toBeGreaterThan(400);
      expect(pack.designMd.length).toBeGreaterThan(1500);
      expect(pack.tokensCss).toContain(":root");
      if (pack.manifest.supportsModes.includes("dark")) {
        expect(pack.tokensCss).toContain(".dark");
      }
      expect(pack.primitivesCode.length).toBeGreaterThan(200);
      expect(Object.keys(pack.examples).sort()).toEqual([
        "auth-and-settings",
        "content-or-chat",
        "landing",
        "workspace",
      ]);

      expect(pack.manifest.iconStrategy).toBeDefined();
      expect(pack.manifest.iconStrategy?.strokeWidth).toBeGreaterThan(0);
      expect(pack.manifest.motionSignature).toBeDefined();
      expect(pack.manifest.motionSignature?.primaryCurve.length).toBeGreaterThan(3);
    }
  });

  it("isolates system CSS safely with scopeSystemCss (XSS hardening, body.dark, :not(.dark), keyframes)", () => {
    for (const pack of tonenoteBundle.systems) {
      const slug = pack.manifest.slug;
      const scoped = scopeSystemCss(pack.tokensCss, slug);

      expect(scoped).not.toContain("@import url");
      expect(scoped).toContain(`[data-tn-brand="${slug}"]`);
      if (pack.manifest.supportsModes.includes("dark")) {
        expect(scoped).toContain(`[data-tn-brand="${slug}"][data-tn-mode="dark"]`);
      }
      expect(scoped).not.toContain(`[data-tn-brand="${slug}"] 0%`);
      expect(scoped).not.toContain(`[data-tn-brand="${slug}"] from`);
      expect(scoped).toContain("@keyframes ");
    }

    // Preserve namespaced keyframes
    const apple = tonenoteBundle.systems.find((s) => s.manifest.slug === "apple")!;
    const scopedApple = scopeSystemCss(apple.tokensCss, "apple");
    expect(scopedApple).toContain('[data-tn-brand="apple"] .apple-lg-regular');
    expect(scopedApple).toContain('[data-tn-brand="apple"][data-tn-mode="dark"] .apple-lg-regular');
    expect(scopedApple).toContain("@keyframes apple-sheet-enter");
    expect(scopedApple).toContain("@keyframes apple-halo-breathe");

    const claude = tonenoteBundle.systems.find((s) => s.manifest.slug === "claude")!;
    const scopedClaude = scopeSystemCss(claude.tokensCss, "claude");
    expect(scopedClaude).toContain("@keyframes claude-thinking-pulse");

    // Verify .tn-prose-cjk matches the root element directly (not only descendants)
    const scopedClaudeCjk = scopeSystemCss(appendCjkRulesToCss(claude.tokensCss, true), "claude");
    expect(scopedClaudeCjk).toContain('[data-tn-brand="claude"].tn-prose-cjk');
    expect(scopedClaudeCjk).toContain(
      '[data-tn-brand="claude"].tn-prose-cjk :is(p, li, blockquote)'
    );

    const notion = tonenoteBundle.systems.find((s) => s.manifest.slug === "notion")!;
    const scopedNotion = scopeSystemCss(notion.tokensCss, "notion");
    expect(scopedNotion).toContain("@keyframes notion-popover-enter");
    expect(scopedNotion).toContain("@keyframes notion-shimmer-sweep");

    // Security & selector edge-case hardening
    const hostileCss = `
      :root { --demo-bg: #fff; }
      body.dark { --demo-bg: #000; }
      :root:not(.dark) .demo-light { color: #111; }
      /* </style><script>alert(1)</script> */
      .evil { background: url(javascript:alert(1)); width: expression(alert(1)); animation: fadeIn 200ms ease; }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    `;
    const hardened = scopeSystemCss(hostileCss, "demo");
    expect(hardened).not.toContain("</style>");
    expect(hardened).toContain("<\\/style>");
    expect(hardened).not.toMatch(/javascript\s*:/i);
    expect(hardened).not.toMatch(/expression\s*\(/i);
    expect(hardened).toContain('[data-tn-brand="demo"][data-tn-mode="dark"]');
    expect(hardened).toContain('[data-tn-brand="demo"]:not([data-tn-mode="dark"]) .demo-light');
    expect(hardened).toContain("@keyframes demo-fadeIn");
    expect(hardened).toContain("animation: demo-fadeIn 200ms ease");
  });

  it("auto-injects fontImportUrls, neutral CJK rules, and pack.json endpoints", () => {
    const linear = tonenoteBundle.systems.find((s) => s.manifest.slug === "linear")!;
    const linearCss = renderTokensCss(linear, { includeCjk: true });
    for (const url of linear.manifest.fontImportUrls) {
      expect(linearCss).toContain(`@import url("${url}");`);
    }
    expect(linearCss).toContain(".tn-prose-cjk");
    expect(linearCss).toContain("PingFang SC");
    expect(linearCss).toContain("Hiragino Sans GB");

    const claude = tonenoteBundle.systems.find((s) => s.manifest.slug === "claude")!;
    const claudeCss = renderTokensCss(claude, { includeCjk: false });
    const importMatches = claudeCss.match(/@import url\(/g) ?? [];
    expect(importMatches.length).toBe(claude.manifest.fontImportUrls.length);

    const apple = tonenoteBundle.systems.find((s) => s.manifest.slug === "apple")!;
    const appleDesignCjk = renderDesignMd(apple, { includeCjk: true });
    expect(appleDesignCjk).toContain("CJK + Latin Mixed Typography Rules");
    expect(appleDesignCjk).not.toContain("--font-anthropic-serif");
    expect(appleDesignCjk).not.toContain("Anthropic");

    const skill = renderSkillMd(linear, {
      origin: "https://tonenote.chendahuang.com",
      includeCjk: true,
    });
    expect(skill).toContain("## Font Loading");
    expect(skill).toContain('<link rel="stylesheet" href="https://fonts.googleapis.com/');
    expect(skill).toContain("https://tonenote.chendahuang.com/packs/linear/pack.json");
    expect(skill).toContain("https://tonenote.chendahuang.com/packs/linear/tokens.json");
    expect(skill).toContain("https://tonenote.chendahuang.com/packs/linear/figma-variables.json");
    expect(skill).toContain("https://tonenote.chendahuang.com/packs/linear/DESIGN.md?cjk=1");

    // Style Theme without openSource uses Inspiration & References heading when references exist
    const kyoto = tonenoteBundle.systems.find((s) => s.manifest.slug === "kyoto-matcha-tea")!;
    const kyotoSkill = renderSkillMd(kyoto, { origin: "https://tonenote.chendahuang.com" });
    expect(kyotoSkill).toContain(
      "https://tonenote.chendahuang.com/packs/kyoto-matcha-tea/pack.json"
    );
    if (
      kyoto.manifest.references &&
      kyoto.manifest.references.length > 0 &&
      !kyoto.manifest.openSource
    ) {
      expect(kyotoSkill).toContain("## Inspiration & References");
    }

    // Empty sceneIds yields slim Spec + Token prompt
    const slimPrompt = buildSingleFilePrompt(claude, {
      sceneIds: [],
      includeCjk: false,
    });
    expect(slimPrompt).toContain("Part 1: Workflow");
    expect(slimPrompt).toContain("Part 2: Design System Specification");
    expect(slimPrompt).toContain("Part 3: CSS Tokens");
    expect(slimPrompt).not.toContain("Part 4: Signature Primitives");
    expect(slimPrompt).not.toContain("Part 5: Bespoke Full-Page Reference Examples");

    const partialPrompt = buildSingleFilePrompt(claude, {
      sceneIds: ["primitives", "landing"],
      includeCjk: true,
    });
    expect(partialPrompt).toContain("Part 4: Signature Primitives");
    expect(partialPrompt).toContain("### Reference Example: `examples/landing.tsx`");
    expect(partialPrompt).not.toContain("### Reference Example: `examples/workspace.tsx`");
  });

  it("exports valid W3C DTCG 2025.10 and Figma Variables native JSON across all system packs", () => {
    for (const pack of tonenoteBundle.systems) {
      const dtcg = buildDtcgTokens(pack);
      expect(dtcg.$schema).toBe("https://www.designtokens.org/tr/2025.10/format/");
      expect(dtcg.$extensions["com.tonenote"].format).toBe("w3c-dtcg-2025.10");
      expect(dtcg.$extensions["com.tonenote"].slug).toBe(pack.manifest.slug);
      expect(Object.keys(dtcg.color).length).toBeGreaterThanOrEqual(3);

      const figma = buildFigmaVariables(pack);
      expect(figma.$extensions["com.figma"].collectionName).toContain(pack.manifest.name.en);
      expect(Object.keys(figma.color).length).toBeGreaterThanOrEqual(3);
      const firstColor = Object.values(figma.color)[0];
      expect(firstColor.$type).toBe("color");
      expect(firstColor.$extensions["com.figma"].codeSyntax.WEB).toMatch(/^var\(--/);
      expect(firstColor.$extensions["com.figma"].scopes.length).toBeGreaterThan(0);
    }

    const claude = tonenoteBundle.systems.find((s) => s.manifest.slug === "claude")!;
    const claudeDtcg = buildDtcgTokens(claude);
    const firstDtcgColor = Object.values(claudeDtcg.color)[0];
    expect(firstDtcgColor.$type).toBe("color");
    expect(firstDtcgColor.$value).toMatchObject({ colorSpace: "srgb" });
    expect(Object.keys(claudeDtcg.fontFamily).length).toBeGreaterThan(0);
  });

  it("creates valid PKZIP archives containing pack.json with STORE and DEFLATE compression", async () => {
    const sampleText = "ToneNote Design System Context Pack ".repeat(40);
    const storeZip = createZipArchive([{ name: "hello.txt", content: sampleText }]);
    const deflateZip = createZipArchive([{ name: "hello.txt", content: sampleText }], {
      compress: (data) => {
        const out = deflateRawSync(data, { level: 9 });
        return new Uint8Array(out.buffer, out.byteOffset, out.byteLength);
      },
    });

    expect(storeZip[0]).toBe(0x50);
    expect(storeZip[1]).toBe(0x4b);
    expect(storeZip[2]).toBe(0x03);
    expect(storeZip[3]).toBe(0x04);
    expect(storeZip[8]).toBe(0); // STORE
    expect(deflateZip[8]).toBe(8); // DEFLATE
    expect(deflateZip.byteLength).toBeLessThan(storeZip.byteLength * 0.25);

    const nameLen = new DataView(deflateZip.buffer).getUint16(26, true);
    const compSize = new DataView(deflateZip.buffer).getUint32(18, true);
    const compressedSlice = deflateZip.subarray(30 + nameLen, 30 + nameLen + compSize);
    expect(inflateRawSync(compressedSlice).toString("utf-8")).toBe(sampleText);

    const apple = tonenoteBundle.systems.find((s) => s.manifest.slug === "apple")!;
    const appleStore = buildSystemZipBytes(apple, {
      origin: "https://tonenote.chendahuang.com",
      includeCjk: true,
    });
    const appleDeflate = await buildSystemZipBytesCompressed(apple, {
      origin: "https://tonenote.chendahuang.com",
      includeCjk: true,
    });
    expect(appleDeflate[0]).toBe(0x50);
    expect(appleDeflate[1]).toBe(0x4b);
    expect(appleDeflate[8]).toBe(8);
    expect(appleDeflate.byteLength).toBeLessThan(appleStore.byteLength * 0.35);

    const storeText = new TextDecoder().decode(appleStore);
    expect(storeText).toContain("apple/pack.json");
    expect(storeText).not.toContain("apple/brand.json");
    expect(storeText).toContain("apple/tokens.css");
    expect(storeText).toContain("apple/tailwind-v4.css");
    expect(storeText).toContain("apple/shadcn-theme.css");
    expect(storeText).toContain("apple/tokens.json");
    expect(storeText).toContain("apple/figma-variables.json");
    expect(storeText).toContain("apple/SKILL.md");
    expect(storeText).toContain("apple/examples/landing.tsx");
    expect(storeText).toContain("@theme {");
    expect(storeText).toContain("--color-brand-bg:");
    expect(storeText).toContain("--card-foreground:");
  });

  it("generates deterministic Tailwind CSS v4 @theme and shadcn/ui CSS presets across all packs", () => {
    const requiredTailwindVars = [
      "--color-brand-bg:",
      "--color-brand-surface:",
      "--color-brand-ink:",
      "--color-brand-ink-muted:",
      "--color-brand-primary:",
      "--color-brand-primary-fg:",
      "--color-brand-secondary:",
      "--color-brand-accent:",
      "--color-brand-border:",
      "--color-brand-ring:",
      "--font-display:",
      "--font-sans:",
      "--font-mono:",
      "--radius-card:",
      "--radius-control:",
      "--radius-pill:",
    ];

    const requiredShadcnVars = [
      "--background:",
      "--foreground:",
      "--card:",
      "--card-foreground:",
      "--popover:",
      "--popover-foreground:",
      "--primary:",
      "--primary-foreground:",
      "--secondary:",
      "--secondary-foreground:",
      "--muted:",
      "--muted-foreground:",
      "--accent:",
      "--accent-foreground:",
      "--destructive:",
      "--destructive-foreground:",
      "--border:",
      "--input:",
      "--ring:",
      "--radius:",
      "--chart-1:",
      "--sidebar:",
      "--font-sans:",
      "--font-mono:",
    ];

    for (const pack of tonenoteBundle.systems) {
      const tw = buildTailwindV4ThemeCss(pack);
      const sh = buildShadcnCssVariables(pack);

      expect(tw).toBe(buildTailwindV4ThemeCss(pack));
      expect(sh).toBe(buildShadcnCssVariables(pack));

      const twBeforeInline = tw.split("@theme inline")[0];
      expect(tw).not.toContain("undefined");
      expect(twBeforeInline).not.toMatch(/var\(--/);
      expect(tw).not.toMatch(/gradient\(/i);
      expect(tw).toContain("@custom-variant dark");
      expect(tw).toContain("@theme {");
      expect(tw).toContain(".dark {");
      for (const token of requiredTailwindVars) {
        expect(tw).toContain(token);
      }

      const shBeforeInline = sh.split("@theme inline")[0];
      expect(sh).not.toContain("undefined");
      expect(shBeforeInline).not.toMatch(/var\(--/);
      expect(sh).not.toMatch(/gradient\(/i);
      expect(sh).toContain(":root {");
      expect(sh).toContain(".dark {");
      expect(sh).toContain("@theme inline {");
      for (const token of requiredShadcnVars) {
        expect(sh).toContain(token);
      }

      const rootBlock = sh.match(/:root \{([\s\S]*?)\n\}/)?.[1] ?? "";
      const darkBlock = sh.match(/\.dark \{([\s\S]*?)\n\}/)?.[1] ?? "";
      const rootBg = rootBlock.match(/  --background:\s*([^;]+);/)?.[1]?.trim();
      const darkBg = darkBlock.match(/  --background:\s*([^;]+);/)?.[1]?.trim();
      const rootFg = rootBlock.match(/  --foreground:\s*([^;]+);/)?.[1]?.trim();
      const darkFg = darkBlock.match(/  --foreground:\s*([^;]+);/)?.[1]?.trim();
      expect(rootBg).toBeTruthy();
      expect(darkBg).toBeTruthy();
      expect(rootBg).not.toBe(darkBg);
      expect(rootFg).not.toBe(darkFg);
      expect(rootBg).not.toBe(rootFg);
      expect(darkBg).not.toBe(darkFg);
    }

    const claude = tonenoteBundle.systems.find((s) => s.manifest.slug === "claude")!;
    const claudeTw = buildTailwindV4ThemeCss(claude);
    const claudeSh = buildShadcnCssVariables(claude);
    expect(claudeTw).toContain("@import url(");
    expect(claudeTw).toContain("--color-brand-bg: #faf9f5;");
    expect(claudeTw).toContain("--color-brand-primary: #d97757;");
    expect(claudeTw).toContain("--color-brand-primary-fg: #ffffff;");
    expect(claudeTw).toContain("--color-swatch-terracotta-clay: #d97757;");
    expect(claudeTw).toContain('--font-serif: "Newsreader"');
    expect(claudeTw).toContain("--radius-card: 12px;");
    expect(claudeSh).toContain("--background: #faf9f5;");
    expect(claudeSh).toContain("--foreground: #141413;");
    expect(claudeSh).toContain("--primary: #d97757;");
    expect(claudeSh).toContain("--radius: 8px;");

    const linear = tonenoteBundle.systems.find((s) => s.manifest.slug === "linear")!;
    const linearTw = buildTailwindV4ThemeCss(linear);
    const linearSh = buildShadcnCssVariables(linear);
    expect(linearTw).toContain("dark-first");
    expect(linearTw).toContain("--color-brand-primary: #5e6ad2;");
    const linearDarkBlock = linearSh.match(/\.dark \{([\s\S]*?)\n\}/)?.[1] ?? "";
    expect(linearDarkBlock).toContain("--background: #08090a;");
    expect(linearDarkBlock).toContain("--foreground: #f7f8f8;");
    expect(linearDarkBlock).toContain("--secondary-foreground: #f7f8f8;");
    expect(linearDarkBlock).toContain("--accent-foreground: #f7f8f8;");

    const m3 = tonenoteBundle.systems.find((s) => s.manifest.slug === "material-3")!;
    const m3Sh = buildShadcnCssVariables(m3);
    expect(m3Sh).toContain("--background: #fef7ff;");
    expect(m3Sh).toContain("--foreground: #1d1b20;");
    expect(m3Sh).toContain("--primary: #6750a4;");
    const m3DarkBlock = m3Sh.match(/\.dark \{([\s\S]*?)\n\}/)?.[1] ?? "";
    expect(m3DarkBlock).toContain("--background: #141218;");
    expect(m3DarkBlock).toContain("--foreground: #e6e0e9;");
    expect(m3DarkBlock).toContain("--primary: #d0bcff;");
    expect(m3DarkBlock).toContain("--primary-foreground: #381e72;");

    const carbon = tonenoteBundle.systems.find((s) => s.manifest.slug === "ibm-carbon")!;
    const carbonTw = buildTailwindV4ThemeCss(carbon);
    const carbonSh = buildShadcnCssVariables(carbon);
    expect(carbonTw).toContain("--radius-card: 0px;");
    expect(carbonTw).toContain("--radius-control: 0px;");
    expect(carbonTw).toContain('--font-sans: "IBM Plex Sans"');
    expect(carbonTw).toContain('--font-mono: "IBM Plex Mono"');
    expect(carbonSh).toContain("--radius: 0px;");
    expect(carbonSh).toContain("--primary: #0f62fe;");

    const clay = tonenoteBundle.systems.find((s) => s.manifest.slug === "claymorphism")!;
    expect(buildShadcnCssVariables(clay)).toContain("--radius: 22px;");

    const cyber = tonenoteBundle.systems.find((s) => s.manifest.slug === "cyberpunk-2077")!;
    const cyberSh = buildShadcnCssVariables(cyber);
    const cyberRoot = cyberSh.match(/:root \{([\s\S]*?)\n\}/)?.[1] ?? "";
    const cyberDark = cyberSh.match(/\.dark \{([\s\S]*?)\n\}/)?.[1] ?? "";
    expect(cyberRoot).toContain("--background: #fcee0a;");
    expect(cyberRoot).not.toContain("--primary: #fcee0a;");
    expect(cyberDark).toContain("--background: #09090e;");
    expect(cyberDark).toContain("--primary: #fcee0a;");
    expect(cyberDark).toContain("--primary-foreground: #09090e;");

    const noImports = buildTailwindV4ThemeCss(claude, { includeFontImports: false });
    expect(noImports).not.toContain("@import url(");

    const syntheticLatinPack: Pick<SystemPack, "manifest" | "tokensCss"> = {
      manifest: {
        ...claude.manifest,
        slug: "latin-only",
        name: { en: "Latin Only", zh: "纯拉丁" },
        fontImportUrls: [],
      },
      tokensCss: `
        :root {
          --lat-bg: #ffffff;
          --lat-ink: #111111;
          --lat-primary: #2563eb;
          --lat-font-sans: "Plus Jakarta Sans", sans-serif;
          --lat-font-display: "Instrument Serif", serif;
          --lat-font-mono: "JetBrains Mono", monospace;
          --lat-radius-md: 10px;
        }
        .dark {
          --lat-bg: #0b0d12;
          --lat-ink: #f3f4f6;
          --lat-primary: #60a5fa;
        }
      `,
    };
    const cjkTailwind = buildTailwindV4ThemeCss(syntheticLatinPack, { includeCjk: true });
    expect(cjkTailwind).toContain(
      '--font-sans: "Plus Jakarta Sans", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif;'
    );
    expect(cjkTailwind).toContain(
      '--font-display: "Instrument Serif", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", serif;'
    );
    const cjkShadcn = buildShadcnCssVariables(syntheticLatinPack, { includeCjk: true });
    expect(cjkShadcn).toContain("PingFang SC");
    expect(cjkShadcn).toContain("--radius: 10px;");
  });

  it("supports optional openSource provenance & structured references across system-pack schema, summary, ZIP & SKILL.md", () => {
    const schemaPath = resolve(import.meta.dirname, "../../../../specs/system-pack.schema.json");
    const schema = JSON.parse(readFileSync(schemaPath, "utf-8")) as {
      required: string[];
      properties: {
        id: { pattern: string };
        kind: { enum: string[] };
        openSource: {
          required: string[];
          additionalProperties: boolean;
          properties: {
            repoUrl: { pattern: string };
            relationship: { enum: string[] };
            tokenSource: { enum: string[] };
          };
        };
        references: {
          items: {
            required: string[];
            additionalProperties: boolean;
            properties: {
              kind: { enum: string[] };
            };
          };
        };
      };
    };

    expect(schema.properties.id.pattern).toBe("^TN-(BRAND|THEME)-[0-9]{3}$");
    expect(schema.properties.kind.enum).toEqual(["brand", "theme"]);
    expect(schema.required).not.toContain("openSource");
    expect(schema.required).not.toContain("references");
    expect(schema.properties.openSource.additionalProperties).toBe(false);
    expect(schema.properties.openSource.required).toEqual(["repoUrl", "spdx", "relationship"]);
    expect(schema.properties.openSource.properties.relationship.enum).toEqual([
      "clean-room-study",
      "token-normalized",
      "palette-inspired",
      "aesthetic-reference",
    ]);
    expect(schema.properties.openSource.properties.tokenSource.enum).toEqual([
      "w3c-dtcg",
      "css-variables",
      "tailwind-theme",
      "base16-yaml",
      "design-md",
      "scss-less",
      "manual-study",
    ]);
    expect(schema.properties.references.items.additionalProperties).toBe(false);
    expect(schema.properties.references.items.required).toEqual(["label", "url", "kind"]);
    expect(schema.properties.references.items.properties.kind.enum).toEqual([
      "github-repo",
      "token-package",
      "official-docs",
      "design-md",
      "css-framework",
      "historical-archive",
    ]);

    const openSource: SystemOpenSourceProvenance = {
      repoUrl: "https://github.com/adobe/spectrum-design-data",
      docsUrl: "https://spectrum.adobe.com/",
      spdx: "Apache-2.0",
      tokenSource: "w3c-dtcg",
      relationship: "token-normalized",
      assetRestrictions: "Adobe brand logos and Adobe Clean fonts are excluded.",
      note: {
        zh: "基于 Spectrum 公开 W3C DTCG 令牌进行净室归一化。",
        en: "Clean-room normalized from Spectrum public W3C DTCG design data.",
      },
    };
    const references: SystemReferenceLink[] = [
      {
        label: "adobe/spectrum-design-data",
        url: "https://github.com/adobe/spectrum-design-data",
        kind: "token-package",
        spdx: "Apache-2.0",
        note: "Canonical W3C DTCG token JSON",
      },
      {
        label: "Spectrum Documentation",
        url: "https://spectrum.adobe.com/",
        kind: "official-docs",
      },
    ];

    const claude = tonenoteBundle.systems.find((s) => s.manifest.slug === "claude")!;
    expect(claude.manifest.references?.length).toBeGreaterThan(0);

    const strippedManifest: SystemManifest = { ...claude.manifest };
    delete strippedManifest.openSource;
    delete strippedManifest.references;
    const strippedPack: SystemPack = { ...claude, manifest: strippedManifest };
    const baseGalleryEntry = buildGalleryEntry(strippedManifest);
    expect(baseGalleryEntry.hasOpenSource).toBe(false);
    expect(baseGalleryEntry.openSourceSpdx).toBeUndefined();
    expect(renderSkillMd(strippedPack)).not.toContain("## Open-Source Provenance");

    const enrichedManifest: SystemManifest = {
      ...claude.manifest,
      openSource,
      references,
    };
    const enrichedGalleryEntry = buildGalleryEntry(enrichedManifest);
    expect(enrichedGalleryEntry.hasOpenSource).toBe(true);
    expect(enrichedGalleryEntry.openSourceSpdx).toBe("Apache-2.0");

    const enrichedPack: SystemPack = {
      ...claude,
      manifest: enrichedManifest,
    };
    const skillWithProvenance = renderSkillMd(enrichedPack);
    expect(skillWithProvenance).toContain("## Open-Source Provenance & References");
    expect(skillWithProvenance).toContain("https://github.com/adobe/spectrum-design-data");
    expect(skillWithProvenance).toContain("`Apache-2.0`");
    expect(skillWithProvenance).toContain("`token-normalized`");
    expect(skillWithProvenance).toContain("`w3c-dtcg`");
    expect(skillWithProvenance).toContain("Adobe brand logos and Adobe Clean fonts are excluded.");
    expect(skillWithProvenance).toContain("[adobe/spectrum-design-data]");

    const promptWithProvenance = buildSingleFilePrompt(enrichedPack, { sceneIds: [] });
    expect(promptWithProvenance).toContain("## Open-Source Provenance & References");

    const zipText = new TextDecoder().decode(buildSystemZipBytes(enrichedPack));
    expect(zipText).toContain('"openSource"');
    expect(zipText).toContain('"token-normalized"');
    expect(zipText).toContain('"adobe/spectrum-design-data"');
  });

  it("generates deterministic dual-theme comparison CSS bundles and accurate WCAG 2.1 contrast audits", () => {
    const claude = tonenoteBundle.systems.find((s) => s.manifest.slug === "claude")!;
    const linear = tonenoteBundle.systems.find((s) => s.manifest.slug === "linear")!;
    const carbon = tonenoteBundle.systems.find((s) => s.manifest.slug === "ibm-carbon")!;

    const dualCss = buildDualThemeComparisonCss(claude, linear);
    expect(dualCss).toBe(buildDualThemeComparisonCss(claude, linear));
    expect(dualCss).not.toContain("undefined");
    expect(dualCss).not.toMatch(/gradient\(/i);

    const beforeInline = dualCss.split("@theme inline")[0];
    expect(beforeInline).not.toMatch(/var\(--/);
    expect(dualCss).toContain("@custom-variant dark");
    expect(dualCss).toContain('[data-theme="claude"]');
    expect(dualCss).toContain('[data-theme="claude"].dark');
    expect(dualCss).toContain('[data-theme="claude"][data-mode="dark"]');
    expect(dualCss).toContain('[data-theme="linear"]');
    expect(dualCss).toContain('[data-theme="linear"].dark');
    expect(dualCss).toContain('[data-theme="linear"][data-mode="dark"]');
    expect(dualCss).toContain("@theme inline {");
    expect(dualCss).toContain("--color-background: var(--background);");
    expect(dualCss).toContain("--color-brand-primary: var(--primary);");
    expect(dualCss).toContain("--background: #faf9f5;");
    expect(dualCss).toContain("--primary: #d97757;");
    expect(dualCss).toContain("--background: #08090a;");
    expect(dualCss).toContain("--primary: #5e6ad2;");

    const noFonts = buildDualThemeComparisonCss(claude, carbon, { includeFontImports: false });
    expect(noFonts).not.toContain("@import url(");
    const withCjk = buildDualThemeComparisonCss(linear, carbon, { includeCjk: true });
    expect(withCjk).toContain("PingFang SC");

    const sameSlugCss = buildDualThemeComparisonCss(claude, claude);
    expect(sameSlugCss).toContain('[data-theme="claude"]');
    expect(sameSlugCss).toContain('[data-theme="claude-alt"]');

    const extracted = extractBrandTokens(claude);
    expect(extracted.light.background).toBe("#faf9f5");
    expect(extracted.light.primary).toBe("#d97757");
    expect(extracted.radii.base).toBe("8px");

    const aaa = computeWcagContrast("#141413", "#faf9f5");
    expect(aaa.grade).toBe("AAA");
    expect(aaa.passesAAA).toBe(true);
    expect(aaa.passesAA).toBe(true);
    expect(aaa.ratio).toBeGreaterThan(15);

    const aa = computeWcagContrast("#ffffff", "#0f62fe");
    expect(aa.grade).toBe("AA");
    expect(aa.passesAA).toBe(true);
    expect(aa.passesAAA).toBe(false);

    const failNormal = computeWcagContrast("#ffffff", "#d97757");
    expect(failNormal.grade).toBe("FAIL");
    expect(failNormal.passesAA).toBe(false);
    expect(failNormal.passesAALarge).toBe(true);

    expect(pickReadableForeground("#08090a")).toBe("#ffffff");
    expect(pickReadableForeground("#fcee0a")).toBe("#0a0a0a");
  });

  it("generates slim gallery-index (< 260 kB) with zero drift against manifest-index", () => {
    expect(tonenoteGalleryIndex.systems.length).toBe(tonenoteManifestIndex.systems.length);
    expect(tonenoteGalleryIndex.contentHash).toBe(tonenoteManifestIndex.contentHash);

    const serializedBytes = Buffer.byteLength(JSON.stringify(tonenoteGalleryIndex), "utf-8");
    expect(serializedBytes).toBeLessThan(260 * 1024);

    for (let i = 0; i < tonenoteManifestIndex.systems.length; i += 1) {
      const gallery = tonenoteGalleryIndex.systems[i];
      const manifest = tonenoteManifestIndex.systems[i];
      const diskManifest = tonenoteBundle.systems[i].manifest;

      expect(gallery.id).toBe(manifest.id);
      expect(gallery.slug).toBe(manifest.slug);
      expect(gallery.name).toEqual(manifest.name);
      expect(gallery.shortTag).toEqual(manifest.shortTag);
      expect(gallery.tagline).toEqual(manifest.tagline);
      expect(gallery.kind).toBe(manifest.kind);
      expect(gallery.category).toBe(manifest.category);
      expect(gallery.cluster).toBe(diskManifest.cluster);
      expect(gallery.defaultMode).toBe(manifest.defaultMode);
      expect(gallery.supportsModes).toEqual(manifest.supportsModes);
      expect(gallery.tags).toEqual(manifest.tags);
      expect(gallery.swatches).toEqual(manifest.swatches);
      expect(gallery.sceneCount).toBe(manifest.scenes.length);
      expect(gallery.hasOpenSource).toBe(Boolean(manifest.openSource));
      expect(gallery.openSourceSpdx).toBe(manifest.openSource?.spdx);

      expect("signatureTraits" in gallery).toBe(false);
      expect("references" in gallery).toBe(false);
      expect("scenes" in gallery).toBe(false);
      expect("attribution" in gallery).toBe(false);
      expect("fontImportUrls" in gallery).toBe(false);
    }

    const claude = tonenoteBundle.systems.find((s) => s.manifest.slug === "claude")!;
    const plainGallery = buildGalleryEntry(claude.manifest);
    expect(plainGallery.hasOpenSource).toBe(false);
    expect(plainGallery.openSourceSpdx).toBeUndefined();

    const ossGallery = buildGalleryEntry({
      ...claude.manifest,
      openSource: {
        repoUrl: "https://github.com/example/tokens",
        spdx: "MIT",
        relationship: "clean-room-study",
      },
    });
    expect(ossGallery.hasOpenSource).toBe(true);
    expect(ossGallery.openSourceSpdx).toBe("MIT");
  });

  it("preserves tone semantic mappings, @theme inline bridge, static calc() font sizes, and composite shadows", () => {
    const tone = tonenoteBundle.systems.find((s) => s.manifest.slug === "tone")!;
    const tokens = extractBrandTokens(tone);

    // Light & dark secondary / accent / destructive mappings (no bg-subtle or accent-soft mis-mapping)
    expect(tokens.light.primary).toBe("#09090b");
    expect(tokens.light.primaryForeground).toBe("#ffffff");
    expect(tokens.light.secondary).toBe("#f4f4f5");
    expect(tokens.light.secondaryForeground).toBe("#09090b");
    expect(tokens.light.accent).toBe("#0b7fff");
    expect(tokens.light.accentForeground).toBe("#ffffff");
    expect(tokens.light.destructive).toBe("#dc2626");
    expect(tokens.light.destructiveForeground).toBe("#ffffff");

    expect(tokens.dark.primary).toBe("#fafafa");
    expect(tokens.dark.primaryForeground).toBe("#09090b");
    expect(tokens.dark.secondary).toBe("#27272a");
    expect(tokens.dark.secondaryForeground).toBe("#fafafa");
    expect(tokens.dark.accent).toBe("#4099ff");
    expect(tokens.dark.accentForeground).toBe("#09090b");
    expect(tokens.dark.destructive).toBe("#dc2626");
    expect(tokens.dark.destructiveForeground).toBe("#ffffff");

    const toneTw = buildTailwindV4ThemeCss(tone);
    expect(toneTw).toContain("--color-brand-secondary: #f4f4f5;");
    expect(toneTw).toContain("--color-brand-accent: #0b7fff;");
    expect(toneTw).toContain("@theme inline {");
    expect(toneTw).toContain("--color-tone-bg: var(--tone-bg);");
    expect(toneTw).toContain("--radius-tone-md: var(--tone-radius-md);");
    expect(toneTw).toContain("--shadow-tone-focus: var(--tone-shadow-focus);");

    const toneBridge = buildToneTailwindBridgeCss(tone.tokensCss);
    expect(toneBridge).toContain("--secondary: var(--tone-secondary);");
    expect(toneBridge).toContain("--accent: var(--tone-bg-hover);");
    expect(toneBridge).toContain("--accent-foreground: var(--tone-ink);");
    expect(toneBridge).not.toContain("--accent: var(--tone-accent);");
    expect(toneBridge).not.toContain("--accent-foreground: var(--tone-ink-on-primary);");
    expect(toneBridge).toContain("--brand-accent: var(--tone-accent);");
    expect(toneBridge).toContain("--color-brand-accent: var(--brand-accent);");
    expect(toneBridge).toContain("--color-tone-accent: var(--tone-accent);");
    expect(toneBridge).toContain("--color-tone-success-soft: var(--tone-success-soft);");
    expect(toneBridge).toContain("--destructive: var(--tone-danger-solid);");
    expect(toneBridge).toContain("--destructive-foreground: var(--tone-ink-on-danger);");
    expect(toneBridge).toContain("--color-tone-primary: var(--tone-primary);");

    // Minimal CSS fallback for bridge still exposes --color-tone-accent and neutral --accent
    const minimalBridge = buildToneTailwindBridgeCss(":root { --tone-bg: #fff; }");
    expect(minimalBridge).toContain("--accent: var(--tone-secondary);");
    expect(minimalBridge).toContain("--accent-foreground: var(--tone-ink);");
    expect(minimalBridge).toContain("--color-tone-accent: var(--tone-accent);");

    // Liquid Glass progressive enhancement, self+descendant opt-out, glass-on-glass guard & glint/touch safety
    const glassSupportsIdx = tone.tokensCss.indexOf(
      "@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))"
    );
    expect(glassSupportsIdx).toBeGreaterThan(0);
    const beforeSupports = tone.tokensCss.slice(0, glassSupportsIdx);
    const insideAndAfterSupports = tone.tokensCss.slice(glassSupportsIdx);
    expect(beforeSupports).toContain("background-color: var(--tone-bg-popover);");
    expect(beforeSupports).toContain("border-color: var(--tone-border-strong);");
    expect(insideAndAfterSupports).toContain("background-image: var(--tone-glass-fill);");
    expect(insideAndAfterSupports).toContain("background-image: var(--tone-glass-fill-clear);");
    expect(insideAndAfterSupports).toContain("background-image: var(--tone-glass-fill-elevated);");
    expect(insideAndAfterSupports).toContain('[data-tone-surface="solid"].tone-glass,');
    expect(insideAndAfterSupports).toContain('[data-tone-surface="solid"] .tone-glass,');
    expect(insideAndAfterSupports).toContain('[data-tone-surface="solid"].tone-glass::before,');
    expect(insideAndAfterSupports).toContain(
      '[data-tone-surface="crisp"].tone-chrome-glass-elevated,'
    );
    expect(insideAndAfterSupports).toContain(
      '[data-tone-surface="crisp"].tone-chrome-glass-elevated::before,'
    );
    expect(insideAndAfterSupports).toContain('[data-tone-glass-surface="true"]');
    expect(insideAndAfterSupports).toContain(
      ".tone-glass-interactive:not(.tone-touch-target)::after"
    );
    expect(insideAndAfterSupports).toContain("z-index: -1;");
    // Crystal-clear Liquid Glass calibration: dedicated sticky bar tokens & zero muddy cool-grey tint
    expect(tone.tokensCss).toContain("--tone-glass-bar-bg:");
    expect(tone.tokensCss).toContain("--tone-glass-bar-blur:");
    expect(tone.tokensCss).toContain("--tone-glass-sheen:");
    expect(tone.tokensCss).toContain(".tone-slider-thumb");
    expect(insideAndAfterSupports).toContain("background-color: var(--tone-glass-bar-bg);");
    expect(tone.tokensCss).toContain('[data-tone-glass-clarity="clear"]');
    expect(tone.tokensCss).toContain('[data-tone-glass-clarity="frosted"]');
    expect(tone.tokensCss).toContain('[data-tone-glass-clarity="tinted"]');
    expect(tone.tokensCss).toContain('[data-tone-glass-radius="pill"]');
    expect(tone.tokensCss).toContain("corner-shape: round;");
    expect(tone.tokensCss).toContain("corner-shape: inherit;");
    expect(tone.tokensCss).toContain("--tone-glass-press-glow:");
    expect(tone.tokensCss).toContain("--tone-glass-edge-outer:");
    expect(tone.tokensCss).toContain("--tone-glass-swap-dur:");
    expect(tone.tokensCss).toContain('[data-tone-glass-host][data-tone-glass-ready="true"]');
    expect(tone.tokensCss).toContain("[data-tone-glass-swap-char]");
    expect(tone.tokensCss).not.toContain("210, 218, 232");
    expect(tone.tokensCss).not.toContain("222, 228, 239");
    expect(tone.tokensCss).not.toContain("26, 28, 34");
    expect(tone.tokensCss).not.toContain("--tone-canvas-orb-a");
    expect(tone.tokensCss).not.toContain("--tone-canvas-mesh");
    expect(tone.tokensCss).not.toContain("--tone-glass-prism-top");
    expect(tone.tokensCss).toContain("--tone-bg-stage: #ececee;");
    expect(tone.tokensCss).toContain("--tone-bg-stage: #121315;");
    expect(tone.tokensCss).toContain("--tone-switch-track: #c6c5c9;");
    expect(tone.tokensCss).toContain("--tone-switch-track: #34353b;");
    expect(tone.tokensCss).toContain("--tone-control-accent: #3291ff;");
    expect(tone.tokensCss).toContain(".tone-stage");
    expect(tone.tokensCss).toContain(".tone-optical-grid");
    expect(tone.tokensCss).toContain("--tone-ease-dialog-spring:");
    expect(tone.tokensCss).toContain(".tone-dialog-motion");
    expect(tone.tokensCss).toContain(".tone-edge-blur-top");

    // Verify unified CSS + WebGL2 glass.json + lightweight compatibility re-export glass-liquid.json
    const toneRegDir = resolve(process.cwd(), "apps/web/public/_r/tone");
    const glassSlice = JSON.parse(readFileSync(join(toneRegDir, "glass.json"), "utf-8")) as {
      dependencies: string[];
      files: Array<{ content: string }>;
    };
    expect(glassSlice.dependencies).toContain("@base-ui/react");
    const glassCode = glassSlice.files[0]?.content ?? "";
    expect(glassCode).toContain("export function ToneGlassSwap");
    expect(glassCode).toContain("export function ToneGlassReveal");
    expect(glassCode).toContain("decoupleField");
    expect(glassCode).toContain("webgl2");
    expect(glassCode).toContain("ToneGlassSurfaceContext");
    expect(glassCode).toContain("prefers-reduced-transparency");
    expect(glassCode).toContain("export function ToneLiquidLayer");
    expect(glassCode).toContain("export function ToneLiquidPopup");
    expect(glassCode).toContain("export function ToneLiquidLens");
    expect(glassCode).toContain("export function ToneLiquidCheckbox");
    expect(glassCode).toContain("export function useToneLiquidCap");
    expect(glassCode).toContain("export function ToneLiquidSegmentedControl");
    expect(glassCode).toContain("export function ToneLiquidActionButton");
    expect(glassCode).toContain("export function ToneSlideToConfirm");
    expect(glassCode).toContain("export function ToneLiquidSlider");
    expect(glassCode).toContain("export function ToneLiquidSwitch");
    expect(glassCode).toContain("toneSweepPage");
    expect(glassCode).toContain("toneGatherPage");
    expect(glassCode).toContain("tonePullPage");

    const liquidSlice = JSON.parse(
      readFileSync(join(toneRegDir, "glass-liquid.json"), "utf-8")
    ) as {
      dependencies: string[];
      registryDependencies: string[];
      files: Array<{ content: string }>;
    };
    expect(liquidSlice.dependencies).toEqual([]);
    expect(liquidSlice.registryDependencies).toContain(
      "https://tonenote.chendahuang.com/r/tone/glass.json"
    );
    const liquidCode = liquidSlice.files[0]?.content ?? "";
    expect(liquidCode).toContain('export * from "./glass"');

    // Zero undefined CSS custom properties inside tone tokens.css
    const declaredToneVars = new Set(
      [...tone.tokensCss.matchAll(/(--tone-[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1])
    );
    const referencedToneVars = new Set(
      [...tone.tokensCss.matchAll(/var\(\s*(--tone-[a-zA-Z0-9_-]+)\s*[,)]/g)].map((m) => m[1])
    );
    const missingToneVars = [...referencedToneVars].filter((v) => !declaredToneVars.has(v));
    expect(missingToneVars).toEqual([]);

    // Non-tone packs stay untouched without extra --tone-* @theme inline block
    const claude = tonenoteBundle.systems.find((s) => s.manifest.slug === "claude")!;
    expect(buildTailwindV4ThemeCss(claude)).not.toContain("@theme inline {");

    // W3C DTCG 2025.10 static calc() evaluation & compound shadow expansion
    const dtcg = buildDtcgTokens(tone);
    const expectedFontScale: Record<string, number> = {
      "tone-ui-font-size": 14,
      "tone-text-2xs": 10,
      "tone-text-xs": 11,
      "tone-text-sm": 12,
      "tone-text-caption": 13,
      "tone-text-base": 14,
      "tone-text-lg": 16,
      "tone-text-xl": 18,
      "tone-text-xl-plus": 20,
      "tone-text-2xl": 24,
      "tone-text-3xl": 30,
    };
    for (const [key, expectedPx] of Object.entries(expectedFontScale)) {
      expect(dtcg.dimension[key]).toBeDefined();
      expect(dtcg.dimension[key].$type).toBe("dimension");
      expect(dtcg.dimension[key].$value).toEqual({ value: expectedPx, unit: "px" });
    }

    const focusShadow = dtcg.shadow["tone-shadow-focus"];
    expect(focusShadow).toBeDefined();
    expect(focusShadow.$type).toBe("shadow");
    expect(focusShadow.$value).toMatchObject({
      spread: { value: 3, unit: "px" },
      color: { hex: "#3291ff", alpha: 0.32 },
    });
    expect(focusShadow.$extensions?.["com.tonenote.modes"]).toMatchObject({
      dark: { color: { hex: "#4099ff", alpha: 0.35 } },
    });

    const specularTop = dtcg.shadow["tone-specular-top"];
    expect(specularTop).toBeDefined();
    expect(specularTop.$type).toBe("shadow");
    expect(specularTop.$value).toMatchObject({
      inset: true,
      offsetY: { value: 1, unit: "px" },
    });

    const figma = buildFigmaVariables(tone);
    expect(figma.typography["tone-text-2xs"]?.$value).toBe(10);
    expect(figma.typography["tone-text-3xl"]?.$value).toBe(30);

    // Tone UI v12.0 spatial craft tokens (concentric radius, progressive edge blur, bevels, grid line)
    expect(dtcg.dimension["tone-radius-concentric"]?.$value).toEqual({ value: 6, unit: "px" });
    expect(dtcg.dimension["tone-blur-edge-sm"]?.$value).toEqual({ value: 8, unit: "px" });
    expect(dtcg.dimension["tone-blur-edge-md"]?.$value).toEqual({ value: 16, unit: "px" });
    expect(dtcg.dimension["tone-blur-edge-lg"]?.$value).toEqual({ value: 28, unit: "px" });
    expect(dtcg.shadow["tone-bevel-primary"]?.$type).toBe("shadow");
    expect(dtcg.shadow["tone-bevel-pressed"]?.$type).toBe("shadow");
    expect(dtcg.color["tone-grid-line"]?.$type).toBe("color");

    expect(figma.dimension["tone-blur-edge-md"]?.$extensions?.["com.figma"]?.scopes).toEqual([
      "EFFECT_FLOAT",
    ]);
    expect(figma.dimension["tone-keyboard-inset"]?.$extensions?.["com.figma"]?.scopes).toEqual([
      "GAP",
    ]);
    expect(figma.color["tone-grid-line"]?.$extensions?.["com.figma"]?.scopes).toEqual([
      "STROKE_COLOR",
    ]);

    const twBridge = buildToneTailwindBridgeCss(tone.tokensCss);
    expect(twBridge).toContain("--color-tone-grid-line: var(--tone-grid-line);");
    expect(twBridge).toContain("--color-tone-canvas-base: var(--tone-canvas-base);");
    expect(twBridge).toContain("--color-tone-stage: var(--tone-bg-stage);");
    expect(twBridge).toContain("--color-tone-switch-track: var(--tone-switch-track);");
    expect(twBridge).toContain("--color-tone-control-accent: var(--tone-control-accent);");
    expect(twBridge).toContain("--color-tone-rail: var(--tone-rail);");
    expect(twBridge).toContain("--color-tone-optical-grid-line: var(--tone-optical-grid-line);");
    expect(twBridge).toContain("--color-tone-glass-substrate-bg: var(--tone-glass-substrate-bg);");
    expect(twBridge).toContain("--color-tone-glass-vessel-bg: var(--tone-glass-vessel-bg);");
    expect(twBridge).toContain("--color-tone-glass-lens-bg: var(--tone-glass-lens-bg);");
    expect(twBridge).toContain("--color-tone-glass-floating-bg: var(--tone-glass-floating-bg);");
    expect(twBridge).not.toContain("--color-tone-canvas-orb-a");
    expect(twBridge).not.toContain("--color-tone-glass-prism-top");
    expect(twBridge).toContain("--shadow-tone-glass-card: var(--tone-glass-card-shadow);");
    expect(twBridge).toContain("--shadow-tone-glass-dialog: var(--tone-glass-dialog-shadow);");
    expect(twBridge).toContain("--shadow-tone-glass-floating: var(--tone-glass-floating-shadow);");
    expect(twBridge).toContain("--blur-tone-glass-substrate: var(--tone-glass-substrate-blur);");
    expect(twBridge).toContain("--blur-tone-glass-lens: var(--tone-glass-lens-blur);");
    expect(twBridge).toContain("--radius-tone-concentric: var(--tone-radius-concentric);");
    expect(twBridge).toContain("--shadow-tone-bevel-primary: var(--tone-bevel-primary);");
    expect(twBridge).toContain("--shadow-tone-bevel-pressed: var(--tone-bevel-pressed);");
    expect(twBridge).toContain("--text-tone-display-lg: var(--tone-text-display-lg);");
    expect(twBridge).toContain("--container-tone-editorial: var(--tone-container-editorial);");
    expect(twBridge).toContain("--spacing-tone-section-py: var(--tone-section-py);");
  });

  it("exports cross-platform native tokens for SwiftUI, Jetpack Compose, and WeChat MiniProgram", () => {
    const tone = tonenoteBundle.systems.find((s) => s.manifest.slug === "tone")!;
    const meta = { name: tone.manifest.name.en };

    const swift = exportSwiftUI(tone.tokensCss, meta);
    expect(swift.length).toBeGreaterThan(1500);
    expect(swift).toContain("import SwiftUI");
    expect(swift).toContain("public enum ToneTokens");
    expect(swift).toContain("public enum Colors");
    expect(swift).toContain("public enum Light");
    expect(swift).toContain("public enum Dark");
    expect(swift).toContain("public enum Radius");
    expect(swift).toContain("public enum Spacing");
    expect(swift).toContain("public enum Typography");
    expect(swift).toContain("public static let bg: Color = adaptive(");
    expect(swift).toContain("public static let stage: Color = adaptive(");
    expect(swift).toContain("public static let switchTrack: Color = adaptive(");
    expect(swift).toContain("public static let controlAccent: Color = adaptive(");
    expect(swift).toContain("public static let bgHover: Color = adaptive(");
    expect(swift).toContain("public static let borderHover: Color = adaptive(");
    expect(swift).toContain("public static let successSoft: Color = adaptive(");
    expect(swift).toContain("public static let warningSoft: Color = adaptive(");
    expect(swift).toContain("public static let dangerSoft: Color = adaptive(");
    expect(swift).toContain("public static let infoSoft: Color = adaptive(");
    expect(swift).toContain("public static let aiSoft: Color = adaptive(");
    expect(swift).toContain("Light: #fbfbfc · Dark: #08090a");
    expect(swift).toContain("Light: #ececee · Dark: #121315");
    expect(swift).toContain("Light: #c6c5c9 · Dark: #34353b");
    expect(swift).toContain("Light: #0b7fff · Dark: #4099ff");
    expect(swift).toContain("Light: #dc2626 · Dark: #dc2626");
    expect(swift).toContain("public static let md: CGFloat = 8");
    expect(swift).toContain("public static let sizeBase: CGFloat = 14");
    expect(swift).toContain("public static let size3xl: CGFloat = 30");
    expect(swift).toContain("public static let sizeDisplaySm: CGFloat = 34");
    expect(swift).toContain("public static let sizeDisplayMd: CGFloat = 45");
    expect(swift).toContain("public static let sizeDisplayLg: CGFloat = 56");
    expect(swift).toContain("public static let containerEditorial: CGFloat = 1440");
    expect(swift).toContain("public static let sectionPy: CGFloat = 64");
    expect(swift).toContain("public static let sectionPyLg: CGFloat = 88");
    expect(swift).toContain("public static let body: Font = .system(.body, design: .default)");
    expect(swift).toContain("public static func scaledFont(");
    expect(swift).toContain("public static func customScaled(");
    expect(swift).toContain("public enum Canvas");
    expect(swift).toContain("public enum Glass");
    expect(swift).toContain("public enum ToneLiquidPreset");
    expect(swift).toContain("public enum ToneGlassTier");
    expect(swift).toContain("public struct ToneLiquidCanvasBackground: View");
    expect(swift).toContain("public struct ToneStageBackground: View");
    expect(swift).toContain("public static let dialogCornerRadius: CGFloat = 38");
    expect(swift).toContain("public static let blurSubstrate: CGFloat = 14");
    expect(swift).toContain("public static let blurVessel: CGFloat = 8");
    expect(swift).toContain("public static let blurLens: CGFloat = 6");
    expect(swift).toContain("public static let blurFloating: CGFloat = 16");
    expect(swift).not.toContain("prismTop");
    expect(swift).not.toContain("orbA");
    expect(swift).toContain("preset: ToneLiquidPreset");
    expect(swift).toContain("tier: ToneGlassTier");
    expect(swift).toContain(
      "public struct ToneGlassSurfaceModifier<S: InsettableShape>: ViewModifier"
    );
    expect(swift).toContain("@Environment(\\.accessibilityReduceTransparency)");
    expect(swift).toContain(".background(ToneTokens.Colors.popover, in: shape)");
    expect(swift).toContain("shape.strokeBorder(ToneTokens.Colors.borderStrong, lineWidth: 1)");
    expect(swift).toContain(".regular.tint(ToneTokens.Glass.elevatedFill)");
    expect(swift).toContain("style == .elevated ? .regularMaterial : .ultraThinMaterial");
    expect(swift).toContain("func toneGlassSurface");
    expect(swift).toContain(".glassEffect(");
    expect(swift).toContain("public static let concentricDefault: CGFloat = 6");
    expect(swift).toContain("public static func concentricRadius(");
    expect(swift).toContain("public static let blurEdgeSm: CGFloat = 8");
    expect(swift).toContain("public static let blurEdgeLg: CGFloat = 28");
    expect(swift).toContain("public enum Craft");
    expect(swift).toContain("public enum ToneSound");

    const compose = exportCompose(tone.tokensCss, meta);
    expect(compose.length).toBeGreaterThan(1500);
    expect(compose).toContain("package com.tone.ui.tokens");
    expect(compose).toContain("object ToneTokens");
    expect(compose).toContain("object LightColors");
    expect(compose).toContain("object DarkColors");
    expect(compose).toContain("val ToneLightColorScheme = lightColorScheme(");
    expect(compose).toContain("val ToneDarkColorScheme = darkColorScheme(");
    expect(compose).toContain("val bg = Color(0xFFFBFBFC)");
    expect(compose).toContain("val bg = Color(0xFF08090A)");
    expect(compose).toContain("val stage = Color(0xFFECECEE)");
    expect(compose).toContain("val stage = Color(0xFF121315)");
    expect(compose).toContain("val switchTrack = Color(0xFFC6C5C9)");
    expect(compose).toContain("val switchTrack = Color(0xFF34353B)");
    expect(compose).toContain("val controlAccent = Color(0xFF3291FF)");
    expect(compose).toContain("val accent = Color(0xFF0B7FFF)");
    expect(compose).toContain("val accent = Color(0xFF4099FF)");
    expect(compose).toContain("val dangerSolid = Color(0xFFDC2626)");
    expect(compose).toContain("val bgHover = Color(");
    expect(compose).toContain("val borderHover = Color(");
    expect(compose).toContain("val successSoft = Color(");
    expect(compose).toContain("val warningSoft = Color(");
    expect(compose).toContain("val dangerSoft = Color(");
    expect(compose).toContain("val infoSoft = Color(");
    expect(compose).toContain("val aiSoft = Color(");
    expect(compose).toContain("val md = 8.dp");
    expect(compose).toContain("val sizeBase = 14.sp");
    expect(compose).toContain("val sizeDisplaySm = 34.sp");
    expect(compose).toContain("val sizeDisplayMd = 45.sp");
    expect(compose).toContain("val sizeDisplayLg = 56.sp");
    expect(compose).toContain("val containerEditorial = 1440.dp");
    expect(compose).toContain("val sectionPy = 64.dp");
    expect(compose).toContain("val sectionPyLg = 88.dp");
    expect(compose).toContain("object Canvas");
    expect(compose).toContain("object Glass");
    expect(compose).toContain("enum class ToneGlassStyle");
    expect(compose).toContain("enum class ToneLiquidPreset");
    expect(compose).toContain("enum class ToneGlassTier");
    expect(compose).toContain("fun Modifier.toneLiquidCanvas(");
    expect(compose).toContain("fun Modifier.toneStageSurface(");
    expect(compose).toContain("val dialogCornerRadius = 38.dp");
    expect(compose).toContain("val blurSubstrate = 14.dp");
    expect(compose).toContain("val blurLens = 6.dp");
    expect(compose).not.toContain("lightPrismTop");
    expect(compose).not.toContain("lightOrbA");
    expect(compose).toContain("preset: ToneLiquidPreset,");
    expect(compose).toContain("tier: ToneGlassTier,");
    expect(compose).toContain("fun toneGlassBorderBrush(");
    expect(compose).toContain("fun Modifier.toneGlassSurface(");
    expect(compose).toContain("data class ToneExtendedColors(");
    expect(compose).toContain(
      "val LocalToneColors = staticCompositionLocalOf { ToneLightExtendedColors }"
    );
    expect(compose).toContain("val ToneTypography = Typography(");
    expect(compose).toContain("object ToneTheme {");
    expect(compose).toContain("@ReadOnlyComposable");
    expect(compose).toContain("CompositionLocalProvider(LocalToneColors provides extendedColors)");
    expect(compose).toContain("typography = ToneTypography,");
    expect(compose).toContain("fun ToneTheme(");
    expect(compose).toContain("val concentricDefault = 6.dp");
    expect(compose).toContain("fun concentricRadius(");
    expect(compose).toContain("val blurEdgeLg = 28.dp");
    expect(compose).toContain("object Craft");
    expect(compose).toContain("enum class ToneSoundKind");

    const wxss = exportMiniProgram(tone.tokensCss, meta);
    expect(wxss.length).toBeGreaterThan(1000);
    expect(wxss).toContain("page {");
    expect(wxss).toContain("--tone-bg: #fbfbfc;");
    expect(wxss).toContain("--tone-canvas-base: #fbfbfc;");
    expect(wxss).toContain("--tone-bg-stage: #ececee;");
    expect(wxss).toContain("--tone-switch-track: #c6c5c9;");
    expect(wxss).toContain("--tone-control-accent: #3291ff;");
    expect(wxss).toContain("--tone-primary: #09090b;");
    expect(wxss).toContain("--tone-accent: #0b7fff;");
    expect(wxss).toContain("--tone-text-2xs: 10px;");
    expect(wxss).toContain("--tone-text-xl-plus: 20px;");
    expect(wxss).toContain("--tone-text-3xl: 30px;");
    expect(wxss).toContain("--tone-text-display-lg:");
    expect(wxss).toContain("--tone-container-editorial: 1440px;");
    expect(wxss).toContain("--tone-glass-bg:");
    expect(wxss).toContain("@media (prefers-color-scheme: dark)");
    expect(wxss).toContain("--tone-bg: #08090a;");
    expect(wxss).toContain("--tone-canvas-base: #08090a;");
    expect(wxss).toContain("--tone-bg-stage: #121315;");
    expect(wxss).toContain("--tone-switch-track: #34353b;");
    expect(wxss).toContain("--tone-primary: #fafafa;");
    expect(wxss).toContain("--tone-danger-solid: #dc2626;");
    expect(wxss).not.toContain("--tone-canvas-orb-a");
    expect(wxss).not.toContain("--tone-canvas-mesh");
    expect(wxss).not.toContain("--tone-glass-prism-top");
    const toneDarkBlock = wxss.match(/\.tone-dark \{([\s\S]*?)\n\}/)?.[1] ?? "";
    expect(toneDarkBlock).toContain("background-color: var(--tone-bg);");
    expect(toneDarkBlock).toContain("color: var(--tone-ink);");
    expect(wxss).toContain(".tone-pb-safe");
    expect(wxss).toContain(".tone-touch-target");
    expect(wxss).toContain(".tone-touch-target::after");
    expect(wxss).toContain(".tone-scroll-header");
    expect(wxss).toContain('.tone-scroll-header[data-scrolled="true"]');
    expect(wxss).toContain(".tone-liquid-canvas");
    expect(wxss).toContain(".tone-stage");
    expect(wxss).toContain(".tone-optical-grid");
    expect(wxss).toContain(".tone-glass");
    expect(wxss).toContain(".tone-glass-clear");
    expect(wxss).toContain(".tone-glass-elevated");
    expect(wxss).toContain(".tone-glass-substrate");
    expect(wxss).toContain(".tone-glass-vessel");
    expect(wxss).toContain(".tone-glass-lens");
    expect(wxss).toContain(".tone-glass-floating");
    const wxssSupportsBlock =
      wxss.match(
        /@supports \(backdrop-filter: blur\(1px\)\) or \(-webkit-backdrop-filter: blur\(1px\)\) \{([\s\S]*)\n\}/
      )?.[1] ?? "";
    expect(wxssSupportsBlock).toContain("background-image: var(--tone-glass-fill);");
    expect(wxssSupportsBlock).toContain("background-image: var(--tone-glass-fill-clear);");
    expect(wxssSupportsBlock).toContain("background-image: var(--tone-glass-fill-elevated);");
    expect(wxssSupportsBlock).toContain(
      "brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast))"
    );
    expect(wxssSupportsBlock).toContain(".tone-glass::before,");
    expect(wxssSupportsBlock).toContain('.tone-scroll-header[data-scrolled="true"]');
    expect(wxss).toContain(".tone-concentric-host");
    expect(wxss).toContain(".tone-radius-concentric");
    expect(wxss).toContain(".tone-precision-grid");
    expect(wxss).toContain(".tone-progressive-blur-top");
    expect(wxss).toContain(".tone-progressive-blur-bottom");
    expect(wxss).toContain(".tone-edge-blur-top");
    expect(wxss).toContain(".tone-edge-blur-bottom");
  });

  it("generates lightweight modular tone shadcn v3 registry sub-packages alongside all/base/primitives/extensions", () => {
    const regRoot = resolve(import.meta.dirname, "../../../../apps/web/public/_r/tone");
    const registry = JSON.parse(readFileSync(join(regRoot, "registry.json"), "utf-8")) as {
      name: string;
      items: Array<{ name: string }>;
    };
    expect(registry.name).toBe("tone");
    const itemNames = registry.items.map((i) => i.name);

    const expectedModules: Record<string, { exportName: string; maxBytes: number }> = {
      glass: { exportName: "export function ToneLiquidLayer", maxBytes: 900_000 },
      "glass-liquid": { exportName: 'export * from "./glass"', maxBytes: 4_000 },
      avatar: { exportName: "export function ToneAvatar", maxBytes: 30_000 },
      "empty-state": { exportName: "export function ToneEmptyIllustration", maxBytes: 32_000 },
      icons: { exportName: "export const TONE_ANIMATED_ICONS", maxBytes: 56_000 },
      charts: { exportName: "export function ToneComboChart", maxBytes: 180_000 },
      mobile: { exportName: "export function ToneFloatingDock", maxBytes: 72_000 },
      shells: { exportName: "export function ToneAppShell", maxBytes: 32_000 },
      patterns: { exportName: "export function TonePropertyInspector", maxBytes: 220_000 },
      ai: { exportName: "export function ToneArtifactCanvas", maxBytes: 220_000 },
      fluid: { exportName: "export function ToneFluidTray", maxBytes: 72_000 },
      editorial: { exportName: "export function ToneSlashMenu", maxBytes: 110_000 },
      "ai-stream": { exportName: "export function ToneStreamMarkdown", maxBytes: 36_000 },
      "data-grid": { exportName: "export function ToneVirtualDataGrid", maxBytes: 100_000 },
      blocks: { exportName: "export function ToneAgentStudioBlock", maxBytes: 190_000 },
    };

    for (const [mod, spec] of Object.entries(expectedModules)) {
      expect(itemNames).toContain(mod);
      const raw = readFileSync(join(regRoot, `${mod}.json`), "utf-8");
      expect(raw.length).toBeLessThan(spec.maxBytes);
      const doc = JSON.parse(raw) as {
        name: string;
        files: Array<{ content: string; target: string }>;
        meta: { modular?: boolean };
      };
      expect(doc.name).toBe(mod);
      expect(doc.meta.modular).toBe(true);
      expect(doc.files).toHaveLength(1);
      expect(doc.files[0]!.content).toContain(spec.exportName);
    }
  });

  it("promotes theme clusters, TONE_UI_VERSION, and schema cluster enum across all 101 themes", () => {
    expect(TONE_UI_VERSION).toBe("12.0.0");
    expect(THEME_CLUSTER_IDS).toEqual([
      "retro-computing",
      "gaming-scifi",
      "print-editorial",
      "tactile-optical",
      "art-pop",
      "calm-organic",
    ]);

    const schemaPath = resolve(import.meta.dirname, "../../../../specs/system-pack.schema.json");
    const schema = JSON.parse(readFileSync(schemaPath, "utf-8")) as {
      required: string[];
      properties: { cluster: { type: string; enum: string[] } };
    };
    expect(schema.required).not.toContain("cluster");
    expect(schema.properties.cluster.type).toBe("string");
    expect(schema.properties.cluster.enum).toEqual([...THEME_CLUSTER_IDS]);

    // Every cluster group slug is unique and maps cleanly back via getThemeCluster
    const allGroupedSlugs = new Set<string>();
    for (const clusterId of THEME_CLUSTER_IDS) {
      const slugs = THEME_CLUSTER_GROUPS[clusterId];
      expect(slugs.length).toBeGreaterThan(0);
      for (const slug of slugs) {
        expect(allGroupedSlugs.has(slug)).toBe(false);
        allGroupedSlugs.add(slug);
        expect(getThemeCluster(slug)).toBe(clusterId);
      }
    }
    expect(allGroupedSlugs.size).toBe(101);
    expect(getThemeCluster("signal-noir-editorial")).toBe("print-editorial");
    expect(getThemeCluster("claude")).toBeUndefined();
    expect(getThemeCluster("nonexistent-theme")).toBeUndefined();

    // All 101 theme manifests on disk carry matching cluster; brands omit cluster
    for (const pack of tonenoteBundle.systems) {
      if (pack.manifest.kind === "theme") {
        const expectedCluster = getThemeCluster(pack.manifest.slug);
        expect(expectedCluster).toBeDefined();
        expect(pack.manifest.cluster).toBe(expectedCluster);
      } else {
        expect(pack.manifest.cluster).toBeUndefined();
      }
    }

    // buildGalleryEntry preserves explicit cluster and falls back to getThemeCluster for themes
    const retroOs = tonenoteBundle.systems.find((s) => s.manifest.slug === "retro-os")!;
    expect(buildGalleryEntry(retroOs.manifest).cluster).toBe("retro-computing");

    const withoutCluster: SystemManifest = { ...retroOs.manifest };
    delete withoutCluster.cluster;
    expect(buildGalleryEntry(withoutCluster).cluster).toBe("retro-computing");

    const claude = tonenoteBundle.systems.find((s) => s.manifest.slug === "claude")!;
    expect(buildGalleryEntry(claude.manifest).cluster).toBeUndefined();
  });

  it("provides unified hex/rgb/hsl color parsing, alpha compositing, and WCAG utilities", () => {
    expect(parseHexColor("#abc")).toEqual({ r: 170, g: 187, b: 204, a: 1 });
    expect(parseHexColor("#abcd")).toEqual({ r: 170, g: 187, b: 204, a: 221 / 255 });
    expect(parseHexColor("#0B7FFF")).toEqual({ r: 11, g: 127, b: 255, a: 1 });
    expect(parseHexColor("#0b7fff80")).toEqual({ r: 11, g: 127, b: 255, a: 128 / 255 });
    expect(parseHexColor("#12345z")).toBeNull();
    expect(parseHexColor("#12")).toBeNull();

    expect(parseRgbColor("rgb(11, 127, 255)")).toEqual({ r: 11, g: 127, b: 255, a: 1 });
    expect(parseRgbColor("rgba(11, 127, 255, 0.5)")).toEqual({ r: 11, g: 127, b: 255, a: 0.5 });
    expect(parseRgbColor("rgb(100% 0% 50% / 50%)")).toEqual({ r: 255, g: 0, b: 128, a: 0.5 });
    expect(parseRgbColor("not-rgb")).toBeNull();

    expect(parseHslColor("hsl(0, 100%, 50%)")).toEqual({ r: 255, g: 0, b: 0, a: 1 });
    expect(parseHslColor("hsla(210deg 50% 50% / 0.25)")).toEqual({
      r: 64,
      g: 127,
      b: 191,
      a: 0.25,
    });
    expect(parseHslColor("hsl(0, 0%, 50%)")).toEqual({ r: 128, g: 128, b: 128, a: 1 });

    expect(parseColor("#0b7fff")).toEqual(parseColor("rgb(11, 127, 255)"));
    const hslSrgb = parseColorSrgb("hsl(210, 50%, 50%)");
    expect(hslSrgb).not.toBeNull();
    expect(hslSrgb!.r).toBeCloseTo(0.25, 6);
    expect(hslSrgb!.g).toBeCloseTo(0.5, 6);
    expect(hslSrgb!.b).toBeCloseTo(0.75, 6);
    expect(hslSrgb!.a).toBe(1);

    expect(compositeOver({ r: 0, g: 0, b: 0, a: 0.5 }, { r: 255, g: 255, b: 255, a: 1 })).toEqual({
      r: 127.5,
      g: 127.5,
      b: 127.5,
      a: 1,
    });

    expect(relativeLuminance({ r: 0, g: 0, b: 0, a: 1 })).toBe(0);
    expect(relativeLuminance({ r: 255, g: 255, b: 255, a: 1 })).toBeCloseTo(1, 6);
    expect(contrastRatio({ r: 0, g: 0, b: 0, a: 1 }, { r: 255, g: 255, b: 255, a: 1 })).toBeCloseTo(
      21,
      5
    );

    expect(normalizeHexOrNull("rgb(11, 127, 255)")).toBe("#0b7fff");
    expect(normalizeHexOrNull("hsl(0, 100%, 50%)")).toBe("#ff0000");
    expect(normalizeHexOrNull("linear-gradient(red, blue)")).toBeNull();

    expect(blendHexColors("#000000", "#ffffff", 0.5)).toBe("#808080");
    expect(blendHexColors("#000000", "#ffffff", 0)).toBe("#000000");
    expect(blendHexColors("#000000", "#ffffff", 1)).toBe("#ffffff");
    expect(blendHexColors("invalid", "#ffffff", 0.5)).toBe("invalid");

    expect(isCssColorValue("#fff")).toBe(true);
    expect(isCssColorValue("oklch(0.65 0.18 250)")).toBe(true);
    expect(isCssColorValue("linear-gradient(90deg, #000, #fff)")).toBe(false);
    expect(isOpaqueColorValue("rgba(0, 0, 0, 0.95)")).toBe(true);
    expect(isOpaqueColorValue("rgba(0, 0, 0, 0.5)")).toBe(false);
    expect(normalizeColorOutput("#abc")).toBe("#aabbcc");
    expect(normalizeColorOutput("#00000080")).toBe("rgba(0, 0, 0, 0.502)");
    expect(normalizeColorOutput("oklch(0.7 0.1 200)")).toBe("oklch(0.7 0.1 200)");

    const semiContrast = computeWcagContrast("rgba(0, 0, 0, 0.5)", "#ffffff");
    expect(semiContrast.ratio).toBeGreaterThan(3.9);
    expect(semiContrast.passesAALarge).toBe(true);
    const badContrast = computeWcagContrast("not-a-color", "#ffffff");
    expect(badContrast).toEqual({
      ratio: 1,
      formatted: "1.00:1",
      grade: "FAIL",
      passesAA: false,
      passesAAA: false,
      passesAALarge: false,
    });
    expect(pickReadableForeground("rgb(15, 98, 254)")).toBe("#ffffff");
    expect(pickReadableForeground("rgb(11, 127, 255)")).toBe("#0a0a0a");
  });
});
