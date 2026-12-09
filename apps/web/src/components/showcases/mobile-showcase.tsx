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
  swatchToken: string;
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
    swatchToken: "var(--tone-neutral-600)",
    tag: "RAW",
  },
  {
    id: "p2",
    titleZh: "东京表参道雨夜街景",
    titleEn: "Omotesando Rain Street",
    metaZh: "35mm · 景深合成 · 暗光校准",
    metaEn: "35mm · Depth Fusion · Night",
    time: "21:18",
    swatchToken: "var(--tone-neutral-800)",
    tag: "35mm",
  },
  {
    id: "p3",
    titleZh: "巴塞罗那展馆午后百叶",
    titleEn: "Barcelona Pavilion Louvers",
    metaZh: "24mm · 建筑几何 · 影调校准",
    metaEn: "24mm · Architectural Geometry",
    time: "14:05",
    swatchToken: "var(--tone-neutral-500)",
    tag: "HDR",
  },
  {
    id: "p4",
    titleZh: "冰岛黑沙滩低空航拍",
    titleEn: "Reynisfjara Aerial Study",
    metaZh: "4K 60fps · ProRes Log · 海岸线",
    metaEn: "4K 60fps · ProRes Log · Coastline",
    time: "昨天",
    swatchToken: "var(--tone-neutral-700)",
    tag: "4K",
  },
  {
    id: "p5",
    titleZh: "挪威峡湾暮光延时序列",
    titleEn: "Tromso Fjord Dusk Timelapse",
    metaZh: "14mm · 240 帧合成 · 空间音频",
    metaEn: "14mm · 240 frames · Spatial Audio",
    time: "周三",
    swatchToken: "var(--tone-neutral-400)",
    tag: "P3",
  },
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

/** Token-driven architectural concrete pavilion backdrop — adapts cleanly across Light & Dark */
function ArchitecturalHeroBackdrop() {
  return (
    <svg
      viewBox="0 0 360 196"
      fill="none"
      className="h-full w-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="360" height="196" fill="var(--tone-bg-recessed)" />

      {/* Subtle architectural hairline elevation grid */}
      <g stroke="var(--tone-border-strong)" strokeOpacity="0.45" strokeWidth="1">
        <line x1="0" y1="48" x2="360" y2="48" />
        <line x1="0" y1="92" x2="360" y2="92" />
        <line x1="90" y1="0" x2="90" y2="144" />
        <line x1="180" y1="0" x2="180" y2="144" />
        <line x1="270" y1="0" x2="270" y2="144" />
      </g>

      {/* Monolithic architectural pavilion slab & terrace */}
      <polygon points="0,132 168,92 360,114 360,144 0,144" fill="var(--tone-neutral-800)" />
      <rect x="0" y="138" width="360" height="58" fill="var(--tone-neutral-900)" />

      {/* Single subtle Flexoki horizon rule */}
      <rect x="24" y="138" width="312" height="1.5" fill="var(--tone-accent)" fillOpacity="0.7" />
      <rect
        x="32"
        y="156"
        width="124"
        height="2"
        rx="1"
        fill="var(--tone-neutral-400)"
        fillOpacity="0.28"
      />
      <rect
        x="216"
        y="164"
        width="92"
        height="2"
        rx="1"
        fill="var(--tone-neutral-400)"
        fillOpacity="0.2"
      />
    </svg>
  );
}

