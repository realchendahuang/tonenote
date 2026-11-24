import {
  Cloud,
  Download,
  Gamepad2,
  HardDrive,
  Play,
  RotateCcw,
  Search,
  ShoppingBag,
  Sparkles,
  Tag,
} from "lucide-react";
import * as React from "react";
import {
  AegisPlayMark,
  CONSOLE_GAMES,
  ConsoleButton,
  ConsoleGameArt,
  ConsoleGlassCard,
  ConsoleIcon,
  ConsoleTextField,
  ConsoleTrophyBadge,
} from "../primitives";

type LibraryFilter = "all" | "installed" | "plus" | "deals" | "platinum";

export default function ConsoleWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [filter, setFilter] = React.useState<LibraryFilter>("all");
  const [query, setQuery] = React.useState("");
  const [downloadingId, setDownloadingId] = React.useState<string | null>("citadel");
  const [downloadPct, setDownloadPct] = React.useState(64);
  const [cartIds, setCartIds] = React.useState<string[]>([]);

  React.useEffect(() => {
    if (!downloadingId) return;
    const timer = window.setInterval(() => {
      setDownloadPct((prev) => (prev >= 100 ? 18 : prev + 4));
    }, 1100);
    return () => window.clearInterval(timer);
  }, [downloadingId]);

  const q = query.trim().toLowerCase();
  const visible = CONSOLE_GAMES.filter((g) => {
    if (filter === "installed" && !g.installed) return false;
    if (filter === "plus" && !g.plusCatalog) return false;
    if (filter === "deals" && !g.discountPct) return false;
    if (filter === "platinum" && g.trophies.platinum === 0) return false;
    if (!q) return true;
    return `${g.title.zh} ${g.title.en} ${g.genre.zh} ${g.genre.en} ${g.studio} ${g.specs}`
      .toLowerCase()
      .includes(q);
  });

  const installedGb = CONSOLE_GAMES.filter((g) => g.installed).reduce(
    (sum, g) => sum + g.sizeGb,
    0
  );
  const capturesGb = 42.6;
  const systemGb = 158.0;
  const ssdCapacityGb = 825;
  const gamesPct = Math.round((installedGb / ssdCapacityGb) * 100);
  const capturesPct = Math.round((capturesGb / ssdCapacityGb) * 100);
  const systemPct = Math.round((systemGb / ssdCapacityGb) * 100);
  const freeGb = Math.max(0, ssdCapacityGb - installedGb - capturesGb - systemGb);

  const toggleCart = (id: string) => {
    setCartIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const resetFilters = () => {
    setFilter("all");
    setQuery("");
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
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <AegisPlayMark className="h-6 w-6" />
              <span
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.1em]"
              >
                {isZh ? "神盾主机 · 游戏库、商店与奖杯" : "AEGISPLAY · LIBRARY, STORE & TROPHIES"}
              </span>
            </div>
            <h1
              style={{ fontFamily: "var(--psx-font-display)" }}
              className="text-2xl font-light tracking-[-0.025em] sm:text-3xl"
            >
              {isZh ? "游戏收藏、商店特惠与白金殿堂" : "Game Library, Store Deals & Trophy Vault"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {cartIds.length > 0 ? (
              <ConsoleButton variant="commerce" size="sm">
                <ConsoleIcon icon={ShoppingBag} size="xs" />
                <span className="psx-tabular">
                  {isZh ? `商店购物车 (${cartIds.length})` : `Store Cart (${cartIds.length})`}
                </span>
              </ConsoleButton>
            ) : null}
            <ConsoleButton variant="glass" size="sm" onClick={() => setQuery("retro-cartridge-99")}>
              <span>{isZh ? "测试空状态" : "Preview Empty State"}</span>
            </ConsoleButton>
          </div>
        </header>

        {/* Top 2-Column Telemetry: Segmented NVMe SSD Bar + Live Download Queue */}
        <div className="grid gap-4 lg:grid-cols-12">
          <ConsoleGlassCard radius="md" className="min-w-0 space-y-2.5 p-4 lg:col-span-7">
            <div className="psx-tabular flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <ConsoleIcon icon={HardDrive} size="xs" className="text-[var(--psx-cobalt-ink)]" />
                <span>{isZh ? "定制高速 NVMe SSD 分段占用" : "Custom NVMe SSD Breakdown"}</span>
              </span>
              <span
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-ink-secondary)" }}
              >
                {isZh ? `剩余 ${freeGb.toFixed(1)} GB 可用` : `${freeGb.toFixed(1)} GB free`}
              </span>
            </div>
            <div
              style={{ backgroundColor: "var(--psx-bg-subtle)" }}
              className="flex h-2.5 w-full overflow-hidden rounded-full"
            >
              <div
                style={{ width: `${gamesPct}%`, backgroundColor: "var(--psx-cobalt)" }}
                className="h-full"
                title="Games"
              />
              <div
                style={{ width: `${capturesPct}%`, backgroundColor: "var(--psx-plus-gold)" }}
                className="h-full"
                title="Media Captures"
              />
              <div
                style={{ width: `${systemPct}%`, backgroundColor: "var(--psx-ink-muted)" }}
                className="h-full opacity-55"
                title="System"
              />
            </div>
            <div className="psx-tabular flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px]">
              <span className="inline-flex items-center gap-1.5">
                <span
                  style={{ backgroundColor: "var(--psx-cobalt)" }}
                  className="h-2 w-2 rounded-full"
                />
                <span>
                  {isZh ? "游戏与扩展" : "Games"} {installedGb.toFixed(1)} GB
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  style={{ backgroundColor: "var(--psx-plus-gold)" }}
                  className="h-2 w-2 rounded-full"
                />
                <span>
                  {isZh ? "4K 录屏截图" : "Captures"} {capturesGb} GB
                </span>
              </span>
              <span
                style={{ color: "var(--psx-ink-muted)" }}
                className="inline-flex items-center gap-1.5"
              >
                <span
                  style={{ backgroundColor: "var(--psx-ink-muted)" }}
                  className="h-2 w-2 rounded-full opacity-55"
                />
                <span>
                  {isZh ? "系统分区" : "OS"} {systemGb} GB
                </span>
              </span>
            </div>
          </ConsoleGlassCard>

          <ConsoleGlassCard radius="md" className="min-w-0 space-y-2.5 p-4 lg:col-span-5">
            <div className="psx-tabular flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <ConsoleIcon icon={Download} size="xs" className="text-[var(--psx-cobalt-ink)]" />
                <span>{isZh ? "后台下载队列" : "Active Download Queue"}</span>
              </span>
              <span
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                className="font-bold"
              >
                {downloadingId ? `${downloadPct}% · 118 MB/s` : isZh ? "已暂停" : "Paused"}
              </span>
            </div>
            <div
              style={{ backgroundColor: "var(--psx-bg-subtle)" }}
              className="h-2 w-full overflow-hidden rounded-full"
            >
              <div
                style={{
                  width: `${downloadingId ? downloadPct : 0}%`,
                  backgroundColor: "var(--psx-cobalt)",
                  transition: "width 380ms var(--psx-ease-spatial)",
                }}
                className="h-full rounded-full"
              />
            </div>
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span style={{ color: "var(--psx-ink-secondary)" }} className="truncate">
                {isZh ? "穹顶回响 · v1.04 光追材质包" : "Citadel Echoes · v1.04 Ray-Tracing Pack"}
              </span>
              <button
                type="button"
                onClick={() => setDownloadingId((id) => (id ? null : "citadel"))}
                style={{ color: "var(--psx-cobalt-ink)" }}
                className="shrink-0 cursor-pointer font-semibold hover:underline"
              >
                {downloadingId ? (isZh ? "暂停" : "Pause") : isZh ? "继续" : "Resume"}
              </button>
            </div>
          </ConsoleGlassCard>
        </div>

        {/* Filter & Search Toolbar */}
        <ConsoleGlassCard radius="md" className="p-4">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部作品 (6)" : "All Titles (6)" },
                  { id: "installed", label: isZh ? "已安装" : "Installed" },
                  { id: "plus", label: isZh ? "Plus 游戏目录" : "Plus Catalog" },
                  { id: "deals", label: isZh ? "商店特惠" : "Store Deals" },
                  { id: "platinum", label: isZh ? "已获白金" : "Platinum" },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    style={{
                      backgroundColor: active
                        ? tab.id === "deals"
                          ? "var(--psx-commerce)"
                          : "var(--psx-cobalt)"
                        : "var(--psx-bg-subtle)",
                      color: active ? "#ffffff" : "var(--psx-ink-secondary)",
                      borderRadius: "var(--psx-radius-pill)",
                    }}
                    className="psx-spatial-motion psx-spatial-focus cursor-pointer px-3.5 py-1.5 text-xs font-semibold"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="w-full min-w-0 md:w-72">
              <ConsoleTextField
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "搜索游戏、工作室或 120Hz…" : "Search title, studio, or 120Hz…"}
                aria-label={isZh ? "搜索游戏库" : "Search game library"}
                trailing={
                  <ConsoleIcon icon={Search} size="xs" className="text-[var(--psx-ink-muted)]" />
                }
              />
            </div>
          </div>
        </ConsoleGlassCard>

        {/* Library Grid or Empty-State Recovery */}
        {visible.length === 0 ? (
          <ConsoleGlassCard
            radius="lg"
            className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center"
          >
            <div
              style={{
                backgroundColor: "var(--psx-bg-subtle)",
                border: "1px solid var(--psx-border)",
                borderRadius: "var(--psx-radius-md)",
              }}
              className="flex h-12 w-12 items-center justify-center"
            >
              <ConsoleIcon icon={Gamepad2} size="lg" className="text-[var(--psx-cobalt-ink)]" />
            </div>
            <div className="space-y-1">
              <h2 style={{ fontFamily: "var(--psx-font-display)" }} className="text-lg font-medium">
                {isZh ? "游戏库中未找到匹配作品" : "No titles match your library filter"}
              </h2>
              <p style={{ color: "var(--psx-ink-secondary)" }} className="max-w-md text-xs">
                {isZh
                  ? `关键词 “${query}” 在当前分类下无结果。点击下方按钮重置筛选以恢复完整游戏库。`
                  : `No games matched "${query}" in this view. Reset filters to restore your console library.`}
              </p>
            </div>
            <ConsoleButton variant="cobalt" size="sm" onClick={resetFilters}>
              <ConsoleIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选并恢复游戏库" : "Restore Full Library"}</span>
            </ConsoleButton>
          </ConsoleGlassCard>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {visible.map((g) => {
              const salePrice = g.discountPct
                ? g.storePriceUsd * (1 - g.discountPct / 100)
                : g.storePriceUsd;
              const inCart = cartIds.includes(g.id);

              return (
                <ConsoleGlassCard key={g.id} radius="md" className="min-w-0 space-y-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div
                        style={{
                          borderRadius: "14px",
                          border: "1px solid var(--psx-border)",
                        }}
                        className="h-14 w-14 shrink-0 overflow-hidden shadow-xs"
                      >
                        <ConsoleGameArt artId={g.id} variant="tile" className="h-full w-full" />
                      </div>
                      <div className="min-w-0">
                        <div
                          style={{
                            fontFamily: "var(--psx-font-mono)",
                            color: "var(--psx-ink-muted)",
                          }}
                          className="truncate text-[10px] tracking-[0.08em] uppercase"
                        >
                          {g.studio}
                        </div>
                        <h2
                          style={{ fontFamily: "var(--psx-font-display)" }}
                          className="truncate text-base font-semibold"
                        >
                          {g.title[locale]}
                        </h2>
                        <div style={{ color: "var(--psx-ink-muted)" }} className="truncate text-xs">
                          {g.genre[locale]} ·{" "}
                          <span style={{ fontFamily: "var(--psx-font-mono)" }}>{g.specs}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      {g.plusCatalog ? (
                        <span
                          style={{
                            backgroundColor: "var(--psx-plus-gold-soft)",
                            color: "var(--psx-plus-gold-ink)",
                            borderRadius: "var(--psx-radius-pill)",
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 font-mono text-[10px] font-bold"
                        >
                          <ConsoleIcon icon={Sparkles} size="xs" />
                          <span>PLUS</span>
                        </span>
                      ) : null}
                      {g.discountPct ? (
                        <span
                          style={{
                            backgroundColor: "var(--psx-commerce-soft)",
                            color: "var(--psx-commerce-ink)",
                            borderRadius: "var(--psx-radius-pill)",
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[10px] font-bold"
                        >
                          <ConsoleIcon icon={Tag} size="xs" />
                          <span>-{g.discountPct}%</span>
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* Trophy Progress Bar */}
                  <div className="psx-tabular space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span style={{ color: "var(--psx-ink-secondary)" }}>
                        {isZh
                          ? `已游玩 ${g.playtimeHrs}h · ${g.sizeGb} GB`
                          : `${g.playtimeHrs}h played · ${g.sizeGb} GB`}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--psx-font-mono)",
                          color: "var(--psx-cobalt-ink)",
                        }}
                        className="font-bold"
                      >
                        {g.progressPct}%
                      </span>
                    </div>
                    <div
                      style={{ backgroundColor: "var(--psx-bg-subtle)" }}
                      className="h-1.5 w-full overflow-hidden rounded-full"
                    >
                      <div
                        style={{ width: `${g.progressPct}%`, backgroundColor: "var(--psx-cobalt)" }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {g.trophies.platinum > 0 ? (
                        <ConsoleTrophyBadge
                          tier="platinum"
                          count={g.trophies.platinum}
                          locale={locale}
                        />
                      ) : null}
                      <ConsoleTrophyBadge tier="gold" count={g.trophies.gold} locale={locale} />
                      <ConsoleTrophyBadge tier="silver" count={g.trophies.silver} locale={locale} />
                    </div>

                    <div className="flex items-center gap-2">
                      {g.installed ? (
                        <ConsoleButton variant="white" size="sm">
                          <ConsoleIcon icon={Play} size="xs" />
                          <span>{isZh ? "启动" : "Play"}</span>
                        </ConsoleButton>
                      ) : (
                        <>
                          {g.cloudReady ? (
                            <ConsoleButton variant="glass" size="sm">
                              <ConsoleIcon icon={Cloud} size="xs" />
                              <span>{isZh ? "云串流" : "Stream"}</span>
                            </ConsoleButton>
                          ) : null}
                          <ConsoleButton
                            variant={inCart ? "cobalt" : "commerce"}
                            size="sm"
                            onClick={() => toggleCart(g.id)}
                          >
                            <ConsoleIcon icon={ShoppingBag} size="xs" />
                            <span className="psx-tabular">
                              {inCart ? (isZh ? "已加购" : "In Cart") : `$${salePrice.toFixed(2)}`}
                            </span>
                          </ConsoleButton>
                        </>
                      )}
                    </div>
                  </div>
                </ConsoleGlassCard>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
