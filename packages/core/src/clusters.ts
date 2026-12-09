export const THEME_CLUSTER_IDS = [
  "retro-computing",
  "gaming-scifi",
  "print-editorial",
  "tactile-optical",
  "art-pop",
  "calm-organic",
] as const;

export type ThemeClusterId = (typeof THEME_CLUSTER_IDS)[number];

export const THEME_CLUSTER_GROUPS: Record<ThemeClusterId, readonly string[]> = {
  "retro-computing": [],
  "gaming-scifi": [],
  "print-editorial": [],
  "tactile-optical": [],
  "art-pop": [],
  "calm-organic": [],
};

export function getThemeCluster(_slug: string): ThemeClusterId | undefined {
  return undefined;
}
