"use client";

import {
  ToneActionSheet,
  ToneBottomTabBar,
  type ToneBottomTabItem,
  ToneDynamicPill,
  type ToneDynamicPillStatus,
  ToneFluidTray,
  ToneMobileHeader,
  ToneSwipeRow,
} from "@registry/systems/brands/tone/extensions";
import {
  resolveToneGlassOptics,
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneGlass,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  ToneProgress,
  ToneSegmentedControl,
  ToneSlider,
  ToneSwitch,
  ToneToaster,
  ToneTooltipProvider,
  useToneToast,
} from "@registry/systems/brands/tone/primitives";
import {
  Archive,
  ArrowDownUp,
  Bell,
  Camera,
  CheckCircle2,
  Compass,
  Footprints,
  Headphones,
  Home,
  MapPin,
  Minus,
  MoreHorizontal,
  Navigation,
  Pause,
  Pin,
  Play,
  Plus,
  Send,
  Settings,
  SunMedium,
  Trash2,
  Wifi,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";
type ColorMode = "light" | "dark";
type PhoneTab = "gallery" | "alerts" | "settings";
type TrayStep = "spot" | "route" | "nav";
type LiveActivityId = "audio" | "route" | "airdrop";
type TransitMode = "walk" | "bike" | "rail";

interface PhotoJournalItem {
  id: string;
  titleZh: string;
  titleEn: string;
  metaZh: string;
  metaEn: string;
  time: string;
  pinned?: boolean;
  swatch: string;
  tag: string;
}

const INITIAL_JOURNAL: readonly PhotoJournalItem[] = [
  {
    id: "p1",
    titleZh: "京都岚山晨雾 · 48MP RAW",
    titleEn: "Arashiyama Morning Mist · 48MP",
    metaZh: "f/1.8 · 1/1600s · ISO 64 · Display P3",
    metaEn: "f/1.8 · 1/1600s · ISO 64 · Display P3",
    time: "06:42",
    pinned: true,
    swatch: "linear-gradient(135deg, #334155 0%, #64748b 55%, #cbd5e1 100%)",
    tag: "RAW",
  },
  {
    id: "p2",
    titleZh: "东京表参道雨夜光影",
    titleEn: "Omotesando Rain Reflections",
    metaZh: "35mm · 空间景深 · 暗光融合",
    metaEn: "35mm · Spatial Depth · Night Fusion",
    time: "21:18",
    swatch: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 60%, #60a5fa 100%)",
    tag: "35mm",
  },
  {
    id: "p3",
    titleZh: "巴塞罗那展馆午后百叶",
    titleEn: "Barcelona Pavilion Louvers",
    metaZh: "24mm · 建筑几何 · 影调校准",
    metaEn: "24mm · Architectural Geometry",
    time: "14:05",
    swatch: "linear-gradient(135deg, #44403c 0%, #78716c 55%, #d6d3d1 100%)",
    tag: "HDR",
  },
  {
    id: "p4",
    titleZh: "冰岛黑沙滩低空航拍",
    titleEn: "Reynisfjara Aerial Study",
    metaZh: "4K 60fps · ProRes Log · 海岸线",
    metaEn: "4K 60fps · ProRes Log · Coastline",
    time: "昨天",
    swatch: "linear-gradient(135deg, #18181b 0%, #3f3f46 58%, #94a3b8 100%)",
    tag: "4K",
  },
  {
    id: "p5",
    titleZh: "挪威峡湾暮光延时序列",
    titleEn: "Tromso Fjord Dusk Timelapse",
    metaZh: "14mm · 240 帧合成 · 空间音频",
    metaEn: "14mm · 240 frames · Spatial Audio",
    time: "周三",
    swatch: "linear-gradient(135deg, #0c4a6e 0%, #1e293b 58%, #475569 100%)",
    tag: "P3",
  },
];

const FROST_PRESETS: ReadonlyArray<{ id: string; frost: number; zh: string; en: string }> = [
  { id: "clear", frost: 0, zh: "清透 0%", en: "Clear 0%" },
  { id: "regular", frost: 22, zh: "标准 22%", en: "Regular 22%" },
  { id: "frosted", frost: 62, zh: "磨砂 62%", en: "Frosted 62%" },
  { id: "tinted", frost: 92, zh: "实雾 92%", en: "Tinted 92%" },
];

function useResolvedDarkMode(
  rootRef: React.RefObject<HTMLElement | null>,
  explicitMode?: ColorMode
): boolean {
  const [domDark, setDomDark] = React.useState(false);

  React.useEffect(() => {
    if (explicitMode) return;
    const detect = () => {
      const el = rootRef.current;
      const scoped = el?.closest("[data-tone-mode], [data-tn-mode]");
      if (scoped) {
        const attr =
          scoped.getAttribute("data-tone-mode") ?? scoped.getAttribute("data-tn-mode") ?? "";
        if (attr === "dark" || attr === "light") {
          setDomDark(attr === "dark");
          return;
        }
      }
      setDomDark(
        document.documentElement.classList.contains("dark") ||
          document.documentElement.getAttribute("data-tone-mode") === "dark"
      );
    };
    detect();
    const observer = new MutationObserver(detect);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "data-tone-mode"],
    });
    return () => observer.disconnect();
  }, [explicitMode, rootRef]);

  return explicitMode ? explicitMode === "dark" : domDark;
}

