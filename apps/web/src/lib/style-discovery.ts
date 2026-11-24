import type { GallerySystemEntry, SystemKind } from "@tonenote/core";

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

export interface CuratedComparePair {
  a: string;
  b: string;
  label: { zh: string; en: string };
}

export type ComparePairGroup = "brand" | "theme" | "cross";

export function classifyComparePair(
  pair: CuratedComparePair,
  kindBySlug: ReadonlyMap<string, SystemKind>
): ComparePairGroup {
  const kindA = kindBySlug.get(pair.a) ?? "brand";
  const kindB = kindBySlug.get(pair.b) ?? "brand";
  if (kindA === "brand" && kindB === "brand") return "brand";
  if (kindA === "theme" && kindB === "theme") return "theme";
  return "cross";
}

export const CURATED_COMPARE_PAIRS: readonly CuratedComparePair[] = [
  {
    a: "claude",
    b: "linear",
    label: { zh: "人文暖纸 vs 暗黑光刃", en: "Claude Editorial vs Linear Dark" },
  },
  {
    a: "deepseek",
    b: "openai",
    label: { zh: "冰蓝求索 vs 极净对话", en: "DeepSeek Blue vs OpenAI Clarity" },
  },
  {
    a: "huawei-harmonyos",
    b: "xiaomi-hyperos",
    label: { zh: "鸿蒙空间卡 vs 澎湃智联", en: "HarmonyOS Design vs Xiaomi HyperOS" },
  },
  {
    a: "feishu-lark",
    b: "dingtalk",
    label: { zh: "飞书协同 vs 钉钉工作台", en: "Feishu Workspace vs DingTalk AI" },
  },
  {
    a: "xiaohongshu",
    b: "bilibili",
    label: { zh: "小红书瀑布流 vs B站弹幕", en: "Xiaohongshu Feed vs Bilibili Player" },
  },
  {
    a: "kimi",
    b: "qwen",
    label: { zh: "Kimi 长文纸感 vs 通义千问靛紫", en: "Kimi Paper Ink vs Qwen Violet" },
  },
  {
    a: "apple",
    b: "material-3",
    label: { zh: "液态玻璃 vs Material 3", en: "Apple Liquid Glass vs Material 3" },
  },
  {
    a: "notion",
    b: "stripe",
    label: { zh: "暖石工作台 vs 金融光感", en: "Notion Workspace vs Stripe Optics" },
  },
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
  {
    a: "datadog-ops",
    b: "grafana",
    label: { zh: "Datadog 紫韵监控 vs Grafana 暗夜大盘", en: "Datadog Ops vs Grafana Telemetry" },
  },
  {
    a: "miro-whiteboard",
    b: "notion",
    label: { zh: "Miro 无限画布 vs Notion 暖石文档", en: "Miro Whiteboard vs Notion Workspace" },
  },
  {
    a: "monocle-magazine",
    b: "economist-print",
    label: { zh: "Monocle 全球画报 vs 经济学人红栏", en: "Monocle Dispatch vs Economist Print" },
  },
  {
    a: "audi-ui",
    b: "porsche",
    label: { zh: "奥迪精进座舱 vs 保时捷精密仪表", en: "Audi Progressive UI vs Porsche Precision" },
  },
  {
    a: "dyson-engineering",
    b: "teenage-engineering",
    label: {
      zh: "Dyson 精密气动 vs TE 合成器工业",
      en: "Dyson Engineering vs Teenage Engineering",
    },
  },
  {
    a: "riot-valorant",
    b: "cyberpunk-2077",
    label: {
      zh: "VALORANT 战术电竞 vs 赛博朋克切角",
      en: "VALORANT Tactical HUD vs Cyberpunk 2077",
    },
  },
  {
    a: "prime-vue",
    b: "vuetify-studio",
    label: {
      zh: "PrimeVue Aura 主题 vs Vuetify 3 蓝图",
      en: "PrimeVue Aura vs Vuetify 3 Blueprint",
    },
  },
  {
    a: "kyoto-matcha-tea",
    b: "scandinavian-hygge",
    label: { zh: "京都宇治茶室 vs 北欧炉火织物", en: "Kyoto Matcha Tea vs Scandinavian Hygge" },
  },
  {
    a: "porcelain-celadon-glaze",
    b: "brushed-titanium-watch",
    label: { zh: "景德青瓷冰裂釉 vs 拉丝钛金腕表", en: "Celadon Porcelain vs Brushed Titanium" },
  },
  {
    a: "astronomical-star-atlas",
    b: "maritime-nautical-chart",
    label: { zh: "古典天体星图志 vs 海军水文航海图", en: "Astronomical Atlas vs Nautical Chart" },
  },
  {
    a: "ukiyo-woodblock-poster",
    b: "op-art-vasarely",
    label: { zh: "浮世锦绘木刻 vs 欧普光动几何", en: "Ukiyo Woodblock vs Op Art Vasarely" },
  },
  {
    a: "holographic-iridescent",
    b: "amiga-workbench-13",
    label: { zh: "全息薄膜虹彩 vs 阿米加工作台 1.3", en: "Holographic Iridescent vs Amiga 1.3" },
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
  allSystems: readonly GallerySystemEntry[]
): string {
  const current = allSystems.find((s) => s.slug === slug);
  if (!current) return "linear";

  const bySlug = new Map(allSystems.map((s) => [s.slug, s]));

  // 1. Prefer curated pair within the same gallery (brand↔brand or theme↔theme)
  for (const pair of CURATED_COMPARE_PAIRS) {
    const partnerSlug = pair.a === slug ? pair.b : pair.b === slug ? pair.a : null;
    if (partnerSlug && bySlug.get(partnerSlug)?.kind === current.kind) {
      return partnerSlug;
    }
  }

  // 2. Deterministic high-contrast partner inside the SAME gallery
  const sameKind = allSystems.filter((s) => s.slug !== slug && s.kind === current.kind);
  const currentCluster = current.kind === "theme" ? getThemeCluster(slug) : undefined;

  const oppositeContrast = sameKind.filter((s) => {
    if (s.defaultMode === current.defaultMode) return false;
    if (current.kind === "brand") return s.category !== current.category;
    return getThemeCluster(s.slug) !== currentCluster;
  });
  if (oppositeContrast.length > 0) {
    return oppositeContrast[hashSlug(slug) % oppositeContrast.length].slug;
  }

  const oppositePolarity = sameKind.filter((s) => s.defaultMode !== current.defaultMode);
  if (oppositePolarity.length > 0) {
    return oppositePolarity[hashSlug(slug) % oppositePolarity.length].slug;
  }

  if (sameKind.length > 0) {
    return sameKind[hashSlug(slug) % sameKind.length].slug;
  }

  return slug === "claude" ? "linear" : "claude";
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
