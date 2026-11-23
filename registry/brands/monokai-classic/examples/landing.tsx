import { Braces, Check, Command, Copy, Cpu, FileCode2, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  MnkBadge,
  MnkBracketMark,
  MnkButton,
  MnkEditorWindow,
  MnkIcon,
  MnkSpectrumPicker,
  mnkHueClass,
  type MnkCodeLine,
  type MnkHueId,
  type MnkLocale,
} from "../primitives";

interface StudioPillar {
  id: string;
  metric: string;
  tone: "lime" | "magenta" | "cyan" | "amber";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  tag: string;
}

const STUDIO_PILLARS: StudioPillar[] = [
  {
    id: "multicursor",
    metric: "10,000+ CARETS",
    tone: "lime",
    icon: Command,
    title: { zh: "多光标并行编辑引擎", en: "Multi-Cursor Native Engine" },
    desc: {
      zh: "零卡顿同时驱动上万处行内选区，以 #3E3D32 高亮带与青柠光标精准锁定。",
      en: "Drives thousands of simultaneous selections locked by #3E3D32 highlight bands.",
    },
    tag: "CORE ENGINE",
  },
  {
    id: "textmate",
    metric: "BASE16 · YAML",
    tone: "magenta",
    icon: Braces,
    title: { zh: "TextMate 语法作用域", en: "TextMate Scope Grammar" },
    desc: {
      zh: "原生兼容经典 .tmTheme 与 Base16 Monokai YAML，五色语法通道一目了然。",
      en: "Native .tmTheme and Base16 Monokai YAML scopes splitting syntax into 5 crisp lanes.",
    },
    tag: "GRAMMAR",
  },
  {
    id: "indexing",
    metric: "1.2MS JUMP",
    tone: "cyan",
    icon: Cpu,
    title: { zh: "毫秒级符号索引跳转", en: "Millisecond Symbol Index" },
    desc: {
      zh: "无需启动沉重语言服务器，瞬时跨百万行仓库模糊定位类与斜体类型定义。",
      en: "Fuzzy-jumps across million-line repos in milliseconds with italic type previews.",
    },
    tag: "GOTO ANYTHING",
  },
  {
    id: "polarity",
    metric: "DARK + PAPER",
    tone: "amber",
    icon: FileCode2,
    title: { zh: "双极暖炭与浅稿纸", en: "Charcoal & Light Paper" },
    desc: {
      zh: "夜间坚守 #272822 经典暖橄榄炭黑，白昼无缝切入 #FAFAFA 高对比莫诺凯稿纸。",
      en: "Pairs iconic #272822 warm olive charcoal with crisp AA-deepened #FAFAFA paper.",
    },
    tag: "WCAG AA",
  },
];