/** Restrained architectural concrete & atmospheric sky backdrop — adapts seamlessly between light & dark mode */
function ArchitecturalHeroBackdrop({ isDark }: { isDark: boolean }) {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      className="h-full w-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tn-arch-sky" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor={isDark ? "#0d1320" : "#e7edf4"} />
          <stop offset="48%" stopColor={isDark ? "#172235" : "#c5d3e3"} />
          <stop offset="100%" stopColor={isDark ? "#11141c" : "#64748b"} />
        </linearGradient>
        <radialGradient id="tn-arch-glow" cx="76%" cy="32%" r="48%">
          <stop
            offset="0%"
            stopColor={isDark ? "#3b9eff" : "#ffffff"}
            stopOpacity={isDark ? "0.24" : "0.78"}
          />
          <stop offset="100%" stopColor={isDark ? "#0d1320" : "#c5d3e3"} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tn-arch-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isDark ? "#1e293b" : "#334155"} stopOpacity="0.92" />
          <stop offset="100%" stopColor={isDark ? "#090b10" : "#0f172a"} stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id="tn-arch-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDark ? "#0f172a" : "#475569"} />
          <stop offset="100%" stopColor={isDark ? "#07090d" : "#1e293b"} />
        </linearGradient>
      </defs>

      <rect width="360" height="220" fill="url(#tn-arch-sky)" />
      <circle cx="278" cy="64" r="118" fill="url(#tn-arch-glow)" />

      {/* Subtle architectural concrete pavilion planes & refined hairline perspective grid */}
      <g
        stroke={isDark ? "#ffffff" : "#0f172a"}
        strokeOpacity={isDark ? "0.08" : "0.09"}
        strokeWidth="1"
      >
        <line x1="0" y1="54" x2="360" y2="54" />
        <line x1="0" y1="96" x2="360" y2="96" />
        <line x1="90" y1="0" x2="90" y2="156" />
        <line x1="180" y1="0" x2="180" y2="156" />
        <line x1="270" y1="0" x2="270" y2="156" />
      </g>

      {/* Monolithic architectural roof slab & column rhythm (crisp high-contrast edge behind glass header on scroll) */}
      <polygon points="0,148 164,104 360,126 360,158 0,158" fill="url(#tn-arch-wing)" />
      <rect x="0" y="148" width="360" height="72" fill="url(#tn-arch-water)" />

      {/* Subtle silver architectural reflection bands & single functional blue horizon cue */}
      <rect
        x="24"
        y="148"
        width="312"
        height="1.2"
        fill={isDark ? "#60a5fa" : "#e2e8f0"}
        fillOpacity={isDark ? "0.55" : "0.75"}
      />
      <rect x="32" y="166" width="128" height="2" rx="1" fill="#ffffff" fillOpacity="0.16" />
      <rect x="216" y="176" width="96" height="2" rx="1" fill="#ffffff" fillOpacity="0.12" />
    </svg>
  );
}

/** Authentic Apple Maps Daylight & Night architectural cartography — ZERO white flashbang in dark mode, ZERO neon slop */
function AppleMapsVectorBackdrop({ isDark, zoom }: { isDark: boolean; zoom: number }) {
  const palette = isDark
    ? {
        land: "#0e1015",
        block: "#171a22",
        blockStroke: "#232834",
        park: "#13221d",
        parkSoft: "#162822",
        water: "#112236",
        waterDeep: "#152b44",
        roadMinor: "#1c202a",
        roadMajor: "#282e3c",
        roadCasing: "#353c4e",
        routeHalo: "#0b111c",
        routeLine: "#3b9eff",
        beaconOuter: "#3b9eff",
      }
    : {
        land: "#f2f2f4",
        block: "#ffffff",
        blockStroke: "#e4e4e7",
        park: "#dcebe1",
        parkSoft: "#d0e4d7",
        water: "#cde0f2",
        waterDeep: "#bcd5ec",
        roadMinor: "#e8e8ec",
        roadMajor: "#ffffff",
        roadCasing: "#d4d4d8",
        routeHalo: "#ffffff",
        routeLine: "#0b7fff",
        beaconOuter: "#0b7fff",
      };

  return (
    <div
      style={{
        transform: `scale(${zoom})`,
        transition: "transform 280ms cubic-bezier(0.23, 1, 0.32, 1)",
      }}
      className="pointer-events-none absolute inset-0 origin-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 600"
        fill="none"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Base architectural land surface */}
        <rect width="360" height="600" fill={palette.land} />

        {/* Subtle urban city blocks */}
        <g fill={palette.block} stroke={palette.blockStroke} strokeWidth="0.8">
          <rect x="16" y="18" width="92" height="72" rx="10" />
          <rect x="248" y="24" width="96" height="84" rx="10" />
          <rect x="18" y="188" width="104" height="74" rx="10" />
          <rect x="224" y="218" width="118" height="86" rx="10" />
          <rect x="18" y="388" width="116" height="86" rx="10" />
          <rect x="238" y="426" width="104" height="92" rx="10" />
          <rect x="142" y="284" width="66" height="58" rx="8" />
        </g>

        {/* Muted botanical parks (Apple Maps restraint) */}
        <path
          d="M126 10C172 4 214 26 224 66C232 98 192 126 148 118C108 110 102 32 126 10Z"
          fill={palette.park}
        />
        <path
          d="M14 286C58 274 108 298 116 336C122 366 80 384 36 372C6 364 -4 298 14 286Z"
          fill={palette.parkSoft}
        />
        <path
          d="M214 484C262 468 324 488 340 536C352 574 304 598 250 588C204 578 186 500 214 484Z"
          fill={palette.park}
        />

        {/* Serene river winding beneath glass header, Dynamic Pill & Fluid Tray */}
        <path
          d="M-24 134C56 112 114 196 196 178C272 162 304 104 390 124L390 168C310 152 276 210 194 222C104 236 48 158 -24 180Z"
          fill={palette.water}
        />
        <path
          d="M-24 146C56 124 114 208 196 190C272 174 304 116 390 136L390 158C310 142 276 200 194 212C104 226 48 148 -24 170Z"
          fill={palette.waterDeep}
          fillOpacity="0.45"
        />
        <path
          d="M-20 452C62 430 128 498 226 478C296 464 332 422 388 434L388 474C328 462 292 508 220 520C118 538 54 470 -20 492Z"
          fill={palette.water}
        />

        {/* Fine secondary neighborhood grid */}
        <g stroke={palette.roadMinor} strokeWidth="3">
          <line x1="-10" y1="98" x2="370" y2="98" />
          <line x1="-10" y1="268" x2="370" y2="268" />
          <line x1="-10" y1="352" x2="370" y2="352" />
          <line x1="132" y1="-10" x2="132" y2="610" />
          <line x1="230" y1="-10" x2="230" y2="610" />
        </g>

        {/* Primary architectural boulevards with crisp casings (ZERO neon colors) */}
        <g stroke={palette.roadCasing} strokeLinecap="round">
          <path d="M-12 78L374 238" strokeWidth="11" />
          <path d="M84 -10L264 610" strokeWidth="12" />
          <path d="M288 -10L106 610" strokeWidth="9" />
          <path d="M-12 336L376 314" strokeWidth="8.5" />
        </g>
        <g stroke={palette.roadMajor} strokeLinecap="round">
          <path d="M-12 78L374 238" strokeWidth="8.5" />
          <path d="M84 -10L264 610" strokeWidth="9.5" />
          <path d="M288 -10L106 610" strokeWidth="6.5" />
          <path d="M-12 336L376 314" strokeWidth="6" />
        </g>

        {/* Single Functional Accent (#0b7fff) Walking Route Polyline */}
        <path
          d="M126 512C142 438 176 392 194 334C210 284 188 242 214 192"
          stroke={palette.routeHalo}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M126 512C142 438 176 392 194 334C210 284 188 242 214 192"
          stroke={palette.routeLine}
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {/* Destination Beacon */}
        <circle cx="214" cy="192" r="22" fill={palette.beaconOuter} fillOpacity="0.2" />
        <circle cx="214" cy="192" r="8.5" fill={palette.routeHalo} />
        <circle cx="214" cy="192" r="5" fill={palette.routeLine} />

        {/* Origin Marker */}
        <circle cx="126" cy="512" r="8" fill={palette.routeHalo} />
        <circle cx="126" cy="512" r="4.5" fill={palette.routeLine} />
      </svg>
    </div>
  );
}

