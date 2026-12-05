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
  Sparkles,
  SunMedium,
  Trash2,
  Wifi,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";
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
    swatch: "linear-gradient(135deg, #0ea5e9 0%, #10b981 55%, #fef08a 100%)",
    tag: "RAW",
  },
  {
    id: "p2",
    titleZh: "东京表参道雨夜光影",
    titleEn: "Omotesando Rain Reflections",
    metaZh: "35mm · 空间景深 · 暗光融合",
    metaEn: "35mm · Spatial Depth · Night Fusion",
    time: "21:18",
    swatch: "linear-gradient(135deg, #1d4ed8 0%, #7c3aed 55%, #ec4899 100%)",
    tag: "35mm",
  },
  {
    id: "p3",
    titleZh: "巴塞罗那展馆午后百叶",
    titleEn: "Barcelona Pavilion Louvers",
    metaZh: "24mm · 建筑几何 · 高对比光斑",
    metaEn: "24mm · Architectural Geometry",
    time: "14:05",
    swatch: "linear-gradient(135deg, #f97316 0%, #f59e0b 52%, #0284c7 100%)",
    tag: "HDR",
  },
  {
    id: "p4",
    titleZh: "冰岛黑沙滩低空航拍",
    titleEn: "Reynisfjara Aerial Study",
    metaZh: "4K 60fps · ProRes Log · 海岸浪线",
    metaEn: "4K 60fps · ProRes Log · Coastline",
    time: "昨天",
    swatch: "linear-gradient(135deg, #0f172a 0%, #0284c7 62%, #38bdf8 100%)",
    tag: "4K",
  },
  {
    id: "p5",
    titleZh: "挪威峡湾极光延时序列",
    titleEn: "Tromso Fjord Aurora Timelapse",
    metaZh: "14mm · 240 帧合成 · 空间音频",
    metaEn: "14mm · 240 frames · Spatial Audio",
    time: "周三",
    swatch: "linear-gradient(135deg, #059669 0%, #06b6d4 50%, #6366f1 100%)",
    tag: "P3",
  },
];

const FROST_PRESETS: ReadonlyArray<{ id: string; frost: number; zh: string; en: string }> = [
  { id: "clear", frost: 0, zh: "清透 0%", en: "Clear 0%" },
  { id: "regular", frost: 22, zh: "标准 22%", en: "Regular 22%" },
  { id: "frosted", frost: 62, zh: "磨砂 62%", en: "Frosted 62%" },
  { id: "tinted", frost: 92, zh: "实雾 92%", en: "Tinted 92%" },
];

/** High-contrast architectural optical artwork engineered to showcase real Snell refraction & RGB dispersion */
function PavilionHeroArtwork() {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      className="h-full w-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tn-mob-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="38%" stopColor="#38bdf8" />
          <stop offset="72%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        <radialGradient id="tn-mob-sun" cx="78%" cy="28%" r="42%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.98" />
          <stop offset="45%" stopColor="#fb923c" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tn-mob-pool" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0f766e" />
          <stop offset="50%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <rect width="360" height="220" fill="url(#tn-mob-sky)" />
      <circle cx="282" cy="60" r="96" fill="url(#tn-mob-sun)" />
      {/* Bold sunlit architectural fins — create dramatic bent refraction behind scrolling glass header */}
      <polygon points="0,148 168,38 360,92 360,152 0,152" fill="#0f172a" fillOpacity="0.46" />
      <g stroke="#0369a1" strokeOpacity="0.55" strokeWidth="4.5">
        <line x1="18" y1="16" x2="144" y2="146" />
        <line x1="52" y1="4" x2="180" y2="146" />
        <line x1="88" y1="4" x2="216" y2="146" />
        <line x1="124" y1="4" x2="252" y2="146" />
      </g>
      <g stroke="#ffffff" strokeOpacity="0.92" strokeWidth="2.8">
        <line x1="22" y1="12" x2="148" y2="146" />
        <line x1="56" y1="0" x2="184" y2="146" />
        <line x1="92" y1="0" x2="220" y2="146" />
        <line x1="128" y1="0" x2="256" y2="146" />
      </g>
      <rect x="0" y="148" width="360" height="72" fill="url(#tn-mob-pool)" />
      {/* Crisp reflecting water bands */}
      <rect x="18" y="162" width="150" height="4" rx="2" fill="#ffffff" fillOpacity="0.72" />
      <rect x="192" y="174" width="136" height="4" rx="2" fill="#fef08a" fillOpacity="0.82" />
      <rect x="52" y="190" width="210" height="3.5" rx="1.75" fill="#ffffff" fillOpacity="0.55" />
      <circle cx="280" cy="62" r="20" fill="#fffbeb" fillOpacity="0.96" />
    </svg>
  );
}

