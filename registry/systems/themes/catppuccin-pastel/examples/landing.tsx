import { BookOpen, Check, Code2, Coffee, Copy, Sparkles, Terminal, Wand2 } from "lucide-react";
import * as React from "react";
import {
  CTP_ACCENTS_14,
  CTP_FLAVOURS,
  CtpAccentPicker,
  CtpBadge,
  CtpButton,
  CtpCodeWindow,
  CtpFlavourSwitcher,
  CtpIcon,
  CtpLatteMark,
  CtpSwatchMatrix14,
  CtpTabs,
  ctpAccentClass,
  useCtpFlavourState,
  type CtpAccentId,
  type CtpCodeLine,
  type CtpLocale,
} from "../primitives";

type ShowcaseTarget = "neovim" | "shell" | "notes";

const WHISKERS_PORTS = [
  { name: "Neovim", count: "v1.10", tone: "mauve" as const },
  { name: "Ghostty", count: "v1.4", tone: "peach" as const },
  { name: "VS Code", count: "v3.16", tone: "blue" as const },
  { name: "Starship", count: "v1.21", tone: "pink" as const },
  { name: "Tmux", count: "v2.1", tone: "sapphire" as const },
  { name: "Zed", count: "v0.165", tone: "green" as const },
  { name: "Obsidian", count: "v1.7", tone: "teal" as const },
  { name: "Btop", count: "v1.3", tone: "accent" as const },
];

