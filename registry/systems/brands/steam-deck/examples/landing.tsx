import {
  Activity,
  Bell,
  CloudCheck,
  Cpu,
  Gamepad2,
  Gauge,
  HardDrive,
  Newspaper,
  Play,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  StmAlert,
  StmButton,
  StmCompatBadge,
  StmCompatDisc,
  type StmCompatStatus,
  StmGameArt,
  type StmGameArtId,
  StmGlyphBar,
  StmIcon,
  StmPanel,
  StmStatusBar,
  StmSwitch,
  StmTag,
} from "../primitives";

interface DeckTitle {
  id: StmGameArtId;
  title: string;
  genre: { zh: string; en: string };
  compat: StmCompatStatus;
  runtime: string;
  playtime: string;
  lastPlayed: { zh: string; en: string };
  fpsTarget: number;
  tdpCap: number;
  storage: string;
  cloudStatus: { zh: string; en: string };
  achievements: { unlocked: number; total: number };
  summary: { zh: string; en: string };
}

const HOME_CAPSULES: DeckTitle[] = [
  {
    id: "valkyrie",
    title: "Valkyrie Drift EX",
    genre: { zh: "高速反重力竞速", en: "Anti-Grav Racer" },
    compat: "verified",
    runtime: "Proton 9.0-4",
    playtime: "42.6h",
    lastPlayed: { zh: "18 分钟前", en: "18m ago" },
    fpsTarget: 90,
    tdpCap: 11,
    storage: "18.4 GB · NVMe",
    cloudStatus: { zh: "云存档最新", en: "Cloud up to date" },
    achievements: { unlocked: 34, total: 42 },
    summary: {
      zh: "原生 1280×800 16:10 与 90Hz OLED 帧率锁定，开箱即用背键换挡布局与线性扳机压感。",
      en: "Native 1280×800 16:10 with 90Hz OLED frame lock, back-grip shifting, and analog trigger mapping.",
    },
  },
  {
    id: "bastion",
    title: "Hollow Bastion IX",
    genre: { zh: "类银河探索动作", en: "Atmospheric Action-RPG" },
    compat: "verified",
    runtime: "Linux Native Vulkan",
    playtime: "64.2h",
    lastPlayed: { zh: "昨天", en: "Yesterday" },
    fpsTarget: 60,
    tdpCap: 8,
    storage: "9.8 GB · NVMe",
    cloudStatus: { zh: "云存档最新", en: "Cloud up to date" },
    achievements: { unlocked: 49, total: 54 },
    summary: {
      zh: "8W 功耗墙下稳定 60 FPS，单次充满电可连续续航 4 小时 45 分钟，完整支持休眠即时恢复。",
      en: "Locked 60 FPS inside an 8W envelope for 4h 45m battery endurance with instant sleep-resume.",
    },
  },
  {
    id: "kurogane",
    title: "Kurogane Blade Zero",
    genre: { zh: "弹反剑戟动作", en: "Precision Blade Action" },
    compat: "verified",
    runtime: "Proton 9.0-4",
    playtime: "28.9h",
    lastPlayed: { zh: "2 天前", en: "2d ago" },
    fpsTarget: 90,
    tdpCap: 12,
    storage: "21.6 GB · NVMe",
    cloudStatus: { zh: "云存档最新", en: "Cloud up to date" },
    achievements: { unlocked: 26, total: 40 },
    summary: {
      zh: "90Hz 低延迟输入管线配合定制震动反馈，精准弹反判定帧与背键闪避即装即用。",
      en: "90Hz low-latency frame pipeline with tuned haptics and native back-grip parry bindings.",
    },
  },
  {
    id: "chrono",
    title: "Chrono Forge Tactics",
    genre: { zh: "回合制机甲战棋", en: "Mecha Tactics RPG" },
    compat: "playable",
    runtime: "Proton Experimental",
    playtime: "19.5h",
    lastPlayed: { zh: "3 天前", en: "3d ago" },
    fpsTarget: 45,
    tdpCap: 9,
    storage: "26.1 GB · microSD",
    cloudStatus: { zh: "等待 Wi-Fi 同步", en: "Queued for sync" },
    achievements: { unlocked: 18, total: 36 },
    summary: {
      zh: "全战役稳定运行，战术缩略图支持右触控板光标模式与快捷放大镜。",
      en: "Full campaign runs cleanly; right trackpad cursor and magnifier shortcut ready for tactical maps.",
    },
  },
  {
    id: "aether",
    title: "Aether Skyships",
    genre: { zh: "浮空群岛冒险", en: "Skyship Expedition" },
    compat: "verified",
    runtime: "Proton 9.0-4",
    playtime: "15.4h",
    lastPlayed: { zh: "5 天前", en: "5d ago" },
    fpsTarget: 60,
    tdpCap: 10,
    storage: "12.5 GB · microSD",
    cloudStatus: { zh: "云存档最新", en: "Cloud up to date" },
    achievements: { unlocked: 14, total: 28 },
    summary: {
      zh: "HDR10 广色域云海渲染与陀螺仪罗盘瞄准，10W 功耗下保持安静风扇转速。",
      en: "HDR10 cloud-sea rendering with gyro compass aiming and quiet acoustics at 10W TDP.",
    },
  },
  {
    id: "solaris",
    title: "Solaris Circuit 90",
    genre: { zh: "轨道建造模拟", en: "Orbital Logistics Sim" },
    compat: "playable",
    runtime: "Proton 9.0-4",
    playtime: "31.0h",
    lastPlayed: { zh: "本周", en: "This week" },
    fpsTarget: 40,
    tdpCap: 12,
    storage: "14.2 GB · microSD",
    cloudStatus: { zh: "云存档最新", en: "Cloud up to date" },
    achievements: { unlocked: 22, total: 35 },
    summary: {
      zh: "已载入社区高赞双触控板径向蓝图轮盘，40Hz 锁帧带来平滑帧时间。",
      en: "Loaded with top community dual-trackpad blueprint radial menu and smooth 40Hz pacing.",
    },
  },
];

