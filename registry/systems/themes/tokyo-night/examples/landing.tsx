import {
  Activity,
  Check,
  Code2,
  Copy,
  FileCode2,
  FolderOpen,
  GitBranch,
  Layers,
  Search,
  Terminal,
  TrainFront,
} from "lucide-react";
import * as React from "react";
import {
  TknBadge,
  TknButton,
  TknIcon,
  TknSkylineMark,
  TknSkylinePicker,
  tknSkylineClass,
  type TknLocale,
  type TknSkylineId,
} from "../primitives";

type TokyoVariant = "night" | "storm" | "moon" | "day";
type ExplorerFile = "init.lua" | "lsp.lua" | "lualine.lua" | "treesitter.lua";

const FLAVOURS: Array<{
  id: TokyoVariant;
  name: string;
  zh: string;
  en: string;
  bg: string;
  pane: string;
  ink: string;
  accent: string;
}> = [
  {
    id: "night",
    name: "Night",
    zh: "深夜晴空主底",
    en: "Deep Midnight Canvas",
    bg: "#1a1b26",
    pane: "#24283b",
    ink: "#c0caf5",
    accent: "#7aa2f7",
  },
  {
    id: "storm",
    name: "Storm",
    zh: "雨夜电蓝浮层",
    en: "Rainy Indigo Storm",
    bg: "#24283b",
    pane: "#1f2335",
    ink: "#c0caf5",
    accent: "#7dcfff",
  },
  {
    id: "moon",
    name: "Moon",
    zh: "月影微紫暮色",
    en: "Moonlit Slate Indigo",
    bg: "#222436",
    pane: "#2f334d",
    ink: "#c8d3f5",
    accent: "#bb9af7",
  },
  {
    id: "day",
    name: "Day",
    zh: "东京白昼阴晴",
    en: "Overcast Tokyo Daylight",
    bg: "#e1e2e7",
    pane: "#f0f1f5",
    ink: "#2a324b",
    accent: "#2450ad",
  },
];

const NVIM_FILES: Record<
  ExplorerFile,
  {
    path: string;
    ft: string;
    cursor: string;
    lines: Array<{ num: number; active?: boolean; tokens: Array<{ t: string; c: string }> }>;
  }
