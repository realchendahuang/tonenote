import {
  AlertCircle,
  Bookmark,
  Check,
  Heart,
  Search,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric rounded crimson bookmark-spark emblem for Xiaohongshu brand studies.
 * Zero official Xiaohongshu calligraphic wordmark assets.
 */
export function RedNoteMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path
        d="M9.5 8.5h13a1.5 1.5 0 0 1 1.5 1.5v13.6a.6.6 0 0 1-.92.51L16 19.65l-7.08 4.46a.6.6 0 0 1-.92-.51V10a1.5 1.5 0 0 1 1.5-1.5Z"
        fill="#ffffff"
        fillOpacity="0.96"
      />
      <path
        d="M16 11.4l.85 2.05 2.05.85-2.05.85-.85 2.05-.85-2.05-2.05-.85 2.05-.85.85-2.05Z"
        fill="currentColor"
      />
    </svg>
  );
}

export type XhsNoteArtTheme =
  | "pour-over"
  | "desk-setup"
  | "ceramic-craft"
  | "kyoto-autumn"
  | "linen-ootd"
  | "matcha-tart"
  | "film-camera"
  | "studio-plant";

export interface XhsCommentItem {
  id: string;
  author: string;
  avatarBg: string;
  location: { zh: string; en: string };
  time: { zh: string; en: string };
  body: { zh: string; en: string };
  likes: number;
}

export interface XhsNoteItem {
  id: string;
  category: "recommend" | "fashion" | "food" | "tech" | "home" | "travel";
  theme: XhsNoteArtTheme;
  aspect: "3/4" | "4/5" | "1/1" | "4/3";
  slideCount: number;
  title: { zh: string; en: string };
  body: { zh: string[]; en: string[] };
  tags: { zh: string[]; en: string[] };
  author: string;
  authorHandle: string;
  avatarBg: string;
  location: { zh: string; en: string };
  publishedAt: { zh: string; en: string };
  likes: number;
  collects: number;
  comments: XhsCommentItem[];
}

export const XHS_CATEGORIES = [
  { id: "recommend", zh: "推荐", en: "For You" },
  { id: "fashion", zh: "穿搭", en: "Style" },
  { id: "food", zh: "美食", en: "Food" },
  { id: "tech", zh: "数码", en: "Tech" },
  { id: "home", zh: "家居", en: "Home" },
  { id: "travel", zh: "旅行", en: "Travel" },
] as const;

