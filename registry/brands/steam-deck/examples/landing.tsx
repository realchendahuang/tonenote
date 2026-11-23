import {
  CloudCheck,
  Cpu,
  Flame,
  Gamepad2,
  HardDrive,
  Play,
  SlidersHorizontal,
  Sparkles,
  Timer,
} from "lucide-react";
import * as React from "react";
import {
  StmAlert,
  StmButton,
  StmCompatBadge,
  type StmCompatStatus,
  StmGlyphBar,
  StmIcon,
  StmPanel,
  StmShoulderTabs,
  StmStatusBar,
  StmTag,
  StmTelemetryStat,
} from "../primitives";

interface FeaturedTitle {
  id: string;
  title: string;
  genre: { zh: string; en: string };
  compat: StmCompatStatus;
  runtime: string;
  playtime: string;
  lastPlayed: { zh: string; en: string };
  fpsTarget: string;
  tdpCap: string;
  storage: string;
  summary: { zh: string; en: string };
  cloudStatus: { zh: string; en: string };
  completion: number;
}

const RECENT_TITLES: FeaturedTitle[] = [
  {
    id: "valkyrie",
    title: "Valkyrie Drift EX",
    genre: { zh: "高速反重力竞速", en: "Anti-Grav Arcade Racer" },
    compat: "verified",
    runtime: "Proton 9.0-4",
    playtime: "42.6h",
    lastPlayed: { zh: "18 分钟前", en: "18m ago" },
    fpsTarget: "90 FPS",
    tdpCap: "11W",
    storage: "18.4 GB · NVMe",
    summary: {
      zh: "原生支持 1280×800 16:10 与 90Hz OLED 帧率锁定，开箱即用背键换挡布局与线性扳机压感。",
      en: "Native 1280×800 16:10 with 90Hz OLED lock, out-of-the-box back-grip shift bindings, and analog triggers.",
    },
    cloudStatus: { zh: "云存档最新 · 21:04", en: "Cloud synced · 21:04" },
    completion: 78,
  },
  {
    id: "bastion",
    title: "Hollow Bastion IX",
    genre: { zh: "类银河探索动作", en: "Atmospheric Action-RPG" },
    compat: "verified",
    runtime: "Native Linux Vulkan",
    playtime: "64.2h",
    lastPlayed: { zh: "昨天", en: "Yesterday" },
    fpsTarget: "60 FPS",
    tdpCap: "8W",
    storage: "9.8 GB · NVMe",
    summary: {
      zh: "8W 功耗墙下稳定 60 FPS，单次充满电可连续续航 4 小时 45 分钟，完整支持休眠即时恢复。",
      en: "Locked 60 FPS at an 8W TDP envelope delivering 4h 45m battery endurance with instant sleep-resume.",
    },
    cloudStatus: { zh: "云存档最新 · 昨天", en: "Cloud synced · Yesterday" },
    completion: 91,
  },
  {
    id: "chrono",
    title: "Chrono Forge Tactics",
    genre: { zh: "回合制机甲战棋", en: "Turn-Based Mecha Tactics" },
    compat: "playable",
    runtime: "Proton Experimental",
    playtime: "19.5h",
    lastPlayed: { zh: "3 天前", en: "3d ago" },
    fpsTarget: "45 FPS",
    tdpCap: "9W",
    storage: "26.1 GB · microSD",
    summary: {
      zh: "全部战役可流畅通关；战术地图缩放到最远视角时建议使用右触控板鼠标模式与小字放大快捷键。",
      en: "Full campaign runs cleanly; right trackpad mouse region recommended for zoomed-out tactical maps.",
    },
    cloudStatus: { zh: "等待连接 Wi-Fi 同步", en: "Queued for Wi-Fi sync" },
    completion: 44,
  },
  {
    id: "solaris",
    title: "Solaris Circuit 90",
    genre: { zh: "硬核轨道建造模拟", en: "Orbital Logistics Sim" },
    compat: "playable",
    runtime: "Proton 9.0-4",
    playtime: "31.0h",
    lastPlayed: { zh: "本周", en: "This week" },
    fpsTarget: "40 FPS",
    tdpCap: "12W",
    storage: "14.2 GB · microSD",
    summary: {
      zh: "已应用社区高赞双触控板径向菜单方案，40Hz 锁帧带来平滑帧时间与安静风扇曲线。",
      en: "Equipped with top community dual-trackpad radial wheel config and 40Hz frame pacing for quiet acoustics.",
    },
    cloudStatus: { zh: "云存档最新 · 周二", en: "Cloud synced · Tue" },
    completion: 62,
  },
];

