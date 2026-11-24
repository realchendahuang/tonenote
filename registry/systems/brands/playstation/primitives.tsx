import {
  AlertCircle,
  BatteryCharging,
  Bell,
  Check,
  Gamepad2,
  Headphones,
  Home,
  Layers,
  Mic,
  Music,
  Play,
  Power,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Trophy,
  Users,
  Volume2,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room AegisPlay Hub geometric shield-crest emblem (zero PlayStation trademarks).
 */
export function AegisPlayMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="10" fill="var(--psx-cobalt)" />
      <path
        d="M16 6.5L24.5 10.5V16.8C24.5 21.4 20.9 24.7 16 26C11.1 24.7 7.5 21.4 7.5 16.8V10.5L16 6.5Z"
        stroke="var(--psx-ink-on-cobalt)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M13.5 12.8L19.8 16L13.5 19.2V12.8Z" fill="var(--psx-ink-on-cobalt)" />
    </svg>
  );
}

export type ConsoleIconSize = "xs" | "sm" | "md" | "lg";

const CONSOLE_ICON_SPECS: Record<ConsoleIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.9 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function ConsoleIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: ConsoleIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CONSOLE_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export type ConsoleGameArtId =
  | "starfall"
  | "neondrift"
  | "valkyrie"
  | "citadel"
  | "kurogane"
  | "solstice";

export interface ConsoleGameTitle {
  id: ConsoleGameArtId;
  title: { zh: string; en: string };
  studio: string;
  genre: { zh: string; en: string };
  chapter: { zh: string; en: string };
  specs: string;
  playtimeHrs: number;
  sizeGb: number;
  installed: boolean;
  cloudReady: boolean;
  plusCatalog: boolean;
  storePriceUsd: number;
  discountPct?: number;
  accentHex: string;
  secondaryHex: string;
  progressPct: number;
  trophies: { platinum: number; gold: number; silver: number; bronze: number };
  activities: {
    id: string;
    title: { zh: string; en: string };
    eta: { zh: string; en: string };
    pct: number;
    reward: "bronze" | "silver" | "gold" | "platinum";
    hint: { zh: string; en: string };
  }[];
}