export const XHS_NOTES: XhsNoteItem[] = [
  {
    id: "xhs-1",
    category: "food",
    theme: "pour-over",
    aspect: "3/4",
    slideCount: 4,
    title: {
      zh: "雨天手冲一杯浅烘耶加雪菲，把窗边调成温柔的暖色",
      en: "Rainy-morning washed Yirgacheffe pour-over by the window",
    },
    body: {
      zh: [
        "周末下小雨的早上最适合慢慢手冲。今天用的是 15g 水洗耶加雪菲，92°C 水温分三段注水，2 分 10 秒收尾，柑橘和白花香气非常透亮。",
        "滤杯选了哑光米白陶瓷款，保温性比玻璃更稳，摆在原木托盘上也很耐看。大家平时手冲更偏爱日晒还是水洗？",
      ],
      en: [
        "Nothing beats a slow pour-over on a misty Sunday morning. 15g washed Yirgacheffe at 92°C across three gentle pours, finishing cleanly at 2:10 with crisp jasmine and citrus notes.",
        "I paired a matte cream ceramic dripper with a raw oak tray to hold steady heat. Do you reach for washed florals or natural berry lots first?",
      ],
    },
    tags: {
      zh: ["#手冲咖啡日常", "#家庭咖啡角", "#周末慢生活"],
      en: ["#PourOverRitual", "#HomeCoffeeBar", "#SlowWeekend"],
    },
    author: "林栖日常",
    authorHandle: "RED 2849103",
    avatarBg: "#e09f7d",
    location: { zh: "上海", en: "Shanghai" },
    publishedAt: { zh: "2 小时前", en: "2h ago" },
    likes: 2418,
    collects: 1126,
    comments: [
      {
        id: "c-1",
        author: "豆子烘焙记",
        avatarBg: "#c49a6c",
        location: { zh: "杭州", en: "Hangzhou" },
        time: { zh: "42 分钟前", en: "42m ago" },
        body: {
          zh: "这个米白陶瓷滤杯质感太好了，求问粉水比是 1:15 吗？",
          en: "That matte ceramic dripper looks lovely — did you brew at a 1:15 ratio?",
        },
        likes: 34,
      },
      {
        id: "c-2",
        author: "小屿咖啡馆",
        avatarBg: "#7fa68a",
        location: { zh: "苏州", en: "Suzhou" },
        time: { zh: "18 分钟前", en: "18m ago" },
        body: {
          zh: "雨天配浅烘真的无敌，今天刚开了一包水洗花魁，回甘很清甜。",
          en: "Light roasts on rainy mornings never miss. Just opened a washed floral lot too!",
        },
        likes: 19,
      },
    ],
  },
  {
    id: "xhs-2",
    category: "home",
    theme: "ceramic-craft",
    aspect: "4/5",
    slideCount: 3,
    title: {
      zh: "景德镇淘到的手作粗陶花器，插一枝南天竹就很出片",
      en: "Handmade coarse stoneware vase from Jingdezhen with one autumn branch",
    },
    body: {
      zh: [
        "在陶溪川旁边的独立工作室逛了一下午，一眼相中这只带铁点肌理的素烧花器。釉面不反光，早晨斜射光照上去像宣纸一样温润。",
        "玄关不需要太多摆件，留白 + 一只手感扎实的花器，回家瞬间就能安静下来。",
      ],
      en: [
        "Spent the afternoon wandering independent kilns near Taoxichuan and fell for this unglazed stoneware vessel speckled with natural iron.",
        "An entryway doesn't need clutter: generous whitespace and one tactile vessel calm the whole apartment the second you step inside.",
      ],
    },
    tags: {
      zh: ["#景德镇手作", "#侘寂风家居", "#器物之美"],
      en: ["#StonewareCraft", "#CalmInteriors", "#WabiSabiHome"],
    },
    author: "素烧记",
    authorHandle: "RED 6031942",
    avatarBg: "#8ea88e",
    location: { zh: "景德镇", en: "Jingdezhen" },
    publishedAt: { zh: "5 小时前", en: "5h ago" },
    likes: 1842,
    collects: 1590,
    comments: [
      {
        id: "c-3",
        author: "阿梨装新家",
        avatarBg: "#d68c7b",
        location: { zh: "成都", en: "Chengdu" },
        time: { zh: "2 小时前", en: "2h ago" },
        body: {
          zh: "粗陶配绿植太高级了！先收藏起来等软装阶段抄作业。",
          en: "Raw stoneware with greenery is timeless. Saving this for my apartment styling board!",
        },
        likes: 27,
      },
    ],
  },
  {
    id: "xhs-3",
    category: "tech",
    theme: "desk-setup",
    aspect: "1/1",
    slideCount: 5,
    title: {
      zh: "极简原木书桌改造：把所有充电线藏起来后，工作效率翻倍",
      en: "Minimal oak desk refresh: hidden cabling and warm task lighting",
    },
    body: {
      zh: [
        "整理桌面最有效的一步不是买新设备，而是只保留每天必用的三件：27 寸 5K 显示器、无线机械键盘和一盏 3000K 暖光台灯。",
        "桌下装了免打孔理线槽，只留一根雷电线通到笔记本，桌面瞬间清爽很多。",
      ],
      en: [
        "The fastest desk upgrade isn't adding more gadgets — it's editing down to daily essentials: one crisp 5K display, wireless tactile keyboard, and a warm 3000K task bar.",
        "A single hidden under-desk tray consolidates power bricks so only one cable meets the laptop.",
      ],
    },
    tags: {
      zh: ["#极简桌面", "#书房改造", "#桌面好物"],
      en: ["#MinimalDesk", "#WorkspaceSetup", "#CableManagement"],
    },
    author: "北纬桌搭",
    authorHandle: "RED 1190482",
    avatarBg: "#6a88a8",
    location: { zh: "北京", en: "Beijing" },
    publishedAt: { zh: "昨天", en: "Yesterday" },
    likes: 3290,
    collects: 2810,
    comments: [
      {
        id: "c-4",
        author: "程序员阿周",
        avatarBg: "#5d7285",
        location: { zh: "深圳", en: "Shenzhen" },
        time: { zh: "6 小时前", en: "6h ago" },
        body: {
          zh: "一线通真的治愈强迫症，想问桌板深度是 70cm 还是 80cm？",
          en: "Single-cable docking is pure relief. Is your oak tabletop 70cm or 80cm deep?",
        },
        likes: 41,
      },
    ],
  },
  {
    id: "xhs-4",
    category: "fashion",
    theme: "linen-ootd",
    aspect: "3/4",
    slideCount: 4,
    title: {
      zh: "初秋亚麻衬衫与燕麦色阔腿裤，松弛感通勤一周穿搭公式",
      en: "Early autumn linen shirt & oat wide trousers: effortless studio uniform",
    },
    body: {
      zh: [
        "换季不知道穿什么的时候，低饱和燕麦色 + 暖炭灰永远不会出错。亚麻混纺稍微带一点自然褶皱，反而比全烫平更有呼吸感。",
        "配一只勃艮第红小包提亮全身重心，通勤和下班约咖啡都可以无缝切换。",
      ],
      en: [
        "Whenever the seasons turn, muted oatmeal paired with warm charcoal delivers quiet structure. A linen-cotton blend with soft natural drape feels effortless from morning standup to gallery strolls.",
        "One deep crimson leather pouch gives the neutral palette a crisp focal anchor.",
      ],
    },
    tags: {
      zh: ["#初秋穿搭", "#知识分子风", "#通勤OOTD"],
      en: ["#AutumnOOTD", "#QuietLuxury", "#WorkwearCapsule"],
    },
    author: "迟夏衣橱",
    authorHandle: "RED 4401928",
    avatarBg: "#c97b84",
    location: { zh: "上海", en: "Shanghai" },
    publishedAt: { zh: "6 小时前", en: "6h ago" },
    likes: 4120,
    collects: 3340,
    comments: [
      {
        id: "c-5",
        author: "米粒穿搭志",
        avatarBg: "#b98e72",
        location: { zh: "广州", en: "Guangzhou" },
        time: { zh: "3 小时前", en: "3h ago" },
        body: {
          zh: "勃艮第小红包的点睛配色绝了，整套很温柔高级！",
          en: "That deep crimson bag ties the entire oatmeal palette together effortlessly.",
        },
        likes: 53,
      },
    ],
  },
  {
    id: "xhs-5",
    category: "travel",
    theme: "kyoto-autumn",
    aspect: "4/5",
    slideCount: 6,
    title: {
      zh: "清晨七点的哲学之道：避开人潮，独享一整条红叶石板路",
      en: "7 AM along the Philosopher's Path: quiet autumn maple light",
    },
    body: {
      zh: [
        "强烈建议把闹钟定在六点半！清晨七点的水渠边几乎没有行人，阳光刚越过山脊，把枫叶照出半透明的琥珀红。",
        "沿着水边慢慢走到南禅寺门口刚好喝第一杯热抹茶，一整天的节奏都慢下来了。",
      ],
      en: [
        "Set your alarm for 6:30 AM. Before the tour buses arrive, low morning sunlight turns the canal maples into translucent amber glass.",
        "Walking slowly south toward Nanzen-ji lands you right as the first neighborhood tea house opens its wooden shutters.",
      ],
    },
    tags: {
      zh: ["#京都红叶", "#清晨散步", "#小众旅行攻略"],
      en: ["#KyotoAutumn", "#EarlyMorningWalk", "#SlowTravel"],
    },
    author: "山海胶片集",
    authorHandle: "RED 7710294",
    avatarBg: "#d46c5e",
    location: { zh: "京都", en: "Kyoto" },
    publishedAt: { zh: "1 天前", en: "1d ago" },
    likes: 5680,
    collects: 4920,
    comments: [
      {
        id: "c-6",
        author: "出发去吹风",
        avatarBg: "#8aa3b8",
        location: { zh: "南京", en: "Nanjing" },
        time: { zh: "8 小时前", en: "8h ago" },
        body: {
          zh: "马住！下个月去刚好按这条清晨路线走一遍。",
          en: "Bookmarked! Definitely taking this 7 AM canal route next month.",
        },
        likes: 62,
      },
    ],
  },
  {
    id: "xhs-6",
    category: "food",
    theme: "matcha-tart",
    aspect: "4/3",
    slideCount: 3,
    title: {
      zh: "免烤箱宇治抹茶生巧塔，微苦回甘零失败家庭配方",
      en: "No-bake Uji matcha ganache tart with crisp cocoa crust",
    },
    body: {
      zh: [
        "下午茶嘴馋的时候 20 分钟就能搞定：饼干底压实冷藏，淡奶油微沸后冲入白巧与五十铃抹茶粉，冷藏 3 小时切块丝滑到像慕斯。",
        "重点是抹茶粉一定要过筛两次，入口才没有颗粒感。",
      ],
      en: [
        "Ready in 20 minutes of active prep: press a toasted biscuit crust, fold warm cream into white chocolate and double-sifted Uji matcha, then chill three hours for a velvety slice.",
        "Double-sifting the matcha is the secret to a glossy, bitter-sweet finish.",
      ],
    },
    tags: {
      zh: ["#自制甜品", "#抹茶控", "#下午茶配方"],
      en: ["#HomeBaking", "#MatchaDessert", "#AfternoonTea"],
    },
    author: "橘子厨房",
    authorHandle: "RED 3928174",
    avatarBg: "#6a996e",
    location: { zh: "厦门", en: "Xiamen" },
    publishedAt: { zh: "9 小时前", en: "9h ago" },
    likes: 1975,
    collects: 2340,
    comments: [
      {
        id: "c-7",
        author: "甜品研究员",
        avatarBg: "#d6a168",
        location: { zh: "武汉", en: "Wuhan" },
        time: { zh: "4 小时前", en: "4h ago" },
        body: {
          zh: "切面太丝滑了，周末立刻复刻！",
          en: "That ganache slice looks silky smooth — making this Saturday!",
        },
        likes: 18,
      },
    ],
  },
  {
    id: "xhs-7",
    category: "tech",
    theme: "film-camera",
    aspect: "3/4",
    slideCount: 4,
    title: {
      zh: "揣进大衣口袋的 35mm 旁轴胶片机，记录城市黄昏的颗粒感",
      en: "Pocket 35mm rangefinder: chasing warm dusk light on grain",
    },
    body: {
      zh: [
        "比手机慢半拍的拍照体验，反而让人开始认真观察光影。一卷 36 张拍了两周，冲扫出来每一帧都带着当时风的温度。",
        "黄昏逆光时稍微加半档曝光，暗部细节会温柔很多。",
      ],
      en: [
        "Shooting slower than a phone forces you to watch how light moves across concrete. One 36-exposure roll stretched across two weeks, turning everyday errands into keepsakes.",
        "Meter half a stop over at golden hour to keep shadow textures velvety.",
      ],
    },
    tags: {
      zh: ["#胶片摄影", "#扫街日记", "#35mm"],
      en: ["#FilmPhotography", "#35mmDaily", "#StreetLight"],
    },
    author: "银盐备忘录",
    authorHandle: "RED 5182904",
    avatarBg: "#5d6b7a",
    location: { zh: "重庆", en: "Chongqing" },
    publishedAt: { zh: "12 小时前", en: "12h ago" },
    likes: 2740,
    collects: 1620,
    comments: [],
  },
  {
    id: "xhs-8",
    category: "home",
    theme: "studio-plant",
    aspect: "1/1",
    slideCount: 3,
    title: {
      zh: "朝北客厅也能养出呼吸感：三盆超好打理的耐阴绿植清单",
      en: "North-facing living room greenery: 3 forgiving low-light houseplants",
    },
    body: {
      zh: [
        "很多小伙伴担心家里采光弱养不好植物，其实琴叶榕换成春羽、龟背竹和银皇后，每周浇一次透水就能长得郁郁葱葱。",
        "花盆统一换成哑光陶白或深灰，视觉上会干净很多。",
      ],
      en: [
        "Low sunlight doesn't rule out lush interiors. Swap fussy trees for split-leaf philodendron, monstera, and silver evergreen with once-weekly watering.",
        "Unifying planters in matte off-white ceramic keeps the room calm and cohesive.",
      ],
    },
    tags: {
      zh: ["#室内绿植", "#租房改造", "#生活美学"],
      en: ["#IndoorPlants", "#ApartmentStyle", "#CalmLiving"],
    },
    author: "苔藓阳台",
    authorHandle: "RED 8832019",
    avatarBg: "#568a6d",
    location: { zh: "杭州", en: "Hangzhou" },
    publishedAt: { zh: "2 天前", en: "2d ago" },
    likes: 1520,
    collects: 1940,
    comments: [],
  },
];