/** Full-bleed vibrant architectural vector city map for Phone 2 behind Dynamic Pill & Fluid Glass Tray */
function CityVectorMapBackdrop({ zoom }: { zoom: number }) {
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
        viewBox="0 0 360 640"
        fill="none"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="tn-map-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="45%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
          <linearGradient id="tn-map-river" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <linearGradient id="tn-map-park" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="tn-map-route" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b7fff" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>

        {/* Warm architectural map canvas */}
        <rect width="360" height="640" fill="url(#tn-map-bg)" />

        {/* Urban blocks */}
        <g fill="#ffffff" fillOpacity="0.72" stroke="#94a3b8" strokeOpacity="0.32">
          <rect x="18" y="24" width="92" height="78" rx="14" />
          <rect x="242" y="34" width="98" height="92" rx="16" />
          <rect x="24" y="198" width="110" height="84" rx="16" />
          <rect x="218" y="236" width="122" height="96" rx="16" />
          <rect x="16" y="424" width="126" height="94" rx="16" />
          <rect x="234" y="458" width="108" height="106" rx="16" />
        </g>

        {/* Vibrant emerald parks behind top header & bottom tray */}
        <path
          d="M126 12C176 4 218 28 228 74C236 112 192 146 146 138C104 130 98 34 126 12Z"
          fill="url(#tn-map-park)"
          fillOpacity="0.82"
        />
        <path
          d="M18 308C68 294 124 320 132 364C138 398 92 420 42 406C8 396 -6 322 18 308Z"
          fill="#14b8a6"
          fillOpacity="0.72"
        />
        <path
          d="M206 516C258 498 326 520 344 574C358 616 306 644 248 634C198 624 176 534 206 516Z"
          fill="url(#tn-map-park)"
          fillOpacity="0.86"
        />

        {/* Winding cobalt river sweeping directly behind Dynamic Pill and Fluid Tray */}
        <path
          d="M-24 148C56 124 114 214 196 196C272 178 304 116 390 138L390 194C310 176 276 238 194 252C104 268 48 182 -24 206Z"
          fill="url(#tn-map-river)"
          fillOpacity="0.92"
        />
        <path
          d="M-20 486C62 462 128 536 226 516C296 502 332 454 388 468L388 518C328 504 292 554 220 568C118 588 54 514 -20 538Z"
          fill="url(#tn-map-river)"
          fillOpacity="0.85"
        />

        {/* Bold coral & amber arterial transit avenues (high contrast under glass edges) */}
        <path
          d="M-10 88L374 264"
          stroke="#f97316"
          strokeWidth="12"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
        <path d="M-10 88L374 264" stroke="#fff7ed" strokeWidth="2.5" strokeDasharray="10 10" />
        <path d="M78 -10L272 650" stroke="#ffffff" strokeWidth="14" strokeOpacity="0.94" />
        <path d="M286 -10L98 650" stroke="#f59e0b" strokeWidth="9" strokeOpacity="0.82" />
        <path d="M-12 362L376 334" stroke="#ec4899" strokeWidth="8" strokeOpacity="0.72" />

        {/* Active glowing walking route polyline */}
        <path
          d="M118 548C136 468 172 418 192 356C210 302 184 258 214 204"
          stroke="#ffffff"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M118 548C136 468 172 418 192 356C210 302 184 258 214 204"
          stroke="url(#tn-map-route)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Destination Beacon */}
        <circle cx="214" cy="204" r="24" fill="#0b7fff" fillOpacity="0.22" />
        <circle cx="214" cy="204" r="10" fill="#ffffff" />
        <circle cx="214" cy="204" r="6" fill="#0b7fff" />

        {/* Origin Marker */}
        <circle cx="118" cy="548" r="9" fill="#ffffff" />
        <circle cx="118" cy="548" r="5" fill="#7c3aed" />
      </svg>
    </div>
  );
}

