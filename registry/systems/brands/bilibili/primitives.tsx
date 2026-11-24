import {
  AlertCircle,
  Check,
  Coins,
  Flame,
  MessageSquareText,
  Play,
  Sparkles,
  Star,
  ThumbsUp,
  Tv,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric rounded TV-antenna screen mark in Bilibili Cyan & Pink.
 * Zero copyrighted 22/33 mascot artwork.
 */
export function BiliScreenMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M10.5 5.2L14 9M21.5 5.2L18 9"
        stroke="var(--bili-pink)"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <rect
        x="4"
        y="9"
        width="24"
        height="17.5"
        rx="5"
        stroke="var(--bili-cyan)"
        strokeWidth="2.3"
      />
      <path
        d="M11 16v3.2M21 16v3.2"
        stroke="var(--bili-pink)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type BiliThumbTheme =
  | "anime-sky"
  | "guochuang-ink"
  | "gpu-lab"
  | "retro-pixel"
  | "synth-music"
  | "space-doc"
  | "keyboard-mod"
  | "cat-vlog";

export interface BiliDanmakuItem {
  id: string;
  time: string;
  text: { zh: string; en: string };
  color: string;
  lane: number;
  durationSec: number;
  delaySec: number;
  sentAt: string;
}

export interface BiliVideoItem {
  id: string;
  bvid: string;
  channel: "anime" | "guochuang" | "tech" | "game" | "knowledge" | "music" | "life";
  theme: BiliThumbTheme;
  title: { zh: string; en: string };
  up: string;
  upFollowers: string;
  plays: string;
  danmakus: string;
  duration: string;
  tag: { zh: string; en: string };
  date: string;
  likes: number;
  coins: number;
  stars: number;
  summary: { zh: string; en: string };
  danmakuSeed: BiliDanmakuItem[];
}

export const BILI_CHANNELS = [
  { id: "all", zh: "综合推荐", en: "Featured" },
  { id: "anime", zh: "番剧", en: "Anime" },
  { id: "guochuang", zh: "国创", en: "Guochuang" },
  { id: "tech", zh: "科技", en: "Tech" },
  { id: "game", zh: "游戏", en: "Gaming" },
  { id: "knowledge", zh: "知识", en: "Knowledge" },
  { id: "music", zh: "音乐", en: "Music" },
  { id: "life", zh: "生活", en: "Lifestyle" },
] as const;

export const BILI_VIDEOS: BiliVideoItem[] = [
  {
    id: "bv-1",
    bvid: "BV1xK421B7pQ",
    channel: "tech",
    theme: "gpu-lab",
    title: {
      zh: "【硬核拆解】从零手搓一块 RISC-V 掌上示波器，开源原理图全公开！",
      en: "Building a Pocket RISC-V Oscilloscope from Scratch — Full Open Hardware",
    },
    up: "极客工坊老陈",
    upFollowers: "68.4万",
    plays: "42.6万",
    danmakus: "3812",
    duration: "14:28",
    tag: { zh: "硬核科技", en: "Hardware" },
    date: "2026-11-22",
    likes: 48200,
    coins: 21400,
    stars: 34900,
    summary: {
      zh: "历时两个月设计四层 PCB、编写 DMA 高速采样固件并打磨 CNC 铝合金外壳，实测带宽稳定突破 50MHz。",
      en: "Two months designing a 4-layer PCB, DMA sampling firmware, and CNC aluminum shell with clean 50MHz bandwidth.",
    },
    danmakuSeed: [
      {
        id: "dm-1",
        time: "00:18",
        text: { zh: "前方高能！大佬请收下我的膝盖", en: "Incoming masterpiece! Take my coins" },
        color: "#ffffff",
        lane: 0,
        durationSec: 10,
        delaySec: 0,
        sentAt: "11-22 20:14",
      },
      {
        id: "dm-2",
        time: "01:05",
        text: { zh: "这个四层板走线强迫症极度舒适", en: "That 4-layer PCB routing is pure art" },
        color: "#38c6f8",
        lane: 1,
        durationSec: 11.5,
        delaySec: -3.2,
        sentAt: "11-22 20:41",
      },
      {
        id: "dm-3",
        time: "02:44",
        text: { zh: "下次一定（这次一定三连！）", en: "Triple-combo right away!" },
        color: "#fb7299",
        lane: 2,
        durationSec: 9.5,
        delaySec: -5.5,
        sentAt: "11-23 09:12",
      },
      {
        id: "dm-4",
        time: "04:12",
        text: { zh: "23333 焊接手稳得像贴片机", en: "Soldering steadier than a pick-and-place" },
        color: "#fde047",
        lane: 3,
        durationSec: 12,
        delaySec: -1.8,
        sentAt: "11-23 14:30",
      },
      {
        id: "dm-5",
        time: "06:30",
        text: { zh: "开源精神万岁，已经 Star 仓库了", en: "Open hardware FTW, starred the repo!" },
        color: "#ffffff",
        lane: 0,
        durationSec: 11,
        delaySec: -6.4,
        sentAt: "11-24 10:02",
      },
    ],
  },
  {
    id: "bv-2",
    bvid: "BV1mZ421S9rE",
    channel: "anime",
    theme: "anime-sky",
    title: {
      zh: "【新番逐帧拉片】为什么这场黄昏电车作画能封神？镜头语言深度解析",
      en: "Frame-by-Frame Sakuga Breakdown: Lighting & Camera Rhythm at Dusk",
    },
    up: "青空作画研习社",
    upFollowers: "112.5万",
    plays: "86.1万",
    danmakus: "7420",
    duration: "18:05",
    tag: { zh: "高分番评", en: "Sakuga" },
    date: "2026-11-21",
    likes: 73400,
    coins: 41200,
    stars: 59800,
    summary: {
      zh: "拆解 24 帧原画中的背景透视变形、色指定过渡与人物微表情节奏，看懂顶级演出背后的视觉心理。",
      en: "Dissecting 24fps key animation perspective shifts, twilight color scripts, and micro-expression timing.",
    },
    danmakuSeed: [
      {
        id: "dm-a1",
        time: "00:32",
        text: { zh: "这一帧直接拿来当壁纸！", en: "Instant desktop wallpaper frame!" },
        color: "#fb7299",
        lane: 0,
        durationSec: 10.5,
        delaySec: -1,
        sentAt: "11-21 19:22",
      },
      {
        id: "dm-a2",
        time: "02:14",
        text: { zh: "原来色指定偷偷把天空降了饱和度", en: "Never noticed that subtle sky desaturation" },
        color: "#38c6f8",
        lane: 2,
        durationSec: 11.2,
        delaySec: -4,
        sentAt: "11-22 11:08",
      },
      {
        id: "dm-a3",
        time: "05:40",
        text: { zh: "百万剪辑预定，先投两枚硬币", en: "Dropping two coins before the midpoint" },
        color: "#fde047",
        lane: 1,
        durationSec: 9.8,
        delaySec: -6,
        sentAt: "11-23 16:45",
      },
    ],
  },
  {
    id: "bv-3",
    bvid: "BV1pN4y1X8kL",
    channel: "guochuang",
    theme: "guochuang-ink",
    title: {
      zh: "水墨粒子碰上实时光线追踪！国风动画短片《山海云渡》幕后制作全记录",
      en: "Ink-Wash Particles Meet Real-Time Ray Tracing: Behind the Guochuang Short",
    },
    up: "丹青视效组",
    upFollowers: "45.8万",
    plays: "31.9万",
    danmakus: "2640",
    duration: "11:42",
    tag: { zh: "国创幕后", en: "Guochuang" },
    date: "2026-11-20",
    likes: 39100,
    coins: 19600,
    stars: 28400,
    summary: {
      zh: "分享自定义宣纸晕染 Shader 与飞白笔触贴图管线，让三维镜头拥有传统水墨的留白呼吸感。",
      en: "Custom Xuan-paper ink-bleed shaders and dry-brush stroke pipelines blending 3D lighting with classic ink aesthetics.",
    },
    danmakuSeed: [
      {
        id: "dm-g1",
        time: "00:45",
        text: { zh: "国风美学永远可以相信！", en: "Ink-wash lighting looks unreal!" },
        color: "#ffffff",
        lane: 1,
        durationSec: 10.2,
        delaySec: -0.5,
        sentAt: "11-20 21:03",
      },
      {
        id: "dm-g2",
        time: "03:20",
        text: { zh: "宣纸边缘扩散效果太绝了", en: "That ink diffusion shader is magic" },
        color: "#38c6f8",
        lane: 3,
        durationSec: 11.4,
        delaySec: -4.2,
        sentAt: "11-21 08:50",
      },
    ],
  },
  {
    id: "bv-4",
    bvid: "BV1vT421D6wM",
    channel: "game",
    theme: "retro-pixel",
    title: {
      zh: "独立游戏开发日志 #09：我给像素地牢加了动态体积光与物理水波纹",
      en: "Indie Devlog #09: Adding Dynamic Volumetric Light & Ripples to Pixel Art",
    },
    up: "像素土豆菌",
    upFollowers: "29.3万",
    plays: "19.8万",
    danmakus: "1890",
    duration: "09:54",
    tag: { zh: "独立游戏", en: "Indie Dev" },
    date: "2026-11-23",
    likes: 22400,
    coins: 11800,
    stars: 16200,
    summary: {
      zh: "在 320×180 像素网格中坚持 pixel-perfect 采样，同时接入法线贴图与水面反射，帧率稳稳跑满 120FPS。",
      en: "Keeping pixel-perfect snapping on a 320x180 grid while layering normal maps and 120FPS water reflections.",
    },
    danmakuSeed: [
      {
        id: "dm-i1",
        time: "01:12",
        text: { zh: "愿望单已经加上了，求早点发 Demo！", en: "Wishlisted immediately — demo when?" },
        color: "#fb7299",
        lane: 0,
        durationSec: 10.8,
        delaySec: -2,
        sentAt: "11-23 18:10",
      },
    ],
  },
  {
    id: "bv-5",
    bvid: "BV1wQ4y197cA",
    channel: "music",
    theme: "synth-music",
    title: {
      zh: "【深夜合成器现场】用三台复古模拟合成器即兴重编经典动漫神曲",
      en: "Late-Night Analog Synth Jam: Reimagining Iconic Anime Soundtracks Live",
    },
    up: "磁带频率FM",
    upFollowers: "34.1万",
    plays: "25.4万",
    danmakus: "2130",
    duration: "07:36",
    tag: { zh: "电子现场", en: "Live Synth" },
    date: "2026-11-18",
    likes: 27900,
    coins: 14500,
    stars: 31200,
    summary: {
      zh: "一镜到底无剪辑实录，模拟滤波器的温暖过载配合耳熟能详的主旋律，戴上耳机体验更佳。",
      en: "Single-take analog filter sweeps and warm tape saturation recorded straight from hardware synths.",
    },
    danmakuSeed: [],
  },
  {
    id: "bv-6",
    bvid: "BV1yB421P3nH",
    channel: "knowledge",
    theme: "space-doc",
    title: {
      zh: "十分钟看懂深空测控网：四亿公里外的火星车究竟怎么把高清照片传回地球？",
      en: "Deep Space Telemetry Explained: How Mars Rovers Beam HD Photos Home",
    },
    up: "轨道力学实验室",
    upFollowers: "91.2万",
    plays: "64.3万",
    danmakus: "5120",
    duration: "10:19",
    tag: { zh: "科普硬货", en: "Science" },
    date: "2026-11-17",
    likes: 58900,
    coins: 33100,
    stars: 47600,
    summary: {
      zh: "从低密度奇偶校验码到 70 米抛物面天线阵列，直观可视化星际链路的信噪比极限。",
      en: "From LDPC error-correcting codes to 70m parabolic dishes, visualizing interplanetary signal budgets.",
    },
    danmakuSeed: [],
  },
  {
    id: "bv-7",
    bvid: "BV1kC4y1A5jV",
    channel: "tech",
    theme: "keyboard-mod",
    title: {
      zh: "给 90 年代老机械键盘换上磁轴与无线三模，打字声听完直接催眠",
      en: "Restoring a 1990s Mechanical Keyboard with Hall-Effect Switches & Sound Test",
    },
    up: "键帽声学所",
    upFollowers: "22.6万",
    plays: "15.2万",
    danmakus: "980",
    duration: "08:14",
    tag: { zh: "外设改造", en: "Custom Mod" },
    date: "2026-11-19",
    likes: 14800,
    coins: 6400,
    stars: 9200,
    summary: {
      zh: "完整记录外壳脱黄、PORON 消音结构填充与双轨卫星轴精调全流程。",
      en: "Retrobright restoration, acoustic foam tuning, and buttery stabilizer calibration from start to finish.",
    },
    danmakuSeed: [],
  },
  {
    id: "bv-8",
    bvid: "BV1hE421K2sD",
    channel: "life",
    theme: "cat-vlog",
    title: {
      zh: "带三只布偶猫搬进带露台的新工作室，顺便搭建全自动猫爬架墙！",
      en: "Moving Into Our New Loft Studio & Building a Modular Cat Climbing Wall",
    },
    up: "橘座日常Vlog",
    upFollowers: "53.7万",
    plays: "38.5万",
    danmakus: "3190",
    duration: "12:06",
    tag: { zh: "萌宠生活", en: "Studio Vlog" },
    date: "2026-11-23",
    likes: 41200,
    coins: 15900,
    stars: 22100,
    summary: {
      zh: "从木工开孔到太空舱高空猫道验收，全程高萌预警，主子们五分钟就占领了制高点。",
      en: "Woodworking wall-mounted perches and an acrylic sky-bridge approved by three curious ragdolls in five minutes.",
    },
    danmakuSeed: [],
  },
];

/**
 * Stylized 16:10 video thumbnail art with classic Bilibili bottom scrim,
 * play/danmaku telemetry, and MM:SS duration badge — zero broken external URLs.
 */
export function BiliThumbArt({
  theme,
  plays,
  danmakus,
  duration,
  tag,
  className = "",
}: {
  theme: BiliThumbTheme;
  plays?: string;
  danmakus?: string;
  duration?: string;
  tag?: string;
  className?: string;
}) {
  const bgMap: Record<BiliThumbTheme, string> = {
    "gpu-lab": "linear-gradient(135deg, #10192b 0%, #16314a 52%, #0e4a66 100%)",
    "anime-sky": "linear-gradient(145deg, #272252 0%, #7d477a 48%, #f18d8e 100%)",
    "guochuang-ink": "linear-gradient(140deg, #1b242c 0%, #374a57 52%, #8fa3a8 100%)",
    "retro-pixel": "linear-gradient(135deg, #1a1638 0%, #3a235e 52%, #6d316d 100%)",
    "synth-music": "linear-gradient(135deg, #151428 0%, #2a1c47 50%, #9c2b66 100%)",
    "space-doc": "linear-gradient(140deg, #0b1120 0%, #172546 56%, #0d4a6e 100%)",
    "keyboard-mod": "linear-gradient(135deg, #262930 0%, #3d434f 52%, #616b7a 100%)",
    "cat-vlog": "linear-gradient(145deg, #42332c 0%, #8c664e 52%, #d4a67d 100%)",
  };

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden ${className}`}
      style={{ background: bgMap[theme] }}
    >
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {theme === "gpu-lab" ? (
          <g>
            <rect x="44" y="34" width="232" height="122" rx="14" fill="#0d1522" stroke="#00aeec" strokeWidth="2.5" />
            <path d="M64 114L96 76L122 126L156 64L190 120L224 82L256 102" stroke="#00aeec" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M64 96H256" stroke="#ffffff" strokeOpacity="0.14" strokeDasharray="5 5" />
            <circle cx="156" cy="64" r="6" fill="#fb7299" />
            <rect x="64" y="48" width="44" height="10" rx="4" fill="#fb7299" fillOpacity="0.85" />
          </g>
        ) : theme === "anime-sky" ? (
          <g>
            <circle cx="228" cy="62" r="34" fill="#fff1c1" fillOpacity="0.85" />
            <path d="M0 132Q92 104 184 128T320 120V200H0Z" fill="#2c1d42" fillOpacity="0.72" />
            <rect x="52" y="108" width="144" height="40" rx="8" fill="#ffffff" fillOpacity="0.92" />
            <rect x="68" y="118" width="28" height="18" rx="3" fill="#00aeec" fillOpacity="0.7" />
            <rect x="104" y="118" width="28" height="18" rx="3" fill="#00aeec" fillOpacity="0.7" />
            <rect x="140" y="118" width="40" height="18" rx="3" fill="#fb7299" fillOpacity="0.7" />
            <path d="M0 64L320 42M0 78L320 62" stroke="#ffffff" strokeOpacity="0.24" strokeWidth="1.5" />
          </g>
        ) : theme === "guochuang-ink" ? (
          <g>
            <circle cx="94" cy="60" r="28" fill="#fb7299" fillOpacity="0.76" />
            <path d="M0 148L78 88L142 132L218 70L320 140V200H0Z" fill="#111920" fillOpacity="0.82" />
            <path d="M40 162Q146 116 276 154" stroke="#ffffff" strokeOpacity="0.34" strokeWidth="8" strokeLinecap="round" />
          </g>
        ) : theme === "retro-pixel" ? (
          <g>
            <rect x="56" y="40" width="208" height="112" rx="10" fill="#120e28" stroke="#38c6f8" strokeWidth="2.5" />
            <rect x="86" y="88" width="20" height="20" fill="#fb7299" />
            <rect x="106" y="68" width="20" height="20" fill="#fb7299" />
            <rect x="126" y="88" width="20" height="20" fill="#fb7299" />
            <rect x="182" y="72" width="42" height="42" rx="4" fill="#fde047" fillOpacity="0.85" />
            <rect x="74" y="128" width="172" height="10" fill="#38c6f8" fillOpacity="0.55" />
          </g>
        ) : theme === "synth-music" ? (
          <g>
            <rect x="40" y="74" width="240" height="78" rx="12" fill="#1d1836" stroke="#fb7299" strokeWidth="2.2" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
              <rect key={n} x={56 + n * 26} y="106" width="20" height="36" rx="3" fill="#ffffff" fillOpacity="0.9" />
            ))}
            <circle cx="84" cy="90" r="7" fill="#00aeec" />
            <circle cx="112" cy="90" r="7" fill="#fb7299" />
            <circle cx="140" cy="90" r="7" fill="#fde047" />
          </g>
        ) : theme === "space-doc" ? (
          <g>
            <circle cx="220" cy="84" r="44" fill="#d97757" />
            <ellipse cx="220" cy="84" rx="72" ry="18" stroke="#00aeec" strokeWidth="2.5" strokeDasharray="6 6" />
            <circle cx="72" cy="54" r="3" fill="#ffffff" />
            <circle cx="122" cy="40" r="2.5" fill="#7dd3fc" />
            <circle cx="102" cy="118" r="3" fill="#fb7299" />
          </g>
        ) : theme === "keyboard-mod" ? (
          <g>
            <rect x="40" y="54" width="240" height="92" rx="12" fill="#e5e7eb" />
            {[0, 1, 2, 3, 4, 5, 6].map((col) => (
              <g key={col}>
                <rect x={54 + col * 30} y="68" width="24" height="22" rx="4" fill={col === 0 ? "#fb7299" : "#ffffff"} />
                <rect x={54 + col * 30} y="96" width="24" height="22" rx="4" fill={col === 6 ? "#00aeec" : "#f3f4f6"} />
              </g>
            ))}
            <rect x="94" y="124" width="132" height="14" rx="4" fill="#ffffff" />
          </g>
        ) : (
          <g>
            <circle cx="160" cy="98" r="46" fill="#fff7ed" fillOpacity="0.94" />
            <path d="M126 70L136 42L152 60M194 70L184 42L168 60" fill="#fff7ed" />
            <circle cx="144" cy="94" r="6" fill="#00aeec" />
            <circle cx="176" cy="94" r="6" fill="#00aeec" />
            <path d="M155 106L160 112L165 106" stroke="#fb7299" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>

      {tag ? (
        <span
          className="absolute top-2 left-2 px-1.5 py-0.5 text-[10.5px] font-medium"
          style={{
            borderRadius: "var(--bili-radius-xs)",
            backgroundColor: "rgba(24, 25, 28, 0.64)",
            color: "#ffffff",
          }}
        >
          {tag}
        </span>
      ) : null}

      {plays || danmakus || duration ? (
        <div
          className="bili-tabular absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-2.5 pt-6 pb-2 text-[11px] font-medium text-white"
          style={{
            background: "linear-gradient(180deg, transparent 0%, rgba(12, 13, 16, 0.82) 100%)",
          }}
        >
          <div className="flex items-center gap-2.5">
            {plays ? (
              <span className="inline-flex items-center gap-1">
                <Play size={11} fill="currentColor" aria-hidden="true" />
                <span>{plays}</span>
              </span>
            ) : null}
            {danmakus ? (
              <span className="inline-flex items-center gap-1">
                <MessageSquareText size={11} aria-hidden="true" />
                <span>{danmakus}</span>
              </span>
            ) : null}
          </div>
          {duration ? <span className="font-mono text-[10.5px]">{duration}</span> : null}
        </div>
      ) : null}
    </div>
  );
}

export type BiliIconSize = "xs" | "sm" | "md" | "lg";

const ICON_PX: Record<BiliIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
};

export function BiliIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BiliIconSize;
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

export function BiliSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`bili-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.9" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function BiliSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`bili-skeleton ${className}`}
      style={{ borderRadius: "var(--bili-radius-sm)" }}
      aria-hidden="true"
    />
  );
}

