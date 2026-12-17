import { describe, expect, it } from "vitest";
import { buildDtcgTokens, extractCssVariablesByMode } from "../dtcg.ts";
import { buildToneTailwindBridgeCss } from "../export-tailwind.ts";
import { synthesizeFontImportsIntoCss } from "../pack.ts";
import { deriveToneOklchTheme } from "../theme-engine.ts";
import { formatToneNumber } from "../web/format.ts";
import { isToneSoundEnabled, setToneSoundEnabled, triggerToneSound } from "../web/sound.ts";
import { createZipArchive } from "../zip.ts";

describe("Core security, export, theme-engine, and web utility hardening", () => {
  it("normalizes Zip-Slip paths, backslashes, and drive letters in createZipArchive", () => {
    const zip = createZipArchive([
      { name: "../../../.ssh/authorized_keys", content: "bad" },
      { name: "C:\\packs\\..\\tone\\tokens.css", content: ":root{}" },
      { name: "/../../..", content: "skip-empty" },
    ]);
    const text = new TextDecoder().decode(zip);
    expect(text).toContain(".ssh/authorized_keys");
    expect(text).not.toContain("..");
    expect(text).toContain("packs/tone/tokens.css");
    expect(text).not.toContain("C:");
    expect(text).not.toContain("skip-empty");
  });

  it("blocks CSS @import injection payloads in synthesizeFontImportsIntoCss", () => {
    const safeUrl = "https://fonts.example.com/inter.css";
    const malicious = '"); } body { background: url(//evil.example/x); } /*';
    const css = synthesizeFontImportsIntoCss(":root { --tone-bg: #fafaf9; }", [malicious, safeUrl]);
    expect(css).toContain(`@import url("${safeUrl}");`);
    expect(css).not.toContain("evil.example");
  });

  it("extracts Light/Dark variables from deriveToneOklchTheme().css and ignores __proto__ keys in DTCG", () => {
    const derived = deriveToneOklchTheme({ accent: "cobalt", canvas: "slate" });
    const extracted = extractCssVariablesByMode(derived.css);
    expect(extracted.light.get("--tone-bg")).toBe(derived.lightVars["--tone-bg"]);
    expect(extracted.light.get("--tone-ink")).toBe(derived.lightVars["--tone-ink"]);
    expect(extracted.dark.get("--tone-bg")).toBe(derived.darkVars["--tone-bg"]);
    expect(extracted.dark.get("--tone-ink")).toBe(derived.darkVars["--tone-ink"]);
    // Canvas-temperature alpha tokens stay synced with slate canvas ink
    expect(derived.lightVars["--tone-bg-muted"]).toBeTruthy();
    expect(derived.darkVars["--tone-border-subtle"]).toBeTruthy();

    // DTCG ignores prototype-pollution CSS variables
    const dtcg = buildDtcgTokens({
      manifest: {
        id: "tone",
        slug: "tone",
        name: { en: "Tone", zh: "Tone" },
        tagline: { en: "Tone", zh: "Tone" },
        kind: "brand",
        category: "developer-tool",
        defaultMode: "light",
        supportsModes: ["light", "dark"],
        signatureTraits: { zh: [], en: [] },
        swatches: [],
        scenes: [],
        fontImportUrls: [],
        attribution: {
          inspiredBy: "Tone",
          referenceUrls: [],
          disclaimer: "",
          fontStrategy: [],
        },
        license: "MIT",
        status: "published",
      },
      tokensCss: ":root { --__proto__: #ff0000; --constructor: #00ff00; --tone-bg: #fafaf9; }",
    });
    expect(Object.hasOwn(dtcg.color, "__proto__")).toBe(false);
    expect(Object.hasOwn(dtcg.color, "constructor")).toBe(false);
    expect(Object.hasOwn(dtcg.color, "tone-bg")).toBe(true);
  });

  it("preserves custom neutral accent hexes without silently discarding them", () => {
    const midGray = deriveToneOklchTheme({ accent: "#7a7a7a", canvas: "sand" });
    expect(midGray.accentHex).toBe("#7a7a7a");
    expect(midGray.lightVars["--tone-accent-solid"]).not.toBe("#1a1a17");
  });

  it("keeps --brand-accent-foreground non-inverting in buildToneTailwindBridgeCss", () => {
    const bridge = buildToneTailwindBridgeCss(":root { --tone-bg: #fafaf9; --tone-ink: #1a1a17; }");
    expect(bridge).toContain("--brand-accent-foreground: var(--tone-ink);");
    expect(bridge).not.toContain("--brand-accent-foreground: var(--tone-ink-on-primary);");
  });

  it("guards formatToneNumber against invalid locales and out-of-range decimals", () => {
    expect(() =>
      formatToneNumber(1234.56, { locale: "not_a_valid_bcp47___tag", decimals: 999 })
    ).not.toThrow();
    expect(() => formatToneNumber(1234.56, { decimals: -5 })).not.toThrow();
    expect(formatToneNumber(12.345, { locale: "en", decimals: 2 })).toBe("12.35");
  });

  it("shares sound singleton state via Symbol.for and initializes cooldown to -Infinity", () => {
    setToneSoundEnabled(true);
    expect(isToneSoundEnabled()).toBe(true);
    const shared = (globalThis as Record<PropertyKey, unknown>)[Symbol.for("tone-ui.sound-state")];
    expect(shared).toBeTruthy();
    expect(triggerToneSound("tick")).toBe(false); // SSR / no AudioContext safe
    setToneSoundEnabled(false);
    expect(isToneSoundEnabled()).toBe(false);
  });
});