> = {
  "init.lua": {
    path: "~/.config/nvim/init.lua",
    ft: "lua",
    cursor: "4:18",
    lines: [
      { num: 1, tokens: [{ t: "-- YoruGrid Neovim 0.11 · Tokyo Skyline Setup", c: "muted" }] },
      {
        num: 2,
        tokens: [
          { t: "local ", c: "violet" },
          { t: "tn ", c: "plain" },
          { t: "= ", c: "muted" },
          { t: "require", c: "blue" },
          { t: '("tokyonight")', c: "green" },
        ],
      },
      {
        num: 3,
        tokens: [
          { t: "tn.", c: "plain" },
          { t: "setup", c: "blue" },
          { t: "({ ", c: "plain" },
          { t: "transparent", c: "teal" },
          { t: " = ", c: "muted" },
          { t: "false", c: "orange" },
          { t: ", ", c: "muted" },
          { t: "dim_inactive", c: "teal" },
          { t: " = ", c: "muted" },
          { t: "true", c: "orange" },
          { t: " })", c: "plain" },
        ],
      },
      {
        num: 4,
        active: true,
        tokens: [
          { t: "vim.cmd.", c: "cyan" },
          { t: "colorscheme", c: "blue" },
          { t: '("tokyonight-storm")', c: "green" },
        ],
      },
      {
        num: 5,
        tokens: [
          { t: "vim.opt.", c: "cyan" },
          { t: "termguicolors ", c: "teal" },
          { t: "= ", c: "muted" },
          { t: "true", c: "orange" },
        ],
      },
    ],
  },
  "lsp.lua": {
    path: "lua/plugins/lsp.lua",
    ft: "lua",
    cursor: "3:26",
    lines: [
      { num: 1, tokens: [{ t: "-- Zero-jitter LSP diagnostic virtual text", c: "muted" }] },
      {
        num: 2,
        tokens: [
          { t: "vim.diagnostic.", c: "cyan" },
          { t: "config", c: "blue" },
          { t: "({", c: "plain" },
        ],
      },
      {
        num: 3,
        active: true,
        tokens: [
          { t: "  virtual_text ", c: "teal" },
          { t: "= { ", c: "plain" },
          { t: "prefix", c: "teal" },
          { t: " = ", c: "muted" },
          { t: '"●"', c: "amber" },
          { t: ", ", c: "muted" },
          { t: "spacing", c: "teal" },
          { t: " = ", c: "muted" },
          { t: "2", c: "orange" },
          { t: " },", c: "plain" },
        ],
      },
      {
        num: 4,
        tokens: [
          { t: "  severity_sort ", c: "teal" },
          { t: "= ", c: "muted" },
          { t: "true", c: "orange" },
          { t: ", ", c: "muted" },
          { t: "underline", c: "teal" },
          { t: " = ", c: "muted" },
          { t: "true", c: "orange" },
        ],
      },
      { num: 5, tokens: [{ t: "})", c: "plain" }] },
    ],
  },
  "lualine.lua": {
    path: "lua/plugins/lualine.lua",
    ft: "lua",
    cursor: "3:14",
    lines: [
      { num: 1, tokens: [{ t: "-- Yamanote commuter rail statusline", c: "muted" }] },
      {
        num: 2,
        tokens: [
          { t: "return ", c: "violet" },
          { t: "{ ", c: "plain" },
          { t: "options", c: "teal" },
          { t: " = { ", c: "plain" },
          { t: "theme", c: "teal" },
          { t: " = ", c: "muted" },
          { t: '"tokyonight"', c: "green" },
          { t: " },", c: "plain" },
        ],
      },
      {
        num: 3,
        active: true,
        tokens: [
          { t: "  sections ", c: "teal" },
          { t: "= { ", c: "plain" },
          { t: "lualine_a", c: "blue" },
          { t: ' = { "mode" }, ', c: "plain" },
          { t: "lualine_b", c: "violet" },
          { t: ' = { "branch" } },', c: "plain" },
        ],
      },
      { num: 4, tokens: [{ t: "}", c: "plain" }] },
    ],
  },
  "treesitter.lua": {
    path: "lua/plugins/treesitter.lua",
    ft: "lua",
    cursor: "2:22",
    lines: [
      { num: 1, tokens: [{ t: "-- Incremental AST parsing for 18 languages", c: "muted" }] },
      {
        num: 2,
        active: true,
        tokens: [
          { t: "ensure_installed ", c: "teal" },
          { t: "= { ", c: "plain" },
          { t: '"lua"', c: "green" },
          { t: ", ", c: "muted" },
          { t: '"rust"', c: "green" },
          { t: ", ", c: "muted" },
          { t: '"typescript"', c: "green" },
          { t: ", ", c: "muted" },
          { t: '"tsx"', c: "green" },
          { t: " },", c: "plain" },
        ],
      },
      {
        num: 3,
        tokens: [
          { t: "highlight ", c: "teal" },
          { t: "= { ", c: "plain" },
          { t: "enable", c: "blue" },
          { t: " = ", c: "muted" },
          { t: "true", c: "orange" },
          { t: " },", c: "plain" },
        ],
      },
    ],
  },
};

const TONE_MAP: Record<string, string> = {
  plain: "text-[var(--tkn-ink)]",
  blue: "text-[var(--tkn-blue-text)]",
  violet: "text-[var(--tkn-violet-text)]",
  teal: "text-[var(--tkn-teal-text)]",
  amber: "text-[var(--tkn-amber-text)]",
  cyan: "text-[var(--tkn-cyan-text)]",
  green: "text-[var(--tkn-green-text)]",
  orange: "text-[var(--tkn-orange-text)]",
  muted: "text-[var(--tkn-ink-muted)]",
};