/** Token-driven architectural cartography — zero hardcoded hex, adapts seamlessly to Light & Dark */
function ArchitecturalMapBackdrop({ zoom }: { zoom: number }) {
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
        <rect width="360" height="600" fill="var(--tone-bg-stage)" />

        {/* Urban architectural city blocks */}
        <g fill="var(--tone-bg-surface)" stroke="var(--tone-border)" strokeWidth="0.9">
          <rect x="16" y="18" width="92" height="72" rx="10" />
          <rect x="248" y="24" width="96" height="84" rx="10" />
          <rect x="18" y="188" width="104" height="74" rx="10" />
          <rect x="224" y="218" width="118" height="86" rx="10" />
          <rect x="18" y="388" width="116" height="86" rx="10" />
          <rect x="238" y="426" width="104" height="92" rx="10" />
          <rect x="142" y="284" width="66" height="58" rx="8" />
        </g>

        {/* Muted botanical parks */}
        <path
          d="M126 10C172 4 214 26 224 66C232 98 192 126 148 118C108 110 102 32 126 10Z"
          fill="var(--tone-success-soft)"
        />
        <path
          d="M14 286C58 274 108 298 116 336C122 366 80 384 36 372C6 364 -4 298 14 286Z"
          fill="var(--tone-success-soft)"
          fillOpacity="0.82"
        />
        <path
          d="M214 484C262 468 324 488 340 536C352 574 304 598 250 588C204 578 186 500 214 484Z"
          fill="var(--tone-success-soft)"
        />

        {/* Quiet river */}
        <path
          d="M-24 134C56 112 114 196 196 178C272 162 304 104 390 124L390 168C310 152 276 210 194 222C104 236 48 158 -24 180Z"
          fill="var(--tone-info-soft)"
        />
        <path
          d="M-20 452C62 430 128 498 226 478C296 464 332 422 388 434L388 474C328 462 292 508 220 520C118 538 54 470 -20 492Z"
          fill="var(--tone-info-soft)"
        />

        {/* Secondary neighborhood street grid */}
        <g stroke="var(--tone-border)" strokeWidth="2.5">
          <line x1="-10" y1="98" x2="370" y2="98" />
          <line x1="-10" y1="268" x2="370" y2="268" />
          <line x1="-10" y1="352" x2="370" y2="352" />
          <line x1="132" y1="-10" x2="132" y2="610" />
          <line x1="230" y1="-10" x2="230" y2="610" />
        </g>

        {/* Primary boulevards */}
        <g stroke="var(--tone-border-strong)" strokeLinecap="round">
          <path d="M-12 78L374 238" strokeWidth="10" />
          <path d="M84 -10L264 610" strokeWidth="11" />
          <path d="M288 -10L106 610" strokeWidth="8.5" />
          <path d="M-12 336L376 314" strokeWidth="8" />
        </g>
        <g stroke="var(--tone-bg-surface)" strokeLinecap="round">
          <path d="M-12 78L374 238" strokeWidth="7.5" />
          <path d="M84 -10L264 610" strokeWidth="8.5" />
          <path d="M288 -10L106 610" strokeWidth="6" />
          <path d="M-12 336L376 314" strokeWidth="5.5" />
        </g>

        {/* Single Functional Accent Walking Route */}
        <path
          d="M126 512C142 438 176 392 194 334C210 284 188 242 214 192"
          stroke="var(--tone-bg-surface)"
          strokeWidth="9.5"
          strokeLinecap="round"
        />
        <path
          d="M126 512C142 438 176 392 194 334C210 284 188 242 214 192"
          stroke="var(--tone-accent)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Destination Beacon */}
        <circle cx="214" cy="192" r="20" fill="var(--tone-accent)" fillOpacity="0.18" />
        <circle cx="214" cy="192" r="8" fill="var(--tone-bg-surface)" />
        <circle cx="214" cy="192" r="4.5" fill="var(--tone-accent)" />

        {/* Origin Marker */}
        <circle cx="126" cy="512" r="7.5" fill="var(--tone-bg-surface)" />
        <circle cx="126" cy="512" r="4" fill="var(--tone-accent)" />
      </svg>
    </div>
  );
}

