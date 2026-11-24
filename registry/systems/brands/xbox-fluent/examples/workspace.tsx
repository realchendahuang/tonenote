import {
  Cloud,
  Download,
  HardDrive,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  EmeraldNexusMark,
  XbxBadge,
  XbxButton,
  XbxGamerscorePill,
  XbxGuideTabs,
  XbxIcon,
  XbxInput,
  XbxPanel,
  XbxPromptBar,
} from "../primitives";

type PassFilter = "all" | "day-one" | "cloud" | "quick-resume" | "xs";

interface LibraryEntry {
  id: string;
  title: string;
  studio: string;
  sizeGb: number;
  dayOne: boolean;
  cloud: boolean;
  quickResume: boolean;
  xsOptimized: boolean;
  installed: boolean;
  gamerscoreEarned: number;
  gamerscoreTotal: number;
  summary: { zh: string; en: string };
}

const PASS_CATALOG: LibraryEntry[] = [
  {
    id: "lib-starfall",
    title: "Starfall Horizon 6",
    studio: "Meridian Foundry",
    sizeGb: 94.2,
    dayOne: true,
    cloud: true,
    quickResume: true,
    xsOptimized: true,
    installed: true,
    gamerscoreEarned: 840,
    gamerscoreTotal: 1000,
    summary: {
      zh: "首发入库旗舰科幻战役，支持 4K 120Hz VRR、跨平台存档与 4 秒 Quick Resume。",
      en: "Day One flagship sci-fi campaign with 4K 120Hz VRR, cross-save, and 4s Quick Resume.",
    },
  },
  {
    id: "lib-apex",
    title: "Apex Tarmac Motorsport",
    studio: "Northline Racing",
    sizeGb: 112.8,
    dayOne: true,
    cloud: false,
    quickResume: true,
    xsOptimized: true,
    installed: true,
    gamerscoreEarned: 620,
    gamerscoreTotal: 1000,
    summary: {
      zh: "20 条动态天气激光扫描赛道，完整适配主机方向盘外设与实时光追车体反射。",
      en: "20 laser-scanned dynamic-weather circuits with wheel telemetry and real-time ray tracing.",
    },
  },
  {
    id: "lib-cinder",
    title: "Cinderborn Chronicles",
    studio: "Bramblegate Studio",
    sizeGb: 68.5,
    dayOne: true,
    cloud: true,
    quickResume: true,
    xsOptimized: true,
    installed: true,
    gamerscoreEarned: 410,
    gamerscoreTotal: 1000,
    summary: {
      zh: "支持 4 人合作地牢探险与云端零安装即开即玩，成就进度实时跨设备同步。",
      en: "4-player co-op dungeon delving with zero-install Cloud Play and instant Gamerscore sync.",
    },
  },
  {
    id: "lib-ironclad",
    title: "Ironclad Frontier",
    studio: "Cinderworks Interactive",
    sizeGb: 54.0,
    dayOne: false,
    cloud: true,
    quickResume: false,
    xsOptimized: true,
    installed: false,
    gamerscoreEarned: 120,
    gamerscoreTotal: 1000,
    summary: {
      zh: "策略战术机甲编队模拟，完整支持主机键盘鼠标直连与 60fps 战术俯瞰视角。",
      en: "Tactical squad-mech simulation supporting console mouse/keyboard and locked 60fps view.",
    },
  },
  {
    id: "lib-cobalt",
    title: "Cobalt Drift Rally",
    studio: "Fjordline Dev",
    sizeGb: 38.6,
    dayOne: false,
    cloud: true,
    quickResume: true,
    xsOptimized: false,
    installed: false,
    gamerscoreEarned: 0,
    gamerscoreTotal: 1000,
    summary: {
      zh: "北欧砂石拉力计时赛，轻巧容量且支持分屏双人同乐与 Quick Resume 热切。",
      en: "Nordic gravel rally time trials with split-screen couch play and Quick Resume support.",
    },
  },
];