interface NewsUpdate {
  id: string;
  artId: StmGameArtId;
  tag: { zh: string; en: string };
  title: { zh: string; en: string };
  date: { zh: string; en: string };
  detail: { zh: string; en: string };
}

const WHATS_NEW: NewsUpdate[] = [
  {
    id: "n1",
    artId: "valkyrie",
    tag: { zh: "重大更新", en: "MAJOR UPDATE" },
    title: {
      zh: "Valkyrie Drift EX · 第 4 赛季零重力赛道包",
      en: "Valkyrie Drift EX · Season 4 Zero-G Track Pack",
    },
    date: { zh: "2 小时前", en: "2h ago" },
    detail: {
      zh: "新增 3 条轨道峡谷夜赛地图与 OLED 90Hz 原生渲染路径，着色器预缓存体积缩减 18%。",
      en: "Adds 3 orbital canyon night circuits, native 90Hz OLED pipeline, and 18% smaller shader caches.",
    },
  },
  {
    id: "n2",
    artId: "bastion",
    tag: { zh: "掌机优化", en: "DECK VERIFIED" },
    title: {
      zh: "Hollow Bastion IX · 原生 HDR 与背键快捷轮盘",
      en: "Hollow Bastion IX · Native HDR & Grip Radial Patch",
    },
    date: { zh: "昨天", en: "Yesterday" },
    detail: {
      zh: "补丁 v2.4 为掌机屏幕新增 16:10 字体放大档位，8W 模式下帧时间波动低于 0.4ms。",
      en: "Patch v2.4 brings crisp 16:10 UI scaling and sub-0.4ms frametime stability at 8W.",
    },
  },
  {
    id: "n3",
    artId: "aether",
    tag: { zh: "系统固件", en: "OS UPDATE" },
    title: {
      zh: "DeckCore OS 3.6.14 · 蓝牙唤醒与 Mesa 24.2 驱动",
      en: "DeckCore OS 3.6.14 · Wake-on-BT & Mesa 24.2",
    },
    date: { zh: "3 天前", en: "3d ago" },
    detail: {
      zh: "支持蓝牙手柄远程唤醒底座模式，Vulkan 着色器编译峰值功耗降低 14%。",
      en: "Enables docked controller wake over Bluetooth and cuts Vulkan shader compile spikes by 14%.",
    },
  },
];

