import {
  Cloud,
  Gamepad2,
  Headphones,
  LayoutGrid,
  Mic,
  MicOff,
  Play,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Trophy,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  EmeraldNexusMark,
  XbxAlert,
  XbxBadge,
  XbxButton,
  XbxGameArt,
  type XbxGameArtId,
  XbxGamerscorePill,
  XbxGuideTabs,
  XbxIcon,
  XbxPanel,
  XbxPromptBar,
} from "../primitives";

interface DashboardGame {
  id: XbxGameArtId;
  title: string;
  genre: { zh: string; en: string };
  passIncluded: boolean;
  dayOne?: boolean;
  quickResume: boolean;
  cloudReady: boolean;
  resumeTime: string;
  displayMode: string;
  gamerscoreEarned: number;
  gamerscoreTotal: number;
  lastCheckpoint: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const DASHBOARD_TILES: DashboardGame[] = [
  {
    id: "starfall",
    title: "Starfall Horizon 6",
    genre: { zh: "开放星域动作射击", en: "Open-World Sci-Fi Action" },
    passIncluded: true,
    dayOne: true,
    quickResume: true,
    cloudReady: true,
    resumeTime: "4.1s",
    displayMode: "X|S · 4K 120Hz VRR",
    gamerscoreEarned: 840,
    gamerscoreTotal: 1000,
    lastCheckpoint: { zh: "轨道电梯 07 号平台 · 已挂起", en: "Orbital Lift Deck 07 · Suspended" },
    summary: {
      zh: "已保存 Quick Resume 内存镜像，按下 [A] 即可在 4 秒内直接回到战斗瞬间。",
      en: "Quick Resume snapshot persisted on NVMe; press [A] to jump straight back into combat in 4 seconds.",
    },
  },
  {
    id: "apex-tarmac",
    title: "Apex Tarmac Motorsport",
    genre: { zh: "次世代拟真赛道竞速", en: "Next-Gen Track Sim Racer" },
    passIncluded: true,
    dayOne: true,
    quickResume: true,
    cloudReady: false,
    resumeTime: "4.8s",
    displayMode: "X|S · 60fps Ray Tracing",
    gamerscoreEarned: 620,
    gamerscoreTotal: 1000,
    lastCheckpoint: {
      zh: "铃鹿雨战第 6 圈维修区 · 已挂起",
      en: "Wet Endurance Lap 6 Pit · Suspended",
    },
    summary: {
      zh: "支持脉冲扳机 ABS 反馈与实时光追赛道反射，云存档已在主机与 PC 间同步。",
      en: "Impulse-trigger ABS feedback and real-time ray-traced track reflections synced across console and PC.",
    },
  },
  {
    id: "cinderborn",
    title: "Cinderborn Chronicles",
    genre: { zh: "合作奇幻角色扮演", en: "Co-op Fantasy Action-RPG" },
    passIncluded: true,
    dayOne: true,
    quickResume: true,
    cloudReady: true,
    resumeTime: "3.9s",
    displayMode: "X|S · 60fps HDR10",
    gamerscoreEarned: 410,
    gamerscoreTotal: 1000,
    lastCheckpoint: { zh: "灰烬堡垒营火 · 已挂起", en: "Ash Citadel Bonfire · Suspended" },
    summary: {
      zh: "Game Pass 首发入库作品，支持 4 人跨平台语音派对联机与云端直玩。",
      en: "Day One Pass release with 4-player cross-platform party co-op and instant Cloud Play.",
    },
  },
  {
    id: "solstice",
    title: "Solstice Odyssey",
    genre: { zh: "叙事解谜冒险", en: "Atmospheric Adventure" },
    passIncluded: true,
    quickResume: false,
    cloudReady: true,
    resumeTime: "Cloud",
    displayMode: "Cloud · 1080p60",
    gamerscoreEarned: 190,
    gamerscoreTotal: 1000,
    lastCheckpoint: { zh: "第 3 章 · 潮汐天文台", en: "Chapter 3 · Tidal Observatory" },
    summary: {
      zh: "无需占用本地硬盘，一键启动低延迟云端串流并完整保留手柄震动反馈。",
      en: "Zero local install needed—stream instantly from low-latency cloud blades with full haptics.",
    },
  },
  {
    id: "vanguard-zero",
    title: "Vanguard Zero Tactics",
    genre: { zh: "战术小队射击", en: "Squad Tactical Shooter" },
    passIncluded: true,
    quickResume: true,
    cloudReady: true,
    resumeTime: "3.7s",
    displayMode: "X|S · 120Hz FPS Boost",
    gamerscoreEarned: 530,
    gamerscoreTotal: 1000,
    lastCheckpoint: { zh: "第 4 行动区 · 战术简报", en: "Sector 04 · Squad Briefing" },
    summary: {
      zh: "原生 120Hz 竞技帧率增强与跨平台小队语音，Quick Resume 秒速归队。",
      en: "Native 120Hz FPS Boost with cross-play squad comms and instant Quick Resume return.",
    },
  },
];

const GAME_PASS_SHELF: {
  id: XbxGameArtId;
  title: string;
  tag: { zh: string; en: string };
  filter: "dayone" | "cloud" | "quick";
  size: string;
}[] = [
  {
    id: "emerald-drift",
    title: "Emerald Horizon Rally",
    tag: { zh: "首发入库 · 120Hz", en: "DAY ONE · 120Hz" },
    filter: "dayone",
    size: "68 GB",
  },
  {
    id: "cinderborn",
    title: "Cinderborn Chronicles",
    tag: { zh: "首发 · 云端直玩", en: "DAY ONE · CLOUD" },
    filter: "cloud",
    size: "Cloud",
  },
  {
    id: "vanguard-zero",
    title: "Vanguard Zero Tactics",
    tag: { zh: "Quick Resume · 3.7s", en: "QUICK RESUME · 3.7s" },
    filter: "quick",
    size: "44 GB",
  },
  {
    id: "solstice",
    title: "Solstice Odyssey",
    tag: { zh: "云游戏免下载", en: "CLOUD READY" },
    filter: "cloud",
    size: "Cloud",
  },
];

export default function XboxFluentLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [focusedId, setFocusedId] = React.useState<XbxGameArtId>(DASHBOARD_TILES[0].id);
  const [launching, setLaunching] = React.useState(false);
  const [resumeBanner, setResumeBanner] = React.useState<string | null>(null);
  const [passTab, setPassTab] = React.useState<"all" | "dayone" | "cloud" | "quick">("all");
  const [guideOpen, setGuideOpen] = React.useState(false);
  const [guideTab, setGuideTab] = React.useState<"home" | "party" | "achieve">("home");
  const [micMuted, setMicMuted] = React.useState(false);