function PhoneBezel({
  label,
  statusTone = "auto",
  children,
}: {
  label: string;
  statusTone?: "auto" | "light-ink" | "dark-ink";
  children: React.ReactNode;
}) {
  const statusTextClass =
    statusTone === "light-ink"
      ? "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
      : statusTone === "dark-ink"
        ? "text-[#09090b]"
        : "text-[var(--tone-ink)]";

  return (
    <div className="flex w-full max-w-[376px] flex-col items-center gap-2.5">
      <div className="w-full rounded-[44px] border border-[var(--tone-border-strong)] bg-[#0c0c0f] p-[8px] shadow-[var(--tone-shadow-lg)] dark:border-white/15">
        <div className="relative flex h-[660px] w-full flex-col overflow-hidden rounded-[36px] bg-[var(--tone-bg)] text-[var(--tone-ink)]">
          {/* Transparent Overlay iOS Status Bar + Dynamic Island */}
          <div
            className={[
              "pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 pt-2.5 pb-1 text-[11px] font-semibold",
              statusTextClass,
            ].join(" ")}
          >
            <span className="tone-tabular">9:41</span>
            <span
              aria-hidden="true"
              className="h-[22px] w-[88px] rounded-full bg-[#09090b] ring-1 ring-white/15"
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
            <span className="h-1 w-28 rounded-full bg-black/25 backdrop-blur-sm dark:bg-white/30" />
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

function MobileShowcaseInner({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();

  // Unified live optical state shared across BOTH phones & Settings tab (zero dead state!)
  const [frost, setFrost] = React.useState<number>(22);
  const [hapticCue, setHapticCue] = React.useState<boolean>(true);
  const optics = React.useMemo(() => resolveToneGlassOptics(frost), [frost]);

  // Phone 1 state: Gallery / Media / Swipeable Journal
  const [phoneTab, setPhoneTab] = React.useState<PhoneTab>("gallery");
  const [journal, setJournal] = React.useState<PhotoJournalItem[]>(() => [...INITIAL_JOURNAL]);
  const [isPlaying, setIsPlaying] = React.useState<boolean>(true);
  const [sheetOpen, setSheetOpen] = React.useState<boolean>(false);
  const phone1ScrollRef = React.useRef<HTMLDivElement | null>(null);
  const scrollDirectionRef = React.useRef<1 | -1>(1);

  // Phone 2 state: City Explorer + Dynamic Pill + Fluid Glass Tray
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
      { id: "gallery", label: isZh ? "画廊" : "Gallery", icon: <Home size={18} /> },
      {
        id: "alerts",
        label: isZh ? "精选" : "Picks",
        icon: <Bell size={18} />,
        badge: journal.length,
      },
      { id: "settings", label: isZh ? "光学" : "Optics", icon: <Settings size={18} /> },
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
          ? Math.round(maxScroll * 0.72)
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

  return (
    <div
      style={{
        backgroundColor: "var(--tone-bg-recessed)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-full w-full flex-col items-center gap-6 px-4 py-6 antialiased @3xl:px-6 @3xl:py-8"
    >
      {/* Live Optical Calibration Strip — 100% Wired to Every Glass Surface in Both iPhones */}
      <div className="w-full max-w-[900px] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {FROST_PRESETS.map((preset) => {
              const active = frost === preset.frost;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setFrost(preset.frost)}
                  aria-pressed={active}
                  className={[
                    "tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-pill)] border px-2.5 py-1 text-xs font-medium transition-colors",
                    active
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? preset.zh : preset.en}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-tabular rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-1 text-[11px] text-[var(--tone-ink-muted)]"
            >
              blur {optics.blurPx}px · Snell {optics.refractionScale}px · RGB ±{optics.dispersionPx}
              px
            </span>

            <ToneButton variant="outline" size="sm" onClick={handleAutoScrollOptics}>
              <ArrowDownUp size={13} />
              <span>{isZh ? "滚过折射" : "Scroll Optics"}</span>
            </ToneButton>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <span className="shrink-0 text-xs font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "连续雾度" : "Glass Frost"}
          </span>
          <div className="min-w-0 flex-1">
            <ToneSlider
              value={frost}
              onValueChange={setFrost}
              min={0}
              max={100}
              aria-label={isZh ? "全局液态玻璃雾度" : "Global Liquid Glass frost"}
              formatValue={(v) => `${v}%`}
            />
          </div>
        </div>
      </div>

      {/* Side-by-Side Dual iPhone 26 Showcase (@3xl = 768px guarantees dual columns on 1440px desktop) */}
      <div className="grid w-full max-w-[900px] grid-cols-1 place-items-center gap-8 @3xl:grid-cols-2">
        {/* PHONE 1: Spatial Photo Gallery, Audio & Floating Glass Header/TabBar */}
        <PhoneBezel
          statusTone="auto"
          label={
            isZh
              ? "全幅穿透滚动 · 液态玻璃顶栏与悬浮底栏"
              : "Full-Bleed Scroll · Liquid Glass Header & TabBar"
          }
        >
          {/* Floating Liquid Glass Header Overlaid Directly Over Scrolling Artwork */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 pt-[34px]">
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
              <div className="space-y-3.5 px-3.5 pt-[98px] pb-28">
                {/* Vivid Optical Test Band right inside Settings so dragging slider shows immediate live change */}
                <div className="relative h-40 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)]">
                  <PavilionHeroArtwork />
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
                      label={isZh ? "玻璃雾度（实时同步双机）" : "Glass frost (live sync)"}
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
              <div className="pb-28">
                {/* Edge-to-Edge Architectural Sunburst Photo Hero (Extends Under Status Bar & Glass Header) */}
                <div className="relative h-[258px] w-full overflow-hidden">
                  <PavilionHeroArtwork />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                  <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2 text-white">
                    <div>
                      <div className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium backdrop-blur-md">
                        <Camera size={10} />
                        <span>Display P3 · HDR</span>
                      </div>
                      <h3 className="mt-1.5 text-base leading-tight font-semibold tracking-[-0.02em]">
                        {isZh ? "巴塞罗那展馆 · 午后光影" : "Barcelona Pavilion · Sunlight"}
                      </h3>
                    </div>
                    <ToneGlass
                      frost={frost}
                      tone="dark"
                      interactive
                      rounded="pill"
                      className="shrink-0 px-2.5 py-1 text-[11px] font-medium"
                    >
                      24mm
                    </ToneGlass>
                  </div>
                </div>

                <div className="space-y-3.5 px-3.5 pt-3.5">
                  {/* Vivid 2-Col Atmospheric Weather & Prismatic Calibration Tiles */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div
                      style={{
                        background:
                          "linear-gradient(145deg, #0369a1 0%, #2563eb 52%, #f59e0b 100%)",
                      }}
                      className="relative overflow-hidden rounded-[var(--tone-radius-xl)] p-3 text-white shadow-[var(--tone-shadow-xs)]"
                    >
                      <div className="flex items-center justify-between text-[11px] opacity-90">
                        <span>{isZh ? "镰仓海岸" : "Kamakura"}</span>
                        <SunMedium size={14} />
                      </div>
                      <div className="tone-tabular mt-3 text-2xl leading-none font-semibold tracking-[-0.03em]">
                        19°
                      </div>
                      <div className="mt-1.5 text-[10px] opacity-85">
                        {isZh ? "晴朗 · 能见度 18km" : "Clear · Vis 18km"}
                      </div>
                    </div>

                    <div
                      style={{
                        background:
                          "repeating-linear-gradient(125deg, #0ea5e9 0 18px, #ec4899 18px 36px, #f59e0b 36px 54px, #10b981 54px 72px)",
                      }}
                      className="relative flex flex-col justify-between overflow-hidden rounded-[var(--tone-radius-xl)] p-3 text-white shadow-[var(--tone-shadow-xs)]"
                    >
                      <div className="inline-flex w-fit items-center gap-1 rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-medium backdrop-blur-sm">
                        <Sparkles size={10} />
                        <span>Prism</span>
                      </div>
                      <div className="rounded-[var(--tone-radius-md)] bg-black/40 px-2 py-1 text-[10px] leading-tight font-medium backdrop-blur-sm">
                        {isZh ? "滚过底栏观察棱边折射" : "Scroll past dock for optics"}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Spatial Audio Media Card */}
                  <div
                    style={{
                      background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 48%, #be185d 100%)",
                    }}
                    className="rounded-[var(--tone-radius-xl)] p-3.5 text-white shadow-[var(--tone-shadow-sm)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div
                          style={{
                            background:
                              "linear-gradient(135deg, #38bdf8 0%, #f472b6 55%, #fde047 100%)",
                          }}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] shadow-inner"
                        >
                          <Headphones size={18} className="text-white drop-shadow" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold">Aqua · Spatial Audio</div>
                          <div className="truncate text-[11px] text-white/75">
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
                        className="tone-pressable inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/30"
                      >
                        {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                      </button>
                    </div>
                    <div className="mt-3 space-y-1">
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
                        <div
                          style={{ width: isPlaying ? "44%" : "40%" }}
                          className="h-full rounded-full bg-white transition-[width] duration-300"
                        />
                      </div>
                      <div className="tone-tabular flex justify-between font-mono text-[10px] text-white/70">
                        <span>01:42</span>
                        <span>04:28</span>
                      </div>
                    </div>
                  </div>

                  {/* Swipeable Editorial Photography Journal (Extends Well Below Tab Bar for Continuous Scroll Refraction) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-0.5 text-[11px] text-[var(--tone-ink-faint)]">
                      <span>
                        {isZh
                          ? "左滑条目置顶/归档 · 上下滚动看折射"
                          : "Swipe left to pin/archive · Scroll for optics"}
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
                                className="h-9 w-9 shrink-0 rounded-[9px] ring-1 ring-black/10 ring-inset"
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
                                <div className="mt-0.5 truncate text-[11px] text-[var(--tone-ink-muted)]">
                                  {isZh ? item.metaZh : item.metaEn}
                                </div>
                              </div>
                            </div>
                            <div className="flex shrink-0 flex-col items-end gap-1">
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

          {/* Floating Liquid Glass Bottom TabBar Hovering Directly Over Colorful Content */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-20 px-3">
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

          {/* Contained Action Sheet — Opens Cleanly INSIDE Phone 1 Bezel (Never Escapes to Desktop) */}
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

        {/* PHONE 2: City Explorer — Full-Bleed Vector Map + Dynamic Pill + Height-Morphing Fluid Glass Tray */}
        <PhoneBezel
          statusTone="dark-ink"
          label={
            isZh
              ? "全幅彩色地图 · 灵动胶囊与流体玻璃托盘"
              : "Full-Bleed Vector Map · Dynamic Pill & Fluid Tray"
          }
        >
          {/* Full-Bleed Vibrant Vector City Map Underneath All Glass Overlays */}
          <CityVectorMapBackdrop zoom={mapZoom} />

          {/* Floating Liquid Glass Header Over Map */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 pt-[34px]">
            <div className="pointer-events-auto">
              <ToneMobileHeader
                title={isZh ? "表参道探索" : "Omotesando"}
                align="center"
                sticky={false}
                bordered={false}
                glass
                frost={frost}
                glassTone="light"
                left={<Compass size={16} className="text-[#09090b]" />}
                right={
                  <span className="tone-tabular rounded-full bg-[#09090b]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#09090b]">
                    350m
                  </span>
                }
              />
            </div>
          </div>

          {/* Interactive Dynamic Pill + Activity Switcher Floating Over River & Boulevards */}
          <div className="relative z-20 flex flex-1 flex-col justify-between px-3 pt-[94px] pb-5">
            <div className="space-y-2.5">
              <div className="flex justify-center">
                <ToneDynamicPill
                  status={currentPill.status}
                  label={currentPill.label}
                  detail={currentPill.detail}
                  icon={currentPill.icon}
                  expanded={pillExpanded}
                  onExpandedChange={setPillExpanded}
                  frost={frost}
                  glassTone="light"
                  locale={locale}
                  expandedContent={
                    <p className="text-xs leading-relaxed text-[#18181b]">{currentPill.body}</p>
                  }
                />
              </div>

              {/* Compact Glass Activity Selector & Floating Map Zoom Controls */}
              <div className="flex items-start justify-between gap-2 pt-1">
                <ToneGlass
                  frost={frost}
                  tone="light"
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
                          "tone-focus cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                          active ? "bg-[#09090b] text-white" : "text-[#27272a] hover:bg-black/10",
                        ].join(" ")}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </ToneGlass>

                <ToneGlass
                  frost={frost}
                  tone="light"
                  interactive
                  rounded="xl"
                  className="flex flex-col divide-y divide-black/10 p-0.5"
                >
                  <button
                    type="button"
                    aria-label={isZh ? "放大地图" : "Zoom in map"}
                    onClick={() => setMapZoom((z) => Math.min(1.28, Number((z + 0.14).toFixed(2))))}
                    className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[10px] text-[#09090b] hover:bg-black/10"
                  >
                    <Plus size={13} />
                  </button>
                  <button
                    type="button"
                    aria-label={isZh ? "缩小地图" : "Zoom out map"}
                    onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.14).toFixed(2))))}
                    className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[10px] text-[#09090b] hover:bg-black/10"
                  >
                    <Minus size={13} />
                  </button>
                </ToneGlass>
              </div>
            </div>

            {/* Inline Height-Morphing Liquid Glass Fluid Tray Directly Over River & Arterial Roads */}
            <ToneFluidTray
              open
              placement="inline"
              surface="glass"
              frost={frost}
              glassTone="light"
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
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-[var(--tone-radius-md)] border border-black/10 bg-white/55 p-2 text-[#09090b]">
                      <div className="text-[10px] text-[#52525b]">{isZh ? "距离" : "Dist"}</div>
                      <div className="tone-tabular mt-0.5 font-semibold">350m</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] border border-black/10 bg-white/55 p-2 text-[#09090b]">
                      <div className="text-[10px] text-[#52525b]">{isZh ? "耗时" : "ETA"}</div>
                      <div className="tone-tabular mt-0.5 font-semibold">5 min</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] border border-black/10 bg-white/55 p-2 text-[#09090b]">
                      <div className="text-[10px] text-[#52525b]">{isZh ? "评分" : "Rating"}</div>
                      <div className="tone-tabular mt-0.5 font-semibold">4.9 ★</div>
                    </div>
                  </div>
                  <ToneButton
                    variant="primary"
                    size="md"
                    className="w-full"
                    onClick={() => setTrayStep("route")}
                  >
                    <MapPin size={14} />
                    <span>{isZh ? "规划路线" : "Plan Route"}</span>
                  </ToneButton>
                </div>
              )}

              {trayStep === "route" && (
                <div className="space-y-3">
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
                  <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-black/10 bg-white/55 px-3 py-2 text-[#09090b]">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                      <Footprints size={13} className="text-[#059669]" />
                      <span>{isZh ? "优先林荫步道" : "Prefer shaded walkway"}</span>
                    </span>
                    <ToneSwitch checked={shadedPath} onCheckedChange={setShadedPath} />
                  </div>
                  <ToneButton
                    variant="primary"
                    size="md"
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
                    <Navigation size={14} />
                    <span>{isZh ? "开始实时导航" : "Start Guidance"}</span>
                  </ToneButton>
                </div>
              )}

              {trayStep === "nav" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-black/10 bg-white/60 p-2.5 text-[#09090b]">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0b7fff]/15 text-[#0b7fff]">
                      <CheckCircle2 size={16} />
                    </span>
                    <div className="min-w-0 flex-1 text-xs">
                      <div className="font-semibold">
                        {isZh ? "沿林荫大道直行 120m" : "Walk straight 120m"}
                      </div>
                      <div className="text-[11px] text-[#52525b]">
                        {isZh ? "预计 09:46 抵达北侧玻璃入口" : "Arrive North Glass Entrance 09:46"}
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

export default function ToneMobileShowcase({ locale = "zh" }: { locale?: Locale }) {
  return (
    <ToneLocaleProvider locale={locale}>
      <ToneMotionRoot>
        <ToneTooltipProvider>
          <ToneToaster position="bottom-right">
            <MobileShowcaseInner locale={locale} />
          </ToneToaster>
        </ToneTooltipProvider>
      </ToneMotionRoot>
    </ToneLocaleProvider>
  );
}