export default function SteamDeckLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [searchQuery, setSearchQuery] = React.useState("");
  const [focusedId, setFocusedId] = React.useState<StmGameArtId>(HOME_CAPSULES[0].id);
  const [launching, setLaunching] = React.useState(false);
  const [launchNotice, setLaunchNotice] = React.useState<string | null>(null);
  const [selectedNewsId, setSelectedNewsId] = React.useState<string | null>(null);

  // Toggleable Right Slide-In Quick Access Menu (•••) Overlay state
  const [qamOpen, setQamOpen] = React.useState(false);
  const [overlayLevel, setOverlayLevel] = React.useState<0 | 1 | 2 | 3 | 4>(2);
  const [fpsCap, setFpsCap] = React.useState<40 | 60 | 90>(90);
  const [tdpWatts, setTdpWatts] = React.useState(11);
  const [fsrEnabled, setFsrEnabled] = React.useState(true);

  const visibleCapsules = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return HOME_CAPSULES;
    return HOME_CAPSULES.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.genre.en.toLowerCase().includes(q) ||
        c.genre.zh.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const activeTitle =
    visibleCapsules.find((t) => t.id === focusedId) ?? visibleCapsules[0] ?? HOME_CAPSULES[0];

  const activeIdx = Math.max(
    0,
    visibleCapsules.findIndex((t) => t.id === activeTitle.id)
  );

  const stepFocus = (delta: number) => {
    if (visibleCapsules.length === 0) return;
    const next =
      visibleCapsules[(activeIdx + delta + visibleCapsules.length) % visibleCapsules.length];
    setFocusedId(next.id);
    setLaunchNotice(null);
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepFocus(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepFocus(-1);
    }
  };

  const handleLaunch = () => {
    setLaunching(true);
    setLaunchNotice(null);
    window.setTimeout(() => {
      setLaunching(false);
      setLaunchNotice(
        isZh
          ? `正在通过 ${activeTitle.runtime} 启动 ${activeTitle.title}（${fpsCap} FPS · ${tdpWatts}W TDP${fsrEnabled ? " · FSR" : ""}）`
          : `Launching ${activeTitle.title} via ${activeTitle.runtime} (${fpsCap} FPS · ${tdpWatts}W TDP${fsrEnabled ? " · FSR" : ""})`
      );
    }, 550);
  };

  const frametimeMs = (1000 / fpsCap).toFixed(1);
  const totalDrawW = +(tdpWatts + 3.4 + (fpsCap === 90 ? 1.3 : 0)).toFixed(1);
  const estHours = +(50 / totalDrawW).toFixed(1);
  const starved = tdpWatts < 7 && fpsCap >= 60;

  // Deterministic SVG polyline points for QAM live frametime graph
  const qamGraphPoints = React.useMemo(() => {
    const samples = starved
      ? [32, 18, 36, 12, 30, 14, 34, 16, 28, 10, 33, 19]
      : fpsCap === 90
        ? [28, 27, 28, 29, 27, 28, 28, 27, 29, 28, 27, 28]
        : [22, 22, 23, 22, 21, 22, 22, 23, 22, 22, 21, 22];
    return samples.map((y, idx) => `${idx * 20},${y}`).join(" ");
  }, [fpsCap, starved]);

  const achPct = Math.round(
    (activeTitle.achievements.unlocked / activeTitle.achievements.total) * 100
  );

  return (
    <div
      style={{
        backgroundColor: "var(--stm-bg)",
        backgroundImage: "var(--stm-hero-glow)",
        color: "var(--stm-ink)",
        fontFamily: "var(--stm-font-sans)",
      }}
      className="relative min-h-screen w-full overflow-x-hidden p-3.5 sm:p-5"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top SteamOS System Status Bar */}
        <StmStatusBar
          locale={locale}
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          onToggleQam={() => setQamOpen((o) => !o)}
          qamOpen={qamOpen}
          downloadsText={isZh ? "下载中 · 14.2 MB/s" : "DL · 14.2 MB/s"}
        />

        {/* Main Gaming Mode Stage (with Optional Slide-In QAM Overlay) */}
        <div className="relative overflow-hidden" style={{ borderRadius: "var(--stm-radius-lg)" }}>
          {/* Big Art Mode Hero Canvas */}
          <section
            style={{
              backgroundColor: "var(--stm-surface)",
              borderColor: "var(--stm-border)",
              borderRadius: "var(--stm-radius-lg)",
              boxShadow: "var(--stm-shadow-card)",
            }}
            className="relative overflow-hidden border"
          >
            {/* Dynamic Crossfading Hero Artwork Backdrop */}
            <div className="relative min-h-[270px] sm:min-h-[300px]">
              <div className="absolute inset-0">
                <StmGameArt artId={activeTitle.id} className="h-full w-full opacity-95" />
                <div style={{ background: "var(--stm-scrim)" }} className="absolute inset-0" />
              </div>

              {/* Top Overlay Badges inside Hero */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-6 sm:pt-5">
                <div className="flex flex-wrap items-center gap-2">
                  <StmCompatBadge status={activeTitle.compat} locale={locale} />
                  <StmTag tone="primary">{activeTitle.runtime}</StmTag>
                  <StmTag tone="neutral">{activeTitle.genre[locale]}</StmTag>
                </div>

                {overlayLevel > 0 && (
                  <button
                    type="button"
                    onClick={() => setQamOpen(true)}
                    style={{
                      backgroundColor: "var(--stm-surface-hud)",
                      borderColor: "var(--stm-border-strong)",
                      borderRadius: "var(--stm-radius-xs)",
                      fontFamily: "var(--stm-font-mono)",
                    }}
                    className="stm-tabular stm-focus-ring inline-flex cursor-pointer items-center gap-2 border px-2.5 py-1 text-[11px] font-semibold"
                  >
                    <span style={{ color: "var(--stm-verified-ink)" }}>{fpsCap} FPS</span>
                    {overlayLevel >= 2 && (
                      <span style={{ color: "var(--stm-telemetry-ink)" }}>{frametimeMs}ms</span>
                    )}
                    {overlayLevel >= 3 && (
                      <span style={{ color: "var(--stm-primary-ink)" }}>{tdpWatts}W</span>
                    )}
                    {overlayLevel >= 4 && (
                      <span style={{ color: "var(--stm-ink-muted)" }}>{estHours}h</span>
                    )}
                  </button>
                )}
              </div>

              {/* Hero Title, Play CTA & Metadata */}
              <div className="relative z-10 mt-10 flex flex-col justify-end gap-4 px-4 pb-5 sm:mt-14 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="min-w-0 max-w-2xl space-y-2.5">
                  <h1
                    style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                    className="text-[30px] leading-[1.04] font-extrabold tracking-[-0.02em] sm:text-[40px]"
                  >
                    {activeTitle.title}
                  </h1>
                  <p
                    style={{ color: "var(--stm-ink-secondary)" }}
                    className="text-[13.5px] leading-[1.55]"
                  >
                    {activeTitle.summary[locale]}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <StmButton
                      variant="primary"
                      size="lg"
                      loading={launching}
                      leftIcon={<StmIcon icon={Play} size="md" />}
                      onClick={handleLaunch}
                    >
                      {isZh ? "立即游玩" : "Play"}
                    </StmButton>
                    <StmButton
                      variant="default"
                      size="lg"
                      leftIcon={<StmIcon icon={SlidersHorizontal} size="sm" />}
                      onClick={() => setQamOpen((o) => !o)}
                    >
                      {isZh ? "性能快捷菜单 (•••)" : "Quick Access (•••)"}
                    </StmButton>
                    <StmButton
                      variant="ghost"
                      size="md"
                      leftIcon={<StmIcon icon={Gamepad2} size="sm" />}
                      onClick={() => stepFocus(1)}
                    >
                      {isZh ? "下一款" : "Next Title"}
                    </StmButton>
                  </div>
                </div>

                {/* Compact SteamOS Playtime / Cloud / Achievements Strip */}
                <div
                  style={{
                    backgroundColor: "var(--stm-surface-hud)",
                    borderColor: "var(--stm-border)",
                    borderRadius: "var(--stm-radius-md)",
                  }}
                  className="grid shrink-0 grid-cols-3 gap-3 border px-3.5 py-2.5 text-[11px] lg:min-w-[300px]"
                >
                  <div>
                    <div
                      style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                      className="text-[9.5px] uppercase"
                    >
                      {isZh ? "累计游玩" : "PLAYTIME"}
                    </div>
                    <div
                      style={{ color: "var(--stm-ink)", fontFamily: "var(--stm-font-mono)" }}
                      className="stm-tabular mt-0.5 text-[13px] font-bold"
                    >
                      {activeTitle.playtime}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                      className="text-[9.5px] uppercase"
                    >
                      {isZh ? "云存档" : "CLOUD"}
                    </div>
                    <div
                      style={{ color: "var(--stm-verified-ink)" }}
                      className="mt-0.5 inline-flex items-center gap-1 font-semibold"
                    >
                      <StmIcon icon={CloudCheck} size="xs" />
                      <span className="truncate">{activeTitle.cloudStatus[locale]}</span>
                    </div>
                  </div>
                  <div>
                    <div
                      style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                      className="flex items-center gap-1 text-[9.5px] uppercase"
                    >
                      <StmIcon icon={Trophy} size="xs" />
                      <span>{isZh ? "成就" : "ACHIEV."}</span>
                    </div>
                    <div
                      style={{
                        color: "var(--stm-primary-ink)",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="stm-tabular mt-0.5 text-[12px] font-bold"
                    >
                      {activeTitle.achievements.unlocked}/{activeTitle.achievements.total} ({achPct}
                      %)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {launchNotice && (
              <div className="stm-drawer-in px-4 pb-3 sm:px-6">
                <StmAlert
                  tone="verified"
                  title={isZh ? "Gamescope 合成器已接管显示" : "Gamescope Session Active"}
                >
                  {launchNotice}
                </StmAlert>
              </div>
            )}

            {/* Big Art Mode Horizontal Capsule Carousel */}
            <div
              style={{
                backgroundColor: "var(--stm-surface-hud)",
                borderColor: "var(--stm-divider)",
              }}
              className="border-t px-4 py-4 sm:px-6"
              onKeyDown={handleCarouselKeyDown}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                    className="text-[14px] font-bold tracking-[0.02em] uppercase"
                  >
                    {isZh ? "最近游玩 · Big Art 焦点画廊" : "Recent Games · Big Art Shelf"}
                  </span>
                  <span
                    style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                    className="stm-tabular text-[11px]"
                  >
                    {activeIdx + 1} / {visibleCapsules.length}
                  </span>
                </div>
                <span
                  style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                  className="text-[11px]"
                >
                  {isZh ? "← / → 方向键或点击切换焦点" : "Use ← / → keys or click to focus"}
                </span>
              </div>

              {visibleCapsules.length === 0 ? (
                <StmAlert
                  tone="playable"
                  title={isZh ? "未匹配到最近游玩的游戏" : "No Matching Recent Titles"}
                  action={
                    <StmButton variant="primary" size="sm" onClick={() => setSearchQuery("")}>
                      {isZh ? "清空搜索" : "Clear Search"}
                    </StmButton>
                  }
                >
                  {isZh
                    ? `未在主屏找到包含“${searchQuery}”的游戏。`
                    : `No recent games match "${searchQuery}".`}
                </StmAlert>
              ) : (
                <div className="flex gap-3 overflow-x-auto pb-2 pt-1">
                  {visibleCapsules.map((item) => {
                    const selected = item.id === activeTitle.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setFocusedId(item.id);
                          setLaunchNotice(null);
                        }}
                        aria-pressed={selected}
                        style={{
                          borderColor: selected ? "var(--stm-capsule-ring)" : "var(--stm-border)",
                          boxShadow: selected
                            ? "var(--stm-shadow-capsule-focus)"
                            : "var(--stm-shadow-card)",
                          borderRadius: "var(--stm-radius-md)",
                          backgroundColor: "var(--stm-surface)",
                        }}
                        className={`stm-deck-motion stm-focus-ring group relative shrink-0 cursor-pointer overflow-hidden border text-left ${
                          selected
                            ? "w-[228px] sm:w-[258px] -translate-y-0.5"
                            : "w-[164px] sm:w-[178px] opacity-85 hover:opacity-100"
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <StmGameArt artId={item.id} />
                          <div
                            style={{
                              background:
                                "linear-gradient(180deg, transparent 35%, rgba(10, 15, 21, 0.88) 100%)",
                            }}
                            className="absolute inset-0"
                          />
                          {/* Corner SteamOS Verified/Playable Disc */}
                          <div className="absolute top-2 right-2">
                            <StmCompatDisc status={item.compat} size="sm" />
                          </div>
                          {/* Bottom Title Overlay inside Capsule */}
                          <div className="absolute inset-x-2.5 bottom-2 min-w-0">
                            <div
                              style={{
                                fontFamily: "var(--stm-font-display)",
                                color: "#f0f6fc",
                              }}
                              className="truncate text-[13.5px] font-bold tracking-[0.01em]"
                            >
                              {item.title}
                            </div>
                            <div
                              style={{
                                color: "#c8d7e8",
                                fontFamily: "var(--stm-font-mono)",
                              }}
                              className="stm-tabular mt-0.5 flex items-center justify-between text-[10px]"
                            >
                              <span>{item.lastPlayed[locale]}</span>
                              <span>{item.fpsTarget} FPS</span>
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Toggleable Right Slide-In Quick Access Menu (•••) Overlay */}
          {qamOpen && (
            <div className="absolute inset-0 z-20 flex justify-end">
              <button
                type="button"
                aria-label={isZh ? "关闭快捷菜单" : "Close Quick Access Menu"}
                onClick={() => setQamOpen(false)}
                style={{ backgroundColor: "var(--stm-overlay-backdrop)" }}
                className="flex-1 cursor-pointer"
              />
              <aside
                aria-label={isZh ? "快捷访问菜单" : "Quick Access Menu"}
                style={{
                  backgroundColor: "var(--stm-surface-hud)",
                  borderColor: "var(--stm-border-strong)",
                  boxShadow: "var(--stm-shadow-hud)",
                }}
                className="stm-qam-slide flex h-full w-full max-w-[330px] border-l"
              >
                {/* QAM Content Body */}
                <div className="min-w-0 flex-1 space-y-3.5 overflow-y-auto p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span style={{ color: "var(--stm-primary-ink)" }}>
                        <StmIcon icon={Gauge} size="sm" />
                      </span>
                      <h2
                        style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                        className="text-[15px] font-bold"
                      >
                        {isZh ? "快捷菜单 · 性能" : "Quick Access · Performance"}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setQamOpen(false)}
                      aria-label="Close"
                      style={{ color: "var(--stm-ink-muted)" }}
                      className="stm-focus-ring cursor-pointer rounded-[4px] p-1"
                    >
                      <StmIcon icon={X} size="sm" />
                    </button>
                  </div>

                  {/* 4-Tier Performance Overlay Selector */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11.5px]">
                      <span style={{ color: "var(--stm-ink-secondary)" }} className="font-semibold">
                        {isZh ? "性能监控浮层级别" : "Performance Overlay"}
                      </span>
                      <span
                        style={{
                          color: "var(--stm-primary-ink)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="font-bold"
                      >
                        {overlayLevel === 0 ? (isZh ? "关" : "OFF") : `Level ${overlayLevel}`}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {([0, 1, 2, 3, 4] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setOverlayLevel(lvl)}
                          aria-pressed={overlayLevel === lvl}
                          style={{
                            backgroundColor:
                              overlayLevel === lvl
                                ? "var(--stm-primary)"
                                : "var(--stm-surface-elevated)",
                            color:
                              overlayLevel === lvl ? "var(--stm-ink-on-primary)" : "var(--stm-ink)",
                            borderRadius: "var(--stm-radius-xs)",
                            fontFamily: "var(--stm-font-mono)",
                          }}
                          className="stm-deck-motion stm-focus-ring h-[28px] cursor-pointer text-[11px] font-bold"
                        >
                          {lvl === 0 ? (isZh ? "关" : "Off") : lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 40 / 60 / 90 Hz Frame Rate Limit */}
                  <div
                    style={{ borderColor: "var(--stm-divider)" }}
                    className="space-y-1.5 border-t pt-3"
                  >
                    <div className="flex items-center justify-between text-[11.5px]">
                      <span style={{ color: "var(--stm-ink-secondary)" }} className="font-semibold">
                        {isZh ? "帧率上限 (OLED)" : "Frame Limit (OLED)"}
                      </span>
                      <span
                        style={{
                          color: "var(--stm-verified-ink)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="stm-tabular font-bold"
                      >
                        {fpsCap} FPS · {frametimeMs}ms
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {([40, 60, 90] as const).map((cap) => (
                        <button
                          key={cap}
                          type="button"
                          onClick={() => setFpsCap(cap)}
                          aria-pressed={fpsCap === cap}
                          style={{
                            backgroundColor:
                              fpsCap === cap ? "var(--stm-primary)" : "var(--stm-surface-elevated)",
                            color: fpsCap === cap ? "var(--stm-ink-on-primary)" : "var(--stm-ink)",
                            borderRadius: "var(--stm-radius-xs)",
                            fontFamily: "var(--stm-font-mono)",
                          }}
                          className="stm-deck-motion stm-focus-ring h-[30px] cursor-pointer text-[11.5px] font-bold"
                        >
                          {cap} Hz
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* TDP 3–15W Slider */}
                  <div
                    style={{ borderColor: "var(--stm-divider)" }}
                    className="space-y-1.5 border-t pt-3"
                  >
                    <div className="flex items-center justify-between text-[11.5px]">
                      <label
                        htmlFor="home-qam-tdp"
                        style={{ color: "var(--stm-ink-secondary)" }}
                        className="inline-flex items-center gap-1 font-semibold"
                      >
                        <StmIcon icon={Zap} size="xs" />
                        <span>{isZh ? "TDP 功耗限制" : "TDP Limit"}</span>
                      </label>
                      <span
                        style={{
                          color: "var(--stm-primary-ink)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="stm-tabular font-bold"
                      >
                        {tdpWatts} W
                      </span>
                    </div>
                    <input
                      id="home-qam-tdp"
                      type="range"
                      min={3}
                      max={15}
                      step={1}
                      value={tdpWatts}
                      onChange={(e) => setTdpWatts(Number(e.target.value))}
                      style={{ accentColor: "var(--stm-primary)" }}
                      className="stm-focus-ring w-full cursor-pointer"
                    />
                    <div
                      style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                      className="stm-tabular flex justify-between text-[10px]"
                    >
                      <span>3W</span>
                      <span>
                        {totalDrawW}W · {estHours}h
                      </span>
                      <span>15W</span>
                    </div>
                  </div>

                  {/* FSR Filter Toggle */}
                  <div style={{ borderColor: "var(--stm-divider)" }} className="border-t pt-2">
                    <StmSwitch
                      label={isZh ? "FSR 锐化缩放滤镜" : "FSR Scaling Filter"}
                      description={isZh ? "720p → 800p 清晰边缘增强" : "Crisp 720p to 800p upscale"}
                      checked={fsrEnabled}
                      onChange={setFsrEnabled}
                    />
                  </div>

                  {/* Live SVG Frametime Graph */}
                  <div
                    style={{
                      backgroundColor: "var(--stm-surface-inset)",
                      borderColor: "var(--stm-border)",
                      borderRadius: "var(--stm-radius-sm)",
                    }}
                    className="space-y-1.5 border p-2.5"
                  >
                    <div
                      style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                      className="stm-tabular flex items-center justify-between text-[10px]"
                    >
                      <span className="inline-flex items-center gap-1">
                        <StmIcon icon={Activity} size="xs" />
                        <span>FRAMETIME</span>
                      </span>
                      <span
                        style={{
                          color: starved ? "var(--stm-playable-ink)" : "var(--stm-telemetry-ink)",
                        }}
                      >
                        {frametimeMs} ms
                      </span>
                    </div>
                    <svg viewBox="0 0 220 44" className="h-11 w-full" aria-hidden="true">
                      <line
                        x1="0"
                        y1="22"
                        x2="220"
                        y2="22"
                        stroke="var(--stm-divider)"
                        strokeDasharray="4 4"
                      />
                      <polyline
                        fill="none"
                        stroke={starved ? "var(--stm-playable)" : "var(--stm-telemetry)"}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={qamGraphPoints}
                      />
                    </svg>
                  </div>
                </div>

                {/* SteamOS QAM Far-Right Icon Rail */}
                <div
                  style={{
                    backgroundColor: "var(--stm-header-bg)",
                    borderColor: "var(--stm-divider)",
                  }}
                  className="flex w-10 shrink-0 flex-col items-center gap-3 border-l py-4"
                >
                  <span style={{ color: "var(--stm-ink-muted)" }}>
                    <StmIcon icon={Bell} size="sm" />
                  </span>
                  <span style={{ color: "var(--stm-ink-muted)" }}>
                    <StmIcon icon={Users} size="sm" />
                  </span>
                  <span
                    style={{
                      backgroundColor: "var(--stm-primary-soft)",
                      color: "var(--stm-primary-ink)",
                      borderRadius: "var(--stm-radius-xs)",
                    }}
                    className="p-1.5"
                  >
                    <StmIcon icon={Gauge} size="sm" />
                  </span>
                  <span style={{ color: "var(--stm-ink-muted)" }}>
                    <StmIcon icon={SlidersHorizontal} size="sm" />
                  </span>
                </div>
              </aside>
            </div>
          )}
        </div>

        {/* What's New Steam Updates Strip */}
        <StmPanel
          title={
            <span className="inline-flex items-center gap-2">
              <StmIcon icon={Newspaper} size="sm" />
              <span>{isZh ? "最新动态 · What's New" : "What's New · Library & OS Updates"}</span>
            </span>
          }
          headerRight={
            <StmTag tone="verified" dot>
              {isZh ? "DeckCore OS 3.6.14" : "DeckCore OS 3.6.14"}
            </StmTag>
          }
          bodyClassName="p-4 space-y-3"
        >
          <div className="grid gap-3 md:grid-cols-3">
            {WHATS_NEW.map((post) => {
              const expanded = selectedNewsId === post.id;
              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setSelectedNewsId(expanded ? null : post.id)}
                  aria-expanded={expanded}
                  style={{
                    backgroundColor: expanded
                      ? "var(--stm-surface-elevated)"
                      : "var(--stm-surface-inset)",
                    borderColor: expanded ? "var(--stm-border-focus)" : "var(--stm-border)",
                    borderRadius: "var(--stm-radius-md)",
                  }}
                  className="stm-deck-motion stm-focus-ring flex min-w-0 cursor-pointer flex-col overflow-hidden border text-left"
                >
                  <div className="relative h-20 w-full overflow-hidden">
                    <StmGameArt artId={post.artId} />
                    <div
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(10, 15, 21, 0.2) 0%, rgba(10, 15, 21, 0.85) 100%)",
                      }}
                      className="absolute inset-0"
                    />
                    <div className="absolute inset-x-2.5 bottom-2 flex items-center justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--stm-primary)",
                          color: "var(--stm-ink-on-primary)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="rounded-[3px] px-1.5 py-0.5 text-[9.5px] font-bold"
                      >
                        {post.tag[locale]}
                      </span>
                      <span
                        style={{ color: "#c8d7e8", fontFamily: "var(--stm-font-mono)" }}
                        className="text-[10px]"
                      >
                        {post.date[locale]}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1 p-3">
                    <div
                      style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                      className="line-clamp-1 text-[13.5px] font-bold"
                    >
                      {post.title[locale]}
                    </div>
                    <p
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className={`text-[12px] leading-relaxed ${expanded ? "" : "line-clamp-2"}`}
                    >
                      {post.detail[locale]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </StmPanel>

        {/* Authentic Bottom SteamOS Controller Glyph Bar */}
        <StmGlyphBar
          prompts={[
            { button: "STEAM", label: isZh ? "主菜单" : "Menu" },
            { button: "A", label: isZh ? "启动游戏" : "Play", onClick: handleLaunch },
            { button: "B", label: isZh ? "返回" : "Back", onClick: () => setQamOpen(false) },
            { button: "X", label: isZh ? "选项" : "Options", onClick: () => stepFocus(1) },
            {
              button: "QAM",
              label: isZh ? "快捷访问" : "Quick Access",
              onClick: () => setQamOpen((o) => !o),
            },
          ]}
          rightMeta={
            <>
              <StmIcon icon={Sparkles} size="xs" />
              <span>{activeTitle.storage}</span>
              <StmIcon icon={Cpu} size="xs" />
              <span>
                {fpsCap}Hz · {tdpWatts}W
              </span>
              <StmIcon icon={HardDrive} size="xs" />
              <span>OLED</span>
            </>
          }
        />
      </div>
    </div>
  );
}