/**
 * Stylized editorial photography visual placeholders rendered via pure CSS + SVG.
 * Guarantees rich lifestyle color harmony offline with zero broken external URLs.
 */
export function XhsNoteArt({
  theme,
  aspect = "3/4",
  slideIndex = 0,
  badge,
  className = "",
}: {
  theme: XhsNoteArtTheme;
  aspect?: "3/4" | "4/5" | "1/1" | "4/3";
  slideIndex?: number;
  badge?: string;
  className?: string;
}) {
  const aspectClass =
    aspect === "3/4"
      ? "aspect-[3/4]"
      : aspect === "4/5"
        ? "aspect-[4/5]"
        : aspect === "4/3"
          ? "aspect-[4/3]"
          : "aspect-square";

  const shift = slideIndex % 3;

  const palette: Record<XhsNoteArtTheme, [string, string, string]> = {
    "pour-over": [
      "linear-gradient(155deg, #f8ece0 0%, #e7c5a3 54%, #bd7d4a 100%)",
      "linear-gradient(145deg, #f3dfd0 0%, #d4a373 55%, #8c5530 100%)",
      "linear-gradient(160deg, #faf2e8 0%, #e5cba8 52%, #a86c40 100%)",
    ],
    "ceramic-craft": [
      "linear-gradient(150deg, #eff3ed 0%, #d3dfd0 54%, #9ab49c 100%)",
      "linear-gradient(145deg, #f4f1ea 0%, #ded5c5 55%, #b3a48e 100%)",
      "linear-gradient(160deg, #e7efe9 0%, #c0d3c5 55%, #7e9d87 100%)",
    ],
    "desk-setup": [
      "linear-gradient(145deg, #edf1f6 0%, #d4dee9 52%, #97adc4 100%)",
      "linear-gradient(150deg, #f3efe9 0%, #ded4c6 54%, #aa9985 100%)",
      "linear-gradient(155deg, #e7edf3 0%, #c1cfdf 56%, #7d94ae 100%)",
    ],
    "linen-ootd": [
      "linear-gradient(155deg, #f7f1e8 0%, #e5d5c1 54%, #c2a78e 100%)",
      "linear-gradient(150deg, #f5ebe8 0%, #dfb8b4 54%, #ae7474 100%)",
      "linear-gradient(160deg, #f4f1ec 0%, #d9cfc2 55%, #9e9183 100%)",
    ],
    "kyoto-autumn": [
      "linear-gradient(155deg, #fceae3 0%, #ee9f82 52%, #be4b3d 100%)",
      "linear-gradient(150deg, #fae2d0 0%, #e28658 54%, #9c3d2d 100%)",
      "linear-gradient(160deg, #f9e9dd 0%, #e7a57c 54%, #b34f38 100%)",
    ],
    "matcha-tart": [
      "linear-gradient(145deg, #eef5e9 0%, #c2dbb5 54%, #6a9961 100%)",
      "linear-gradient(150deg, #f2f5eb 0%, #cde0bc 54%, #578250 100%)",
      "linear-gradient(155deg, #e6f0e1 0%, #afd0a2 54%, #4f7948 100%)",
    ],
    "film-camera": [
      "linear-gradient(150deg, #f3e8df 0%, #cfa890 52%, #6d5f68 100%)",
      "linear-gradient(145deg, #ece6e1 0%, #b7a29b 54%, #55525c 100%)",
      "linear-gradient(155deg, #f6e7d8 0%, #d99f79 52%, #5e5466 100%)",
    ],
    "studio-plant": [
      "linear-gradient(150deg, #edf4ef 0%, #c6decb 54%, #6c9d7b 100%)",
      "linear-gradient(145deg, #f4f5ee 0%, #d5e0ca 54%, #82a376 100%)",
      "linear-gradient(155deg, #e6f1eb 0%, #b5d5c1 54%, #588b6d 100%)",
    ],
  };

  return (
    <div
      className={`relative w-full overflow-hidden ${aspectClass} ${className}`}
      style={{ background: palette[theme][shift] }}
    >
      {/* Subtle sunlit bokeh and bespoke vector subject */}
      <svg
        viewBox="0 0 240 280"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <circle cx={shift === 1 ? 64 : 186} cy={58} r="62" fill="#ffffff" fillOpacity="0.34" />
        <circle cx={shift === 2 ? 190 : 48} cy={224} r="48" fill="#ffffff" fillOpacity="0.18" />

        {theme === "pour-over" ? (
          <g>
            <ellipse cx="120" cy="214" rx="68" ry="16" fill="#6b3e1d" fillOpacity="0.22" />
            <rect x="66" y="128" width="102" height="82" rx="26" fill="#ffffff" fillOpacity="0.94" />
            <path
              d="M168 148h15a16 16 0 0 1 0 32h-15"
              stroke="#ffffff"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <ellipse cx="117" cy="132" rx="41" ry="12" fill="#6f3e1c" />
            <path
              d="M104 106c0-10 8-12 8-22M124 102c0-10 8-12 8-22M140 110c0-8 6-10 6-18"
              stroke="#ffffff"
              strokeOpacity="0.78"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        ) : theme === "ceramic-craft" ? (
          <g>
            <ellipse cx="120" cy="222" rx="64" ry="14" fill="#3a4f3d" fillOpacity="0.18" />
            <path d="M74 216c0-46 18-86 46-86s46 40 46 86H74Z" fill="#f7f4ee" />
            <rect x="98" y="108" width="44" height="28" rx="8" fill="#ece6dc" />
            <path
              d="M120 108L158 58M120 108L90 74M140 82l24-6"
              stroke="#48694e"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="160" cy="56" r="7" fill="#ff2442" fillOpacity="0.86" />
            <circle cx="166" cy="75" r="5" fill="#ff2442" fillOpacity="0.74" />
          </g>
        ) : theme === "desk-setup" ? (
          <g>
            <rect x="34" y="196" width="172" height="18" rx="6" fill="#ffffff" fillOpacity="0.72" />
            <rect x="52" y="76" width="136" height="92" rx="12" fill="#1f2937" fillOpacity="0.88" />
            <rect x="60" y="84" width="120" height="72" rx="6" fill="#f8fafc" fillOpacity="0.92" />
            <rect x="74" y="98" width="52" height="8" rx="4" fill="#94a3b8" fillOpacity="0.45" />
            <rect x="74" y="114" width="88" height="28" rx="6" fill="#dbeafe" fillOpacity="0.85" />
            <rect x="108" y="168" width="24" height="28" fill="#cbd5e1" />
            <rect x="76" y="182" width="88" height="10" rx="5" fill="#ffffff" fillOpacity="0.92" />
          </g>
        ) : theme === "linen-ootd" ? (
          <g>
            <path
              d="M72 86l24-22h48l24 22 14 44-24 10-8-24v102H90V116l-8 24-24-10 14-44Z"
              fill="#fcfaf6"
              fillOpacity="0.94"
            />
            <path d="M108 64l12 16 12-16" stroke="#c2a78e" strokeWidth="4" strokeLinecap="round" />
            <rect x="132" y="148" width="44" height="34" rx="10" fill="#c81d39" fillOpacity="0.92" />
            <path d="M142 148c0-10 24-10 24 0" stroke="#9f1239" strokeWidth="3.5" />
          </g>
        ) : theme === "kyoto-autumn" ? (
          <g>
            <path d="M0 198Q120 176 240 202V280H0Z" fill="#7f2920" fillOpacity="0.34" />
            <path d="M84 224L114 140h16l32 84" stroke="#fff7ed" strokeOpacity="0.65" strokeWidth="4" />
            <circle cx="88" cy="106" r="36" fill="#d93829" fillOpacity="0.72" />
            <circle cx="144" cy="96" r="44" fill="#ea580c" fillOpacity="0.68" />
            <circle cx="118" cy="126" r="32" fill="#f59e0b" fillOpacity="0.65" />
          </g>
        ) : theme === "matcha-tart" ? (
          <g>
            <ellipse cx="120" cy="196" rx="78" ry="28" fill="#ffffff" fillOpacity="0.9" />
            <path d="M68 176c0-26 24-44 52-44s52 18 52 44l-12 24H80l-12-24Z" fill="#a67c52" />
            <ellipse cx="120" cy="158" rx="48" ry="22" fill="#467a42" />
            <ellipse cx="116" cy="152" rx="22" ry="9" fill="#77ad6e" fillOpacity="0.72" />
            <circle cx="136" cy="144" r="7" fill="#fff7ed" />
          </g>
        ) : theme === "film-camera" ? (
          <g>
            <rect x="44" y="102" width="152" height="96" rx="18" fill="#27272a" fillOpacity="0.92" />
            <rect x="44" y="102" width="152" height="30" rx="12" fill="#e4e4e7" fillOpacity="0.92" />
            <circle cx="122" cy="154" r="34" fill="#18181b" stroke="#e4e4e7" strokeWidth="6" />
            <circle cx="122" cy="154" r="18" fill="#3f3f46" />
            <circle cx="116" cy="148" r="6" fill="#93c5fd" fillOpacity="0.7" />
            <rect x="158" y="110" width="24" height="14" rx="4" fill="#27272a" />
            <circle cx="72" cy="117" r="6" fill="#ff2442" />
          </g>
        ) : (
          <g>
            <rect x="86" y="168" width="68" height="58" rx="16" fill="#f9f7f2" />
            <path d="M120 168c-8-38-36-56-48-78 28 2 46 22 48 48" fill="#3f7a56" />
            <path d="M120 168c10-44 38-64 54-82-6 32-24 58-54 68" fill="#2f6644" />
            <path d="M120 168c-2-52 6-82 22-104 6 28 0 60-22 86" fill="#52946a" />
          </g>
        )}
      </svg>

      {badge ? (
        <span
          className="xhs-tabular absolute top-2.5 right-2.5 px-2 py-0.5 text-[11px] font-medium"
          style={{
            borderRadius: "var(--xhs-radius-pill)",
            backgroundColor: "rgba(18, 18, 18, 0.56)",
            color: "#ffffff",
          }}
        >
          {badge}
        </span>
      ) : null}
    </div>
  );
}

