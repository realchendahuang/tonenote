export type DeliveryTab = "agent" | "registry" | "local" | "prompt" | "css" | "figma";
export type ShellPlatform = "unix" | "powershell";
export type CssPresetFormat = "tailwind-v4" | "shadcn" | "tokens-css" | "design-md";
export type TokenJsonFormat = "dtcg" | "figma";
export type ToneRegistryPackage =
  | "all"
  | "base"
  | "glass"
  | "avatar"
  | "empty-state"
  | "icons"
  | "charts"
  | "mobile"
  | "ai";

export const TONE_REGISTRY_PACKAGES: readonly ToneRegistryPackage[] = [
  "all",
  "base",
  "glass",
  "avatar",
  "empty-state",
  "icons",
  "charts",
  "mobile",
  "ai",
];

export interface NativeExportTarget {
  id: "swiftui" | "compose" | "wxss";
  label: string;
  file: string;
  url: string;
}

export function getNativeExportTargets(
  origin: string,
  slug: string
): readonly NativeExportTarget[] {
  if (slug === "tone") {
    return [
      {
        id: "swiftui",
        label: "SwiftUI",
        file: "ToneTokens.swift",
        url: `${origin}/r/tone/native/ToneTokens.swift`,
      },
      {
        id: "compose",
        label: "Compose",
        file: "ToneTheme.kt",
        url: `${origin}/r/tone/native/ToneTheme.kt`,
      },
      {
        id: "wxss",
        label: "WXSS",
        file: "tone.wxss",
        url: `${origin}/r/tone/native/tone.wxss`,
      },
    ];
  }
  return [
    {
      id: "swiftui",
      label: "SwiftUI",
      file: "Tokens.swift",
      url: `${origin}/packs/${slug}/native/Tokens.swift`,
    },
    {
      id: "compose",
      label: "Compose",
      file: "Theme.kt",
      url: `${origin}/packs/${slug}/native/Theme.kt`,
    },
    {
      id: "wxss",
      label: "WXSS",
      file: "tokens.wxss",
      url: `${origin}/packs/${slug}/native/tokens.wxss`,
    },
  ];
}

export function formatTokenCount(charCount: number): string {
  const estTokens = Math.max(1, Math.round(charCount / 4));
  if (estTokens >= 1000) {
    return `~${(estTokens / 1000).toFixed(1)}k tokens`;
  }
  return `~${estTokens} tokens`;
}