function PhoneBezel({
  label,
  isDark,
  children,
}: {
  label: string;
  isDark: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-full max-w-[372px] flex-col items-center gap-2">
      <div className="w-full rounded-[42px] border border-[var(--tone-border-strong)] bg-[#0c0c0f] p-[7px] shadow-[var(--tone-shadow-lg)] dark:border-white/14">
        <div className="relative flex h-[584px] w-full flex-col overflow-hidden rounded-[35px] bg-[var(--tone-bg)] text-[var(--tone-ink)]">
          {/* Transparent Overlay iOS Status Bar + Dynamic Island */}
          <div
            className={[
              "pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 pt-2.5 pb-1 text-[11px] font-semibold",
              isDark ? "text-white/95" : "text-[#09090b]",
            ].join(" ")}
          >
            <span className="tone-tabular">9:41</span>
            <span
              aria-hidden="true"
              className="h-[20px] w-[84px] rounded-full bg-[#09090b] ring-1 ring-white/15"
            />
            <span className="inline-flex items-center gap-1.5">
              <Wifi size={12} />
              <span className="inline-flex h-[10px] w-[18px] items-center rounded-[3px] border border-current p-[1px]">
                <span className="h-full w-3 rounded-[1.5px] bg-current" />
              </span>
            </span>
          </div>

          {/* Full-Bleed Interactive Screen Container */}
          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>

          {/* Floating Transparent Home Indicator */}
          <div className="pointer-events-none absolute inset-x-0 bottom-1.5 z-30 flex justify-center">
            <span
              className={["h-1 w-28 rounded-full", isDark ? "bg-white/30" : "bg-black/25"].join(
                " "
              )}
            />
          </div>
        </div>
      </div>
      <span
        style={{ fontFamily: "var(--tone-font-mono)" }}
        className="text-[11px] font-medium text-[var(--tone-ink-faint)]"
      >
        {label}
      </span>
    </div>
  );
}