export type BiliButtonVariant = "primary" | "cyan" | "soft" | "outline" | "ghost" | "danger";

export function BiliButton({
  variant = "primary",
  size = "md",
  pill = false,
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: BiliButtonVariant;
  size?: "sm" | "md" | "lg";
  pill?: boolean;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-[12.5px] gap-1.5"
      : size === "lg"
        ? "h-10 px-5 text-[14px] gap-2"
        : "h-9 px-4 text-[13.5px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--bili-primary)",
          color: "var(--bili-primary-fg)",
          border: "1px solid transparent",
        }
      : variant === "cyan"
        ? {
            backgroundColor: "var(--bili-cyan-solid)",
            color: "var(--bili-cyan-fg)",
            border: "1px solid transparent",
          }
        : variant === "soft"
          ? {
              backgroundColor: "var(--bili-primary-soft)",
              color: "var(--bili-primary-text)",
              border: "1px solid var(--bili-primary-border)",
            }
          : variant === "outline"
            ? {
                backgroundColor: "var(--bili-bg-card)",
                color: "var(--bili-ink)",
                border: "1px solid var(--bili-border)",
              }
            : variant === "danger"
              ? {
                  backgroundColor: "var(--bili-danger-soft)",
                  color: "var(--bili-danger-ink)",
                  border: "1px solid var(--bili-border-danger)",
                }
              : {
                  backgroundColor: "transparent",
                  color: "var(--bili-ink-secondary)",
                  border: "1px solid transparent",
                };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`bili-control inline-flex items-center justify-center font-medium select-none focus-visible:outline-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:opacity-90"
      } ${className}`}
      style={{
        fontFamily: "var(--bili-font-sans)",
        borderRadius: pill ? "var(--bili-radius-pill)" : "var(--bili-radius-sm)",
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {loading ? <BiliSpinner size={size === "sm" ? 13 : 14} /> : null}
      {children}
    </button>
  );
}