export default function XboxFluentWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [filter, setFilter] = React.useState<PassFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(PASS_CATALOG[0].id);
  const [queuePaused, setQueuePaused] = React.useState(false);
  const [queuedIds, setQueuedIds] = React.useState<string[]>(["lib-ironclad"]);

  const filtered = PASS_CATALOG.filter((item) => {
    if (filter === "day-one" && !item.dayOne) return false;
    if (filter === "cloud" && !item.cloud) return false;
    if (filter === "quick-resume" && !item.quickResume) return false;
    if (filter === "xs" && !item.xsOptimized) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return item.title.toLowerCase().includes(q) || item.studio.toLowerCase().includes(q);
  });

  const activeTitle = filtered.find((g) => g.id === selectedId) ?? filtered[0] ?? PASS_CATALOG[0];

  const toggleQueue = (id: string) => {
    setQueuedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setFilter("all");
    setQuery("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--xbx-bg)",
        backgroundImage: "var(--xbx-hero-glow)",
        color: "var(--xbx-ink)",
        fontFamily: "var(--xbx-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Library Masthead */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <EmeraldNexusMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ color: "var(--xbx-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.08em] uppercase"
              >
                {isZh ? "翠盒通行证 · 游戏库与队列" : "EMERALD PASS · LIBRARY & QUEUE"}
              </div>
              <h1
                style={{ fontFamily: "var(--xbx-font-display)" }}
                className="text-[22px] leading-[1.1] font-extrabold sm:text-[25px]"
              >
                {isZh
                  ? "通行证游戏货架与高速下载管理"
                  : "Subscription Shelf & Active Download Queue"}
              </h1>
            </div>
          </div>

          <XbxGamerscorePill score={48720} />
        </header>

        {/* Active Download Queue Strip */}
        <div
          style={{
            backgroundColor: "var(--xbx-surface)",
            borderColor: "var(--xbx-border)",
            borderRadius: "var(--xbx-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
              <div className="flex items-center gap-2 font-bold">
                <span style={{ color: "var(--xbx-primary-ink)" }}>
                  <XbxIcon icon={Download} size="sm" />
                </span>
                <span>
                  {isZh
                    ? `正在下载：Ironclad Frontier（${queuedIds.length} 项队列）`
                    : `Downloading: Ironclad Frontier (${queuedIds.length} in queue)`}
                </span>
              </div>
              <span
                style={{
                  color: queuePaused ? "var(--xbx-gold-ink)" : "var(--xbx-primary-ink)",
                  fontFamily: "var(--xbx-font-mono)",
                }}
                className="xbx-tabular text-[11.5px] font-bold"
              >
                {queuePaused ? (isZh ? "已暂停 · 68%" : "PAUSED · 68%") : "412 Mbps · 68% · 02:14"}
              </span>
            </div>
            <div
              style={{
                backgroundColor: "var(--xbx-surface-elevated)",
                borderRadius: "var(--xbx-radius-pill)",
              }}
              className="h-2 w-full overflow-hidden"
            >
              <div
                style={{
                  width: "68%",
                  backgroundColor: queuePaused ? "var(--xbx-gold)" : "var(--xbx-primary)",
                }}
                className="xbx-motion h-full"
              />
            </div>
          </div>
          <XbxButton
            variant="default"
            size="sm"
            leftIcon={<XbxIcon icon={queuePaused ? Play : Pause} size="xs" />}
            onClick={() => setQueuePaused((p) => !p)}
          >
            {queuePaused ? (isZh ? "继续下载" : "Resume") : isZh ? "暂停队列" : "Pause Queue"}
          </XbxButton>
        </div>

        {/* Filter Bar + Search Input */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <XbxGuideTabs
            value={filter}
            onChange={setFilter}
            tabs={[
              { id: "all", label: isZh ? "全部库" : "All", count: PASS_CATALOG.length },
              { id: "day-one", label: isZh ? "首发入库" : "Day One", count: 3 },
              { id: "cloud", label: isZh ? "云端直玩" : "Cloud", count: 4 },
              { id: "quick-resume", label: "Quick Resume", count: 4 },
              { id: "xs", label: "X|S", count: 4 },
            ]}
          />
          <div className="w-full md:max-w-xs">
            <XbxInput
              id="xbx-lib-search"
              value={query}
              onChange={setQuery}
              placeholder={isZh ? "搜索通行证游戏或工作室…" : "Search Pass titles or studio…"}
              leftIcon={<XbxIcon icon={Search} size="sm" />}
            />
          </div>
        </div>

        {/* Main Shelf Grid + Selected Title Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            {filtered.length === 0 ? (
              <XbxPanel className="py-8 text-center">
                <div className="space-y-3">
                  <div
                    style={{ fontFamily: "var(--xbx-font-display)" }}
                    className="text-[18px] font-bold"
                  >
                    {isZh
                      ? "通行证游戏库中未找到匹配作品"
                      : "No Emerald Pass titles match your filter"}
                  </div>
                  <p style={{ color: "var(--xbx-ink-muted)" }} className="text-[13px]">
                    {isZh
                      ? "请清空关键词或切回全部库视图以浏览全部主机优化与云玩作品。"
                      : "Clear search terms or switch back to All to browse every X|S and Cloud Play title."}
                  </p>
                  <XbxButton
                    variant="primary"
                    size="md"
                    leftIcon={<XbxIcon icon={RotateCcw} size="sm" />}
                    onClick={resetFilters}
                  >
                    {isZh ? "重置库筛选" : "Reset Library Filters"}
                  </XbxButton>
                </div>
              </XbxPanel>
            ) : (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {filtered.map((item) => {
                  const selected = item.id === activeTitle.id;
                  const inQueue = queuedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      style={{
                        backgroundColor: selected
                          ? "var(--xbx-surface-elevated)"
                          : "var(--xbx-surface)",
                        borderColor: selected ? "var(--xbx-border-focus)" : "var(--xbx-border)",
                        borderRadius: "var(--xbx-radius-md)",
                      }}
                      className={`xbx-motion xbx-focus flex min-w-0 cursor-pointer flex-col justify-between space-y-3 border p-4 text-left ${
                        selected ? "xbx-tile-active" : ""
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <XbxBadge tone="pass">PASS</XbxBadge>
                          {item.dayOne ? <XbxBadge tone="gold">DAY ONE</XbxBadge> : null}
                          {item.quickResume ? <XbxBadge tone="quick">QR</XbxBadge> : null}
                          {item.cloud ? <XbxBadge tone="cloud">CLOUD</XbxBadge> : null}
                        </div>
                        <div
                          style={{
                            color: "var(--xbx-ink)",
                            fontFamily: "var(--xbx-font-display)",
                          }}
                          className="truncate text-[16px] font-bold"
                        >
                          {item.title}
                        </div>
                        <div style={{ color: "var(--xbx-ink-muted)" }} className="text-[12px]">
                          {item.studio} · {item.sizeGb} GB
                        </div>
                      </div>

                      <div
                        style={{
                          borderTopColor: "var(--xbx-divider)",
                          fontFamily: "var(--xbx-font-mono)",
                        }}
                        className="xbx-tabular flex items-center justify-between border-t pt-2.5 text-[11px]"
                      >
                        <span
                          style={{
                            color: item.installed
                              ? "var(--xbx-primary-ink)"
                              : inQueue
                                ? "var(--xbx-gold-ink)"
                                : "var(--xbx-cloud-ink)",
                          }}
                          className="font-bold"
                        >
                          {item.installed
                            ? isZh
                              ? "已安装 · NVMe"
                              : "INSTALLED · NVMe"
                            : inQueue
                              ? isZh
                                ? "队列下载中"
                                : "IN QUEUE"
                              : isZh
                                ? "可云玩 / 安装"
                                : "CLOUD / INSTALL"}
                        </span>
                        <span style={{ color: "var(--xbx-gold-ink)" }} className="font-semibold">
                          {item.gamerscoreEarned} G
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 4 Cols: Title Inspector Blade */}
          <aside className="min-w-0 lg:col-span-4">
            <XbxPanel
              blade
              title={activeTitle.title}
              subtitle={`${activeTitle.studio} · ${activeTitle.sizeGb} GB`}
              headerRight={
                activeTitle.xsOptimized ? <XbxBadge tone="neutral">X|S</XbxBadge> : undefined
              }
            >
              <div className="space-y-4">
                <p
                  style={{ color: "var(--xbx-ink-secondary)" }}
                  className="text-[13px] leading-[1.6]"
                >
                  {isZh ? activeTitle.summary.zh : activeTitle.summary.en}
                </p>

                <div
                  style={{
                    backgroundColor: "var(--xbx-surface-elevated)",
                    borderColor: "var(--xbx-border)",
                    borderRadius: "var(--xbx-radius-sm)",
                  }}
                  className="space-y-2 border p-3"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span style={{ color: "var(--xbx-ink-muted)" }}>
                      {isZh ? "成就进度" : "Gamerscore Progress"}
                    </span>
                    <span
                      style={{
                        color: "var(--xbx-gold-ink)",
                        fontFamily: "var(--xbx-font-mono)",
                      }}
                      className="xbx-tabular inline-flex items-center gap-1 font-bold"
                    >
                      <XbxIcon icon={Trophy} size="xs" />
                      <span>
                        {activeTitle.gamerscoreEarned}/{activeTitle.gamerscoreTotal} G
                      </span>
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--xbx-surface-inset)",
                      borderRadius: "var(--xbx-radius-pill)",
                    }}
                    className="h-2 w-full overflow-hidden"
                  >
                    <div
                      style={{
                        width: `${Math.round((activeTitle.gamerscoreEarned / activeTitle.gamerscoreTotal) * 100)}%`,
                        backgroundColor: "var(--xbx-gold)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  {activeTitle.installed ? (
                    <XbxButton
                      variant="primary"
                      size="md"
                      leftIcon={<XbxIcon icon={activeTitle.quickResume ? Zap : Play} size="sm" />}
                    >
                      {activeTitle.quickResume
                        ? isZh
                          ? "Quick Resume 启动"
                          : "Quick Resume Launch"
                        : isZh
                          ? "启动游戏"
                          : "Play Title"}
                    </XbxButton>
                  ) : (
                    <XbxButton
                      variant="primary"
                      size="md"
                      leftIcon={<XbxIcon icon={Download} size="sm" />}
                      onClick={() => toggleQueue(activeTitle.id)}
                    >
                      {queuedIds.includes(activeTitle.id)
                        ? isZh
                          ? "移出下载队列"
                          : "Remove from Queue"
                        : isZh
                          ? `加入安装队列 (${activeTitle.sizeGb} GB)`
                          : `Install (${activeTitle.sizeGb} GB)`}
                    </XbxButton>
                  )}

                  {activeTitle.cloud ? (
                    <XbxButton
                      variant="cloud"
                      size="md"
                      leftIcon={<XbxIcon icon={Cloud} size="sm" />}
                    >
                      {isZh ? "免下载云端直玩" : "Instant Cloud Play"}
                    </XbxButton>
                  ) : null}
                </div>

                <div
                  style={{
                    borderTopColor: "var(--xbx-divider)",
                    color: "var(--xbx-ink-muted)",
                    fontFamily: "var(--xbx-font-mono)",
                  }}
                  className="flex items-center justify-between border-t pt-3 text-[11px]"
                >
                  <span className="inline-flex items-center gap-1">
                    <XbxIcon icon={HardDrive} size="xs" />
                    <span>Internal NVMe</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <XbxIcon icon={Sparkles} size="xs" />
                    <span>Smart Delivery</span>
                  </span>
                </div>
              </div>
            </XbxPanel>
          </aside>
        </div>

        <XbxPromptBar
          prompts={[
            { button: "A", label: isZh ? "启动 / 安装" : "Play / Install" },
            { button: "X", label: isZh ? "云端直玩" : "Cloud Play" },
            { button: "Y", label: isZh ? "筛选分类" : "Filter Shelf" },
            { button: "MENU", label: isZh ? "管理加载项" : "Manage Add-ons" },
          ]}
          rightMeta={
            <span>
              {isZh
                ? `显示 ${filtered.length} / ${PASS_CATALOG.length} 款通行证作品`
                : `Showing ${filtered.length} of ${PASS_CATALOG.length} Pass titles`}
            </span>
          }
        />
      </div>
    </div>
  );
}
