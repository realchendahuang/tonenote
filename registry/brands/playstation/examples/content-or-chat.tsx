import { ChevronLeft, ChevronRight, Gamepad2, Play, Sparkles } from "lucide-react";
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

export default function ConsoleSpatialHubExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [focusedIdx, setFocusedIdx] = React.useState(0);
  const [activeActivityId, setActiveActivityId] = React.useState<string | null>(null);
  const [resumedBanner, setResumedBanner] = React.useState<string | null>(null);

  const game = CONSOLE_GAMES[focusedIdx];

  const moveFocus = (delta: number) => {
    setFocusedIdx((prev) => (prev + delta + CONSOLE_GAMES.length) % CONSOLE_GAMES.length);
    setActiveActivityId(null);
    setResumedBanner(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      moveFocus(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      moveFocus(-1);
    }
  };

  const launchActivity = (id: string, title: string) => {
    setActiveActivityId(id);
    setResumedBanner(isZh ? `正在热启动活动卡：${title}` : `Resuming Activity Card: ${title}`);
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
      className="psx-cobalt-bloom min-h-full w-full overflow-x-hidden px-4 py-6 outline-none sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Spatial Navigation Strip */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AegisPlayMark className="h-7 w-7" />
            <div>
              <h1
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-lg font-extrabold tracking-[-0.025em]"
              >
                {isZh ? "横向游戏磁贴与空间活动中心" : "Horizontal Game-Tile Hero & Activity Hub"}
              </h1>
              <p style={{ color: "var(--psx-ink-muted)" }} className="text-xs">
                {isZh
                  ? "支持键盘 ← / → 方向键或点击按钮切换 2px 发光焦点磁贴"
                  : "Use keyboard ← / → arrows or buttons to move the luminous 2px D-pad focus ring"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ConsoleButton
              variant="glass"
              size="sm"
              onClick={() => moveFocus(-1)}
              aria-label={isZh ? "上一个游戏磁贴" : "Previous game tile"}
            >
              <ConsoleIcon icon={ChevronLeft} size="sm" />
              <span>{isZh ? "左移" : "Prev"}</span>
            </ConsoleButton>
            <ConsoleButton
              variant="glass"
              size="sm"
              onClick={() => moveFocus(1)}
              aria-label={isZh ? "下一个游戏磁贴" : "Next game tile"}
            >
              <span>{isZh ? "右移" : "Next"}</span>
              <ConsoleIcon icon={ChevronRight} size="sm" />
            </ConsoleButton>
          </div>
        </header>

        {/* Horizontal Game-Tile Hero Switcher */}
        <div
          role="listbox"
          aria-label={isZh ? "主机游戏磁贴切换器" : "Console game tile switcher"}
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-4"
        >
          {CONSOLE_GAMES.map((item, idx) => {
            const focused = idx === focusedIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={focused}
                onClick={() => {
                  setFocusedIdx(idx);
                  setActiveActivityId(null);
                  setResumedBanner(null);
                }}
                style={{
                  background: focused
                    ? `radial-gradient(circle at 20% 15%, ${item.accentHex}55 0%, var(--psx-bg-card) 75%)`
                    : "var(--psx-bg-glass)",
                  border: "1px solid var(--psx-border)",
                  borderRadius: "var(--psx-radius-md)",
                }}
                className={`psx-smoked-glass psx-spatial-motion psx-spatial-focus flex min-w-0 cursor-pointer flex-col justify-between gap-5 p-4 text-left ${
                  focused ? "psx-spatial-active" : "opacity-80 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ backgroundColor: item.accentHex }}
                    className="flex h-10 w-10 items-center justify-center rounded-[12px] text-white shadow-sm"
                  >
                    <ConsoleIcon icon={Gamepad2} size="md" />
                  </span>
                  {focused ? (
                    <span
                      style={{
                        backgroundColor: "var(--psx-cobalt)",
                        color: "var(--psx-ink-on-cobalt)",
                        borderRadius: "var(--psx-radius-pill)",
                        fontFamily: "var(--psx-font-mono)",
                      }}
                      className="px-2 py-0.5 text-[10px] font-bold"
                    >
                      FOCUS
                    </span>
                  ) : null}
                </div>
                <div className="min-w-0">
                  <div
                    style={{ fontFamily: "var(--psx-font-display)" }}
                    className="truncate text-sm font-extrabold"
                  >
                    {item.title[locale]}
                  </div>
                  <div
                    style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-ink-muted)" }}
                    className="mt-1 truncate text-[10px]"
                  >
                    {item.specs}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Focused Hero Detail + Smoked-Glass Activity Cards */}
        <div key={game.id} className="psx-card-reveal grid items-start gap-5 lg:grid-cols-12">
          {/* Left Hero Details */}
          <ConsoleGlassCard radius="lg" className="min-w-0 space-y-4 p-5 sm:p-6 lg:col-span-5">
            <div className="space-y-1">
              <div
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                className="text-[11px] font-bold uppercase tracking-[0.08em]"
              >
                {game.specs}
              </div>
              <h2
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-2xl font-extrabold tracking-[-0.025em]"
              >
                {game.title[locale]}
              </h2>
              <p style={{ color: "var(--psx-ink-secondary)" }} className="text-xs">
                {game.chapter[locale]}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <ConsoleTrophyBadge tier="platinum" count={game.trophies.platinum} locale={locale} />
              <ConsoleTrophyBadge tier="gold" count={game.trophies.gold} locale={locale} />
              <ConsoleTrophyBadge tier="silver" count={game.trophies.silver} locale={locale} />
              <ConsoleTrophyBadge tier="bronze" count={game.trophies.bronze} locale={locale} />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <ConsoleButton
                variant="cobalt"
                onClick={() => launchActivity("main", game.title[locale])}
              >
                <ConsoleIcon icon={Play} size="xs" />
                <span>{isZh ? "进入游戏" : "Launch Title"}</span>
              </ConsoleButton>
              <ConsoleButton variant="glass" onClick={() => moveFocus(1)}>
                <span>{isZh ? "下一款作品" : "Next Title"}</span>
              </ConsoleButton>
            </div>

            {resumedBanner ? (
              <div
                style={{
                  backgroundColor: "var(--psx-cobalt-soft)",
                  color: "var(--psx-cobalt-ink)",
                  border: "1px solid var(--psx-border-strong)",
                  borderRadius: "var(--psx-radius-sm)",
                }}
                className="psx-card-reveal flex items-center gap-2 px-3 py-2 text-xs font-semibold"
              >
                <ConsoleIcon icon={Sparkles} size="xs" />
                <span>{resumedBanner}</span>
              </div>
            ) : null}
          </ConsoleGlassCard>

          {/* Right: Smoked-Glass Activity Cards */}
          <div className="min-w-0 space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold">
                {isZh ? "烟熏玻璃活动卡片（即时跳转关卡）" : "Smoked-Glass Activity Cards"}
              </span>
              <span style={{ color: "var(--psx-ink-muted)" }}>
                {game.activities.length} {isZh ? "项可用活动" : "Activities"}
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {game.activities.map((act) => {
                const isSelected = activeActivityId === act.id;
                return (
                  <ConsoleGlassCard
                    key={act.id}
                    focused={isSelected}
                    radius="md"
                    className="flex min-w-0 flex-col justify-between gap-4 p-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <ConsoleTrophyBadge tier={act.reward} locale={locale} />
                        <span
                          style={{
                            fontFamily: "var(--psx-font-mono)",
                            color: "var(--psx-ink-muted)",
                          }}
                          className="psx-tabular text-[11px]"
                        >
                          {act.eta[locale]}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold leading-snug">{act.title[locale]}</h3>
                    </div>

                    <div className="space-y-2.5">
                      <div className="psx-tabular space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span style={{ color: "var(--psx-ink-muted)" }}>
                            {isZh ? "任务完成度" : "Objective Progress"}
                          </span>
                          <span style={{ fontFamily: "var(--psx-font-mono)" }}>{act.pct}%</span>
                        </div>
                        <div
                          style={{ backgroundColor: "var(--psx-bg-subtle)" }}
                          className="h-1.5 w-full overflow-hidden rounded-full"
                        >
                          <div
                            style={{ width: `${act.pct}%`, backgroundColor: "var(--psx-cobalt)" }}
                            className="h-full rounded-full"
                          />
                        </div>
                      </div>

                      <ConsoleButton
                        variant={isSelected ? "cobalt" : "glass"}
                        size="sm"
                        className="w-full"
                        onClick={() => launchActivity(act.id, act.title[locale])}
                      >
                        <ConsoleIcon icon={Play} size="xs" />
                        <span>{isZh ? "立即恢复活动" : "Resume Activity"}</span>
                      </ConsoleButton>
                    </div>
                  </ConsoleGlassCard>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean-Room Controller Shortcut Legend */}
        <div className="flex justify-center pt-1">
          <ConsoleLegendBar locale={locale} />
        </div>
      </div>
    </div>
  );
}