const ECOSYSTEM_MODULES = [
  {
    id: "telescope",
    icon: Search,
    tone: "blue" as const,
    name: "telescope.nvim",
    latency: "1.9 ms",
    title: { zh: "无框 Storm 模糊检索", en: "Borderless Storm Picker" },
    desc: {
      zh: "深靛浮层与高亮匹配词无缝衔接，快速穿梭上千文件与符号表。",
      en: "Floating #24283B picker panes with razor-sharp electric-blue match highlights.",
    },
  },
  {
    id: "lualine",
    icon: TrainFront,
    tone: "teal" as const,
    name: "lualine.nvim",
    latency: "0.6 ms",
    title: { zh: "山手线式状态底栏", en: "Transit-Line Statusbar" },
    desc: {
      zh: "电光蓝 NORMAL、港湾青 INSERT 与紫罗兰 VISUAL，如东京电车线路般一目了然。",
      en: "Electric-blue NORMAL, harbor-teal INSERT, and violet VISUAL mode blocks.",
    },
  },
  {
    id: "trouble",
    icon: Activity,
    tone: "amber" as const,
    name: "trouble.nvim",
    latency: "3.1 ms",
    title: { zh: "LSP 诊断抽屉", en: "LSP Diagnostics Drawer" },
    desc: {
      zh: "以珊瑚玫红、新宿琥珀与晴空青区分报错、警告与提示，零霓虹糊底。",
      en: "Separates errors, warnings, and hints in rose, amber, and cyan without glare.",
    },
  },
  {
    id: "treesitter",
    icon: Layers,
    tone: "violet" as const,
    name: "nvim-treesitter",
    latency: "2.4 ms",
    title: { zh: "全量语义高亮捕获", en: "Semantic AST Captures" },
    desc: {
      zh: "覆盖 80+ 主流插件与 Treesitter 节点，支持斜体注释与暗化非激活分屏。",
      en: "80+ plugin highlight groups with italic comments and dim-inactive split contrast.",
    },
  },
];