export type XhsIconSize = "xs" | "sm" | "md" | "lg";

const ICON_PX: Record<XhsIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
};

export function XhsIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: XhsIconSize;
  className?: string;
}) {
  return (
    <Icon
      size={ICON_PX[size]}
      strokeWidth={1.75}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

export function XhsSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`xhs-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.9" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function XhsSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`xhs-skeleton ${className}`}
      style={{ borderRadius: "var(--xhs-radius-sm)" }}
      aria-hidden="true"
    />
  );
}

export type XhsButtonVariant = "primary" | "soft" | "outline" | "ghost" | "danger";

export function XhsButton({
  variant = "primary",
  size = "md",
  pill = true,
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: XhsButtonVariant;
  size?: "sm" | "md" | "lg";
  pill?: boolean;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass =
    size === "sm"
      ? "h-8 px-3.5 text-[12.5px] gap-1.5"
      : size === "lg"
        ? "h-11 px-6 text-[14.5px] gap-2"
        : "h-9 px-4 text-[13.5px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--xhs-primary)",
          color: "var(--xhs-primary-fg)",
          border: "1px solid transparent",
        }
      : variant === "soft"
        ? {
            backgroundColor: "var(--xhs-primary-soft)",
            color: "var(--xhs-primary-text)",
            border: "1px solid var(--xhs-primary-border)",
          }
        : variant === "outline"
          ? {
              backgroundColor: "var(--xhs-bg-elevated)",
              color: "var(--xhs-ink)",
              border: "1px solid var(--xhs-border)",
            }
          : variant === "danger"
            ? {
                backgroundColor: "var(--xhs-danger-soft)",
                color: "var(--xhs-danger-ink)",
                border: "1px solid var(--xhs-border-danger)",
              }
            : {
                backgroundColor: "transparent",
                color: "var(--xhs-ink-secondary)",
                border: "1px solid transparent",
              };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`xhs-control inline-flex items-center justify-center font-medium select-none focus-visible:outline-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:opacity-90"
      } ${className}`}
      style={{
        fontFamily: "var(--xhs-font-sans)",
        borderRadius: pill ? "var(--xhs-radius-pill)" : "var(--xhs-radius-sm)",
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {loading ? <XhsSpinner size={size === "sm" ? 13 : 14} /> : null}
      {children}
    </button>
  );
}

export function XhsCategoryChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="xhs-control shrink-0 cursor-pointer px-4 py-1.5 text-[14px] focus-visible:outline-none"
      style={{
        fontFamily: "var(--xhs-font-sans)",
        borderRadius: "var(--xhs-radius-pill)",
        backgroundColor: active ? "var(--xhs-bg-pill)" : "transparent",
        color: active ? "var(--xhs-ink)" : "var(--xhs-ink-secondary)",
        fontWeight: active ? 600 : 400,
      }}
    >
      {children}
    </button>
  );
}

export function XhsSearchPill({
  value,
  onChange,
  placeholder,
  onClear,
  className = "",
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  onClear?: () => void;
  className?: string;
}) {
  return (
    <div
      className={`xhs-ring flex h-10 items-center gap-2.5 px-4 ${className}`}
      style={{
        borderRadius: "var(--xhs-radius-pill)",
        backgroundColor: "var(--xhs-bg-pill)",
        border: "1px solid transparent",
      }}
    >
      <span style={{ color: "var(--xhs-ink-muted)" }}>
        <XhsIcon icon={Search} size="sm" />
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[14px] focus:outline-none"
        style={{
          fontFamily: "var(--xhs-font-sans)",
          color: "var(--xhs-ink)",
        }}
      />
      {value.length > 0 ? (
        <button
          type="button"
          onClick={() => {
            onChange("");
            onClear?.();
          }}
          aria-label="Clear search"
          className="xhs-control inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full"
          style={{ backgroundColor: "var(--xhs-bg-hover)", color: "var(--xhs-ink-secondary)" }}
        >
          <XhsIcon icon={X} size="xs" />
        </button>
      ) : null}
    </div>
  );
}

export function XhsActionStat({
  kind,
  active,
  count,
  onClick,
  compact = false,
  label,
}: {
  kind: "like" | "collect";
  active: boolean;
  count: number;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  compact?: boolean;
  label: string;
}) {
  const activeColor = kind === "like" ? "var(--xhs-primary)" : "var(--xhs-gold)";
  const formatted = count >= 10000 ? `${(count / 10000).toFixed(1)}w` : count.toLocaleString();

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={label}
      onClick={onClick}
      className={`xhs-control inline-flex cursor-pointer items-center gap-1 focus-visible:outline-none ${
        compact ? "text-[12px]" : "text-[13px]"
      }`}
      style={{
        color: active ? "var(--xhs-ink)" : "var(--xhs-ink-muted)",
      }}
    >
      <span
        className={active ? "xhs-heart-pop inline-flex" : "inline-flex"}
        style={{ color: active ? activeColor : "var(--xhs-ink-muted)" }}
      >
        {kind === "like" ? (
          <Heart
            size={compact ? 14 : 18}
            strokeWidth={1.8}
            fill={active ? "currentColor" : "none"}
            aria-hidden="true"
          />
        ) : (
          <Star
            size={compact ? 14 : 18}
            strokeWidth={1.8}
            fill={active ? "currentColor" : "none"}
            aria-hidden="true"
          />
        )}
      </span>
      <span className="xhs-tabular font-medium">{formatted}</span>
    </button>
  );
}

export function XhsTextField({
  id,
  label,
  hint,
  error,
  pill = false,
  prefix,
  suffix,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  pill?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}) {
  const hasError = Boolean(error);
  const describedBy = hasError ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="block text-[13px] font-medium"
          style={{ color: "var(--xhs-ink)" }}
        >
          {label}
        </label>
      ) : null}
      <div
        className={`xhs-ring flex items-center gap-2 px-4 ${hasError ? "xhs-input-error" : ""}`}
        style={{
          borderRadius: pill ? "var(--xhs-radius-pill)" : "var(--xhs-radius-md)",
          backgroundColor: pill ? "var(--xhs-bg-pill)" : "var(--xhs-bg-surface)",
          border: `1px solid ${hasError ? "var(--xhs-danger)" : "var(--xhs-border)"}`,
        }}
      >
        {prefix ? (
          <span className="shrink-0 text-[13.5px] font-medium" style={{ color: "var(--xhs-ink)" }}>
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={`h-10 min-w-0 flex-1 bg-transparent text-[13.5px] focus:outline-none ${className}`}
          style={{
            fontFamily: "var(--xhs-font-sans)",
            color: "var(--xhs-ink)",
          }}
          {...rest}
        />
        {suffix ? <div className="shrink-0">{suffix}</div> : null}
      </div>
      {hasError ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-[12px]"
          style={{ color: "var(--xhs-danger-ink)" }}
        >
          <XhsIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px]" style={{ color: "var(--xhs-ink-muted)" }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type XhsBadgeTone = "neutral" | "brand" | "success" | "gold" | "warning" | "danger";

export function XhsBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: XhsBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "brand"
      ? {
          backgroundColor: "var(--xhs-primary-soft)",
          color: "var(--xhs-primary-text)",
          border: "1px solid var(--xhs-primary-border)",
        }
      : tone === "success"
        ? {
            backgroundColor: "var(--xhs-success-soft)",
            color: "var(--xhs-success-ink)",
            border: "1px solid transparent",
          }
        : tone === "gold"
          ? {
              backgroundColor: "var(--xhs-gold-soft)",
              color: "var(--xhs-gold-ink)",
              border: "1px solid transparent",
            }
          : tone === "warning"
            ? {
                backgroundColor: "var(--xhs-warning-soft)",
                color: "var(--xhs-warning-ink)",
                border: "1px solid transparent",
              }
            : tone === "danger"
              ? {
                  backgroundColor: "var(--xhs-danger-soft)",
                  color: "var(--xhs-danger-ink)",
                  border: "1px solid var(--xhs-border-danger)",
                }
              : {
                  backgroundColor: "var(--xhs-bg-pill)",
                  color: "var(--xhs-ink-secondary)",
                  border: "1px solid var(--xhs-border)",
                };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11.5px] font-medium ${className}`}
      style={{
        borderRadius: "var(--xhs-radius-pill)",
        ...toneStyle,
      }}
    >
      {children}
    </span>
  );
}

