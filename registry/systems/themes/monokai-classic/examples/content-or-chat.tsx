import { Play, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  MnkBadge,
  MnkButton,
  MnkEditorWindow,
  MnkIcon,
  MnkSpectrumPicker,
  MnkTabs,
  MnkToggle,
  mnkHueClass,
  type MnkCodeLine,
  type MnkHueId,
  type MnkLocale,
} from "../primitives";

type BufferId = "tokenizer" | "base16" | "makefile";

const BUFFERS: Record<BufferId, { file: string; lines: MnkCodeLine[] }> = {
  tokenizer: {
    file: "src/tokenizer.ts",
    lines: [
      { tokens: [{ text: "// Monokai Classic · Zero-Allocation Scanner", tone: "muted" }] },
      {
        tokens: [
          { text: "export ", tone: "magenta" },
          { text: "function ", tone: "cyan", italic: true },
          { text: "scanScope", tone: "lime" },
          { text: "(", tone: "plain" },
          { text: "input", tone: "amber", italic: true },
          { text: ": ", tone: "magenta" },
          { text: "string", tone: "cyan", italic: true },
          { text: ") {", tone: "plain" },
        ],
      },
      {
        active: true,
        cursor: true,
        tokens: [
          { text: "  const ", tone: "cyan", italic: true },
          { text: "match ", tone: "plain" },
          { text: "= ", tone: "magenta" },
          { text: "input.startsWith", tone: "lime" },
          { text: "(", tone: "plain" },
          { text: '"#272822"', tone: "straw" },
          { text: ");", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  return ", tone: "magenta" },
          { text: "match ? ", tone: "plain" },
          { text: "true", tone: "violet" },
          { text: " : ", tone: "magenta" },
          { text: "false", tone: "violet" },
          { text: ";", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  base16: {
    file: "schemes/monokai.yaml",
    lines: [
      { tokens: [{ text: "# tinted-theming/schemes · Monokai (Wimer Hazenberg)", tone: "muted" }] },
      {
        tokens: [
          { text: "scheme", tone: "cyan", italic: true },
          { text: ": ", tone: "magenta" },
          { text: '"Monokai"', tone: "straw" },
        ],
      },
      {
        active: true,
        cursor: true,
        tokens: [
          { text: "base00", tone: "amber", italic: true },
          { text: ": ", tone: "magenta" },
          { text: '"272822"', tone: "straw" },
          { text: "  # warm olive charcoal", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "base08", tone: "magenta" },
          { text: ": ", tone: "plain" },
          { text: '"f92672"', tone: "straw" },
          { text: "  # hot magenta", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "base0B", tone: "lime" },
          { text: ": ", tone: "plain" },
          { text: '"a6e22e"', tone: "straw" },
          { text: "  # vivid lime", tone: "muted" },
        ],
      },
    ],
  },
  makefile: {
    file: "Makefile",
    lines: [
      { tokens: [{ text: "# TextCraft Native C++ Incremental Build", tone: "muted" }] },
      {
        tokens: [
          { text: "CC ", tone: "cyan", italic: true },
          { text: ":= ", tone: "magenta" },
          { text: "clang++ -O3 -std=c++23", tone: "straw" },
        ],
      },
      {
        active: true,
        cursor: true,
        tokens: [
          { text: "bench", tone: "lime" },
          { text: ":", tone: "magenta" },
          { text: " tokenizer.o", tone: "amber", italic: true },
        ],
      },
      {
        tokens: [
          { text: "\t./build/textcraft --bench ", tone: "plain" },
          { text: "--cursors=64", tone: "violet" },
        ],
      },
    ],
  },
};

export default function MonokaiScopeLab({ locale = "zh" }: { locale?: MnkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<MnkHueId>("lime");
  const [buffer, setBuffer] = React.useState<BufferId>("tokenizer");
  const [italicTypes, setItalicTypes] = React.useState(true);
  const [showMinimap, setShowMinimap] = React.useState(true);
  const [running, setRunning] = React.useState(false);
  const [logs, setLogs] = React.useState<string[]>([
    "[00:00.12] textcraft: loaded base16-monokai.yaml (warm charcoal #272822 / paper #fafafa)",
    "[00:00.18] scope-index: 6 syntax hues + #75715e comment grammar compiled in 0.41ms",
  ]);

  const runBench = () => {
    setRunning(true);
    window.setTimeout(() => {
      setRunning(false);
      setLogs((prev) => [
        ...prev.slice(-3),
        `[00:00.${String(24 + prev.length * 4).padStart(2, "0")}] bench(${BUFFERS[buffer].file}): accent=${hue}, italic=${String(italicTypes)}, minimap=${String(showMinimap)} -> 0.41ms OK`,
      ]);
    }, 340);
  };

  return (
    <div className={`mnk-root ${mnkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        {/* Header */}
        <div className="mnk-card flex flex-wrap items-center justify-between gap-4 p-4">
          <div className="min-w-0">
            <div className="mnk-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--mnk-accent-text)] uppercase">
              {isZh ? "签名交互场景 · 词法与多光标实验室" : "SIGNATURE LAB · SCOPE & MULTI-CURSOR"}
            </div>
            <h1 className="mnk-display mt-0.5 text-xl font-bold text-[var(--mnk-ink)]">
              {isZh ? "莫诺凯语法光谱与斜体类型试色室" : "Monokai Scope & Italic Types Lab"}
            </h1>
          </div>
          <MnkSpectrumPicker value={hue} onChange={setHue} locale={locale} />
        </div>

        {/* Split Lab */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <MnkTabs
                value={buffer}
                onChange={setBuffer}
                ariaLabel={isZh ? "切换缓冲区文件" : "Switch editor buffer"}
                items={[
                  { id: "tokenizer", label: "tokenizer.ts" },
                  { id: "base16", label: "monokai.yaml" },
                  { id: "makefile", label: "Makefile" },
                ]}
              />
              <MnkButton size="sm" variant="accent" loading={running} onClick={runBench}>
                <MnkIcon icon={Play} size="xs" />
                {isZh ? "运行词法测速" : "Run Scope Bench"}
              </MnkButton>
            </div>

            <MnkEditorWindow
              file={BUFFERS[buffer].file}
              lines={BUFFERS[buffer].lines}
              showMinimap={showMinimap}
              italicTypes={italicTypes}
              statusLeft={`BUFFER: ${BUFFERS[buffer].file}`}
              statusRight={italicTypes ? "IBM PLEX ITALIC: ON" : "ITALIC: OFF"}
            />

            {/* Benchmark Console */}
            <div className="mnk-card space-y-2.5 p-4">
              <div className="flex items-center justify-between">
                <span className="mnk-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--mnk-lime-text)]">
                  <MnkIcon icon={Terminal} size="xs" />
                  {isZh ? "原生词法基准日志" : "Native Tokenizer Bench Log"}
                </span>
                <MnkBadge tone="lime">0.41ms AVG</MnkBadge>
              </div>
              <div className="mnk-mono space-y-1 overflow-x-auto rounded-[var(--mnk-radius-ctrl)] border border-[var(--mnk-border)] bg-[var(--mnk-bg-deep)] p-3 text-[11px] leading-relaxed text-[var(--mnk-ink-sub)]">
                {logs.map((line, i) => (
                  <div key={i} className="whitespace-nowrap">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Controls & Scope Legend */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="mnk-card divide-y divide-[var(--mnk-border-faint)] px-4 py-2">
              <MnkToggle
                checked={italicTypes}
                onChange={setItalicTypes}
                label={isZh ? "启用斜体类型与参数" : "Italic Storage Types & Params"}
                description={
                  isZh
                    ? "仅应用于英文等宽代码中的 cyan/amber 词法，中文说明保持端正无衬线。"
                    : "Applies strictly to Latin monospace cyan/amber tokens; prose stays upright."
                }
              />
              <MnkToggle
                checked={showMinimap}
                onChange={setShowMinimap}
                label={isZh ? "显示右侧代码迷你地图" : "Show Code Density Minimap"}
                description={
                  isZh
                    ? "在宽屏编辑器右侧渲染语法色彩密度缩略图，紧凑屏自动折叠保留代码宽度。"
                    : "Renders right-edge syntax density bars on wide viewports and collapses gracefully on narrow screens."
                }
              />
            </div>

            <div className="mnk-card space-y-3 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--mnk-amber-text)]">
                <MnkIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "经典五色语法语义映射" : "Canonical 5-Hue Scope Legend"}</span>
              </div>
              <div className="mnk-mono space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--mnk-lime-text)]">entity.name.function</span>
                  <span className="text-[var(--mnk-ink-muted)]">#A6E22E / #436606</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--mnk-magenta-text)]">keyword.control</span>
                  <span className="text-[var(--mnk-ink-muted)]">#FF8AB3 / #B0124B</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="italic text-[var(--mnk-cyan-text)]">storage.type</span>
                  <span className="text-[var(--mnk-ink-muted)]">#66D9EF / #0B677A</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="italic text-[var(--mnk-amber-text)]">variable.parameter</span>
                  <span className="text-[var(--mnk-ink-muted)]">#FFAD47 / #8C4500</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--mnk-straw-text)]">string.quoted</span>
                  <span className="text-[var(--mnk-ink-muted)]">#E6DB74 / #6E5504</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
