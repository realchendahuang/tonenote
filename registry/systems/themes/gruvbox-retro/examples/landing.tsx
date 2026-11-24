import { Check, Code2, Copy, Disc, Flame, Layers, Radio, Terminal } from "lucide-react";
import * as React from "react";
import {
  GvxBadge,
  GvxButton,
  GvxGroovePicker,
  GvxIcon,
  GvxReelMark,
  GvxStripeRule,
  GvxTapeBuffer,
  gvxGrooveClass,
  type GvxCodeLine,
  type GvxGrooveId,
  type GvxLocale,
} from "../primitives";

type ContrastDeck = "hard" | "medium" | "soft";
type VimMode = "NORMAL" | "INSERT" | "VISUAL" | "COMMAND";

const DECK_TIERS: Array<{
  id: ContrastDeck;
  darkBg: string;
  darkSurface: string;
  lightBg: string;
  lightSurface: string;
  label: { zh: string; en: string };
  note: { zh: string; en: string };
}> = [
  {
    id: "hard",
    darkBg: "#1d2021",
    darkSurface: "#282828",
    lightBg: "#f9f5d7",
    lightSurface: "#ebdbb2",
    label: { zh: "Hard 浓缩炭土", en: "Hard Charcoal" },
    note: { zh: "最深黑胶底槽 · 明快反差", en: "Deepest vinyl groove · crisp punch" },
  },
  {
    id: "medium",
    darkBg: "#282828",
    darkSurface: "#3c3836",
    lightBg: "#fbf1c7",
    lightSurface: "#ebdbb2",
    label: { zh: "Medium 经典暖棕", en: "Medium Classic" },
    note: { zh: "morhetz 原版平衡暖调", en: "Original morhetz warm balance" },
  },
  {
    id: "soft",
    darkBg: "#32302f",
    darkSurface: "#504945",
    lightBg: "#f2e5bc",
    lightSurface: "#d5c4a1",
    label: { zh: "Soft 柔绒胶带", en: "Soft Mellow" },
    note: { zh: "低刺激深夜长篇编码底色", en: "Low-strain mellow nocturnal canvas" },
  },
];

const GROOVE_SWATCHES = [
  { name: "bg0_h", hex: "#1d2021" },
  { name: "bg0", hex: "#282828" },
  { name: "bg1", hex: "#3c3836" },
  { name: "fg1", hex: "#ebdbb2" },
  { name: "light0", hex: "#fbf1c7" },
  { name: "red", hex: "#fb4934" },
  { name: "orange", hex: "#fe8019" },
  { name: "yellow", hex: "#fabd2f" },
  { name: "green", hex: "#b8bb26" },
  { name: "aqua", hex: "#8ec07c" },
  { name: "blue", hex: "#83a598" },
  { name: "purple", hex: "#d3869b" },
];

const ANALOG_RACKS = [
  {
    id: "neovim",
    file: "gruvbox.lua",
    tone: "orange" as const,
    icon: Code2,
    title: { zh: "Neovim 复古槽带", en: "Neovim Retro Groove" },
    desc: {
      zh: "Hard / Medium / Soft 三档炭土暖棕与 Treesitter 焦橙语义高亮。",
      en: "Hard, Medium, and Soft charcoal earth presets with warm Treesitter captures.",
    },
    tag: "VIM · LUA",
  },
  {
    id: "alacritty",
    file: "alacritty.toml",
    tone: "yellow" as const,
    icon: Terminal,
    title: { zh: "Alacritty 模拟终端", en: "Alacritty Analog Shell" },
    desc: {
      zh: "16 色暖系 ANSI 映射，消除冷蓝背光疲劳，还原胶盘仪表温润质感。",
      en: "Warm 16-color ANSI palette engineered to eliminate cold blue-gray terminal glare.",
    },
    tag: "GPU TERM",
  },
  {
    id: "tmux",
    file: "tmux.conf",
    tone: "olive" as const,
    icon: Layers,
    title: { zh: "Tmux 四色状态条", en: "Tmux Cassette Ribbon" },
    desc: {
      zh: "焦橙、芥末黄与橄榄绿分段区块标示会话窗口、分支与宿主机负载。",
      en: "Segmented burnt-orange, mustard, and olive ribbon tracking sessions and branches.",
    },
    tag: "STATUSLINE",
  },
  {
    id: "starship",
    file: "starship.toml",
    tone: "aqua" as const,
    icon: Radio,
    title: { zh: "Starship 提示符", en: "Starship Prompt Deck" },
    desc: {
      zh: "紧凑 Fira Code 提示符，清晰呈现 Rust/Go 工具链版本与上条命令耗时。",
      en: "Crisp Fira Code shell prompt surfacing Rust/Go toolchains and execution timings.",
    },
    tag: "PROMPT",
  },
];

