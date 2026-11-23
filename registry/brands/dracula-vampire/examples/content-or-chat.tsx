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

type SpecLang = "typescript" | "python" | "css";

const SPEC_BUFFERS: Record<SpecLang, { file: string; lines: DrcCodeLine[] }> = {
  typescript: {
    file: "src/nocturnePalette.ts",
    lines: [
      {
        tokens: [
          { text: "// Dracula Dark & Alucard High-Contrast Spec", tone: "muted", italic: true },
        ],
      },
      {
        tokens: [
          { text: "export interface ", tone: "pink" },
          { text: "NocturneMode", tone: "cyan", italic: true },
          { text: " {", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  background: ", tone: "plain" },
          { text: "string", tone: "cyan", italic: true },
          { text: ";", tone: "plain" },
        ],
      },
      {
        highlight: true,
        tokens: [
          { text: "  selection: ", tone: "plain" },
          { text: '"#44475a"', tone: "yellow" },
          { text: " | ", tone: "pink" },
          { text: '"#e7e2d3"', tone: "yellow" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  minContrast: ", tone: "plain" },
          { text: "4.5", tone: "purple" },
          { text: ";", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  python: {
    file: "audit/alucard_check.py",
    lines: [
      {
        tokens: [
          {
            text: "# Verify WCAG AA ratios across dark & Alucard light",
            tone: "muted",
            italic: true,
          },
        ],
      },
      {
        tokens: [
          { text: "def ", tone: "pink" },
          { text: "verify_vampire_tokens", tone: "green" },
          { text: "(", tone: "plain" },
          { text: "palette", tone: "orange", italic: true },
          { text: ": ", tone: "pink" },
          { text: "dict", tone: "cyan", italic: true },
          { text: ") -> ", tone: "pink" },
          { text: "bool", tone: "cyan", italic: true },
          { text: ":", tone: "plain" },
        ],
      },
      {
        highlight: true,
        tokens: [
          { text: "    floor ", tone: "plain" },
          { text: "= ", tone: "pink" },
          { text: "4.64  ", tone: "purple" },
          { text: "# lowest dark pair on #44475a", tone: "muted", italic: true },
        ],
      },
      {
        tokens: [
          { text: "    return ", tone: "pink" },
          { text: "all", tone: "cyan" },
          { text: "(r >= floor ", tone: "plain" },
          { text: "for ", tone: "pink" },
          { text: "r ", tone: "plain" },
          { text: "in ", tone: "pink" },
          { text: "palette.values())", tone: "plain" },
        ],
      },
    ],
  },
  css: {
    file: "tokens/dracula.css",
    lines: [
      {
        tokens: [
          { text: "/* Dracula Dark + Alucard Light Tokens */", tone: "muted", italic: true },
        ],
      },
      {
        tokens: [
          { text: ".dark ", tone: "green" },
          { text: "{", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  --drc-bg", tone: "cyan" },
          { text: ": ", tone: "pink" },
          { text: "#282a36", tone: "purple" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        highlight: true,
        tokens: [
          { text: "  --drc-purple", tone: "cyan" },
          { text: ": ", tone: "pink" },
          { text: "#bd93f9", tone: "purple" },
          { text: ";  --drc-pink: ", tone: "plain" },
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
  const [logs, setLogs] = React.useState<string[]>([
    "nocturne-lint: Dark #282A36 + Selection #44475A -> PASS (min 4.64:1)",
    "nocturne-lint: Alucard #FFFBEB + Alabaster #F5F2E8 -> PASS (min 5.23:1)",
  ]);

  const current = SPEC_BUFFERS[lang];
  const lines = highlightLine
    ? current.lines
    : current.lines.map((l) => ({ ...l, highlight: false }));

  const runAudit = () => {
    setLogs((prev) => [
      ...prev.slice(-4),
      `nocturne-lint: ${lang} [${accent.toUpperCase()}] highlight=${String(highlightLine)} -> 0 warnings`,
    ]);
  };

  return (
    <div className={`drc-root ${drcAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-10">
        <header className="drc-card mb-6 flex flex-wrap items-center justify-between gap-3 p-4">
          <DrcTabs<SpecLang>
            value={lang}
            onChange={setLang}
            options={[
              { value: "typescript", label: "TYPESCRIPT" },
              { value: "python", label: "PYTHON" },
              { value: "css", label: "CSS TOKENS" },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3">
            <label className="drc-mono inline-flex items-center gap-2 text-[11px] text-[var(--drc-ink-sub)]">
              <span>{isZh ? "选区行高亮" : "Current Line"}</span>
              <DrcToggle
                checked={highlightLine}
                onChange={setHighlightLine}
                ariaLabel={isZh ? "切换当前行高亮" : "Toggle current line highlight"}
              />
            </label>
            <DrcAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <DrcSyntaxWindow
              filename={current.file}
              badge={`SYNTH · ${accent.toUpperCase()}`}
              lines={lines}
              footer={
                <div className="drc-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--drc-ink-muted)]">
                  <span>UTF-8 · Fira Code · Dracula / Alucard</span>
                  <span className="text-[var(--drc-accent-text)]">AA VERIFIED</span>
                </div>
              }
            />
          </div>

          <aside className="min-w-0 space-y-4 lg:col-span-5">
            <div className="drc-card p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <DrcBadge tone="accent">
                  <DrcIcon icon={Terminal} size="xs" />
                  <span>NOCTURNE LINT</span>
                </DrcBadge>
                <DrcButton size="sm" variant="green" onClick={runAudit}>
                  <DrcIcon icon={Play} size="xs" />
                  <span>{isZh ? "执行对比度巡检" : "Run Audit"}</span>
                </DrcButton>
              </div>
              <div
                style={{
                  backgroundColor: "var(--drc-bg-deep)",
                  borderColor: "var(--drc-border)",
                  borderRadius: "var(--drc-radius-ctrl)",
                }}
                className="drc-mono max-h-56 space-y-2 overflow-y-auto border p-3 text-[11px] leading-relaxed"
              >
                {logs.map((entry, idx) => (
                  <div key={idx} className="text-[var(--drc-ink-sub)]">
                    <span className="text-[var(--drc-green-text)]">✓ </span>
                    {entry}
                  </div>
                ))}
              </div>
            </div>

            <div className="drc-surface p-4">
              <div className="drc-mono mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase text-[var(--drc-pink-text)]">
                <DrcIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "官方语法映射表" : "CANONICAL SYNTAX MAP"}</span>
              </div>
              <div className="drc-mono grid grid-cols-2 gap-2 text-[11px]">
                <div className="text-[var(--drc-pink-text)]">keyword → Pink</div>
                <div className="text-[var(--drc-green-text)]">function → Green</div>
                <div className="text-[var(--drc-cyan-text)] italic">Type → Cyan</div>
                <div className="text-[var(--drc-purple-text)]">const → Purple</div>
                <div className="text-[var(--drc-yellow-text)]">&quot;str&quot; → Yellow</div>
                <div className="text-[var(--drc-orange-text)] italic">param → Orange</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
