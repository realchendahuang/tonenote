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

interface AnalogRack {
  id: string;
  file: string;
  version: string;
  tone: "orange" | "yellow" | "olive" | "aqua";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  tag: string;
}

const ANALOG_RACKS: AnalogRack[] = [
  {
    id: "neovim",
    file: "gruvbox.lua",
    version: "v2.4",
    tone: "orange",
    icon: Code2,
    title: { zh: "Neovim 复古槽带", en: "Neovim Retro Groove" },
    desc: {
      zh: "原生支持 Hard/Medium/Soft 三档炭土暖棕对比度与 Treesitter 焦橙语法高亮。",
      en: "Hard, Medium, and Soft charcoal earth presets with warm Treesitter highlights.",
    },
    tag: "VIM · LUA",
  },
  {
    id: "alacritty",
    file: "alacritty.toml",
    version: "v1.7",
    tone: "yellow",
    icon: Terminal,
    title: { zh: "Alacritty 模拟终端", en: "Alacritty Analog Shell" },
    desc: {
      zh: "16 色暖系 ANSI 映射，消除冷蓝背光疲劳，还原老式胶盘仪表的温润质感。",
      en: "Warm 16-color ANSI palette engineered to eliminate cold blue-gray terminal glare.",
    },
    tag: "GPU TERM",
  },
  {
    id: "tmux",
    file: "tmux.conf",
    version: "v3.0",
    tone: "olive",
    icon: Layers,
    title: { zh: "Tmux 四色状态条", en: "Tmux Cassette Ribbon" },
    desc: {
      zh: "以焦橙、芥末黄与橄榄绿分段区块标示会话窗口、Git 状态与宿主机负载。",
      en: "Segmented burnt-orange, mustard, and olive ribbon tracking sessions and branches.",
    },
    tag: "STATUSLINE",
  },
  {
    id: "starship",
    file: "starship.toml",
    version: "v1.9",
    tone: "aqua",
    icon: Radio,
    title: { zh: "Starship 提示符", en: "Starship Prompt Deck" },
    desc: {
      zh: "紧凑等宽命令行提示符，清晰呈现 Rust/Go 工具链版本与上条命令耗时。",
      en: "Crisp Fira Code shell prompt surfacing Rust/Go toolchains and execution timings.",
    },
    tag: "PROMPT",
  },
];