export default function TokyoNightLanding({ locale = "zh" }: { locale?: TknLocale }) {
  const isZh = locale === "zh";
  const [skyline, setSkyline] = React.useState<TknSkylineId>("blue");
  const [variant, setVariant] = React.useState<TokyoVariant>("storm");
  const [openFile, setOpenFile] = React.useState<ExplorerFile>("init.lua");
  const [copied, setCopied] = React.useState(false);

  const activeBuffer = NVIM_FILES[openFile];
  const installSnippet = `{ "folke/tokyonight.nvim", lazy = false, priority = 1000, opts = { style = "${variant}" } }`;

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(installSnippet);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`tkn-root ${tknSkylineClass(skyline)} min-h-full w-full overflow-x-hidden`}>
      {/* 1. Native Tokyo Transit / Neovim Workbench Top Bar */}
      <nav className="border-b border-[var(--tkn-border)] bg-[var(--tkn-bg-deep)]/95">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <TknSkylineMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <div className="tkn-display truncate text-sm font-bold text-[var(--tkn-ink)]">
                {isZh ? "夜轨研发台 · YoruGrid" : "YoruGrid · Tokyo Night"}
              </div>
              <div className="tkn-mono truncate text-[10px] text-[var(--tkn-ink-muted)]">
                SHINJUKU LINE · NIGHT / STORM / MOON / DAY
              </div>
            </div>
          </div>

          <TknSkylinePicker value={skyline} onChange={setSkyline} locale={locale} />
        </div>
      </nav>

      <div className="mx-auto max-w-[1220px] space-y-9 px-4 py-7 sm:px-8 sm:py-10">
        {/* 2. Architectural Hero Split: Skyline Manifesto + Live 3-Pane Neovim IDE */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <TknBadge tone="accent">
                  <TknIcon icon={TrainFront} size="xs" />
                  <span>{isZh ? "午夜靛蓝 · 东京天际线" : "MIDNIGHT INDIGO SKYLINE"}</span>
                </TknBadge>
                <TknBadge tone="teal">
                  <TknIcon icon={Code2} size="xs" />
                  <span>NEOVIM · 80+ PLUGINS</span>
                </TknBadge>
              </div>
              <h1 className="tkn-display text-[clamp(1.9rem,4.4vw,3.25rem)] leading-[1.08] font-bold text-[var(--tkn-ink)]">
                {isZh
                  ? "把新宿午夜霓虹，收束进零噪点的靛蓝代码轨道"
                  : "Midnight Tokyo skyline optics distilled into a razor-clean Neovim workbench"}
              </h1>
            </div>
            <div className="min-w-0 space-y-3 lg:col-span-5">
              <p className="text-sm leading-relaxed text-[var(--tkn-ink-sub)]">
                {isZh
                  ? "抛弃浑浊发光滤镜。夜轨研发台以 Night (#1A1B26)、Storm (#24283B)、Moon (#222436) 与 Day (#E1E2E7) 四套精细靛蓝层级，让每一次 LSP 跳转都清晰准点。"
                  : "Free of muddy neon blur. Switch between Night (#1A1B26), Storm (#24283B), Moon (#222436), and Day (#E1E2E7) indigo surfaces built for crisp LSP navigation."}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {FLAVOURS.map((fl) => (
                  <TknButton
                    key={fl.id}
                    size="sm"
                    variant={variant === fl.id ? "accent" : "outline"}
                    onClick={() => setVariant(fl.id)}
                  >
                    {fl.name}
                  </TknButton>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive 3-Pane Neovim IDE Workbench */}
          <div className="overflow-hidden rounded-[8px] border border-[var(--tkn-border-strong)] bg-[var(--tkn-bg-deep)]">
            {/* Subtle Tokyo Skyline Horizon Ribbon */}
            <div className="relative h-10 w-full overflow-hidden border-b border-[var(--tkn-border)] bg-[var(--tkn-bg)]">
              <svg
                viewBox="0 0 1200 40"
                preserveAspectRatio="none"
                className="h-full w-full"
                aria-hidden="true"
              >
                <rect x="40" y="14" width="38" height="26" fill="var(--tkn-bg-surface)" />
                <rect x="90" y="6" width="46" height="34" fill="var(--tkn-bg-storm)" />
                <rect x="150" y="18" width="32" height="22" fill="var(--tkn-bg-surface)" />
                <rect x="210" y="10" width="54" height="30" fill="var(--tkn-bg-card)" />
                <rect x="310" y="15" width="42" height="25" fill="var(--tkn-bg-surface)" />
                <rect x="370" y="4" width="60" height="36" fill="var(--tkn-bg-storm)" />
                <rect x="460" y="16" width="48" height="24" fill="var(--tkn-bg-surface)" />
                <rect x="640" y="8" width="56" height="32" fill="var(--tkn-bg-storm)" />
                <rect x="720" y="16" width="44" height="24" fill="var(--tkn-bg-surface)" />
                <rect x="860" y="6" width="52" height="34" fill="var(--tkn-bg-card)" />
                <rect x="940" y="14" width="62" height="26" fill="var(--tkn-bg-storm)" />
                <rect x="1040" y="10" width="46" height="30" fill="var(--tkn-bg-surface)" />
                <rect x="102" y="12" width="12" height="3" fill="var(--tkn-blue)" />
                <rect x="386" y="12" width="14" height="3" fill="var(--tkn-violet)" />
                <rect x="408" y="20" width="10" height="3" fill="var(--tkn-teal)" />
                <rect x="656" y="15" width="14" height="3" fill="var(--tkn-amber)" />
                <rect x="876" y="14" width="12" height="3" fill="var(--tkn-cyan)" />
                <rect x="958" y="20" width="14" height="3" fill="var(--tkn-orange)" />
                <line
                  x1="0"
                  y1="38"
                  x2="1200"
                  y2="38"
                  stroke="var(--tkn-accent)"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />
              </svg>
              <div className="tkn-mono absolute inset-y-0 right-4 flex items-center gap-3 text-[10.5px] text-[var(--tkn-ink-muted)]">
                <span className="text-[var(--tkn-accent-text)]">
                  STYLE: {variant.toUpperCase()}
                </span>
                <span>LSP: 4 ATTACHED</span>
              </div>
            </div>

            {/* Split IDE: Neo-Tree Explorer + Active Lua Buffer */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              <aside className="border-b border-[var(--tkn-border)] bg-[var(--tkn-bg-deep)] p-3.5 md:col-span-3 md:border-r md:border-b-0">
                <div className="tkn-mono mb-2 flex items-center justify-between text-[10px] font-bold tracking-[0.12em] text-[var(--tkn-ink-muted)] uppercase">
                  <span>NEO-TREE</span>
                  <span className="text-[var(--tkn-teal-text)]">main</span>
                </div>
                <div className="tkn-mono space-y-1 text-xs">
                  <div className="flex items-center gap-1.5 px-1.5 py-1 text-[var(--tkn-ink-sub)]">
                    <TknIcon icon={FolderOpen} size="xs" className="text-[var(--tkn-blue-text)]" />
                    <span>~/.config/nvim</span>
                  </div>
                  {(Object.keys(NVIM_FILES) as ExplorerFile[]).map((fname) => {
                    const isSel = openFile === fname;
                    return (
                      <button
                        key={fname}
                        type="button"
                        onClick={() => setOpenFile(fname)}
                        className={[
                          "tkn-transition flex w-full cursor-pointer items-center gap-2 rounded-[4px] px-2.5 py-1.5 text-left text-xs",
                          isSel
                            ? "bg-[var(--tkn-bg-storm)] font-semibold text-[var(--tkn-accent-text)]"
                            : "text-[var(--tkn-ink-sub)] hover:bg-[var(--tkn-bg-surface)]",
                        ].join(" ")}
                      >
                        <TknIcon icon={FileCode2} size="xs" />
                        <span className="truncate">{fname}</span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              <div className="flex min-w-0 flex-col justify-between bg-[var(--tkn-bg)] md:col-span-9">
                {/* Buffer Tab Strip */}
                <div className="flex items-center justify-between border-b border-[var(--tkn-border)] bg-[var(--tkn-bg-card)] px-3.5 py-2">
                  <span className="tkn-mono truncate text-xs font-medium text-[var(--tkn-ink)]">
                    {activeBuffer.path}
                  </span>
                  <span className="tkn-mono text-[10.5px] text-[var(--tkn-teal-text)]">
                    treesitter · {activeBuffer.ft}
                  </span>
                </div>

                {/* Code Lines */}
                <div className="tkn-mono overflow-x-auto p-4 text-xs leading-6">
                  <div className="min-w-[440px] space-y-1">
                    {activeBuffer.lines.map((line) => (
                      <div
                        key={line.num}
                        className={[
                          "flex gap-4 rounded-[3px] px-2 py-0.5",
                          line.active ? "bg-[var(--tkn-bg-storm)]" : "",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "w-5 shrink-0 text-right select-none",
                            line.active
                              ? "font-bold text-[var(--tkn-accent-text)]"
                              : "text-[var(--tkn-ink-muted)]",
                          ].join(" ")}
                        >
                          {line.num}
                        </span>
                        <span className="whitespace-pre">
                          {line.tokens.map((tok, idx) => (
                            <span key={idx} className={TONE_MAP[tok.c] ?? TONE_MAP.plain}>
                              {tok.t}
                            </span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Authentic Lualine Bottom Bar */}
                <div className="tkn-mono flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tkn-border)] bg-[var(--tkn-bg-deep)] px-3 py-1.5 text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="rounded-[3px] bg-[var(--tkn-accent-fill)] px-2 py-0.5 font-bold text-[var(--tkn-on-accent)]">
                      NORMAL
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--tkn-violet-text)]">
                      <TknIcon icon={GitBranch} size="xs" />
                      main
                    </span>
                    <span className="text-[var(--tkn-ink-muted)]">{openFile}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[var(--tkn-ink-muted)]">
                    <span className="text-[var(--tkn-teal-text)]">✓ 0 err</span>
                    <span>utf-8</span>
                    <span className="text-[var(--tkn-ink)]">{activeBuffer.cursor}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Authentic Four-Flavour Surface Strip (Night / Storm / Moon / Day) */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="tkn-display text-lg font-bold text-[var(--tkn-ink)]">
              {isZh ? "四套官方靛蓝昼夜变体" : "Four Official Indigo Flavours"}
            </h2>
            <span className="tkn-mono text-xs text-[var(--tkn-accent-text)]">
              tokyonight-{variant}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FLAVOURS.map((fl) => {
              const active = variant === fl.id;
              return (
                <button
                  key={fl.id}
                  type="button"
                  onClick={() => setVariant(fl.id)}
                  style={{
                    backgroundColor: fl.bg,
                    color: fl.ink,
                    borderColor: active ? fl.accent : "var(--tkn-border-strong)",
                    boxShadow: active ? `0 0 0 2px ${fl.accent}` : "none",
                    borderRadius: "var(--tkn-radius-card)",
                  }}
                  className="tkn-transition flex cursor-pointer flex-col justify-between gap-3 border p-4 text-left"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="tkn-display text-base font-bold">{fl.name}</span>
                    <span style={{ color: fl.accent }} className="tkn-mono text-[11px] font-bold">
                      {fl.bg.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-xs opacity-80">{isZh ? fl.zh : fl.en}</div>
                  <div
                    style={{ backgroundColor: fl.pane }}
                    className="tkn-mono flex items-center justify-between rounded-[4px] px-2.5 py-1.5 text-[10.5px]"
                  >
                    <span>pane {fl.pane}</span>
                    <span style={{ color: fl.accent }}>{active ? "● ACTIVE" : "SELECT"}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Plugin Ecosystem Grid + Lazy.nvim Install Strip */}
        <section className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM_MODULES.map((mod) => (
              <article
                key={mod.id}
                className="tkn-card flex min-w-0 flex-col justify-between gap-3 p-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <TknBadge tone={mod.tone}>
                      <TknIcon icon={mod.icon} size="xs" />
                      <span>{mod.name}</span>
                    </TknBadge>
                    <span className="tkn-mono text-[11px] text-[var(--tkn-teal-text)]">
                      {mod.latency}
                    </span>
                  </div>
                  <h3 className="tkn-display text-sm font-bold text-[var(--tkn-ink)]">
                    {isZh ? mod.title.zh : mod.title.en}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--tkn-ink-sub)]">
                    {isZh ? mod.desc.zh : mod.desc.en}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="tkn-surface flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2.5">
              <TknIcon icon={Terminal} size="sm" className="text-[var(--tkn-accent-text)]" />
              <code className="tkn-mono min-w-0 overflow-x-auto text-xs text-[var(--tkn-ink)]">
                {installSnippet}
              </code>
            </div>
            <TknButton size="sm" variant="accent" onClick={handleCopy} className="shrink-0">
              <TknIcon icon={copied ? Check : Copy} size="xs" />
              <span>
                {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制 Lazy 片段" : "Copy Spec"}
              </span>
            </TknButton>
          </div>
        </section>
      </div>
    </div>
  );
}
