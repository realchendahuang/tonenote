import { Command, GitBranch, Search } from "lucide-react";
import * as React from "react";
import {
  OdkBadge,
  OdkHuePicker,
  OdkIcon,
  OdkInput,
  OdkTabs,
  OdkToggle,
  OdkWorkbenchPane,
  odkHueClass,
  type OdkCodeLine,
  type OdkHueId,
  type OdkLocale,
} from "../primitives";

type BufferId = "editor" | "base16" | "diff";

const BUFFERS: Record<BufferId, { filename: string; lang: string; lines: OdkCodeLine[] }> = {
  editor: {
    filename: "editor.tsx",
    lang: "TypeScript JSX",
    lines: [
      {
        tokens: [{ text: "// One Dark Pro · 6-Hue Semantic Syntax", tone: "muted", italic: true }],
      },
      {
        git: "added",
        tokens: [
          { text: "export ", tone: "lavender", italic: true },
          { text: "interface ", tone: "lavender", italic: true },
          { text: "PaletteSlot ", tone: "gold" },
          { text: "{", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  scope", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "string", tone: "gold" },
          { text: "; hex", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "string", tone: "gold" },
          { text: ";", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
      {
        active: true,
        cursor: true,
        git: "modified",
        tokens: [
          { text: "export const ", tone: "lavender", italic: true },
          { text: "resolveToken ", tone: "sky" },
          { text: "= (", tone: "plain" },
          { text: "id", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "string", tone: "gold" },
          { text: ") => ", tone: "cyan" },
          { text: '"#61AFEF"', tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
    ],
  },
  base16: {
    filename: "base16-onedark.yaml",
    lang: "Base16 YAML",
    lines: [
      {
        tokens: [{ text: "# tinted-theming/schemes (MIT) · OneDark", tone: "muted", italic: true }],
      },
      {
        tokens: [
          { text: "base00", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: '"282c34"', tone: "sage" },
          { text: " # Editor Slate", tone: "muted", italic: true },
        ],
      },
      {
        git: "modified",
        active: true,
        cursor: true,
        tokens: [
          { text: "base05", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: '"abb2bf"', tone: "sage" },
          { text: " # Chalk Foreground", tone: "muted", italic: true },
        ],
      },
      {
        git: "added",
        tokens: [
          { text: "base08", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: '"e06c75"', tone: "sage" },
          { text: " # One Coral", tone: "muted", italic: true },
        ],
      },
      {
        git: "added",
        tokens: [
          { text: "base0B", tone: "sage" },
          { text: ": ", tone: "cyan" },
          { text: '"98c379"', tone: "sage" },
          { text: " # One Sage", tone: "muted", italic: true },
        ],
      },
      {
        tokens: [
          { text: "base0D", tone: "sky" },
          { text: ": ", tone: "cyan" },
          { text: '"61afef"', tone: "sage" },
          { text: " # One Sky", tone: "muted", italic: true },
        ],
      },
      {
        tokens: [
          { text: "base0E", tone: "lavender" },
          { text: ": ", tone: "cyan" },
          { text: '"c678dd"', tone: "sage" },
          { text: " # One Lavender", tone: "muted", italic: true },
        ],
      },
    ],
  },
  diff: {
    filename: "git-diff.patch",
    lang: "Unified Diff",
    lines: [
      {
        tokens: [{ text: "@@ -12,4 +12,5 @@ one-dark-ui/styles/ui-variables.less", tone: "cyan" }],
      },
      {
        git: "deleted",
        tokens: [
          { text: "- @text-color-subtle: ", tone: "coral" },
          { text: "#5c6370;", tone: "coral" },
          { text: " // 2.70:1 AA fail", tone: "muted", italic: true },
        ],
      },
      {
        git: "added",
        active: true,
        cursor: true,
        tokens: [
          { text: "+ @text-color-subtle: ", tone: "sage" },
          { text: "#abb2bf;", tone: "sage" },
          { text: " // 6.57:1 WCAG AA pass", tone: "muted", italic: true },
        ],
      },
      {
        git: "modified",
        tokens: [
          { text: "~ @accent-tab-top: ", tone: "gold" },
          { text: "2px solid #61afef;", tone: "sky" },
        ],
      },
    ],
  },
};

const PALETTE_COMMANDS = [
  {
    id: "toggle-italics",
    cmd: "One Dark Pro: Toggle Italic Keywords",
    key: "⌘⇧I",
    action: "italics",
  },
  { id: "toggle-tree", cmd: "Tree View: Toggle Sidebar Explorer", key: "⌘\\", action: "tree" },
  { id: "open-base16", cmd: "Base16: Inspect base16-onedark.yaml", key: "⌘P", action: "base16" },
  { id: "open-diff", cmd: "Git Diff: Review AA Contrast Patch", key: "⌘⇧G", action: "diff" },
  {
    id: "hue-lavender",
    cmd: "ProtonLab: Switch Accent to Lavender",
    key: "⌥L",
    action: "lavender",
  },
];

export default function OneDarkSyntaxDiffLab({ locale = "zh" }: { locale?: OdkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<OdkHueId>("sky");
  const [bufferId, setBufferId] = React.useState<BufferId>("editor");
  const [enableItalics, setEnableItalics] = React.useState(true);
  const [showTree, setShowTree] = React.useState(true);
  const [paletteFilter, setPaletteFilter] = React.useState("");
  const [lastExecuted, setLastExecuted] = React.useState<string>("");

  const currentBuffer = BUFFERS[bufferId];

  const matchingCommands = PALETTE_COMMANDS.filter((item) =>
    item.cmd.toLowerCase().includes(paletteFilter.trim().toLowerCase())
  );

  const runPaletteCmd = (cmd: (typeof PALETTE_COMMANDS)[number]) => {
    setLastExecuted(cmd.cmd);
    if (cmd.action === "italics") setEnableItalics((prev) => !prev);
    if (cmd.action === "tree") setShowTree((prev) => !prev);
    if (cmd.action === "base16") setBufferId("base16");
    if (cmd.action === "diff") setBufferId("diff");
    if (cmd.action === "lavender") setHue((prev) => (prev === "lavender" ? "sky" : "lavender"));
  };

  return (
    <div className={`odk-root ${odkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--odk-border)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <OdkBadge tone="lavender">ONE DARK PRO · GIT DIFF &amp; ⌘⇧P PALETTE</OdkBadge>
            <h1 className="odk-display text-2xl font-bold text-[var(--odk-ink)]">
              {isZh ? "One Dark 语法与 Git Diff 实验室" : "One Dark Syntax & Git Diff Lab"}
            </h1>
          </div>
          <OdkHuePicker value={hue} onChange={setHue} locale={locale} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Columns: Switchable Multi-Buffer IDE Pane */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <OdkTabs
                value={bufferId}
                onChange={setBufferId}
                ariaLabel={isZh ? "代码缓冲区切换" : "Switch code buffer"}
                items={[
                  { id: "editor", label: "editor.tsx" },
                  { id: "base16", label: "base16-onedark.yaml" },
                  { id: "diff", label: "git-diff.patch" },
                ]}
              />
              <OdkBadge tone="sage">
                <OdkIcon icon={GitBranch} size="xs" />
                +3 ~2 -1
              </OdkBadge>
            </div>

            <OdkWorkbenchPane
              filename={currentBuffer.filename}
              secondaryTab={bufferId === "editor" ? "git-diff.patch" : "editor.tsx"}
              language={currentBuffer.lang}
              lines={currentBuffer.lines}
              enableItalics={enableItalics}
              showTree={showTree}
            />

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <OdkToggle
                checked={enableItalics}
                onChange={setEnableItalics}
                label={isZh ? "One Dark Pro 斜体语法" : "One Dark Pro Italics"}
                hint={isZh ? "切换注释与关键词真斜体" : "Toggle true italic keywords & comments"}
              />
              <OdkToggle
                checked={showTree}
                onChange={setShowTree}
                label={isZh ? "Tree-View 文件目录栏" : "Tree-View File Sidebar"}
                hint={isZh ? "宽屏展示 Git 变更着色" : "Shows Git-colored project files"}
              />
            </div>
          </div>

          {/* Right 5 Columns: Interactive ⌘⇧P Command Palette & 6-Hue Scope Legend */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="odk-card odk-palette-drop space-y-3 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="odk-mono flex items-center gap-1.5 text-xs font-bold text-[var(--odk-ink)]">
                  <OdkIcon icon={Command} size="sm" className="text-[var(--odk-accent-text)]" />
                  {isZh ? "⌘⇧P 命令面板" : "⌘⇧P Command Palette"}
                </span>
                <OdkBadge tone="muted">{matchingCommands.length} cmds</OdkBadge>
              </div>

              <OdkInput
                placeholder={
                  isZh
                    ? "输入关键词过滤命令（如 italic / diff）..."
                    : "Filter commands (e.g. italic, diff)..."
                }
                value={paletteFilter}
                onChange={(e) => setPaletteFilter(e.target.value)}
              />

              <div className="divide-y divide-[var(--odk-border-faint)] overflow-hidden rounded-[4px] border border-[var(--odk-border)]">
                {matchingCommands.length === 0 ? (
                  <div className="flex items-center gap-2 bg-[var(--odk-bg-deep)] p-3 text-xs text-[var(--odk-ink-muted)]">
                    <OdkIcon icon={Search} size="xs" />
                    <span>{isZh ? "无匹配命令" : "No matching commands"}</span>
                  </div>
                ) : (
                  matchingCommands.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => runPaletteCmd(item)}
                      className="odk-transition flex w-full cursor-pointer items-center justify-between gap-2 bg-[var(--odk-bg-deep)] px-3 py-2 text-left text-xs hover:bg-[var(--odk-bg-active)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--odk-accent)]"
                    >
                      <span className="truncate font-medium text-[var(--odk-ink)]">{item.cmd}</span>
                      <span className="odk-mono shrink-0 rounded-[3px] border border-[var(--odk-border)] bg-[var(--odk-bg-surface)] px-1.5 py-0.5 text-[10px] text-[var(--odk-ink-muted)]">
                        {item.key}
                      </span>
                    </button>
                  ))
                )}
              </div>

              {lastExecuted ? (
                <div className="odk-mono rounded-[4px] bg-[var(--odk-accent-soft)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--odk-accent-text)]">
                  ✓ {lastExecuted}
                </div>
              ) : null}
            </div>

            <div className="odk-card space-y-2.5 p-4">
              <div className="odk-mono text-xs font-bold text-[var(--odk-ink)]">
                {isZh ? "One Dark 六色词法映射" : "One Dark 6-Hue Scope Map"}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <OdkBadge tone="sky">Functions · Sky</OdkBadge>
                <OdkBadge tone="lavender">Keywords · Lavender</OdkBadge>
                <OdkBadge tone="sage">Strings · Sage</OdkBadge>
                <OdkBadge tone="coral">Tags &amp; Vars · Coral</OdkBadge>
                <OdkBadge tone="gold">Types · Gold</OdkBadge>
                <OdkBadge tone="cyan">Operators · Cyan</OdkBadge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