export default function SteamDeckLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [shelf, setShelf] = React.useState<"recent" | "favorites" | "whatsnew">("recent");
  const [focusedId, setFocusedId] = React.useState<string>(RECENT_TITLES[0].id);
  const [launching, setLaunching] = React.useState(false);
  const [launchNotice, setLaunchNotice] = React.useState<string | null>(null);

  const visibleTitles =
    shelf === "favorites" ? RECENT_TITLES.filter((t) => t.compat === "verified") : RECENT_TITLES;

  const activeTitle = visibleTitles.find((t) => t.id === focusedId) ?? visibleTitles[0];

  const handleLaunch = () => {
    setLaunching(true);
    setLaunchNotice(null);
    window.setTimeout(() => {
      setLaunching(false);
      setLaunchNotice(
        isZh
          ? `已启动 ${activeTitle.title}（${activeTitle.fpsTarget} · ${activeTitle.tdpCap} TDP · ${activeTitle.runtime}）`
          : `Launched ${activeTitle.title} (${activeTitle.fpsTarget} · ${activeTitle.tdpCap} TDP · ${activeTitle.runtime})`
      );
    }, 600);
  };

  const cycleFocus = (delta: number) => {
    const idx = visibleTitles.findIndex((t) => t.id === activeTitle.id);
    const next = visibleTitles[(idx + delta + visibleTitles.length) % visibleTitles.length];
    setFocusedId(next.id);
    setLaunchNotice(null);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--stm-bg)",
        backgroundImage: "var(--stm-hero-glow)",
        color: "var(--stm-ink)",
        fontFamily: "var(--stm-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-4">
        <StmStatusBar locale={locale} />

        {/* Top Shoulder Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <StmShoulderTabs
            value={shelf}
            onChange={(next) => {
              setShelf(next);
              setLaunchNotice(null);
            }}
            items={[
              { id: "recent", label: isZh ? "最近游玩" : "Recent Games", count: 4 },
              { id: "favorites", label: isZh ? "掌机已认证" : "Deck Verified", count: 2 },
              { id: "whatsnew", label: isZh ? "版本动态" : "What's New", count: 3 },
            ]}
          />
          <div className="flex items-center gap-2">
            <StmTag tone="telemetry" dot>
              {isZh ? "性能浮层 L2 开启" : "HUD Level 2 Active"}
            </StmTag>
          </div>
        </div>

        {/* Hero Active Game Spotlight */}
        <StmPanel accentTop bodyClassName="p-4 sm:p-5">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="min-w-0 space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <StmCompatBadge status={activeTitle.compat} locale={locale} />
                <StmTag tone="primary">{activeTitle.runtime}</StmTag>
                <StmTag tone="neutral">{activeTitle.genre[locale]}</StmTag>
              </div>

              <div className="space-y-1.5">
                <h1
                  style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                  className="text-[28px] leading-[1.08] font-extrabold tracking-[-0.02em] sm:text-[34px]"
                >
                  {activeTitle.title}
                </h1>
                <p
                  style={{ color: "var(--stm-ink-secondary)" }}
                  className="text-[13px] leading-[1.6]"
                >
                  {activeTitle.summary[locale]}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <StmButton
                  variant="primary"
                  size="lg"
                  loading={launching}
                  leftIcon={<StmIcon icon={Play} size="md" />}
                  onClick={handleLaunch}
                >
                  {isZh ? "立即启动" : "Play Now"}
                </StmButton>
                <StmButton
                  variant="default"
                  size="lg"
                  leftIcon={<StmIcon icon={SlidersHorizontal} size="sm" />}
                  onClick={() => cycleFocus(1)}
                >
                  {isZh ? "切换下一款" : "Next Title"}
                </StmButton>
                <span
                  style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                  className="inline-flex items-center gap-1.5 text-[11px]"
                >
                  <StmIcon icon={CloudCheck} size="sm" />
                  <span>{activeTitle.cloudStatus[locale]}</span>
                </span>
              </div>
            </div>

            {/* Right Handheld Telemetry Snapshot */}
            <div className="min-w-0 space-y-3 lg:col-span-5">
              <div className="grid grid-cols-2 gap-2.5">
                <StmTelemetryStat
                  label={isZh ? "帧率锁定" : "FPS TARGET"}
                  value={activeTitle.fpsTarget.replace(" FPS", "")}
                  unit="FPS"
                  tone="verified"
                />
                <StmTelemetryStat
                  label={isZh ? "TDP 功耗墙" : "TDP LIMIT"}
                  value={activeTitle.tdpCap.replace("W", "")}
                  unit="W"
                  tone="primary"
                />
                <StmTelemetryStat
                  label={isZh ? "累计游玩" : "PLAYTIME"}
                  value={activeTitle.playtime}
                  tone="neutral"
                />
                <StmTelemetryStat
                  label={isZh ? "成就完成" : "PROGRESS"}
                  value={`${activeTitle.completion}%`}
                  tone="telemetry"
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--stm-surface-hud)",
                  borderColor: "var(--stm-border)",
                  borderRadius: "var(--stm-radius-md)",
                }}
                className="space-y-2 border p-3"
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span
                    style={{ color: "var(--stm-ink-muted)" }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <StmIcon icon={HardDrive} size="xs" />
                    <span>{isZh ? "安装位置与成就进度" : "Install Volume & Progress"}</span>
                  </span>
                  <span
                    style={{ color: "var(--stm-primary-ink)", fontFamily: "var(--stm-font-mono)" }}
                    className="stm-tabular font-semibold"
                  >
                    {activeTitle.storage}
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--stm-surface-inset)",
                    borderRadius: "var(--stm-radius-pill)",
                  }}
                  className="h-2 w-full overflow-hidden"
                >
                  <div
                    style={{
                      width: `${activeTitle.completion}%`,
                      backgroundColor: "var(--stm-primary)",
                      transition: "width var(--stm-dur-hud) var(--stm-ease-deck)",
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {launchNotice && (
            <div className="stm-drawer-in mt-4">
              <StmAlert
                tone="verified"
                title={isZh ? "Gamescope 合成器已接管显示" : "Gamescope Compositor Active"}
              >
                {launchNotice}
              </StmAlert>
            </div>
          )}
        </StmPanel>

        {/* Gamepad-Focusable Recent Play Carousel */}
        <section className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
              className="flex items-center gap-2 text-[16px] font-bold"
            >
              <StmIcon icon={Flame} size="md" />
              <span>
                {isZh ? "主屏焦点货架（点击或方向键切换）" : "Home Focus Shelf (Click to Focus)"}
              </span>
            </h2>
            <span
              style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
              className="stm-tabular text-[11px]"
            >
              {isZh
                ? `已聚焦 ${visibleTitles.findIndex((t) => t.id === activeTitle.id) + 1} / ${visibleTitles.length}`
                : `Focused ${visibleTitles.findIndex((t) => t.id === activeTitle.id) + 1} / ${visibleTitles.length}`}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleTitles.map((item) => {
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
                    backgroundColor: selected
                      ? "var(--stm-surface-elevated)"
                      : "var(--stm-surface)",
                    borderColor: selected ? "var(--stm-border-focus)" : "var(--stm-border)",
                    borderRadius: "var(--stm-radius-md)",
                    boxShadow: selected ? "var(--stm-shadow-focus)" : "var(--stm-shadow-card)",
                  }}
                  className="stm-deck-motion stm-focus-ring group flex min-w-0 cursor-pointer flex-col justify-between border p-3.5 text-left"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <StmCompatBadge status={item.compat} locale={locale} compact />
                      <span
                        style={{
                          color: "var(--stm-ink-muted)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="stm-tabular text-[10px]"
                      >
                        {item.fpsTarget}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div
                        style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                        className="truncate text-[16px] font-bold"
                      >
                        {item.title}
                      </div>
                      <div
                        style={{ color: "var(--stm-ink-muted)" }}
                        className="mt-0.5 truncate text-[12px]"
                      >
                        {item.genre[locale]}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      borderColor: "var(--stm-divider)",
                      fontFamily: "var(--stm-font-mono)",
                    }}
                    className="stm-tabular mt-3 flex items-center justify-between border-t pt-2.5 text-[11px]"
                  >
                    <span
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className="inline-flex items-center gap-1"
                    >
                      <StmIcon icon={Timer} size="xs" />
                      <span>{item.playtime}</span>
                    </span>
                    <span
                      style={{
                        color: selected ? "var(--stm-primary-ink)" : "var(--stm-ink-muted)",
                      }}
                    >
                      {item.lastPlayed[locale]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* What's New OS Update Strip */}
        <StmPanel hud bodyClassName="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span style={{ color: "var(--stm-telemetry-ink)" }}>
              <StmIcon icon={Sparkles} size="md" />
            </span>
            <div className="min-w-0">
              <div
                style={{ color: "var(--stm-ink)" }}
                className="truncate text-[13px] font-semibold"
              >
                {isZh
                  ? "DeckCore OS 3.6.14 · 蓝牙唤醒与 HDR 色调映射微调已就绪"
                  : "DeckCore OS 3.6.14 · Wake-on-Bluetooth & HDR Tone Mapping Ready"}
              </div>
              <div style={{ color: "var(--stm-ink-muted)" }} className="text-[12px]">
                {isZh
                  ? "Mesa 24.2 驱动降低 Vulkan 着色器编译峰值功耗 14%。"
                  : "Mesa 24.2 driver cuts Vulkan shader compile spikes by 14%."}
              </div>
            </div>
          </div>
          <StmTag tone="verified">{isZh ? "稳定通道" : "Stable Channel"}</StmTag>
        </StmPanel>

        <StmGlyphBar
          prompts={[
            { button: "A", label: isZh ? "启动焦点游戏" : "Launch Focused", onClick: handleLaunch },
            { button: "X", label: isZh ? "下一款磁贴" : "Next Tile", onClick: () => cycleFocus(1) },
            { button: "Y", label: isZh ? "性能配置" : "Quick HUD" },
            { button: "B", label: isZh ? "收起菜单" : "Back" },
          ]}
          rightMeta={
            <>
              <StmIcon icon={Gamepad2} size="xs" />
              <span>{isZh ? "官方手柄布局" : "Official Layout"}</span>
              <StmIcon icon={Cpu} size="xs" />
              <span>11W / 15W</span>
            </>
          }
        />
      </div>
    </div>
  );
}