function PhoneBezel({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex w-full max-w-[372px] flex-col items-center gap-2">
      <div className="w-full rounded-[42px] border border-[var(--tone-border-strong)] bg-[var(--tone-neutral-950)] p-[7px] shadow-[var(--tone-shadow-lg)]">
        <div className="relative flex h-[600px] w-full flex-col overflow-hidden rounded-[35px] bg-[var(--tone-bg)] text-[var(--tone-ink)]">
          {/* Status Bar + Dynamic Island */}
          <div className="pointer-events-none relative z-30 flex shrink-0 items-center justify-between bg-transparent px-6 pt-2.5 pb-1 text-[11px] font-semibold text-[var(--tone-ink)]">
            <span className="tone-tabular">9:41</span>
            <span
              aria-hidden="true"
              className="h-[20px] w-[84px] rounded-full bg-[var(--tone-neutral-950)] ring-1 ring-[var(--tone-border)]"
            />
            <span className="inline-flex items-center gap-1.5">
              <Wifi size={12} />
              <span className="inline-flex h-[10px] w-[18px] items-center rounded-[3px] border border-current p-[1px]">
                <span className="h-full w-3 rounded-[1.5px] bg-current" />
              </span>
            </span>
          </div>

          {/* Interactive Screen Container */}
          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>

          {/* Home Indicator */}
          <div className="pointer-events-none absolute inset-x-0 bottom-1.5 z-30 flex justify-center">
            <span className="h-1 w-28 rounded-full bg-[var(--tone-border-strong)]" />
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

  // Phone 1 state
  const [phoneTab, setPhoneTab] = React.useState<PhoneTab>("gallery");
  const [journal, setJournal] = React.useState<PhotoJournalItem[]>(() => [...INITIAL_JOURNAL]);
  const [isPlaying, setIsPlaying] = React.useState<boolean>(true);
  const [hapticCue, setHapticCue] = React.useState<boolean>(true);
  const [autoSyncRaw, setAutoSyncRaw] = React.useState<boolean>(true);
  const [sheetOpen, setSheetOpen] = React.useState<boolean>(false);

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
      { id: "settings", label: isZh ? "设置" : "Settings", icon: <Settings size={17} /> },
    ],
    [isZh, journal.length]
  );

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
        ? "沿青山通直行 120m 右转，预计 09:46 抵达表参道展馆。"
        : "Continue 120m on Aoyama-dori, then turn right. ETA 09:46.",
    },
    audio: {
      status: "success",
      label: isZh ? "空间音频 · Aqua" : "Spatial · Aqua",
      detail: "01:42",
      icon: <Headphones size={13} />,
      body: isZh
        ? "头部追踪已开启 · 无损 24-bit / 96kHz 输出。"
        : "Head tracking active · Lossless 24-bit / 96kHz output.",
    },
    airdrop: {
      status: "loading",
      label: isZh ? "隔空投送 · 48MP" : "AirDrop · 48MP",
      detail: "84%",
      icon: <Send size={13} />,
      body: isZh
        ? "正在向 MacBook Studio 传输 3 张 ProRAW 样片（约 2 秒）。"
        : "Sending 3 ProRAW captures to MacBook Studio (~2s left).",
    },
  };

  const currentPill = pillMeta[activity];

  return (
    <div
      ref={rootRef}
      style={{
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="tone-stage-canvas @container flex min-h-full w-full flex-col items-center justify-center px-4 py-6 antialiased @3xl:px-6"
    >
      {/* Side-by-Side Dual Mobile Preview */}
      <div className="grid w-full max-w-[840px] grid-cols-1 place-items-center gap-6 @3xl:grid-cols-2">
        {/* PHONE 1: Editorial Gallery & Swipe List */}
        <PhoneBezel label={isZh ? "画廊" : "Gallery"}>
          <div className="shrink-0 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)]">
            <ToneMobileHeader
              title={
                phoneTab === "gallery"
                  ? isZh
                    ? "摄影画廊"
                    : "Gallery"
                  : phoneTab === "alerts"
                    ? isZh
                      ? "今日精选"
                      : "Picks"
                    : isZh
                      ? "偏好设置"
                      : "Settings"
              }
              align="left"
              sticky={false}
              bordered={false}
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

          {/* Scrollable Content with Generous Bottom Clearance (pb-20) */}
          <div className="tone-scrollbar min-h-0 flex-1 overflow-y-auto bg-[var(--tone-bg)]">
            {phoneTab === "settings" ? (
              <div className="space-y-3 px-3.5 pt-3.5 pb-20">
                <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                  <div className="flex items-center justify-between px-3.5 py-3">
                    <div>
                      <div className="text-xs font-medium text-[var(--tone-ink)]">
                        {isZh ? "操作提示反馈" : "Tactile toast cues"}
                      </div>
                      <div className="text-[11px] text-[var(--tone-ink-muted)]">
                        {isZh ? "切换与置顶时提示" : "Show confirmation on actions"}
                      </div>
                    </div>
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
                  <div className="flex items-center justify-between px-3.5 py-3">
                    <div>
                      <div className="text-xs font-medium text-[var(--tone-ink)]">
                        {isZh ? "Wi-Fi 自动同步 RAW" : "Auto-sync RAW on Wi-Fi"}
                      </div>
                      <div className="text-[11px] text-[var(--tone-ink-muted)]">
                        {isZh ? "原图归档至工作区" : "Archive originals to workspace"}
                      </div>
                    </div>
                    <ToneSwitch checked={autoSyncRaw} onCheckedChange={setAutoSyncRaw} />
                  </div>
                </ToneCard>

                <ToneButton
                  variant="outline"
                  size="md"
                  className="w-full"
                  onClick={() => setSheetOpen(true)}
                >
                  {isZh ? "打开快捷操作表" : "Open Action Sheet"}
                </ToneButton>
              </div>
            ) : (
              <div className="space-y-3 pb-20">
                {/* Architectural Hero */}
                <div className="relative h-[184px] w-full overflow-hidden border-b border-[var(--tone-border)]">
                  <ArchitecturalHeroBackdrop />
                  <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2 text-[var(--tone-neutral-0)]">
                    <div>
                      <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-neutral-700)] bg-[var(--tone-neutral-950)]/80 px-2 py-0.5 text-[10px] font-medium">
                        <Camera size={10} />
                        <span>Display P3 · RAW</span>
                      </div>
                      <h3 className="mt-1.5 text-[15px] leading-tight font-semibold tracking-[-0.02em]">
                        {isZh ? "巴塞罗那展馆 · 午后光影" : "Barcelona Pavilion · Sunlight"}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-neutral-700)] bg-[var(--tone-neutral-950)]/80 px-2 py-0.5 font-mono text-[10.5px] font-medium">
                      24mm
                    </span>
                  </div>
                </div>

                <div className="space-y-3 px-3.5">
                  {/* 2-Col Editorial Cards (100% Token-Driven Neutral Surfaces) */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                      <div className="flex items-center justify-between text-[11px] text-[var(--tone-ink-muted)]">
                        <span>{isZh ? "镰仓海岸" : "Kamakura"}</span>
                        <SunMedium size={13} className="text-[var(--tone-accent)]" />
                      </div>
                      <div className="tone-tabular mt-2 text-2xl leading-none font-semibold tracking-[-0.03em] text-[var(--tone-ink)]">
                        19°
                      </div>
                      <div className="mt-1.5 text-[10.5px] text-[var(--tone-ink-muted)]">
                        {isZh ? "晴朗 · 能见度 18km" : "Clear · Vis 18km"}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                      <div className="flex items-center justify-between text-[10px] text-[var(--tone-ink-faint)]">
                        <span className="font-mono">LENS</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
                      </div>
                      <div>
                        <div className="tone-tabular font-mono text-sm font-semibold tracking-tight text-[var(--tone-ink)]">
                          35mm f/1.8
                        </div>
                        <div className="mt-1.5 flex items-end gap-1" aria-hidden="true">
                          {[28, 44, 36, 60, 48, 84, 56].map((h, i) => (
                            <span
                              key={i}
                              style={{
                                height: `${Math.round(h * 0.22)}px`,
                                backgroundColor:
                                  i === 5 ? "var(--tone-accent)" : "var(--tone-border-strong)",
                              }}
                              className="flex-1 rounded-t-[1.5px]"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Token-Driven Audio Playback Card */}
                  <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
                          <Headphones size={16} />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-[var(--tone-ink)]">
                            Aqua · Spatial Audio
                          </div>
                          <div className="truncate text-[10.5px] text-[var(--tone-ink-muted)]">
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
                        className="tone-focus tone-pressable inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)]"
                      >
                        {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                      </button>
                    </div>
                    <div className="mt-2.5 space-y-1">
                      <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
                        <div
                          style={{ width: isPlaying ? "44%" : "40%" }}
                          className="h-full rounded-full bg-[var(--tone-ink)] transition-[width] duration-300"
                        />
                      </div>
                      <div className="tone-tabular flex justify-between font-mono text-[10px] text-[var(--tone-ink-faint)]">
                        <span>01:42</span>
                        <span>04:28</span>
                      </div>
                    </div>
                  </div>

                  {/* Swipeable Editorial Journal */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between px-0.5 text-[10.5px] text-[var(--tone-ink-faint)]">
                      <span>{isZh ? "左滑操作" : "Swipe left"}</span>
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
                        className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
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
                          <div className="flex items-center justify-between gap-2.5 px-3 py-2.5">
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span
                                style={{ backgroundColor: item.swatchToken }}
                                className="h-8 w-8 shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)]"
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

          {/* Docked Bottom TabBar — Never Occludes Scrollable List Items */}
          <div className="shrink-0 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] pb-3">
            <ToneBottomTabBar
              items={tabItems}
              activeId={phoneTab}
              onChange={(id) => {
                setPhoneTab(id as PhoneTab);
                notifyHaptic(
                  id === "gallery"
                    ? isZh
                      ? "切换到摄影画廊"
                      : "Switched to Gallery"
                    : id === "alerts"
                      ? isZh
                        ? "切换到今日精选"
                        : "Switched to Picks"
                      : isZh
                        ? "切换到偏好设置"
                        : "Switched to Settings"
                );
              }}
              position="static"
              variant="bar"
              locale={locale}
            />
          </div>

          {/* Contained Action Sheet */}
          <ToneActionSheet
            contained
            open={sheetOpen}
            onClose={() => setSheetOpen(false)}
            title={isZh ? "相册快捷操作" : "Gallery Actions"}
            locale={locale}
            actions={[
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

        {/* PHONE 2: Token-Driven Map Explorer + Dynamic Pill + Fluid Tray */}
        <PhoneBezel label={isZh ? "地图" : "Maps"}>
          <ArchitecturalMapBackdrop zoom={mapZoom} />

          {/* Header Overlay */}
          <div className="relative z-20 shrink-0">
            <ToneMobileHeader
              title={isZh ? "表参道探索" : "Omotesando"}
              align="center"
              sticky={false}
              bordered={false}
              glass
              glassTone={mapGlassTone}
              left={<Compass size={16} className="text-[var(--tone-ink)]" />}
              right={
                <span className="tone-tabular rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--tone-ink)]">
                  350m
                </span>
              }
            />
          </div>

          {/* Overlay Controls + Inline Fluid Tray */}
          <div className="relative z-20 flex min-h-0 flex-1 flex-col justify-between px-3 pt-2 pb-6">
            <div className="space-y-2">
              <div className="flex justify-center">
                <ToneDynamicPill
                  status={currentPill.status}
                  label={currentPill.label}
                  detail={currentPill.detail}
                  icon={currentPill.icon}
                  expanded={pillExpanded}
                  onExpandedChange={setPillExpanded}
                  glassTone={mapGlassTone}
                  locale={locale}
                  expandedContent={
                    <p className="text-xs leading-relaxed text-[var(--tone-ink)]">
                      {currentPill.body}
                    </p>
                  }
                />
              </div>

              <div className="flex items-start justify-between gap-2 pt-0.5">
                <ToneGlass
                  tone={mapGlassTone}
                  interactive
                  rounded="lg"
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
                          "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-0.5 text-[11px] font-medium transition-colors",
                          active
                            ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                            : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                        ].join(" ")}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </ToneGlass>

                <ToneGlass
                  tone={mapGlassTone}
                  interactive
                  rounded="lg"
                  className="flex flex-col divide-y divide-[var(--tone-border)] p-0.5"
                >
                  <button
                    type="button"
                    aria-label={isZh ? "放大地图" : "Zoom in map"}
                    onClick={() => setMapZoom((z) => Math.min(1.28, Number((z + 0.14).toFixed(2))))}
                    className="tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    type="button"
                    aria-label={isZh ? "缩小地图" : "Zoom out map"}
                    onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.14).toFixed(2))))}
                    className="tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <Minus size={12} />
                  </button>
                </ToneGlass>
              </div>
            </div>

            <ToneFluidTray
              open
              placement="inline"
              surface="glass"
              glassTone={mapGlassTone}
              viewKey={trayStep}
              title={
                trayStep === "spot"
                  ? isZh
                    ? "表参道展馆"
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
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink)]">
                      <div className="text-[10px] text-[var(--tone-ink-muted)]">
                        {isZh ? "距离" : "Dist"}
                      </div>
                      <div className="tone-tabular mt-0.5 font-semibold">350m</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink)]">
                      <div className="text-[10px] text-[var(--tone-ink-muted)]">
                        {isZh ? "耗时" : "ETA"}
                      </div>
                      <div className="tone-tabular mt-0.5 font-semibold">5 min</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink)]">
                      <div className="text-[10px] text-[var(--tone-ink-muted)]">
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
                  <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[var(--tone-ink)]">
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
                  <div className="flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink)]">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent)]">
                      <CheckCircle2 size={15} />
                    </span>
                    <div className="min-w-0 flex-1 text-xs">
                      <div className="font-semibold">
                        {isZh ? "沿林荫大道直行 120m" : "Walk straight 120m"}
                      </div>
                      <div className="text-[10.5px] text-[var(--tone-ink-muted)]">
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
