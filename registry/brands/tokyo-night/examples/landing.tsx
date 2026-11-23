import {
  Activity,
  Check,
  Code2,
  Copy,
  GitBranch,
  Layers,
  Terminal,
  TrainFront,
} from "lucide-react";
import * as React from "react";
import {
  TknBadge,
  TknButton,
  TknIcon,
  TknLspWindow,
  TknSkylineMark,
  TknSkylinePicker,
  tknSkylineClass,
  type TknCodeLine,
  type TknLocale,
  type TknSkylineId,
} from "../primitives";

interface NeovimModule {
  id: string;
  repo: string;
  version: string;
  tone: "blue" | "violet" | "teal" | "amber";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  tag: string;
}

const NEOVIM_MODULES: NeovimModule[] = [
  {
    id: "lsp",
    repo: "nvim-lspconfig",
    version: "v2.4",
    tone: "blue",
    icon: Activity,
    title: { zh: "LSP 诊断与浮窗", en: "LSP Diagnostics & Floats" },
    desc: {
      zh: "针对虚拟文本提示、类型悬停与诊断边栏优化 Night/Storm 靛蓝层级对比度。",
      en: "Tuned virtual text, hover docs, and diagnostic signs across Night and Storm floats.",
    },
    tag: "DIAGNOSTICS",
  },
  {
    id: "telescope",
    repo: "telescope.nvim",
    version: "v1.9",
    tone: "violet",
    icon: Layers,
    title: { zh: "Telescope 极速检索", en: "Telescope Prompt Border" },
    desc: {
      zh: "无边框深港输入槽配对 #292E42 选中行与紫罗兰模糊匹配高亮字符。",
      en: "Borderless deep-harbor prompt paired with #292E42 selection rows and violet matches.",
    },
    tag: "FUZZY FINDER",
  },
  {
    id: "lualine",
    repo: "lualine.nvim",
    version: "v3.2",
    tone: "teal",
    icon: Terminal,
    title: { zh: "Lualine 轨线状态栏", en: "Lualine Rail Statusbar" },
    desc: {
      zh: "港湾青与电光蓝模式指示块，清晰呈现 Git Diff、LSP 状态与文件编码。",
      en: "Harbor-teal and electric-blue mode segments surfacing Git diffs and attached LSPs.",
    },
    tag: "STATUSLINE",
  },
  {
    id: "treesitter",
    repo: "nvim-treesitter",
    version: "v0.10",
    tone: "amber",
    icon: Code2,
    title: { zh: "Treesitter 语法树", en: "Treesitter Captures" },
    desc: {
      zh: "完整覆盖 Lua、TypeScript、Rust 与 Go AST 捕获组，日夜双极一致清晰。",
      en: "Comprehensive AST captures for Lua, TypeScript, Rust, and Go across Night and Day.",
    },
    tag: "AST HIGHLIGHT",
  },
];

