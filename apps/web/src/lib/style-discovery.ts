import type { CatalogBrandEntry } from "@tonenote/core";

export type MovementClusterId =
  | "retro-computing"
  | "gaming-scifi"
  | "print-editorial"
  | "tactile-optical"
  | "art-pop"
  | "calm-organic";

export const MOVEMENT_CLUSTER_GROUPS: Record<MovementClusterId, readonly string[]> = {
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
  ],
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
  {
    a: "openai",
    b: "msdos-pascal",
    label: { zh: "极净对话 vs DOS 蓝屏", en: "OpenAI Clarity vs MS-DOS TUI" },
  },
  {
    a: "cursor",
    b: "nordic-kinfolk",
    label: { zh: "代码光幕 vs 北欧素雅", en: "Cursor Editor vs Nordic Kinfolk" },
  },
  {
    a: "porsche",
    b: "tesla",
    label: { zh: "德系精密 vs 极简电驱", en: "Porsche Precision vs Tesla Drive" },
  },
  {
    a: "siemens-ix",
    b: "paper-origami",
    label: { zh: "工业智控 vs 折纸层叠", en: "Siemens SCADA vs Paper Origami" },
  },
  {
    a: "deutsche-bahn",
    b: "teletext-ceefax",
    label: { zh: "德铁导视 vs 图文电视", en: "DB Wayfinding vs 1980s Teletext" },
  },
  {
    a: "france-dsfr",
    b: "y2k-chrome",
    label: { zh: "法式政务 vs 酸性铬金", en: "France DSFR vs Y2K Chrome" },
  },
  {
    a: "digital-agency-jp",
    b: "tactical-hud",
    label: { zh: "日式政务 vs 战术 HUD", en: "Japan Civic vs Tactical HUD" },
  },
  {
    a: "the-guardian",
    b: "grafana",
    label: { zh: "卫报多栏 vs 监控大盘", en: "Guardian Source vs Grafana Ops" },
  },
  {
    a: "wikipedia-codex",
    b: "vaporwave",
    label: { zh: "百科典籍 vs 蒸汽霓虹", en: "Wikipedia Codex vs Vaporwave" },
  },
  {
    a: "mozilla-protocol",
    b: "nothing-os",
    label: { zh: "开放宣言 vs 点阵硬件", en: "Mozilla Protocol vs Nothing OS" },
  },
  {
    a: "revolut",
    b: "neo-oriental",
    label: { zh: "极简卡面 vs 宋式侘寂", en: "Revolut Neo vs Song Dynasty Zen" },
  },
  {
    a: "coinbase",
    b: "retro-terminal",
    label: { zh: "加密蓝金 vs 绿磷终端", en: "Coinbase CDS vs Phosphor Terminal" },
  },
  {
    a: "nike",
    b: "dark-academia",
    label: { zh: "运动大字 vs 暗黑学院", en: "Nike Bold Drop vs Dark Academia" },
  },
  {
    a: "ibm-carbon",
    b: "art-deco",
    label: { zh: "蓝灰工整 vs 装饰鎏金", en: "IBM Carbon vs Art Deco Gold" },
  },
  {
    a: "vercel-geist",
    b: "risograph",
    label: { zh: "纯粹黑白 vs 孔版油墨", en: "Vercel Geist vs Risograph Print" },
  },
  {
    a: "figma-ui3",
    b: "cassette-futurism",
    label: { zh: "设计画布 vs 宇航磁带", en: "Figma UI3 vs Cassette Futurism" },
  },
  {
    a: "semi-design",
    b: "analog-film",
    label: { zh: "字节中台 vs 胶片暗房", en: "Semi Design vs 35mm Film" },
  },
  {
    a: "pinterest-gestalt",
    b: "blueprint-cad",
    label: { zh: "灵感瀑布 vs 工程蓝图", en: "Pinterest Masonry vs Blueprint CAD" },
  },
  {
    a: "beton-brut-architecture",
    b: "neo-brutalism",
    label: { zh: "清水混凝土 vs 新粗野涂鸦", en: "Béton Brut vs Neo-Brutalism" },
  },
  {
    a: "arco-design",
    b: "tencent-tdesign",
    label: { zh: "字节 Arco vs 腾讯 TDesign", en: "Arco Design vs TDesign" },
  },
  {
    a: "win7-aero-glass",
    b: "winxp-luna",
    label: { zh: "Win7 折射玻璃 vs XP 千禧蓝绿", en: "Win7 Aero Glass vs XP Luna" },
  },
  {
    a: "nord-arctic",
    b: "gruvbox-retro",
    label: { zh: "北欧极地 vs 复古槽带", en: "Nord Arctic vs Gruvbox Retro" },
  },
  {
    a: "de-stijl-neoplastic",
    b: "bauhaus",
    label: { zh: "风格派三原色 vs 包豪斯几何", en: "De Stijl Grid vs Bauhaus" },
  },
  {
    a: "adobe-spectrum",
    b: "figma-ui3",
    label: { zh: "Adobe 创意套件 vs Figma 画布", en: "Adobe Spectrum vs Figma UI3" },
  },
  {
    a: "mongodb-leafygreen",
    b: "supabase",
    label: { zh: "MongoDB 绿叶 vs Supabase 翡翠", en: "MongoDB LeafyGreen vs Supabase" },
  },
  {
    a: "wechat-weui",
    b: "apple",
    label: { zh: "微信 WeUI vs 苹果液态玻璃", en: "WeChat WeUI vs Apple Liquid Glass" },
  },
  {
    a: "heroui",
    b: "mantine-ui",
    label: { zh: "HeroUI 流光 vs Mantine 精密", en: "HeroUI Fluid vs Mantine UI" },
  },
  {
    a: "naive-ui",
    b: "element-plus",
    label: { zh: "Naive UI 翡翠 vs Element Plus 蓝", en: "Naive UI vs Element Plus" },
  },
  {
    a: "cloudflare-kumo",
    b: "vercel-geist",
    label: { zh: "Cloudflare 边缘橙 vs Vercel 极简黑白", en: "Cloudflare Kumo vs Vercel Geist" },
  },
  {
    a: "jetbrains-ring",
    b: "cursor",
    label: { zh: "JetBrains IDE vs Cursor 光幕", en: "JetBrains Ring vs Cursor" },
  },
  {
    a: "tremor-bi",
    b: "grafana",
    label: { zh: "Tremor 财务看板 vs Grafana 监控", en: "Tremor BI vs Grafana Ops" },
  },
  {
    a: "kiwicom-orbit",
    b: "airbnb",
    label: { zh: "Kiwi Orbit 航旅 vs Airbnb 旅居", en: "Kiwi.com Orbit vs Airbnb" },
  },
  {
    a: "teenage-engineering",
    b: "leica-kamera",
    label: { zh: "斯德哥尔摩合成器 vs 韦茨拉尔光学", en: "Teenage Engineering vs Leica Kamera" },
  },
  {
    a: "polestar-ev",
    b: "porsche",
    label: { zh: "极星北欧电驱 vs 保时捷精密", en: "Polestar EV vs Porsche Precision" },
  },
  {
    a: "nintendo-switch",
    b: "steam-deck",
    label: { zh: "Switch 掌机明快 vs Steam Deck 暗黑", en: "Nintendo Switch vs Steam Deck" },
  },
  {
    a: "twitch-live",
    b: "discord",
    label: { zh: "Twitch 直播紫潮 vs Discord 社区", en: "Twitch Live vs Discord" },
  },
  {
    a: "synthwave-outrun",
    b: "vaporwave",
    label: { zh: "落日合成波 '84 vs 蒸汽波霓虹", en: "SynthWave '84 vs Vaporwave" },
  },
  {
    a: "topographic-cartography",
    b: "terracotta-mediterranean",
    label: { zh: "等高线测绘 vs 地中海陶土", en: "Topographic Map vs Terracotta" },
  },
  {
    a: "chakra-ui",
    b: "radix-themes",
    label: { zh: "Chakra 组合式 vs Radix 十二阶", en: "Chakra UI vs Radix Themes" },
  },
  {
    a: "daisy-ui",
    b: "heroui",
    label: { zh: "daisyUI 语义主题 vs HeroUI 流光", en: "daisyUI vs HeroUI" },
  },
  {
    a: "volvo-nordic",
    b: "polestar-ev",
    label: { zh: "沃尔沃北欧静奢 vs 极星电驱", en: "Volvo Nordic vs Polestar EV" },
  },
  {
    a: "economist-print",
    b: "financial-times",
    label: { zh: "经济学人红栏 vs 金融时报三文鱼", en: "Economist Print vs Financial Times" },
  },
  {
    a: "xbox-fluent",
    b: "playstation",
    label: { zh: "Xbox Fluent 主机 vs PlayStation 蓝光", en: "Xbox Fluent vs PlayStation" },
  },
  {
    a: "spatial-vision-glass",
    b: "win7-aero-glass",
    label: { zh: "穹境空间磨砂 vs Win7 折射玻璃", en: "Spatial Vision Glass vs Win7 Aero" },
  },
  {
    a: "shadcn-zinc",
    b: "vercel-geist",
    label: { zh: "shadcn 锌灰组合 vs Vercel 极简", en: "shadcn/ui Zinc vs Vercel Geist" },
  },
  {
    a: "storybook-ui",
    b: "figma-ui3",
    label: { zh: "Storybook 组件工坊 vs Figma 画布", en: "Storybook UI vs Figma UI3" },
  },
  {
    a: "nuxt-ui",
    b: "naive-ui",
    label: { zh: "Nuxt UI 极光暗夜 vs Naive UI 翡翠", en: "Nuxt UI vs Naive UI" },
  },
  {
    a: "nyt-editorial",
    b: "economist-print",
    label: { zh: "纽约时报大报 vs 经济学人红栏", en: "NYT Editorial vs Economist Print" },
  },
  {
    a: "ikea-skapa",
    b: "shopify-polaris",
    label: { zh: "IKEA 北欧家居 vs Shopify 商业", en: "IKEA Skapa vs Shopify Polaris" },
  },
  {
    a: "gov-singapore",
    b: "gov-uk",
    label: { zh: "新加坡 SGDS 政务 vs 英国 GOV.UK", en: "Singapore SGDS vs GOV.UK" },
  },
];

function hashSlug(slug: string): number {
  let hash = 2166136261;
  for (let i = 0; i < slug.length; i += 1) {
    hash ^= slug.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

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
  // Pick a deterministic high-contrast partner (opposite default polarity & different category)
  // spread across the catalog so non-curated entries do not pile up on the first dark/light pack.
  const oppositePool = allBrands.filter(
    (b) =>
      b.slug !== slug && b.defaultMode !== current.defaultMode && b.category !== current.category
  );
  if (oppositePool.length > 0) {
    const crossKindPool = oppositePool.filter((b) => b.kind !== current.kind);
    const pool = crossKindPool.length > 0 ? crossKindPool : oppositePool;
    return pool[hashSlug(slug) % pool.length].slug;
  }
  const polarityFallback = allBrands.filter(
    (b) => b.slug !== slug && b.defaultMode !== current.defaultMode
  );
  if (polarityFallback.length > 0) {
    return polarityFallback[hashSlug(slug) % polarityFallback.length].slug;
  }
  return slug === "claude" ? "linear" : "claude";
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
