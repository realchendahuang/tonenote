import {
  Check,
  Command,
  Copy,
  FileCode2,
  FolderOpen,
  Search,
  Sparkles,
  Terminal,
} from "lucide-react";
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

type EditorTabId = "tokenizer" | "tmtheme" | "engine";

interface GotoSymbolItem {
  id: string;
  symbol: string;
  scope: string;
  tab: EditorTabId;
  line: number;
  tone: "lime" | "magenta" | "cyan" | "amber" | "violet";
}

const GOTO_SYMBOLS: GotoSymbolItem[] = [
  {
    id: "sym1",
    symbol: "@tokenizeLine(src, state)",
    scope: "entity.name.function",
    tab: "tokenizer",
    line: 2,
    tone: "lime",
  },
  {
    id: "sym2",
    symbol: "@MultiCursorSelection",
    scope: "storage.type",
    tab: "tokenizer",
    line: 4,
    tone: "cyan",
  },
  {
    id: "sym3",
    symbol: "@Monokai.tmTheme::comment",
    scope: "comment.line · #75715E",
    tab: "tmtheme",
    line: 3,
    tone: "amber",
  },
  {
    id: "sym4",
    symbol: "@render_minimap_strip()",
    scope: "support.function",
    tab: "engine",
    line: 2,
    tone: "magenta",
  },
  {
    id: "sym5",
    symbol: "@BUFFER_CAPACITY = 4096",
    scope: "constant.numeric",
    tab: "engine",
    line: 5,
    tone: "violet",
  },
];

const SCOPE_SWATCHES = [
  { name: "bg", hex: "#272822", scope: "editor.background", fg: "#f8f8f2" },
  { name: "gutter", hex: "#1e1f1c", scope: "editorGutter.bg", fg: "#f8f8f2" },
  { name: "selection", hex: "#49483e", scope: "editor.selection", fg: "#f8f8f2" },
  { name: "comment", hex: "#75715e", scope: "comment.block", fg: "#f8f8f2" },
  { name: "foreground", hex: "#f8f8f2", scope: "source.text", fg: "#272822" },
  { name: "magenta", hex: "#f92672", scope: "keyword.control", fg: "#ffffff" },
  { name: "lime", hex: "#a6e22e", scope: "entity.name.function", fg: "#1e1f1c" },
  { name: "cyan", hex: "#66d9ef", scope: "storage.type (italic)", fg: "#1e1f1c" },
  { name: "amber", hex: "#fd971f", scope: "variable.parameter", fg: "#1e1f1c" },
  { name: "violet", hex: "#ae81ff", scope: "constant.numeric", fg: "#1e1f1c" },
  { name: "straw", hex: "#e6db74", scope: "string.quoted", fg: "#1e1f1c" },
  { name: "paper", hex: "#fafafa", scope: "monokai.light", fg: "#272822" },
];

const TAB_FILES: Record<EditorTabId, { name: string; folder: string; lang: string }> = {
  tokenizer: { name: "tokenizer.ts", folder: "src/grammar", lang: "TypeScript" },
  tmtheme: { name: "Monokai.tmTheme", folder: "packages/theme", lang: "XML Plist" },
  engine: { name: "minimap.rs", folder: "src/render", lang: "Rust" },
};

