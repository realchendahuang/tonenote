import {
  getThemeCluster,
  THEME_CLUSTER_GROUPS,
  THEME_CLUSTER_IDS,
  type GallerySystemEntry,
  type ThemeClusterId,
} from "@tonenote/core";

export { getThemeCluster, THEME_CLUSTER_GROUPS, THEME_CLUSTER_IDS, type ThemeClusterId };

export function getRelatedSystems(
  slug: string,
  allSystems: readonly GallerySystemEntry[],
  limit = 3
): GallerySystemEntry[] {
  const current = allSystems.find((s) => s.slug === slug);
  if (!current) return [];

  const currentCluster =
    current.kind === "theme" ? (current.cluster ?? getThemeCluster(slug)) : undefined;
  const currentTags = new Set(current.tags ?? []);

  // Strictly isolate recommendations within the same gallery (brand -> brand, theme -> theme)
  const scored = allSystems
    .filter((s) => s.slug !== slug && s.kind === current.kind)
    .map((candidate) => {
      let score = 0;
      if (current.kind === "brand" && candidate.category === current.category) {
        score += 5;
      }
      const candidateCluster =
        candidate.kind === "theme"
          ? (candidate.cluster ?? getThemeCluster(candidate.slug))
          : undefined;
      if (currentCluster && candidateCluster === currentCluster) {
        score += 5;
      }
      if (candidate.defaultMode === current.defaultMode) score += 1;
      for (const tag of candidate.tags ?? []) {
        if (currentTags.has(tag)) score += 2;
      }
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score || a.candidate.id.localeCompare(b.candidate.id));

  return scored.slice(0, limit).map((item) => item.candidate);
}