export const CONSOLE_GAMES: ConsoleGameTitle[] = [
  {
    id: "starfall",
    title: { zh: "星坠奥德赛", en: "Starfall Odyssey" },
    studio: "SOLARIS INTERACTIVE",
    genre: { zh: "动作冒险 · 电影叙事", en: "Action Adventure · Cinematic" },
    chapter: { zh: "第 7 章 · 轨道静海", en: "Ch. 07 · Orbital Meridian" },
    specs: "4K · 60 FPS · HDR10",
    playtimeHrs: 46.5,
    sizeGb: 68.4,
    installed: true,
    cloudReady: true,
    plusCatalog: true,
    storePriceUsd: 69.99,
    discountPct: 35,
    accentHex: "#0070d1",
    secondaryHex: "#7dd3fc",
    progressPct: 84,
    trophies: { platinum: 1, gold: 6, silver: 14, bronze: 28 },
    activities: [
      {
        id: "act-1",
        title: { zh: "继续主线：穿越折射环", en: "Resume Story: Cross the Refraction Ring" },
        eta: { zh: "约 18 分钟", en: "~18 min" },
        pct: 72,
        reward: "gold",
        hint: {
          zh: "使用引力钩索连续牵引三枚悬浮棱镜，避开脉冲风切变后可直达观星塔顶层。",
          en: "Chain three orbital prism grapples between solar pulse intervals to reach the observatory deck cleanly.",
        },
      },
      {
        id: "act-2",
        title: { zh: "无伤击败星港守卫", en: "Flawless Clear: Starport Warden" },
        eta: { zh: "约 9 分钟", en: "~9 min" },
        pct: 40,
        reward: "platinum",
        hint: {
          zh: "第二阶段护盾蓄力时使用自适应扳机半压蓄能弹可立即打断其震荡波。",
          en: "Half-pull the adaptive trigger during phase-two shield charge to stagger the Warden before the shockwave.",
        },
      },
    ],
  },
  {
    id: "neondrift",
    title: { zh: "极速蓝湾 GT", en: "Cobalt Drift GT" },
    studio: "APEX TELEMETRY LABS",
    genre: { zh: "拟真竞速 · 120Hz", en: "Sim Racing · 120Hz VRR" },
    chapter: { zh: "雨夜筑波环道计时赛", en: "Rainstorm Circuit Time Trial" },
    specs: "4K · 120 FPS · VRR",
    playtimeHrs: 82.0,
    sizeGb: 94.2,
    installed: true,
    cloudReady: false,
    plusCatalog: false,
    storePriceUsd: 59.99,
    discountPct: 25,
    accentHex: "#0ea5e9",
    secondaryHex: "#38bdf8",
    progressPct: 96,
    trophies: { platinum: 1, gold: 8, silver: 19, bronze: 34 },
    activities: [
      {
        id: "act-3",
        title: { zh: "大师级湿地圈速挑战", en: "Master Wet-Track Lap Trial" },
        eta: { zh: "约 6 分钟", en: "~6 min" },
        pct: 90,
        reward: "gold",
        hint: {
          zh: "4 号发夹弯切换雨胎中档并将刹车平衡前移 +2，可稳定压缩 0.42 秒单圈成绩。",
          en: "Shift brake bias +2 forward into Hairpin 4 on intermediate wets to shave 0.42s off sector two.",
        },
      },
      {
        id: "act-4",
        title: { zh: "车库调校：GT3 空气套件", en: "Garage Setup: GT3 Aero Package" },
        eta: { zh: "约 4 分钟", en: "~4 min" },
        pct: 100,
        reward: "silver",
        hint: {
          zh: "将尾翼下压力调至 340 并降低后悬架硬度，可显著提升高速 S 弯稳定性。",
          en: "Set rear downforce to 340 with softer rear dampers to keep the tail planted through the S-curves.",
        },
      },
    ],
  },
  {
    id: "kurogane",
    title: { zh: "绯月浪人传", en: "Crimson Ronin" },
    studio: "KAZE STUDIO KYOTO",
    genre: { zh: "武士动作 · 开放世界", en: "Samurai Action · Open World" },
    chapter: { zh: "红枫山道 · 雾中决斗", en: "Maple Pass · Duel in the Mist" },
    specs: "4K · 60 FPS · RTGI",
    playtimeHrs: 38.4,
    sizeGb: 71.5,
    installed: true,
    cloudReady: true,
    plusCatalog: true,
    storePriceUsd: 69.99,
    discountPct: 40,
    accentHex: "#d53b00",
    secondaryHex: "#ff9c73",
    progressPct: 68,
    trophies: { platinum: 0, gold: 4, silver: 11, bronze: 26 },
    activities: [
      {
        id: "act-k1",
        title: { zh: "决斗：雾影剑豪无格挡通关", en: "Duel: Defeat Mist Blade Master" },
        eta: { zh: "约 11 分钟", en: "~11 min" },
        pct: 60,
        reward: "gold",
        hint: {
          zh: "观察刀鞘蓝光闪烁瞬间触发完美弹反，连续两次即可击碎架势条。",
          en: "Watch for the cobalt glint on the scabbard—two consecutive perfect parries shatter posture completely.",
        },
      },
      {
        id: "act-k2",
        title: { zh: "收集六处古寺风铃铭文", en: "Collect 6 Shrine Wind-Chime Inscriptions" },
        eta: { zh: "约 14 分钟", en: "~14 min" },
        pct: 83,
        reward: "silver",
        hint: {
          zh: "跟随 3D 空间风铃声方位前往竹林瀑布后方的隐藏石龛。",
          en: "Follow the Tempest 3D directional chime audio to the hidden alcove behind the bamboo waterfall.",
        },
      },
    ],
  },
  {
    id: "valkyrie",
    title: { zh: "女武神协议", en: "Valkyrie Protocol" },
    studio: "NORTHSTAR FOUNDRY",
    genre: { zh: "战术科幻 · 四人小队", en: "Tactical Sci-Fi · 4P Co-op" },
    chapter: { zh: "北极阵列突袭行动", en: "Arctic Array Extraction" },
    specs: "4K · 60 FPS · 3D Audio",
    playtimeHrs: 24.3,
    sizeGb: 52.8,
    installed: true,
    cloudReady: true,
    plusCatalog: true,
    storePriceUsd: 49.99,
    accentHex: "#2563eb",
    secondaryHex: "#93c5fd",
    progressPct: 58,
    trophies: { platinum: 0, gold: 2, silver: 9, bronze: 21 },
    activities: [
      {
        id: "act-5",
        title: { zh: "四人小队速通：极地前哨", en: "4-Player Raid: Polar Outpost" },
        eta: { zh: "约 22 分钟", en: "~22 min" },
        pct: 50,
        reward: "silver",
        hint: {
          zh: "由支援位先投掷 EMP 阻断扫描塔，突击位从东侧冰裂管道潜入可节省 4 分钟。",
          en: "Have Support disable the scan pylon with EMP while Vanguard breaches the eastern ice conduit.",
        },
      },
      {
        id: "act-6",
        title: { zh: "解锁脉冲步枪全配件", en: "Unlock Pulse Rifle Telemetry" },
        eta: { zh: "约 12 分钟", en: "~12 min" },
        pct: 65,
        reward: "bronze",
        hint: {
          zh: "完成 3 场极地撤离任务并在 50 米外命中弱点即可解锁光学稳定枪口。",
          en: "Complete 3 Arctic extractions with weak-spot precision shots past 50m to unlock the stabilizer muzzle.",
        },
      },
    ],
  },
  {
    id: "citadel",
    title: { zh: "穹顶回响", en: "Citadel Echoes" },
    studio: "AURELIA WORKS",
    genre: { zh: "奇幻 RPG · 开放世界", en: "Fantasy RPG · Open World" },
    chapter: { zh: "云端石桥古遗址", en: "Cloudbridge Ancient Spire" },
    specs: "4K · Ray Tracing",
    playtimeHrs: 15.8,
    sizeGb: 78.6,
    installed: false,
    cloudReady: true,
    plusCatalog: true,
    storePriceUsd: 69.99,
    discountPct: 20,
    accentHex: "#6366f1",
    secondaryHex: "#fde047",
    progressPct: 32,
    trophies: { platinum: 0, gold: 1, silver: 5, bronze: 14 },
    activities: [
      {
        id: "act-7",
        title: { zh: "云端串流试玩：序章塔楼", en: "Cloud Stream: Prologue Tower" },
        eta: { zh: "约 15 分钟", en: "~15 min" },
        pct: 32,
        reward: "bronze",
        hint: {
          zh: "在塔顶钟楼点燃两座星光火盆后，隐藏悬浮阶梯将在 5 秒内显现。",
          en: "Ignite both astral braziers at the bell tower to materialize the suspended stone bridge.",
        },
      },
    ],
  },
  {
    id: "solstice",
    title: { zh: "深渊微光", en: "Abyssal Solstice" },
    studio: "PELAGIC INTERACTIVE",
    genre: { zh: "深海探索 · 独立佳作", en: "Deep-Sea Exploration · Indie" },
    chapter: { zh: "马里亚纳热泉回廊", en: "Thermal Vent Sanctuary" },
    specs: "4K · 120 FPS · HDR",
    playtimeHrs: 11.2,
    sizeGb: 18.4,
    installed: false,
    cloudReady: true,
    plusCatalog: false,
    storePriceUsd: 29.99,
    discountPct: 50,
    accentHex: "#0891b2",
    secondaryHex: "#34d399",
    progressPct: 45,
    trophies: { platinum: 0, gold: 2, silver: 7, bronze: 12 },
    activities: [
      {
        id: "act-8",
        title: { zh: "声呐测绘：荧光珊瑚穹顶", en: "Sonar Survey: Bioluminescent Reef" },
        eta: { zh: "约 10 分钟", en: "~10 min" },
        pct: 45,
        reward: "silver",
        hint: {
          zh: "关闭潜水器主探照灯并低频发射声呐，可吸引发光水母群开启深层通道。",
          en: "Cut main floodlights and pulse low-frequency sonar to lure the reef swarm into opening the vault.",
        },
      },
    ],
  },
];

