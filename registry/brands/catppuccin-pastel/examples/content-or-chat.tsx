import {
  Check,
  Code2,
  Coffee,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  CtpAccentPicker,
  CtpBadge,
  CtpButton,
  CtpCodeWindow,
  CtpIcon,
  CtpTabs,
  CtpToggle,
  ctpAccentClass,
  type CtpAccentId,
  type CtpCodeLine,
  type CtpLocale,
} from "../primitives";

type PlaygroundFileId = "neovim" | "starship" | "tmux";

interface ShellLogEntry {
  id: string;
  cmd: string;
  output: { zh: string; en: string };
  tone: "green" | "sapphire" | "peach";
}

function buildBufferLines(
  file: PlaygroundFileId,
  accent: CtpAccentId,
  softContrast: boolean,
  powerlinePills: boolean
): CtpCodeLine[] {
  if (file === "neovim") {
    return [
      { tokens: [{ text: "-- ~/.config/nvim/lua/theme.lua", tone: "muted" }] },
      {
        tokens: [
          { text: "require", tone: "sapphire" },
          { text: "(", tone: "plain" },
          { text: '"lattebox"', tone: "green" },
          { text: ").", tone: "plain" },
          { text: "setup", tone: "sapphire" },
          { text: "({", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  accent", tone: "lavender" },
          { text: " = ", tone: "muted" },
          { text: `"${accent}"`, tone: "accent" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  soft_contrast", tone: "lavender" },
          { text: " = ", tone: "muted" },
          { text: String(softContrast), tone: "peach" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  statusline_pills", tone: "lavender" },
          { text: " = ", tone: "muted" },
          { text: String(powerlinePills), tone: "peach" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  integrations", tone: "lavender" },
          { text: " = { ", tone: "plain" },
          { text: "treesitter", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: "true", tone: "peach" },
          { text: ", ", tone: "muted" },
          { text: "gitsigns", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: "true", tone: "peach" },
          { text: " },", tone: "plain" },
        ],
      },
      { tokens: [{ text: "})", tone: "plain" }] },
    ];
  }

  if (file === "starship") {
    return [
      { tokens: [{ text: "# ~/.config/starship.toml", tone: "muted" }] },
      {
        tokens: [
          { text: "format", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          {
            text: powerlinePills
              ? '"$directory$git_branch$nodejs$character"'
              : '"$directory $git_branch $character"',
            tone: "green",
          },
        ],
      },
      { tokens: [{ text: "[character]", tone: "mauve" }] },
      {
        tokens: [
          { text: "success_symbol", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: `"[❯](bold ${accent})"`, tone: "accent" },
        ],
      },
      {
        tokens: [
          { text: "error_symbol", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: '"[❯](bold red)"', tone: "peach" },
        ],
      },
      {
        tokens: [
          { text: "contrast_mode", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: softContrast ? '"velvet"' : '"crisp"', tone: "green" },
        ],
      },
    ];
  }

  return [
    { tokens: [{ text: "# ~/.tmux.conf · LatteBox Dev statusline", tone: "muted" }] },
    {
      tokens: [
        { text: "set ", tone: "mauve" },
        { text: "-g @catppuccin_flavor ", tone: "sapphire" },
        { text: "'mocha'", tone: "green" },
      ],
    },
    {
      tokens: [
        { text: "set ", tone: "mauve" },
        { text: "-g @lattebox_accent ", tone: "sapphire" },
        { text: `'${accent}'`, tone: "accent" },
      ],
    },
    {
      tokens: [
        { text: "set ", tone: "mauve" },
        { text: "-g @lattebox_status_shape ", tone: "sapphire" },
        { text: powerlinePills ? "'rounded-pills'" : "'flat-tabs'", tone: "peach" },
      ],
    },
    {
      tokens: [
        { text: "set ", tone: "mauve" },
        { text: "-g @lattebox_dim_inactive ", tone: "sapphire" },
        { text: softContrast ? "'on'" : "'off'", tone: "green" },
      ],
    },
  ];
}

export default function CatppuccinPastelPlayground({ locale = "zh" }: { locale?: CtpLocale }) {
  const isZh = locale === "zh";

  const [accent, setAccent] = React.useState<CtpAccentId>("mauve");
  const [activeFile, setActiveFile] = React.useState<PlaygroundFileId>("neovim");
  const [showLineNumbers, setShowLineNumbers] = React.useState(true);
  const [softContrast, setSoftContrast] = React.useState(true);
  const [powerlinePills, setPowerlinePills] = React.useState(true);
  const [logs, setLogs] = React.useState<ShellLogEntry[]>([
    {
      id: "init-1",
      cmd: "lattebox doctor --contrast aa",
      output: {
        zh: "✓ Mocha (#1e1e2e) 与 Latte (#eff1f5) 全部文本对比度 >= 4.8:1",
        en: "✓ Mocha (#1e1e2e) & Latte (#eff1f5) text tokens verified >= 4.8:1 AA",
      },
      tone: "green",
    },
  ]);

  const filename =
    activeFile === "neovim"
      ? "~/.config/nvim/lua/theme.lua"
      : activeFile === "starship"
        ? "~/.config/starship.toml"
        : "~/.tmux.conf";

  const lines = buildBufferLines(activeFile, accent, softContrast, powerlinePills);

  const runCommand = (kind: "apply" | "doctor" | "diff") => {
    const id = `${kind}-${Date.now()}`;
    if (kind === "apply") {
      setLogs((prev) => [
        ...prev.slice(-3),
        {
          id,
          cmd: `lattebox apply --file ${activeFile} --accent ${accent}`,
          output: {
            zh: `✓ 已将 ${accent.toUpperCase()} 柔绒主色写入 ${filename}`,
            en: `✓ Applied ${accent.toUpperCase()} pastel accent to ${filename}`,
          },
          tone: "green",
        },
      ]);
      return;
    }
    if (kind === "diff") {
      setLogs((prev) => [
        ...prev.slice(-3),
        {
          id,
          cmd: `git diff --stat ${filename}`,
          output: {
            zh: `1 file changed, 3 insertions(+), 1 deletion(-) · ${powerlinePills ? "rounded-pills" : "flat-tabs"}`,
            en: `1 file changed, 3 insertions(+), 1 deletion(-) · ${powerlinePills ? "rounded-pills" : "flat-tabs"}`,
          },
          tone: "peach",
        },
      ]);
      return;
    }
    setLogs((prev) => [
      ...prev.slice(-3),
      {
        id,
        cmd: "lattebox doctor --fonts",
        output: {
          zh: "✓ JetBrains Mono 连字就绪 · 10px 卡片圆角一致",
          en: "✓ JetBrains Mono ligatures ready · 10px soft card geometry verified",
        },
        tone: "sapphire",
      },
    ]);
  };

  return (
    <div className={`ctp-root ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Playground Header */}
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <CtpBadge tone="accent">
                <CtpIcon icon={Code2} size="xs" />
                <span>{isZh ? "暖彩代码与终端调色室" : "COZY CODE & SHELL PLAYGROUND"}</span>
              </CtpBadge>
              <CtpBadge tone="sapphire">
                <CtpIcon icon={Coffee} size="xs" />
                <span>{accent.toUpperCase()} FLAVOR</span>
              </CtpBadge>
            </div>
            <h1 className="ctp-display text-2xl font-bold text-[var(--ctp-ink)] sm:text-3xl">
              {isZh
                ? "实时点文件缓冲窗与终端命令行试色台"
                : "Live Dotfile Buffer & Interactive Shell Preview"}
            </h1>
          </div>

          <CtpAccentPicker value={accent} onChange={setAccent} locale={locale} />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Live Code Buffer + Interactive Shell Session (7 cols) */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <CtpTabs
                value={activeFile}
                onChange={setActiveFile}
                options={[
                  { value: "neovim", label: "theme.lua" },
                  { value: "starship", label: "starship.toml" },
                  { value: "tmux", label: "tmux.conf" },
                ]}
              />
              <span className="ctp-mono text-[11px] text-[var(--ctp-ink-muted)]">
                {softContrast
                  ? isZh
                    ? "柔光护眼模式"
                    : "VELVET CONTRAST"
                  : isZh
                    ? "清晰高对比模式"
                    : "CRISP CONTRAST"}
              </span>
            </div>

            <CtpCodeWindow
              filename={filename}
              badge={`BUFFER · ${accent.toUpperCase()}`}
              lines={lines}
              showLineNumbers={showLineNumbers}
              footer={
                <div className="ctp-mono flex flex-wrap items-center justify-between gap-2 text-[10px]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      style={{
                        backgroundColor: powerlinePills
                          ? "var(--ctp-accent-fill)"
                          : "var(--ctp-bg-surface1)",
                        color: powerlinePills ? "var(--ctp-on-accent)" : "var(--ctp-accent-text)",
                        borderRadius: powerlinePills ? "999px" : "4px",
                      }}
                      className="px-2 py-0.5 font-semibold"
                    >
                      NORMAL
                    </span>
                    <span
                      style={{
                        backgroundColor: "var(--ctp-bg-surface1)",
                        color: "var(--ctp-sapphire-text)",
                        borderRadius: powerlinePills ? "999px" : "4px",
                      }}
                      className="px-2 py-0.5"
                    >
                      ~/dotfiles
                    </span>
                  </div>
                  <span className="text-[var(--ctp-ink-muted)]">Ln 3, Col 18</span>
                </div>
              }
            />

            {/* Cozy Interactive Shell Session */}
            <section
              style={{
                borderColor: "var(--ctp-rule-strong)",
                backgroundColor: "var(--ctp-bg-crust)",
                borderRadius: "var(--ctp-radius-card)",
              }}
              className="min-w-0 overflow-hidden border p-4"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="ctp-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ctp-ink)]">
                  <CtpIcon icon={Terminal} size="xs" className="text-[var(--ctp-accent-text)]" />
                  <span>{isZh ? "交互式暖彩终端输出" : "COZY SHELL SESSION"}</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <CtpButton size="sm" variant="accent" onClick={() => runCommand("apply")}>
                    <CtpIcon icon={Play} size="xs" />
                    <span>apply</span>
                  </CtpButton>
                  <CtpButton size="sm" variant="surface" onClick={() => runCommand("diff")}>
                    <span>diff</span>
                  </CtpButton>
                  <CtpButton size="sm" variant="surface" onClick={() => runCommand("doctor")}>
                    <span>doctor</span>
                  </CtpButton>
                </div>
              </div>

              <div className="ctp-mono space-y-2.5 text-xs">
                {logs.map((entry) => (
                  <div key={entry.id} className="ctp-toast-settle space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-[var(--ctp-sapphire-text)]">~/dev</span>
                      <span className="font-bold text-[var(--ctp-accent-text)]">❯</span>
                      <span className="text-[var(--ctp-ink)]">{entry.cmd}</span>
                    </div>
                    <div
                      style={{
                        color:
                          entry.tone === "green"
                            ? "var(--ctp-green-text)"
                            : entry.tone === "peach"
                              ? "var(--ctp-peach-text)"
                              : "var(--ctp-sapphire-text)",
                      }}
                      className="pl-4 text-[11px]"
                    >
                      {isZh ? entry.output.zh : entry.output.en}
                    </div>
                  </div>
                ))}

                <div className="flex items-center gap-1.5 pt-1 text-[var(--ctp-ink-muted)]">
                  <span className="font-semibold text-[var(--ctp-sapphire-text)]">~/dev</span>
                  <span className="font-bold text-[var(--ctp-accent-text)]">❯</span>
                  <span
                    style={{ backgroundColor: "var(--ctp-accent)" }}
                    className="ctp-cursor-blink inline-block h-3.5 w-2 rounded-[2px]"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right: Cozy Appearance Controls (5 cols) */}
          <aside className="ctp-card min-w-0 space-y-5 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <CtpIcon
                  icon={SlidersHorizontal}
                  size="sm"
                  className="text-[var(--ctp-accent-text)]"
                />
                <h2 className="ctp-display text-base font-bold text-[var(--ctp-ink)]">
                  {isZh ? "调色室外观参数" : "Workbench Controls"}
                </h2>
              </div>
              <CtpButton
                size="sm"
                variant="outline"
                onClick={() => {
                  setAccent("mauve");
                  setShowLineNumbers(true);
                  setSoftContrast(true);
                  setPowerlinePills(true);
                }}
              >
                <CtpIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置" : "Reset"}</span>
              </CtpButton>
            </div>

            <div style={{ borderColor: "var(--ctp-rule)" }} className="divide-y border-t pt-2">
              {[
                {
                  title: isZh ? "显示编辑器行号槽" : "Show Line Number Gutter",
                  desc: isZh
                    ? "以 Subtext0 柔和灰展示对齐等宽行号。"
                    : "Renders tabular Subtext0 line indices beside code lines.",
                  checked: showLineNumbers,
                  onChange: setShowLineNumbers,
                },
                {
                  title: isZh ? "柔和护眼非活跃窗压暗" : "Soft Velvet Inactive Dimming",
                  desc: isZh
                    ? "降低次要面板视觉权重，避免夜间多窗口刺眼。"
                    : "Softly dims inactive split panes during late-night sessions.",
                  checked: softContrast,
                  onChange: setSoftContrast,
                },
                {
                  title: isZh ? "状态栏使用圆角胶囊样式" : "Rounded Pill Statusline Segments",
                  desc: isZh
                    ? "以圆润胶囊呈现 NORMAL 模式与当前工作目录。"
                    : "Renders mode badges and workspace paths as soft pills.",
                  checked: powerlinePills,
                  onChange: setPowerlinePills,
                },
              ].map((ctrl) => (
                <div
                  key={ctrl.title}
                  style={{ borderColor: "var(--ctp-rule-faint)" }}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[var(--ctp-ink)]">{ctrl.title}</div>
                    <div className="mt-0.5 text-xs text-[var(--ctp-ink-muted)]">{ctrl.desc}</div>
                  </div>
                  <CtpToggle
                    checked={ctrl.checked}
                    onChange={ctrl.onChange}
                    ariaLabel={ctrl.title}
                  />
                </div>
              ))}
            </div>

            <div
              style={{
                borderColor: "var(--ctp-accent)",
                backgroundColor: "var(--ctp-accent-soft)",
                borderRadius: "var(--ctp-radius-ctrl)",
              }}
              className="border p-4 text-xs"
            >
              <div className="ctp-mono inline-flex items-center gap-1.5 font-semibold text-[var(--ctp-accent-text)]">
                <CtpIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "语义语法配色映射" : "SEMANTIC SYNTAX MAPPING"}</span>
              </div>
              <div className="ctp-mono mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[var(--ctp-mauve-text)]">
                  <CtpIcon icon={Check} size="xs" />
                  <span>Keywords · Mauve</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--ctp-green-text)]">
                  <CtpIcon icon={Check} size="xs" />
                  <span>Strings · Green</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--ctp-sapphire-text)]">
                  <CtpIcon icon={Check} size="xs" />
                  <span>Functions · Sapphire</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--ctp-peach-text)]">
                  <CtpIcon icon={Check} size="xs" />
                  <span>Numbers · Peach</span>
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