/**
 * Iconic Bilibili 6px-radius channel partition pill (#f6f7f8 light / #282a2e dark).
 */
export function BiliChannelChip({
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
      className="bili-control cursor-pointer px-3 py-1.5 text-[13px] font-medium focus-visible:outline-none"
      style={{
        fontFamily: "var(--bili-font-sans)",
        borderRadius: "var(--bili-radius-sm)",
        backgroundColor: active ? "var(--bili-primary-soft)" : "var(--bili-bg-pill)",
        color: active ? "var(--bili-primary-text)" : "var(--bili-ink-muted)",
        border: `1px solid ${active ? "var(--bili-primary-border)" : "var(--bili-border-subtle)"}`,
      }}
    >
      {children}
    </button>
  );
}

/**
 * Signature Bilibili "一键三连" (Like / Coin / Star + Triple Combo) action bar.
 */
export function BiliSanlianBar({
  liked,
  coined,
  starred,
  likeCount,
  coinCount,
  starCount,
  onLike,
  onCoin,
  onStar,
  onTriple,
  locale = "zh",
}: {
  liked: boolean;
  coined: boolean;
  starred: boolean;
  likeCount: number;
  coinCount: number;
  starCount: number;
  onLike: () => void;
  onCoin: () => void;
  onStar: () => void;
  onTriple: () => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const allLit = liked && coined && starred;
  const fmt = (n: number) => (n >= 10000 ? `${(n / 10000).toFixed(1)}万` : n.toLocaleString());

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3 sm:gap-5">
        <button
          type="button"
          aria-pressed={liked}
          onClick={onLike}
          className="bili-control inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-medium focus-visible:outline-none"
          style={{ color: liked ? "var(--bili-primary-text)" : "var(--bili-ink-secondary)" }}
        >
          <span
            className={liked ? "bili-sanlian-pop inline-flex" : "inline-flex"}
            style={{ color: liked ? "var(--bili-pink)" : undefined }}
          >
            <ThumbsUp size={18} strokeWidth={1.8} fill={liked ? "currentColor" : "none"} aria-hidden="true" />
          </span>
          <span className="bili-tabular">{fmt(likeCount)}</span>
        </button>

        <button
          type="button"
          aria-pressed={coined}
          onClick={onCoin}
          className="bili-control inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-medium focus-visible:outline-none"
          style={{ color: coined ? "var(--bili-coin-ink)" : "var(--bili-ink-secondary)" }}
        >
          <span
            className={coined ? "bili-sanlian-pop inline-flex" : "inline-flex"}
            style={{ color: coined ? "var(--bili-coin)" : undefined }}
          >
            <Coins size={18} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="bili-tabular">{fmt(coinCount)}</span>
        </button>

        <button
          type="button"
          aria-pressed={starred}
          onClick={onStar}
          className="bili-control inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-medium focus-visible:outline-none"
          style={{ color: starred ? "var(--bili-cyan-ink)" : "var(--bili-ink-secondary)" }}
        >
          <span
            className={starred ? "bili-sanlian-pop inline-flex" : "inline-flex"}
            style={{ color: starred ? "var(--bili-cyan)" : undefined }}
          >
            <Star size={18} strokeWidth={1.8} fill={starred ? "currentColor" : "none"} aria-hidden="true" />
          </span>
          <span className="bili-tabular">{fmt(starCount)}</span>
        </button>
      </div>

      <BiliButton variant={allLit ? "soft" : "primary"} size="sm" pill onClick={onTriple}>
        <BiliIcon icon={Sparkles} size="xs" />
        <span>
          {allLit
            ? isZh
              ? "已三连支持"
              : "Triple Combo!"
            : isZh
              ? "一键三连"
              : "Triple Combo"}
        </span>
      </BiliButton>
    </div>
  );
}