/**
 * Original clean-room atmospheric vector key art for every PS5 game tile & full-bleed hero backdrop.
 */
export function ConsoleGameArt({
  artId,
  variant = "tile",
  className = "",
}: {
  artId: ConsoleGameArtId;
  variant?: "tile" | "backdrop";
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  const vb = variant === "backdrop" ? "0 0 800 360" : "0 0 120 120";

  if (artId === "starfall") {
    return (
      <svg
        viewBox={vb}
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`sf-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#04122b" />
            <stop offset="52%" stopColor="#00439c" />
            <stop offset="100%" stopColor="#07101f" />
          </linearGradient>
          <radialGradient id={`sf-sun-${uid}`} cx="68%" cy="38%" r="42%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#0070d1" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0070d1" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#sf-bg-${uid})`} />
        <rect width="100%" height="100%" fill={`url(#sf-sun-${uid})`} />
        {variant === "backdrop" ? (
          <>
            <circle
              cx="575"
              cy="145"
              r="76"
              fill="#0b2447"
              stroke="#7dd3fc"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <ellipse
              cx="575"
              cy="148"
              rx="168"
              ry="38"
              transform="rotate(-18 575 148)"
              fill="none"
              stroke="#e0f2fe"
              strokeOpacity="0.82"
              strokeWidth="2.4"
            />
            <ellipse
              cx="575"
              cy="148"
              rx="212"
              ry="52"
              transform="rotate(-18 575 148)"
              fill="none"
              stroke="#7cc4ff"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <path
              d="M0 320 L180 250 L360 285 L590 218 L800 268 L800 360 L0 360 Z"
              fill="#060b16"
              fillOpacity="0.86"
            />
            <circle cx="140" cy="70" r="2" fill="#e0f2fe" />
            <circle cx="290" cy="48" r="1.5" fill="#7dd3fc" />
            <circle cx="440" cy="92" r="2.2" fill="#ffffff" />
            <circle cx="712" cy="78" r="2" fill="#bae6fd" />
          </>
        ) : (
          <>
            <circle cx="62" cy="58" r="24" fill="#0b2447" stroke="#7dd3fc" strokeWidth="1.4" />
            <ellipse
              cx="62"
              cy="59"
              rx="46"
              ry="13"
              transform="rotate(-22 62 59)"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeOpacity="0.9"
            />
            <circle cx="62" cy="58" r="12" fill="#bae6fd" fillOpacity="0.85" />
            <path d="M0 102 L44 82 L82 94 L120 76 L120 120 L0 120 Z" fill="#060b16" />
          </>
        )}
      </svg>
    );
  }

  if (artId === "neondrift") {
    return (
      <svg
        viewBox={vb}
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`nd-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#071324" />
            <stop offset="55%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#050a14" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#nd-bg-${uid})`} />
        {variant === "backdrop" ? (
          <>
            <path d="M40 360 L340 165 L490 165 L780 360 Z" fill="#09111f" />
            <path d="M120 360 L368 176" stroke="#38bdf8" strokeWidth="3.5" strokeOpacity="0.85" />
            <path d="M690 360 L465 176" stroke="#ff5c39" strokeWidth="3.5" strokeOpacity="0.85" />
            <path
              d="M416 176 L416 360"
              stroke="#e0f2fe"
              strokeDasharray="14 14"
              strokeWidth="2.5"
              strokeOpacity="0.45"
            />
            <ellipse cx="620" cy="110" rx="180" ry="44" fill="#38bdf8" fillOpacity="0.18" />
            <path d="M0 168 H800" stroke="#7dd3fc" strokeOpacity="0.25" strokeWidth="1.5" />
          </>
        ) : (
          <>
            <path d="M10 120 L48 54 L72 54 L112 120 Z" fill="#08101c" />
            <path d="M22 120 L52 58" stroke="#38bdf8" strokeWidth="3" />
            <path d="M98 120 L68 58" stroke="#ff5c39" strokeWidth="3" />
            <path
              d="M60 62 L60 116"
              stroke="#ffffff"
              strokeDasharray="6 6"
              strokeWidth="2"
              strokeOpacity="0.6"
            />
            <circle cx="60" cy="36" r="14" fill="#38bdf8" fillOpacity="0.35" />
          </>
        )}
      </svg>
    );
  }

  if (artId === "kurogane") {
    return (
      <svg
        viewBox={vb}
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`kg-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b0b0e" />
            <stop offset="55%" stopColor="#4c1512" />
            <stop offset="100%" stopColor="#0a090d" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#kg-bg-${uid})`} />
        {variant === "backdrop" ? (
          <>
            <circle cx="590" cy="135" r="88" fill="#d53b00" fillOpacity="0.88" />
            <circle cx="590" cy="135" r="120" fill="#ff9c73" fillOpacity="0.16" />
            <path
              d="M0 310 L170 215 L310 275 L510 175 L675 260 L800 208 L800 360 L0 360 Z"
              fill="#0c080b"
            />
            <path d="M480 288 L640 128" stroke="#ffe066" strokeWidth="2.5" strokeOpacity="0.7" />
          </>
        ) : (
          <>
            <circle cx="60" cy="48" r="26" fill="#d53b00" />
            <path d="M0 104 L34 66 L58 88 L88 54 L120 96 L120 120 L0 120 Z" fill="#0b080a" />
            <path d="M36 92 L92 34" stroke="#ffce21" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}
      </svg>
    );
  }

  if (artId === "valkyrie") {
    return (
      <svg
        viewBox={vb}
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`vk-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b152b" />
            <stop offset="60%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#070c17" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#vk-bg-${uid})`} />
        {variant === "backdrop" ? (
          <>
            <polygon
              points="560,65 655,215 465,215"
              fill="none"
              stroke="#93c5fd"
              strokeWidth="2"
              strokeOpacity="0.65"
            />
            <polygon points="560,96 626,202 494,202" fill="#60a5fa" fillOpacity="0.22" />
            <path d="M0 295 L230 235 L430 278 L630 205 L800 250 L800 360 L0 360 Z" fill="#070d19" />
            <line
              x1="420"
              y1="150"
              x2="720"
              y2="150"
              stroke="#bfdbfe"
              strokeOpacity="0.3"
              strokeDasharray="6 6"
            />
          </>
        ) : (
          <>
            <polygon points="60,22 96,86 24,86" fill="none" stroke="#93c5fd" strokeWidth="2.5" />
            <polygon points="60,38 82,78 38,78" fill="#60a5fa" fillOpacity="0.4" />
            <path d="M0 102 L48 86 L120 96 L120 120 L0 120 Z" fill="#060c18" />
          </>
        )}
      </svg>
    );
  }

  if (artId === "citadel") {
    return (
      <svg
        viewBox={vb}
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`ct-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#151033" />
            <stop offset="55%" stopColor="#3730a3" />
            <stop offset="100%" stopColor="#090a18" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#ct-bg-${uid})`} />
        {variant === "backdrop" ? (
          <>
            <circle cx="585" cy="140" r="64" fill="#ffce21" fillOpacity="0.24" />
            <path d="M555 245 L585 74 L615 245 Z" fill="#e0e7ff" fillOpacity="0.82" />
            <path d="M510 265 L540 140 L562 265 Z" fill="#a5b4fc" fillOpacity="0.48" />
            <path d="M610 265 L638 148 L664 265 Z" fill="#a5b4fc" fillOpacity="0.48" />
            <path d="M0 285 Q400 220 800 295 L800 360 L0 360 Z" fill="#090a18" />
          </>
        ) : (
          <>
            <circle cx="60" cy="46" r="24" fill="#ffce21" fillOpacity="0.28" />
            <path d="M48 96 L60 22 L72 96 Z" fill="#e0e7ff" />
            <path d="M30 98 L40 52 L50 98 Z" fill="#a5b4fc" fillOpacity="0.6" />
            <path d="M70 98 L80 52 L90 98 Z" fill="#a5b4fc" fillOpacity="0.6" />
            <rect y="94" width="120" height="26" fill="#090a18" />
          </>
        )}
      </svg>
    );
  }

  return (
    <svg viewBox={vb} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`sl-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#041b24" />
          <stop offset="55%" stopColor="#0e7490" />
          <stop offset="100%" stopColor="#040d14" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#sl-bg-${uid})`} />
      {variant === "backdrop" ? (
        <>
          <circle cx="560" cy="150" r="95" fill="#34d399" fillOpacity="0.18" />
          <circle
            cx="560"
            cy="150"
            r="46"
            fill="none"
            stroke="#6ee7b7"
            strokeWidth="2"
            strokeOpacity="0.7"
          />
          <circle cx="560" cy="150" r="18" fill="#a7f3d0" fillOpacity="0.85" />
          <path d="M0 300 Q240 245 480 288 T800 264 L800 360 L0 360 Z" fill="#040d14" />
        </>
      ) : (
        <>
          <circle cx="60" cy="54" r="30" fill="#34d399" fillOpacity="0.22" />
          <circle cx="60" cy="54" r="16" fill="none" stroke="#6ee7b7" strokeWidth="2" />
          <circle cx="60" cy="54" r="7" fill="#a7f3d0" />
          <path d="M0 98 Q60 80 120 96 L120 120 L0 120 Z" fill="#040d14" />
        </>
      )}
    </svg>
  );
}

