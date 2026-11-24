import {
  ChevronDown,
  ChevronRight,
  Columns2,
  Command,
  FileCode2,
  FolderOpen,
  GitBranch,
  PanelLeft,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";
import {
  OdkBadge,
  OdkButton,
  OdkCommandPalette,
  OdkHuePicker,
  OdkIcon,
  OdkOrbitMark,
  OdkSyntaxSextet,
  odkHueClass,
  type OdkCodeLine,
  type OdkHueId,
  type OdkLocale,
  type OdkPaletteCommand,
  type OdkSyntaxTone,
} from "../primitives";

type EditorFileId = "workspace" | "ui-vars" | "keymap" | "init" | "git-diff";

interface BufferDoc {
  id: EditorFileId;
  name: string;
  folder: "src" | "styles" | "config";
  language: string;
  git?: "M" | "A" | "D";
  dirty?: boolean;
  lines: OdkCodeLine[];
}

const BUFFER_DOCS: Record<EditorFileId, BufferDoc> = {
  workspace: {
    id: "workspace",
    name: "workspace.tsx",
    folder: "src",
    language: "TypeScript JSX",
    git: "M",
    dirty: true,
    lines: [
      {
        tokens: [
          { text: "// src/workspace.tsx · Hackable Editor Buffer", tone: "muted", italic: true },
        ],
      },
      {
        git: "added",
        tokens: [
          { text: "import ", tone: "lavender", italic: true },
          { text: "{ registerCommand, mountPane } ", tone: "plain" },
          { text: "from ", tone: "lavender", italic: true },
          { text: '"proton-core"', tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
      { tokens: [{ text: "", tone: "plain" }] },
      {
        tokens: [
          { text: "export interface ", tone: "lavender", italic: true },
          { text: "EditorSession ", tone: "gold" },
          { text: "{", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  grammar", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "string", tone: "gold" },
          { text: "; softWrap", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "boolean", tone: "gold" },
          { text: "; tabLength", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "number", tone: "gold" },
          { text: ";", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
      { tokens: [{ text: "", tone: "plain" }] },
      {
        git: "modified",
        tokens: [
          { text: "export function ", tone: "lavender", italic: true },
          { text: "activateWorkspace", tone: "sky" },
          { text: "(", tone: "plain" },
          { text: "session", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "EditorSession", tone: "gold" },
          { text: ") {", tone: "plain" },
        ],
      },
      {
        git: "added",
        tokens: [
          { text: "  registerCommand", tone: "sky" },
          { text: "(", tone: "plain" },
          { text: '"command-palette:toggle"', tone: "sage" },
          { text: ", ", tone: "plain" },
          { text: '"cmd-shift-p"', tone: "sage" },
          { text: ");", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  return ", tone: "lavender", italic: true },
          { text: "mountPane", tone: "sky" },
          { text: "({ theme: ", tone: "plain" },
          { text: '"one-dark-ui"', tone: "sage" },
          { text: ", ", tone: "plain" },
          { text: "...session", tone: "coral" },
          { text: " });", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  "ui-vars": {
    id: "ui-vars",
    name: "ui-variables.less",
    folder: "styles",
    language: "Less",
    git: "A",
    lines: [
      {
        tokens: [
          { text: "// styles/ui-variables.less · One Dark UI Chrome", tone: "muted", italic: true },
        ],
      },
      {
        git: "added",
        tokens: [
          { text: "@base-background-color", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "#282c34", tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        git: "added",
        tokens: [
          { text: "@tree-view-background-color", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "#21252b", tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        git: "modified",
        tokens: [
          { text: "@tab-bar-background-color", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "@tree-view-background-color", tone: "gold" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "@tab-border-active", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "2px solid #61afef", tone: "sky" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "@gutter-line-added", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "#98c379", tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "@gutter-line-modified", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "#e5c07b", tone: "gold" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        git: "deleted",
        tokens: [
          { text: "@gutter-line-deleted", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "#e06c75", tone: "coral" },
          { text: ";", tone: "plain" },
        ],
      },
    ],
  },
  keymap: {
    id: "keymap",
    name: "keymap.cson",
    folder: "config",
    language: "CSON",
    lines: [
      {
        tokens: [
          { text: "# ~/.proton/keymap.cson · Hackable Keybindings", tone: "muted", italic: true },
        ],
      },
      { tokens: [{ text: "'atom-workspace':", tone: "gold" }] },
      {
        tokens: [
          { text: "  'cmd-shift-p'", tone: "sage" },
          { text: ": ", tone: "cyan" },
          { text: "'command-palette:toggle'", tone: "sky" },
        ],
      },
      {
        tokens: [
          { text: "  'cmd-\\\\'", tone: "sage" },
          { text: ": ", tone: "cyan" },
          { text: "'tree-view:toggle'", tone: "sky" },
        ],
      },
      {
        tokens: [
          { text: "  'cmd-k right'", tone: "sage" },
          { text: ": ", tone: "cyan" },
          { text: "'pane:split-right-and-copy-active-item'", tone: "sky" },
        ],
      },
      { tokens: [{ text: "'atom-text-editor':", tone: "gold" }] },
      {
        tokens: [
          { text: "  'alt-shift-i'", tone: "sage" },
          { text: ": ", tone: "cyan" },
          { text: "'one-dark-syntax:toggle-italics'", tone: "lavender" },
        ],
      },
    ],
  },
  init: {
    id: "init",
    name: "init.coffee",
    folder: "config",
    language: "CoffeeScript",
    lines: [
      { tokens: [{ text: "# ~/.proton/init.coffee · Startup Hook", tone: "muted", italic: true }] },
      {
        tokens: [
          { text: "atom.commands.add ", tone: "sky" },
          { text: "'atom-workspace'", tone: "sage" },
          { text: ", ", tone: "plain" },
          { text: "'custom:insert-date'", tone: "coral" },
          { text: ", ->", tone: "lavender", italic: true },
        ],
      },
      {
        tokens: [
          { text: "  editor ", tone: "coral" },
          { text: "= ", tone: "cyan" },
          { text: "atom.workspace.getActiveTextEditor", tone: "sky" },
          { text: "()", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  editor?.insertText ", tone: "sky" },
          { text: "new Date().toISOString().slice(0, 10)", tone: "gold" },
        ],
      },
    ],
  },
  "git-diff": {
    id: "git-diff",
    name: "git-diff.ts",
    folder: "src",
    language: "TypeScript",
    git: "M",
    lines: [
      {
        tokens: [
          { text: "// src/git-diff.ts · Gutter Marker Calculation", tone: "muted", italic: true },
        ],
      },
      {
        tokens: [
          { text: "export type ", tone: "lavender", italic: true },
          { text: "HunkState ", tone: "gold" },
          { text: "= ", tone: "cyan" },
          { text: '"added" | "modified" | "deleted"', tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        git: "modified",
        tokens: [
          { text: "export const ", tone: "lavender", italic: true },
          { text: "computeGutterMarks ", tone: "sky" },
          { text: "= (", tone: "plain" },
          { text: "hunks", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "HunkState[]", tone: "gold" },
          { text: ") =>", tone: "cyan" },
        ],
      },
      {
        git: "added",
        tokens: [
          { text: "  hunks.map((", tone: "plain" },
          { text: "state", tone: "coral" },
          { text: ", ", tone: "plain" },
          { text: "line", tone: "coral" },
          { text: ") => ({ line: line + 1, width: ", tone: "plain" },
          { text: "3", tone: "gold" },
          { text: ", state }));", tone: "plain" },
        ],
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

const PALETTE_COMMANDS: OdkPaletteCommand[] = [
  { id: "toggle-tree", category: "Tree View", label: "Toggle Project Sidebar", shortcut: "⌘\\" },
  {
    id: "toggle-italics",
    category: "One Dark",
    label: "Toggle Italic Keywords & Comments",
    shortcut: "⌥⇧I",
  },
  {
    id: "toggle-split",
    category: "Pane",
    label: "Split Editor Right (ui-variables.less)",
    shortcut: "⌘K →",
  },
  { id: "open-keymap", category: "Config", label: "Open ~/.proton/keymap.cson", shortcut: "⌘P" },
  { id: "open-init", category: "Config", label: "Open ~/.proton/init.coffee", shortcut: "⌘⇧O" },
  { id: "hue-sky", category: "Theme", label: "Set Tab Accent → One Sky (#61afef)", shortcut: "⌥1" },
  {
    id: "hue-lavender",
    category: "Theme",
    label: "Set Tab Accent → One Purple (#c678dd)",
    shortcut: "⌥2",
  },
  {
    id: "hue-sage",
    category: "Theme",
    label: "Set Tab Accent → One Sage (#98c379)",
    shortcut: "⌥3",
  },
  {
    id: "hue-coral",
    category: "Theme",
    label: "Set Tab Accent → One Coral (#e06c75)",
    shortcut: "⌥4",
  },
];

export default function OneDarkAtomLanding({ locale = "zh" }: { locale?: OdkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<OdkHueId>("sky");
  const [openTabs, setOpenTabs] = React.useState<EditorFileId[]>([
    "workspace",
    "ui-vars",
    "keymap",
  ]);
  const [activeFile, setActiveFile] = React.useState<EditorFileId>("workspace");
  const [activeLine, setActiveLine] = React.useState<number>(8);
  const [showTree, setShowTree] = React.useState(true);
  const [splitPane, setSplitPane] = React.useState(false);
  const [enableItalics, setEnableItalics] = React.useState(true);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [expandedFolders, setExpandedFolders] = React.useState<Record<string, boolean>>({
    src: true,
    styles: true,
    config: true,
  });
  const [lastCommand, setLastCommand] = React.useState<string>("");

  const currentDoc = BUFFER_DOCS[activeFile];
  const secondaryDoc = activeFile === "ui-vars" ? BUFFER_DOCS.workspace : BUFFER_DOCS["ui-vars"];

  const openFile = (id: EditorFileId) => {
    setOpenTabs((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setActiveFile(id);
    setActiveLine(2);
  };

  const closeTab = (id: EditorFileId, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenTabs((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((item) => item !== id);
      if (activeFile === id) setActiveFile(next[0]);
      return next;
    });
  };

  const toggleFolder = (folder: string) => {
    setExpandedFolders((prev) => ({ ...prev, [folder]: !prev[folder] }));
  };

  const handleExecuteCommand = (cmd: OdkPaletteCommand) => {
    setLastCommand(`${cmd.category}: ${cmd.label}`);
    if (cmd.id === "toggle-tree") setShowTree((v) => !v);
    if (cmd.id === "toggle-italics") setEnableItalics((v) => !v);
    if (cmd.id === "toggle-split") setSplitPane((v) => !v);
    if (cmd.id === "open-keymap") openFile("keymap");
    if (cmd.id === "open-init") openFile("init");
    if (cmd.id === "hue-sky") setHue("sky");
    if (cmd.id === "hue-lavender") setHue("lavender");
    if (cmd.id === "hue-sage") setHue("sage");
    if (cmd.id === "hue-coral") setHue("coral");
  };

  const folderGroups: Array<{ key: "src" | "styles" | "config"; files: BufferDoc[] }> = [
    { key: "src", files: [BUFFER_DOCS.workspace, BUFFER_DOCS["git-diff"]] },
    { key: "styles", files: [BUFFER_DOCS["ui-vars"]] },
    { key: "config", files: [BUFFER_DOCS.keymap, BUFFER_DOCS.init] },
  ];

  return (
    <div className={`odk-root ${odkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      {/* Native Atom Top Application Menubar */}
      <nav
        aria-label={isZh ? "编辑器顶部菜单" : "Editor menu bar"}
        style={{
          backgroundColor: "var(--odk-bg-deep)",
          borderColor: "var(--odk-border)",
        }}
        className="border-b"
      >
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <OdkOrbitMark className="h-7 w-7 shrink-0" />
            <span className="odk-display text-sm font-bold text-[var(--odk-ink)]">ProtonLab</span>
            <div className="hidden items-center gap-1 md:flex">
              {[
                { label: "File", action: () => openFile("workspace") },
                { label: "Edit", action: () => setEnableItalics((v) => !v) },
                { label: "View", action: () => setShowTree((v) => !v) },
                { label: "Packages", action: () => setPaletteOpen(true) },
                { label: "Themes", action: () => setSplitPane((v) => !v) },
              ].map((menu) => (
                <button
                  key={menu.label}
                  type="button"
                  onClick={menu.action}
                  className="odk-transition cursor-pointer rounded-[4px] px-2.5 py-1 text-xs font-medium text-[var(--odk-ink-sub)] hover:bg-[var(--odk-bg-surface)] hover:text-[var(--odk-ink)]"
                >
                  {menu.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              style={{
                borderColor: "var(--odk-border-strong)",
                backgroundColor: "var(--odk-bg-surface)",
                borderRadius: "var(--odk-radius-ctrl)",
              }}
              className="odk-mono odk-transition inline-flex cursor-pointer items-center gap-2 border px-2.5 py-1 text-xs text-[var(--odk-ink)] hover:border-[var(--odk-accent)]"
            >
              <OdkIcon icon={Command} size="xs" className="text-[var(--odk-accent-text)]" />
              <span>{isZh ? "命令面板" : "Command Palette"}</span>
              <span className="rounded-[3px] bg-[var(--odk-bg-deep)] px-1.5 py-0.5 text-[10px] text-[var(--odk-accent-text)]">
                ⌘⇧P
              </span>
            </button>
            <OdkHuePicker value={hue} onChange={setHue} locale={locale} />
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-[1260px] space-y-6 px-4 py-6 sm:px-6 sm:py-7">
        {/* Compact Editor Session Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <OdkBadge tone="accent">ONE DARK UI · SYNTAX</OdkBadge>
              <OdkBadge tone="sage">HACKABLE EDITOR</OdkBadge>
              {lastCommand ? <OdkBadge tone="lavender">✓ {lastCommand}</OdkBadge> : null}
            </div>
            <h1 className="odk-display text-2xl font-extrabold text-[var(--odk-ink)] sm:text-3xl">
              {isZh
                ? "可黑客化文本编辑器 · One Dark 经典工作台"
                : "A Hackable Text Editor · One Dark Workbench"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <OdkButton size="sm" variant="tray" onClick={() => setShowTree((v) => !v)}>
              <OdkIcon icon={PanelLeft} size="xs" />
              <span>{isZh ? "Tree-View 侧栏" : "Tree View"}</span>
            </OdkButton>
            <OdkButton size="sm" variant="tray" onClick={() => setSplitPane((v) => !v)}>
              <OdkIcon icon={Columns2} size="xs" />
              <span>{isZh ? "分屏对照" : "Split Pane"}</span>
            </OdkButton>
            <OdkButton size="sm" variant="tray" onClick={() => setEnableItalics((v) => !v)}>
              <OdkIcon icon={Sparkles} size="xs" />
              <span>
                {enableItalics
                  ? isZh
                    ? "斜体语法：开"
                    : "Italics: On"
                  : isZh
                    ? "斜体语法：关"
                    : "Italics: Off"}
              </span>
            </OdkButton>
          </div>
        </div>

        {/* Centerpiece: Full Interactive Atom IDE Window */}
        <section
          aria-label={isZh ? "Atom 编辑器主视窗" : "Atom IDE Main Window"}
          style={{
            borderRadius: "var(--odk-radius-card)",
            borderColor: "var(--odk-border-strong)",
            backgroundColor: "var(--odk-bg-deep)",
          }}
          className="overflow-hidden border shadow-xl"
        >
          {/* Multi-Tab Bar with 2px Top Accent Indicator */}
          <div
            style={{
              backgroundColor: "var(--odk-bg-deep)",
              borderColor: "var(--odk-border)",
            }}
            className="flex items-center justify-between gap-2 overflow-x-auto border-b pr-3"
          >
            <div className="flex min-w-0 items-center">
              {openTabs.map((tabId) => {
                const doc = BUFFER_DOCS[tabId];
                const isActive = tabId === activeFile;
                return (
                  <div
                    key={tabId}
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={0}
                    onClick={() => {
                      setActiveFile(tabId);
                      setActiveLine(2);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveFile(tabId);
                      }
                    }}
                    style={{
                      backgroundColor: isActive ? "var(--odk-bg)" : "var(--odk-bg-deep)",
                      borderTopColor: isActive ? "var(--odk-accent)" : "transparent",
                      borderRightColor: "var(--odk-border)",
                    }}
                    className="odk-mono odk-transition flex cursor-pointer items-center gap-2 border-t-2 border-r px-3.5 py-2.5 text-xs select-none"
                  >
                    <OdkIcon
                      icon={FileCode2}
                      size="xs"
                      className={
                        isActive ? "text-[var(--odk-accent-text)]" : "text-[var(--odk-ink-muted)]"
                      }
                    />
                    <span
                      className={
                        isActive
                          ? "font-semibold text-[var(--odk-ink)]"
                          : "text-[var(--odk-ink-muted)] hover:text-[var(--odk-ink)]"
                      }
                    >
                      {doc.name}
                    </span>
                    {doc.dirty ? (
                      <span
                        style={{ backgroundColor: "var(--odk-accent)" }}
                        className="h-1.5 w-1.5 rounded-full"
                        title="Unsaved buffer"
                      />
                    ) : null}
                    {openTabs.length > 1 ? (
                      <button
                        type="button"
                        onClick={(e) => closeTab(tabId, e)}
                        aria-label={`Close ${doc.name}`}
                        className="cursor-pointer rounded-[2px] p-0.5 text-[var(--odk-ink-muted)] hover:bg-[var(--odk-bg-surface)] hover:text-[var(--odk-ink)]"
                      >
                        <OdkIcon icon={X} size="xs" />
                      </button>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              style={{
                borderColor: "var(--odk-border)",
                backgroundColor: "var(--odk-bg-surface)",
              }}
              className="odk-mono odk-transition hidden shrink-0 cursor-pointer items-center gap-1 rounded-[3px] border px-2 py-0.5 text-[10px] font-semibold text-[var(--odk-accent-text)] hover:border-[var(--odk-accent)] sm:inline-flex"
            >
              <span>&gt;</span>
              <span>⌘⇧P</span>
            </button>
          </div>

          {/* IDE Body: Collapsible Tree-View Sidebar + Multi-Pane Editor Buffer */}
          <div style={{ backgroundColor: "var(--odk-bg)" }} className="flex min-w-0 items-stretch">
            {showTree ? (
              <aside
                aria-label="Atom Tree View"
                style={{
                  backgroundColor: "var(--odk-bg-deep)",
                  borderColor: "var(--odk-border)",
                }}
                className="hidden w-52 shrink-0 flex-col border-r p-3 md:flex"
              >
                <div className="odk-mono mb-2.5 flex items-center justify-between text-[10px] font-bold tracking-[0.08em] text-[var(--odk-ink-muted)] uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <OdkIcon icon={FolderOpen} size="xs" />
                    <span>proton-editor</span>
                  </span>
                  <span className="text-[var(--odk-gold-text)]">3M</span>
                </div>

                <div className="space-y-2">
                  {folderGroups.map((group) => {
                    const isOpen = expandedFolders[group.key];
                    return (
                      <div key={group.key}>
                        <button
                          type="button"
                          onClick={() => toggleFolder(group.key)}
                          className="odk-mono flex w-full cursor-pointer items-center gap-1 rounded-[4px] px-1.5 py-1 text-[11px] font-semibold text-[var(--odk-ink-sub)] hover:bg-[var(--odk-bg-surface)]"
                        >
                          <OdkIcon icon={isOpen ? ChevronDown : ChevronRight} size="xs" />
                          <span>{group.key}/</span>
                        </button>
                        {isOpen ? (
                          <ul className="mt-0.5 space-y-0.5 pl-3">
                            {group.files.map((file) => {
                              const selected = file.id === activeFile;
                              const nameTone = selected
                                ? "font-semibold text-[var(--odk-ink)]"
                                : file.git === "M"
                                  ? "text-[var(--odk-gold-text)]"
                                  : file.git === "A"
                                    ? "text-[var(--odk-sage-text)]"
                                    : "text-[var(--odk-ink-sub)]";
                              return (
                                <li key={file.id}>
                                  <button
                                    type="button"
                                    onClick={() => openFile(file.id)}
                                    style={{
                                      borderRadius: "var(--odk-radius-ctrl)",
                                      backgroundColor: selected
                                        ? "var(--odk-bg-active)"
                                        : "transparent",
                                    }}
                                    className="odk-mono odk-transition flex w-full cursor-pointer items-center justify-between gap-1 px-2 py-1 text-left text-[11px] hover:bg-[var(--odk-bg-surface)]"
                                  >
                                    <span className={`truncate ${nameTone}`}>{file.name}</span>
                                    {file.git ? (
                                      <span
                                        className={`shrink-0 text-[10px] font-bold ${
                                          file.git === "M"
                                            ? "text-[var(--odk-gold-text)]"
                                            : "text-[var(--odk-sage-text)]"
                                        }`}
                                      >
                                        {file.git}
                                      </span>
                                    ) : null}
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </aside>
            ) : null}

            {/* Primary Editable-Feel Buffer */}
            <div className="grid min-w-0 flex-1 grid-cols-1 divide-y divide-[var(--odk-border)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              <div
                className={`min-w-0 overflow-x-auto py-3 ${splitPane ? "lg:col-span-7" : "lg:col-span-12"}`}
              >
                <div className="odk-mono min-w-[360px] text-xs leading-[1.85]">
                  {currentDoc.lines.map((line, idx) => {
                    const lineNo = idx + 1;
                    const isFocused = lineNo === activeLine;
                    return (
                      <div
                        key={`${currentDoc.id}-${lineNo}`}
                        onClick={() => setActiveLine(lineNo)}
                        style={{
                          backgroundColor: isFocused ? "var(--odk-bg-active)" : "transparent",
                        }}
                        className="flex cursor-pointer items-center px-3 hover:bg-[var(--odk-bg-card)]"
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            backgroundColor:
                              line.git === "added"
                                ? "var(--odk-sage)"
                                : line.git === "modified"
                                  ? "var(--odk-gold)"
                                  : line.git === "deleted"
                                    ? "var(--odk-coral)"
                                    : "transparent",
                          }}
                          className="mr-2.5 h-4 w-[3px] shrink-0 rounded-[1px]"
                        />
                        <span
                          className={`mr-4 w-5 shrink-0 text-right text-[11px] select-none ${
                            isFocused
                              ? "font-semibold text-[var(--odk-ink)]"
                              : "text-[var(--odk-ink-muted)]"
                          }`}
                        >
                          {lineNo}
                        </span>
                        <span className="whitespace-pre">
                          {line.tokens.map((tok, tIdx) => (
                            <span
                              key={`${lineNo}-${tIdx}-${tok.text}`}
                              style={{ color: SYNTAX_TONE_COLOR[tok.tone ?? "plain"] }}
                              className={enableItalics && tok.italic ? "italic" : undefined}
                            >
                              {tok.text}
                            </span>
                          ))}
                          {isFocused ? (
                            <span
                              aria-hidden="true"
                              style={{ backgroundColor: "var(--odk-accent)" }}
                              className="odk-caret-pulse ml-0.5 inline-block h-3.5 w-[2px] align-middle"
                            />
                          ) : null}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Optional Right Split Pane */}
              {splitPane ? (
                <div className="min-w-0 overflow-x-auto bg-[var(--odk-bg)] py-3 lg:col-span-5">
                  <div className="odk-mono mb-2 flex items-center justify-between border-b border-[var(--odk-border-faint)] px-3 pb-2 text-[11px] text-[var(--odk-ink-muted)]">
                    <span className="font-semibold text-[var(--odk-accent-text)]">
                      {secondaryDoc.name}
                    </span>
                    <span>{secondaryDoc.language}</span>
                  </div>
                  <div className="odk-mono min-w-[300px] text-xs leading-[1.8]">
                    {secondaryDoc.lines.map((line, idx) => (
                      <div key={`split-${idx}`} className="flex items-center px-3">
                        <span className="mr-3 w-4 shrink-0 text-right text-[11px] text-[var(--odk-ink-muted)] select-none">
                          {idx + 1}
                        </span>
                        <span className="whitespace-pre">
                          {line.tokens.map((tok, tIdx) => (
                            <span
                              key={`sp-${idx}-${tIdx}`}
                              style={{ color: SYNTAX_TONE_COLOR[tok.tone ?? "plain"] }}
                              className={enableItalics && tok.italic ? "italic" : undefined}
                            >
                              {tok.text}
                            </span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Docked Atom Bottom Status Bar */}
          <footer
            style={{
              backgroundColor: "var(--odk-bg-deep)",
              borderColor: "var(--odk-border)",
            }}
            className="odk-mono flex flex-wrap items-center justify-between gap-2 border-t px-3.5 py-2 text-[11px] text-[var(--odk-ink-muted)]"
          >
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--odk-accent-text)]">
                <OdkIcon icon={GitBranch} size="xs" />
                main*
              </span>
              <span className="text-[var(--odk-sage-text)]">+18</span>
              <span className="text-[var(--odk-coral-text)]">-4</span>
              <span>Ln {activeLine}, Col 24</span>
            </div>
            <div className="flex flex-wrap items-center gap-3.5">
              <span>UTF-8</span>
              <span>LF</span>
              <span className="font-semibold text-[var(--odk-ink)]">{currentDoc.language}</span>
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="cursor-pointer font-semibold text-[var(--odk-accent-text)] hover:underline"
              >
                ⌘⇧P {isZh ? "命令面板" : "Palette"}
              </button>
            </div>
          </footer>
        </section>

        {/* Canonical One Dark 7-Tone Click-to-Copy Syntax Spectrum */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="odk-display text-sm font-bold text-[var(--odk-ink)]">
              {isZh
                ? "One Dark 经典语法光谱（点击复制十六进制色值）"
                : "Canonical One Dark Syntax Spectrum (Click to Copy Hex)"}
            </h2>
            <span className="odk-mono text-[11px] text-[var(--odk-ink-muted)]">
              #282c34 Slate · #fafafa One Light
            </span>
          </div>
          <OdkSyntaxSextet locale={locale} />
        </section>

        {/* Hackable Atom Hooks: Jump Directly into Live Buffers */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              fileId: "init" as EditorFileId,
              file: "~/.proton/init.coffee",
              tone: "lavender" as const,
              title: isZh ? "启动脚本挂钩" : "Startup Script Hook",
              desc: isZh
                ? "在编辑器启动时注册自定义命令、快捷键或项目状态栏指示器。"
                : "Register custom editor commands, macros, and status tiles on boot.",
            },
            {
              fileId: "ui-vars" as EditorFileId,
              file: "styles/ui-variables.less",
              tone: "sky" as const,
              title: isZh ? "Less 样式表热覆盖" : "Live Less Stylesheet",
              desc: isZh
                ? "直接微调标签栏 2px 晴空蓝顶线、Tree-View 缩进与当前行选区。"
                : "Hack tab-bar 2px accent lines, Tree-View rhythm, and gutter markers live.",
            },
            {
              fileId: "keymap" as EditorFileId,
              file: "~/.proton/keymap.cson",
              tone: "sage" as const,
              title: isZh ? "CSON 作用域键位映射" : "Scoped CSON Keymaps",
              desc: isZh
                ? "按 DOM 选择器精确绑定 ⌘⇧P 命令面板、分屏与斜体语法切换。"
                : "Bind shortcuts per selector for ⌘⇧P command palette, panes, and syntax.",
            },
          ].map((hook) => (
            <article
              key={hook.fileId}
              className="odk-card flex min-w-0 flex-col justify-between gap-3 p-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <OdkBadge tone={hook.tone}>{hook.file}</OdkBadge>
                  <OdkIcon icon={Terminal} size="sm" className="text-[var(--odk-ink-muted)]" />
                </div>
                <h3 className="odk-display text-sm font-bold text-[var(--odk-ink)]">
                  {hook.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--odk-ink-sub)]">{hook.desc}</p>
              </div>
              <OdkButton
                size="sm"
                variant={activeFile === hook.fileId ? "accent" : "tray"}
                onClick={() => openFile(hook.fileId)}
              >
                <OdkIcon icon={FileCode2} size="xs" />
                <span>
                  {activeFile === hook.fileId
                    ? isZh
                      ? "当前已在编辑器中打开"
                      : "Active in Editor"
                    : isZh
                      ? "在上方编辑器打开"
                      : "Open in Buffer"}
                </span>
              </OdkButton>
            </article>
          ))}
        </section>
      </div>

      <OdkCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        commands={PALETTE_COMMANDS}
        onExecute={handleExecuteCommand}
        locale={locale}
      />
    </div>
  );
}
