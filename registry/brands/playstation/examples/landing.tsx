import { Gamepad2, Play, Sparkles, Trophy, Volume2 } from "lucide-react";
import * as React from "react";
import {
  AegisPlayMark,
  CONSOLE_GAMES,
  ConsoleButton,
  ConsoleGlassCard,
  ConsoleIcon,
  ConsoleLegendBar,
  ConsoleTrophyBadge,
} from "../primitives";

export default function ConsoleLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const [launching, setLaunching] = React.useState(false);

  const game = CONSOLE_GAMES[selectedIdx];

  const handleLaunch = () => {
    setLaunching(true);
    window.setTimeout(() => setLaunching(false), 600);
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
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top Console Status Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AegisPlayMark className="h-7 w-7" />
            <span
              style={{ fontFamily: "var(--psx-font-display)" }}
              className="text-base font-extrabold tracking-[-0.025em]"
            >
              {isZh ? "神盾主机中心 AegisPlay" : "AegisPlay Hub"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span
              style={{
                backgroundColor: "var(--psx-bg-subtle)",
                border: "1px solid var(--psx-border)",
                borderRadius: "var(--psx-radius-pill)",
                fontFamily: "var(--psx-font-mono)",
                color: "var(--psx-cobalt-ink)",
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 font-semibold"
            >
              <ConsoleIcon icon={Volume2} size="xs" />
              <span>3D AUDIO · 120HZ</span>
            </span>
            <ConsoleButton variant="cobalt" size="sm" loading={launching} onClick={handleLaunch}>
              <ConsoleIcon icon={Play} size="xs" />
              <span>{isZh ? "速启当前游戏" : "Quick Launch"}</span>
            </ConsoleButton>
          </div>
        </header>

        {/* Cinematic Spatial Hero Showcase */}
        <ConsoleGlassCard radius="lg" className="relative overflow-hidden p-5 sm:p-8">
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at 82% 24%, ${game.accentHex}38 0%, transparent 58%)`,
              transition: "background var(--psx-dur-bloom) var(--psx-ease-spatial)",
            }}
            className="pointer-events-none absolute inset-0"
          />

          <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{
                    backgroundColor: "var(--psx-cobalt-soft)",
                    color: "var(--psx-cobalt-ink)",
                    borderRadius: "var(--psx-radius-pill)",
                    fontFamily: "var(--psx-font-mono)",
                  }}
                  className="px-2.5 py-0.5 text-[11px] font-bold"
                >
                  {game.specs}
                </span>
                <span style={{ color: "var(--psx-ink-muted)" }} className="text-xs font-medium">
                  {game.genre[locale]}
                </span>
              </div>

              <h1
                key={game.id}
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="psx-card-reveal text-3xl leading-[1.06] font-extrabold tracking-[-0.03em] sm:text-5xl"
              >
                {game.title[locale]}
              </h1>

              <p
                style={{ color: "var(--psx-ink-secondary)" }}
                className="max-w-xl text-xs leading-relaxed sm:text-sm"
              >
                {isZh
                  ? `当前进度：${game.chapter.zh}。已游玩 ${game.playtimeHrs} 小时，支持即时恢复活动卡片与 3D 空间声场。`
                  : `Active chapter: ${game.chapter.en}. ${game.playtimeHrs} hrs played with instant Activity Card resume and 3D spatial audio.`}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <ConsoleButton
                  variant="cobalt"
                  size="lg"
                  loading={launching}
                  onClick={handleLaunch}
                >
                  <ConsoleIcon icon={Play} size="sm" />
                  <span>
                    {launching
                      ? isZh
                        ? "加载存档中…"
                        : "Resuming…"
                      : isZh
                        ? "立即游玩"
                        : "Play Now"}
                  </span>
                </ConsoleButton>
                <ConsoleButton variant="glass" size="lg">
                  <ConsoleIcon icon={Sparkles} size="sm" />
                  <span>{isZh ? "查看活动卡" : "Resume Activity"}</span>
                </ConsoleButton>
              </div>
            </div>

            {/* Right: Smoked-Glass Trophy Summary Card */}
            <ConsoleGlassCard focused radius="md" className="min-w-0 space-y-4 p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <ConsoleIcon icon={Trophy} size="sm" className="text-[var(--psx-trophy-gold)]" />
                  <span>{isZh ? "奖杯总进度" : "Trophy Mastery"}</span>
                </span>
                <span
                  style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                  className="psx-tabular text-sm font-extrabold"
                >
                  {game.progressPct}%
                </span>
              </div>

              <div
                style={{ backgroundColor: "var(--psx-bg-subtle)" }}
                className="h-2 w-full overflow-hidden rounded-full"
              >
                <div
                  style={{
                    width: `${game.progressPct}%`,
                    backgroundColor: "var(--psx-cobalt)",
                    transition: "width var(--psx-dur-card) var(--psx-ease-spatial)",
                  }}
                  className="h-full rounded-full"
                />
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
            </ConsoleGlassCard>
          </div>
        </ConsoleGlassCard>

        {/* Horizontal Game Tile Selector Preview */}
        <section className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span style={{ color: "var(--psx-ink-secondary)" }} className="font-bold">
              {isZh ? "切换主机聚焦磁贴" : "Switch Focused Console Title"}
            </span>
            <span style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-ink-muted)" }}>
              {selectedIdx + 1} / {CONSOLE_GAMES.length}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CONSOLE_GAMES.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  style={{
                    backgroundColor: "var(--psx-bg-glass)",
                    border: "1px solid var(--psx-border)",
                    borderRadius: "var(--psx-radius-md)",
                  }}
                  className={`psx-smoked-glass psx-spatial-motion psx-spatial-focus flex min-w-0 cursor-pointer flex-col justify-between gap-4 p-4 text-left ${
                    active ? "psx-spatial-active" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ backgroundColor: item.accentHex }}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-white"
                    >
                      <ConsoleIcon icon={Gamepad2} size="sm" />
                    </span>
                    <span
                      style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-ink-muted)" }}
                      className="psx-tabular text-[11px] font-bold"
                    >
                      {item.progressPct}%
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-extrabold sm:text-sm">
                      {item.title[locale]}
                    </div>
                    <div
                      style={{ color: "var(--psx-ink-muted)" }}
                      className="mt-0.5 truncate text-[11px]"
                    >
                      {item.genre[locale]}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom Controller Legend */}
        <div className="flex justify-center">
          <ConsoleLegendBar locale={locale} />
        </div>
      </div>
    </div>
  );
}