export function ConsoleSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="psx-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ConsoleSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--psx-radius-sm)" }}
      className={`psx-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type ConsoleButtonVariant = "white" | "cobalt" | "glass" | "commerce" | "ghost" | "danger";
export type ConsoleButtonSize = "sm" | "md" | "lg";

export interface ConsoleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ConsoleButtonVariant;
  size?: ConsoleButtonSize;
  loading?: boolean;
}

export function ConsoleButton({
  variant = "cobalt",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: ConsoleButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-8 px-3.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-6 text-sm gap-2"
        : "h-9 px-4.5 text-xs sm:text-[13px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "white"
      ? {
          backgroundColor: "var(--psx-cta-primary)",
          color: "var(--psx-ink-on-cta)",
          border: "1px solid transparent",
        }
      : variant === "cobalt"
        ? {
            backgroundColor: "var(--psx-cobalt)",
            color: "var(--psx-ink-on-cobalt)",
            border: "1px solid transparent",
          }
        : variant === "commerce"
          ? {
              backgroundColor: "var(--psx-commerce)",
              color: "#ffffff",
              border: "1px solid transparent",
            }
          : variant === "glass"
            ? {
                backgroundColor: "var(--psx-bg-subtle)",
                color: "var(--psx-ink)",
                border: "1px solid var(--psx-border)",
              }
            : variant === "danger"
              ? {
                  backgroundColor: "var(--psx-danger-soft)",
                  color: "var(--psx-danger-ink)",
                  border: "1px solid var(--psx-border-danger)",
                }
              : {
                  backgroundColor: "transparent",
                  color: "var(--psx-ink-secondary)",
                  border: "1px solid transparent",
                };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--psx-radius-pill)",
        fontFamily: "var(--psx-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`psx-spatial-motion psx-spatial-focus inline-flex items-center justify-center font-semibold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-110"
      } ${className}`}
      {...rest}
    >
      {loading ? <ConsoleSpinner size={14} /> : null}
      {children}
    </button>
  );
}

export function ConsoleGlassCard({
  focused = false,
  radius = "md",
  className = "",
  style,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  focused?: boolean;
  radius?: "md" | "lg";
}) {
  return (
    <div
      style={{
        border: "1px solid var(--psx-border)",
        borderRadius: radius === "lg" ? "var(--psx-radius-lg)" : "var(--psx-radius-md)",
        boxShadow: "var(--psx-shadow-card)",
        ...style,
      }}
      className={`psx-smoked-glass psx-spatial-motion ${focused ? "psx-spatial-active" : ""} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export type TrophyTier = "bronze" | "silver" | "gold" | "platinum";

