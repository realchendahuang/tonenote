import * as React from "react";
import { Coins, Gamepad2, Play, Sparkles, Trophy } from "lucide-react";
import {
  PxlBadge,
  PxlButton,
  PxlCartridgeBar,
  PxlCursor,
  PxlFrame,
  PxlShell,
  PxlSprite,
  type PxlCartridge,
  type PxlLocale,
  type PxlSpriteKind,
} from "../primitives";

interface HighScoreEntry {
  initials: string;
  score: number;
  stage: string;
  hero: PxlSpriteKind;
}

export default function PixelArcadeLandingExample({
  locale = "zh",
}: {
  locale?: PxlLocale;
}) {
  const isZh = locale === "zh";
  const [cartridge, setCartridge] = React.useState<PxlCartridge>("auto");
  const [dotGrid, setDotGrid] = React.useState(true);
  const [coins, setCoins] = React.useState(3);
  const [selectedMode, setSelectedMode] = React.useState(0);
  const [initialsInput, setInitialsInput] = React.useState("ACE");
  const [initialsError, setInitialsError] = React.useState("");
  const [submittedNote, setSubmittedNote] = React.useState(false);

  const [scores, setScores] = React.useState<HighScoreEntry[]>([
    { initials: "KAI", score: 994500, stage: "8-4", hero: "hero" },
    { initials: "MNA", score: 842100, stage: "7-2", hero: "sage" },
    { initials: "REX", score: 718400, stage: "6-3", hero: "forge" },
    { initials: "SOL", score: 590200, stage: "5-1", hero: "hero" },
    { initials: "PIX", score: 482000, stage: "4-4", hero: "sage" },
  ]);

  const arcadeModes = [
    {
      id: "story",
      label: isZh ? "1P 冒险模式" : "1P STORY QUEST",
      sprite: "hero" as PxlSpriteKind,
      tag: isZh ? "8 大关卡" : "8 WORLDS",
      desc: isZh
        ? "穿越 8 座星辰像素地牢，收集遗失的 4 枚芯片圣印，支持三槽 SRAM 卡带即时存档。"
        : "Journey across 8 hand-crafted pixel dungeons, recover 4 lost ROM seals, and save across 3 SRAM slots.",
    },
    {
      id: "time",
      label: isZh ? "极速竞速" : "TIME ATTACK",
      sprite: "coin" as PxlSpriteKind,
      tag: isZh ? "60FPS 锁定" : "60FPS LOCK",
      desc: isZh
        ? "零帧输入延迟计时赛：挑战每一关的黄金速通徽章，并把三字母缩写刻入街机高分榜。"
        : "Zero-frame input latency speedrun trials: beat par clock targets and etch your 3-letter tag on the cabinet.",
    },
    {
      id: "boss",
      label: isZh ? "首领连战" : "BOSS RUSH",
      sprite: "sword" as PxlSpriteKind,
      tag: isZh ? "高难挑战" : "HARDCORE",
      desc: isZh
        ? "仅携 5 颗像素红心与 2 瓶星辰药水，一口气连续击败全部 6 位机械守卫首领。"
        : "Face all 6 clockwork pixel guardians back-to-back armed with just 5 hearts and 2 star elixirs.",
    },
  ];

  const activeMode = arcadeModes[selectedMode] ?? arcadeModes[0];
  const topScore = scores[0]?.score ?? 994500;

  const handleRegisterScore = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = initialsInput.trim().toUpperCase();
    if (!/^[A-Z0-9]{2,3}$/.test(raw)) {
      setInitialsError(
        isZh
          ? "请输入 2-3 位英文字母或数字缩写（如 ACE）。"
          : "ENTER 2-3 LETTERS OR DIGITS (E.G. ACE)."
      );
      setSubmittedNote(false);
      return;
    }
    setInitialsError("");
    const padded = raw.padEnd(3, "X");
    const newEntry: HighScoreEntry = {
      initials: padded,
      score: 640000 + coins * 12500,
      stage: "6-1",
      hero: "hero",
    };
    setScores((prev) =>
      [...prev, newEntry].sort((a, b) => b.score - a.score).slice(0, 5)
    );
    setSubmittedNote(true);
    window.setTimeout(() => setSubmittedNote(false), 1800);
  };

  return (
    <PxlShell cartridge={cartridge} dotGrid={dotGrid}>
      <PxlCartridgeBar
        cartridge={cartridge}
        onCartridgeChange={setCartridge}
        dotGrid={dotGrid}
        onDotGridToggle={() => setDotGrid((v) => !v)}
        locale={locale}
        romTitle={
          isZh
            ? "STARBIT CHRONICLES // 8-BIT 街机卡带"
            : "STARBIT CHRONICLES // 8-BIT ARCADE ROM"
        }
      />

      <div className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Classic Arcade Top Score HUD */}
        <div
          style={{
            backgroundColor: "var(--pxl-hud-bg)",
            color: "var(--pxl-hud-ink)",
            borderColor: "var(--pxl-border)",
          }}
          className="grid grid-cols-2 gap-3 border-4 p-3 sm:grid-cols-4 sm:p-4"
        >
          <div className="min-w-0">
            <div className="pxl-ui text-[10px] font-bold uppercase opacity-80">
              1UP
            </div>
            <div className="pxl-display mt-1 text-xs font-bold sm:text-sm">
              048200
            </div>
          </div>
          <div className="min-w-0">
            <div className="pxl-ui text-[10px] font-bold uppercase opacity-80">
              HI-SCORE
            </div>
            <div className="pxl-display mt-1 text-xs font-bold sm:text-sm">
              {String(topScore).padStart(6, "0")}
            </div>
          </div>
          <div className="min-w-0">
            <div className="pxl-ui text-[10px] font-bold uppercase opacity-80">
              {isZh ? "当前关卡" : "WORLD"}
            </div>
            <div className="pxl-display mt-1 text-xs font-bold sm:text-sm">
              STAGE 1-4
            </div>
          </div>
          <div className="min-w-0">
            <div className="pxl-ui text-[10px] font-bold uppercase opacity-80">
              {isZh ? "剩余游戏币" : "CREDITS"}
            </div>
            <div className="mt-1 flex items-center gap-1.5">
              <PxlSprite kind="coin" size={16} />
              <span className="pxl-display text-xs font-bold sm:text-sm">
                x{String(coins).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* Hero Arcade Title Screen + Mode Menu */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <PxlFrame
            variant="dialog"
            title={
              isZh
                ? "★ STARBIT CHRONICLES // 启动画面"
                : "★ STARBIT CHRONICLES // TITLE SCREEN"
            }
            rightSlot={
              <PxlBadge tone="red">
                <Gamepad2 size={12} strokeWidth={2} />
                <span>REV 1.8</span>
              </PxlBadge>
            }
            className="lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <PxlBadge tone="gold">8-BIT ENGINE</PxlBadge>
                    <PxlBadge tone="green">SRAM SAVE</PxlBadge>
                  </div>
                  <h1 className="pxl-display break-words text-lg font-bold uppercase text-[var(--pxl-ink)] sm:text-2xl">
                    {isZh ? "星辰像素编年史" : "STARBIT CHRONICLES"}
                  </h1>
                  <p className="text-xs leading-relaxed text-[var(--pxl-ink-secondary)]">
                    {isZh
                      ? "穿越 8 座星辰地牢、收集 4 枚远古芯片圣印、支持三槽卡带电池存档的复古动作冒险。"
                      : "An original 8-bit adventure across 8 star dungeons with 4 ancient ROM seals and 3-slot battery saves."}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <PxlSprite kind="hero" size={48} className="pxl-bob" />
                  <PxlSprite kind="sword" size={32} />
                </div>
              </div>

              {/* Blinking ▶ Start Menu */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div
                  style={{
                    backgroundColor: "var(--pxl-bg)",
                    borderColor: "var(--pxl-border)",
                  }}
                  className="min-w-0 space-y-1 border-2 p-2.5 sm:col-span-5"
                >
                  {arcadeModes.map((mode, idx) => {
                    const active = selectedMode === idx;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setSelectedMode(idx)}
                        style={{
                          backgroundColor: active
                            ? "var(--pxl-surface-alt)"
                            : "transparent",
                          color: "var(--pxl-ink)",
                        }}
                        className="pxl-ui flex w-full cursor-pointer items-center gap-1.5 px-2 py-2 text-left text-xs font-bold uppercase"
                      >
                        <PxlCursor active={active} />
                        <span className="truncate">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Mode Cartridge Detail */}
                <div
                  style={{
                    backgroundColor: "var(--pxl-bg)",
                    borderColor: "var(--pxl-border-muted)",
                  }}
                  className="min-w-0 space-y-2.5 border-2 p-3.5 sm:col-span-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <PxlSprite kind={activeMode.sprite} size={22} />
                      <span className="pxl-ui text-xs font-bold uppercase text-[var(--pxl-ink)]">
                        {activeMode.label}
                      </span>
                    </div>
                    <PxlBadge tone="blue">{activeMode.tag}</PxlBadge>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--pxl-ink-secondary)]">
                    {activeMode.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <PxlButton
                      size="sm"
                      variant="red"
                      onClick={() => setCoins((c) => Math.max(0, c - 1))}
                      disabled={coins <= 0}
                    >
                      <Play size={12} strokeWidth={2} />
                      <span>{isZh ? "开始游戏" : "PRESS START"}</span>
                    </PxlButton>
                    <PxlButton
                      size="sm"
                      variant="gold"
                      onClick={() => setCoins((c) => Math.min(99, c + 1))}
                    >
                      <Coins size={12} strokeWidth={2} />
                      <span>{isZh ? "投币 +1" : "INSERT COIN"}</span>
                    </PxlButton>
                  </div>
                </div>
              </div>
            </div>
          </PxlFrame>

          {/* Right Column: Interactive High-Score Arcade Leaderboard */}
          <PxlFrame
            title={isZh ? "街机高分名人堂" : "HIGH-SCORE TABLE"}
            rightSlot={
              <PxlBadge tone="gold">
                <Trophy size={12} strokeWidth={2} />
                <span>TOP 5</span>
              </PxlBadge>
            }
            className="lg:col-span-5"
          >
            <div className="space-y-4">
              <div className="space-y-1.5">
                {scores.map((row, idx) => (
                  <div
                    key={`${row.initials}-${row.score}-${idx}`}
                    style={{
                      backgroundColor:
                        idx === 0 ? "var(--pxl-surface-alt)" : "var(--pxl-bg)",
                      borderColor:
                        idx === 0
                          ? "var(--pxl-gold)"
                          : "var(--pxl-border-muted)",
                    }}
                    className="flex items-center justify-between gap-2 border-2 px-3 py-2 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="pxl-ui w-5 shrink-0 font-bold text-[var(--pxl-gold-text)]">
                        #{idx + 1}
                      </span>
                      <PxlSprite kind={row.hero} size={18} />
                      <span className="pxl-display text-[11px] font-bold text-[var(--pxl-ink)]">
                        {row.initials}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="pxl-ui text-[10px] uppercase text-[var(--pxl-ink-muted)]">
                        W{row.stage}
                      </span>
                      <span className="pxl-ui font-bold text-[var(--pxl-green-text)]">
                        {String(row.score).padStart(6, "0")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* 3-Initial Arcade Score Entry */}
              <form
                onSubmit={handleRegisterScore}
                style={{ borderColor: "var(--pxl-border-muted)" }}
                className="space-y-2 border-t-2 border-dashed pt-3"
              >
                <label
                  htmlFor="pxl-initials-input"
                  className="pxl-ui block text-[11px] font-bold uppercase text-[var(--pxl-ink-secondary)]"
                >
                  {isZh
                    ? "登记你的三字母街机缩写:"
                    : "ENTER 3-LETTER ARCADE INITIALS:"}
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    id="pxl-initials-input"
                    type="text"
                    maxLength={3}
                    value={initialsInput}
                    aria-invalid={initialsError ? true : undefined}
                    onChange={(e) => {
                      setInitialsInput(e.target.value.toUpperCase());
                      if (initialsError) setInitialsError("");
                    }}
                    style={{
                      backgroundColor: "var(--pxl-bg)",
                      borderColor: initialsError ? "var(--pxl-red)" : "var(--pxl-border)",
                      color: "var(--pxl-ink)",
                    }}
                    className="pxl-display w-24 border-2 px-2.5 py-1.5 text-center text-xs font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pxl-gold)]"
                  />
                  <PxlButton type="submit" size="sm" variant="green">
                    <Sparkles size={12} strokeWidth={2} />
                    <span>{isZh ? "录入榜单" : "POST SCORE"}</span>
                  </PxlButton>
                </div>
                {initialsError ? (
                  <p role="alert" className="pxl-ui text-[11px] font-bold uppercase text-[var(--pxl-red-text)]">
                    ! {initialsError}
                  </p>
                ) : null}
                {submittedNote ? (
                  <p className="pxl-ui text-[11px] font-bold uppercase text-[var(--pxl-green-text)]">
                    {isZh
                      ? "★ 新纪录已写入街机主板!"
                      : "★ NEW HIGH SCORE RECORDED!"}
                  </p>
                ) : null}
              </form>
            </div>
          </PxlFrame>
        </div>

        {/* 3-Column Cartridge Feature Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              sprite: "cartridge" as PxlSpriteKind,
              title: isZh ? "8 座星辰像素地牢" : "8 STARLIGHT DUNGEONS",
              body: isZh
                ? "从钟楼密室到浮空铸造厂，每座关卡暗藏隐藏捷径、机关谜题与专属机械守卫首领。"
                : "Explore clocktower vaults and floating foundries packed with secret rooms, switch puzzles, and clockwork bosses.",
            },
            {
              sprite: "gem" as PxlSpriteKind,
              title: isZh ? "三槽卡带电池存档" : "3-SLOT SRAM MEMORY",
              body: isZh
                ? "支持同时保存三组独立勇者冒险档案，随时在主机机柜与掌机视图之间接续关卡进度。"
                : "Maintain three independent adventure files with instant battery-backed resume across cabinet and handheld displays.",
            },
            {
              sprite: "trophy" as PxlSpriteKind,
              title: isZh ? "四声道芯片原声带" : "4-CH CHIPTUNE OST",
              body: isZh
                ? "双脉冲主旋律搭配三角低音与噪声打击乐，60FPS 锁定节拍带你重返 1989 黄金街机厅。"
                : "Dual pulse leads, triangle basslines, and crisp noise percussion locked at 60FPS arcade tempo.",
            },
          ].map((feat) => (
            <PxlFrame key={feat.title}>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <PxlSprite kind={feat.sprite} size={24} />
                  <h3 className="pxl-ui text-xs font-bold uppercase text-[var(--pxl-ink)]">
                    {feat.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[var(--pxl-ink-secondary)]">
                  {feat.body}
                </p>
              </div>
            </PxlFrame>
          ))}
        </div>
      </div>
    </PxlShell>
  );
}