export function BiliTextField({
  id,
  label,
  hint,
  error,
  prefix,
  suffix,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}) {
  const hasError = Boolean(error);
  const describedBy = hasError ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label htmlFor={id} className="block text-[13px] font-medium" style={{ color: "var(--bili-ink)" }}>
          {label}
        </label>
      ) : null}
      <div
        className={`bili-ring flex items-center gap-2 px-3 ${hasError ? "bili-input-error" : ""}`}
        style={{
          borderRadius: "var(--bili-radius-sm)",
          backgroundColor: "var(--bili-bg-pill)",
          border: `1px solid ${hasError ? "var(--bili-danger)" : "var(--bili-border)"}`,
        }}
      >
        {prefix ? (
          <span className="shrink-0 text-[13px] font-medium" style={{ color: "var(--bili-ink)" }}>
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={`h-9 min-w-0 flex-1 bg-transparent text-[13.5px] focus:outline-none ${className}`}
          style={{
            fontFamily: "var(--bili-font-sans)",
            color: "var(--bili-ink)",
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
          style={{ color: "var(--bili-danger-ink)" }}
        >
          <BiliIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px]" style={{ color: "var(--bili-ink-muted)" }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type BiliBadgeTone = "neutral" | "pink" | "cyan" | "coin" | "success" | "danger";

export function BiliBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: BiliBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "pink"
      ? {
          backgroundColor: "var(--bili-primary-soft)",
          color: "var(--bili-primary-text)",
          border: "1px solid var(--bili-primary-border)",
        }
      : tone === "cyan"
        ? {
            backgroundColor: "var(--bili-cyan-soft)",
            color: "var(--bili-cyan-ink)",
            border: "1px solid var(--bili-cyan-border)",
          }
        : tone === "coin"
          ? {
              backgroundColor: "var(--bili-coin-soft)",
              color: "var(--bili-coin-ink)",
              border: "1px solid transparent",
            }
          : tone === "success"
            ? {
                backgroundColor: "var(--bili-success-soft)",
                color: "var(--bili-success-ink)",
                border: "1px solid transparent",
              }
            : tone === "danger"
              ? {
                  backgroundColor: "var(--bili-danger-soft)",
                  color: "var(--bili-danger-ink)",
                  border: "1px solid var(--bili-border-danger)",
                }
              : {
                  backgroundColor: "var(--bili-bg-pill)",
                  color: "var(--bili-ink-muted)",
                  border: "1px solid var(--bili-border)",
                };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11.5px] font-medium ${className}`}
      style={{
        borderRadius: "var(--bili-radius-xs)",
        ...toneStyle,
      }}
    >
      {children}
    </span>
  );
}

export function BiliSwitch({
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
        <div className="text-[13.5px] font-medium" style={{ color: "var(--bili-ink)" }}>
          {label}
        </div>
        {description ? (
          <div className="text-[12.5px] leading-[1.5]" style={{ color: "var(--bili-ink-muted)" }}>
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
        className={`bili-control relative mt-0.5 inline-flex h-6 w-10 shrink-0 items-center p-0.5 focus-visible:outline-none ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
        style={{
          borderRadius: "var(--bili-radius-pill)",
          backgroundColor: checked ? "var(--bili-cyan)" : "var(--bili-border-strong)",
        }}
      >
        <span
          className="block h-5 w-5 transition-transform duration-150"
          style={{
            borderRadius: "var(--bili-radius-pill)",
            backgroundColor: "#ffffff",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function BiliCard({
  className = "",
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`p-5 ${className}`}
      style={{
        backgroundColor: "var(--bili-bg-card)",
        border: "1px solid var(--bili-border)",
        borderRadius: "var(--bili-radius-lg)",
        boxShadow: "var(--bili-shadow-card)",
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
export default function BilibiliPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState("anime");
  const [liked, setLiked] = React.useState(true);
  const [coined, setCoined] = React.useState(false);
  const [starred, setStarred] = React.useState(true);
  const [uploading, setUploading] = React.useState(false);
  const [smartMask, setSmartMask] = React.useState(true);
  const [phone, setPhone] = React.useState("18610");
  const [dmText, setDmText] = React.useState(isZh ? "前方高能预警！！" : "Epic moment incoming!");

  const phoneErr =
    phone.length > 0 && phone.length < 11
      ? isZh
        ? "请输入完整的 11 位手机号"
        : "Enter a complete 11-digit phone number"
      : undefined;

  const triggerTriple = () => {
    const next = !(liked && coined && starred);
    setLiked(next);
    setCoined(next);
    setStarred(next);
  };

  return (
    <div
      className="min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--bili-bg-canvas)",
        color: "var(--bili-ink)",
        fontFamily: "var(--bili-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
          style={{ borderColor: "var(--bili-border)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-11 w-11 items-center justify-center border"
              style={{
                borderRadius: "var(--bili-radius-md)",
                backgroundColor: "var(--bili-bg-card)",
                borderColor: "var(--bili-border)",
              }}
            >
              <BiliScreenMark className="h-7 w-7" />
            </div>
            <div>
              <h1
                className="text-[20px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--bili-font-display)" }}
              >
                {isZh ? "Bilibili 核心设计原语" : "Bilibili Core Primitives"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--bili-ink-muted)" }}>
                {isZh
                  ? "哔哩粉与晴空青双色体系、6px 分区标签、16:10 封面卡与一键三连互动原语"
                  : "Pink-cyan dual palette, 6px partition chips, 16:10 video cards, and triple-combo controls"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <BiliBadge tone="pink">Bili Pink #FB7299</BiliBadge>
            <BiliBadge tone="cyan">Bili Cyan #00AEEC</BiliBadge>
            <BiliBadge tone="coin">
              <BiliIcon icon={Flame} size="xs" />
              <span>1080P60</span>
            </BiliBadge>
          </div>
        </header>

        <section className="space-y-3">
          <h2 className="text-[14px] font-semibold">
            {isZh ? "中性表面与粉青双色阶梯" : "Neutral Surface & Dual Pink-Cyan Scale"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: "Canvas", cssVar: "--bili-bg", hex: "#F1F2F3 / #17181A" },
              { name: "Card", cssVar: "--bili-bg-card", hex: "#FFFFFF / #1F2023" },
              { name: "6px Pill", cssVar: "--bili-bg-pill", hex: "#F6F7F8 / #282A2E" },
              { name: "Primary Pink", cssVar: "--bili-primary", hex: "#E04A77 / #FB7299" },
              { name: "Bili Cyan", cssVar: "--bili-cyan", hex: "#00AEEC" },
              { name: "Ink", cssVar: "--bili-ink", hex: "#18191C / #F1F2F3" },
            ].map((item) => (
              <div
                key={item.name}
                className="overflow-hidden border"
                style={{
                  borderColor: "var(--bili-border)",
                  borderRadius: "var(--bili-radius-md)",
                  backgroundColor: "var(--bili-bg-card)",
                }}
              >
                <div className="h-14 w-full" style={{ backgroundColor: `var(${item.cssVar})` }} />
                <div className="space-y-0.5 p-2.5">
                  <div className="text-[12px] font-medium">{item.name}</div>
                  <div className="bili-tabular font-mono text-[10.5px]" style={{ color: "var(--bili-ink-muted)" }}>
                    {item.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-2">
          <BiliCard className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold">
                {isZh ? "6px 分区标签与双色操作按钮" : "6px Partition Chips & Dual Buttons"}
              </h2>
              <BiliBadge tone="cyan">6px Radius</BiliBadge>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {BILI_CHANNELS.map((ch) => (
                <BiliChannelChip
                  key={ch.id}
                  active={channel === ch.id}
                  onClick={() => setChannel(ch.id)}
                >
                  {isZh ? ch.zh : ch.en}
                </BiliChannelChip>
              ))}
            </div>

            <div
              className="flex flex-wrap items-center gap-2 border-t pt-4"
              style={{ borderColor: "var(--bili-border)" }}
            >
              <BiliButton
                variant="primary"
                loading={uploading}
                onClick={() => {
                  setUploading(true);
                  window.setTimeout(() => setUploading(false), 950);
                }}
              >
                {isZh ? "投稿" : "Upload"}
              </BiliButton>
              <BiliButton variant="cyan">{isZh ? "发送弹幕" : "Send Danmaku"}</BiliButton>
              <BiliButton variant="soft">{isZh ? "+ 关注 UP" : "+ Follow"}</BiliButton>
              <BiliButton variant="outline">{isZh ? "稍后再看" : "Watch Later"}</BiliButton>
              <BiliButton variant="danger" size="sm">
                {isZh ? "退回" : "Reject"}
              </BiliButton>
              <BiliButton variant="primary" disabled size="sm">
                {isZh ? "禁用" : "Disabled"}
              </BiliButton>
            </div>
          </BiliCard>

          <BiliCard className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold">
                {isZh ? "16:10 封面卡与一键三连" : "16:10 Video Card & Triple Combo"}
              </h2>
              <BiliBadge tone="pink">
                <BiliIcon icon={Tv} size="xs" />
                <span>BV1xK421B7pQ</span>
              </BiliBadge>
            </div>

            <div className="grid items-center gap-4 sm:grid-cols-[190px_1fr]">
              <div className="overflow-hidden" style={{ borderRadius: "var(--bili-radius-md)" }}>
                <BiliThumbArt
                  theme="gpu-lab"
                  plays="42.6万"
                  danmakus="3812"
                  duration="14:28"
                  tag={isZh ? "硬核科技" : "Hardware"}
                />
              </div>
              <div className="space-y-2">
                <div className="line-clamp-2 text-[14px] font-medium leading-[1.45]">
                  {isZh
                    ? "【硬核拆解】从零手搓一块 RISC-V 掌上示波器，开源原理图全公开！"
                    : "Building a Pocket RISC-V Oscilloscope from Scratch"}
                </div>
                <div className="flex items-center gap-1.5 text-[12px]" style={{ color: "var(--bili-ink-muted)" }}>
                  <span
                    className="px-1 text-[10px] font-semibold"
                    style={{
                      borderRadius: "var(--bili-radius-xs)",
                      border: "1px solid var(--bili-border-strong)",
                    }}
                  >
                    UP
                  </span>
                  <span>极客工坊老陈 · 11-22</span>
                </div>
              </div>
            </div>

            <div className="border-t pt-3.5" style={{ borderColor: "var(--bili-border)" }}>
              <BiliSanlianBar
                locale={locale}
                liked={liked}
                coined={coined}
                starred={starred}
                likeCount={48200 + (liked ? 1 : 0)}
                coinCount={21400 + (coined ? 2 : 0)}
                starCount={34900 + (starred ? 1 : 0)}
                onLike={() => setLiked((v) => !v)}
                onCoin={() => setCoined((v) => !v)}
                onStar={() => setStarred((v) => !v)}
                onTriple={triggerTriple}
              />
            </div>
          </BiliCard>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <BiliCard className="space-y-4">
            <h2 className="text-[14px] font-semibold">
              {isZh ? "登录校验与弹幕输入框" : "Validated Inputs & Danmaku Field"}
            </h2>
            <BiliTextField
              id="bili-prim-phone"
              prefix="+86"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              label={isZh ? "短信登录手机号（实时校验）" : "Mobile SMS Login (Live Check)"}
              placeholder={isZh ? "请输入手机号" : "Enter phone number"}
              error={phoneErr}
              suffix={
                <span className="text-[12.5px] font-medium" style={{ color: "var(--bili-cyan-ink)" }}>
                  {isZh ? "获取验证码" : "Send SMS"}
                </span>
              }
            />
            <BiliTextField
              id="bili-prim-dm"
              value={dmText}
              onChange={(e) => setDmText(e.target.value)}
              label={isZh ? "弹幕发射框" : "Danmaku Composer"}
              hint={isZh ? "支持回车快捷发送，焦点呈现晴空青光环" : "Press Enter to launch into the live stream"}
              suffix={<BiliIcon icon={Check} size="xs" className="opacity-70" />}
            />
          </BiliCard>

          <BiliCard className="space-y-4">
            <h2 className="text-[14px] font-semibold">
              {isZh ? "弹幕护眼开关与加载骨架" : "Danmaku Shield & Video Skeleton"}
            </h2>
            <BiliSwitch
              checked={smartMask}
              onChange={setSmartMask}
              label={isZh ? "开启智能防挡字幕与人像" : "Smart Subtitle & Subject Mask"}
              description={
                isZh
                  ? "滚动弹幕遇到画面主体与字幕区域时自动淡出绕行"
                  : "Automatically masks scrolling danmaku behind foreground subjects and captions"
              }
            />
            <div className="space-y-2 border-t pt-3.5" style={{ borderColor: "var(--bili-border)" }}>
              <div className="text-[12px]" style={{ color: "var(--bili-ink-muted)" }}>
                {isZh ? "16:10 推荐流骨架占位" : "16:10 Video Grid Skeleton"}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <BiliSkeleton className="aspect-[16/10] w-full" />
                  <BiliSkeleton className="h-3.5 w-5/6" />
                </div>
                <div className="space-y-2">
                  <BiliSkeleton className="aspect-[16/10] w-full" />
                  <BiliSkeleton className="h-3.5 w-3/4" />
                </div>
              </div>
            </div>
          </BiliCard>
        </div>
      </div>
    </div>
  );
}