export default function GruvboxRetroLanding({ locale = "zh" }: { locale?: GvxLocale }) {
  const isZh = locale === "zh";
  const [groove, setGroove] = React.useState<GvxGrooveId>("orange");
  const [contrastMode, setContrastMode] = React.useState<ContrastDeck>("medium");
  const [vimMode, setVimMode] = React.useState<VimMode>("NORMAL");
  const [playing, setPlaying] = React.useState(true);
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null);
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const activeTier = DECK_TIERS.find((t) => t.id === contrastMode) ?? DECK_TIERS[1];
  const vimSnippet = `let g:gruvbox_contrast_dark = '${contrastMode}' | colorscheme gruvbox`;

  const DECK_LUA: GvxCodeLine[] = [
    {
      tokens: [{ text: `-- ~/.config/nvim/lua/gruvbox.lua · C-90 ${contrastMode}`, tone: "muted" }],
    },
    {
      tokens: [
        { text: "require", tone: "aqua" },
        { text: '("gruvbox").', tone: "plain" },
        { text: "setup", tone: "yellow" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  contrast", tone: "blue" },
        { text: " = ", tone: "muted" },
        { text: `"${contrastMode}"`, tone: "olive" },
        { text: ", -- hard | medium | soft", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  accent", tone: "blue" },
        { text: "   = ", tone: "muted" },
        { text: `"${groove}"`, tone: "accent" },
        { text: ", ", tone: "muted" },
        { text: "italic", tone: "blue" },
        { text: " = { strings = ", tone: "plain" },
        { text: "true", tone: "purple" },
        { text: " },", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  mode", tone: "blue" },
        { text: "     = ", tone: "muted" },
        { text: `"${vimMode}"`, tone: "orange" },
        { text: ",", tone: "muted" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  const handleCopyHex = (hex: string) => {
    setCopiedHex(hex);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(hex);
    }
    window.setTimeout(() => setCopiedHex(null), 1300);
  };

  const handleCopyCmd = () => {
    setCopiedCmd(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(vimSnippet);
    }
    window.setTimeout(() => setCopiedCmd(false), 1600);
  };

  return (
    <div className={`gvx-root ${gvxGrooveClass(groove)} min-h-full w-full overflow-x-hidden`}>
      {/* 1. 1970s Hi-Fi Hardware Top Bar + 4-Stripe Cassette Band */}
      <nav className="border-b border-[var(--gvx-border-strong)] bg-[var(--gvx-bg-recess)]">
        <GvxStripeRule />
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <GvxReelMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <div className="gvx-display truncate text-sm font-bold text-[var(--gvx-ink)]">
                {isZh ? "胶盘工坊 · GrooveTape C-90" : "GrooveTape Studio · C-90"}
              </div>
              <div className="gvx-mono truncate text-[10px] text-[var(--gvx-ink-muted)]">
                RETRO GROOVE VIM &amp; ANALOG TERMINAL SUITE
              </div>
            </div>
          </div>

          <GvxGroovePicker value={groove} onChange={setGroove} locale={locale} />
        </div>
      </nav>

      <div className="mx-auto max-w-[1200px] space-y-9 px-4 py-8 sm:px-8 sm:py-10">
        {/* 2. Hero Analog Cassette Hardware Deck + Live Hard/Medium/Soft Preview */}
        <section className="gvx-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Analog Cassette Console */}
            <div className="flex min-w-0 flex-col justify-between gap-5 p-6 lg:col-span-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <GvxBadge tone="accent">
                    <GvxIcon icon={Disc} size="xs" />
                    <span>1970S RETRO GROOVE</span>
                  </GvxBadge>
                  <GvxBadge tone="olive">
                    <GvxIcon icon={Flame} size="xs" />
                    <span>CHARCOAL &amp; NEWSPRINT</span>
                  </GvxBadge>
                </div>

                <h1 className="gvx-display text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.08] font-bold text-[var(--gvx-ink)]">
                  {isZh
                    ? "把 70 年代模拟磁带的温厚暖意，压进每一行代码"
                    : "Press 1970s analog tape warmth into every Vim buffer and terminal"}
                </h1>

                <p className="text-sm leading-relaxed text-[var(--gvx-ink-sub)]">
                  {isZh
                    ? "炭土暗底（#282828）与暖新闻纸（#FBF1C7）取代冰冷蓝灰；切换 Hard / Medium / Soft 三档磁带对比度，实时检视模拟键帽触感与 Vim 彩带状态条。"
                    : "Replace sterile blue-gray dark themes with tactile charcoal earth (#282828) and warm newsprint (#FBF1C7). Switch Hard, Medium, and Soft tape decks live below."}
                </p>
              </div>

              {/* Interactive Dual-Spool C-90 Cassette Deck Illustration */}
              <div
                style={{
                  backgroundColor: activeTier.darkBg,
                  color: "#ebdbb2",
                  borderColor: "#665c54",
                  borderRadius: "4px",
                }}
                className="overflow-hidden border"
              >
                <GvxStripeRule />
                <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                  <div className="flex items-center gap-4">
                    <svg
                      viewBox="0 0 112 44"
                      fill="none"
                      className="h-11 w-28 shrink-0"
                      aria-hidden="true"
                    >
                      <rect
                        x="1"
                        y="1"
                        width="110"
                        height="42"
                        rx="4"
                        fill={activeTier.darkSurface}
                        stroke="#665c54"
                      />
                      <circle
                        cx="28"
                        cy="22"
                        r="12"
                        fill="#1d2021"
                        stroke="#fe8019"
                        strokeWidth="1.8"
                      />
                      <circle cx="28" cy="22" r="4" fill="#fabd2f" />
                      <circle
                        cx="84"
                        cy="22"
                        r="12"
                        fill="#1d2021"
                        stroke="#b8bb26"
                        strokeWidth="1.8"
                      />
                      <circle cx="84" cy="22" r="4" fill="#8ec07c" />
                      <rect
                        x="44"
                        y="15"
                        width="24"
                        height="14"
                        rx="2"
                        fill="#1d2021"
                        stroke="#504945"
                      />
                      <line
                        x1="47"
                        y1="22"
                        x2="65"
                        y2="22"
                        stroke="#ebdbb2"
                        strokeWidth="1.4"
                        strokeDasharray="3 2"
                      />
                    </svg>
                    <div className="gvx-mono space-y-0.5">
                      <div className="text-xs font-bold text-[#fabd2f]">
                        DECK: {contrastMode.toUpperCase()} · {activeTier.darkBg.toUpperCase()}
                      </div>
                      <div className="text-[11px] text-[#d5c4a1]">
                        {playing ? "▶ TAPE RUNNING · 042:18" : "❚❚ PAUSED · 042:18"}
                      </div>
                    </div>
                  </div>
                  <GvxButton size="sm" variant="accent" onClick={() => setPlaying((p) => !p)}>
                    {playing ? (isZh ? "暂停磁带" : "PAUSE") : isZh ? "继续运转" : "PLAY"}
                  </GvxButton>
                </div>
              </div>

              {/* Mechanical Contrast & Vim Mode Keys */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["hard", "medium", "soft"] as const).map((tier) => (
                    <GvxButton
                      key={tier}
                      size="sm"
                      variant={contrastMode === tier ? "accent" : "outline"}
                      onClick={() => setContrastMode(tier)}
                    >
                      {tier.toUpperCase()}
                    </GvxButton>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["NORMAL", "INSERT", "VISUAL", "COMMAND"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setVimMode(m)}
                      className={[
                        "gvx-mono cursor-pointer rounded-[3px] border px-2 py-1 text-[10.5px] font-bold",
                        vimMode === m
                          ? "border-[var(--gvx-accent)] bg-[var(--gvx-accent-fill)] text-[var(--gvx-on-accent)]"
                          : "border-[var(--gvx-border)] bg-[var(--gvx-bg-recess)] text-[var(--gvx-ink-muted)]",
                      ].join(" ")}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Live Vim Tape Buffer & Newsprint Companion */}
            <div className="flex min-w-0 flex-col justify-between gap-4 border-t border-[var(--gvx-border)] bg-[var(--gvx-bg-recess)] p-6 lg:col-span-6 lg:border-t-0 lg:border-l">
              <GvxTapeBuffer
                filename="gruvbox.lua"
                vimMode={vimMode}
                lines={DECK_LUA}
                footerText={`contrast=${contrastMode} · accent=${groove} · utf-8`}
              />

              {/* Live Charcoal Dark vs Newsprint Light Pair */}
              <div className="grid grid-cols-2 gap-3">
                <div
                  style={{
                    backgroundColor: activeTier.darkBg,
                    color: "#ebdbb2",
                    borderColor: "#504945",
                  }}
                  className="gvx-mono rounded-[4px] border p-3 text-xs"
                >
                  <div className="text-[10px] text-[#fabd2f]">
                    DARK · {contrastMode.toUpperCase()}
                  </div>
                  <div className="mt-1 font-bold">{activeTier.darkBg.toUpperCase()}</div>
                  <div className="mt-0.5 text-[10.5px] text-[#bdae93]">
                    bg1 {activeTier.darkSurface}
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: activeTier.lightBg,
                    color: "#282828",
                    borderColor: "#d5c4a1",
                  }}
                  className="gvx-mono rounded-[4px] border p-3 text-xs"
                >
                  <div className="text-[10px] text-[#a33603]">
                    LIGHT · {contrastMode.toUpperCase()}
                  </div>
                  <div className="mt-1 font-bold">{activeTier.lightBg.toUpperCase()}</div>
                  <div className="mt-0.5 text-[10.5px] text-[#504945]">
                    bg1 {activeTier.lightSurface}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-[var(--gvx-border)] bg-[var(--gvx-bg-card)] px-3 py-2">
                <code className="gvx-mono min-w-0 flex-1 truncate text-xs text-[var(--gvx-accent-text)]">
                  : {vimSnippet}
                </code>
                <GvxButton size="sm" variant="surface" onClick={handleCopyCmd}>
                  <GvxIcon icon={copiedCmd ? Check : Copy} size="xs" />
                  <span>{copiedCmd ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                </GvxButton>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interactive 12-Hue Analog Groove Swatch Board */}
        <section className="gvx-card space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="gvx-display text-lg font-bold text-[var(--gvx-ink)]">
                {isZh ? "经典 Gruvbox 十二色暖调色盘" : "Canonical 12-Color Retro Groove Board"}
              </h2>
              <p className="text-xs text-[var(--gvx-ink-muted)]">
                {isZh
                  ? "点击任意暖调色块复制色值。"
                  : "Click any analog swatch to copy its hex value."}
              </p>
            </div>
            {copiedHex ? (
              <GvxBadge tone="olive">
                <GvxIcon icon={Check} size="xs" />
                {isZh ? `已复制 ${copiedHex}` : `Copied ${copiedHex}`}
              </GvxBadge>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
            {GROOVE_SWATCHES.map((sw) => (
              <button
                key={sw.name}
                type="button"
                onClick={() => handleCopyHex(sw.hex)}
                className="gvx-transition flex cursor-pointer items-center gap-2.5 rounded-[4px] border border-[var(--gvx-border)] bg-[var(--gvx-bg-recess)] p-2 text-left hover:border-[var(--gvx-accent)]"
              >
                <span
                  style={{ backgroundColor: sw.hex }}
                  className="h-7 w-7 shrink-0 rounded-[3px] border border-black/25"
                />
                <div className="min-w-0">
                  <div className="gvx-mono truncate text-[11px] font-bold text-[var(--gvx-ink)]">
                    {sw.name}
                  </div>
                  <div className="gvx-mono truncate text-[10px] text-[var(--gvx-ink-muted)]">
                    {sw.hex}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 4. Analog Toolchain Racks */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ANALOG_RACKS.map((rack) => (
            <article
              key={rack.id}
              className="gvx-card flex min-w-0 flex-col justify-between gap-3 p-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <GvxBadge tone={rack.tone}>
                    <GvxIcon icon={rack.icon} size="xs" />
                    <span>{rack.tag}</span>
                  </GvxBadge>
                  <span className="gvx-mono text-[10.5px] text-[var(--gvx-ink-muted)]">
                    {rack.file}
                  </span>
                </div>
                <h3 className="gvx-display text-sm font-bold text-[var(--gvx-ink)]">
                  {isZh ? rack.title.zh : rack.title.en}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--gvx-ink-sub)]">
                  {isZh ? rack.desc.zh : rack.desc.en}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
