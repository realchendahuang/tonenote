import {
  Check,
  Command,
  GitBranch,
  GitCommitHorizontal,
  Minus,
  Plus,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  OdkBadge,
  OdkButton,
  OdkCommandPalette,
  OdkHuePicker,
  OdkIcon,
  OdkInput,
  OdkToggle,
  odkHueClass,
  type OdkHueId,
  type OdkLocale,
  type OdkPaletteCommand,
  type OdkSyntaxTone,
} from "../primitives";

type DiffFileId = "tab-bar" | "ui-vars" | "palette" | "keymap";

interface DiffLine {
  oldNo?: number;
  newNo?: number;
  kind: "context" | "added" | "deleted" | "hunk";
  tokens: Array<{ text: string; tone?: OdkSyntaxTone; italic?: boolean }>;
}

interface DiffFileSpec {
  id: DiffFileId;
  path: string;
  status: "M" | "A";
  additions: number;
  deletions: number;
  lines: DiffLine[];
}

const DIFF_FILES: Record<DiffFileId, DiffFileSpec> = {
  "tab-bar": {
    id: "tab-bar",
    path: "src/tab-bar.tsx",
    status: "M",
    additions: 4,
    deletions: 2,
    lines: [
      {
        kind: "hunk",
        tokens: [
          { text: "@@ -34,6 +34,8 @@ export function renderActiveTab(tab: TabItem)", tone: "cyan" },
        ],
      },
      {
        oldNo: 34,
        newNo: 34,
        kind: "context",
        tokens: [
          { text: "  const ", tone: "lavender", italic: true },
          { text: "isModified ", tone: "coral" },
          { text: "= tab.buffer.isModified();", tone: "plain" },
        ],
      },
      {
        oldNo: 35,
        kind: "deleted",
        tokens: [
          { text: "- const borderTop = ", tone: "coral" },
          { text: '"1px solid transparent"', tone: "coral" },
          { text: ";", tone: "coral" },
        ],
      },
      {
        oldNo: 36,
        kind: "deleted",
        tokens: [
          { text: "- const dotTone = ", tone: "coral" },
          { text: '"#5c6370"', tone: "coral" },
          { text: "; // dim fallback", tone: "muted", italic: true },
        ],
      },
      {
        newNo: 35,
        kind: "added",
        tokens: [
          { text: "+ const borderTop = ", tone: "sage" },
          { text: '"2px solid var(--odk-accent)"', tone: "sage" },
          { text: ";", tone: "sage" },
        ],
      },
      {
        newNo: 36,
        kind: "added",
        tokens: [
          { text: "+ const dotTone = isModified ? ", tone: "sage" },
          { text: '"#61afef"', tone: "sky" },
          { text: ' : "transparent";', tone: "sage" },
        ],
      },
      {
        newNo: 37,
        kind: "added",
        tokens: [
          { text: "+ return ", tone: "lavender", italic: true },
          { text: "createTabNode", tone: "sky" },
          { text: "({ borderTop, dotTone, title: tab.name });", tone: "plain" },
        ],
      },
    ],
  },
  "ui-vars": {
    id: "ui-vars",
    path: "styles/ui-variables.less",
    status: "M",
    additions: 3,
    deletions: 1,
    lines: [
      {
        kind: "hunk",
        tokens: [{ text: "@@ -14,4 +14,6 @@ One Dark Slate Elevation", tone: "cyan" }],
      },
      {
        oldNo: 14,
        newNo: 14,
        kind: "context",
        tokens: [
          { text: "@base-background-color", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "#282c34;", tone: "sage" },
        ],
      },
      {
        oldNo: 15,
        kind: "deleted",
        tokens: [{ text: "- @pane-item-background-color: #252930;", tone: "coral" }],
      },
      {
        newNo: 15,
        kind: "added",
        tokens: [{ text: "+ @pane-item-background-color: #21252b;", tone: "sage" }],
      },
      {
        newNo: 16,
        kind: "added",
        tokens: [{ text: "+ @active-line-background-color: #3e4451;", tone: "sage" }],
      },
    ],
  },
  palette: {
    id: "palette",
    path: "lib/command-palette.ts",
    status: "A",
    additions: 5,
    deletions: 0,
    lines: [
      {
        kind: "hunk",
        tokens: [{ text: "@@ -0,0 +1,5 @@ Fuzzy Command Matcher", tone: "cyan" }],
      },
      {
        newNo: 1,
        kind: "added",
        tokens: [
          { text: "+ export function ", tone: "lavender", italic: true },
          { text: "rankCommands", tone: "sky" },
          { text: "(query: ", tone: "plain" },
          { text: "string", tone: "gold" },
          { text: ", items: ", tone: "plain" },
          { text: "Cmd[]", tone: "gold" },
          { text: ") {", tone: "plain" },
        ],
      },
      {
        newNo: 2,
        kind: "added",
        tokens: [{ text: "+   const needle = query.trim().toLowerCase();", tone: "sage" }],
      },
      {
        newNo: 3,
        kind: "added",
        tokens: [
          { text: "+   return items.filter((c) => c.name.includes(needle));", tone: "sage" },
        ],
      },
      {
        newNo: 4,
        kind: "added",
        tokens: [{ text: "+ }", tone: "plain" }],
      },
    ],
  },
  keymap: {
    id: "keymap",
    path: "config/keymap.cson",
    status: "M",
    additions: 2,
    deletions: 1,
    lines: [
      {
        kind: "hunk",
        tokens: [{ text: "@@ -4,3 +4,4 @@ Command Palette Keybinding", tone: "cyan" }],
      },
      {
        oldNo: 4,
        kind: "deleted",
        tokens: [{ text: "-   'cmd-p': 'fuzzy-finder:toggle-file-finder'", tone: "coral" }],
      },
      {
        newNo: 4,
        kind: "added",
        tokens: [{ text: "+   'cmd-shift-p': 'command-palette:toggle'", tone: "sage" }],
      },
      {
        newNo: 5,
        kind: "added",
        tokens: [{ text: "+   'cmd-\\\\': 'tree-view:toggle'", tone: "sage" }],
      },
    ],
  },
};