export function XhsSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0 space-y-0.5">
        <div className="text-[13.5px] font-medium" style={{ color: "var(--xhs-ink)" }}>
          {label}
        </div>
        {description ? (
          <div className="text-[12.5px] leading-[1.5]" style={{ color: "var(--xhs-ink-muted)" }}>
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`xhs-control relative mt-0.5 inline-flex h-6 w-10 shrink-0 items-center p-0.5 focus-visible:outline-none ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
        style={{
          borderRadius: "var(--xhs-radius-pill)",
          backgroundColor: checked ? "var(--xhs-primary)" : "var(--xhs-border-strong)",
        }}
      >
        <span
          className="block h-5 w-5 transition-transform duration-150"
          style={{
            borderRadius: "var(--xhs-radius-pill)",
            backgroundColor: "var(--xhs-primary-fg)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function XhsCard({
  elevated = false,
  className = "",
  style,
  children,
}: {
  elevated?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`p-5 ${className}`}
      style={{
        backgroundColor: elevated ? "var(--xhs-bg-elevated)" : "var(--xhs-bg-surface)",
        border: "1px solid var(--xhs-border)",
        borderRadius: "var(--xhs-radius-card)",
        boxShadow: elevated ? "var(--xhs-shadow-card)" : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ==========================================================================
 * Interactive Primitives Showcase (ToneNote "原语 / Primitives" tab)
 * ========================================================================== */
export default function XiaohongshuPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeCat, setActiveCat] = React.useState<string>("recommend");
  const [searchQ, setSearchQ] = React.useState("");
  const [liked, setLiked] = React.useState(true);
  const [collected, setCollected] = React.useState(false);
  const [publishing, setPublishing] = React.useState(false);
  const [phoneInput, setPhoneInput] = React.useState("13912");
  const [bioInput, setBioInput] = React.useState(isZh ? "周末咖啡与手作器物记录" : "Weekend pour-over & ceramics");
  const [allowPhotoReply, setAllowPhotoReply] = React.useState(true);

  const phoneError =
    phoneInput.length > 0 && phoneInput.length < 11
      ? isZh
        ? "请输入完整的 11 位手机号"
        : "Enter a complete 11-digit mobile number"
      : undefined;

  const triggerPublish = () => {
    setPublishing(true);
    window.setTimeout(() => setPublishing(false), 1000);
  };

  return (
    <div
      className="min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--xhs-bg-canvas)",
        color: "var(--xhs-ink)",
        fontFamily: "var(--xhs-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
          style={{ borderColor: "var(--xhs-border)" }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: "var(--xhs-primary)" }}>
              <RedNoteMark className="h-10 w-10" />
            </span>
            <div>
              <h1
                className="text-[20px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--xhs-font-display)", color: "var(--xhs-ink)" }}
              >
                {isZh ? "小红书核心设计原语" : "Xiaohongshu Core Primitives"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--xhs-ink-muted)" }}>
                {isZh
                  ? "纯白画布阶梯、小红书红行动胶囊、发现页频道标签与赞藏微动效"
                  : "Pure gallery ladder, RED crimson pills, Explore chips, and heart/star feedback"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <XhsBadge tone="brand">RED #FF2442</XhsBadge>
            <XhsBadge tone="success">
              <XhsIcon icon={TrendingUp} size="xs" />
              <span>{isZh ? "互动增长 +24.8%" : "Engagement +24.8%"}</span>
            </XhsBadge>
            <XhsBadge tone="gold">
              <XhsIcon icon={Bookmark} size="xs" />
              <span>{isZh ? "精选笔记" : "Featured Note"}</span>
            </XhsBadge>
          </div>
        </header>

        {/* 1. Surface & Color Ladder */}
        <section className="space-y-3">
          <h2 className="text-[14px] font-semibold" style={{ color: "var(--xhs-ink)" }}>
            {isZh ? "极简画布与小红书红色阶" : "Gallery Canvas & RED Crimson Scale"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: "Canvas", cssVar: "--xhs-bg-canvas", hex: "#FFFFFF / #121212" },
              { name: "Pill Well", cssVar: "--xhs-bg-pill", hex: "#F7F7F7 / #262628" },
              { name: "Surface", cssVar: "--xhs-bg-surface", hex: "#F5F5F5 / #1B1B1C" },
              { name: "RED Primary", cssVar: "--xhs-primary", hex: "#FF2442 / #FF3B57" },
              { name: "Blush Soft", cssVar: "--xhs-primary-soft", hex: "#FFF0F2 / #30171D" },
              { name: "Growth Green", cssVar: "--xhs-success", hex: "#00AB47" },
            ].map((item) => (
              <div
                key={item.name}
                className="overflow-hidden border"
                style={{
                  borderColor: "var(--xhs-border)",
                  borderRadius: "var(--xhs-radius-md)",
                  backgroundColor: "var(--xhs-bg-elevated)",
                }}
              >
                <div className="h-14 w-full" style={{ backgroundColor: `var(${item.cssVar})` }} />
                <div className="space-y-0.5 p-2.5">
                  <div className="text-[12px] font-medium" style={{ color: "var(--xhs-ink)" }}>
                    {item.name}
                  </div>
                  <div
                    className="xhs-tabular font-mono text-[10.5px]"
                    style={{ color: "var(--xhs-ink-muted)" }}
                  >
                    {item.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Search Pill, Category Chips & Action Buttons */}
        <div className="grid gap-5 lg:grid-cols-2">
          <XhsCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold">
                {isZh ? "胶囊搜索栏与发现频道" : "Pill Search & Channel Strip"}
              </h2>
              <XhsBadge tone="neutral">9999px Pill</XhsBadge>
            </div>

            <XhsSearchPill
              value={searchQ}
              onChange={setSearchQ}
              placeholder={isZh ? "搜索小红书笔记、话题或创作者" : "Search notes, topics, or creators"}
            />

            <div className="flex flex-wrap items-center gap-1.5">
              {XHS_CATEGORIES.map((cat) => (
                <XhsCategoryChip
                  key={cat.id}
                  active={activeCat === cat.id}
                  onClick={() => setActiveCat(cat.id)}
                >
                  {isZh ? cat.zh : cat.en}
                </XhsCategoryChip>
              ))}
            </div>

            <div
              className="flex flex-wrap items-center gap-2 border-t pt-4"
              style={{ borderColor: "var(--xhs-border)" }}
            >
              <XhsButton variant="primary" loading={publishing} onClick={triggerPublish}>
                {isZh ? "发布笔记" : "Publish Note"}
              </XhsButton>
              <XhsButton variant="soft">{isZh ? "已关注" : "Following"}</XhsButton>
              <XhsButton variant="outline">{isZh ? "存草稿" : "Save Draft"}</XhsButton>
              <XhsButton variant="danger" size="sm">
                {isZh ? "删除" : "Delete"}
              </XhsButton>
              <XhsButton variant="primary" disabled size="sm">
                {isZh ? "禁用态" : "Disabled"}
              </XhsButton>
            </div>
          </XhsCard>

          {/* 3. Interactive 16px Lifestyle Card & Heart/Star Micro-feedback */}
          <XhsCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold">
                {isZh ? "16px 笔记卡片与赞藏动效" : "16px Note Card & Engagement"}
              </h2>
              <XhsBadge tone="brand">
                <XhsIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "点击体验弹跳" : "Interactive Pop"}</span>
              </XhsBadge>
            </div>

            <div className="grid items-center gap-4 sm:grid-cols-[150px_1fr]">
              <div
                className="overflow-hidden border"
                style={{
                  borderRadius: "var(--xhs-radius-card)",
                  borderColor: "var(--xhs-border-subtle)",
                }}
              >
                <XhsNoteArt theme="pour-over" aspect="4/5" badge="1/4" />
              </div>

              <div className="space-y-3">
                <div className="text-[14.5px] font-semibold leading-[1.45]">
                  {isZh
                    ? "雨天手冲一杯浅烘耶加雪菲，把窗边调成温柔的暖色"
                    : "Rainy-morning washed Yirgacheffe pour-over by the window"}
                </div>
                <div className="flex flex-wrap gap-1.5 text-[12px]" style={{ color: "var(--xhs-primary-text)" }}>
                  <span>{isZh ? "#手冲咖啡日常" : "#PourOverRitual"}</span>
                  <span>{isZh ? "#周末慢生活" : "#SlowWeekend"}</span>
                </div>
                <div
                  className="flex items-center gap-4 border-t pt-3"
                  style={{ borderColor: "var(--xhs-border)" }}
                >
                  <XhsActionStat
                    kind="like"
                    active={liked}
                    count={2418 + (liked ? 1 : 0)}
                    label={isZh ? "点赞" : "Like"}
                    onClick={() => setLiked((v) => !v)}
                  />
                  <XhsActionStat
                    kind="collect"
                    active={collected}
                    count={1126 + (collected ? 1 : 0)}
                    label={isZh ? "收藏" : "Collect"}
                    onClick={() => setCollected((v) => !v)}
                  />
                </div>
              </div>
            </div>
          </XhsCard>
        </div>

        {/* 4. Inputs, Switch & Loading Skeleton */}
        <div className="grid gap-5 lg:grid-cols-2">
          <XhsCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold">
              {isZh ? "全胶囊登录表单与实时校验" : "Pill Inputs & Live Validation"}
            </h2>
            <XhsTextField
              id="xhs-prim-phone"
              pill
              prefix="+86"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              label={isZh ? "手机号登录" : "Mobile Verification"}
              placeholder={isZh ? "请输入手机号" : "Enter phone number"}
              error={phoneError}
              suffix={
                <span className="text-[12.5px] font-medium" style={{ color: "var(--xhs-primary-text)" }}>
                  {isZh ? "获取验证码" : "Get code"}
                </span>
              }
            />
            <XhsTextField
              id="xhs-prim-bio"
              value={bioInput}
              onChange={(e) => setBioInput(e.target.value)}
              label={isZh ? "主页简介" : "Profile Bio"}
              hint={isZh ? "展示在个人主页昵称下方，建议 40 字以内" : "Shown under your creator handle"}
              suffix={<XhsIcon icon={Check} size="xs" className="opacity-70" />}
            />
          </XhsCard>

          <XhsCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold">
              {isZh ? "互动开关与瀑布流骨架屏" : "Preferences & Masonry Skeleton"}
            </h2>
            <XhsSwitch
              checked={allowPhotoReply}
              onChange={setAllowPhotoReply}
              label={isZh ? "允许评论区带图回复" : "Allow photo replies in comments"}
              description={
                isZh
                  ? "开启后读者可在你的笔记下方晒图分享同款体验"
                  : "Let readers attach lifestyle photos when commenting on your notes"
              }
            />
            <div className="space-y-2 border-t pt-3.5" style={{ borderColor: "var(--xhs-border)" }}>
              <div className="text-[12px]" style={{ color: "var(--xhs-ink-muted)" }}>
                {isZh ? "发现流加载占位" : "Explore Feed Loading Placeholder"}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <XhsSkeleton className="h-20 w-full" />
                  <XhsSkeleton className="h-3 w-4/5" />
                </div>
                <div className="space-y-2">
                  <XhsSkeleton className="h-24 w-full" />
                  <XhsSkeleton className="h-3 w-2/3" />
                </div>
              </div>
            </div>
          </XhsCard>
        </div>
      </div>
    </div>
  );
}
