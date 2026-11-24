import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Headphones,
  Mic,
  MicOff,
  PictureInPicture2,
  Play,
  Sparkles,
  Users,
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

export default function ConsoleSpatialHubExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [focusedIdx, setFocusedIdx] = React.useState(0);
  const [activeActivityId, setActiveActivityId] = React.useState<string | null>(null);
  const [resumedBanner, setResumedBanner] = React.useState<string | null>(null);
  const [revealedHintIds, setRevealedHintIds] = React.useState<string[]>([]);
  const [pinnedPipId, setPinnedPipId] = React.useState<string | null>("act-1");
  const [micMuted, setMicMuted] = React.useState(false);
  const [dockId, setDockId] = React.useState("gamebase");

  const game = CONSOLE_GAMES[focusedIdx] ?? CONSOLE_GAMES[0];
  const pinnedActivity = game.activities.find((a) => a.id === pinnedPipId) ?? game.activities[0];

  const moveFocus = (delta: number) => {
    const nextIdx = (focusedIdx + delta + CONSOLE_GAMES.length) % CONSOLE_GAMES.length;
    setFocusedIdx(nextIdx);
    setActiveActivityId(null);
    setResumedBanner(null);
    setPinnedPipId(CONSOLE_GAMES[nextIdx]?.activities[0]?.id ?? null);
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
    setResumedBanner(
      isZh ? `正在通过 SSD 热启动活动卡：${title}` : `Hot-resuming Activity Card via SSD: ${title}`
    );
  };

  const toggleHint = (id: string) => {
    setRevealedHintIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const partyMembers = [
    {
      name: "aegis_ranger_07",
      role: isZh ? "队长 · 语音中" : "Host · Speaking",
      active: !micMuted,
    },
    { name: "kyoto_drifter", role: isZh ? "画面共享中 1080p" : "Share Screen 1080p", active: true },
    { name: "nova_sentinel", role: isZh ? "准备就绪" : "Ready in Lobby", active: false },
  ];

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
                className="text-xl font-light tracking-[-0.025em] sm:text-2xl"
              >
                {isZh
                  ? "控制中心、活动卡与官方攻略画中画"
                  : "Control Center, Activity Cards & Game Help PiP"}
              </h1>
              <p style={{ color: "var(--psx-ink-muted)" }} className="text-xs">
                {isZh
                  ? "支持键盘 ← / → 方向键切换 2px 发光磁贴，展开防剧透官方攻略并固定为侧边画中画"
                  : "Press ← / → keys to glide the 2px spatial focus ring, reveal spoiler-safe Game Help, and pin to PiP"}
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

        {/* Horizontal Bespoke Key-Art Tile Switcher */}
        <div
          role="listbox"
          aria-label={isZh ? "主机游戏磁贴切换器" : "Console game tile switcher"}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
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
                  setPinnedPipId(item.activities[0]?.id ?? null);
                }}
                style={{
                  border: "1px solid var(--psx-border)",
                  borderRadius: "var(--psx-radius-md)",
                }}
                className={`psx-smoked-glass psx-spatial-motion psx-spatial-focus flex min-w-0 cursor-pointer flex-col overflow-hidden text-left ${
                  focused ? "psx-spatial-active" : "opacity-75 hover:opacity-100"
                }`}
              >
                <div className="relative h-20 w-full overflow-hidden">
                  <ConsoleGameArt artId={item.id} variant="backdrop" className="h-full w-full" />
                  {focused ? (
                    <span
                      style={{
                        backgroundColor: "var(--psx-cobalt)",
                        color: "var(--psx-ink-on-cobalt)",
                        borderRadius: "var(--psx-radius-pill)",
                        fontFamily: "var(--psx-font-mono)",
                      }}
                      className="absolute top-2 right-2 px-2 py-0.5 text-[9px] font-bold"
                    >
                      FOCUS
                    </span>
                  ) : null}
                </div>
                <div className="min-w-0 p-3">
                  <div className="truncate text-xs font-semibold">{item.title[locale]}</div>
                  <div
                    style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-ink-muted)" }}
                    className="mt-0.5 truncate text-[10px]"
                  >
                    {item.progressPct}% · {item.activities.length} {isZh ? "活动" : "Cards"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Split: Smoked-Glass Activity Cards + Pinned PiP Game Help & Party Voice */}
        <div key={game.id} className="psx-card-reveal grid items-start gap-5 lg:grid-cols-12">
          {/* Left: Activity Cards Deck */}
          <div className="min-w-0 space-y-3.5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold">
                {isZh
                  ? `${game.title.zh} · 烟熏玻璃活动卡片`
                  : `${game.title.en} · Smoked-Glass Activity Cards`}
              </span>
              <span style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}>
                {game.specs}
              </span>
            </div>

            {resumedBanner ? (
              <div
                style={{
                  backgroundColor: "var(--psx-cobalt-soft)",
                  color: "var(--psx-cobalt-ink)",
                  border: "1px solid var(--psx-border-strong)",
                  borderRadius: "var(--psx-radius-md)",
                }}
                className="psx-card-reveal flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold"
              >
                <ConsoleIcon icon={Sparkles} size="xs" />
                <span>{resumedBanner}</span>
              </div>
            ) : null}

            <div className="grid gap-3.5 sm:grid-cols-2">
              {game.activities.map((act) => {
                const isSelected = activeActivityId === act.id;
                const hintOpen = revealedHintIds.includes(act.id);
                const isPinned = pinnedPipId === act.id;

                return (
                  <ConsoleGlassCard
                    key={act.id}
                    focused={isSelected}
                    radius="md"
                    className="flex min-w-0 flex-col justify-between gap-4 p-4"
                  >
                    <div className="space-y-2.5">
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
                      <h2 className="text-sm font-semibold leading-snug">{act.title[locale]}</h2>

                      {/* Spoiler-Safe Official Game Help Hint */}
                      <div
                        style={{
                          backgroundColor: "var(--psx-bg-subtle)",
                          border: "1px solid var(--psx-border)",
                          borderRadius: "var(--psx-radius-sm)",
                        }}
                        className="space-y-2 p-2.5 text-[11px]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            style={{ color: "var(--psx-plus-gold-ink)" }}
                            className="font-mono text-[10px] font-bold uppercase"
                          >
                            {isZh ? "官方攻略提示" : "OFFICIAL GAME HELP"}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleHint(act.id)}
                            style={{ color: "var(--psx-cobalt-ink)" }}
                            className="inline-flex cursor-pointer items-center gap-1 font-semibold hover:underline"
                          >
                            <ConsoleIcon icon={hintOpen ? EyeOff : Eye} size="xs" />
                            <span>
                              {hintOpen
                                ? isZh
                                  ? "隐藏"
                                  : "Hide"
                                : isZh
                                  ? "防剧透查看"
                                  : "Reveal Hint"}
                            </span>
                          </button>
                        </div>
                        {hintOpen ? (
                          <p
                            style={{ color: "var(--psx-ink-secondary)" }}
                            className="leading-relaxed"
                          >
                            {act.hint[locale]}
                          </p>
                        ) : (
                          <p style={{ color: "var(--psx-ink-muted)" }}>
                            {isZh
                              ? "已启用防剧透遮罩，按需展开文字指引或固定画中画。"
                              : "Spoiler shield active — reveal walkthrough hint or pin to side PiP."}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="psx-tabular space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span style={{ color: "var(--psx-ink-muted)" }}>
                            {isZh ? "目标进度" : "Objective Progress"}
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

                      <div className="flex items-center gap-2">
                        <ConsoleButton
                          variant={isSelected ? "white" : "cobalt"}
                          size="sm"
                          className="flex-1"
                          onClick={() => launchActivity(act.id, act.title[locale])}
                        >
                          <ConsoleIcon icon={Play} size="xs" />
                          <span>{isZh ? "立即恢复" : "Resume"}</span>
                        </ConsoleButton>
                        <ConsoleButton
                          variant={isPinned ? "cobalt" : "glass"}
                          size="sm"
                          aria-label={isZh ? "固定到画中画" : "Pin to Picture-in-Picture"}
                          onClick={() => setPinnedPipId(act.id)}
                        >
                          <ConsoleIcon icon={PictureInPicture2} size="xs" />
                        </ConsoleButton>
                      </div>
                    </div>
                  </ConsoleGlassCard>
                );
              })}
            </div>
          </div>

          {/* Right: Pinned Picture-in-Picture Guide + Party Voice Chat */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {pinnedActivity ? (
              <ConsoleGlassCard focused radius="lg" className="min-w-0 space-y-3.5 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <ConsoleIcon
                      icon={PictureInPicture2}
                      size="sm"
                      className="text-[var(--psx-cobalt-ink)]"
                    />
                    <span>{isZh ? "已固定画中画 (Pin to Side)" : "Pinned PiP Overlay"}</span>
                  </span>
                  <span
                    style={{
                      backgroundColor: "var(--psx-cobalt-soft)",
                      color: "var(--psx-cobalt-ink)",
                      borderRadius: "var(--psx-radius-pill)",
                    }}
                    className="px-2 py-0.5 font-mono text-[10px] font-bold"
                  >
                    LIVE OVERLAY
                  </span>
                </div>

                <div className="relative h-28 overflow-hidden rounded-[12px] border border-[var(--psx-border)]">
                  <ConsoleGameArt artId={game.id} variant="backdrop" className="h-full w-full" />
                  <div
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 15%, rgba(8,11,18,0.88) 100%)",
                    }}
                    className="absolute inset-0 flex flex-col justify-end p-3 text-white"
                  >
                    <div className="font-mono text-[10px] text-[#7cc4ff]">
                      {pinnedActivity.eta[locale]} · {pinnedActivity.pct}%
                    </div>
                    <div className="truncate text-xs font-semibold">
                      {pinnedActivity.title[locale]}
                    </div>
                  </div>
                </div>

                <p
                  style={{ color: "var(--psx-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {pinnedActivity.hint[locale]}
                </p>
              </ConsoleGlassCard>
            ) : null}

            {/* Game Base Party Voice Chat */}
            <ConsoleGlassCard radius="lg" className="min-w-0 space-y-3.5 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <ConsoleIcon icon={Users} size="sm" className="text-[var(--psx-cobalt-ink)]" />
                  <span>{isZh ? "派对语音小队 · Game Base" : "Party Voice · Game Base"}</span>
                </span>
                <ConsoleButton
                  variant={micMuted ? "danger" : "glass"}
                  size="sm"
                  onClick={() => setMicMuted((v) => !v)}
                >
                  <ConsoleIcon icon={micMuted ? MicOff : Mic} size="xs" />
                  <span>
                    {micMuted ? (isZh ? "已静音" : "Muted") : isZh ? "麦克风开" : "Mic On"}
                  </span>
                </ConsoleButton>
              </div>

              <div className="space-y-2">
                {partyMembers.map((m) => (
                  <div
                    key={m.name}
                    style={{
                      backgroundColor: "var(--psx-bg-subtle)",
                      border: "1px solid var(--psx-border)",
                      borderRadius: "var(--psx-radius-sm)",
                    }}
                    className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        style={{
                          backgroundColor: m.active
                            ? "var(--psx-positive)"
                            : "var(--psx-ink-muted)",
                        }}
                        className="h-2 w-2 shrink-0 rounded-full"
                      />
                      <span
                        style={{ fontFamily: "var(--psx-font-mono)" }}
                        className="truncate font-semibold"
                      >
                        {m.name}
                      </span>
                    </div>
                    <span
                      style={{ color: "var(--psx-ink-muted)" }}
                      className="shrink-0 text-[11px]"
                    >
                      {m.role}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{ color: "var(--psx-ink-muted)" }}
                className="flex items-center justify-between text-[11px]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <ConsoleIcon icon={Headphones} size="xs" />
                  <span>{isZh ? "游戏与语音平衡：60 / 40" : "Game / Chat Mix: 60 / 40"}</span>
                </span>
                <span className="font-mono">NAT Type 2</span>
              </div>
            </ConsoleGlassCard>
          </div>
        </div>

        {/* Bottom Interactive PS5 Control Center Dock + Controller Legend */}
        <div className="flex flex-col items-center gap-3 pt-1">
          <ConsoleControlDock activeId={dockId} onSelect={setDockId} locale={locale} />
          <ConsoleLegendBar locale={locale} />
        </div>
      </div>
    </div>
  );
}
