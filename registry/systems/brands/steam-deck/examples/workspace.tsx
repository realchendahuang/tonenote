import {
  ArrowRightLeft,
  CloudCheck,
  Download,
  HardDrive,
  Play,
  RotateCcw,
  SlidersHorizontal,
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
  StmShoulderTabs,
  StmStatusBar,
  StmTag,
} from "../primitives";

type LibraryTab = "great" | "all" | "installed" | "collections" | "nonsteam";

interface LibraryEntry {
  id: StmGameArtId;
  title: string;
  studio: string;
  compat: StmCompatStatus;
  volume: "nvme" | "sd";
  installed: boolean;
  collection: string;
  nonSteam?: boolean;
  sizeGb: number;
  runtime: string;
  playtimeH: number;
  fpsProfile: string;
  cloudSynced: boolean;
  notes: { zh: string; en: string };
}

const INITIAL_LIBRARY: LibraryEntry[] = [
  {
    id: "valkyrie",
    title: "Valkyrie Drift EX",
    studio: "Northwind Interactive",
    compat: "verified",
    volume: "nvme",
    installed: true,
    collection: "90Hz OLED",
    sizeGb: 18.4,
    runtime: "Proton 9.0-4",
    playtimeH: 42.6,
    fpsProfile: "90 FPS · 11W",
    cloudSynced: true,
    notes: {
      zh: "完整支持手柄图标、800p 界面缩放与 90Hz OLED 原生刷新。",
      en: "Full controller glyphs, 800p UI scaling, and native 90Hz OLED refresh.",
    },
  },
  {
    id: "bastion",
    title: "Hollow Bastion IX",
    studio: "Cinder Foundry",
    compat: "verified",
    volume: "nvme",
    installed: true,
    collection: "Favorites",
    sizeGb: 9.8,
    runtime: "Linux Native Vulkan",
    playtimeH: 64.2,
    fpsProfile: "60 FPS · 8W",
    cloudSynced: true,
    notes: {
      zh: "原生 Linux Vulkan 构建，着色器预缓存命中率 100%。",
      en: "Native Linux Vulkan build with 100% shader pre-cache hit rate.",
    },
  },
  {
    id: "kurogane",
    title: "Kurogane Blade Zero",
    studio: "Tetsujin Lab",
    compat: "verified",
    volume: "nvme",
    installed: true,
    collection: "90Hz OLED",
    sizeGb: 21.6,
    runtime: "Proton 9.0-4",
    playtimeH: 28.9,
    fpsProfile: "90 FPS · 12W",
    cloudSynced: true,
    notes: {
      zh: "已启用低延迟弹反输入与定制背键映射，随时一键休眠续玩。",
      en: "Low-latency parry input with tuned back-grip layout and instant suspend.",
    },
  },
  {
    id: "aether",
    title: "Aether Skyships",
    studio: "Cloudloom Studio",
    compat: "verified",
    volume: "sd",
    installed: true,
    collection: "Favorites",
    sizeGb: 12.5,
    runtime: "Proton 9.0-4",
    playtimeH: 15.4,
    fpsProfile: "60 FPS · 10W",
    cloudSynced: true,
    notes: {
      zh: "广色域 HDR10 画面与陀螺仪罗盘瞄准，安静风扇曲线畅玩。",
      en: "HDR10 skybox palette with gyro compass aim and quiet thermal acoustics.",
    },
  },
  {
    id: "chrono",
    title: "Chrono Forge Tactics",
    studio: "Kestrel Works",
    compat: "playable",
    volume: "sd",
    installed: true,
    collection: "Strategy",
    sizeGb: 26.1,
    runtime: "Proton Experimental",
    playtimeH: 19.5,
    fpsProfile: "45 FPS · 9W",
    cloudSynced: false,
    notes: {
      zh: "战斗面板存在局部小字，建议启用右触控板光标与放大镜热键。",
      en: "Compact squad tooltips; right trackpad cursor and magnifier hotkey ready.",
    },
  },
  {
    id: "solaris",
    title: "Solaris Circuit 90",
    studio: "Orbital Loom",
    compat: "playable",
    volume: "sd",
    installed: true,
    collection: "Strategy",
    sizeGb: 14.2,
    runtime: "Proton 9.0-4",
    playtimeH: 31.0,
    fpsProfile: "40 FPS · 12W",
    cloudSynced: true,
    notes: {
      zh: "社区双触控板蓝图轮盘已就绪，大型星环工厂稳锁 40Hz。",
      en: "Community dual-trackpad blueprint wheel loaded; megabases lock at 40Hz.",
    },
  },
  {
    id: "harbor",
    title: "Iron Harbor Noir",
    studio: "Boreal Pixel",
    compat: "verified",
    volume: "nvme",
    installed: false,
    collection: "Favorites",
    sizeGb: 6.4,
    runtime: "Proton 9.0-4",
    playtimeH: 12.8,
    fpsProfile: "60 FPS · 6W",
    cloudSynced: true,
    notes: {
      zh: "仅需 6W 功耗即可满帧畅玩，适合长途航班离线通关。",
      en: "Ultra-low 6W power draw ideal for long-haul offline flights.",
    },
  },
  {
    id: "tundra",
    title: "Tundra RetroCore Launcher",
    studio: "Open Handheld",
    compat: "playable",
    volume: "sd",
    installed: true,
    collection: "Non-Steam",
    nonSteam: true,
    sizeGb: 4.8,
    runtime: "Native AppImage",
    playtimeH: 9.2,
    fpsProfile: "60 FPS · 5W",
    cloudSynced: false,
    notes: {
      zh: "已作为非商店应用添加至游戏模式，自动加载掌机手柄配置模板。",
      en: "Added as a Non-Steam shortcut in Gaming Mode with native gamepad template.",
    },
  },
];