export function ConsoleTrophyBadge({
  tier,
  count,
  locale = "zh",
}: {
  tier: TrophyTier;
  count?: number;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const spec: Record<TrophyTier, { color: string; bg: string; label: { zh: string; en: string } }> =
    {
      bronze: {
        color: "var(--psx-trophy-bronze)",
        bg: "var(--psx-trophy-bronze-soft)",
        label: { zh: "铜杯", en: "Bronze" },
      },
      silver: {
        color: "var(--psx-trophy-silver)",
        bg: "var(--psx-trophy-silver-soft)",
        label: { zh: "银杯", en: "Silver" },
      },
      gold: {
        color: "var(--psx-trophy-gold)",
        bg: "var(--psx-trophy-gold-soft)",
        label: { zh: "金杯", en: "Gold" },
      },
      platinum: {
        color: "var(--psx-trophy-platinum)",
        bg: "var(--psx-trophy-platinum-soft)",
        label: { zh: "白金", en: "Platinum" },
      },
    };
  const s = spec[tier];

  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.color,
        border: "1px solid var(--psx-border)",
        borderRadius: "var(--psx-radius-pill)",
      }}
      className="psx-tabular inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      <ConsoleIcon icon={Trophy} size="xs" />
      <span>{isZh ? s.label.zh : s.label.en}</span>
      {count !== undefined ? (
        <span style={{ fontFamily: "var(--psx-font-mono)" }}>{count}</span>
      ) : null}
    </span>
  );
}

/**
 * Interactive PS5 Control Center bottom dock (Home, Switcher, Alerts, Game Base, Music, Sound, Mic, Accessories, Power).
 */
