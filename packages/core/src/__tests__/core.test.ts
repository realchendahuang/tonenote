import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { deflateRawSync, inflateRawSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { tonenoteCatalog } from "../generated/catalog.ts";
import { tonenoteManifestIndex } from "../generated/manifest-index.ts";
import {
  appendCjkRulesToCss,
  buildBrandZipBytes,
  buildBrandZipBytesCompressed,
  buildDtcgTokens,
  buildFigmaVariables,
  buildSingleFilePrompt,
  createZipArchive,
  renderDesignMd,
  renderSkillMd,
  renderTokensCss,
  scopeBrandCss,
  type BrandManifest,
  type BrandPack,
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
] as const;

describe("@tonenote/core V3 brand pack engine", () => {
  it("bundles all 100 flagship packs and generates lightweight catalog & manifest-index layers", () => {
    expect(tonenoteBundle.brands.map((b) => b.manifest.slug)).toEqual([...EXPECTED_SLUGS]);
    expect(tonenoteCatalog.brands.map((b) => b.slug)).toEqual([...EXPECTED_SLUGS]);
    expect(tonenoteManifestIndex.brands.map((b) => b.slug)).toEqual([...EXPECTED_SLUGS]);
    expect(tonenoteCatalog.contentHash).toMatch(/^[a-f0-9]{16}$/);
    expect(tonenoteManifestIndex.contentHash).toBe(tonenoteCatalog.contentHash);

    const brandCount = tonenoteCatalog.brands.filter((b) => b.kind === "brand").length;
    const movementCount = tonenoteCatalog.brands.filter((b) => b.kind === "movement").length;
    expect(brandCount).toBe(50);
    expect(movementCount).toBe(50);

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

  it("exports valid W3C DTCG 2025.10 and Figma Variables native JSON across all 100 brands", () => {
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
    expect(storeText).toContain("apple/tokens.json");
    expect(storeText).toContain("apple/figma-variables.json");
    expect(storeText).toContain("apple/SKILL.md");
    expect(storeText).toContain("apple/examples/landing.tsx");
  });
});