export default function TokyoNightLanding({ locale = "zh" }: { locale?: TknLocale }) {
  const isZh = locale === "zh";
  const [skyline, setSkyline] = React.useState<TknSkylineId>("blue");
  const [styleVariant, setStyleVariant] = React.useState<"night" | "storm" | "day">("night");
  const [selectedModules, setSelectedModules] = React.useState<string[]>(["lsp", "treesitter"]);
  const [copied, setCopied] = React.useState(false);

  const lazyCmd = `yorugrid apply --style ${styleVariant} --accent ${skyline} --plugins ${selectedModules.join(",") || "lsp"}`;

  const HERO_LUA: TknCodeLine[] = [
    { tokens: [{ text: "-- lua/plugins/yorugrid.lua · lazy.nvim spec", tone: "muted" }] },
    {
      tokens: [
        { text: "return ", tone: "violet" },
        { text: "{", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "folke/tokyonight.nvim"', tone: "green" },
        { text: ", ", tone: "muted" },
        { text: "priority ", tone: "teal" },
        { text: "= ", tone: "muted" },
        { text: "1000", tone: "amber" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      active: true,
      tokens: [
        { text: "  opts ", tone: "teal" },
        { text: "= { style = ", tone: "plain" },
        { text: `"${styleVariant}"`, tone: "amber" },
        { text: ", accent = ", tone: "plain" },
        { text: `"${skyline}"`, tone: "accent" },
        { text: " },", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  integrations ", tone: "teal" },
        { text: "= { ", tone: "plain" },
        { text: selectedModules.map((m) => `"${m}"`).join(", ") || '"lsp"', tone: "cyan" },
        { text: " },", tone: "plain" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(lazyCmd);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`tkn-root ${tknSkylineClass(skyline)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        <header className="mb-12">
          <div className="tkn-card mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <TknSkylineMark className="h-8 w-8 shrink-0" />
              <div className="min-w-0">
                <div className="tkn-display truncate text-sm font-bold text-[var(--tkn-ink)]">
                  {isZh ? "夜轨研发台 · YoruGrid" : "YoruGrid Workspace"}
                </div>
                <div className="tkn-mono truncate text-[10px] text-[var(--tkn-ink-muted)]">
                  {isZh
                    ? "东京午夜靛蓝 Neovim 与 LSP 建筑级工作台"
                    : "TOKYO NIGHT INDIGO NEOVIM & LSP SUITE"}
                </div>
              </div>
            </div>
            <TknSkylinePicker value={skyline} onChange={setSkyline} locale={locale} />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <TknBadge tone="accent">
                  <TknIcon icon={TrainFront} size="xs" />
                  <span>{isZh ? "NIGHT 午夜 · STORM 暴风 · DAY 白昼" : "NIGHT · STORM · DAY"}</span>
                </TknBadge>
                <TknBadge tone="teal">
                  <TknIcon icon={GitBranch} size="xs" />
                  <span>LAZY.NVIM READY</span>
                </TknBadge>
              </div>

              <h1 className="tkn-display text-[clamp(2rem,4.7vw,3.5rem)] leading-[1.07] font-bold text-[var(--tkn-ink)]">
                {isZh
                  ? "把东京午夜天际线的冷静秩序带进终端"
                  : "Architectural Midnight Indigo Crafted for Focused Engineering"}
              </h1>

              <p className="mt-4 text-sm leading-[1.8] text-[var(--tkn-ink-sub)] sm:text-base">
                {isZh
                  ? "摒弃浮夸噪点与杂乱赛博特效。夜轨研发台以 #1A1B26 午夜靛蓝与 #24283B Storm 浮层构建沉浸式开发空间，并在白昼切换至 #E1E2E7 东京雾灰模式，所有代码与诊断始终保持 AA 级锐利可读。"
                  : "Zero noisy cyberpunk gimmicks. YoruGrid pairs #1A1B26 Night and #24283B Storm surfaces with #E1E2E7 Tokyo Night Day light mode, keeping Lua, LSP diagnostics, and UI chrome effortlessly legible."}
              </p>

              {/* Variant Selector */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="tkn-mono text-[10px] font-semibold uppercase text-[var(--tkn-ink-muted)]">
                  {isZh ? "风格变体:" : "STYLE:"}
                </span>
                {(["night", "storm", "day"] as const).map((v) => (
                  <TknButton
                    key={v}
                    size="sm"
                    variant={styleVariant === v ? "accent" : "surface"}
                    onClick={() => setStyleVariant(v)}
                  >
                    {v.toUpperCase()}
                  </TknButton>
                ))}
              </div>

              <div className="tkn-storm mt-5 flex flex-wrap items-center justify-between gap-3 p-3">
                <code className="tkn-mono min-w-0 flex-1 truncate text-xs text-[var(--tkn-accent-text)]">
                  $ {lazyCmd}
                </code>
                <TknButton size="sm" variant="accent" onClick={handleCopy}>
                  <TknIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
                  </span>
                </TknButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <TknLspWindow
                filename="lua/plugins/yorugrid.lua"
                badge={`${styleVariant.toUpperCase()} · ${skyline.toUpperCase()}`}
                lines={HERO_LUA}
                footer={
                  <div className="tkn-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--tkn-ink-muted)]">
                    <span className="text-[var(--tkn-teal-text)]">
                      ✓ {selectedModules.length}{" "}
                      {isZh ? "个插件集成已启用" : "integrations enabled"}
                    </span>
                    <span className="text-[var(--tkn-accent-text)]">
                      {isZh ? "点击下方卡片增减插件" : "Click cards below to toggle plugins"}
                    </span>
                  </div>
                }
              />
            </div>
          </div>
        </header>

        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="tkn-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--tkn-accent-text)]">
                {isZh ? "NEOVIM INTEGRATIONS · 核心生态模块" : "NEOVIM INTEGRATIONS · CORE STACK"}
              </span>
              <h2 className="tkn-display mt-1 text-2xl font-bold text-[var(--tkn-ink)] sm:text-3xl">
                {isZh ? "勾选集成至 lazy.nvim 的插件高亮" : "Enable First-Class Plugin Highlights"}
              </h2>
            </div>
            <TknBadge tone="violet">
              <span>8PX ARCHITECTURAL PANES</span>
            </TknBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NEOVIM_MODULES.map((mod) => {
              const active = selectedModules.includes(mod.id);
              return (
                <article
                  key={mod.id}
                  style={{ borderColor: active ? "var(--tkn-accent)" : "var(--tkn-border)" }}
                  className="tkn-card tkn-transition flex min-w-0 flex-col p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <TknBadge tone={mod.tone}>
                      <TknIcon icon={mod.icon} size="xs" />
                      <span>{mod.version}</span>
                    </TknBadge>
                    <span className="tkn-mono text-[10px] text-[var(--tkn-ink-muted)]">
                      {mod.tag}
                    </span>
                  </div>

                  <h3 className="tkn-display text-base font-bold text-[var(--tkn-ink)]">
                    {isZh ? mod.title.zh : mod.title.en}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--tkn-ink-sub)]">
                    {isZh ? mod.desc.zh : mod.desc.en}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--tkn-border-faint)] pt-3">
                    <span className="tkn-mono truncate text-[10px] text-[var(--tkn-ink-muted)]">
                      {mod.repo}
                    </span>
                    <TknButton
                      size="sm"
                      variant={active ? "accent" : "surface"}
                      onClick={() => toggleModule(mod.id)}
                    >
                      <TknIcon icon={active ? Check : Terminal} size="xs" />
                      <span>
                        {active ? (isZh ? "已启用" : "Enabled") : isZh ? "启用" : "Enable"}
                      </span>
                    </TknButton>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
