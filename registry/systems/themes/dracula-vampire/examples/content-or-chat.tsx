import { Play, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  DrcAccentPicker,
  DrcBadge,
  DrcButton,
  DrcIcon,
  DrcSyntaxWindow,
  DrcTabs,
  DrcToggle,
  drcAccentClass,
  type DrcAccentId,
  type DrcCodeLine,
  type DrcLocale,
} from "../primitives";

type SpecLang = "typescript" | "rust" | "css";

const SPEC_BUFFERS: Record<SpecLang, { file: string; suite: string; lines: DrcCodeLine[] }> = {
  typescript: {
    file: "src/synth/oscillator.ts",
    suite: "vitest src/synth/oscillator.test.ts",
    lines: [
      {
        tokens: [{ text: "// Polyphonic WebAudio voice allocator", tone: "muted", italic: true }],
      },
      {
        tokens: [
          { text: "export interface ", tone: "pink" },
          { text: "VoicePatch", tone: "cyan", italic: true },
          { text: " {", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  waveform: ", tone: "plain" },
          { text: '"sawtooth"', tone: "yellow" },
          { text: " | ", tone: "pink" },
          { text: '"triangle"', tone: "yellow" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        highlight: true,
        tokens: [
          { text: "  cutoffHz: ", tone: "plain" },
          { text: "2400", tone: "purple" },
          { text: ";  ", tone: "plain" },
          { text: "// 24dB low-pass ladder", tone: "muted", italic: true },
        ],
      },
      {
        tokens: [
          { text: "  detuneCents: ", tone: "plain" },
          { text: "7.5", tone: "purple" },
          { text: ";", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  rust: {
    file: "crates/midi/src/router.rs",
    suite: "cargo test -p midi-router",
    lines: [
      {
        tokens: [
          { text: "// Zero-allocation MIDI event dispatch loop", tone: "muted", italic: true },
        ],
      },
      {
        tokens: [
          { text: "pub fn ", tone: "pink" },
          { text: "dispatch_note", tone: "green" },
          { text: "(", tone: "plain" },
          { text: "ch", tone: "orange", italic: true },
          { text: ": ", tone: "pink" },
          { text: "u8", tone: "cyan", italic: true },
          { text: ", ", tone: "plain" },
          { text: "vel", tone: "orange", italic: true },
          { text: ": ", tone: "pink" },
          { text: "f32", tone: "cyan", italic: true },
          { text: ") -> ", tone: "pink" },
          { text: "bool", tone: "cyan", italic: true },
          { text: " {", tone: "plain" },
        ],
      },
      {
        highlight: true,
        tokens: [
          { text: "    let ", tone: "pink" },
          { text: "gain ", tone: "plain" },
          { text: "= ", tone: "pink" },
          { text: "(vel / 127.0).clamp(", tone: "plain" },
          { text: "0.0", tone: "purple" },
          { text: ", ", tone: "plain" },
          { text: "1.0", tone: "purple" },
          { text: ");", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "    ch < ", tone: "plain" },
          { text: "16", tone: "purple" },
          { text: " && gain > ", tone: "pink" },
          { text: "0.01", tone: "purple" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  css: {
    file: "themes/nocturne.css",
    suite: "stylelint themes/nocturne.css",
    lines: [
      {
        tokens: [
          { text: "/* Dracula Dark + Alucard Ivory Tokens */", tone: "muted", italic: true },
        ],
      },
      {
        tokens: [
          { text: ".theme-midnight ", tone: "green" },
          { text: "{", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  --surface-bg", tone: "cyan" },
          { text: ": ", tone: "pink" },
          { text: "#282a36", tone: "purple" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        highlight: true,
        tokens: [
          { text: "  --accent-purple", tone: "cyan" },
          { text: ": ", tone: "pink" },
          { text: "#bd93f9", tone: "purple" },
          { text: ";  --accent-pink: ", tone: "plain" },
          { text: "#ff79c6", tone: "pink" },
          { text: ";", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
};

export default function DraculaVampireContent({ locale = "zh" }: { locale?: DrcLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<DrcAccentId>("purple");
  const [lang, setLang] = React.useState<SpecLang>("typescript");
  const [highlightLine, setHighlightLine] = React.useState(true);
  const [italicComments, setItalicComments] = React.useState(true);
  const [logs, setLogs] = React.useState<string[]>([
    "✓ src/synth/oscillator.test.ts (6 tests) — 11ms",
    "✓ crates/midi/src/router.rs — 4 passed, 0 failed",
  ]);

  const current = SPEC_BUFFERS[lang];
  const lines = current.lines.map((l) => ({
    ...l,
    highlight: highlightLine ? l.highlight : false,
    tokens: l.tokens.map((t) => ({
      ...t,
      italic: italicComments ? t.italic : false,
    })),
  }));

  const runSuite = () => {
    const ms = lang === "rust" ? 6 : lang === "typescript" ? 12 : 4;
    setLogs((prev) => [
      ...prev.slice(-4),
      `✓ ${current.suite} [--accent=${accent}] -> PASS (${ms}ms)`,
    ]);
  };

  return (
    <div className={`drc-root ${drcAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        <header className="drc-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="min-w-0">
            <div className="drc-mono flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.12em] text-[var(--drc-accent-text)] uppercase">
              <DrcIcon icon={Sparkles} size="xs" />
              <span>NOCTURNE SYNTAX PLAYGROUND</span>
            </div>
            <h1 className="drc-display mt-1 text-2xl font-bold text-[var(--drc-ink)]">
              {isZh ? "哥特合成语法演练场与测试终端" : "Gothic-Synth Code Playground & Runner"}
            </h1>
          </div>
          <DrcAccentPicker value={accent} onChange={setAccent} locale={locale} />
        </header>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <DrcTabs<SpecLang>
            value={lang}
            onChange={setLang}
            options={[
              { value: "typescript", label: "TypeScript" },
              { value: "rust", label: "Rust" },
              { value: "css", label: "CSS Tokens" },
            ]}
          />
          <DrcButton size="sm" variant="accent" onClick={runSuite}>
            <DrcIcon icon={Play} size="xs" />
            <span>{isZh ? "运行当前缓冲区测试" : "Run Buffer Suite"}</span>
          </DrcButton>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <DrcSyntaxWindow
              filename={current.file}
              badge={lang.toUpperCase()}
              lines={lines}
              footer={
                <div className="drc-mono flex items-center justify-between text-[10.5px] text-[var(--drc-ink-muted)]">
                  <span>UTF-8 · Fira Code · #44475A Line Highlight</span>
                  <span className="text-[var(--drc-green-text)]">READY</span>
                </div>
              }
            />
          </div>

          <aside className="min-w-0 space-y-4 lg:col-span-5">
            <div className="drc-card space-y-3 p-5">
              <h2 className="drc-display text-base font-bold text-[var(--drc-ink)]">
                {isZh ? "编辑器渲染开关" : "Editor Rendering Toggles"}
              </h2>
              <div className="divide-y divide-[var(--drc-border-faint)]">
                {[
                  {
                    checked: highlightLine,
                    onChange: setHighlightLine,
                    label: isZh ? "当前行选区高亮 (#44475A)" : "Current Line Highlight (#44475A)",
                  },
                  {
                    checked: italicComments,
                    onChange: setItalicComments,
                    label: isZh ? "斜体注释与参数类型" : "Italic Comments & Type Annotations",
                  },
                ].map((opt) => (
                  <div key={opt.label} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="text-xs font-medium text-[var(--drc-ink)]">{opt.label}</span>
                    <DrcToggle
                      checked={opt.checked}
                      onChange={opt.onChange}
                      ariaLabel={opt.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="drc-surface space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="drc-mono flex items-center gap-1.5 text-xs font-semibold text-[var(--drc-cyan-text)]">
                  <DrcIcon icon={Terminal} size="xs" />
                  <span>{isZh ? "测试运行输出" : "TEST RUNNER OUTPUT"}</span>
                </span>
                <DrcBadge tone="green">{logs.length} RUNS</DrcBadge>
              </div>
              <div className="drc-mono space-y-1.5 rounded-[6px] border border-[var(--drc-border)] bg-[var(--drc-bg-deep)] p-3 text-[11px] leading-relaxed">
                {logs.map((entry, idx) => (
                  <div key={idx} className="text-[var(--drc-green-text)]">
                    {entry}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
