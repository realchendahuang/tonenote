import { Cloud, Gamepad2, HardDrive, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  AegisPlayMark,
  CONSOLE_GAMES,
  ConsoleButton,
  ConsoleGlassCard,
  ConsoleIcon,
  ConsoleTextField,
  ConsoleTrophyBadge,
} from "../primitives";

type LibraryFilter = "all" | "installed" | "platinum" | "cloud";

export default function ConsoleWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [filter, setFilter] = React.useState<LibraryFilter>("all");
  const [query, setQuery] = React.useState("");

  const q = query.trim().toLowerCase();
  const visible = CONSOLE_GAMES.filter((g) => {
    if (filter === "installed" && !g.installed) return false;
    if (filter === "platinum" && g.trophies.platinum === 0) return false;
    if (filter === "cloud" && !g.cloudReady) return false;
    if (!q) return true;
    return `${g.title.zh} ${g.title.en} ${g.genre.zh} ${g.genre.en} ${g.specs}`
      .toLowerCase()
      .includes(q);
  });

  const installedGb = CONSOLE_GAMES.filter((g) => g.installed).reduce(
    (sum, g) => sum + g.sizeGb,
    0
  );
  const ssdCapacityGb = 825;
  const ssdPct = Math.round((installedGb / ssdCapacityGb) * 100);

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
        {/* Header + SSD Meter */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <AegisPlayMark className="h-6 w-6" />
              <span
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.1em]"
              >
                {isZh ? "神盾主机中心 · 游戏库与奖杯" : "AEGISPLAY · LIBRARY & TROPHIES"}
              </span>
            </div>
            <h1
              style={{ fontFamily: "var(--psx-font-display)" }}
              className="text-xl font-extrabold tracking-[-0.025em] sm:text-2xl"
            >
              {isZh ? "主机游戏库与白金奖杯殿堂" : "Console Library & Trophy Vault"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ConsoleButton variant="glass" size="sm" onClick={() => setQuery("retro-cartridge-99")}>
              <span>{isZh ? "测试空状态" : "Preview Empty State"}</span>
            </ConsoleButton>
          </div>
        </header>

        {/* SSD Storage Strip */}
        <ConsoleGlassCard radius="md" className="space-y-2 p-4">
          <div className="psx-tabular flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold">
              <ConsoleIcon icon={HardDrive} size="xs" className="text-[var(--psx-cobalt-ink)]" />
              <span>{isZh ? "主机高速 NVMe SSD 存储" : "Console NVMe SSD Storage"}</span>
            </span>
            <span style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-ink-secondary)" }}>
              {installedGb.toFixed(1)} GB / {ssdCapacityGb} GB ({ssdPct}%)
            </span>
          </div>
          <div
            style={{ backgroundColor: "var(--psx-bg-subtle)" }}
            className="h-2 w-full overflow-hidden rounded-full"
          >
            <div
              style={{ width: `${ssdPct}%`, backgroundColor: "var(--psx-cobalt)" }}
              className="h-full rounded-full"
            />
          </div>
        </ConsoleGlassCard>

        {/* Filter & Search Toolbar */}
        <ConsoleGlassCard radius="md" className="p-4">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部游戏" : "All Titles" },
                  { id: "installed", label: isZh ? "已安装" : "Installed" },
                  { id: "platinum", label: isZh ? "已获白金" : "Platinum" },
                  { id: "cloud", label: isZh ? "支持云串流" : "Cloud Stream" },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--psx-cobalt)" : "var(--psx-bg-subtle)",
                      color: active ? "var(--psx-ink-on-cobalt)" : "var(--psx-ink-secondary)",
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
                placeholder={isZh ? "搜索游戏名、类型或帧率…" : "Search title, genre, or 120Hz…"}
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
              <h2
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-base font-extrabold"
              >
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
            {visible.map((g) => (
              <ConsoleGlassCard key={g.id} radius="md" className="min-w-0 space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      style={{ backgroundColor: g.accentHex }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] text-white"
                    >
                      <ConsoleIcon icon={Gamepad2} size="md" />
                    </span>
                    <div className="min-w-0">
                      <h2
                        style={{ fontFamily: "var(--psx-font-display)" }}
                        className="truncate text-base font-extrabold"
                      >
                        {g.title[locale]}
                      </h2>
                      <div style={{ color: "var(--psx-ink-muted)" }} className="truncate text-xs">
                        {g.genre[locale]} ·{" "}
                        <span style={{ fontFamily: "var(--psx-font-mono)" }}>{g.specs}</span>
                      </div>
                    </div>
                  </div>

                  {g.cloudReady ? (
                    <span
                      style={{
                        backgroundColor: "var(--psx-cobalt-soft)",
                        color: "var(--psx-cobalt-ink)",
                        borderRadius: "var(--psx-radius-pill)",
                      }}
                      className="inline-flex shrink-0 items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold"
                    >
                      <ConsoleIcon icon={Cloud} size="xs" />
                      <span>Cloud</span>
                    </span>
                  ) : null}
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
                      style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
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
                  <ConsoleButton variant={g.installed ? "cobalt" : "glass"} size="sm">
                    <span>
                      {g.installed ? (isZh ? "启动" : "Play") : isZh ? "云端游玩" : "Stream"}
                    </span>
                  </ConsoleButton>
                </div>
              </ConsoleGlassCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
