import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { deflateRawSync, inflateRawSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { tonenoteCatalog } from "../generated/catalog.ts";
import { tonenoteGalleryIndex } from "../generated/gallery-index.ts";
import { tonenoteManifestIndex } from "../generated/manifest-index.ts";
import {
  appendCjkRulesToCss,
  buildBrandSummary,
  buildBrandZipBytes,
  buildBrandZipBytesCompressed,
  buildDtcgTokens,
  buildDualThemeComparisonCss,
  buildFigmaVariables,
  buildGalleryEntry,
  buildShadcnCssVariables,
  buildSingleFilePrompt,
  buildTailwindV4ThemeCss,
  computeWcagContrast,
  createZipArchive,
  extractBrandTokens,
  pickReadableForeground,
  renderDesignMd,
  renderSkillMd,
  renderTokensCss,
  scopeBrandCss,
  type BrandManifest,
  type BrandOpenSourceProvenance,
  type BrandPack,
  type BrandReferenceLink,
} from "../index.ts";

function loadAllBrandPacksFromDisk(): BrandPack[] {
  const brandsRoot = resolve(import.meta.dirname, "../../../../registry/brands");
  const dirs = readdirSync(brandsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => entry.name)
    .sort((a, b) => {
      const aId = (
        JSON.parse(readFileSync(join(brandsRoot, a, "brand.json"), "utf-8")) as BrandManifest
      ).id;
      const bId = (
        JSON.parse(readFileSync(join(brandsRoot, b, "brand.json"), "utf-8")) as BrandManifest
      ).id;
      return aId.localeCompare(bId);
    });

  return dirs.map((dir) => {
    const base = join(brandsRoot, dir);
    const manifest = JSON.parse(readFileSync(join(base, "brand.json"), "utf-8")) as BrandManifest;
    const examples: Record<string, string> = {};
    for (const scene of manifest.scenes) {
      if (scene.id === "primitives") continue;
      const scenePath = join(base, scene.file);
      if (existsSync(scenePath)) {
        examples[scene.id] = readFileSync(scenePath, "utf-8");
      }
    }
    return {
      manifest,
      skillMd: readFileSync(join(base, "SKILL.md"), "utf-8"),
      designMd: readFileSync(join(base, "DESIGN.md"), "utf-8"),
      tokensCss: readFileSync(join(base, "tokens.css"), "utf-8"),
      primitivesCode: readFileSync(join(base, "primitives.tsx"), "utf-8"),
      examples,
    };
  });
}

const tonenoteBundle = { brands: loadAllBrandPacksFromDisk() };

const EXPECTED_SLUGS = [
  "claude",
  "notion",
  "apple",
  "material-3",
  "linear",
  "stripe",
  "vercel-geist",
  "ibm-carbon",
  "nothing-os",
  "neumorphism",
  "neo-brutalism",
  "swiss-international",
  "retro-terminal",
  "tactile-industrial",
  "claymorphism",
  "fluent-2",
  "figma-ui3",
  "duolingo",
  "airbnb",
  "shopify-polaris",
  "github-primer",
  "retro-os",
  "frutiger-aero",
  "luxury-editorial",
  "hand-drawn",
  "neo-oriental",
  "tactical-hud",
  "risograph",
  "art-deco",
  "skeuomorphism",
  "spotify",
  "supabase",
  "raycast",
  "discord",
  "gov-uk",
  "ant-design",
  "wise",
  "posthog",
  "the-verge",
  "pixel-arcade",
  "e-ink",
  "vaporwave",
  "y2k-chrome",
  "aurora-glass",
  "biophilic",
  "memphis-pop",
  "dark-academia",
  "analog-film",
  "tufte-editorial",
  "latex-academic",
  "lcars-starship",
  "classic-mac-1bit",
  "fantasy-rpg",
  "jrpg-ps1",
  "cassette-futurism",
  "blueprint-cad",
  "bauhaus",
  "art-nouveau",
  "solarpunk",
  "manga-pop",
  "financial-times",
  "the-guardian",
  "wikipedia-codex",
  "france-dsfr",
  "astro-uxds",
  "porsche",
  "siemens-ix",
  "deutsche-bahn",
  "lobe-ui",
  "elastic-eui",
  "uber-base",
  "playstation",
  "bloomberg-quant",
  "teletext-ceefax",
  "winxp-luna",
  "cyberpunk-2077",
  "msdos-pascal",
  "cs16-vgui",
  "winamp-hi-fi",
  "kawaii-pastel",
  "nordic-kinfolk",
  "punk-zine",
  "islamic-geometric",
  "catppuccin-pastel",
  "paper-origami",
  "split-flap",
  "openai",
  "cursor",
  "grafana",
  "gitlab-pajamas",
  "sentry",
  "coinbase",
  "revolut",
  "nike",
  "pinterest-gestalt",
  "mozilla-protocol",
  "digital-agency-jp",
  "swiss-post",
  "semi-design",
  "tesla",
  "adobe-spectrum",
  "aws-cloudscape",
  "atlassian-ads",
  "salesforce-lightning",
  "palantir-blueprint",
  "hashicorp-helios",
  "mongodb-leafygreen",
  "twilio-paste",
  "redhat-patternfly",
  "sap-fiori",
  "zendesk-garden",
  "uswds-civic",
  "bbc-gel",
  "arco-design",
  "tencent-tdesign",
  "wechat-weui",
  "nord-arctic",
  "rose-pine",
  "everforest-moss",
  "kanagawa-wave",
  "solarized-precision",
  "gruvbox-retro",
  "dracula-vampire",
  "tokyo-night",
  "win7-aero-glass",
  "arwes-scifi-frame",
  "monospace-grid-web",
  "charm-glam-tui",
  "de-stijl-neoplastic",
  "constructivist-agitprop",
  "midcentury-atomic",
  "beton-brut-architecture",
  "heroui",
  "tremor-bi",
  "mantine-ui",
  "naive-ui",
  "element-plus",
  "cloudflare-kumo",
  "jetbrains-ring",
  "kiwicom-orbit",
  "teenage-engineering",
  "leica-kamera",
  "polestar-ev",
  "nintendo-switch",
  "steam-deck",
  "twitch-live",
  "synthwave-outrun",
  "monokai-classic",
  "topographic-cartography",
  "terracotta-mediterranean",
  "chakra-ui",
  "radix-themes",
  "daisy-ui",
  "volvo-nordic",
  "economist-print",
  "xbox-fluent",
  "spatial-vision-glass",
  "cyber-wireframe-vector",
  "botanical-herbarium",
  "pop-art-benday",
  "shadcn-zinc",
  "storybook-ui",
  "nuxt-ui",
  "nyt-editorial",
  "ikea-skapa",
  "gov-singapore",
  "cathedral-illuminated",
  "kinetic-swiss-poster",
  "cyber-bioluminescent",
  "japanese-kissa-vinyl",
  "datadog-ops",
  "miro-whiteboard",
  "monocle-magazine",
  "audi-ui",
  "dyson-engineering",
  "riot-valorant",
  "prime-vue",
  "vuetify-studio",
  "scandinavian-hygge",
  "kyoto-matcha-tea",
  "desert-adobe-santa-fe",
  "ayurveda-indigo-dye",
  "frosted-acrylic-fluent",
  "porcelain-celadon-glaze",
  "brushed-titanium-watch",
  "stained-glass-tiffany",
  "letterpress-woodtype",
  "maritime-nautical-chart",
  "vintage-passport-stamp",
  "astronomical-star-atlas",
  "op-art-vasarely",
  "psychedelic-60s-poster",
  "soviet-space-mosaic",
  "ukiyo-woodblock-poster",
  "amiga-workbench-13",
  "nextstep-cube-ui",
  "one-dark-atom",
  "pipboy-phosphor-crt",
  "mecha-cockpit-anime",
  "holographic-iridescent",
] as const;

describe("@tonenote/core V3 brand pack engine", () => {
  it("bundles all 200 flagship packs and generates lightweight catalog & manifest-index layers", () => {
    expect(tonenoteBundle.brands.map((b) => b.manifest.slug)).toEqual([...EXPECTED_SLUGS]);
    expect(tonenoteCatalog.brands.map((b) => b.slug)).toEqual([...EXPECTED_SLUGS]);
    expect(tonenoteGalleryIndex.brands.map((b) => b.slug)).toEqual([...EXPECTED_SLUGS]);
    expect(tonenoteManifestIndex.brands.map((b) => b.slug)).toEqual([...EXPECTED_SLUGS]);
    expect(tonenoteCatalog.contentHash).toMatch(/^[a-f0-9]{16}$/);
    expect(tonenoteGalleryIndex.contentHash).toBe(tonenoteCatalog.contentHash);
    expect(tonenoteManifestIndex.contentHash).toBe(tonenoteCatalog.contentHash);

    const brandCount = tonenoteCatalog.brands.filter((b) => b.kind === "brand").length;
    const movementCount = tonenoteCatalog.brands.filter((b) => b.kind === "movement").length;
    expect(brandCount).toBe(100);
    expect(movementCount).toBe(100);
    expect(tonenoteCatalog.brands.filter((b) => b.openSource).length).toBeGreaterThanOrEqual(94);
    expect(
      tonenoteCatalog.brands.filter((b) => b.references && b.references.length > 0).length
    ).toBeGreaterThanOrEqual(146);

    for (const brand of tonenoteBundle.brands) {
      expect(brand.skillMd.length).toBeGreaterThan(400);
      expect(brand.designMd.length).toBeGreaterThan(1500);
      expect(brand.tokensCss).toContain(":root");
      if (brand.manifest.supportsModes.includes("dark")) {
        expect(brand.tokensCss).toContain(".dark");
      }
      expect(brand.primitivesCode.length).toBeGreaterThan(200);
      expect(Object.keys(brand.examples).sort()).toEqual([
        "auth-and-settings",
        "content-or-chat",
        "landing",
        "workspace",
      ]);

      expect(brand.manifest.iconStrategy).toBeDefined();
      expect(brand.manifest.iconStrategy?.strokeWidth).toBeGreaterThan(0);
      expect(brand.manifest.motionSignature).toBeDefined();
      expect(brand.manifest.motionSignature?.primaryCurve.length).toBeGreaterThan(3);
    }
  });

  it("isolates brand CSS safely with scopeBrandCss (XSS hardening, body.dark, :not(.dark), keyframes)", () => {
    for (const brand of tonenoteBundle.brands) {
      const slug = brand.manifest.slug;
      const scoped = scopeBrandCss(brand.tokensCss, slug);

      expect(scoped).not.toContain("@import url");
      expect(scoped).toContain(`[data-tn-brand="${slug}"]`);
      if (brand.manifest.supportsModes.includes("dark")) {
        expect(scoped).toContain(`[data-tn-brand="${slug}"][data-tn-mode="dark"]`);
      }
      expect(scoped).not.toContain(`[data-tn-brand="${slug}"] 0%`);
      expect(scoped).not.toContain(`[data-tn-brand="${slug}"] from`);
      expect(scoped).toContain("@keyframes ");
    }

    // Preserve brand-namespaced keyframes
    const apple = tonenoteBundle.brands.find((b) => b.manifest.slug === "apple")!;
    const scopedApple = scopeBrandCss(apple.tokensCss, "apple");
    expect(scopedApple).toContain('[data-tn-brand="apple"] .apple-lg-regular');
    expect(scopedApple).toContain('[data-tn-brand="apple"][data-tn-mode="dark"] .apple-lg-regular');
    expect(scopedApple).toContain("@keyframes apple-sheet-enter");
    expect(scopedApple).toContain("@keyframes apple-halo-breathe");

    const claude = tonenoteBundle.brands.find((b) => b.manifest.slug === "claude")!;
    const scopedClaude = scopeBrandCss(claude.tokensCss, "claude");
    expect(scopedClaude).toContain("@keyframes claude-thinking-pulse");

    // Verify .tn-prose-cjk matches the brand root element directly (not only descendants)
    const scopedClaudeCjk = scopeBrandCss(appendCjkRulesToCss(claude.tokensCss, true), "claude");
    expect(scopedClaudeCjk).toContain('[data-tn-brand="claude"].tn-prose-cjk');
    expect(scopedClaudeCjk).toContain(
      '[data-tn-brand="claude"].tn-prose-cjk :is(p, li, blockquote)'
    );

    const notion = tonenoteBundle.brands.find((b) => b.manifest.slug === "notion")!;
    const scopedNotion = scopeBrandCss(notion.tokensCss, "notion");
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
    const hardened = scopeBrandCss(hostileCss, "demo");
    expect(hardened).not.toContain("</style>");
    expect(hardened).toContain("<\\/style>");
    expect(hardened).not.toMatch(/javascript\s*:/i);
    expect(hardened).not.toMatch(/expression\s*\(/i);
    expect(hardened).toContain('[data-tn-brand="demo"][data-tn-mode="dark"]');
    expect(hardened).toContain('[data-tn-brand="demo"]:not([data-tn-mode="dark"]) .demo-light');
    expect(hardened).toContain("@keyframes demo-fadeIn");
    expect(hardened).toContain("animation: demo-fadeIn 200ms ease");
  });

  it("auto-injects fontImportUrls and brand-neutral CJK rules across all brands", () => {
    // Brands without @import in source tokens.css (e.g. linear, pixel-arcade) must get auto-injected @import
    const linear = tonenoteBundle.brands.find((b) => b.manifest.slug === "linear")!;
    const linearCss = renderTokensCss(linear, { includeCjk: true });
    for (const url of linear.manifest.fontImportUrls) {
      expect(linearCss).toContain(`@import url("${url}");`);
    }
    expect(linearCss).toContain(".tn-prose-cjk");
    expect(linearCss).toContain("PingFang SC");
    expect(linearCss).toContain("Hiragino Sans GB");

    // Claude already has @import -> must not duplicate it
    const claude = tonenoteBundle.brands.find((b) => b.manifest.slug === "claude")!;
    const claudeCss = renderTokensCss(claude, { includeCjk: false });
    const importMatches = claudeCss.match(/@import url\(/g) ?? [];
    expect(importMatches.length).toBe(claude.manifest.fontImportUrls.length);

    // Non-Claude DESIGN.md?cjk=1 must be 100% brand-neutral (no Anthropic hardcode!)
    const apple = tonenoteBundle.brands.find((b) => b.manifest.slug === "apple")!;
    const appleDesignCjk = renderDesignMd(apple, { includeCjk: true });
    expect(appleDesignCjk).toContain("CJK + Latin Mixed Typography Rules");
    expect(appleDesignCjk).not.toContain("--font-anthropic-serif");
    expect(appleDesignCjk).not.toContain("Anthropic");

    const skill = renderSkillMd(linear, {
      origin: "https://tonenote.cherrybook.cc",
      includeCjk: true,
    });
    expect(skill).toContain("## Font Loading");
    expect(skill).toContain('<link rel="stylesheet" href="https://fonts.googleapis.com/');
    expect(skill).toContain("https://tonenote.cherrybook.cc/packs/linear/brand.json");
    expect(skill).toContain("https://tonenote.cherrybook.cc/packs/linear/tokens.json");
    expect(skill).toContain("https://tonenote.cherrybook.cc/packs/linear/figma-variables.json");
    expect(skill).toContain("https://tonenote.cherrybook.cc/packs/linear/DESIGN.md?cjk=1");

    // Empty sceneIds yields slim Spec + Token prompt (no primitives / examples)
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

  it("exports valid W3C DTCG 2025.10 and Figma Variables native JSON across all 200 brands", () => {
    for (const brand of tonenoteBundle.brands) {
      const dtcg = buildDtcgTokens(brand);
      expect(dtcg.$schema).toBe("https://www.designtokens.org/tr/2025.10/format/");
      expect(dtcg.$extensions["com.tonenote"].format).toBe("w3c-dtcg-2025.10");
      expect(dtcg.$extensions["com.tonenote"].slug).toBe(brand.manifest.slug);
      expect(Object.keys(dtcg.color).length).toBeGreaterThanOrEqual(3);

      const figma = buildFigmaVariables(brand);
      expect(figma.$extensions["com.figma"].collectionName).toContain(brand.manifest.name.en);
      expect(Object.keys(figma.color).length).toBeGreaterThanOrEqual(3);
      const firstColor = Object.values(figma.color)[0];
      expect(firstColor.$type).toBe("color");
      expect(firstColor.$extensions["com.figma"].codeSyntax.WEB).toMatch(/^var\(--/);
      expect(firstColor.$extensions["com.figma"].scopes.length).toBeGreaterThan(0);
    }

    // Verify rich typed parsing on claude
    const claude = tonenoteBundle.brands.find((b) => b.manifest.slug === "claude")!;
    const claudeDtcg = buildDtcgTokens(claude);
    const firstDtcgColor = Object.values(claudeDtcg.color)[0];
    expect(firstDtcgColor.$type).toBe("color");
    expect(firstDtcgColor.$value).toMatchObject({ colorSpace: "srgb" });
    expect(Object.keys(claudeDtcg.fontFamily).length).toBeGreaterThan(0);
  });

  it("creates valid PKZIP archives supporting both STORE and DEFLATE (method 8) compression", async () => {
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

    // Verify raw DEFLATE payload inside local header inflates cleanly back to original text
    const nameLen = new DataView(deflateZip.buffer).getUint16(26, true);
    const compSize = new DataView(deflateZip.buffer).getUint32(18, true);
    const compressedSlice = deflateZip.subarray(30 + nameLen, 30 + nameLen + compSize);
    expect(inflateRawSync(compressedSlice).toString("utf-8")).toBe(sampleText);

    // Verify full brand DEFLATE zip (async Web CompressionStream) includes tokens.json & figma-variables.json
    const apple = tonenoteBundle.brands.find((b) => b.manifest.slug === "apple")!;
    const appleStore = buildBrandZipBytes(apple, {
      origin: "https://tonenote.cherrybook.cc",
      includeCjk: true,
    });
    const appleDeflate = await buildBrandZipBytesCompressed(apple, {
      origin: "https://tonenote.cherrybook.cc",
      includeCjk: true,
    });
    expect(appleDeflate[0]).toBe(0x50);
    expect(appleDeflate[1]).toBe(0x4b);
    expect(appleDeflate[8]).toBe(8);
    expect(appleDeflate.byteLength).toBeLessThan(appleStore.byteLength * 0.35);

    const storeText = new TextDecoder().decode(appleStore);
    expect(storeText).toContain("apple/brand.json");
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

  it("generates deterministic Tailwind CSS v4 @theme and shadcn/ui CSS presets across all 200 packs", () => {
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

    for (const brand of tonenoteBundle.brands) {
      const tw = buildTailwindV4ThemeCss(brand);
      const sh = buildShadcnCssVariables(brand);

      // Deterministic output
      expect(tw).toBe(buildTailwindV4ThemeCss(brand));
      expect(sh).toBe(buildShadcnCssVariables(brand));

      // No unresolved var() or broken values in emitted token blocks
      expect(tw).not.toContain("undefined");
      expect(tw).not.toMatch(/var\(--/);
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

      // Light & dark backgrounds/foregrounds must be distinct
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

    // 1. Light-default editorial serif pack (claude)
    const claude = tonenoteBundle.brands.find((b) => b.manifest.slug === "claude")!;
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

    // 2. Dark-default precision pack with translucent dark secondary surface (linear)
    const linear = tonenoteBundle.brands.find((b) => b.manifest.slug === "linear")!;
    const linearTw = buildTailwindV4ThemeCss(linear);
    const linearSh = buildShadcnCssVariables(linear);
    expect(linearTw).toContain("dark-first");
    expect(linearTw).toContain("--color-brand-primary: #5e6ad2;");
    const linearDarkBlock = linearSh.match(/\.dark \{([\s\S]*?)\n\}/)?.[1] ?? "";
    expect(linearDarkBlock).toContain("--background: #08090a;");
    expect(linearDarkBlock).toContain("--foreground: #f7f8f8;");
    // Translucent dark secondary must resolve readable light foreground (not dark ink)
    expect(linearDarkBlock).toContain("--secondary-foreground: #f7f8f8;");
    expect(linearDarkBlock).toContain("--accent-foreground: #f7f8f8;");

    // 3. Material 3 on-surface & primary tonal tokens
    const m3 = tonenoteBundle.brands.find((b) => b.manifest.slug === "material-3")!;
    const m3Sh = buildShadcnCssVariables(m3);
    expect(m3Sh).toContain("--background: #fef7ff;");
    expect(m3Sh).toContain("--foreground: #1d1b20;");
    expect(m3Sh).toContain("--primary: #6750a4;");
    const m3DarkBlock = m3Sh.match(/\.dark \{([\s\S]*?)\n\}/)?.[1] ?? "";
    expect(m3DarkBlock).toContain("--background: #141218;");
    expect(m3DarkBlock).toContain("--foreground: #e6e0e9;");
    expect(m3DarkBlock).toContain("--primary: #d0bcff;");
    expect(m3DarkBlock).toContain("--primary-foreground: #381e72;");

    // 4. Sharp 0px geometry & custom fonts (ibm-carbon)
    const carbon = tonenoteBundle.brands.find((b) => b.manifest.slug === "ibm-carbon")!;
    const carbonTw = buildTailwindV4ThemeCss(carbon);
    const carbonSh = buildShadcnCssVariables(carbon);
    expect(carbonTw).toContain("--radius-card: 0px;");
    expect(carbonTw).toContain("--radius-control: 0px;");
    expect(carbonTw).toContain('--font-sans: "IBM Plex Sans"');
    expect(carbonTw).toContain('--font-mono: "IBM Plex Mono"');
    expect(carbonSh).toContain("--radius: 0px;");
    expect(carbonSh).toContain("--primary: #0f62fe;");

    // 5. Generous custom radii (claymorphism) & yellow-canvas light collision guard (cyberpunk-2077)
    const clay = tonenoteBundle.brands.find((b) => b.manifest.slug === "claymorphism")!;
    expect(buildShadcnCssVariables(clay)).toContain("--radius: 22px;");

    const cyber = tonenoteBundle.brands.find((b) => b.manifest.slug === "cyberpunk-2077")!;
    const cyberSh = buildShadcnCssVariables(cyber);
    const cyberRoot = cyberSh.match(/:root \{([\s\S]*?)\n\}/)?.[1] ?? "";
    const cyberDark = cyberSh.match(/\.dark \{([\s\S]*?)\n\}/)?.[1] ?? "";
    expect(cyberRoot).toContain("--background: #fcee0a;");
    expect(cyberRoot).not.toContain("--primary: #fcee0a;");
    expect(cyberDark).toContain("--background: #09090e;");
    expect(cyberDark).toContain("--primary: #fcee0a;");
    expect(cyberDark).toContain("--primary-foreground: #09090e;");

    // 6. Options: includeFontImports: false and includeCjk: true
    const noImports = buildTailwindV4ThemeCss(claude, { includeFontImports: false });
    expect(noImports).not.toContain("@import url(");

    const syntheticLatinPack: Pick<BrandPack, "manifest" | "tokensCss"> = {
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

  it("supports optional openSource provenance & structured references across schema, summary, ZIP & SKILL.md", () => {
    const schemaPath = resolve(import.meta.dirname, "../../../../specs/brand.schema.json");
    const schema = JSON.parse(readFileSync(schemaPath, "utf-8")) as {
      required: string[];
      properties: {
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

    const openSource: BrandOpenSourceProvenance = {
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
    const references: BrandReferenceLink[] = [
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

    const claude = tonenoteBundle.brands.find((b) => b.manifest.slug === "claude")!;
    const baseSummary = buildBrandSummary(claude.manifest);
    expect(baseSummary.openSource).toBeUndefined();
    expect(baseSummary.references).toBeUndefined();
    expect(renderSkillMd(claude)).not.toContain("## Open-Source Provenance");

    const enrichedManifest: BrandManifest = {
      ...claude.manifest,
      openSource,
      references,
    };
    const enrichedSummary = buildBrandSummary(enrichedManifest);
    expect(enrichedSummary.openSource).toEqual(openSource);
    expect(enrichedSummary.references).toEqual(references);

    const enrichedPack: BrandPack = {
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

    const zipText = new TextDecoder().decode(buildBrandZipBytes(enrichedPack));
    expect(zipText).toContain('"openSource"');
    expect(zipText).toContain('"token-normalized"');
    expect(zipText).toContain('"adobe/spectrum-design-data"');
  });

  it("generates deterministic dual-theme comparison CSS bundles and accurate WCAG 2.1 contrast audits", () => {
    const claude = tonenoteBundle.brands.find((b) => b.manifest.slug === "claude")!;
    const linear = tonenoteBundle.brands.find((b) => b.manifest.slug === "linear")!;
    const carbon = tonenoteBundle.brands.find((b) => b.manifest.slug === "ibm-carbon")!;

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

    // Options: includeFontImports: false & includeCjk: true
    const noFonts = buildDualThemeComparisonCss(claude, carbon, { includeFontImports: false });
    expect(noFonts).not.toContain("@import url(");
    const withCjk = buildDualThemeComparisonCss(linear, carbon, { includeCjk: true });
    expect(withCjk).toContain("PingFang SC");

    // Same-slug comparison cleanly aliases the second selector without colliding
    const sameSlugCss = buildDualThemeComparisonCss(claude, claude);
    expect(sameSlugCss).toContain('[data-theme="claude"]');
    expect(sameSlugCss).toContain('[data-theme="claude-alt"]');

    // Token extraction + WCAG 2.1 contrast audit math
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

  it("generates slim gallery-index (< 260 kB) with zero drift against catalog", () => {
    expect(tonenoteGalleryIndex.brands.length).toBe(tonenoteCatalog.brands.length);
    expect(tonenoteGalleryIndex.contentHash).toBe(tonenoteCatalog.contentHash);

    const serializedBytes = Buffer.byteLength(JSON.stringify(tonenoteGalleryIndex), "utf-8");
    expect(serializedBytes).toBeLessThan(260 * 1024);

    for (let i = 0; i < tonenoteCatalog.brands.length; i += 1) {
      const gallery = tonenoteGalleryIndex.brands[i];
      const catalog = tonenoteCatalog.brands[i];

      expect(gallery.id).toBe(catalog.id);
      expect(gallery.slug).toBe(catalog.slug);
      expect(gallery.name).toEqual(catalog.name);
      expect(gallery.shortTag).toEqual(catalog.shortTag);
      expect(gallery.tagline).toEqual(catalog.tagline);
      expect(gallery.kind).toBe(catalog.kind);
      expect(gallery.category).toBe(catalog.category);
      expect(gallery.defaultMode).toBe(catalog.defaultMode);
      expect(gallery.supportsModes).toEqual(catalog.supportsModes);
      expect(gallery.tags).toEqual(catalog.tags);
      expect(gallery.swatches).toEqual(catalog.swatches);
      expect(gallery.sceneCount).toBe(catalog.sceneCount);
      expect(gallery.hasOpenSource).toBe(Boolean(catalog.openSource));
      expect(gallery.openSourceSpdx).toBe(catalog.openSource?.spdx);

      // Must omit heavy manifest/catalog fields to keep client SPA bundles slim
      expect("signatureTraits" in gallery).toBe(false);
      expect("references" in gallery).toBe(false);
      expect("scenes" in gallery).toBe(false);
      expect("attribution" in gallery).toBe(false);
      expect("fontImportUrls" in gallery).toBe(false);
    }

    const claude = tonenoteBundle.brands.find((b) => b.manifest.slug === "claude")!;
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
});