export function ConsoleControlDock({
  activeId,
  onSelect,
  locale = "zh",
}: {
  activeId: string;
  onSelect: (id: string) => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const items = [
    { id: "home", icon: Home, label: isZh ? "主屏幕" : "Home" },
    { id: "switcher", icon: Layers, label: isZh ? "切换器" : "Switcher" },
    { id: "notifications", icon: Bell, label: isZh ? "通知" : "Notifications", badge: "2" },
    { id: "gamebase", icon: Users, label: isZh ? "好友小队" : "Game Base", badge: "12" },
    { id: "music", icon: Music, label: isZh ? "背景音乐" : "Music" },
    { id: "sound", icon: Volume2, label: isZh ? "3D 音频" : "Sound" },
    { id: "mic", icon: Mic, label: isZh ? "麦克风" : "Mic" },
    { id: "accessories", icon: Gamepad2, label: isZh ? "手柄配件" : "Accessories" },
    { id: "power", icon: Power, label: isZh ? "电源" : "Power" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--psx-bg-glass)",
        border: "1px solid var(--psx-border)",
        borderRadius: "var(--psx-radius-pill)",
        boxShadow: "var(--psx-shadow-card)",
      }}
      className="psx-smoked-glass inline-flex flex-wrap items-center justify-center gap-1.5 px-3 py-2"
      role="toolbar"
      aria-label={isZh ? "控制中心快捷坞" : "Control Center dock"}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            title={item.label}
            aria-label={item.label}
            aria-pressed={active}
            onClick={() => onSelect(item.id)}
            style={{
              backgroundColor: active ? "var(--psx-cta-primary)" : "transparent",
              color: active ? "var(--psx-ink-on-cta)" : "var(--psx-ink-secondary)",
            }}
            className={`psx-spatial-motion psx-spatial-focus relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full ${
              active ? "" : "hover:bg-[var(--psx-bg-subtle)] hover:text-[var(--psx-ink)]"
            }`}
          >
            <ConsoleIcon icon={item.icon} size="sm" />
            {item.badge ? (
              <span
                style={{
                  backgroundColor: "var(--psx-cobalt)",
                  color: "var(--psx-ink-on-cobalt)",
                }}
                className="psx-tabular absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 font-mono text-[9px] font-bold"
              >
                {item.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Clean-room geometric controller shortcut legend (zero PlayStation trademark button symbols).
 */
export function ConsoleLegendBar({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const bindings = [
    { glyph: "◆", label: isZh ? "确认启动" : "Confirm" },
    { glyph: "◎", label: isZh ? "返回上层" : "Back" },
    { glyph: "◀▶", label: isZh ? "切换磁贴" : "Focus Tile" },
    { glyph: "≡", label: isZh ? "控制中心" : "Control Center" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--psx-bg-glass)",
        border: "1px solid var(--psx-border)",
        borderRadius: "var(--psx-radius-pill)",
      }}
      className="psx-smoked-glass flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-2 text-[11px]"
    >
      {bindings.map((b) => (
        <span key={b.label} className="inline-flex items-center gap-1.5">
          <span
            style={{
              backgroundColor: "var(--psx-bg-subtle)",
              border: "1px solid var(--psx-border-strong)",
              color: "var(--psx-ink)",
              fontFamily: "var(--psx-font-mono)",
            }}
            className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold"
            aria-hidden="true"
          >
            {b.glyph}
          </span>
          <span style={{ color: "var(--psx-ink-secondary)" }} className="font-medium">
            {b.label}
          </span>
        </span>
      ))}
    </div>
  );
}

export interface ConsoleTextFieldProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label?: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
  trailing?: React.ReactNode;
}

export function ConsoleTextField({
  id,
  label,
  hint,
  error,
  mono = false,
  trailing,
  disabled,
  className = "",
  ...rest
}: ConsoleTextFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const hasError = Boolean(error);

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <label
          htmlFor={fieldId}
          style={{ color: "var(--psx-ink)" }}
          className="block text-xs font-semibold"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--psx-bg-subtle)",
          border: "1.5px solid var(--psx-border)",
          borderRadius: "var(--psx-radius-sm)",
        }}
        className={`psx-input-shell flex items-center gap-2 px-3 py-2.5 ${
          hasError ? "psx-input-error" : ""
        } ${disabled ? "opacity-50" : ""}`}
      >
        <input
          id={fieldId}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errId : hint ? hintId : undefined}
          style={{
            color: "var(--psx-ink)",
            fontFamily: mono ? "var(--psx-font-mono)" : "var(--psx-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-xs font-medium outline-none placeholder:text-[var(--psx-ink-muted)] disabled:cursor-not-allowed sm:text-[13px]"
          {...rest}
        />
        {trailing ? <div className="shrink-0">{trailing}</div> : null}
      </div>
      {hasError ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--psx-danger-ink)" }}
          className="flex items-start gap-1.5 text-[11px] font-medium leading-snug"
        >
          <ConsoleIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--psx-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function ConsoleSwitch({
  checked,
  onCheckedChange,
  disabled = false,
  label,
}: {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--psx-cobalt)" : "var(--psx-bg-subtle)",
        border: "1px solid var(--psx-border-strong)",
      }}
      className={`psx-spatial-motion psx-spatial-focus relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 ${
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      }`}
    >
      <span
        style={{
          backgroundColor: "#ffffff",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--psx-dur-focus) var(--psx-ease-spatial)",
        }}
        className="block h-4.5 w-4.5 rounded-full shadow-xs"
      />
    </button>
  );
}