function MobileShowcaseInner({ locale, mode }: { locale: Locale; mode?: ColorMode }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const isDark = useResolvedDarkMode(rootRef, mode);
  const mapGlassTone = isDark ? "dark" : "light";

  // Unified live optical state shared across BOTH phones & Settings tab
  const [frost, setFrost] = React.useState<number>(22);
  const [hapticCue, setHapticCue] = React.useState<boolean>(true);
  const optics = React.useMemo(() => resolveToneGlassOptics(frost), [frost]);

  // Phone 1 state
  const [phoneTab, setPhoneTab] = React.useState<PhoneTab>("gallery");
  const [journal, setJournal] = React.useState<PhotoJournalItem[]>(() => [...INITIAL_JOURNAL]);
  const [isPlaying, setIsPlaying] = React.useState<boolean>(true);
  const [sheetOpen, setSheetOpen] = React.useState<boolean>(false);
  const phone1ScrollRef = React.useRef<HTMLDivElement | null>(null);
  const scrollDirectionRef = React.useRef<1 | -1>(1);

  // Phone 2 state
  const [activity, setActivity] = React.useState<LiveActivityId>("route");
  const [pillExpanded, setPillExpanded] = React.useState<boolean>(false);
  const [trayStep, setTrayStep] = React.useState<TrayStep>("spot");
  const [transitMode, setTransitMode] = React.useState<TransitMode>("walk");
  const [shadedPath, setShadedPath] = React.useState<boolean>(true);
  const [paceKmh, setPaceKmh] = React.useState<number>(5);
  const [mapZoom, setMapZoom] = React.useState<number>(1);

  const notifyHaptic = React.useCallback(
    (title: string, tone: "neutral" | "info" | "success" = "neutral") => {
      if (!hapticCue) return;
      toast({ title, tone });
    },
    [hapticCue, toast]
  );

  const tabItems: ReadonlyArray<ToneBottomTabItem> = React.useMemo(
    () => [
      { id: "gallery", label: isZh ? "画廊" : "Gallery", icon: <Home size={17} /> },
      {
        id: "alerts",
        label: isZh ? "精选" : "Picks",
        icon: <Bell size={17} />,
        badge: journal.length,
      },
      { id: "settings", label: isZh ? "光学" : "Optics", icon: <Settings size={17} /> },
    ],
    [isZh, journal.length]
  );

  const handleAutoScrollOptics = () => {
    setPhoneTab("gallery");
    window.requestAnimationFrame(() => {
      const el = phone1ScrollRef.current;
      if (!el) return;
      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      if (maxScroll <= 0) return;
      const nextTop =
        el.scrollTop < maxScroll * 0.45
          ? Math.round(maxScroll * 0.7)
          : el.scrollTop < maxScroll * 0.85 && scrollDirectionRef.current === 1
            ? maxScroll
            : 0;
      scrollDirectionRef.current = nextTop === 0 ? 1 : -1;
      el.scrollTo({ top: nextTop, behavior: "smooth" });
    });
  };

  const removeJournalItem = (id: string) => {
    const snapshot = journal;
    setJournal((prev) => prev.filter((item) => item.id !== id));
    toast({
      title: isZh ? "已移入归档相册" : "Moved to archive",
      tone: "neutral",
      action: { label: isZh ? "撤销" : "Undo", onClick: () => setJournal(snapshot) },
    });
  };

  const togglePinItem = (id: string) => {
    setJournal((prev) =>
      prev.map((item) => (item.id === id ? { ...item, pinned: !item.pinned } : item))
    );
    notifyHaptic(isZh ? "已更新精选置顶" : "Updated pinned favorite", "info");
  };

  const pillMeta: Record<
    LiveActivityId,
    {
      status: ToneDynamicPillStatus;
      label: string;
      detail: string;
      icon: React.ReactNode;
      body: string;
    }
  > = {
    route: {
      status: "idle",
      label: isZh ? "步行导航 · 350m" : "Walking · 350m",
      detail: "5m",
      icon: <Navigation size={13} className="text-[var(--tone-accent)]" />,
      body: isZh
        ? "沿青山通直行 120m 右转，预计 09:46 抵达表参道光影展馆。"
        : "Continue 120m on Aoyama-dori, then turn right. ETA 09:46.",
    },
    audio: {
      status: "success",
      label: isZh ? "空间音频 · Aqua" : "Spatial · Aqua",
      detail: "01:42",
      icon: <Headphones size={13} />,
      body: isZh
        ? "头部追踪已开启 · 无损 24-bit / 96kHz 空间声场输出。"
        : "Head tracking active · Lossless 24-bit / 96kHz spatial stage.",
    },
    airdrop: {
      status: "loading",
      label: isZh ? "隔空投送 · 48MP" : "AirDrop · 48MP",
      detail: "84%",
      icon: <Send size={13} />,
      body: isZh
        ? "正在向 MacBook Studio 传输 3 张 ProRAW 样片（预计剩余 2 秒）。"
        : "Sending 3 ProRAW captures to MacBook Studio (~2s remaining).",
    },
  };

  const currentPill = pillMeta[activity];
  const mapInkClass = isDark ? "text-white" : "text-[#09090b]";
  const mapMutedClass = isDark ? "text-white/65" : "text-[#52525b]";
  const mapTileClass = isDark
    ? "border-white/12 bg-white/8 text-white"
    : "border-black/8 bg-white/70 text-[#09090b]";

  return (
    <div
      ref={rootRef}
      style={{
        backgroundColor: "var(--tone-bg-recessed)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-full w-full flex-col items-center gap-3.5 px-4 py-3.5 antialiased @3xl:px-6 @3xl:py-4"
    >
      {/* Ultra-Compact Single-Row Optical Control Capsule — Leaves Full Fold for Both Complete Phones */}
      <div className="flex w-full max-w-[860px] flex-wrap items-center justify-between gap-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 shadow-[var(--tone-shadow-xs)]">
        <div className="flex flex-wrap items-center gap-1 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
          {FROST_PRESETS.map((preset) => {
            const active = frost === preset.frost;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setFrost(preset.frost)}
                aria-pressed={active}
                className={[
                  "tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[11.5px] font-medium transition-colors",
                  active
                    ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {isZh ? preset.zh : preset.en}
              </button>
            );
          })}
        </div>

        <div className="flex min-w-[140px] flex-1 items-center gap-2.5 px-1 @3xl:max-w-[210px]">
          <ToneSlider
            value={frost}
            onValueChange={setFrost}
            min={0}
            max={100}
            aria-label={isZh ? "全局液态玻璃雾度" : "Global Liquid Glass frost"}
            formatValue={(v) => `${v}%`}
          />
        </div>

        <div className="flex items-center gap-2">
          <span
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="tone-tabular hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-1 text-[10.5px] text-[var(--tone-ink-muted)] @4xl:inline-block"
          >
            blur {optics.blurPx}px · Snell {optics.refractionScale}px
          </span>
          <ToneButton variant="outline" size="sm" onClick={handleAutoScrollOptics}>
            <ArrowDownUp size={12} />
            <span>{isZh ? "滚过折射" : "Scroll"}</span>
          </ToneButton>
        </div>
      </div>

      {/* Side-by-Side Dual iPhone 26 Showcase — Both Complete Phones Visible Above the Fold at 1440×900 */}
      <div className="grid w-full max-w-[860px] grid-cols-1 place-items-center gap-6 @3xl:grid-cols-2">
        {/* PHONE 1: Architectural Gallery & Spatial Audio — Restrained Editorial Aesthetics */}
        <PhoneBezel
          isDark={isDark}
          label={
            isZh
              ? "全幅穿透滚动 · 液态玻璃顶栏与悬浮底栏"
              : "Full-Bleed Scroll · Liquid Glass Header & TabBar"
          }
        >
          {/* Floating Liquid Glass Header Positioned Cleanly Below Status Bar (y=32..80px) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 pt-[32px]">
            <div className="pointer-events-auto">
              <ToneMobileHeader
                title={
                  phoneTab === "gallery"
                    ? isZh
                      ? "光影画廊"
                      : "Gallery"
                    : phoneTab === "alerts"
                      ? isZh
                        ? "今日精选"
                        : "Picks"
                      : isZh
                        ? "光学偏好"
                        : "Optics"
                }
                align="left"
                sticky={false}
                bordered={false}
                glass
                frost={frost}
                left={<ToneMark className="h-5 w-5" />}
                right={
                  <ToneButton
                    variant="ghost"
                    size="icon"
                    aria-label={isZh ? "相册操作" : "Gallery actions"}
                    onClick={() => setSheetOpen(true)}
                  >
                    <MoreHorizontal size={16} />
                  </ToneButton>
                }
              />
            </div>
          </div>

          {/* Full-Bleed Scrollable Canvas Running Behind Both Header & Floating Bottom TabBar */}
          <div
            ref={phone1ScrollRef}
            className="tone-scrollbar h-full w-full overflow-y-auto bg-[var(--tone-bg)]"
          >
            {phoneTab === "settings" ? (
              <div className="space-y-3 px-3.5 pt-[92px] pb-24">
                <div className="relative h-36 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)]">
                  <ArchitecturalHeroBackdrop isDark={isDark} />
                  <div className="absolute inset-x-3 bottom-3">
                    <ToneGlass
                      frost={frost}
                      interactive
                      rounded="pill"
                      className="flex items-center justify-between px-3.5 py-2 text-xs font-medium"
                    >
                      <span>{isZh ? "实时折射透镜" : "Live Refraction Lens"}</span>
                      <span className="tone-tabular font-mono text-[11px]">{frost}%</span>
                    </ToneGlass>
                  </div>
                </div>

                <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                  <div className="space-y-2 px-3.5 py-3">
                    <ToneSlider
                      label={isZh ? "玻璃雾度（同步双机）" : "Glass frost (live sync)"}
                      value={frost}
                      onValueChange={setFrost}
                      min={0}
                      max={100}
                      formatValue={(v) => `${v}%`}
                    />
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-3">
                    <span className="text-xs font-medium">
                      {isZh ? "操作提示反馈" : "Tactile toast cues"}
                    </span>
                    <ToneSwitch
                      checked={hapticCue}
                      onCheckedChange={(checked) => {
                        setHapticCue(checked);
                        toast({
                          title: checked
                            ? isZh
                              ? "已开启交互提示反馈"
                              : "Tactile cues enabled"
                            : isZh
                              ? "已静音交互提示"
                              : "Tactile cues muted",
                          tone: "neutral",
                        });
                      }}
                    />
                  </div>
                </ToneCard>

                <ToneButton
                  variant="outline"
                  size="md"
                  className="w-full"
                  onClick={() => setSheetOpen(true)}
                >
                  {isZh ? "在屏内打开操作表" : "Open Contained Action Sheet"}
                </ToneButton>
              </div>
            ) : (
              <div className="pb-24">
                {/* Edge-to-Edge Architectural Hero — Content Anchored at Bottom (90px Below Header: ZERO Overlap!) */}
                <div className="relative h-[228px] w-full overflow-hidden">
                  <ArchitecturalHeroBackdrop isDark={isDark} />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
                  <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2 text-white">
                    <div>
                      <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/30 px-2 py-0.5 text-[10px] font-medium backdrop-blur-sm">
                        <Camera size={10} />
                        <span>Display P3 · RAW</span>
                      </div>
                      <h3 className="mt-1.5 text-[15px] leading-tight font-semibold tracking-[-0.02em]">
                        {isZh ? "巴塞罗那展馆 · 午后光影" : "Barcelona Pavilion · Sunlight"}
                      </h3>
                    </div>
                    <ToneGlass
                      frost={frost}
                      tone="dark"
                      interactive
                      rounded="pill"
                      className="shrink-0 px-2.5 py-1 text-[10.5px] font-medium"
                    >
                      24mm
                    </ToneGlass>
                  </div>
                </div>

                <div className="space-y-3 px-3.5 pt-3">
                  {/* Restrained 2-Col Editorial Cards (Zero Rainbow Stripes) */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div
                      style={{
                        background: isDark
                          ? "linear-gradient(155deg, #162336 0%, #1c293d 58%, #2d2c32 100%)"
                          : "linear-gradient(155deg, #2b4566 0%, #496380 58%, #8f7e70 100%)",
                      }}
                      className="relative overflow-hidden rounded-[var(--tone-radius-xl)] p-3 text-white shadow-[var(--tone-shadow-xs)]"
                    >
                      <div className="flex items-center justify-between text-[11px] text-white/80">
                        <span>{isZh ? "镰仓海岸" : "Kamakura"}</span>
                        <SunMedium size={13} />
                      </div>
                      <div className="tone-tabular mt-2.5 text-2xl leading-none font-semibold tracking-[-0.03em]">
                        19°
                      </div>
                      <div className="mt-1.5 text-[10px] text-white/75">
                        {isZh ? "晴朗 · 能见度 18km" : "Clear · Vis 18km"}
                      </div>
                    </div>

                    <div
                      style={{
                        backgroundColor: isDark ? "#13161e" : "#18181b",
                        backgroundImage:
                          "radial-gradient(circle at 85% 20%, rgba(11,127,255,0.28), transparent 62%)",
                      }}
                      className="relative flex flex-col justify-between overflow-hidden rounded-[var(--tone-radius-xl)] border border-white/10 p-3 text-white shadow-[var(--tone-shadow-xs)]"
                    >
                      <div className="flex items-center justify-between text-[10px] text-white/65">
                        <span className="font-mono">OPTICS</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3b9eff]" />
                      </div>
                      <div>
                        <div className="tone-tabular font-mono text-sm font-semibold tracking-tight">
                          IOR 1.52
                        </div>
                        <div className="mt-1 flex items-end gap-1" aria-hidden="true">
                          {[28, 44, 36, 60, 48, 84, 56].map((h, i) => (
                            <span
                              key={i}
                              style={{
                                height: `${Math.round(h * 0.22)}px`,
                                backgroundColor: i === 5 ? "#3b9eff" : "rgba(255,255,255,0.28)",
                              }}
                              className="flex-1 rounded-t-[1.5px]"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Restrained Matte Obsidian Spatial Audio Card */}
                  <div
                    style={{
                      background: isDark
                        ? "linear-gradient(145deg, #14161c 0%, #1a1d26 100%)"
                        : "linear-gradient(145deg, #18181b 0%, #27272a 100%)",
                    }}
                    className="rounded-[var(--tone-radius-xl)] border border-white/10 p-3 text-white shadow-[var(--tone-shadow-sm)]"
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div
                          style={{
                            background:
                              "linear-gradient(135deg, #0f172a 0%, #1d4ed8 65%, #93c5fd 100%)",
                          }}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] ring-1 ring-white/15"
                        >
                          <Headphones size={16} className="text-white" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold">Aqua · Spatial Audio</div>
                          <div className="truncate text-[10.5px] text-white/65">
                            Ryuichi Sakamoto · 24-bit
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={isPlaying ? "Pause" : "Play"}
                        onClick={() => {
                          setIsPlaying((p) => !p);
                          notifyHaptic(
                            !isPlaying
                              ? isZh
                                ? "继续播放空间音频"
                                : "Resumed spatial audio"
                              : isZh
                                ? "已暂停播放"
                                : "Playback paused"
                          );
                        }}
                        className="tone-pressable inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/14 text-white backdrop-blur-md transition-colors hover:bg-white/24"
                      >
                        {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                      </button>
                    </div>
                    <div className="mt-2.5 space-y-1">
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/16">
                        <div
                          style={{ width: isPlaying ? "44%" : "40%" }}
                          className="h-full rounded-full bg-white transition-[width] duration-300"
                        />
                      </div>
                      <div className="tone-tabular flex justify-between font-mono text-[9.5px] text-white/60">
                        <span>01:42</span>
                        <span>04:28</span>
                      </div>
                    </div>
                  </div>

                  {/* Swipeable Editorial Journal */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between px-0.5 text-[10.5px] text-[var(--tone-ink-faint)]">
                      <span>
                        {isZh
                          ? "左滑条目置顶/归档 · 滚动穿透底栏"
                          : "Swipe rows · Scroll past dock"}
                      </span>
                      {journal.length < INITIAL_JOURNAL.length && (
                        <button
                          type="button"
                          onClick={() => setJournal([...INITIAL_JOURNAL])}
                          className="cursor-pointer font-medium text-[var(--tone-accent-ink)]"
                        >
                          {isZh ? "恢复" : "Reset"}
                        </button>
                      )}
                    </div>

                    {journal.map((item) => (
                      <div
                        key={item.id}
                        className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)]"
                      >
                        <ToneSwipeRow
                          actions={[
                            {
                              id: "pin",
                              label: item.pinned
                                ? isZh
                                  ? "取消"
                                  : "Unpin"
                                : isZh
                                  ? "置顶"
                                  : "Pin",
                              icon: <Pin size={14} />,
                              tone: "accent",
                              onClick: () => togglePinItem(item.id),
                            },
                            {
                              id: "archive",
                              label: isZh ? "归档" : "Archive",
                              icon: <Archive size={14} />,
                              tone: "destructive",
                              onClick: () => removeJournalItem(item.id),
                            },
                          ]}
                        >
                          <div className="flex items-center justify-between gap-2.5 bg-[var(--tone-bg-card)] px-3 py-2.5">
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span
                                style={{ background: item.swatch }}
                                className="h-8 w-8 shrink-0 rounded-[8px] ring-1 ring-black/10 ring-inset dark:ring-white/10"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="truncate text-xs font-semibold text-[var(--tone-ink)]">
                                    {isZh ? item.titleZh : item.titleEn}
                                  </span>
                                  {item.pinned && (
                                    <Pin size={11} className="shrink-0 text-[var(--tone-accent)]" />
                                  )}
                                </div>
                                <div className="mt-0.5 truncate text-[10.5px] text-[var(--tone-ink-muted)]">
                                  {isZh ? item.metaZh : item.metaEn}
                                </div>
                              </div>
                            </div>
                            <div className="flex shrink-0 flex-col items-end gap-0.5">
                              <span className="tone-tabular text-[10px] text-[var(--tone-ink-faint)]">
                                {item.time}
                              </span>
                              <ToneBadge tone="secondary">{item.tag}</ToneBadge>
                            </div>
                          </div>
                        </ToneSwipeRow>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Floating Liquid Glass Bottom TabBar Hovering Directly Over Scrollable Content */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 px-3">
            <div className="pointer-events-auto">
              <ToneBottomTabBar
                items={tabItems}
                activeId={phoneTab}
                onChange={(id) => {
                  setPhoneTab(id as PhoneTab);
                  notifyHaptic(
                    id === "gallery"
                      ? isZh
                        ? "切换到光影画廊"
                        : "Switched to Gallery"
                      : id === "alerts"
                        ? isZh
                          ? "切换到今日精选"
                          : "Switched to Picks"
                        : isZh
                          ? "切换到光学偏好"
                          : "Switched to Optics"
                  );
                }}
                position="static"
                variant="floating"
                frost={frost}
                locale={locale}
              />
            </div>
          </div>

          {/* Contained Action Sheet — Strictly Inside Phone 1 Bezel */}
          <ToneActionSheet
            contained
            open={sheetOpen}
            onClose={() => setSheetOpen(false)}
            title={isZh ? "相册快捷操作" : "Gallery Actions"}
            locale={locale}
            actions={[
              {
                id: "scroll",
                label: isZh ? "演示滚动折射" : "Demo Scroll Refraction",
                icon: <ArrowDownUp size={16} />,
                onSelect: handleAutoScrollOptics,
              },
              {
                id: "restore",
                label: isZh ? "恢复全部样片" : "Restore all captures",
                icon: <Archive size={16} />,
                onSelect: () => {
                  setJournal([...INITIAL_JOURNAL]);
                  toast({
                    title: isZh ? "已恢复 5 组摄影样片" : "Restored 5 captures",
                    tone: "info",
                  });
                },
              },
              {
                id: "clear",
                label: isZh ? "归档全部条目" : "Archive all captures",
                icon: <Trash2 size={16} />,
                destructive: true,
                onSelect: () => {
                  setJournal([]);
                  toast({ title: isZh ? "已全部移入归档" : "Archived all items", tone: "neutral" });
                },
              },
            ]}
          />
        </PhoneBezel>

        {/* PHONE 2: Apple Maps Daylight / Night Adaptive Explorer + Dynamic Pill + Fluid Glass Tray */}
        <PhoneBezel
          isDark={isDark}
          label={
            isZh
              ? "双极自适应地图 · 灵动胶囊与流体托盘"
              : "Adaptive Maps · Dynamic Pill & Fluid Tray"
          }
        >
          {/* Native Light/Dark Adaptive Apple Maps Cartography */}
          <AppleMapsVectorBackdrop isDark={isDark} zoom={mapZoom} />

          {/* Adaptive Liquid Glass Header */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 pt-[32px]">
            <div className="pointer-events-auto">
              <ToneMobileHeader
                title={isZh ? "表参道探索" : "Omotesando"}
                align="center"
                sticky={false}
                bordered={false}
                glass
                frost={frost}
                glassTone={mapGlassTone}
                left={<Compass size={16} className={mapInkClass} />}
                right={
                  <span
                    className={[
                      "tone-tabular rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold",
                      isDark ? "bg-white/12 text-white" : "bg-black/8 text-[#09090b]",
                    ].join(" ")}
                  >
                    350m
                  </span>
                }
              />
            </div>
          </div>

          {/* Overlay Dynamic Pill + Map Controls + Height-Morphing Fluid Glass Tray */}
          <div className="relative z-20 flex flex-1 flex-col justify-between px-3 pt-[88px] pb-4">
            <div className="space-y-2">
              <div className="flex justify-center">
                <ToneDynamicPill
                  status={currentPill.status}
                  label={currentPill.label}
                  detail={currentPill.detail}
                  icon={currentPill.icon}
                  expanded={pillExpanded}
                  onExpandedChange={setPillExpanded}
                  frost={frost}
                  glassTone={mapGlassTone}
                  locale={locale}
                  expandedContent={
                    <p className={["text-xs leading-relaxed", mapInkClass].join(" ")}>
                      {currentPill.body}
                    </p>
                  }
                />
              </div>

              <div className="flex items-start justify-between gap-2 pt-0.5">
                <ToneGlass
                  frost={frost}
                  tone={mapGlassTone}
                  interactive
                  rounded="pill"
                  className="inline-flex items-center gap-0.5 p-1"
                >
                  {(
                    [
                      { id: "route", label: isZh ? "导航" : "Route" },
                      { id: "audio", label: isZh ? "音乐" : "Audio" },
                      { id: "airdrop", label: isZh ? "投送" : "Drop" },
                    ] as const
                  ).map((item) => {
                    const active = activity === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActivity(item.id)}
                        className={[
                          "tone-focus cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors",
                          active
                            ? isDark
                              ? "bg-white text-[#09090b]"
                              : "bg-[#09090b] text-white"
                            : isDark
                              ? "text-white/75 hover:bg-white/10"
                              : "text-[#3f3f46] hover:bg-black/8",
                        ].join(" ")}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </ToneGlass>

                <ToneGlass
                  frost={frost}
                  tone={mapGlassTone}
                  interactive
                  rounded="xl"
                  className={[
                    "flex flex-col divide-y p-0.5",
                    isDark ? "divide-white/12" : "divide-black/8",
                  ].join(" ")}
                >
                  <button
                    type="button"
                    aria-label={isZh ? "放大地图" : "Zoom in map"}
                    onClick={() => setMapZoom((z) => Math.min(1.28, Number((z + 0.14).toFixed(2))))}
                    className={[
                      "tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[8px]",
                      isDark ? "text-white hover:bg-white/12" : "text-[#09090b] hover:bg-black/8",
                    ].join(" ")}
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    type="button"
                    aria-label={isZh ? "缩小地图" : "Zoom out map"}
                    onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.14).toFixed(2))))}
                    className={[
                      "tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[8px]",
                      isDark ? "text-white hover:bg-white/12" : "text-[#09090b] hover:bg-black/8",
                    ].join(" ")}
                  >
                    <Minus size={12} />
                  </button>
                </ToneGlass>
              </div>
            </div>

            {/* Inline Height-Morphing Liquid Glass Fluid Tray Adapting to Light & Dark Maps */}
            <ToneFluidTray
              open
              placement="inline"
              surface="glass"
              frost={frost}
              glassTone={mapGlassTone}
              viewKey={trayStep}
              title={
                trayStep === "spot"
                  ? isZh
                    ? "表参道光影展馆"
                    : "Omotesando Pavilion"
                  : trayStep === "route"
                    ? isZh
                      ? "步行路线偏好"
                      : "Route Preferences"
                    : isZh
                      ? "实时引导中"
                      : "Live Guidance"
              }
              subtitle={
                trayStep === "spot"
                  ? isZh
                    ? "350m · 步行 5 分钟 · 开放至 20:00"
                    : "350m · 5 min walk · Open till 20:00"
                  : trayStep === "route"
                    ? isZh
                      ? `${paceKmh} km/h · ${shadedPath ? "林荫优先" : "最短路径"}`
                      : `${paceKmh} km/h · ${shadedPath ? "Shaded" : "Fastest"}`
                    : isZh
                      ? "前方 120m 右转进入青山通"
                      : "Turn right in 120m onto Aoyama-dori"
              }
              onBack={
                trayStep === "route"
                  ? () => setTrayStep("spot")
                  : trayStep === "nav"
                    ? () => setTrayStep("route")
                    : undefined
              }
              locale={locale}
            >
              {trayStep === "spot" && (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-3 gap-1.5 text-xs">
                    <div
                      className={["rounded-[var(--tone-radius-md)] border p-2", mapTileClass].join(
                        " "
                      )}
                    >
                      <div className={["text-[10px]", mapMutedClass].join(" ")}>
                        {isZh ? "距离" : "Dist"}
                      </div>
                      <div className="tone-tabular mt-0.5 font-semibold">350m</div>
                    </div>
                    <div
                      className={["rounded-[var(--tone-radius-md)] border p-2", mapTileClass].join(
                        " "
                      )}
                    >
                      <div className={["text-[10px]", mapMutedClass].join(" ")}>
                        {isZh ? "耗时" : "ETA"}
                      </div>
                      <div className="tone-tabular mt-0.5 font-semibold">5 min</div>
                    </div>
                    <div
                      className={["rounded-[var(--tone-radius-md)] border p-2", mapTileClass].join(
                        " "
                      )}
                    >
                      <div className={["text-[10px]", mapMutedClass].join(" ")}>
                        {isZh ? "评分" : "Rating"}
                      </div>
                      <div className="tone-tabular mt-0.5 font-semibold">4.9 ★</div>
                    </div>
                  </div>
                  <ToneButton
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => setTrayStep("route")}
                  >
                    <MapPin size={13} />
                    <span>{isZh ? "规划路线" : "Plan Route"}</span>
                  </ToneButton>
                </div>
              )}

              {trayStep === "route" && (
                <div className="space-y-2.5">
                  <ToneSegmentedControl<TransitMode>
                    size="sm"
                    value={transitMode}
                    onChange={setTransitMode}
                    ariaLabel={isZh ? "出行方式" : "Transit mode"}
                    options={[
                      { value: "walk", label: isZh ? "步行 5m" : "Walk 5m" },
                      { value: "bike", label: isZh ? "骑行 2m" : "Bike 2m" },
                      { value: "rail", label: isZh ? "电车 4m" : "Rail 4m" },
                    ]}
                  />
                  <ToneSlider
                    label={isZh ? "步行速度" : "Walking pace"}
                    value={paceKmh}
                    onValueChange={setPaceKmh}
                    min={3}
                    max={8}
                    formatValue={(v) => `${v} km/h`}
                  />
                  <div
                    className={[
                      "flex items-center justify-between rounded-[var(--tone-radius-md)] border px-3 py-1.5",
                      mapTileClass,
                    ].join(" ")}
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                      <Footprints size={13} className="text-[var(--tone-accent)]" />
                      <span>{isZh ? "优先林荫步道" : "Prefer shaded walkway"}</span>
                    </span>
                    <ToneSwitch checked={shadedPath} onCheckedChange={setShadedPath} />
                  </div>
                  <ToneButton
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setTrayStep("nav");
                      setActivity("route");
                      notifyHaptic(
                        isZh ? "已开始表参道步行引导" : "Started live walking guidance",
                        "success"
                      );
                    }}
                  >
                    <Navigation size={13} />
                    <span>{isZh ? "开始实时导航" : "Start Guidance"}</span>
                  </ToneButton>
                </div>
              )}

              {trayStep === "nav" && (
                <div className="space-y-2.5">
                  <div
                    className={[
                      "flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border p-2",
                      mapTileClass,
                    ].join(" ")}
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--tone-accent-soft)] text-[var(--tone-accent)]">
                      <CheckCircle2 size={15} />
                    </span>
                    <div className="min-w-0 flex-1 text-xs">
                      <div className="font-semibold">
                        {isZh ? "沿林荫大道直行 120m" : "Walk straight 120m"}
                      </div>
                      <div className={["text-[10.5px]", mapMutedClass].join(" ")}>
                        {isZh ? "预计 09:46 抵达北侧入口" : "Arrive North Entrance 09:46"}
                      </div>
                    </div>
                  </div>
                  <ToneProgress value={68} size="sm" />
                  <ToneButton
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => setTrayStep("spot")}
                  >
                    {isZh ? "结束导航" : "End Route"}
                  </ToneButton>
                </div>
              )}
            </ToneFluidTray>
          </div>
        </PhoneBezel>
      </div>
    </div>
  );
}

export default function ToneMobileShowcase({
  locale = "zh",
  mode,
}: {
  locale?: Locale;
  mode?: ColorMode;
}) {
  return (
    <ToneLocaleProvider locale={locale}>
      <ToneMotionRoot>
        <ToneTooltipProvider>
          <ToneToaster position="bottom-right">
            <MobileShowcaseInner locale={locale} mode={mode} />
          </ToneToaster>
        </ToneTooltipProvider>
      </ToneMotionRoot>
    </ToneLocaleProvider>
  );
}
