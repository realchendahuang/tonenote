import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildTailwindV4ThemeCss } from "../../export-tailwind.ts";
import type { SystemManifest } from "../../types.ts";
import {
  exportArkUI,
  exportCompose,
  exportFlutter,
  exportMiniProgram,
  exportReactNative,
  exportSwiftUI,
} from "../index.ts";
import { extractNativeTokenModel, NATIVE_COLOR_SPECS } from "../shared.ts";

const TOKENS_CSS = readFileSync(
  resolve(process.cwd(), "registry/systems/brands/tone/styles/01-tokens.generated.css"),
  "utf8"
);
const TONE_MANIFEST: SystemManifest = {
  id: "TN-BRAND-111",
  slug: "tone",
  name: { en: "Tone UI", zh: "Tone UI" },
  tagline: { en: "Brand House Design System", zh: "品牌级设计系统" },
  kind: "brand",
  category: "productivity-workspace",
  defaultMode: "light",
  supportsModes: ["light", "dark"],
  signatureTraits: { zh: [], en: [] },
  swatches: [],
  fontImportUrls: [],
  attribution: {
    inspiredBy: "Tone UI",
    referenceUrls: [],
    disclaimer: "",
    fontStrategy: [],
  },
  scenes: [],
  license: "MIT",
  status: "published",
};

const COLOR_KEYS = new Set(NATIVE_COLOR_SPECS.map((spec) => spec.key));

