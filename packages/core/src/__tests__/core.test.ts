import { describe, expect, it } from "vitest";
import { tonenoteBundle } from "../generated/bundle.ts";
import {
  appendCjkRulesToCss,
  buildBrandZipBytes,
  buildSingleFilePrompt,
  createZipArchive,
  renderDesignMd,
  renderSkillMd,
  scopeBrandCss,
} from "../index.ts";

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
] as const;

describe("@tonenote/core V2 brand pack engine", () => {
  it("bundles all 48 flagship brand & movement packs with full progressive specs", () => {
    expect(tonenoteBundle.brands.map((b) => b.manifest.slug)).toEqual([...EXPECTED_SLUGS]);

    const brandCount = tonenoteBundle.brands.filter(
      (b) => (b.manifest.kind ?? "brand") === "brand"
    ).length;
    const movementCount = tonenoteBundle.brands.filter(
      (b) => b.manifest.kind === "movement"
    ).length;
    expect(brandCount).toBe(24);
    expect(movementCount).toBe(24);

    for (const brand of tonenoteBundle.brands) {
      expect(brand.skillMd.length).toBeGreaterThan(400);
      expect(brand.designMd.length).toBeGreaterThan(1500);
      expect(brand.tokensCss).toContain(":root");
      expect(brand.tokensCss).toContain(".dark");
      expect(brand.primitivesCode.length).toBeGreaterThan(200);
      expect(Object.keys(brand.examples).sort()).toEqual([
        "auth-and-settings",
        "content-or-chat",
        "landing",
        "workspace",
      ]);

      expect(brand.manifest.iconStrategy).toBeDefined();
      expect(brand.manifest.iconStrategy?.strokeWidth).toBeGreaterThan(0);
      expect(brand.manifest.iconStrategy?.library.length).toBeGreaterThan(3);
      expect(brand.manifest.iconStrategy?.rationale.length).toBeGreaterThan(10);

      expect(brand.manifest.motionSignature).toBeDefined();
      expect(brand.manifest.motionSignature?.primaryCurve.length).toBeGreaterThan(3);
      expect(brand.manifest.motionSignature?.springPhysics.length).toBeGreaterThan(3);
      expect(brand.manifest.motionSignature?.restraintRule.length).toBeGreaterThan(10);
    }
  });

  it("isolates brand CSS cleanly with scopeBrandCss across all 48 packs without leaking global selectors", () => {
    for (const brand of tonenoteBundle.brands) {
      const slug = brand.manifest.slug;
      const scoped = scopeBrandCss(brand.tokensCss, slug);

      expect(scoped).not.toContain("@import url");
      expect(scoped).toContain(`[data-tn-brand="${slug}"]`);
      expect(scoped).toContain(`[data-tn-brand="${slug}"][data-tn-mode="dark"]`);
      expect(scoped).not.toContain(`[data-tn-brand="${slug}"] 0%`);
      expect(scoped).not.toContain(`[data-tn-brand="${slug}"] from`);
      expect(scoped).toContain("@keyframes ");
    }

    const apple = tonenoteBundle.brands.find((b) => b.manifest.slug === "apple")!;
    const scopedApple = scopeBrandCss(apple.tokensCss, "apple");
    expect(scopedApple).toContain('[data-tn-brand="apple"] .apple-lg-regular');
    expect(scopedApple).toContain('[data-tn-brand="apple"][data-tn-mode="dark"] .apple-lg-regular');
    expect(scopedApple).toContain("@keyframes apple-sheet-enter");
    expect(scopedApple).toContain("@keyframes apple-halo-breathe");
    expect(scopedApple).toContain('[data-tn-brand="apple"] .apple-segmented-thumb');
    expect(apple.manifest.iconStrategy?.strokeWidth).toBe(1.75);
    expect(apple.manifest.motionSignature?.primaryCurve).toContain("0.28, 0.11, 0.32, 1");

    const claude = tonenoteBundle.brands.find((b) => b.manifest.slug === "claude")!;
    const scopedClaude = scopeBrandCss(claude.tokensCss, "claude");
    expect(scopedClaude).toContain("@keyframes claude-thinking-pulse");
    expect(scopedClaude).toContain('[data-tn-brand="claude"] .claude-tab-indicator');
    expect(scopedClaude).toContain('[data-tn-brand="claude"] .claude-toast-enter');
    expect(claude.manifest.iconStrategy?.strokeWidth).toBe(1.5);
    expect(claude.manifest.motionSignature?.primaryCurve).toContain("cubic-bezier");

    const notion = tonenoteBundle.brands.find((b) => b.manifest.slug === "notion")!;
    const scopedNotion = scopeBrandCss(notion.tokensCss, "notion");
    expect(scopedNotion).toContain("@keyframes notion-popover-enter");
    expect(scopedNotion).toContain("@keyframes notion-shimmer-sweep");
    expect(scopedNotion).toContain('[data-tn-brand="notion"] .notion-whisper');
    expect(scopedNotion).toContain('[data-tn-brand="notion"] .notion-segmented-indicator');
    expect(notion.manifest.iconStrategy?.strokeWidth).toBe(1.75);
    expect(notion.manifest.motionSignature?.primaryCurve).toContain("0.645, 0.045, 0.355, 1");
  });

  it("renders SKILL.md, DESIGN.md, tokens.css, and single-file prompts with optional CJK rules", () => {
    const claude = tonenoteBundle.brands.find((b) => b.manifest.slug === "claude")!;
    const skill = renderSkillMd(claude, {
      origin: "https://tonenote.dev",
      includeCjk: true,
    });
    expect(skill).toContain("https://tonenote.dev/packs/claude/DESIGN.md?cjk=1");
    expect(skill).toContain("https://tonenote.dev/packs/claude/bundle.zip?cjk=1");

    const designWithCjk = renderDesignMd(claude, { includeCjk: true });
    expect(designWithCjk).toContain("CJK + Latin Mixed Typography Rules");

    const cssWithCjk = appendCjkRulesToCss(claude.tokensCss, true);
    expect(cssWithCjk).toContain(".tn-prose-cjk");

    const singlePrompt = buildSingleFilePrompt(claude, {
      sceneIds: ["primitives", "landing"],
      includeCjk: true,
    });
    expect(singlePrompt).toContain("Part 4: Signature Primitives");
    expect(singlePrompt).toContain("### Reference Example: `examples/landing.tsx`");
    expect(singlePrompt).not.toContain("### Reference Example: `examples/workspace.tsx`");
    expect(singlePrompt).not.toContain("ClaudeWorkspaceExample");
  });

  it("creates valid uncompressed PKZIP archives with PK\\x03\\x04 headers", () => {
    const rawZip = createZipArchive([
      { name: "hello.txt", content: "ToneNote" },
      { name: "nested/a.css", content: ":root { --a: 1; }" },
    ]);
    expect(rawZip[0]).toBe(0x50); // 'P'
    expect(rawZip[1]).toBe(0x4b); // 'K'
    expect(rawZip[2]).toBe(0x03);
    expect(rawZip[3]).toBe(0x04);

    const apple = tonenoteBundle.brands.find((b) => b.manifest.slug === "apple")!;
    const brandZip = buildBrandZipBytes(apple, {
      origin: "https://tonenote.dev",
      includeCjk: true,
    });
    const decoded = new TextDecoder().decode(brandZip);
    expect(decoded).toContain("apple/SKILL.md");
    expect(decoded).toContain("apple/DESIGN.md");
    expect(decoded).toContain("apple/tokens.css");
    expect(decoded).toContain("apple/primitives.tsx");
    expect(decoded).toContain("apple/examples/landing.tsx");
  });
});
