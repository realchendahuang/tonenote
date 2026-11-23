import { Play, Radio, Terminal } from "lucide-react";
import * as React from "react";
import {
  GvxBadge,
  GvxButton,
  GvxGroovePicker,
  GvxIcon,
  GvxTabs,
  GvxTapeBuffer,
  gvxGrooveClass,
  type GvxCodeLine,
  type GvxGrooveId,
  type GvxLocale,
} from "../primitives";

type BufferLang = "rust" | "vimscript" | "shell";
type VimMode = "NORMAL" | "INSERT" | "VISUAL" | "COMMAND";

const BUFFERS: Record<BufferLang, { file: string; lines: GvxCodeLine[] }> = {
  rust: {
    file: "src/tape_mixer.rs",
    lines: [
      { tokens: [{ text: "// GrooveTape · Analog Warmth Palette Kernel", tone: "muted" }] },
      {
        tokens: [
          { text: "pub struct ", tone: "red" },
          { text: "TapeDeck", tone: "yellow" },
          { text: " {", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "    pub contrast: ", tone: "plain" },
          { text: "&'static str", tone: "yellow" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "    pub warmth_k: ", tone: "plain" },
          { text: "u16", tone: "purple" },
          { text: ",", tone: "muted" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
      {
        tokens: [
          { text: "pub fn ", tone: "red" },
          { text: "calibrate", tone: "aqua" },
          { text: "(deck: &", tone: "plain" },
          { text: "TapeDeck", tone: "yellow" },
          { text: ") -> ", tone: "plain" },
          { text: "bool", tone: "purple" },
          { text: " {", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "    deck.warmth_k >= ", tone: "plain" },
          { text: "2700", tone: "purple" },
          { text: " && deck.contrast == ", tone: "plain" },
          { text: '"medium"', tone: "olive" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  vimscript: {
    file: "~/.vimrc.gruvbox",
    lines: [
      { tokens: [{ text: '" 1970s Retro Groove Vim Configuration', tone: "muted" }] },
      {
        tokens: [
          { text: "set ", tone: "red" },
          { text: "termguicolors", tone: "blue" },
        ],
      },
      {
        tokens: [
          { text: "let ", tone: "red" },
          { text: "g:gruvbox_contrast_dark ", tone: "blue" },
          { text: "= ", tone: "muted" },
          { text: "'medium'", tone: "olive" },
        ],
      },
      {
        tokens: [
          { text: "let ", tone: "red" },
          { text: "g:gruvbox_italic ", tone: "blue" },
          { text: "= ", tone: "muted" },
          { text: "1", tone: "purple" },
        ],
      },
      {
        tokens: [
          { text: "colorscheme ", tone: "yellow" },
          { text: "gruvbox", tone: "orange" },
        ],
      },
    ],
  },
  shell: {
    file: "scripts/apply-groove.sh",
    lines: [
      { tokens: [{ text: "#!/usr/bin/env bash", tone: "muted" }] },
      {
        tokens: [
          { text: "export ", tone: "red" },
          { text: "GVX_BG", tone: "blue" },
          { text: '="#282828"', tone: "olive" },
          { text: "  # Charcoal Earth BG0", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "export ", tone: "red" },
          { text: "GVX_LIGHT", tone: "blue" },
          { text: '="#fbf1c7"', tone: "olive" },
          { text: " # Warm Newsprint", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "echo ", tone: "aqua" },
          { text: '"[OK] GrooveTape palette synced across tmux & nvim"', tone: "yellow" },
        ],
      },
    ],
  },
};

export default function GruvboxRetroContent({ locale = "zh" }: { locale?: GvxLocale }) {
  const isZh = locale === "zh";
  const [groove, setGroove] = React.useState<GvxGrooveId>("orange");
  const [lang, setLang] = React.useState<BufferLang>("rust");
  const [vimMode, setVimMode] = React.useState<VimMode>("NORMAL");
  const [diagLog, setDiagLog] = React.useState<string[]>([
    "[00:01] :GruvboxCheck -> dark #282828 / light #fbf1c7 verified",
    "[00:02] AA contrast audit -> all 14 semantic pairs >= 4.56:1",
  ]);

  const current = BUFFERS[lang];

  const runCheck = () => {
    const stamp = `00:0${diagLog.length + 1}`;
    setDiagLog((prev) => [
      ...prev.slice(-4),
      `[${stamp}] :GruvboxCheck --lang=${lang} --accent=${groove} --mode=${vimMode} => OK (0 errors)`,
    ]);
  };

  return (
    <div className={`gvx-root ${gvxGrooveClass(groove)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-10">
        <header className="gvx-card mb-6 flex flex-wrap items-center justify-between gap-3 p-4">
          <GvxTabs<BufferLang>
            value={lang}
            onChange={setLang}
            options={[
              { value: "rust", label: "RUST" },
              { value: "vimscript", label: "VIMSCRIPT" },
              { value: "shell", label: "BASH" },
            ]}
          />
          <GvxGroovePicker value={groove} onChange={setGroove} locale={locale} />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="gvx-mono text-[10px] font-bold uppercase text-[var(--gvx-ink-muted)]">
                {isZh ? "切换 VIM 状态条:" : "VIM MODE:"}
              </span>
              {(["NORMAL", "INSERT", "VISUAL", "COMMAND"] as const).map((m) => (
                <GvxButton
                  key={m}
                  size="sm"
                  variant={vimMode === m ? "accent" : "surface"}
                  onClick={() => setVimMode(m)}
                >
                  {m}
                </GvxButton>
              ))}
            </div>

            <GvxTapeBuffer
              filename={current.file}
              vimMode={vimMode}
              badge={`GROOVE · ${groove.toUpperCase()}`}
              lines={current.lines}
              footerText={`${lang} · fira-code · 4px hardware deck`}
            />
          </div>

          <aside className="min-w-0 space-y-4 lg:col-span-5">
            <div className="gvx-card p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <GvxBadge tone="accent">
                  <GvxIcon icon={Terminal} size="xs" />
                  <span>:GRUVBOXCHECK</span>
                </GvxBadge>
                <GvxButton size="sm" variant="olive" onClick={runCheck}>
                  <GvxIcon icon={Play} size="xs" />
                  <span>{isZh ? "运行语法校验" : "Run Check"}</span>
                </GvxButton>
              </div>
              <div
                style={{
                  backgroundColor: "var(--gvx-bg-recess)",
                  borderColor: "var(--gvx-border)",
                  borderRadius: "var(--gvx-radius-ctrl)",
                }}
                className="gvx-mono max-h-56 space-y-2 overflow-y-auto border p-3 text-[11px] leading-relaxed"
              >
                {diagLog.map((line, i) => (
                  <div key={i} className="text-[var(--gvx-ink-sub)]">
                    <span className="text-[var(--gvx-olive-text)]">› </span>
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <div className="gvx-deck p-4">
              <div className="gvx-mono mb-2 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase text-[var(--gvx-yellow-text)]">
                <GvxIcon icon={Radio} size="xs" />
                <span>{isZh ? "语法色槽对照" : "SYNTAX CHANNEL MAP"}</span>
              </div>
              <div className="gvx-mono grid grid-cols-2 gap-2 text-[11px]">
                <div className="text-[var(--gvx-red-text)]">fn / let → Red</div>
                <div className="text-[var(--gvx-yellow-text)]">Struct → Mustard</div>
                <div className="text-[var(--gvx-olive-text)]">&quot;string&quot; → Olive</div>
                <div className="text-[var(--gvx-aqua-text)]">macro() → Aqua</div>
                <div className="text-[var(--gvx-purple-text)]">2700u16 → Purple</div>
                <div className="text-[var(--gvx-orange-text)]">accent → Orange</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