export default function CatppuccinPastelLanding({ locale = "zh" }: { locale?: CtpLocale }) {
  const isZh = locale === "zh";
  const { rootRef, flavour, flavourClass, setFlavour } = useCtpFlavourState();
  const [accent, setAccent] = React.useState<CtpAccentId>("mauve");
  const [showcase, setShowcase] = React.useState<ShowcaseTarget>("neovim");
  const [copiedTera, setCopiedTera] = React.useState(false);

  const activeFlavourSpec = CTP_FLAVOURS.find((f) => f.id === flavour) ?? CTP_FLAVOURS[3];
  const activeAccentSpec = CTP_ACCENTS_14.find((a) => a.id === accent) ?? CTP_ACCENTS_14[3];
  const pinkSpec = CTP_ACCENTS_14.find((a) => a.id === "pink")!;
  const blueSpec = CTP_ACCENTS_14.find((a) => a.id === "blue")!;

  const activeAccentHex = activeAccentSpec.hexByFlavour[flavour];
  const pinkHex = pinkSpec.hexByFlavour[flavour];
  const blueHex = blueSpec.hexByFlavour[flavour];

  const neovimLines: CtpCodeLine[] = [
    { tokens: [{ text: `-- catppuccin/${flavour} · Neovim Treesitter`, tone: "muted" }] },
    {
      tokens: [
        { text: "require", tone: "blue" },
        { text: "(", tone: "plain" },
        { text: '"catppuccin"', tone: "green" },
        { text: ").", tone: "plain" },
        { text: "setup", tone: "sapphire" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  flavour", tone: "lavender" },
        { text: " = ", tone: "muted" },
        { text: `"${flavour}"`, tone: "green" },
        { text: `, -- ${activeFlavourSpec.base}`, tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  accent", tone: "lavender" },
        { text: " = ", tone: "muted" },
        { text: `"${accent}"`, tone: "accent" },
        { text: `, -- ${activeAccentHex}`, tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  term_colors", tone: "pink" },
        { text: " = ", tone: "muted" },
        { text: "true", tone: "peach" },
        { text: ", ", tone: "muted" },
        { text: "dim_inactive", tone: "pink" },
        { text: " = { ", tone: "plain" },
        { text: "enabled", tone: "teal" },
        { text: " = ", tone: "muted" },
        { text: "true", tone: "peach" },
        { text: " },", tone: "plain" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  const whiskersTeraSnippet = `---\nwhiskers:\n  version: "2.5.1"\n  matrix:\n    - flavor\n---\n/* Resolved for ${activeFlavourSpec.name} (${activeFlavourSpec.base}) */\n--ctp-base: ${activeFlavourSpec.base};\n--ctp-pink: ${pinkHex};\n--ctp-blue: ${blueHex};\n--ctp-accent: ${activeAccentHex};`;

  const handleCopyTera = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(whiskersTeraSnippet);
    }
    setCopiedTera(true);
    window.setTimeout(() => setCopiedTera(false), 1600);
  };

  return (
    <div
      ref={rootRef}
      className={`ctp-root ${flavourClass} ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}
    >
      {/* Catppuccin Café Studio Navigation Bar */}
      <nav
        aria-label={isZh ? "Catppuccin 咖啡馆导航" : "Catppuccin Studio navigation"}
        style={{
          borderColor: "var(--ctp-rule)",
          backgroundColor: "var(--ctp-bg-mantle)",
        }}
        className="border-b"
      >
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <CtpLatteMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <div className="ctp-display truncate text-sm font-bold text-[var(--ctp-ink)]">
                {isZh ? "Catppuccin · 粉彩咖啡馆" : "Catppuccin · Pastel Café"}
              </div>
              <div className="ctp-mono truncate text-[10px] text-[var(--ctp-ink-muted)]">
                {activeFlavourSpec.name} ({activeFlavourSpec.base}) · {activeAccentSpec.name} (
                {activeAccentHex})
              </div>
            </div>
          </div>

          <CtpFlavourSwitcher value={flavour} onChange={setFlavour} locale={locale} />
        </div>
      </nav>

      <div className="mx-auto max-w-[1260px] space-y-10 px-4 py-8 sm:px-8 sm:py-10">
        {/* Hero: 4-Flavour Café Tasting Menu + Live Whiskers Port Showcase */}
        <section className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left 6 Columns: Story + Interactive 4-Flavour Café Cups */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <CtpBadge tone="pink">
                <CtpIcon icon={Coffee} size="xs" />
                <span>{isZh ? "四款官方烘焙风味" : "4 OFFICIAL FLAVOURS"}</span>
              </CtpBadge>
              <CtpBadge tone="blue">
                <CtpIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "14 色低眩光粉彩" : "14 HARMONIOUS ACCENTS"}</span>
              </CtpBadge>
            </div>

            <h1 className="ctp-display text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.09] font-bold text-[var(--ctp-ink)]">
              {isZh
                ? "四款烘焙风味，十四抹舒缓粉彩"
                : "Four Soothing Flavours, Fourteen Harmonious Pastels"}
            </h1>

            <p className="text-sm leading-relaxed text-[var(--ctp-ink-sub)]">
              {isZh
                ? "从日光拿铁 Latte、柔雾冰沙 Frappé、暮色玛奇朵 Macchiato 到午夜摩卡 Mocha，点选下方任意风味杯或 14 色粉彩矩阵，整座咖啡馆与端口预览即时联动换肤。"
                : "Brew your coding environment from sunlit Latte through muted Frappé and dusky Macchiato into velvety Mocha. Click any flavour cup below or pick from the 14-pastel matrix to transform the entire studio live."}
            </p>

            {/* 4-Flavour Café Tasting Cards */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {CTP_FLAVOURS.map((item) => {
                const isSelected = item.id === flavour;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setFlavour(item.id)}
                    style={{
                      backgroundColor: `var(${item.baseVar})`,
                      color: `var(${item.textVar})`,
                      borderColor: isSelected ? "var(--ctp-accent)" : "var(--ctp-rule-strong)",
                      borderRadius: "var(--ctp-radius-card)",
                    }}
                    className="ctp-transition flex min-w-0 cursor-pointer flex-col gap-2 border-2 p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
                  >
                    {/* Layered Base / Mantle / Crust stripes */}
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span
                        style={{ backgroundColor: `var(${item.crustVar})` }}
                        className="h-2.5 flex-1 rounded-full"
                      />
                      <span
                        style={{ backgroundColor: `var(${item.mantleVar})` }}
                        className="h-2.5 flex-1 rounded-full"
                      />
                      <span
                        style={{ backgroundColor: "var(--ctp-pink)" }}
                        className="h-2.5 w-2.5 rounded-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="ctp-display truncate text-sm font-bold">{item.name}</div>
                      <div className="ctp-mono truncate text-[10px] opacity-80">{item.base}</div>
                      <div className="mt-0.5 truncate text-[10px] opacity-85">
                        {isZh ? item.roast.zh : item.roast.en}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="ctp-mono text-[10px] font-semibold uppercase text-[var(--ctp-ink-muted)]">
                {isZh ? "快速换主色：" : "Quick Tint:"}
              </span>
              <CtpAccentPicker value={accent} onChange={setAccent} locale={locale} />
            </div>
          </div>

          {/* Right 6 Columns: Live Port Preview Stage (Neovim / Ghostty+Starship / Cozy Notes) */}
          <div className="min-w-0 space-y-3 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CtpTabs
                value={showcase}
                onChange={setShowcase}
                options={[
                  { value: "neovim", label: "Neovim" },
                  { value: "shell", label: "Ghostty + Starship" },
                  { value: "notes", label: isZh ? "暖彩笔记" : "Cozy Note" },
                ]}
              />
              <CtpBadge tone="accent">
                {activeFlavourSpec.name.toUpperCase()} · {activeAccentSpec.name.toUpperCase()}
              </CtpBadge>
            </div>

            {showcase === "neovim" ? (
              <CtpCodeWindow
                filename="~/.config/nvim/lua/plugins/catppuccin.lua"
                badge={activeFlavourSpec.base}
                lines={neovimLines}
                footer={
                  <div className="ctp-mono flex flex-wrap items-center justify-between gap-2 text-[10px]">
                    <div className="flex items-center gap-1.5">
                      <span
                        style={{
                          backgroundColor: "var(--ctp-accent-fill)",
                          color: "var(--ctp-on-accent)",
                        }}
                        className="rounded-full px-2 py-0.5 font-semibold"
                      >
                        NORMAL
                      </span>
                      <span className="text-[var(--ctp-blue-text)]">catppuccin.lua</span>
                    </div>
                    <span className="text-[var(--ctp-pink-text)]">14 pastels · lua</span>
                  </div>
                }
              />
            ) : showcase === "shell" ? (
              <div
                style={{
                  borderColor: "var(--ctp-rule-strong)",
                  backgroundColor: "var(--ctp-bg-crust)",
                  borderRadius: "var(--ctp-radius-card)",
                }}
                className="overflow-hidden border"
              >
                <div
                  style={{
                    borderColor: "var(--ctp-rule)",
                    backgroundColor: "var(--ctp-bg-mantle)",
                  }}
                  className="flex items-center justify-between border-b px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--ctp-red)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--ctp-yellow)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--ctp-green)]" />
                  </div>
                  <span className="ctp-mono text-xs font-semibold text-[var(--ctp-ink)]">
                    ghostty · starship ({flavour})
                  </span>
                  <CtpIcon icon={Terminal} size="xs" className="text-[var(--ctp-accent-text)]" />
                </div>
                <div className="ctp-mono space-y-3 p-4 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      style={{
                        backgroundColor: "var(--ctp-blue-soft)",
                        color: "var(--ctp-blue-text)",
                      }}
                      className="rounded-full px-2 py-0.5 font-semibold"
                    >
                      ~/catppuccin/ports
                    </span>
                    <span
                      style={{
                        backgroundColor: "var(--ctp-pink-soft)",
                        color: "var(--ctp-pink-text)",
                      }}
                      className="rounded-full px-2 py-0.5 font-semibold"
                    >
                      main
                    </span>
                    <span
                      style={{
                        backgroundColor: "var(--ctp-green-soft)",
                        color: "var(--ctp-green-text)",
                      }}
                      className="rounded-full px-2 py-0.5 font-semibold"
                    >
                      rust 1.84
                    </span>
                  </div>
                  <div className="text-[var(--ctp-ink)]">
                    <span className="mr-1.5 font-bold text-[var(--ctp-accent-text)]">❯</span>
                    whiskers nvim.tera --flavor {flavour}
                  </div>
                  <div className="space-y-1 pl-4 text-[11px]">
                    <div className="text-[var(--ctp-green-text)]">
                      ✓ Rendered {activeFlavourSpec.name} ({activeFlavourSpec.base})
                    </div>
                    <div className="text-[var(--ctp-pink-text)]">
                      • pink {pinkHex} · blue {blueHex} · {accent} {activeAccentHex}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[var(--ctp-ink-muted)]">
                    <span className="font-bold text-[var(--ctp-accent-text)]">❯</span>
                    <span
                      style={{ backgroundColor: "var(--ctp-accent)" }}
                      className="ctp-cursor-blink inline-block h-3.5 w-2 rounded-[2px]"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <article className="ctp-card space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="ctp-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ctp-pink-text)]">
                    <CtpIcon icon={BookOpen} size="xs" />
                    <span>daily-roast.md</span>
                  </span>
                  <CtpBadge tone="teal">{activeFlavourSpec.name}</CtpBadge>
                </div>
                <h3 className="ctp-display text-lg font-bold text-[var(--ctp-ink)]">
                  {isZh ? "午夜摩卡与日光拿铁的写作氛围" : "Cozy Markdown Notes Across Flavours"}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ctp-ink-sub)]">
                  {isZh
                    ? "柔和的 Surface 层级与粉彩高亮让技术日记、代码摘录和待办清单在深夜与清晨都保持舒缓。"
                    : "Layered Mantle and Base cards keep technical essays, code blocks, and checklists soothing from midnight sessions to morning reviews."}
                </p>
                <div
                  style={{
                    borderColor: "var(--ctp-blue)",
                    backgroundColor: "var(--ctp-blue-soft)",
                    borderRadius: "var(--ctp-radius-ctrl)",
                  }}
                  className="border-l-4 px-3.5 py-2.5 text-xs text-[var(--ctp-blue-text)]"
                >
                  {isZh
                    ? "提示：在 Obsidian 与 Typora 端口中，链接与引用块默认取用 Blue 与 Lavender 柔和过渡。"
                    : "Tip: Obsidian and Markdown ports pair Blue links with Lavender callouts and Pink inline tags."}
                </div>
              </article>
            )}
          </div>
        </section>

        {/* Full 14-Accent Click-to-Copy Swatch Matrix */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="ctp-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                {isZh ? "14 色官方粉彩矩阵 · 点击复制" : "14-ACCENT PALETTE MATRIX · CLICK TO COPY"}
              </span>
              <h2 className="ctp-display mt-1 text-2xl font-bold text-[var(--ctp-ink)]">
                {isZh
                  ? `${activeFlavourSpec.name}（${activeFlavourSpec.zh}）全系 14 粉彩色卡`
                  : `${activeFlavourSpec.name} Complete 14-Accent Swatch Matrix`}
              </h2>
            </div>
            <div className="ctp-mono flex items-center gap-2 text-xs text-[var(--ctp-ink-muted)]">
              <span>Base {activeFlavourSpec.base}</span>
              <span>·</span>
              <span>Mantle {activeFlavourSpec.mantle}</span>
              <span>·</span>
              <span>Crust {activeFlavourSpec.crust}</span>
            </div>
          </div>

          <CtpSwatchMatrix14
            flavour={flavour}
            activeAccent={accent}
            onSelectAccent={setAccent}
            locale={locale}
          />
        </section>

        {/* Whiskers Template Showcase & Port Ecosystem Strip */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="ctp-card flex min-w-0 flex-col justify-between gap-4 p-5 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <CtpBadge tone="accent">
                  <CtpIcon icon={Wand2} size="xs" />
                  <span>WHISKERS TEMPLATE ENGINE</span>
                </CtpBadge>
                <CtpButton size="sm" variant="surface" onClick={handleCopyTera}>
                  <CtpIcon icon={copiedTera ? Check : Copy} size="xs" />
                  <span>
                    {copiedTera ? (isZh ? "已复制" : "Copied") : isZh ? "复制模板" : "Copy"}
                  </span>
                </CtpButton>
              </div>
              <h3 className="ctp-display text-lg font-bold text-[var(--ctp-ink)]">
                {isZh
                  ? "一套 Whiskers 模板，自动生成全部 4 种风味"
                  : "One Whiskers Template, All Four Official Flavours"}
              </h3>
              <pre
                style={{
                  borderColor: "var(--ctp-rule)",
                  backgroundColor: "var(--ctp-bg-crust)",
                  borderRadius: "var(--ctp-radius-ctrl)",
                }}
                className="ctp-mono overflow-x-auto border p-3.5 text-xs leading-relaxed text-[var(--ctp-ink)]"
              >
                <code>{whiskersTeraSnippet}</code>
              </pre>
            </div>
          </div>

          <div className="ctp-card flex min-w-0 flex-col justify-between gap-4 p-5 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <CtpBadge tone="green">
                  <CtpIcon icon={Code2} size="xs" />
                  <span>280+ COMMUNITY PORTS</span>
                </CtpBadge>
                <span className="ctp-mono text-[11px] text-[var(--ctp-ink-muted)]">
                  MIT · catppuccin/palette
                </span>
              </div>
              <h3 className="ctp-display text-lg font-bold text-[var(--ctp-ink)]">
                {isZh
                  ? "覆盖编辑器、终端与笔记软件的统一粉彩体验"
                  : "Unified Soothing Pastel Across Every App"}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--ctp-ink-sub)]">
                {isZh
                  ? "每个官方端口共享同一套 Crust → Mantle → Base 层级与 14 色命名语义，让终端提示符、编辑器代码窗与文档笔记浑然一体。"
                  : "Every port shares the exact Crust → Mantle → Base ladder and 14 accent names so your editor, terminal multiplexer, and notes stay visually calm together."}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {WHISKERS_PORTS.map((port) => (
                  <CtpBadge key={port.name} tone={port.tone}>
                    <span>{port.name}</span>
                    <span className="opacity-75">{port.count}</span>
                  </CtpBadge>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
