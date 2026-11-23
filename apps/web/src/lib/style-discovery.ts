import type { CatalogBrandEntry } from "@tonenote/core";

export type MovementClusterId =
  | "retro-computing"
  | "gaming-scifi"
  | "print-editorial"
  | "tactile-optical"
  | "art-pop"
  | "calm-organic";

const MOVEMENT_CLUSTER_GROUPS: Record<MovementClusterId, readonly string[]> = {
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
  ],
  "calm-organic": ["biophilic", "solarpunk", "neo-oriental", "nordic-kinfolk", "catppuccin-pastel"],
};

const MOVEMENT_CLUSTER_BY_SLUG = new Map<string, MovementClusterId>();
for (const [clusterId, slugs] of Object.entries(MOVEMENT_CLUSTER_GROUPS) as Array<
  [MovementClusterId, readonly string[]]
>) {
  for (const slug of slugs) {
    MOVEMENT_CLUSTER_BY_SLUG.set(slug, clusterId);
  }
}

export function getMovementCluster(slug: string): MovementClusterId | undefined {
  return MOVEMENT_CLUSTER_BY_SLUG.get(slug);
}

export interface CuratedComparePair {
  a: string;
  b: string;
  label: { zh: string; en: string };
}

export const CURATED_COMPARE_PAIRS: readonly CuratedComparePair[] = [
  {
    a: "claude",
    b: "bloomberg-quant",
    label: { zh: "人文暖纸 vs 量化盘面", en: "Warm Editorial vs Quant Terminal" },
  },
  {
    a: "apple",
    b: "winxp-luna",
    label: { zh: "液态玻璃 vs 千禧蓝绿", en: "Liquid Glass vs XP Luna" },
  },
  {
    a: "bauhaus",
    b: "art-nouveau",
    label: { zh: "包豪斯几何 vs 新艺术曲线", en: "Bauhaus Geometry vs Art Nouveau" },
  },
  {
    a: "financial-times",
    b: "lcars-starship",
    label: { zh: "三文鱼大报 vs 星舰弯管", en: "FT Broadsheet vs LCARS Starship" },
  },
  {
    a: "linear",
    b: "swiss-post",
    label: { zh: "暗黑光刃 vs 瑞士信号黄", en: "Linear Dark vs Swiss Signal Yellow" },
  },
  {
    a: "tufte-editorial",
    b: "cyberpunk-2077",
    label: { zh: "学术旁注 vs 赛博切角", en: "Tufte Sidenotes vs Cyberpunk Acid" },
  },
  {
    a: "astro-uxds",
    b: "kawaii-pastel",
    label: { zh: "航天测控 vs 糖果波普", en: "Space Mission vs Kawaii Pastel" },
  },
  {
    a: "classic-mac-1bit",
    b: "playstation",
    label: { zh: "1984 黑白点阵 vs 次世代蓝光", en: "1984 1-Bit Mac vs Console Spatial" },
  },
  {
    a: "split-flap",
    b: "notion",
    label: { zh: "机场机械翻牌 vs 暖石秩序", en: "Solari Split-Flap vs Notion Tatami" },
  },
  {
    a: "fantasy-rpg",
    b: "stripe",
    label: { zh: "奇幻卷轴 vs 金融光感", en: "Fantasy RPG vs Stripe Optics" },
  },
];

export function getDefaultComparePartner(
  slug: string,
  allBrands: readonly CatalogBrandEntry[]
): string {
  for (const pair of CURATED_COMPARE_PAIRS) {
    if (pair.a === slug) return pair.b;
    if (pair.b === slug) return pair.a;
  }
  const current = allBrands.find((b) => b.slug === slug);
  if (!current) return "linear";
  // Pick a high-contrast partner (opposite default polarity & different category)
  const opposite = allBrands.find(
    (b) =>
      b.slug !== slug && b.defaultMode !== current.defaultMode && b.category !== current.category
  );
  return opposite?.slug ?? (slug === "claude" ? "linear" : "claude");
}

export function getRelatedBrands(
  slug: string,
  allBrands: readonly CatalogBrandEntry[],
  limit = 3
): CatalogBrandEntry[] {
  const current = allBrands.find((b) => b.slug === slug);
  if (!current) return [];

  const currentCluster = getMovementCluster(slug);
  const currentTags = new Set(current.tags ?? []);

  const scored = allBrands
    .filter((b) => b.slug !== slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.kind === current.kind) score += 2;
      if (candidate.category === current.category && current.category !== "aesthetic-movement") {
        score += 5;
      }
      if (currentCluster && getMovementCluster(candidate.slug) === currentCluster) {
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