  const activeGame = DASHBOARD_TILES.find((g) => g.id === focusedId) ?? DASHBOARD_TILES[0];
  const quickSlots = DASHBOARD_TILES.filter((g) => g.quickResume);
  const filteredPass =
    passTab === "all" ? GAME_PASS_SHELF : GAME_PASS_SHELF.filter((item) => item.filter === passTab);

  const cycleTile = (delta: number) => {
    const idx = DASHBOARD_TILES.findIndex((g) => g.id === activeGame.id);
    const next = DASHBOARD_TILES[(idx + delta + DASHBOARD_TILES.length) % DASHBOARD_TILES.length];
    setFocusedId(next.id);
    setResumeBanner(null);
  };

  const handleRailKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      cycleTile(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      cycleTile(-1);
    }
  };

  const launchActive = (viaCloud = false) => {
    setLaunching(true);
    setResumeBanner(null);
    window.setTimeout(() => {
      setLaunching(false);
      setResumeBanner(
        viaCloud
          ? isZh
            ? `正在通过云端主机启动 ${activeGame.title}（18ms 低延迟节点）`
            : `Streaming ${activeGame.title} via Cloud Blade (18ms regional node)`
          : isZh
            ? `已恢复 ${activeGame.title}（${activeGame.quickResume ? `Quick Resume ${activeGame.resumeTime}` : activeGame.displayMode}）`
            : `Resumed ${activeGame.title} (${activeGame.quickResume ? `Quick Resume ${activeGame.resumeTime}` : activeGame.displayMode})`
      );
    }, 480);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--xbx-bg)",
        backgroundImage: "var(--xbx-hero-glow)",
        color: "var(--xbx-ink)",
        fontFamily: "var(--xbx-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-3.5 sm:p-5"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Xbox Series X|S Acrylic Quick-Icon Navigation Strip */}
        <nav
          aria-label={isZh ? "主机主屏导航栏" : "Console Dashboard Bar"}
          style={{
            backgroundColor: "var(--xbx-acrylic)",
            borderColor: "var(--xbx-border)",
            borderRadius: "var(--xbx-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-3.5 py-2 backdrop-blur-md"
        >
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setGuideOpen((o) => !o)}
              aria-expanded={guideOpen}
              className="xbx-motion xbx-focus flex cursor-pointer items-center gap-2 rounded-full pr-2"
            >
              <EmeraldNexusMark className="h-8 w-8" />
              <div className="text-left">
                <div
                  style={{ fontFamily: "var(--xbx-font-display)" }}
                  className="text-[13.5px] leading-tight font-extrabold"
                >
                  EmeraldVanguard
                </div>
                <div
                  style={{ color: "var(--xbx-primary-ink)", fontFamily: "var(--xbx-font-mono)" }}
                  className="text-[10px] font-bold"
                >
                  PASS ULTIMATE
                </div>
              </div>
            </button>
            <XbxGamerscorePill score={48720} delta="+100 G" />
          </div>

          {/* Centered Iconic Xbox Series X|S Acrylic Top Quick Icons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              {
                icon: LayoutGrid,
                label: isZh ? "我的游戏" : "Library",
                action: () => setPassTab("all"),
              },
              { icon: Sparkles, label: "Game Pass", action: () => setPassTab("dayone") },
              {
                icon: ShoppingBag,
                label: isZh ? "商店" : "Store",
                action: () => setPassTab("cloud"),
              },
              { icon: Search, label: isZh ? "搜索" : "Search", action: () => cycleTile(1) },
              {
                icon: Settings,
                label: isZh ? "指南" : "Guide",
                action: () => setGuideOpen((o) => !o),
                active: guideOpen,
              },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={btn.action}
                aria-pressed={btn.active}
                style={{
                  backgroundColor: btn.active
                    ? "var(--xbx-primary)"
                    : "var(--xbx-surface-elevated)",
                  color: btn.active ? "var(--xbx-ink-on-primary)" : "var(--xbx-ink)",
                  borderColor: btn.active ? "transparent" : "var(--xbx-border)",
                  borderRadius: "var(--xbx-radius-pill)",
                }}
                className="xbx-motion xbx-focus inline-flex h-[30px] cursor-pointer items-center gap-1.5 border px-2.5 text-[11.5px] font-semibold"
              >
                <XbxIcon icon={btn.icon} size="xs" />
                <span className="hidden sm:inline">{btn.label}</span>
              </button>
            ))}
          </div>

          <div
            style={{ color: "var(--xbx-ink-secondary)", fontFamily: "var(--xbx-font-mono)" }}
            className="xbx-tabular flex items-center gap-2.5 text-[11px] font-semibold"
          >
            <span
              className="inline-flex items-center gap-1"
              style={{ color: "var(--xbx-primary-ink)" }}
            >
              <XbxIcon icon={Headphones} size="xs" />
              <span>3</span>
            </span>
            <XbxIcon icon={Wifi} size="xs" />
            <span>21:18</span>
          </div>
        </nav>

        {/* Main Dashboard Stage (with Optional Left Slide-In Xbox Guide Overlay) */}
        <div
          className="relative overflow-hidden border"
          style={{
            borderColor: "var(--xbx-border)",
            borderRadius: "var(--xbx-radius-lg)",
            backgroundColor: "var(--xbx-surface)",
            boxShadow: "var(--xbx-shadow-card)",
          }}
        >
          {/* Full-Bleed Dynamic Background Art + Focused Hero CTA */}
          <div className="relative min-h-[270px] sm:min-h-[300px]">
            <div className="absolute inset-0">
              <XbxGameArt artId={activeGame.id} className="h-full w-full" />
              <div style={{ background: "var(--xbx-scrim)" }} className="absolute inset-0" />
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-6 sm:pt-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {activeGame.passIncluded && <XbxBadge tone="pass">GAME PASS</XbxBadge>}
                {activeGame.quickResume && (
                  <XbxBadge tone="quick">QUICK RESUME · {activeGame.resumeTime}</XbxBadge>
                )}
                {activeGame.cloudReady && <XbxBadge tone="cloud">CLOUD READY</XbxBadge>}
              </div>
              <span
                style={{
                  backgroundColor: "var(--xbx-acrylic)",
                  borderColor: "var(--xbx-border)",
                  color: "var(--xbx-gold-ink)",
                  fontFamily: "var(--xbx-font-mono)",
                  borderRadius: "var(--xbx-radius-pill)",
                }}
                className="xbx-tabular inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-bold backdrop-blur-md"
              >
                <XbxIcon icon={Trophy} size="xs" />
                <span>
                  {activeGame.gamerscoreEarned} / {activeGame.gamerscoreTotal} G
                </span>
              </span>
            </div>

            <div className="relative z-10 mt-10 flex flex-col justify-end gap-4 px-4 pb-5 sm:mt-14 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0 max-w-2xl space-y-2">
                <div
                  style={{ color: "var(--xbx-ink-muted)", fontFamily: "var(--xbx-font-mono)" }}
                  className="text-[11px] font-semibold uppercase"
                >
                  {activeGame.genre[locale]} · {activeGame.displayMode}
                </div>
                <h1
                  style={{ fontFamily: "var(--xbx-font-display)", color: "var(--xbx-ink)" }}
                  className="text-[28px] leading-[1.05] font-extrabold tracking-[-0.02em] sm:text-[38px]"
                >
                  {activeGame.title}
                </h1>
                <p
                  style={{ color: "var(--xbx-ink-secondary)" }}
                  className="text-[13.5px] leading-[1.55]"
                >
                  {activeGame.summary[locale]}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <XbxButton
                    variant="primary"
                    size="lg"
                    loading={launching}
                    leftIcon={<XbxIcon icon={activeGame.quickResume ? Zap : Play} size="sm" />}
                    onClick={() => launchActive(false)}
                  >
                    {activeGame.quickResume
                      ? isZh
                        ? `快速恢复 (${activeGame.resumeTime})`
                        : `Quick Resume (${activeGame.resumeTime})`
                      : isZh
                        ? "立即启动"
                        : "Play Now"}
                  </XbxButton>
                  {activeGame.cloudReady && (
                    <XbxButton
                      variant="cloud"
                      size="lg"
                      leftIcon={<XbxIcon icon={Cloud} size="sm" />}
                      onClick={() => launchActive(true)}
                    >
                      {isZh ? "云端直玩" : "Cloud Play"}
                    </XbxButton>
                  )}
                  <XbxButton
                    variant="default"
                    size="lg"
                    leftIcon={<XbxIcon icon={Headphones} size="sm" />}
                    onClick={() => setGuideOpen((o) => !o)}
                  >
                    {isZh ? "打开指南 (Guide)" : "Open Guide"}
                  </XbxButton>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "var(--xbx-acrylic)",
                  borderColor: "var(--xbx-border)",
                  borderRadius: "var(--xbx-radius-md)",
                }}
                className="shrink-0 space-y-1 border px-3.5 py-2.5 text-[11.5px] backdrop-blur-md"
              >
                <div
                  style={{ color: "var(--xbx-ink-muted)", fontFamily: "var(--xbx-font-mono)" }}
                  className="text-[10px] uppercase"
                >
                  {isZh ? "挂起检查点" : "SUSPENDED CHECKPOINT"}
                </div>
                <div style={{ color: "var(--xbx-ink)" }} className="font-semibold">
                  {activeGame.lastCheckpoint[locale]}
                </div>
              </div>
            </div>
          </div>

          {resumeBanner && (
            <div className="xbx-blade-in px-4 pb-3 sm:px-6">
              <XbxAlert
                tone="emerald"
                title={isZh ? "主机启动指令已确认" : "Console Launch Confirmed"}
              >
                {resumeBanner}
              </XbxAlert>
            </div>
          )}

          {/* Horizontal Acrylic Recent Dashboard Tiles Row (Animated Glowing Focus Outline) */}
          <div
            style={{
              backgroundColor: "var(--xbx-surface-blade)",
              borderColor: "var(--xbx-divider)",
            }}
            className="border-t px-4 py-4 sm:px-6"
            onKeyDown={handleRailKeyDown}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--xbx-font-display)", color: "var(--xbx-ink)" }}
                className="text-[14px] font-bold"
              >
                {isZh ? "最近游玩与 Quick Resume 焦点磁贴" : "Recently Played · Focus Tile Rail"}
              </h2>
              <span
                style={{ color: "var(--xbx-ink-muted)", fontFamily: "var(--xbx-font-mono)" }}
                className="xbx-tabular text-[11px]"
              >
                {isZh
                  ? `Quick Resume 已挂起 ${quickSlots.length} / 5 款 · ← / → 切换`
                  : `${quickSlots.length} / 5 Quick Resume Ready · ← / → keys`}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {DASHBOARD_TILES.map((tile) => {
                const focused = tile.id === activeGame.id;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => {
                      setFocusedId(tile.id);
                      setResumeBanner(null);
                    }}
                    aria-pressed={focused}
                    style={{
                      backgroundColor: "var(--xbx-surface)",
                      borderColor: focused ? "var(--xbx-border-focus)" : "var(--xbx-border)",
                      borderRadius: "var(--xbx-radius-md)",
                    }}
                    className={`xbx-motion xbx-focus group relative min-w-0 cursor-pointer overflow-hidden border-2 text-left ${
                      focused ? "xbx-tile-active -translate-y-0.5" : "opacity-90 hover:opacity-100"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <XbxGameArt artId={tile.id} />
                      <div
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(16, 16, 16, 0.2) 0%, transparent 40%, rgba(16, 16, 16, 0.92) 100%)",
                        }}
                        className="absolute inset-0"
                      />
                      <div className="absolute top-2 left-2 flex gap-1">
                        {tile.passIncluded && (
                          <span
                            style={{
                              backgroundColor: "var(--xbx-brand-emerald)",
                              color: "var(--xbx-ink-on-emerald)",
                              fontFamily: "var(--xbx-font-mono)",
                            }}
                            className="rounded-[3px] px-1.5 py-0.5 text-[9px] font-extrabold"
                          >
                            PASS
                          </span>
                        )}
                      </div>
                      <div className="absolute inset-x-2.5 bottom-2 min-w-0">
                        <div
                          style={{
                            fontFamily: "var(--xbx-font-display)",
                            color: "#f3f5f3",
                          }}
                          className="truncate text-[13px] font-bold"
                        >
                          {tile.title}
                        </div>
                        <div
                          style={{ color: "#ccd2cc", fontFamily: "var(--xbx-font-mono)" }}
                          className="xbx-tabular flex items-center justify-between text-[9.5px]"
                        >
                          <span>{tile.quickResume ? `QR ${tile.resumeTime}` : "CLOUD"}</span>
                          <span>{tile.gamerscoreEarned} G</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggleable Left Slide-In Xbox Guide Overlay */}
          {guideOpen && (
            <div className="absolute inset-0 z-20 flex">
              <aside
                aria-label={isZh ? "Xbox 指南刀片" : "Xbox Guide Overlay"}
                style={{
                  backgroundColor: "var(--xbx-surface-blade)",
                  borderColor: "var(--xbx-border-strong)",
                  boxShadow: "var(--xbx-shadow-blade)",
                }}
                className="xbx-blade-in flex h-full w-full max-w-[340px] flex-col border-r p-4"
              >
                <div className="flex items-center justify-between gap-2 pb-3">
                  <div className="flex items-center gap-2">
                    <EmeraldNexusMark className="h-6 w-6" />
                    <span
                      style={{ fontFamily: "var(--xbx-font-display)" }}
                      className="text-[15px] font-extrabold"
                    >
                      {isZh ? "主机指南 · Guide" : "Console Guide"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setGuideOpen(false)}
                    aria-label="Close Guide"
                    style={{ color: "var(--xbx-ink-muted)" }}
                    className="xbx-focus cursor-pointer rounded-[6px] p-1"
                  >
                    <XbxIcon icon={X} size="sm" />
                  </button>
                </div>

                <XbxGuideTabs<"home" | "party" | "achieve">
                  value={guideTab}
                  onChange={setGuideTab}
                  tabs={[
                    { id: "home", label: isZh ? "速切" : "Resume", count: quickSlots.length },
                    { id: "party", label: isZh ? "派对" : "Party", count: 3 },
                    { id: "achieve", label: isZh ? "成就" : "G" },
                  ]}
                />

                <div className="mt-3 flex-1 space-y-2.5 overflow-y-auto">
                  {guideTab === "home" &&
                    quickSlots.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => {
                          setFocusedId(slot.id);
                          setGuideOpen(false);
                        }}
                        style={{
                          backgroundColor: "var(--xbx-surface-elevated)",
                          borderColor: "var(--xbx-border)",
                          borderRadius: "var(--xbx-radius-sm)",
                        }}
                        className="xbx-motion xbx-focus flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-[12.5px] font-bold">{slot.title}</div>
                          <div
                            style={{
                              color: "var(--xbx-ink-muted)",
                              fontFamily: "var(--xbx-font-mono)",
                            }}
                            className="text-[10.5px]"
                          >
                            {slot.displayMode}
                          </div>
                        </div>
                        <XbxBadge tone="quick">{slot.resumeTime}</XbxBadge>
                      </button>
                    ))}

                  {guideTab === "party" && (
                    <div className="space-y-2">
                      {[
                        { name: "EmeraldVanguard", speaking: !micMuted },
                        { name: "Kira_XSX", speaking: true },
                        { name: "SolarPilot88", speaking: false },
                      ].map((p) => (
                        <div
                          key={p.name}
                          style={{
                            backgroundColor: "var(--xbx-surface-elevated)",
                            borderColor: "var(--xbx-border)",
                            borderRadius: "var(--xbx-radius-sm)",
                          }}
                          className="flex items-center justify-between border px-3 py-2 text-[12.5px]"
                        >
                          <span className="flex items-center gap-2 font-semibold">
                            <span
                              style={{
                                backgroundColor: p.speaking
                                  ? "var(--xbx-primary)"
                                  : "var(--xbx-border-strong)",
                              }}
                              className={`h-2 w-2 rounded-full ${p.speaking ? "xbx-voice-dot" : ""}`}
                            />
                            <span>{p.name}</span>
                          </span>
                          <span
                            style={{
                              color: p.speaking ? "var(--xbx-primary-ink)" : "var(--xbx-ink-muted)",
                              fontFamily: "var(--xbx-font-mono)",
                            }}
                            className="text-[10.5px]"
                          >
                            {p.speaking ? (isZh ? "发言中" : "Speaking") : isZh ? "静音" : "Muted"}
                          </span>
                        </div>
                      ))}
                      <XbxButton
                        variant={micMuted ? "danger" : "default"}
                        size="sm"
                        className="w-full"
                        leftIcon={<XbxIcon icon={micMuted ? MicOff : Mic} size="xs" />}
                        onClick={() => setMicMuted((m) => !m)}
                      >
                        {micMuted
                          ? isZh
                            ? "取消静音"
                            : "Unmute Mic"
                          : isZh
                            ? "静音麦克风"
                            : "Mute Mic"}
                      </XbxButton>
                    </div>
                  )}

                  {guideTab === "achieve" && (
                    <div className="space-y-2">
                      {[
                        {
                          name: isZh ? "轨道零伤突破" : "Zero-Hit Orbital Run",
                          g: "50 G",
                          rare: true,
                          pct: 100,
                        },
                        {
                          name: isZh ? "全赛道雨战金牌" : "Wet Circuit Gold",
                          g: "30 G",
                          rare: false,
                          pct: 75,
                        },
                      ].map((ach) => (
                        <div
                          key={ach.name}
                          style={{
                            backgroundColor: "var(--xbx-surface-elevated)",
                            borderColor: "var(--xbx-border)",
                            borderRadius: "var(--xbx-radius-sm)",
                          }}
                          className="space-y-1.5 border p-2.5 text-[12px]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold">{ach.name}</span>
                            <XbxBadge tone="gold">{ach.g}</XbxBadge>
                          </div>
                          <div
                            style={{ backgroundColor: "var(--xbx-surface-inset)" }}
                            className="h-1.5 w-full overflow-hidden rounded-full"
                          >
                            <div
                              style={{
                                width: `${ach.pct}%`,
                                backgroundColor: ach.rare
                                  ? "var(--xbx-gold)"
                                  : "var(--xbx-primary)",
                              }}
                              className="h-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </aside>
              <button
                type="button"
                aria-label="Dismiss Guide Overlay"
                onClick={() => setGuideOpen(false)}
                style={{ backgroundColor: "var(--xbx-overlay-backdrop)" }}
                className="flex-1 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Game Pass Featured Shelf */}
        <XbxPanel
          title={isZh ? "Game Pass Ultimate · 首发与云玩货架" : "Game Pass Ultimate Shelf"}
          headerRight={
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部" : "All" },
                  { id: "dayone", label: isZh ? "首发入库" : "Day One" },
                  { id: "cloud", label: isZh ? "云玩" : "Cloud" },
                  { id: "quick", label: "Quick Resume" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPassTab(t.id)}
                  aria-pressed={passTab === t.id}
                  style={{
                    backgroundColor:
                      passTab === t.id ? "var(--xbx-primary)" : "var(--xbx-surface-elevated)",
                    color: passTab === t.id ? "var(--xbx-ink-on-primary)" : "var(--xbx-ink)",
                    borderColor: passTab === t.id ? "transparent" : "var(--xbx-border)",
                    borderRadius: "var(--xbx-radius-xs)",
                    fontFamily: "var(--xbx-font-mono)",
                  }}
                  className="xbx-motion xbx-focus cursor-pointer border px-2.5 py-1 text-[11px] font-bold"
                >
                  {t.label}
                </button>
              ))}
            </div>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {filteredPass.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: "var(--xbx-surface-elevated)",
                  borderColor: "var(--xbx-border)",
                  borderRadius: "var(--xbx-radius-md)",
                }}
                className="overflow-hidden border"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <XbxGameArt artId={item.id} />
                  <span
                    style={{
                      backgroundColor: "var(--xbx-brand-emerald)",
                      color: "var(--xbx-ink-on-emerald)",
                      fontFamily: "var(--xbx-font-mono)",
                    }}
                    className="absolute top-2 left-2 rounded-[3px] px-1.5 py-0.5 text-[9.5px] font-extrabold"
                  >
                    {item.tag[locale]}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 p-3">
                  <div className="min-w-0">
                    <div
                      style={{ fontFamily: "var(--xbx-font-display)" }}
                      className="truncate text-[13.5px] font-bold"
                    >
                      {item.title}
                    </div>
                    <div
                      style={{ color: "var(--xbx-ink-muted)", fontFamily: "var(--xbx-font-mono)" }}
                      className="text-[10.5px]"
                    >
                      {item.size}
                    </div>
                  </div>
                  <XbxButton
                    variant="default"
                    size="sm"
                    onClick={() =>
                      setResumeBanner(
                        isZh
                          ? `已将 ${item.title} 加入 Game Pass 即时启动队列。`
                          : `Queued ${item.title} from Game Pass Ultimate.`
                      )
                    }
                  >
                    {isZh ? "游玩" : "Play"}
                  </XbxButton>
                </div>
              </div>
            ))}
          </div>
        </XbxPanel>

        {/* Persistent Controller Prompt Bar */}
        <XbxPromptBar
          prompts={[
            {
              button: "A",
              label: isZh ? "快速恢复 / 启动" : "Resume / Launch",
              onClick: () => launchActive(false),
            },
            {
              button: "X",
              label: isZh ? "打开 Guide 指南" : "Open Guide",
              onClick: () => setGuideOpen((o) => !o),
            },
            {
              button: "Y",
              label: isZh ? "浏览 Game Pass" : "Game Pass",
              onClick: () => setPassTab("dayone"),
            },
            { button: "LB", label: isZh ? "上一磁贴" : "Prev Tile", onClick: () => cycleTile(-1) },
            { button: "RB", label: isZh ? "下一磁贴" : "Next Tile", onClick: () => cycleTile(1) },
          ]}
          rightMeta={
            <>
              <XbxIcon icon={Gamepad2} size="xs" />
              <span>120Hz VRR</span>
              <XbxIcon icon={Wifi} size="xs" />
              <span>412 Mbps</span>
            </>
          }
        />
      </div>
    </div>
  );
}