export default function MonokaiClassicLanding({ locale = "zh" }: { locale?: MnkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<MnkHueId>("lime");
  const [activeTab, setActiveTab] = React.useState<EditorTabId>("tokenizer");
  const [activeLine, setActiveLine] = React.useState<number>(2);
  const [multiCursor, setMultiCursor] = React.useState<boolean>(true);
  const [showMinimap, setShowMinimap] = React.useState<boolean>(true);
  const [italicTypes, setItalicTypes] = React.useState<boolean>(true);
  const [symbolQuery, setSymbolQuery] = React.useState("");
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null);

  const filteredSymbols = GOTO_SYMBOLS.filter(
    (s) =>
      s.symbol.toLowerCase().includes(symbolQuery.toLowerCase()) ||
      s.scope.toLowerCase().includes(symbolQuery.toLowerCase())
  );

  const buffers: Record<EditorTabId, MnkCodeLine[]> = {
    tokenizer: [
      {
        tokens: [{ text: "// Wimer Hazenberg 2006 · TextMate / Sublime Classic", tone: "muted" }],
      },
      {
        active: activeLine === 2,
        cursor: multiCursor,
        tokens: [
          { text: "export ", tone: "magenta" },
          { text: "function ", tone: "cyan", italic: true },
          { text: "tokenizeLine", tone: "lime" },
          { text: "(", tone: "plain" },
          { text: "src", tone: "amber", italic: true },
          { text: ": ", tone: "plain" },
          { text: "string", tone: "cyan", italic: true },
          { text: ", ", tone: "plain" },
          { text: "state", tone: "amber", italic: true },
          { text: ") {", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  const ", tone: "cyan", italic: true },
          { text: "bg", tone: "plain" },
          { text: " = ", tone: "magenta" },
          { text: '"#272822"', tone: "straw" },
          { text: "; ", tone: "plain" },
          { text: "// olive charcoal canvas", tone: "muted" },
        ],
      },
      {
        active: activeLine === 4,
        cursor: multiCursor,
        tokens: [
          { text: "  const ", tone: "cyan", italic: true },
          { text: "carets", tone: "plain" },
          { text: ": ", tone: "plain" },
          { text: "MultiCursorSelection", tone: "cyan", italic: true },
          { text: " = ", tone: "magenta" },
          { text: "spawnCarets", tone: "lime" },
          { text: "(", tone: "plain" },
          { text: "3", tone: "violet" },
          { text: ");", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  return ", tone: "magenta" },
          { text: "commitTokens", tone: "lime" },
          { text: "(", tone: "plain" },
          { text: "src", tone: "amber", italic: true },
          { text: ", ", tone: "plain" },
          { text: "carets", tone: "plain" },
          { text: ", ", tone: "plain" },
          { text: `"${hue}"`, tone: "accent" },
          { text: ");", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
    tmtheme: [
      { tokens: [{ text: "<!-- Monokai.tmTheme · Classic Scope Rules -->", tone: "muted" }] },
      {
        tokens: [
          { text: "<key>", tone: "magenta" },
          { text: "background", tone: "plain" },
          { text: "</key><string>", tone: "magenta" },
          { text: "#272822", tone: "straw" },
          { text: "</string>", tone: "magenta" },
        ],
      },
      {
        active: activeLine === 3,
        cursor: multiCursor,
        tokens: [
          { text: "<key>", tone: "magenta" },
          { text: "comment", tone: "cyan", italic: true },
          { text: "</key><string>", tone: "magenta" },
          { text: "#75715E", tone: "amber" },
          { text: "</string>", tone: "magenta" },
        ],
      },
      {
        tokens: [
          { text: "<key>", tone: "magenta" },
          { text: "entity.name.function", tone: "lime" },
          { text: "</key><string>", tone: "magenta" },
          { text: "#A6E22E", tone: "straw" },
          { text: "</string>", tone: "magenta" },
        ],
      },
      {
        tokens: [
          { text: "<key>", tone: "magenta" },
          { text: "storage.type", tone: "cyan", italic: true },
          { text: "</key><string>", tone: "magenta" },
          { text: "italic #66D9EF", tone: "straw" },
          { text: "</string>", tone: "magenta" },
        ],
      },
    ],
    engine: [
      { tokens: [{ text: "// Native 120fps Minimap & Buffer Renderer", tone: "muted" }] },
      {
        active: activeLine === 2,
        cursor: multiCursor,
        tokens: [
          { text: "pub fn ", tone: "magenta" },
          { text: "render_minimap_strip", tone: "lime" },
          { text: "(", tone: "plain" },
          { text: "buf", tone: "amber", italic: true },
          { text: ": &", tone: "plain" },
          { text: "RopeSlice", tone: "cyan", italic: true },
          { text: ") -> ", tone: "magenta" },
          { text: "u32", tone: "cyan", italic: true },
          { text: " {", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "    let ", tone: "cyan", italic: true },
          { text: "density", tone: "plain" },
          { text: " = ", tone: "magenta" },
          { text: "buf", tone: "plain" },
          { text: ".sample_hues(", tone: "plain" },
          { text: `"${hue}"`, tone: "accent" },
          { text: ");", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "    let ", tone: "cyan", italic: true },
          { text: "parse_us", tone: "plain" },
          { text: " = ", tone: "magenta" },
          { text: "410", tone: "violet" },
          { text: "; ", tone: "plain" },
          { text: "// 0.41ms zero-GC scan", tone: "muted" },
        ],
      },
      {
        active: activeLine === 5,
        cursor: multiCursor,
        tokens: [
          { text: "    const ", tone: "magenta" },
          { text: "BUFFER_CAPACITY", tone: "violet" },
          { text: ": ", tone: "plain" },
          { text: "usize", tone: "cyan", italic: true },
          { text: " = ", tone: "magenta" },
          { text: "4096", tone: "violet" },
          { text: ";", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  };

  const handleCopyHex = (hex: string) => {
    setCopiedHex(hex);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(hex);
    }
    window.setTimeout(() => setCopiedHex(null), 1300);
  };

  const jumpToSymbol = (item: GotoSymbolItem) => {
    setActiveTab(item.tab);
    setActiveLine(item.line);
  };

  return (
    <div className={`mnk-root ${mnkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      {/* 1. Sublime-Style Native Menu & Spectrum Bar */}
      <nav className="border-b border-[var(--mnk-border)] bg-[var(--mnk-bg-deep)]">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <MnkBracketMark className="h-7 w-7 shrink-0" />
            <div className="flex items-center gap-2">
              <span className="mnk-display text-sm font-bold text-[var(--mnk-ink)]">
                {isZh ? "织码工坊 · TextCraft" : "TextCraft · Monokai '06"}
              </span>
              <span className="mnk-mono hidden items-center gap-3 text-[11px] text-[var(--mnk-ink-muted)] md:inline-flex">
                <span>File</span>
                <span>Edit</span>
                <span className="text-[var(--mnk-accent-text)]">Selection</span>
                <span>Goto</span>
                <span>Tools</span>
              </span>
            </div>
          </div>

          <MnkSpectrumPicker value={hue} onChange={setHue} locale={locale} />
        </div>
      </nav>

      <div className="mx-auto max-w-[1220px] space-y-8 px-4 py-7 sm:px-8 sm:py-9">
        {/* 2. Compact Editorial Header + Multi-Cursor Controls */}
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <MnkBadge tone="lime">TEXTMATE &amp; SUBLIME · 2006</MnkBadge>
              <MnkBadge tone="cyan">#272822 OLIVE CHARCOAL</MnkBadge>
            </div>
            <h1 className="mnk-display text-[clamp(1.85rem,4vw,2.9rem)] leading-[1.08] font-bold text-[var(--mnk-ink)]">
              {isZh
                ? "暖橄榄炭黑与斜体电光青：极速多光标编辑器经典美学"
                : "Warm olive charcoal and italic electric cyan — the classic multi-cursor editor"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <MnkButton
              size="sm"
              variant={multiCursor ? "accent" : "outline"}
              onClick={() => setMultiCursor((v) => !v)}
            >
              <MnkIcon icon={Sparkles} size="xs" />
              <span>
                {multiCursor
                  ? isZh
                    ? "多光标: 开"
                    : "Multi-Cursor: ON"
                  : isZh
                    ? "多光标: 关"
                    : "Multi-Cursor: OFF"}
              </span>
            </MnkButton>
            <MnkButton
              size="sm"
              variant={italicTypes ? "tray" : "outline"}
              onClick={() => setItalicTypes((v) => !v)}
            >
              <span>
                {italicTypes
                  ? isZh
                    ? "斜体类型: 开"
                    : "Italic Types: ON"
                  : isZh
                    ? "斜体类型: 关"
                    : "Italic Types: OFF"}
              </span>
            </MnkButton>
            <MnkButton
              size="sm"
              variant={showMinimap ? "tray" : "outline"}
              onClick={() => setShowMinimap((v) => !v)}
            >
              <span>
                {showMinimap
                  ? isZh
                    ? "迷你地图: 开"
                    : "Minimap: ON"
                  : isZh
                    ? "迷你地图: 关"
                    : "Minimap: OFF"}
              </span>
            </MnkButton>
          </div>
        </header>

        {/* 3. Authentic Sublime Text 3-Pane IDE Frame + Interactive ⌘R Goto Symbol */}
        <section className="mnk-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Sidebar: Folders + Open Files */}
            <aside className="flex min-w-0 flex-col justify-between border-b border-[var(--mnk-border)] bg-[var(--mnk-bg-deep)] p-4 lg:col-span-3 lg:border-r lg:border-b-0">
              <div className="space-y-4">
                <div>
                  <div className="mnk-mono mb-2 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.12em] text-[var(--mnk-ink-muted)] uppercase">
                    <MnkIcon icon={FolderOpen} size="xs" />
                    <span>OPEN FILES</span>
                  </div>
                  <div className="space-y-1">
                    {(Object.keys(TAB_FILES) as EditorTabId[]).map((tabId) => {
                      const active = activeTab === tabId;
                      return (
                        <button
                          key={tabId}
                          type="button"
                          onClick={() => setActiveTab(tabId)}
                          className={[
                            "mnk-mono flex w-full cursor-pointer items-center justify-between rounded-[4px] px-2.5 py-1.5 text-left text-xs transition-colors",
                            active
                              ? "bg-[var(--mnk-bg-active)] font-semibold text-[var(--mnk-ink)]"
                              : "text-[var(--mnk-ink-sub)] hover:bg-[var(--mnk-bg-surface)]",
                          ].join(" ")}
                        >
                          <span className="flex min-w-0 items-center gap-2 truncate">
                            <MnkIcon
                              icon={FileCode2}
                              size="xs"
                              className={
                                active
                                  ? "text-[var(--mnk-accent-text)]"
                                  : "text-[var(--mnk-ink-muted)]"
                              }
                            />
                            <span className="truncate">{TAB_FILES[tabId].name}</span>
                          </span>
                          {active ? (
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--mnk-accent)]" />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live ⌘R Goto Symbol Overlay */}
                <div className="space-y-2 border-t border-[var(--mnk-border)] pt-3">
                  <div className="mnk-mono flex items-center justify-between text-[10px] font-bold tracking-[0.1em] text-[var(--mnk-amber-text)] uppercase">
                    <span className="inline-flex items-center gap-1">
                      <MnkIcon icon={Command} size="xs" />
                      <span>GOTO SYMBOL</span>
                    </span>
                    <kbd className="rounded-[3px] border border-[var(--mnk-border)] px-1.5 py-0.5 text-[9.5px] text-[var(--mnk-ink-muted)]">
                      ⌘R
                    </kbd>
                  </div>
                  <div className="relative">
                    <Search
                      size={13}
                      className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--mnk-ink-muted)]"
                    />
                    <input
                      type="text"
                      value={symbolQuery}
                      onChange={(e) => setSymbolQuery(e.target.value)}
                      aria-label={isZh ? "模糊检索代码符号" : "Fuzzy filter symbols"}
                      placeholder={isZh ? "@ 检索符号..." : "@ filter symbol..."}
                      className="mnk-mono w-full rounded-[4px] border border-[var(--mnk-border)] bg-[var(--mnk-bg-card)] py-1.5 pr-2.5 pl-7 text-xs text-[var(--mnk-ink)] placeholder:text-[var(--mnk-ink-muted)] focus:border-[var(--mnk-accent)] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    {filteredSymbols.map((sym) => (
                      <button
                        key={sym.id}
                        type="button"
                        onClick={() => jumpToSymbol(sym)}
                        className={[
                          "mnk-mono flex w-full cursor-pointer flex-col rounded-[4px] border px-2.5 py-1.5 text-left text-[11px] transition-colors",
                          activeTab === sym.tab && activeLine === sym.line
                            ? "border-[var(--mnk-accent)] bg-[var(--mnk-accent-soft)] text-[var(--mnk-ink)]"
                            : "border-transparent bg-[var(--mnk-bg-card)] text-[var(--mnk-ink-sub)] hover:border-[var(--mnk-border)]",
                        ].join(" ")}
                      >
                        <span className="truncate font-semibold">{sym.symbol}</span>
                        <span className="truncate text-[10px] text-[var(--mnk-ink-muted)]">
                          {sym.scope} · L{sym.line}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mnk-mono mt-4 flex items-center justify-between border-t border-[var(--mnk-border)] pt-3 text-[10px] text-[var(--mnk-ink-muted)]">
                <span>INDEXED: 12,480 SYMS</span>
                <span className="text-[var(--mnk-lime-text)]">0.41ms</span>
              </div>
            </aside>

            {/* Right Main Buffer + Tab Strip + Minimap */}
            <div className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-9">
              {/* Sublime Tab Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--mnk-border)] pb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(Object.keys(TAB_FILES) as EditorTabId[]).map((tabId) => (
                    <button
                      key={tabId}
                      type="button"
                      onClick={() => setActiveTab(tabId)}
                      className={[
                        "mnk-mono cursor-pointer rounded-[4px] border px-3 py-1 text-xs font-medium transition-colors",
                        activeTab === tabId
                          ? "border-[var(--mnk-accent)] bg-[var(--mnk-bg-active)] text-[var(--mnk-ink)]"
                          : "border-[var(--mnk-border-faint)] bg-[var(--mnk-bg-deep)] text-[var(--mnk-ink-muted)] hover:text-[var(--mnk-ink)]",
                      ].join(" ")}
                    >
                      {TAB_FILES[tabId].name}
                    </button>
                  ))}
                </div>
                <span className="mnk-mono text-[11px] text-[var(--mnk-ink-muted)]">
                  {TAB_FILES[activeTab].folder} · {TAB_FILES[activeTab].lang}
                </span>
              </div>

              <MnkEditorWindow
                file={TAB_FILES[activeTab].name}
                lines={buffers[activeTab]}
                showMinimap={showMinimap}
                italicTypes={italicTypes}
                statusLeft={
                  multiCursor
                    ? `2 SELECTION REGIONS · LINE ${activeLine}`
                    : `LINE ${activeLine}, COL 14`
                }
                statusRight={`SPACES: 2 · UTF-8 · MONOKAI`}
              />

              {/* Bottom Integrated Quick Build Output Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[var(--mnk-border)] bg-[var(--mnk-bg-deep)] px-3.5 py-2.5">
                <div className="mnk-mono flex min-w-0 items-center gap-2 text-xs">
                  <MnkIcon icon={Terminal} size="xs" className="text-[var(--mnk-lime-text)]" />
                  <span className="truncate text-[var(--mnk-ink-sub)]">
                    [Finished in 0.41s] textcraft --syntax={TAB_FILES[activeTab].name}{" "}
                    --scheme=Monokai
                  </span>
                </div>
                <MnkBadge tone="lime">BUILD OK</MnkBadge>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Interactive 12-Hue Canonical Monokai TextMate Scope Swatch Board */}
        <section className="mnk-card space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="mnk-display text-lg font-bold text-[var(--mnk-ink)]">
                {isZh
                  ? "经典 Monokai 十二色词法与画布色板"
                  : "Canonical 12-Color Monokai Scope Palette"}
              </h2>
              <p className="text-xs text-[var(--mnk-ink-muted)]">
                {isZh
                  ? "包含 #272822 暖炭底、#75715E 经典橄榄注释色与六大语法高亮主色，点击任意色卡复制 HEX。"
                  : "Includes #272822 warm charcoal, #75715E olive comment tone, and all 6 syntax accents. Click to copy."}
              </p>
            </div>
            {copiedHex ? (
              <MnkBadge tone="lime">
                <MnkIcon icon={Check} size="xs" />
                <span>{isZh ? `已复制 ${copiedHex}` : `Copied ${copiedHex}`}</span>
              </MnkBadge>
            ) : (
              <span className="mnk-mono inline-flex items-center gap-1 text-[11px] text-[var(--mnk-ink-muted)]">
                <MnkIcon icon={Copy} size="xs" />
                <span>CLICK TO COPY</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {SCOPE_SWATCHES.map((sw) => (
              <button
                key={sw.name}
                type="button"
                onClick={() => handleCopyHex(sw.hex)}
                className="flex cursor-pointer flex-col overflow-hidden rounded-[4px] border border-[var(--mnk-border)] bg-[var(--mnk-bg-deep)] text-left transition-colors hover:border-[var(--mnk-accent)]"
              >
                <div
                  style={{ backgroundColor: sw.hex, color: sw.fg }}
                  className="mnk-mono flex h-11 items-end justify-between px-2.5 pb-1.5 text-[10px] font-bold"
                >
                  <span>{sw.hex.toUpperCase()}</span>
                </div>
                <div className="space-y-0.5 px-2.5 py-2">
                  <div className="mnk-mono truncate text-[11px] font-bold text-[var(--mnk-ink)]">
                    {sw.name}
                  </div>
                  <div className="mnk-mono truncate text-[9.5px] text-[var(--mnk-ink-muted)]">
                    {sw.scope}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