export default function ConsolePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [focusedIdx, setFocusedIdx] = React.useState(0);
  const [dockId, setDockId] = React.useState("switcher");
  const [onlineId, setOnlineId] = React.useState("a!");
  const [spatialAudio, setSpatialAudio] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  const idInvalid = !/^[a-zA-Z0-9_-]{4,16}$/.test(onlineId);

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((r) => r + 1);
    window.setTimeout(() => setRaceOn(true), 50);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--psx-bg-canvas)",
        color: "var(--psx-ink)",
        fontFamily: "var(--psx-font-sans)",
      }}
      className="psx-cobalt-bloom min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <header
          style={{ borderBottom: "1px solid var(--psx-border)" }}
          className="flex flex-col justify-between gap-4 pb-5 sm:flex-row sm:items-end"
        >
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2">
              <AegisPlayMark className="h-7 w-7" />
              <span
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.12em]"
              >
                AEGISPLAY HUB · PS5 SPATIAL PRIMITIVES
              </span>
            </div>
            <h1
              style={{ fontFamily: "var(--psx-font-display)" }}
              className="text-2xl font-light tracking-[-0.025em] sm:text-4xl"
            >
              {isZh ? "PS5 主机空间原语实验室" : "PS5 Console Spatial Primitives"}
            </h1>
            <p
              style={{ color: "var(--psx-ink-secondary)" }}
              className="max-w-2xl text-xs sm:text-sm"
            >
              {isZh
                ? "Sony SST 轻盈排版节奏、定制方形封面磁贴与 2px 发光焦点环、PlayStation Blue (#0070d1) 氛围光、Store 交易橙 (#d53b00) 与控制中心坞。"
                : "SST-inspired light display cadence, square cover-art tiles with 2px focus halos, PlayStation Blue (#0070d1), Store Commerce Orange (#d53b00), and Control Center dock."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ConsoleTrophyBadge tier="platinum" count={4} locale={locale} />
            <span
              style={{
                backgroundColor: "var(--psx-bg-subtle)",
                border: "1px solid var(--psx-border)",
                borderRadius: "var(--psx-radius-pill)",
              }}
              className="psx-tabular inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] font-semibold"
            >
              <ConsoleIcon
                icon={BatteryCharging}
                size="xs"
                className="text-[var(--psx-positive)]"
              />
              <span>84%</span>
            </span>
          </div>
        </header>

        {/* Row 1: Bespoke Square Tiles + 2px Luminous Focus & SST Typography Scale */}
        <section className="grid gap-5 lg:grid-cols-12">
          <ConsoleGlassCard radius="lg" className="min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-base font-medium"
              >
                {isZh ? "1. 方形封面磁贴与 2px 焦点环" : "1. Square Key-Art Tiles & 2px Focus"}
              </h2>
              <span
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-ink-muted)" }}
                className="text-[10px]"
              >
                D-PAD FOCUS
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              {CONSOLE_GAMES.slice(0, 3).map((game, idx) => {
                const active = focusedIdx === idx;
                return (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => setFocusedIdx(idx)}
                    style={{
                      borderRadius: "var(--psx-radius-md)",
                      border: "1px solid var(--psx-border)",
                    }}
                    className={`psx-spatial-motion psx-spatial-focus group relative aspect-square cursor-pointer overflow-hidden text-left ${
                      active ? "psx-tile-active z-10" : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <ConsoleGameArt artId={game.id} variant="tile" className="h-full w-full" />
                    <div
                      style={{
                        background:
                          "linear-gradient(180deg, transparent 35%, rgba(8,11,18,0.88) 100%)",
                      }}
                      className="absolute inset-x-0 bottom-0 p-2"
                    >
                      <div className="truncate text-[11px] font-semibold text-white">
                        {game.title[locale]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 pt-2">
              <div style={{ color: "var(--psx-ink-muted)" }} className="text-[11px] font-semibold">
                {isZh ? "四阶奖杯与会员语义色" : "4-Tier Trophies & Plus Gold"}
              </div>
              <div className="flex flex-wrap gap-2">
                <ConsoleTrophyBadge tier="platinum" count={2} locale={locale} />
                <ConsoleTrophyBadge tier="gold" count={17} locale={locale} />
                <ConsoleTrophyBadge tier="silver" count={47} locale={locale} />
                <ConsoleTrophyBadge tier="bronze" count={97} locale={locale} />
              </div>
            </div>
          </ConsoleGlassCard>

          <ConsoleGlassCard radius="lg" className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-base font-medium"
              >
                {isZh
                  ? "2. 主机按钮族（含 Store 交易橙）与七态表单"
                  : "2. Console CTAs & 7-State Validation"}
              </h2>
              <ConsoleButton variant="glass" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <ConsoleIcon icon={Sparkles} size="xs" />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止云同步模拟"
                      : "Stop Sync"
                    : isZh
                      ? "模拟云存档同步"
                      : "Simulate Sync"}
                </span>
              </ConsoleButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <ConsoleButton variant="white" loading={simLoading}>
                <ConsoleIcon icon={Play} size="xs" />
                <span>{isZh ? "立即游玩" : "Play Game"}</span>
              </ConsoleButton>
              <ConsoleButton variant="cobalt">
                <span>{isZh ? "恢复活动" : "Resume Activity"}</span>
              </ConsoleButton>
              <ConsoleButton variant="commerce">
                <ConsoleIcon icon={ShoppingBag} size="xs" />
                <span>{isZh ? "加入购物车 $45.49" : "Add to Cart $45.49"}</span>
              </ConsoleButton>
              <ConsoleButton variant="glass">
                <span>{isZh ? "选项" : "Options"}</span>
              </ConsoleButton>
              <ConsoleButton variant="danger">
                <span>{isZh ? "卸载" : "Delete"}</span>
              </ConsoleButton>
              <ConsoleButton variant="cobalt" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </ConsoleButton>
            </div>

            <div className="grid gap-4 pt-1 sm:grid-cols-2">
              <ConsoleTextField
                label={
                  isZh ? "在线玩家 ID 校验 (实时 Error 态)" : "Online ID Validation (Live Error)"
                }
                value={onlineId}
                onChange={(e) => setOnlineId(e.target.value)}
                mono
                placeholder="aegis_pilot_09"
                error={
                  idInvalid
                    ? isZh
                      ? "在线 ID 须为 4–16 位字母、数字、下划线或短横线。"
                      : "Online ID must be 4–16 letters, numbers, hyphens, or underscores."
                    : null
                }
                hint={
                  isZh
                    ? "输入 aegis_pilot 即可清除校验错误"
                    : "Enter aegis_pilot to clear error state"
                }
              />

              <div className="min-w-0 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <ConsoleIcon
                      icon={Headphones}
                      size="xs"
                      className="text-[var(--psx-cobalt-ink)]"
                    />
                    <span>{isZh ? "Tempest 3D 空间音频" : "Tempest 3D Audio"}</span>
                  </span>
                  <ConsoleSwitch
                    checked={spatialAudio}
                    onCheckedChange={setSpatialAudio}
                    label={isZh ? "Tempest 3D 空间音频" : "Tempest 3D Audio"}
                  />
                </div>
                <div
                  style={{
                    backgroundColor: "var(--psx-bg-subtle)",
                    border: "1px solid var(--psx-border)",
                    borderRadius: "var(--psx-radius-sm)",
                  }}
                  className="space-y-2 p-3"
                >
                  {simLoading ? (
                    <>
                      <ConsoleSkeleton className="h-3.5 w-3/4" />
                      <ConsoleSkeleton className="h-3 w-1/2" />
                    </>
                  ) : (
                    <div className="psx-tabular flex items-center justify-between text-xs font-semibold">
                      <span style={{ color: "var(--psx-ink-secondary)" }}>
                        {isZh ? "云存档已同步" : "Cloud saves synced"}
                      </span>
                      <span
                        style={{ color: "var(--psx-positive-ink)" }}
                        className="inline-flex items-center gap-1"
                      >
                        <ConsoleIcon icon={Check} size="xs" />
                        <span>4K · 120Hz</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </ConsoleGlassCard>
        </section>

        {/* Row 2: Control Center Dock, Motion & Action Legend */}
        <ConsoleGlassCard radius="lg" className="space-y-5 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-base font-medium"
              >
                {isZh ? "3. 控制中心快捷坞与空间动效" : "3. Control Center Dock & Spatial Motion"}
              </h2>
              <p style={{ color: "var(--psx-ink-muted)" }} className="text-xs">
                cubic-bezier(0.22, 1, 0.36, 1) · 180ms focus / 280ms Activity Card / 420ms hero
                backdrop
              </p>
            </div>
            <ConsoleButton variant="glass" size="sm" onClick={triggerRace}>
              <ConsoleIcon icon={raceRun > 0 ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放" : "Replay"}</span>
            </ConsoleButton>
          </div>

          <div className="flex flex-col items-center gap-3">
            <ConsoleControlDock activeId={dockId} onSelect={setDockId} locale={locale} />
            <div style={{ color: "var(--psx-ink-muted)" }} className="font-mono text-[11px]">
              {isZh ? `当前选中控制中心模块：${dockId}` : `Active Control Center module: ${dockId}`}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: isZh ? "焦点环锁定 (180ms)" : "Focus Lock (180ms)", ms: 180 },
              { label: isZh ? "活动卡入场 (280ms)" : "Activity Reveal (280ms)", ms: 280 },
              { label: isZh ? "全幅背景渐变 (420ms)" : "Backdrop Crossfade (420ms)", ms: 420 },
            ].map((t) => (
              <div
                key={`${t.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--psx-bg-subtle)",
                  border: "1px solid var(--psx-border)",
                  borderRadius: "var(--psx-radius-sm)",
                }}
                className="space-y-2 p-3"
              >
                <div className="text-xs font-semibold">{t.label}</div>
                <div
                  style={{ backgroundColor: "var(--psx-bg-card)" }}
                  className="h-2 w-full overflow-hidden rounded-full"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "14%",
                      backgroundColor: "var(--psx-cobalt)",
                      transition: `width ${t.ms * 2.2}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-1">
            <ConsoleLegendBar locale={locale} />
          </div>
        </ConsoleGlassCard>
      </div>
    </div>
  );
}
