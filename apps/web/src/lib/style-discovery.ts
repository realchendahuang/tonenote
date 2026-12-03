import type { GallerySystemEntry } from "@tonenote/core";

export type ThemeClusterId =
  | "retro-computing"
  | "gaming-scifi"
  | "print-editorial"
  | "tactile-optical"
  | "art-pop"
  | "calm-organic";

export const THEME_CLUSTER_GROUPS: Record<ThemeClusterId, readonly string[]> = {
  "retro-computing": [
    "retro-os",
    "classic-mac-1bit",
    "winxp-luna",
    "retro-terminal",
    "msdos-pascal",
    "teletext-ceefax",
    "bloomberg-quant",
    "e-ink",
    "winamp-hi-fi",
    "split-flap",
    "gruvbox-retro",
    "dracula-vampire",
    "charm-glam-tui",
    "monokai-classic",
    "amiga-workbench-13",
    "nextstep-cube-ui",
    "one-dark-atom",
  ],
  "gaming-scifi": [
    "pixel-arcade",
    "fantasy-rpg",
    "jrpg-ps1",
    "cs16-vgui",
    "tactical-hud",
    "lcars-starship",
    "cyberpunk-2077",
    "cassette-futurism",
    "vaporwave",
    "tokyo-night",
    "arwes-scifi-frame",
    "synthwave-outrun",
    "cyber-wireframe-vector",
    "cyber-bioluminescent",
    "pipboy-phosphor-crt",
    "mecha-cockpit-anime",
    "holographic-iridescent",
  ],
  "print-editorial": [
    "swiss-international",
    "luxury-editorial",
    "tufte-editorial",
    "latex-academic",
    "risograph",
    "dark-academia",
    "blueprint-cad",
    "punk-zine",
    "monospace-grid-web",
    "constructivist-agitprop",
    "topographic-cartography",
    "cathedral-illuminated",
    "letterpress-woodtype",
    "maritime-nautical-chart",
    "vintage-passport-stamp",
    "astronomical-star-atlas",
  ],
  "tactile-optical": [
    "neumorphism",
    "claymorphism",
    "skeuomorphism",
    "frutiger-aero",
    "aurora-glass",
    "y2k-chrome",
    "tactile-industrial",
    "analog-film",
    "paper-origami",
    "win7-aero-glass",
    "beton-brut-architecture",
    "spatial-vision-glass",
    "frosted-acrylic-fluent",
    "porcelain-celadon-glaze",
    "brushed-titanium-watch",
    "stained-glass-tiffany",
  ],
  "art-pop": [
    "bauhaus",
    "art-deco",
    "art-nouveau",
    "memphis-pop",
    "neo-brutalism",
    "manga-pop",
    "kawaii-pastel",
    "hand-drawn",
    "islamic-geometric",
    "de-stijl-neoplastic",
    "midcentury-atomic",
    "pop-art-benday",
    "kinetic-swiss-poster",
    "op-art-vasarely",
    "psychedelic-60s-poster",
    "soviet-space-mosaic",
    "ukiyo-woodblock-poster",
  ],
  "calm-organic": [
    "biophilic",
    "solarpunk",
    "neo-oriental",
    "nordic-kinfolk",
    "catppuccin-pastel",
    "nord-arctic",
    "rose-pine",
    "everforest-moss",
    "kanagawa-wave",
    "solarized-precision",
    "terracotta-mediterranean",
    "botanical-herbarium",
    "japanese-kissa-vinyl",
    "scandinavian-hygge",
    "kyoto-matcha-tea",
    "desert-adobe-santa-fe",
    "ayurveda-indigo-dye",
  ],
};

const THEME_CLUSTER_BY_SLUG = new Map<string, ThemeClusterId>();
for (const [clusterId, slugs] of Object.entries(THEME_CLUSTER_GROUPS) as Array<
  [ThemeClusterId, readonly string[]]
>) {
  for (const slug of slugs) {
    THEME_CLUSTER_BY_SLUG.set(slug, clusterId);
  }
}

export function getThemeCluster(slug: string): ThemeClusterId | undefined {
  return THEME_CLUSTER_BY_SLUG.get(slug);
}

export function getRelatedSystems(
  slug: string,
  allSystems: readonly GallerySystemEntry[],
  limit = 3
): GallerySystemEntry[] {
  const current = allSystems.find((s) => s.slug === slug);
  if (!current) return [];

  const currentCluster = current.kind === "theme" ? getThemeCluster(slug) : undefined;
  const currentTags = new Set(current.tags ?? []);

  // Strictly isolate recommendations within the same gallery (brand -> brand, theme -> theme)
  const scored = allSystems
    .filter((s) => s.slug !== slug && s.kind === current.kind)
    .map((candidate) => {
      let score = 0;
      if (current.kind === "brand" && candidate.category === current.category) {
        score += 5;
      }
      if (currentCluster && getThemeCluster(candidate.slug) === currentCluster) {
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
