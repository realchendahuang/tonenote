import {
  BatteryCharging,
  HardDrive,
  Headphones,
  MoreHorizontal,
  Play,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Trophy,
  Users,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  AegisPlayMark,
  CONSOLE_GAMES,
  ConsoleButton,
  ConsoleControlDock,
  ConsoleGameArt,
  ConsoleGlassCard,
  ConsoleIcon,
  ConsoleLegendBar,
  ConsoleTrophyBadge,
} from "../primitives";

export default function ConsoleLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [topTab, setTopTab] = React.useState<"games" | "media">("games");
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const [launching, setLaunching] = React.useState(false);
  const [launchNotice, setLaunchNotice] = React.useState<string | null>(null);
  const [controlOpen, setControlOpen] = React.useState(false);
  const [dockModule, setDockModule] = React.useState("switcher");

  const game = CONSOLE_GAMES[selectedIdx] ?? CONSOLE_GAMES[0];
  const primaryActivity = game.activities[0];

  const handleLaunch = (mode: "game" | "activity") => {
    setLaunching(true);
    setLaunchNotice(null);
    window.setTimeout(() => {
      setLaunching(false);
      setLaunchNotice(
        mode === "activity" && primaryActivity
          ? isZh
            ? `已跳过主菜单，直接热启动活动卡：${primaryActivity.title.zh}`
            : `Bypassed title screen — resuming Activity Card: ${primaryActivity.title.en}`
          : isZh
            ? `正在以 ${game.specs} 启动《${game.title.zh}》`
            : `Launching ${game.title.en} in ${game.specs}`
      );
    }, 520);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setSelectedIdx((i) => (i + 1) % CONSOLE_GAMES.length);
      setLaunchNotice(null);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSelectedIdx((i) => (i - 1 + CONSOLE_GAMES.length) % CONSOLE_GAMES.length);
      setLaunchNotice(null);
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      style={{
        backgroundColor: "var(--psx-bg-canvas)",
        color: "var(--psx-ink)",
        fontFamily: "var(--psx-font-sans)",
      }}
      className="psx-cobalt-bloom min-h-full w-full overflow-x-hidden px-4 py-5 outline-none sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Authentic PS5 Top Bar: Games / Media tabs left, Search / Settings / Avatar / Clock right */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <AegisPlayMark className="h-7 w-7" />
              <span
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                className="hidden text-[11px] font-semibold tracking-[0.12em] uppercase sm:inline"
              >
                AEGISPLAY 5
              </span>
            </div>

            <nav className="flex items-center gap-4" aria-label={isZh ? "主屏幕模式" : "Home mode"}>
              {(
                [
                  { id: "games", label: isZh ? "游戏" : "Games" },
                  { id: "media", label: isZh ? "媒体" : "Media" },
                ] as const
              ).map((tab) => {
                const active = topTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTopTab(tab.id)}
                    style={{
                      fontFamily: "var(--psx-font-display)",
                      color: active ? "var(--psx-ink)" : "var(--psx-ink-muted)",
                    }}
                    className={`psx-spatial-focus relative cursor-pointer px-1 py-1 text-base transition-colors sm:text-lg ${
                      active ? "font-semibold" : "font-light hover:text-[var(--psx-ink)]"
                    }`}
                  >
                    {tab.label}
                    {active ? (
                      <span
                        style={{ backgroundColor: "var(--psx-cobalt)" }}
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full"
                      />
                    ) : null}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span
              style={{
                backgroundColor: "var(--psx-bg-subtle)",
                border: "1px solid var(--psx-border)",
                borderRadius: "var(--psx-radius-pill)",
              }}
              className="psx-tabular hidden items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] sm:inline-flex"
            >
              <ConsoleIcon
                icon={BatteryCharging}
                size="xs"
                className="text-[var(--psx-positive)]"
              />
              <span>84%</span>
            </span>

            <button
              type="button"
              onClick={() => setControlOpen((v) => !v)}
              style={{
                backgroundColor: controlOpen ? "var(--psx-cobalt)" : "var(--psx-bg-subtle)",
                color: controlOpen ? "var(--psx-ink-on-cobalt)" : "var(--psx-ink)",
                border: "1px solid var(--psx-border)",
                borderRadius: "var(--psx-radius-pill)",
              }}
              className="psx-spatial-motion psx-spatial-focus inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-semibold"
            >
              <ConsoleIcon icon={Sparkles} size="xs" />
              <span>{isZh ? "控制中心" : "Control Center"}</span>
            </button>

            <span
              style={{
                backgroundColor: "var(--psx-bg-subtle)",
                border: "1px solid var(--psx-border)",
              }}
              className="hidden h-8 w-8 items-center justify-center rounded-full md:inline-flex"
              aria-hidden="true"
            >
              <ConsoleIcon icon={Search} size="xs" />
            </span>
            <span
              style={{
                backgroundColor: "var(--psx-bg-subtle)",
                border: "1px solid var(--psx-border)",
              }}
              className="hidden h-8 w-8 items-center justify-center rounded-full md:inline-flex"
              aria-hidden="true"
            >
              <ConsoleIcon icon={Settings} size="xs" />
            </span>

            <div className="flex items-center gap-2 pl-1">
              <span
                style={{
                  backgroundColor: "var(--psx-cobalt)",
                  color: "var(--psx-ink-on-cobalt)",
                }}
                className="relative inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold"
              >
                AR
                <span
                  style={{ backgroundColor: "var(--psx-positive)" }}
                  className="absolute right-0 bottom-0 h-2 w-2 rounded-full ring-2 ring-[var(--psx-bg-canvas)]"
                />
              </span>
              <span
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-ink-secondary)" }}
                className="psx-tabular text-xs font-medium"
              >
                21:42
              </span>
            </div>
          </div>
        </header>

        {/* Full-Bleed Reactive PS5 Hero Stage with Top-Left Square Game Tile Rail */}
        <section
          style={{
            border: "1px solid var(--psx-border)",
            borderRadius: "var(--psx-radius-lg)",
            boxShadow: "var(--psx-shadow-card)",
          }}
          className="relative overflow-hidden"
        >
          {/* Reactive Full-Bleed Vector Key Art Backdrop */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <ConsoleGameArt
              artId={game.id}
              variant="backdrop"
              className="h-full w-full object-cover"
            />
            <div
              style={{
                background:
                  "linear-gradient(90deg, rgba(8,11,18,0.92) 0%, rgba(8,11,18,0.68) 54%, rgba(8,11,18,0.34) 100%)",
              }}
              className="absolute inset-0"
            />
            <div
              style={{
                background:
                  "linear-gradient(180deg, rgba(8,11,18,0.55) 0%, transparent 32%, rgba(8,11,18,0.9) 100%)",
              }}
              className="absolute inset-0"
            />
          </div>

          <div className="relative z-10 space-y-8 p-5 text-white sm:p-7">
            {/* Iconic PS5 Top-Left Horizontal Square Tile Rail */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-mono tracking-[0.12em] text-white/70 uppercase">
                  {topTab === "games"
                    ? isZh
                      ? "横向游戏磁贴 · 支持键盘 ← / → 切换"
                      : "RECENTLY PLAYED · USE ← / → KEYS"
                    : isZh
                      ? "4K HDR 影音应用与近期游戏"
                      : "4K HDR MEDIA & RECENT TITLES"}
                </span>
                <span className="psx-tabular font-mono text-white/65">
                  {selectedIdx + 1} / {CONSOLE_GAMES.length}
                </span>
              </div>

              <div
                role="listbox"
                aria-label={isZh ? "PS5 主屏方形磁贴栏" : "PS5 Home square tile rail"}
                className="flex flex-wrap items-center gap-3 py-1"
              >
                {CONSOLE_GAMES.map((item, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      aria-label={item.title[locale]}
                      onClick={() => {
                        setSelectedIdx(idx);
                        setLaunchNotice(null);
                      }}
                      style={{
                        borderRadius: active ? "16px" : "12px",
                        boxShadow: active
                          ? "0 0 0 2px #ffffff, 0 0 0 5px rgba(0, 112, 209, 0.68), 0 12px 26px -6px rgba(0, 112, 209, 0.65)"
                          : "0 4px 12px rgba(0,0,0,0.45)",
                      }}
                      className={`psx-spatial-motion psx-spatial-focus relative shrink-0 cursor-pointer overflow-hidden border border-white/15 ${
                        active
                          ? "h-16 w-16 sm:h-20 sm:w-20"
                          : "h-13 w-13 opacity-75 hover:opacity-100 sm:h-15 sm:w-15"
                      }`}
                    >
                      <ConsoleGameArt artId={item.id} variant="tile" className="h-full w-full" />
                      {item.plusCatalog ? (
                        <span
                          style={{ backgroundColor: "#ffce21", color: "#080b12" }}
                          className="absolute right-1 bottom-1 rounded-full px-1.5 py-0.2 font-mono text-[8px] font-extrabold"
                        >
                          PLUS
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hero Lower Split: SST Light Title + Pill Play CTA left, Smoked-Glass Trophy & Activity right */}
            <div key={game.id} className="psx-card-reveal grid items-end gap-6 lg:grid-cols-12">
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#7dd3fc]">
                    {game.specs}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-white/70 uppercase">
                    {game.studio}
                  </span>
                  {game.discountPct ? (
                    <span
                      style={{ backgroundColor: "#d53b00" }}
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                    >
                      STORE -{game.discountPct}%
                    </span>
                  ) : null}
                </div>

                {/* Sony SST signature airy light display weight */}
                <h1
                  style={{ fontFamily: "var(--psx-font-display)" }}
                  className="text-3xl leading-[1.06] font-light tracking-[-0.025em] text-white sm:text-5xl"
                >
                  {game.title[locale]}
                </h1>

                <p className="max-w-xl text-xs leading-relaxed text-white/78 sm:text-sm">
                  {isZh
                    ? `${game.chapter.zh} · 已累计游玩 ${game.playtimeHrs} 小时。无需等待启动菜单，点击即可通过活动卡片直达当前章节。`
                    : `${game.chapter.en} · ${game.playtimeHrs} hrs played. Jump past boot menus directly into your active objective with zero-wait Activity Cards.`}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <ConsoleButton
                    variant="white"
                    size="lg"
                    loading={launching}
                    onClick={() => handleLaunch("game")}
                    style={{ backgroundColor: "#ffffff", color: "#080b12" }}
                  >
                    <ConsoleIcon icon={Play} size="sm" />
                    <span>
                      {launching
                        ? isZh
                          ? "极速载入 SSD…"
                          : "Loading SSD…"
                        : game.installed
                          ? isZh
                            ? "开始游玩"
                            : "Play Game"
                          : isZh
                            ? "云端串流试玩"
                            : "Stream Now"}
                    </span>
                  </ConsoleButton>

                  <ConsoleButton
                    variant="cobalt"
                    size="lg"
                    onClick={() => handleLaunch("activity")}
                  >
                    <ConsoleIcon icon={Sparkles} size="sm" />
                    <span>{isZh ? "直达活动卡" : "Resume Activity"}</span>
                  </ConsoleButton>

                  {!game.installed ? (
                    <ConsoleButton variant="commerce" size="lg">
                      <ConsoleIcon icon={ShoppingBag} size="sm" />
                      <span>${game.storePriceUsd.toFixed(2)}</span>
                    </ConsoleButton>
                  ) : (
                    <button
                      type="button"
                      aria-label={isZh ? "更多游戏选项" : "More game options"}
                      onClick={() => setControlOpen(true)}
                      className="psx-spatial-motion psx-spatial-focus inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20"
                    >
                      <ConsoleIcon icon={MoreHorizontal} size="md" />
                    </button>
                  )}
                </div>

                {launchNotice ? (
                  <div className="psx-card-reveal inline-flex items-center gap-2 rounded-full border border-[#7dd3fc]/35 bg-[#0070d1]/30 px-3.5 py-1.5 text-xs font-medium text-[#e0f2fe] backdrop-blur-md">
                    <ConsoleIcon icon={Sparkles} size="xs" />
                    <span>{launchNotice}</span>
                  </div>
                ) : null}
              </div>

              {/* Right: Smoked-Glass Activity + Trophy Mastery Card */}
              <div
                style={{
                  backgroundColor: "rgba(12, 17, 28, 0.78)",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                  borderRadius: "var(--psx-radius-md)",
                }}
                className="min-w-0 space-y-4 p-5 backdrop-blur-xl lg:col-span-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.1em] text-[#7cc4ff] uppercase">
                      {isZh ? "推荐活动卡" : "FEATURED ACTIVITY"}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {primaryActivity.title[locale]}
                    </div>
                  </div>
                  <span className="psx-tabular shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white/85">
                    {primaryActivity.eta[locale]}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="psx-tabular flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-white/75">
                      <ConsoleIcon icon={Trophy} size="xs" className="text-[#ffce21]" />
                      <span>{isZh ? "奖杯总完成度" : "Trophy Progress"}</span>
                    </span>
                    <span className="font-mono font-bold text-[#7cc4ff]">{game.progressPct}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      style={{
                        width: `${game.progressPct}%`,
                        backgroundColor: "#0070d1",
                        transition: "width var(--psx-dur-card) var(--psx-ease-spatial)",
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <ConsoleTrophyBadge
                    tier="platinum"
                    count={game.trophies.platinum}
                    locale={locale}
                  />
                  <ConsoleTrophyBadge tier="gold" count={game.trophies.gold} locale={locale} />
                  <ConsoleTrophyBadge tier="silver" count={game.trophies.silver} locale={locale} />
                  <ConsoleTrophyBadge tier="bronze" count={game.trophies.bronze} locale={locale} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PS5 Welcome Hub Customizable Widget Strip */}
        <section className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span
              style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-ink-muted)" }}
              className="font-semibold tracking-[0.1em] uppercase"
            >
              {isZh ? "欢迎中心小组件 · WELCOME HUB" : "WELCOME HUB WIDGETS"}
            </span>
            <span style={{ color: "var(--psx-cobalt-ink)" }} className="font-semibold">
              {isZh ? "3D 空间音频已激活" : "Tempest 3D Audio Active"}
            </span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <ConsoleGlassCard radius="md" className="min-w-0 space-y-2 p-4">
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: "var(--psx-ink-muted)" }} className="font-medium">
                  {isZh ? "主机 NVMe SSD" : "Console Storage"}
                </span>
                <ConsoleIcon icon={HardDrive} size="sm" className="text-[var(--psx-cobalt-ink)]" />
              </div>
              <div className="psx-tabular font-mono text-lg font-bold">286.9 / 825 GB</div>
              <div
                style={{ backgroundColor: "var(--psx-bg-subtle)" }}
                className="h-1.5 w-full overflow-hidden rounded-full"
              >
                <div
                  style={{ width: "35%", backgroundColor: "var(--psx-cobalt)" }}
                  className="h-full rounded-full"
                />
              </div>
            </ConsoleGlassCard>

            <ConsoleGlassCard radius="md" className="min-w-0 space-y-2 p-4">
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: "var(--psx-ink-muted)" }} className="font-medium">
                  {isZh ? "无线手柄电量" : "Wireless Controller"}
                </span>
                <ConsoleIcon
                  icon={BatteryCharging}
                  size="sm"
                  className="text-[var(--psx-positive)]"
                />
              </div>
              <div className="psx-tabular font-mono text-lg font-bold">84% · USB-C</div>
              <div style={{ color: "var(--psx-ink-secondary)" }} className="text-[11px]">
                {isZh ? "自适应扳机：强阻尼" : "Adaptive Triggers: Strong"}
              </div>
            </ConsoleGlassCard>

            <ConsoleGlassCard radius="md" className="min-w-0 space-y-2 p-4">
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: "var(--psx-ink-muted)" }} className="font-medium">
                  {isZh ? "在线好友" : "Friends Online"}
                </span>
                <ConsoleIcon icon={Users} size="sm" className="text-[var(--psx-cobalt-ink)]" />
              </div>
              <div className="psx-tabular font-mono text-lg font-bold">
                12 {isZh ? "人在线" : "Online"}
              </div>
              <div style={{ color: "var(--psx-ink-secondary)" }} className="truncate text-[11px]">
                {isZh ? "3 人正在《女武神协议》组队" : "3 in Valkyrie Protocol party"}
              </div>
            </ConsoleGlassCard>

            <ConsoleGlassCard radius="md" className="min-w-0 space-y-2 p-4">
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: "var(--psx-ink-muted)" }} className="font-medium">
                  {isZh ? "声场输出" : "Audio Output"}
                </span>
                <ConsoleIcon
                  icon={Headphones}
                  size="sm"
                  className="text-[var(--psx-plus-gold-ink)]"
                />
              </div>
              <div className="flex items-center gap-1.5 text-sm font-bold">
                <ConsoleIcon icon={Volume2} size="xs" />
                <span>Tempest 3D · 48kHz</span>
              </div>
              <div style={{ color: "var(--psx-ink-secondary)" }} className="text-[11px]">
                {isZh ? "脉冲无线耳机 · 降噪开" : "Pulse Wireless · ANC On"}
              </div>
            </ConsoleGlassCard>
          </div>
        </section>

        {/* Toggleable PS5 Control Center Dock Drawer */}
        {controlOpen ? (
          <ConsoleGlassCard
            focused
            radius="lg"
            className="psx-card-reveal space-y-3 p-4 text-center"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold">
                {isZh
                  ? "控制中心快速层 · 无需退出当前游戏"
                  : "Control Center Overlay · Instant Utility"}
              </span>
              <ConsoleButton variant="ghost" size="sm" onClick={() => setControlOpen(false)}>
                {isZh ? "收起" : "Dismiss"}
              </ConsoleButton>
            </div>
            <ConsoleControlDock activeId={dockModule} onSelect={setDockModule} locale={locale} />
          </ConsoleGlassCard>
        ) : null}

        {/* Bottom Controller Legend */}
        <div className="flex justify-center">
          <ConsoleLegendBar locale={locale} />
        </div>
      </div>
    </div>
  );
}