export default function MonokaiClassicLanding({ locale = "zh" }: { locale?: MnkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<MnkHueId>("lime");
  const [cursors, setCursors] = React.useState<1 | 3 | 6>(3);
  const [selectedModules, setSelectedModules] = React.useState<string[]>([
    "multicursor",
    "textmate",
  ]);
  const [copied, setCopied] = React.useState(false);

  const cliCmd = `textcraft setup --scheme monokai-classic --accent ${hue} --modules ${selectedModules.join(",") || "multicursor"}`;

  const HERO_BUFFER: MnkCodeLine[] = [
    { tokens: [{ text: "// textcraft.config.ts · Wimer Hazenberg '06 Heritage", tone: "muted" }] },
    {
      tokens: [
        { text: "export ", tone: "magenta" },
        { text: "const ", tone: "cyan", italic: true },
        { text: "monokaiScheme ", tone: "lime" },
        { text: "= {", tone: "plain" },
      ],
    },
    {
      active: true,
      cursor: true,
      tokens: [
        { text: "  accent", tone: "amber", italic: true },
        { text: ": ", tone: "magenta" },
        { text: `"${hue}"`, tone: "accent" },
        { text: ", activeCursors: ", tone: "plain" },
        { text: String(cursors), tone: "violet" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      active: cursors >= 3,
      cursor: cursors >= 3,
      tokens: [
        { text: "  modules", tone: "amber", italic: true },
        { text: ": [", tone: "plain" },
        { text: selectedModules.map((m) => `"${m}"`).join(", ") || '"multicursor"', tone: "straw" },
        { text: "],", tone: "plain" },
      ],
    },
    {
      active: cursors >= 6,
      cursor: cursors >= 6,
      tokens: [
        { text: "  canvas", tone: "amber", italic: true },
        { text: ": ", tone: "magenta" },
        { text: '"#272822 / #fafafa"', tone: "straw" },
        { text: ", ", tone: "plain" },
        { text: "aaVerified", tone: "cyan", italic: true },
        { text: ": ", tone: "magenta" },
        { text: "true", tone: "violet" },
      ],
    },
    { tokens: [{ text: "};", tone: "plain" }] },
  ];

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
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
    <div className={`mnk-root ${mnkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Editor Header */}
        <header className="mb-10">
          <div className="mnk-card mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <MnkBracketMark className="h-8 w-8 shrink-0" />
              <div className="min-w-0">
                <div className="mnk-display truncate text-sm font-bold text-[var(--mnk-ink)]">
                  {isZh ? "织码工坊 · TextCraft Studio" : "TextCraft Studio"}
                </div>
                <div className="mnk-mono truncate text-[11px] text-[var(--mnk-ink-muted)]">
                  {isZh
                    ? "经典 2006 莫诺凯原生多光标代码工坊"
                    : "Classic 2006 Monokai Multi-Cursor Workbench"}
                </div>
              </div>
            </div>
            <MnkSpectrumPicker value={hue} onChange={setHue} locale={locale} />
          </div>

          {/* Split Hero */}
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <MnkBadge tone="accent">MONOKAI CLASSIC · BASE16</MnkBadge>
                <MnkBadge tone="cyan">
                  {isZh ? "暖炭黑 × 浅稿纸" : "CHARCOAL × LIGHT PAPER"}
                </MnkBadge>
              </div>

              <h1 className="mnk-display text-3xl leading-[1.1] font-bold text-[var(--mnk-ink)] sm:text-5xl">
                {isZh ? (
                  <>
                    穿越二十年依然锋利的
                    <span className="text-[var(--mnk-accent-text)]"> 暖炭黑五色语法美学</span>
                  </>
                ) : (
                  <>
                    Two Decades of Crisp
                    <span className="text-[var(--mnk-accent-text)]">
                      {" "}
                      Warm-Charcoal Syntax Clarity
                    </span>
                  </>
                )}
              </h1>

              <p className="max-w-xl text-sm leading-[1.7] text-[var(--mnk-ink-sub)] sm:text-base">
                {isZh
                  ? "致敬 Wimer Hazenberg 2006 年为 TextMate 与 Sublime Text 缔造的经典莫诺凯色板：温润橄榄炭黑（#272822）配对青柠、热品红、电光青与暖琥珀高能语法光谱，并在浅色模式下自动映射为高反差 Monokai 稿纸。"
                  : "Honoring Wimer Hazenberg's 2006 TextMate & Sublime palette: warm olive charcoal (#272822) paired with vivid lime, hot magenta, electric cyan, and warm amber — calibrated >= 4.5:1 WCAG AA across dark and crisp light paper."}
              </p>

              {/* Multi-Cursor Preview Selector */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="mnk-mono text-xs font-semibold text-[var(--mnk-ink-muted)]">
                  {isZh ? "模拟多光标：" : "ACTIVE CARETS:"}
                </span>
                {([1, 3, 6] as const).map((count) => {
                  const active = cursors === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setCursors(count)}
                      style={{
                        borderRadius: "var(--mnk-radius-ctrl)",
                        borderColor: active ? "var(--mnk-accent)" : "var(--mnk-border-strong)",
                        backgroundColor: active ? "var(--mnk-accent-soft)" : "var(--mnk-bg-card)",
                        color: active ? "var(--mnk-accent-text)" : "var(--mnk-ink-sub)",
                      }}
                      className="mnk-mono mnk-transition cursor-pointer border px-2.5 py-1 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mnk-accent)]"
                    >
                      {count}× {isZh ? "光标" : "Carets"}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MnkButton variant="accent" onClick={handleCopy}>
                  <MnkIcon icon={copied ? Check : Copy} size="xs" />
                  {copied
                    ? isZh
                      ? "已复制安装命令"
                      : "CLI Copied"
                    : isZh
                      ? "复制莫诺凯预设"
                      : "Copy Monokai Preset"}
                </MnkButton>
                <MnkButton
                  variant="tray"
                  onClick={() => setHue(hue === "lime" ? "magenta" : "lime")}
                >
                  <MnkIcon icon={Sparkles} size="xs" />
                  {isZh ? "切换青柠 / 热品红" : "Flip Lime / Magenta"}
                </MnkButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <MnkEditorWindow
                file="textcraft.config.ts"
                lines={HERO_BUFFER}
                showMinimap
                italicTypes
                statusLeft={`Monokai Classic · ${cursors} Caret(s) · ${hue.toUpperCase()}`}
                statusRight="Ln 3, Col 18 · UTF-8"
              />
            </div>
          </div>
        </header>

        {/* Interactive 4-Pillar Grid */}
        <section className="mb-10 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="mnk-mono text-xs font-semibold tracking-[0.1em] text-[var(--mnk-accent-text)] uppercase">
                {isZh ? "原生编辑器核心模块" : "NATIVE EDITOR ARCHITECTURE"}
              </div>
              <h2 className="mnk-display mt-1 text-2xl font-bold text-[var(--mnk-ink)]">
                {isZh
                  ? "自由勾选你的 TextCraft 语法与加速套件"
                  : "Toggle Your TextCraft Grammar & Speed Pack"}
              </h2>
            </div>
            <span className="mnk-mono text-xs text-[var(--mnk-ink-muted)]">
              {isZh
                ? `已启用 ${selectedModules.length} / 4 项核心套件`
                : `${selectedModules.length} / 4 core modules enabled`}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_PILLARS.map((mod) => {
              const enabled = selectedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  aria-pressed={enabled}
                  style={{
                    borderColor: enabled ? "var(--mnk-accent)" : "var(--mnk-border)",
                    backgroundColor: enabled ? "var(--mnk-bg-surface)" : "var(--mnk-bg-card)",
                    borderRadius: "var(--mnk-radius-card)",
                  }}
                  className="mnk-transition flex min-w-0 cursor-pointer flex-col justify-between gap-4 border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mnk-accent)]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: enabled
                            ? "var(--mnk-accent-soft)"
                            : "var(--mnk-bg-deep)",
                          color: enabled ? "var(--mnk-accent-text)" : "var(--mnk-ink-sub)",
                        }}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--mnk-radius-ctrl)] border border-[var(--mnk-border)]"
                      >
                        <MnkIcon icon={mod.icon} size="md" />
                      </span>
                      <MnkBadge tone={mod.tone}>{mod.tag}</MnkBadge>
                    </div>
                    <div>
                      <h3 className="mnk-display text-base font-bold text-[var(--mnk-ink)]">
                        {isZh ? mod.title.zh : mod.title.en}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--mnk-ink-sub)]">
                        {isZh ? mod.desc.zh : mod.desc.en}
                      </p>
                    </div>
                  </div>
                  <div className="mnk-mono flex items-center justify-between border-t border-[var(--mnk-border-faint)] pt-2.5 text-[11px]">
                    <span className="text-[var(--mnk-ink-muted)]">{mod.metric}</span>
                    <span
                      className={
                        enabled
                          ? "font-semibold text-[var(--mnk-accent-text)]"
                          : "text-[var(--mnk-ink-muted)]"
                      }
                    >
                      {enabled ? (isZh ? "已启用" : "ENABLED") : isZh ? "未启用" : "OFF"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Copyable CLI Strip */}
        <section className="mnk-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--mnk-radius-ctrl)] border border-[var(--mnk-border-strong)] bg-[var(--mnk-bg-deep)] text-[var(--mnk-lime-text)]">
              <MnkIcon icon={Terminal} size="md" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--mnk-ink-muted)]">
                {isZh
                  ? "实时生成的 TextCraft CLI 配置命令"
                  : "Live TextCraft CLI Bootstrap Command"}
              </div>
              <div className="mnk-mono mt-0.5 overflow-x-auto text-xs font-semibold text-[var(--mnk-ink)]">
                {cliCmd}
              </div>
            </div>
          </div>
          <MnkButton size="sm" variant="cyan" onClick={handleCopy} className="shrink-0">
            <MnkIcon icon={copied ? Check : Copy} size="xs" />
            {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
          </MnkButton>
        </section>
      </div>
    </div>
  );
}