describe("native token exporters & tailwind v4 theme parity", () => {
  it("resolves every ToneLightColors/ToneDarkColors reference in Flutter output against NATIVE_COLOR_SPECS", () => {
    const dart = exportFlutter(TOKENS_CSS, { name: "Tone UI" });
    const refs = [...dart.matchAll(/\bTone(?:Light|Dark)Colors\.([a-zA-Z0-9_]+)/g)].map(
      (m) => m[1]
    );
    expect(refs.length).toBeGreaterThan(20);
    for (const ref of refs) {
      expect(COLOR_KEYS.has(ref), `Undefined Flutter color getter: ${ref}`).toBe(true);
    }

    // Calibrated optical squircle compensation (< controlHeight / 2 = 18.0 for ToneRadii.md = 10.0)
    expect(dart).toContain("BorderRadius.circular(radius * 1.2)");
    expect(dart).not.toContain("BorderRadius.circular(radius * 2.0)");
    expect(dart).toContain("durPressIn");
    expect(dart).toContain("durPressOut");
    expect(dart).toContain("easeExitSpatial");
    expect(dart).toContain("springFluid");
    expect(dart).toContain("springGentle");
    expect(dart).toContain("springPressRelease");
  });

  it("resolves every ToneTokens color reference in SwiftUI and Compose outputs against NATIVE_COLOR_SPECS", () => {
    const swift = exportSwiftUI(TOKENS_CSS, { name: "Tone UI" });
    const swiftRefs = [...swift.matchAll(/\bColors\.([a-zA-Z0-9_]+)/g)].map((m) => m[1]);
    expect(swiftRefs.length).toBeGreaterThan(15);
    for (const ref of swiftRefs) {
      expect(COLOR_KEYS.has(ref), `Undefined SwiftUI color token: Colors.${ref}`).toBe(true);
    }
    expect(swift).toContain("case .regular: return 1.65");
    expect(swift).toContain("public static let durPressIn: Double = 0.090");
    expect(swift).toContain("public static let durPressOut: Double = 0.230");
    expect(swift).toContain("public static let springPressRelease: Animation");
    expect(swift).toContain("public static let darkSaturateFloating: Double = 1.45");

    const compose = exportCompose(TOKENS_CSS, { name: "Tone UI" });
    const composeRefs = [...compose.matchAll(/\b(?:Light|Dark)Colors\.([a-zA-Z0-9_]+)/g)].map(
      (m) => m[1]
    );
    expect(composeRefs.length).toBeGreaterThan(15);
    for (const ref of composeRefs) {
      expect(COLOR_KEYS.has(ref), `Undefined Compose color token: ${ref}`).toBe(true);
    }
    expect(compose).toContain("Regular(33, ToneTokens.Glass.blurRegular, 18.dp, 1.65f, 1.45f");
    expect(compose).toContain("const val durPressInMs = 90");
    expect(compose).toContain("const val durPressOutMs = 230");
    expect(compose).toContain("val springPressRelease: SpringSpec<Float>");
  });

  it("exports clean 3-primitive Mini Program WXSS without retired glass classes or glossy bevels", () => {
    const wxss = exportMiniProgram(TOKENS_CSS, { name: "Tone UI" });
    expect(wxss).toContain(".tone-glass-bar");
    expect(wxss).toContain(".tone-glass-floating");
    expect(wxss).toContain(".tone-glass-pill-active");
    expect(wxss).toContain(".tone-edge-blur-top");
    expect(wxss).not.toMatch(/\.tone-glass(?:\s|,|\{|:)/);
    expect(wxss).not.toContain(".tone-glass-clear");
    expect(wxss).not.toContain(".tone-glass-elevated");
    expect(wxss).not.toContain(".tone-progressive-blur-top");
    expect(wxss).not.toContain(".tone-progressive-blur-bottom");
    expect(wxss).toContain(".tone-prose a {\n  color: var(--tone-accent-ink);");
    expect(wxss).not.toContain("inset 0 -0.5px 0 rgba(255, 255, 255,");

    // Empty-CSS fallback path must also avoid glossy pressed bevels
    const fallbackWxss = exportMiniProgram("", { name: "Tone UI" });
    expect(fallbackWxss).not.toContain("inset 0 -0.5px 0 rgba(255, 255, 255,");
  });

  it("exposes full motion parity in ArkUI and React Native and parses custom CSS easings", () => {
    const customCss = `${TOKENS_CSS}\n:root { --tone-ease-out: cubic-bezier(0.2, 0.9, 0.3, 1); }`;
    const model = extractNativeTokenModel(customCss, { name: "Tone UI" });
    expect(model.motion.easings.out).toEqual([0.2, 0.9, 0.3, 1]);
    expect(model.glassTiers.floating.saturate).toBe(1.65);
    expect(model.glassTiers.floating.darkSaturate).toBe(1.45);
    expect(model.colors.scrim).toBeDefined();
    expect(model.colors.successBorder).toBeDefined();
    expect(model.colors.chartSeq1).toBeDefined();

    const ark = exportArkUI(TOKENS_CSS, { name: "Tone UI" });
    expect(ark).toContain("durPressIn: 90");
    expect(ark).toContain("durPressOut: 230");
    expect(ark).toContain("exitSpatial:");
    expect(ark).toContain("springGentle:");
    expect(ark).toContain("springPressRelease:");

    const rn = exportReactNative(TOKENS_CSS, { name: "Tone UI" });
    expect(rn).toContain("pressIn: 90");
    expect(rn).toContain("pressOut: 230");
    expect(rn).toContain("exitSpatial:");
    expect(rn).toContain("fluid:");
    expect(rn).toContain("pressRelease:");
  });

  it("preserves polarity safety and dark Layer-2 elevation in Tailwind v4 theme output", () => {
    const tw = buildTailwindV4ThemeCss({
      manifest: TONE_MANIFEST,
      tokensCss: TOKENS_CSS,
    });
    expect(tw).toContain(
      "--color-brand-accent-foreground: var(--tone-ink, var(--color-brand-accent-fg));"
    );
    expect(tw).not.toContain("--color-brand-accent-foreground: var(--tone-ink-on-accent");
    expect(tw).toMatch(/\.dark\s*\{[\s\S]*?--color-brand-surface-elevated:\s*#222220;/);
  });
});
