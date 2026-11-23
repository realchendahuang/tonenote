import {
  CloudCheck,
  Filter,
  HardDrive,
  Play,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import * as React from "react";
import {
  StmAlert,
  StmButton,
  StmCompatBadge,
  type StmCompatStatus,
  StmGlyphBar,
  StmIcon,
  StmInput,
  StmPanel,
  StmShoulderTabs,
  StmStatusBar,
  StmTag,
} from "../primitives";

interface LibraryEntry {
  id: string;
  title: string;
  studio: string;
  compat: StmCompatStatus;
  volume: "nvme" | "sd";
  sizeGb: number;
  runtime: string;
  playtimeH: number;
  fpsProfile: string;
  notes: { zh: string; en: string };
}

const LIBRARY_GAMES: LibraryEntry[] = [
  {
    id: "valkyrie",
    title: "Valkyrie Drift EX",
    studio: "Northwind Interactive",
    compat: "verified",
    volume: "nvme",
    sizeGb: 18.4,
    runtime: "Proton 9.0-4",
    playtimeH: 42.6,
    fpsProfile: "90 FPS · 11W",
    notes: {
      zh: "完整支持手柄图标、800p 界面缩放与即时休眠恢复。",
      en: "Full controller glyphs, 800p UI scaling, and instant suspend-resume.",
    },
  },
  {
    id: "bastion",
    title: "Hollow Bastion IX",
    studio: "Cinder Foundry",
    compat: "verified",
    volume: "nvme",
    sizeGb: 9.8,
    runtime: "Linux Native Vulkan",
    playtimeH: 64.2,
    fpsProfile: "60 FPS · 8W",
    notes: {
      zh: "原生 Linux 二进制构建，着色器预缓存命中率 100%。",
      en: "Native Linux Vulkan binary with 100% shader pre-cache hit rate.",
    },
  },
  {
    id: "chrono",
    title: "Chrono Forge Tactics",
    studio: "Kestrel Works",
    compat: "playable",
    volume: "sd",
    sizeGb: 26.1,
    runtime: "Proton Experimental",
    playtimeH: 19.5,
    fpsProfile: "45 FPS · 9W",
    notes: {
      zh: "战斗界面偶有小字说明，启用放大镜快捷键即可清晰阅读。",
      en: "Minor compact tooltip text in squad view; magnifier shortcut supported.",
    },
  },
  {
    id: "solaris",
    title: "Solaris Circuit 90",
    studio: "Orbital Loom",
    compat: "playable",
    volume: "sd",
    sizeGb: 14.2,
    runtime: "Proton 9.0-4",
    playtimeH: 31.0,
    fpsProfile: "40 FPS · 12W",
    notes: {
      zh: "推荐右触控板光标 + 径向蓝图菜单，大型工厂稳定 40Hz。",
      en: "Right trackpad cursor + radial blueprint wheel keeps megabases locked at 40Hz.",
    },
  },
  {
    id: "harbor",
    title: "Iron Harbor Noir",
    studio: "Boreal Pixel",
    compat: "verified",
    volume: "nvme",
    sizeGb: 6.4,
    runtime: "Proton 9.0-4",
    playtimeH: 12.8,
    fpsProfile: "60 FPS · 6W",
    notes: {
      zh: "极低功耗 6W 运行，便携通勤续航可达 5.5 小时以上。",
      en: "Sip-power 6W envelope stretching commute sessions past 5.5 hours.",
    },
  },
  {
    id: "tundra",
    title: "Tundra Anti-Cheat Arena",
    studio: "PolarNet Games",
    compat: "unsupported",
    volume: "sd",
    sizeGb: 41.5,
    runtime: "Kernel AC Pending",
    playtimeH: 0.4,
    fpsProfile: "N/A",
    notes: {
      zh: "第三方内核级反作弊尚未启用 Linux 便携运行支持，建议串流游玩。",
      en: "Kernel anti-cheat module is not yet enabled for portable Linux runtime; use Remote Play.",
    },
  },
];

export default function SteamDeckWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [compatFilter, setCompatFilter] = React.useState<"all" | StmCompatStatus>("all");
  const [volumeFilter, setVolumeFilter] = React.useState<"all" | "nvme" | "sd">("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(LIBRARY_GAMES[0].id);
  const [actionMsg, setActionMsg] = React.useState<string | null>(null);

  const filtered = LIBRARY_GAMES.filter((g) => {
    if (compatFilter !== "all" && g.compat !== compatFilter) return false;
    if (volumeFilter !== "all" && g.volume !== volumeFilter) return false;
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

  const selected = filtered.find((g) => g.id === selectedId) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setCompatFilter("all");
    setVolumeFilter("all");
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
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <StmStatusBar locale={locale} />

        {/* Filter Toolbar */}
        <StmPanel
          accentTop
          title={
            isZh
              ? "掌机高密度游戏库 · 兼容认证与存储卷管理"
              : "Dense Handheld Library · Compatibility & Volumes"
          }
          subtitle={
            isZh
              ? "按 Verified / Playable 兼容等级或 NVMe / microSD 介质即时筛选已安装作品。"
              : "Filter installed titles by Deck compatibility tier or NVMe / microSDXC storage volume."
          }
          headerRight={
            <StmShoulderTabs
              value={compatFilter}
              onChange={(next) => {
                setCompatFilter(next);
                setActionMsg(null);
              }}
              items={[
                { id: "all", label: isZh ? "全部" : "All", count: LIBRARY_GAMES.length },
                { id: "verified", label: isZh ? "已认证" : "Verified", count: 3 },
                { id: "playable", label: isZh ? "可游玩" : "Playable", count: 2 },
                { id: "unsupported", label: isZh ? "不支持" : "Unsupported", count: 1 },
              ]}
            />
          }
          bodyClassName="p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1 sm:max-w-sm">
              <StmInput
                value={query}
                onChange={setQuery}
                onClear={() => setQuery("")}
                leftIcon={<StmIcon icon={Search} size="sm" />}
                placeholder={
                  isZh
                    ? "按游戏名、工作室或 Proton 版本检索..."
                    : "Search title, studio, or Proton build..."
                }
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span
                style={{ color: "var(--stm-ink-muted)" }}
                className="inline-flex items-center gap-1 text-[12px]"
              >
                <StmIcon icon={Filter} size="xs" />
                <span>{isZh ? "存储卷：" : "Volume:"}</span>
              </span>
              <StmTag active={volumeFilter === "all"} onClick={() => setVolumeFilter("all")}>
                {isZh ? "全部介质" : "All Drives"}
              </StmTag>
              <StmTag active={volumeFilter === "nvme"} onClick={() => setVolumeFilter("nvme")}>
                NVMe 512GB
              </StmTag>
              <StmTag active={volumeFilter === "sd"} onClick={() => setVolumeFilter("sd")}>
                microSDXC 1TB
              </StmTag>
            </div>
          </div>

          {/* Main Split: Library Grid + Proton Inspector */}
          {filtered.length === 0 ? (
            <StmAlert
              tone="playable"
              title={isZh ? "未找到符合条件的掌机游戏" : "No Matching Titles Found"}
              action={
                <StmButton
                  variant="primary"
                  size="sm"
                  leftIcon={<StmIcon icon={RotateCcw} size="xs" />}
                  onClick={resetFilters}
                >
                  {isZh ? "重置筛选" : "Reset Filters"}
                </StmButton>
              }
            >
              {isZh
                ? "当前关键词或兼容等级筛选组合返回 0 款作品，点击右侧按钮一键恢复完整游戏库。"
                : "Current search query and compatibility filters returned zero titles. Reset filters to view your full library."}
            </StmAlert>
          ) : (
            <div className="grid gap-4 lg:grid-cols-12">
              {/* Dense 2-Col / 3-Col Library Grid */}
              <div className="grid min-w-0 gap-2.5 sm:grid-cols-2 lg:col-span-8">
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
                        backgroundColor: isSelected
                          ? "var(--stm-surface-elevated)"
                          : "var(--stm-surface-inset)",
                        borderColor: isSelected ? "var(--stm-border-focus)" : "var(--stm-border)",
                        borderRadius: "var(--stm-radius-md)",
                        boxShadow: isSelected ? "var(--stm-shadow-focus)" : "none",
                      }}
                      className="stm-deck-motion stm-focus-ring flex min-w-0 cursor-pointer flex-col justify-between border p-3 text-left"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <StmCompatBadge status={game.compat} locale={locale} compact />
                          <span
                            style={{
                              color: "var(--stm-ink-muted)",
                              fontFamily: "var(--stm-font-mono)",
                            }}
                            className="stm-tabular text-[10px] font-semibold uppercase"
                          >
                            {game.volume === "nvme" ? "NVMe" : "microSD"} · {game.sizeGb} GB
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div
                            style={{
                              fontFamily: "var(--stm-font-display)",
                              color: "var(--stm-ink)",
                            }}
                            className="truncate text-[16px] font-bold"
                          >
                            {game.title}
                          </div>
                          <div
                            style={{ color: "var(--stm-ink-muted)" }}
                            className="truncate text-[11px]"
                          >
                            {game.studio}
                          </div>
                        </div>
                      </div>

                      <div
                        style={{
                          borderColor: "var(--stm-divider)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="stm-tabular mt-2.5 flex items-center justify-between border-t pt-2 text-[11px]"
                      >
                        <span style={{ color: "var(--stm-primary-ink)" }}>{game.fpsProfile}</span>
                        <span style={{ color: "var(--stm-ink-muted)" }}>{game.playtimeH}h</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Selected Game Inspector */}
              {selected && (
                <aside
                  style={{
                    backgroundColor: "var(--stm-surface-hud)",
                    borderColor: "var(--stm-border)",
                    borderRadius: "var(--stm-radius-md)",
                  }}
                  className="stm-drawer-in flex min-w-0 flex-col justify-between space-y-4 border p-4 lg:col-span-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <StmCompatBadge status={selected.compat} locale={locale} />
                      <span
                        style={{
                          color: "var(--stm-ink-muted)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="stm-tabular text-[11px]"
                      >
                        {selected.sizeGb} GB
                      </span>
                    </div>

                    <div>
                      <h4
                        style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                        className="text-[20px] font-extrabold"
                      >
                        {selected.title}
                      </h4>
                      <p
                        style={{ color: "var(--stm-ink-secondary)" }}
                        className="mt-1 text-[12px] leading-relaxed"
                      >
                        {selected.notes[locale]}
                      </p>
                    </div>

                    <dl
                      style={{
                        borderColor: "var(--stm-divider)",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="stm-tabular space-y-2 border-t pt-3 text-[12px]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <dt style={{ color: "var(--stm-ink-muted)" }}>
                          {isZh ? "兼容层" : "Runtime"}
                        </dt>
                        <dd style={{ color: "var(--stm-primary-ink)" }} className="font-semibold">
                          {selected.runtime}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt style={{ color: "var(--stm-ink-muted)" }}>
                          {isZh ? "性能预设" : "Profile"}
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
                          {selected.volume === "nvme" ? "NVMe SSD" : "microSDXC"}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt style={{ color: "var(--stm-ink-muted)" }}>
                          {isZh ? "云存档" : "Cloud"}
                        </dt>
                        <dd
                          style={{ color: "var(--stm-verified-ink)" }}
                          className="inline-flex items-center gap-1"
                        >
                          <StmIcon icon={CloudCheck} size="xs" />
                          <span>{isZh ? "已同步" : "Synced"}</span>
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <StmButton
                        variant={selected.compat === "unsupported" ? "danger" : "primary"}
                        className="flex-1"
                        leftIcon={<StmIcon icon={Play} size="sm" />}
                        onClick={() =>
                          setActionMsg(
                            selected.compat === "unsupported"
                              ? isZh
                                ? `已向主机发起 ${selected.title} 局域网串流会话。`
                                : `Started Remote Play stream session for ${selected.title}.`
                              : isZh
                                ? `正在通过 ${selected.runtime} 启动 ${selected.title}...`
                                : `Launching ${selected.title} via ${selected.runtime}...`
                          )
                        }
                      >
                        {selected.compat === "unsupported"
                          ? isZh
                            ? "串流游玩"
                            : "Remote Play"
                          : isZh
                            ? "启动"
                            : "Launch"}
                      </StmButton>
                      <StmButton
                        variant="default"
                        leftIcon={<StmIcon icon={SlidersHorizontal} size="sm" />}
                        onClick={() =>
                          setActionMsg(
                            isZh
                              ? `已校验 ${selected.title} 的 482 个着色器文件完整性。`
                              : `Verified 482 local files & shader cache for ${selected.title}.`
                          )
                        }
                      >
                        {isZh ? "校验" : "Verify"}
                      </StmButton>
                    </div>
                    {actionMsg && (
                      <p
                        style={{
                          color: "var(--stm-telemetry-ink)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="text-[11px] leading-snug"
                      >
                        {actionMsg}
                      </p>
                    )}
                  </div>
                </aside>
              )}
            </div>
          )}
        </StmPanel>

        <StmGlyphBar
          prompts={[
            { button: "A", label: isZh ? "打开详情" : "Inspect" },
            { button: "X", label: isZh ? "校验完整性" : "Verify Files" },
            { button: "Y", label: isZh ? "重置筛选" : "Reset Filter", onClick: resetFilters },
            { button: "B", label: isZh ? "返回主屏" : "Home" },
          ]}
          rightMeta={
            <>
              <StmIcon icon={HardDrive} size="xs" />
              <span>
                {isZh
                  ? `显示 ${filtered.length} / ${LIBRARY_GAMES.length} 款`
                  : `${filtered.length} / ${LIBRARY_GAMES.length} Titles`}
              </span>
            </>
          }
        />
      </div>
    </div>
  );
}