const SYNTAX_TONE_COLOR: Record<OdkSyntaxTone, string> = {
  plain: "var(--odk-ink)",
  sky: "var(--odk-sky-text)",
  coral: "var(--odk-coral-text)",
  sage: "var(--odk-sage-text)",
  lavender: "var(--odk-lavender-text)",
  gold: "var(--odk-gold-text)",
  cyan: "var(--odk-cyan-text)",
  muted: "var(--odk-ink-muted)",
  accent: "var(--odk-accent-text)",
};

interface CommitEntry {
  sha: string;
  branch: string;
  message: string;
  time: string;
}

export default function OneDarkGitDiffPane({ locale = "zh" }: { locale?: OdkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<OdkHueId>("sky");
  const [activeFile, setActiveFile] = React.useState<DiffFileId>("tab-bar");
  const [stagedIds, setStagedIds] = React.useState<DiffFileId[]>(["ui-vars"]);
  const [branch, setBranch] = React.useState<"main" | "feat/git-gutter" | "fix/tab-bar">("main");
  const [commitMsg, setCommitMsg] = React.useState("feat(tabs): draw 2px sky active indicator");
  const [commitErr, setCommitErr] = React.useState("");
  const [enableItalics, setEnableItalics] = React.useState(true);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [commits, setCommits] = React.useState<CommitEntry[]>([
    {
      sha: "8f3a12d",
      branch: "main",
      message: "style(slate): align recessed #21252b sidebar well",
      time: "18m ago",
    },
    {
      sha: "4c9b07e",
      branch: "main",
      message: "feat(palette): add fuzzy shortcut hints for ⌘⇧P",
      time: "2h ago",
    },
  ]);

  const fileList = Object.values(DIFF_FILES);
  const currentDiff = DIFF_FILES[activeFile];
  const isCurrentStaged = stagedIds.includes(activeFile);

  const toggleStage = (id: DiffFileId) => {
    setStagedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const stageAll = () => setStagedIds(fileList.map((f) => f.id));
  const unstageAll = () => setStagedIds([]);

  const handleCommit = (e: React.FormEvent) => {
    e.preventDefault();
    if (stagedIds.length === 0) {
      setCommitErr(
        isZh
          ? "请先暂存至少一个变更文件再提交。"
          : "Stage at least one changed file before committing."
      );
      return;
    }
    if (commitMsg.trim().length < 6) {
      setCommitErr(
        isZh ? "提交说明至少需要 6 个字符。" : "Commit summary must be at least 6 characters."
      );
      return;
    }
    setCommitErr("");
    const shortSha = Math.random().toString(16).slice(2, 9);
    setCommits((prev) => [
      {
        sha: shortSha,
        branch,
        message: commitMsg.trim(),
        time: isZh ? "刚刚" : "just now",
      },
      ...prev.slice(0, 4),
    ]);
    setCommitMsg("");
    setStagedIds([]);
  };

  const PALETTE_CMDS: OdkPaletteCommand[] = [
    { id: "stage-all", category: "Git", label: "Stage All Modified Files", shortcut: "⌘⇧A" },
    { id: "unstage-all", category: "Git", label: "Unstage All Staged Files", shortcut: "⌘⇧U" },
    {
      id: "toggle-italics",
      category: "Syntax",
      label: "Toggle Pro Italic Comments",
      shortcut: "⌥⇧I",
    },
    {
      id: "open-palette-file",
      category: "Diff",
      label: "Inspect lib/command-palette.ts",
      shortcut: "⌘2",
    },
  ];

  return (
    <div className={`odk-root ${odkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1260px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Header */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--odk-border)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <OdkBadge tone="sage">
                <OdkIcon icon={GitBranch} size="xs" />
                {branch}
              </OdkBadge>
              <OdkBadge tone="gold">
                {fileList.length - stagedIds.length} {isZh ? "未暂存" : "Unstaged"}
              </OdkBadge>
              <OdkBadge tone="accent">
                {stagedIds.length} {isZh ? "已暂存" : "Staged"}
              </OdkBadge>
            </div>
            <h1 className="odk-display text-2xl font-bold text-[var(--odk-ink)]">
              {isZh ? "Atom Git 差异检视与提交面板" : "Atom Git Diff & Commit Dock"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <OdkButton size="sm" variant="tray" onClick={() => setPaletteOpen(true)}>
              <OdkIcon icon={Command} size="xs" />
              <span>⌘⇧P</span>
            </OdkButton>
            <OdkHuePicker value={hue} onChange={setHue} locale={locale} />
          </div>
        </header>

        {/* 3-Column Hackable Git Dock: Changed Files (3) + Unified Diff Buffer (6) + Commit Box (3) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 3 Columns: Unstaged / Staged Changed Files */}
          <aside className="min-w-0 space-y-4 lg:col-span-3">
            <div className="odk-card space-y-3 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="odk-mono text-[11px] font-bold text-[var(--odk-ink)] uppercase">
                  {isZh ? "工作区变更" : "Changed Files"}
                </span>
                <button
                  type="button"
                  onClick={stagedIds.length === fileList.length ? unstageAll : stageAll}
                  className="odk-mono cursor-pointer text-[10px] font-semibold text-[var(--odk-accent-text)] hover:underline"
                >
                  {stagedIds.length === fileList.length
                    ? isZh
                      ? "全部取消"
                      : "Unstage All"
                    : isZh
                      ? "全部暂存"
                      : "Stage All"}
                </button>
              </div>

              <ul className="space-y-1">
                {fileList.map((file) => {
                  const staged = stagedIds.includes(file.id);
                  const selected = file.id === activeFile;
                  return (
                    <li
                      key={file.id}
                      style={{
                        borderRadius: "var(--odk-radius-ctrl)",
                        backgroundColor: selected ? "var(--odk-bg-active)" : "transparent",
                        borderColor: selected ? "var(--odk-accent)" : "transparent",
                      }}
                      className="odk-transition flex items-center justify-between gap-1.5 border px-2 py-1.5 hover:bg-[var(--odk-bg-surface)]"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveFile(file.id)}
                        className="odk-mono min-w-0 flex-1 cursor-pointer text-left text-[11px]"
                      >
                        <div className="truncate font-semibold text-[var(--odk-ink)]">
                          {file.path}
                        </div>
                        <div className="flex items-center gap-2 text-[10px]">
                          <span className="text-[var(--odk-sage-text)]">+{file.additions}</span>
                          <span className="text-[var(--odk-coral-text)]">-{file.deletions}</span>
                          <span
                            className={
                              staged
                                ? "font-semibold text-[var(--odk-sage-text)]"
                                : "text-[var(--odk-gold-text)]"
                            }
                          >
                            {staged ? (isZh ? "已暂存" : "staged") : file.status}
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleStage(file.id)}
                        aria-label={staged ? `Unstage ${file.path}` : `Stage ${file.path}`}
                        style={{
                          borderColor: "var(--odk-border-strong)",
                          backgroundColor: staged ? "var(--odk-sage-soft)" : "var(--odk-bg-deep)",
                        }}
                        className="cursor-pointer rounded-[4px] border p-1 text-[var(--odk-ink)] hover:border-[var(--odk-accent)]"
                      >
                        <OdkIcon
                          icon={staged ? Minus : Plus}
                          size="xs"
                          className={
                            staged ? "text-[var(--odk-sage-text)]" : "text-[var(--odk-accent-text)]"
                          }
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <OdkToggle
              checked={enableItalics}
              onChange={setEnableItalics}
              label={isZh ? "斜体关键词与注释" : "Italic Keywords"}
              hint="One Dark Syntax"
            />
          </aside>

          {/* Center 6 Columns: Unified Git Diff Buffer with 3px Gutter Bars */}
          <section className="min-w-0 lg:col-span-6">
            <div
              style={{
                borderRadius: "var(--odk-radius-card)",
                borderColor: "var(--odk-border-strong)",
                backgroundColor: "var(--odk-bg-deep)",
              }}
              className="overflow-hidden border"
            >
              <div
                style={{
                  backgroundColor: "var(--odk-bg-deep)",
                  borderColor: "var(--odk-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b pr-3"
              >
                <span
                  style={{
                    backgroundColor: "var(--odk-bg)",
                    borderTopColor: "var(--odk-accent)",
                    borderRightColor: "var(--odk-border)",
                  }}
                  className="odk-mono border-t-2 border-r px-3.5 py-2 text-xs font-semibold text-[var(--odk-ink)]"
                >
                  {currentDiff.path}
                </span>
                <div className="flex items-center gap-2 py-1.5">
                  <OdkBadge tone="sage">+{currentDiff.additions}</OdkBadge>
                  <OdkBadge tone="coral">-{currentDiff.deletions}</OdkBadge>
                  <OdkButton
                    size="sm"
                    variant={isCurrentStaged ? "outline" : "sage"}
                    onClick={() => toggleStage(currentDiff.id)}
                  >
                    <OdkIcon icon={isCurrentStaged ? Minus : Check} size="xs" />
                    <span>
                      {isCurrentStaged
                        ? isZh
                          ? "取消暂存"
                          : "Unstage File"
                        : isZh
                          ? "暂存此文件"
                          : "Stage File"}
                    </span>
                  </OdkButton>
                </div>
              </div>

              <div style={{ backgroundColor: "var(--odk-bg)" }} className="overflow-x-auto py-3">
                <div className="odk-mono min-w-[380px] text-xs leading-[1.85]">
                  {currentDiff.lines.map((line, idx) => {
                    const rowBg =
                      line.kind === "added"
                        ? "var(--odk-sage-soft)"
                        : line.kind === "deleted"
                          ? "var(--odk-coral-soft)"
                          : line.kind === "hunk"
                            ? "var(--odk-bg-surface)"
                            : "transparent";
                    const gutterBar =
                      line.kind === "added"
                        ? "var(--odk-sage)"
                        : line.kind === "deleted"
                          ? "var(--odk-coral)"
                          : line.kind === "hunk"
                            ? "var(--odk-cyan)"
                            : "transparent";
                    return (
                      <div
                        key={`${currentDiff.id}-${idx}`}
                        style={{ backgroundColor: rowBg }}
                        className="flex items-center px-2.5"
                      >
                        <span
                          style={{ backgroundColor: gutterBar }}
                          className="mr-2 h-4 w-[3px] shrink-0 rounded-[1px]"
                          aria-hidden="true"
                        />
                        <span className="mr-2 w-5 shrink-0 text-right text-[10px] text-[var(--odk-ink-muted)] select-none">
                          {line.oldNo ?? ""}
                        </span>
                        <span className="mr-3 w-5 shrink-0 text-right text-[10px] text-[var(--odk-ink-muted)] select-none">
                          {line.newNo ?? ""}
                        </span>
                        <span className="whitespace-pre">
                          {line.tokens.map((tok, tIdx) => (
                            <span
                              key={`d-${idx}-${tIdx}`}
                              style={{ color: SYNTAX_TONE_COLOR[tok.tone ?? "plain"] }}
                              className={enableItalics && tok.italic ? "italic" : undefined}
                            >
                              {tok.text}
                            </span>
                          ))}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "var(--odk-bg-deep)",
                  borderColor: "var(--odk-border)",
                }}
                className="odk-mono flex flex-wrap items-center justify-between gap-2 border-t px-3.5 py-2 text-[11px] text-[var(--odk-ink-muted)]"
              >
                <span>Unified Diff · UTF-8</span>
                <span className="inline-flex items-center gap-1 text-[var(--odk-accent-text)]">
                  <OdkIcon icon={Sparkles} size="xs" />
                  <span>One Dark Git Gutter</span>
                </span>
              </div>
            </div>
          </section>

          {/* Right 3 Columns: Branch Picker, Commit Form & Commit Log */}
          <aside className="min-w-0 space-y-4 lg:col-span-3">
            <form onSubmit={handleCommit} className="odk-card space-y-3 p-4" noValidate>
              <div className="flex items-center justify-between gap-2">
                <span className="odk-mono inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--odk-ink)] uppercase">
                  <OdkIcon
                    icon={GitCommitHorizontal}
                    size="xs"
                    className="text-[var(--odk-accent-text)]"
                  />
                  <span>{isZh ? "提交变更" : "Commit Dock"}</span>
                </span>
                <select
                  aria-label={isZh ? "切换分支" : "Select Git branch"}
                  value={branch}
                  onChange={(e) =>
                    setBranch(e.target.value as "main" | "feat/git-gutter" | "fix/tab-bar")
                  }
                  style={{
                    borderColor: "var(--odk-border-strong)",
                    backgroundColor: "var(--odk-bg-deep)",
                    color: "var(--odk-ink)",
                    borderRadius: "var(--odk-radius-ctrl)",
                  }}
                  className="odk-mono border px-2 py-1 text-[11px]"
                >
                  <option value="main">main</option>
                  <option value="feat/git-gutter">feat/git-gutter</option>
                  <option value="fix/tab-bar">fix/tab-bar</option>
                </select>
              </div>

              <OdkInput
                label={isZh ? "提交摘要" : "Commit Summary"}
                placeholder="feat(ui): refine gutter markers"
                value={commitMsg}
                onChange={(e) => {
                  setCommitMsg(e.target.value);
                  setCommitErr("");
                }}
                error={commitErr}
              />

              <OdkButton type="submit" variant="accent" size="sm" className="w-full">
                <OdkIcon icon={Check} size="xs" />
                <span>
                  {isZh
                    ? `提交到 ${branch} (${stagedIds.length})`
                    : `Commit to ${branch} (${stagedIds.length})`}
                </span>
              </OdkButton>
            </form>

            {/* Recent Commits Log */}
            <div className="odk-card space-y-2.5 p-4">
              <div className="odk-mono text-[11px] font-bold text-[var(--odk-ink)] uppercase">
                {isZh ? "近期提交记录" : "Recent Commits"}
              </div>
              <ul className="space-y-2">
                {commits.map((entry) => (
                  <li
                    key={entry.sha}
                    style={{
                      borderColor: "var(--odk-border-faint)",
                      backgroundColor: "var(--odk-bg-deep)",
                      borderRadius: "var(--odk-radius-ctrl)",
                    }}
                    className="border p-2.5"
                  >
                    <div className="odk-mono flex items-center justify-between gap-2 text-[10px]">
                      <span className="font-semibold text-[var(--odk-accent-text)]">
                        {entry.sha}
                      </span>
                      <span className="text-[var(--odk-ink-muted)]">{entry.time}</span>
                    </div>
                    <p className="mt-1 text-xs leading-snug text-[var(--odk-ink)]">
                      {entry.message}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <OdkCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        commands={PALETTE_CMDS}
        locale={locale}
        onExecute={(cmd) => {
          if (cmd.id === "stage-all") stageAll();
          if (cmd.id === "unstage-all") unstageAll();
          if (cmd.id === "toggle-italics") setEnableItalics((v) => !v);
          if (cmd.id === "open-palette-file") setActiveFile("palette");
        }}
      />
    </div>
  );
}