export default function SteamDeckWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [games, setGames] = React.useState<LibraryEntry[]>(INITIAL_LIBRARY);
  const [activeTab, setActiveTab] = React.useState<LibraryTab>("great");
  const [driveFilter, setDriveFilter] = React.useState<"all" | "nvme" | "sd">("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<StmGameArtId>(INITIAL_LIBRARY[0].id);
  const [actionMsg, setActionMsg] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    return games.filter((g) => {
      if (activeTab === "great" && g.compat !== "verified") return false;
      if (activeTab === "installed" && !g.installed) return false;
      if (
        activeTab === "collections" &&
        g.collection !== "90Hz OLED" &&
        g.collection !== "Favorites"
      )
        return false;
      if (activeTab === "nonsteam" && !g.nonSteam) return false;
      if (driveFilter !== "all" && g.volume !== driveFilter) return false;
      if (query.trim().length > 0) {
        const q = query.trim().toLowerCase();
        return (
          g.title.toLowerCase().includes(q) ||
          g.studio.toLowerCase().includes(q) ||
          g.runtime.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [games, activeTab, driveFilter, query]);

  const selected = filtered.find((g) => g.id === selectedId) ?? filtered[0] ?? null;

  const nvmeUsedGb = games
    .filter((g) => g.installed && g.volume === "nvme")
    .reduce((sum, g) => sum + g.sizeGb, 248);
  const sdUsedGb = games
    .filter((g) => g.installed && g.volume === "sd")
    .reduce((sum, g) => sum + g.sizeGb, 540);
  const nvmePct = Math.min(96, Math.round((nvmeUsedGb / 512) * 100));
  const sdPct = Math.min(96, Math.round((sdUsedGb / 1024) * 100));

  const moveSelectedDrive = () => {
    if (!selected || !selected.installed) return;
    const nextVol = selected.volume === "nvme" ? "sd" : "nvme";
    setGames((prev) => prev.map((g) => (g.id === selected.id ? { ...g, volume: nextVol } : g)));
    setActionMsg(
      isZh
        ? `已将 ${selected.title} (${selected.sizeGb} GB) 迁移至 ${nextVol === "nvme" ? "内部 NVMe SSD" : "microSDXC 扩展卡"}。`
        : `Moved ${selected.title} (${selected.sizeGb} GB) to ${nextVol === "nvme" ? "Internal NVMe SSD" : "microSDXC Card"}.`
    );
  };

  const toggleInstallSelected = () => {
    if (!selected) return;
    const nextInstalled = !selected.installed;
    setGames((prev) =>
      prev.map((g) => (g.id === selected.id ? { ...g, installed: nextInstalled } : g))
    );
    setActionMsg(
      nextInstalled
        ? isZh
          ? `已安装 ${selected.title} 并预编译 Vulkan 着色器缓存。`
          : `Installed ${selected.title} and pre-compiled Vulkan shader cache.`
        : isZh
          ? `已从本地移除 ${selected.title}，云存档已安全保留。`
          : `Uninstalled ${selected.title}; cloud saves remain safely backed up.`
    );
  };

  const clearView = () => {
    setActiveTab("all");
    setDriveFilter("all");
    setQuery("");
    setActionMsg(null);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--stm-bg)",
        backgroundImage: "var(--stm-hero-glow)",
        color: "var(--stm-ink)",
        fontFamily: "var(--stm-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-3.5 sm:p-5"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <StmStatusBar
          locale={locale}
          searchValue={query}
          onSearchChange={(v) => {
            setQuery(v);
            setActionMsg(null);
          }}
        />

        {/* Authentic L1 / R1 SteamOS Library Shoulder Tabs + Storage Allocation Bar */}
        <div
          style={{
            backgroundColor: "var(--stm-surface)",
            borderColor: "var(--stm-border)",
            borderRadius: "var(--stm-radius-lg)",
            boxShadow: "var(--stm-shadow-card)",
          }}
          className="space-y-3 border p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StmShoulderTabs
              shoulderStyle="L1"
              value={activeTab}
              onChange={(next) => {
                setActiveTab(next);
                setActionMsg(null);
              }}
              items={[
                {
                  id: "great",
                  label: isZh ? "非常适合掌机" : "Great on Deck",
                  count: games.filter((g) => g.compat === "verified").length,
                },
                { id: "all", label: isZh ? "所有游戏" : "All Games", count: games.length },
                {
                  id: "installed",
                  label: isZh ? "本地已安装" : "Installed",
                  count: games.filter((g) => g.installed).length,
                },
                {
                  id: "collections",
                  label: isZh ? "收藏夹" : "Collections",
                  count: games.filter(
                    (g) => g.collection === "90Hz OLED" || g.collection === "Favorites"
                  ).length,
                },
                {
                  id: "nonsteam",
                  label: isZh ? "非商店应用" : "Non-Steam",
                  count: games.filter((g) => g.nonSteam).length,
                },
              ]}
            />
          </div>

          {/* Dual NVMe + microSD Interactive Storage Bar */}
          <div className="grid gap-2.5 md:grid-cols-2">
            {(
              [
                {
                  id: "nvme" as const,
                  label: "Internal NVMe SSD · 512 GB",
                  used: `${nvmeUsedGb.toFixed(1)} GB`,
                  free: `${(512 - nvmeUsedGb).toFixed(1)} GB`,
                  pct: nvmePct,
                  shaderPct: 8,
                },
                {
                  id: "sd" as const,
                  label: "microSDXC A2 · 1 TB",
                  used: `${sdUsedGb.toFixed(1)} GB`,
                  free: `${(1024 - sdUsedGb).toFixed(1)} GB`,
                  pct: sdPct,
                  shaderPct: 4,
                },
              ] as const
            ).map((drv) => {
              const active = driveFilter === drv.id;
              return (
                <button
                  key={drv.id}
                  type="button"
                  onClick={() => setDriveFilter(active ? "all" : drv.id)}
                  aria-pressed={active}
                  style={{
                    backgroundColor: active
                      ? "var(--stm-surface-elevated)"
                      : "var(--stm-surface-inset)",
                    borderColor: active ? "var(--stm-border-focus)" : "var(--stm-border)",
                    borderRadius: "var(--stm-radius-md)",
                  }}
                  className="stm-deck-motion stm-focus-ring space-y-1.5 border px-3 py-2.5 text-left cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span
                      style={{ color: "var(--stm-ink)" }}
                      className="inline-flex items-center gap-1.5 font-semibold"
                    >
                      <StmIcon icon={HardDrive} size="xs" />
                      <span>{drv.label}</span>
                    </span>
                    <span
                      style={{
                        color: active ? "var(--stm-primary-ink)" : "var(--stm-ink-muted)",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="stm-tabular text-[11px]"
                    >
                      {drv.free} {isZh ? "可用" : "free"}
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--stm-surface)",
                      borderRadius: "var(--stm-radius-pill)",
                    }}
                    className="flex h-2 w-full overflow-hidden"
                  >
                    <div
                      style={{
                        width: `${drv.pct - drv.shaderPct}%`,
                        backgroundColor: "var(--stm-primary)",
                        transition: "width var(--stm-dur-hud) var(--stm-ease-deck)",
                      }}
                      className="h-full"
                    />
                    <div
                      style={{
                        width: `${drv.shaderPct}%`,
                        backgroundColor: "var(--stm-telemetry)",
                      }}
                      className="h-full"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split: Vertical Box-Art Capsule Grid + Selected Title Inspector */}
        {filtered.length === 0 ? (
          <StmPanel bodyClassName="p-6">
            <StmAlert
              tone="playable"
              title={isZh ? "该分类下暂无匹配作品" : "No Titles In This Shelf"}
              action={
                <StmButton
                  variant="primary"
                  size="sm"
                  leftIcon={<StmIcon icon={RotateCcw} size="xs" />}
                  onClick={clearView}
                >
                  {isZh ? "返回全部游戏" : "Show All Games"}
                </StmButton>
              }
            >
              {isZh
                ? "尝试切换肩键分页或清空顶部搜索词以浏览完整掌机游戏库。"
                : "Switch shoulder tabs or clear the top search box to browse your complete library."}
            </StmAlert>
          </StmPanel>
        ) : (
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Dense Vertical 2:3 Box-Art Capsule Grid */}
            <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:col-span-8">
              {filtered.map((game) => {
                const isSelected = selected?.id === game.id;
                return (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(game.id);
                      setActionMsg(null);
                    }}
                    aria-pressed={isSelected}
                    style={{
                      borderColor: isSelected ? "var(--stm-capsule-ring)" : "var(--stm-border)",
                      boxShadow: isSelected
                        ? "var(--stm-shadow-capsule-focus)"
                        : "var(--stm-shadow-card)",
                      borderRadius: "var(--stm-radius-md)",
                      backgroundColor: "var(--stm-surface)",
                    }}
                    className={`stm-deck-motion stm-focus-ring group relative flex min-w-0 cursor-pointer flex-col overflow-hidden border text-left ${
                      isSelected ? "-translate-y-0.5" : "opacity-90 hover:opacity-100"
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden">
                      <StmGameArt artId={game.id} />
                      <div
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(10, 15, 21, 0.3) 0%, transparent 38%, rgba(10, 15, 21, 0.92) 100%)",
                        }}
                        className="absolute inset-0"
                      />

                      {/* Top Row: Drive / Install State + Cloud */}
                      <div className="absolute inset-x-2 top-2 flex items-center justify-between gap-1">
                        <span
                          style={{
                            backgroundColor: "rgba(14, 20, 27, 0.82)",
                            color: game.installed ? "#f0f6fc" : "#b2c6dc",
                            fontFamily: "var(--stm-font-mono)",
                          }}
                          className="rounded-[3px] px-1.5 py-0.5 text-[9.5px] font-bold uppercase"
                        >
                          {game.installed
                            ? game.volume === "nvme"
                              ? "NVMe"
                              : "SD"
                            : isZh
                              ? "未安装"
                              : "CLOUD"}
                        </span>
                        <StmCompatDisc status={game.compat} size="sm" />
                      </div>

                      {/* Bottom Overlay Title & Playtime */}
                      <div className="absolute inset-x-2.5 bottom-2.5 space-y-0.5">
                        <div
                          style={{
                            fontFamily: "var(--stm-font-display)",
                            color: "#f0f6fc",
                          }}
                          className="line-clamp-2 text-[14px] leading-tight font-bold"
                        >
                          {game.title}
                        </div>
                        <div
                          style={{
                            color: "#c8d7e8",
                            fontFamily: "var(--stm-font-mono)",
                          }}
                          className="stm-tabular flex items-center justify-between text-[10px]"
                        >
                          <span>{game.playtimeH}h</span>
                          <span>{game.sizeGb} GB</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Selected Capsule Detail Blade */}
            {selected && (
              <aside className="min-w-0 lg:col-span-4">
                <StmPanel hud accentTop bodyClassName="p-0">
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <StmGameArt artId={selected.id} />
                    <div style={{ background: "var(--stm-scrim)" }} className="absolute inset-0" />
                    <div className="absolute top-3 left-3">
                      <StmCompatBadge status={selected.compat} locale={locale} />
                    </div>
                    <div className="absolute inset-x-4 bottom-3">
                      <h2
                        style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                        className="text-[22px] leading-tight font-extrabold"
                      >
                        {selected.title}
                      </h2>
                      <div style={{ color: "var(--stm-ink-secondary)" }} className="text-[12px]">
                        {selected.studio} · {selected.collection}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 p-4">
                    <p
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className="text-[12.5px] leading-relaxed"
                    >
                      {selected.notes[locale]}
                    </p>

                    <dl
                      style={{
                        borderColor: "var(--stm-divider)",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="stm-tabular space-y-2 border-t pt-3 text-[12px]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <dt style={{ color: "var(--stm-ink-muted)" }}>
                          {isZh ? "兼容运行层" : "Runtime"}
                        </dt>
                        <dd style={{ color: "var(--stm-primary-ink)" }} className="font-semibold">
                          {selected.runtime}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt style={{ color: "var(--stm-ink-muted)" }}>
                          {isZh ? "性能配置" : "Profile"}
                        </dt>
                        <dd style={{ color: "var(--stm-ink)" }} className="font-semibold">
                          {selected.fpsProfile}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt style={{ color: "var(--stm-ink-muted)" }}>
                          {isZh ? "安装介质" : "Storage"}
                        </dt>
                        <dd style={{ color: "var(--stm-ink)" }}>
                          {selected.volume === "nvme" ? "NVMe SSD" : "microSDXC"} ·{" "}
                          {selected.sizeGb} GB
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt style={{ color: "var(--stm-ink-muted)" }}>
                          {isZh ? "云存档" : "Cloud Saves"}
                        </dt>
                        <dd
                          style={{
                            color: selected.cloudSynced
                              ? "var(--stm-verified-ink)"
                              : "var(--stm-playable-ink)",
                          }}
                          className="inline-flex items-center gap-1 font-semibold"
                        >
                          <StmIcon icon={CloudCheck} size="xs" />
                          <span>
                            {selected.cloudSynced
                              ? isZh
                                ? "已同步"
                                : "Up to date"
                              : isZh
                                ? "待同步"
                                : "Pending"}
                          </span>
                        </dd>
                      </div>
                    </dl>

                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <StmButton
                          variant={selected.installed ? "primary" : "verified"}
                          size="lg"
                          className="flex-1"
                          leftIcon={
                            <StmIcon icon={selected.installed ? Play : Download} size="sm" />
                          }
                          onClick={
                            selected.installed
                              ? () =>
                                  setActionMsg(
                                    isZh
                                      ? `正在通过 ${selected.runtime} 启动 ${selected.title}...`
                                      : `Launching ${selected.title} via ${selected.runtime}...`
                                  )
                              : toggleInstallSelected
                          }
                        >
                          {selected.installed
                            ? isZh
                              ? "启动游戏"
                              : "Play"
                            : isZh
                              ? "立即安装"
                              : "Install"}
                        </StmButton>
                        {selected.installed && (
                          <StmButton
                            variant="default"
                            size="lg"
                            leftIcon={<StmIcon icon={ArrowRightLeft} size="sm" />}
                            onClick={moveSelectedDrive}
                          >
                            {selected.volume === "nvme" ? "→ SD" : "→ NVMe"}
                          </StmButton>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <StmButton
                          variant="default"
                          size="sm"
                          className="flex-1"
                          leftIcon={<StmIcon icon={SlidersHorizontal} size="xs" />}
                          onClick={() =>
                            setActionMsg(
                              isZh
                                ? `已校验 ${selected.title} 全部本地文件与着色器缓存。`
                                : `Verified local files & shader cache for ${selected.title}.`
                            )
                          }
                        >
                          {isZh ? "校验完整性" : "Verify Files"}
                        </StmButton>
                        {selected.installed && (
                          <StmButton variant="ghost" size="sm" onClick={toggleInstallSelected}>
                            {isZh ? "卸载" : "Uninstall"}
                          </StmButton>
                        )}
                      </div>
                    </div>

                    {actionMsg && (
                      <div className="stm-drawer-in">
                        <StmTag tone="telemetry">{actionMsg}</StmTag>
                      </div>
                    )}
                  </div>
                </StmPanel>
              </aside>
            )}
          </div>
        )}

        <StmGlyphBar
          prompts={[
            { button: "L1", label: isZh ? "上个分类" : "Prev Tab" },
            { button: "R1", label: isZh ? "下个分类" : "Next Tab" },
            { button: "A", label: isZh ? "启动 / 安装" : "Play / Install" },
            { button: "X", label: isZh ? "迁移存储卷" : "Move Drive", onClick: moveSelectedDrive },
            { button: "Y", label: isZh ? "全部游戏" : "All Games", onClick: clearView },
          ]}
          rightMeta={
            <>
              <StmIcon icon={HardDrive} size="xs" />
              <span>
                {filtered.length} / {games.length} {isZh ? "款作品" : "Titles"}
              </span>
            </>
          }
        />
      </div>
    </div>
  );
}