export default function GruvboxRetroLanding({ locale = "zh" }: { locale?: GvxLocale }) {
  const isZh = locale === "zh";
  const [groove, setGroove] = React.useState<GvxGrooveId>("orange");
  const [contrastMode, setContrastMode] = React.useState<"hard" | "medium" | "soft">("medium");
  const [enabledRacks, setEnabledRacks] = React.useState<string[]>(["neovim", "tmux"]);
  const [copied, setCopied] = React.useState(false);

  const cliCmd = `npx groovetape apply --contrast ${contrastMode} --accent ${groove}`;

  const HERO_LUA: GvxCodeLine[] = [
    { tokens: [{ text: "-- ~/.config/groovetape/init.lua", tone: "muted" }] },
    {
      tokens: [
        { text: "local ", tone: "red" },
        { text: "tape ", tone: "plain" },
        { text: "= ", tone: "muted" },
        { text: "require", tone: "aqua" },
        { text: '("groovetape")', tone: "olive" },
      ],
    },
    {
      tokens: [
        { text: "tape.", tone: "plain" },
        { text: "load", tone: "yellow" },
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
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  racks", tone: "blue" },
        { text: "    = { ", tone: "plain" },
        { text: enabledRacks.map((r) => `"${r}"`).join(", ") || '"neovim"', tone: "orange" },
        { text: " },", tone: "plain" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  const toggleRack = (id: string) => {
    setEnabledRacks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(cliCmd);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`gvx-root ${gvxGrooveClass(groove)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Studio Header */}
        <header className="mb-12">
          <div className="gvx-card mb-8 overflow-hidden">
            <GvxStripeRule />
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <GvxReelMark className="h-8 w-8 shrink-0" />
                <div className="min-w-0">
                  <div className="gvx-display truncate text-sm font-bold text-[var(--gvx-ink)]">
                    {isZh ? "胶盘工坊 · GrooveTape Studio" : "GrooveTape Studio"}
                  </div>
                  <div className="gvx-mono truncate text-[10px] text-[var(--gvx-ink-muted)]">
                    {isZh
                      ? "1970 年代复古槽带开发套件与 Vim 调色台"
                      : "1970S RETRO GROOVE VIM & TERMINAL SUITE"}
                  </div>
                </div>
              </div>
              <GvxGroovePicker value={groove} onChange={setGroove} locale={locale} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <GvxBadge tone="accent">
                  <GvxIcon icon={Disc} size="xs" />
                  <span>{isZh ? "炭土暗底 · 暖新闻纸" : "CHARCOAL DARK · NEWSPRINT LIGHT"}</span>
                </GvxBadge>
                <GvxBadge tone="olive">
                  <GvxIcon icon={Flame} size="xs" />
                  <span>ANALOG C-90</span>
                </GvxBadge>
              </div>

              <h1 className="gvx-display text-[clamp(2rem,4.7vw,3.5rem)] leading-[1.07] font-bold text-[var(--gvx-ink)]">
                {isZh
                  ? "把 70 年代模拟暖意刻进你的代码编辑器"
                  : "Press 1970s Analog Warmth Into Every Line of Code"}
              </h1>

              <p className="mt-4 text-sm leading-[1.8] text-[var(--gvx-ink-sub)] sm:text-base">
                {isZh
                  ? "抛弃千篇一律的冰冷蓝灰暗调。胶盘工坊传承 Gruvbox 炭土暖棕与暖新闻纸双模式基因，结合焦橙、芥末黄、橄榄绿与苔原青四色律动，带来机械键帽般的扎实编程触感。"
                  : "Trade sterile blue-gray dark themes for tactile charcoal earth (#282828) and warm newsprint (#FBF1C7). Switch contrast presets and burnt-orange, mustard, olive, or aqua grooves live."}
              </p>

              {/* Contrast Mode Preset Selector */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="gvx-mono text-[10px] font-bold uppercase text-[var(--gvx-ink-muted)]">
                  {isZh ? "对比度档位:" : "CONTRAST:"}
                </span>
                {(["hard", "medium", "soft"] as const).map((level) => (
                  <GvxButton
                    key={level}
                    size="sm"
                    variant={contrastMode === level ? "accent" : "surface"}
                    onClick={() => setContrastMode(level)}
                  >
                    {level.toUpperCase()}
                  </GvxButton>
                ))}
              </div>

              {/* Copyable CLI Strip */}
              <div className="gvx-deck mt-5 flex flex-wrap items-center justify-between gap-3 p-3">
                <code className="gvx-mono min-w-0 flex-1 truncate text-xs text-[var(--gvx-accent-text)]">
                  $ {cliCmd}
                </code>
                <GvxButton size="sm" variant="accent" onClick={handleCopy}>
                  <GvxIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
                  </span>
                </GvxButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <GvxTapeBuffer
                filename="~/.config/groovetape/init.lua"
                vimMode="NORMAL"
                badge={`${contrastMode.toUpperCase()} · ${groove.toUpperCase()}`}
                lines={HERO_LUA}
                footerText={`${enabledRacks.length} ${isZh ? "个模拟机架已挂载" : "analog racks mounted"}`}
              />
            </div>
          </div>
        </header>

        {/* Analog Plugin Racks */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="gvx-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--gvx-accent-text)]">
                {isZh ? "ANALOG RACKS · 核心复古工具适配" : "ANALOG RACKS · CURATED PORTS"}
              </span>
              <h2 className="gvx-display mt-1 text-2xl font-bold text-[var(--gvx-ink)] sm:text-3xl">
                {isZh ? "挑选写入 init.lua 的复古开发模块" : "Patch Modules Into Your Tape Deck"}
              </h2>
            </div>
            <GvxBadge tone="yellow">
              <span>4PX HARDWARE BEVEL</span>
            </GvxBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ANALOG_RACKS.map((rack) => {
              const active = enabledRacks.includes(rack.id);
              return (
                <article
                  key={rack.id}
                  style={{ borderColor: active ? "var(--gvx-accent)" : "var(--gvx-border)" }}
                  className="gvx-card gvx-transition flex min-w-0 flex-col p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <GvxBadge tone={rack.tone}>
                      <GvxIcon icon={rack.icon} size="xs" />
                      <span>{rack.version}</span>
                    </GvxBadge>
                    <span className="gvx-mono text-[10px] text-[var(--gvx-ink-muted)]">
                      {rack.file}
                    </span>
                  </div>

                  <h3 className="gvx-display text-base font-bold text-[var(--gvx-ink)]">
                    {isZh ? rack.title.zh : rack.title.en}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--gvx-ink-sub)]">
                    {isZh ? rack.desc.zh : rack.desc.en}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--gvx-border-faint)] pt-3">
                    <span className="gvx-mono text-[10px] text-[var(--gvx-ink-muted)]">
                      {rack.tag}
                    </span>
                    <GvxButton
                      size="sm"
                      variant={active ? "accent" : "surface"}
                      onClick={() => toggleRack(rack.id)}
                    >
                      <GvxIcon icon={active ? Check : Disc} size="xs" />
                      <span>
                        {active ? (isZh ? "已挂载" : "Mounted") : isZh ? "挂载" : "Mount"}
                      </span>
                    </GvxButton>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
