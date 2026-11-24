import { ArrowUpDown, Moon, RotateCcw, Search, Terminal } from "lucide-react";
import * as React from "react";
import {
  DrcAccentPicker,
  DrcBadge,
  DrcButton,
  DrcIcon,
  DrcInput,
  DrcSyntaxWindow,
  DrcTabs,
  drcAccentClass,
  type DrcAccentId,
  type DrcCodeLine,
  type DrcLocale,
} from "../primitives";

type PortCategory = "all" | "editor" | "terminal" | "app";

interface ThemePortRow {
  id: string;
  category: Exclude<PortCategory, "all">;
  name: string;
  desc: { zh: string; en: string };
  tokensCount: number;
  status: "stable" | "beta" | "updating";
  preview: DrcCodeLine[];
}

const PORT_ROWS: ThemePortRow[] = [
  {
    id: "vscode-dracula",
    category: "editor",
    name: "vscode-nocturne",
    desc: {
      zh: "TextMate + LSP 语义高亮与 Alucard 日间伴侣包",
      en: "TextMate + LSP semantic pack with Alucard light",
    },
    tokensCount: 148,
    status: "stable",
    preview: [
      {
        tokens: [{ text: "// vscode-nocturne · colorCustomizations", tone: "muted", italic: true }],
      },
      {
        highlight: true,
        tokens: [
          { text: '"editor.background"', tone: "cyan" },
          { text: ": ", tone: "pink" },
          { text: '"#282a36"', tone: "yellow" },
          { text: ",", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: '"editor.lineHighlightBackground"', tone: "cyan" },
          { text: ": ", tone: "pink" },
          { text: '"#44475a"', tone: "purple" },
        ],
      },
    ],
  },
  {
    id: "kitty-dracula",
    category: "terminal",
    name: "kitty-nocturne",
    desc: {
      zh: "GPU 终端 16 色 ANSI 合成映射与紫粉光标",
      en: "GPU terminal 16-color ANSI synth & purple cursor",
    },
    tokensCount: 42,
    status: "stable",
    preview: [
      { tokens: [{ text: "# kitty-nocturne.conf", tone: "muted", italic: true }] },
      {
        tokens: [
          { text: "background ", tone: "pink" },
          { text: "#282a36", tone: "cyan" },
        ],
      },
      {
        highlight: true,
        tokens: [
          { text: "selection_background ", tone: "pink" },
          { text: "#44475a", tone: "purple" },
        ],
      },
    ],
  },
  {
    id: "obsidian-alucard",
    category: "app",
    name: "obsidian-alucard",
    desc: {
      zh: "双链笔记暖象牙与暗夜双样式表",
      en: "Knowledge graph warm ivory & nocturnal stylesheet",
    },
    tokensCount: 96,
    status: "beta",
    preview: [
      { tokens: [{ text: "/* obsidian-alucard.css */", tone: "muted", italic: true }] },
      {
        tokens: [
          { text: "--background-primary", tone: "cyan" },
          { text: ": ", tone: "pink" },
          { text: "#fffbeb", tone: "yellow" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "--text-accent", tone: "cyan" },
          { text: ": ", tone: "pink" },
          { text: "#6132c2", tone: "purple" },
          { text: ";", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "tmux-nocturne",
    category: "terminal",
    name: "tmux-nocturne",
    desc: {
      zh: "紫/粉/青动态状态栏与电池/Git 遥测插件",
      en: "Purple/pink/cyan statusbar with git telemetry",
    },
    tokensCount: 34,
    status: "updating",
    preview: [
      { tokens: [{ text: "# tmux-nocturne.conf", tone: "muted", italic: true }] },
      {
        tokens: [
          { text: "set -g ", tone: "pink" },
          { text: "@nocturne-accent ", tone: "cyan" },
          { text: '"purple"', tone: "yellow" },
        ],
      },
      {
        tokens: [{ text: "set -g @nocturne-plugins 'git cpu-usage'", tone: "green" }],
      },
    ],
  },
  {
    id: "neovim-dracula",
    category: "editor",
    name: "dracula.nvim",
    desc: {
      zh: "原生 Treesitter 捕获组、Telescope 浮层与 Lualine 配色",
      en: "Native Treesitter highlights, Telescope panes, and Lualine skin",
    },
    tokensCount: 164,
    status: "stable",
    preview: [
      { tokens: [{ text: "-- dracula.nvim setup", tone: "muted", italic: true }] },
      {
        highlight: true,
        tokens: [
          { text: "require", tone: "green" },
          { text: '("dracula").setup({ ', tone: "plain" },
          { text: "italic_comment", tone: "cyan" },
          { text: " = ", tone: "pink" },
          { text: "true", tone: "purple" },
          { text: " })", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "raycast-nocturne",
    category: "app",
    name: "raycast-dracula",
    desc: {
      zh: "8px 指令面板皮肤、快捷键紫标与日间暖纸同步",
      en: "8px command launcher theme with purple keycap hints",
    },
    tokensCount: 28,
    status: "stable",
    preview: [
      { tokens: [{ text: "// raycast-theme.json", tone: "muted", italic: true }] },
      {
        tokens: [
          { text: '"appearance"', tone: "cyan" },
          { text: ": ", tone: "pink" },
          { text: '"dark"', tone: "yellow" },
          { text: ', "accent": ', tone: "plain" },
          { text: '"#bd93f9"', tone: "purple" },
        ],
      },
    ],
  },
];

export default function DraculaVampireWorkspace({ locale = "zh" }: { locale?: DrcLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<DrcAccentId>("purple");
  const [category, setCategory] = React.useState<PortCategory>("all");
  const [query, setQuery] = React.useState("");
  const [descSort, setDescSort] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState<string>("vscode-dracula");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return PORT_ROWS.filter((row) => {
      if (category !== "all" && row.category !== category) return false;
      if (!q) return true;
      return (
        row.name.toLowerCase().includes(q) ||
        row.desc.zh.toLowerCase().includes(q) ||
        row.desc.en.toLowerCase().includes(q)
      );
    }).sort((a, b) => (descSort ? b.tokensCount - a.tokensCount : a.tokensCount - b.tokensCount));
  }, [category, query, descSort]);

  const active = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
  };

  return (
    <div className={`drc-root ${drcAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        <header className="drc-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="min-w-0">
            <div className="drc-mono flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.12em] text-[var(--drc-accent-text)] uppercase">
              <DrcIcon icon={Moon} size="xs" />
              <span>NOCTURNE PORT REGISTRY</span>
            </div>
            <h1 className="drc-display mt-1 text-2xl font-bold text-[var(--drc-ink)]">
              {isZh ? "跨端主题移植维护矩阵" : "Cross-Platform Theme Port Registry"}
            </h1>
          </div>
          <DrcAccentPicker value={accent} onChange={setAccent} locale={locale} />
        </header>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <DrcTabs<PortCategory>
            value={category}
            onChange={setCategory}
            options={[
              {
                value: "all",
                label: isZh ? "全部移植" : "All Ports",
                count: String(PORT_ROWS.length),
              },
              { value: "editor", label: isZh ? "编辑器" : "Editors", count: "2" },
              { value: "terminal", label: isZh ? "终端" : "Terminals", count: "2" },
              { value: "app", label: isZh ? "桌面应用" : "Apps", count: "2" },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2">
            <div className="w-full sm:w-64">
              <DrcInput
                aria-label={isZh ? "检索移植包" : "Search ports"}
                placeholder={isZh ? "检索编辑器或终端包名..." : "Search port package..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <DrcButton size="sm" variant="surface" onClick={() => setDescSort((v) => !v)}>
              <DrcIcon icon={ArrowUpDown} size="xs" />
              <span>
                {descSort ? (isZh ? "键数降序" : "Keys ↓") : isZh ? "键数升序" : "Keys ↑"}
              </span>
            </DrcButton>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="drc-card flex flex-col items-center gap-3 p-12 text-center">
            <DrcIcon icon={Search} size="lg" className="text-[var(--drc-accent-text)]" />
            <h2 className="drc-display text-lg font-bold text-[var(--drc-ink)]">
              {isZh ? "未找到匹配的主题移植包" : "No Matching Theme Ports"}
            </h2>
            <p className="max-w-md text-xs text-[var(--drc-ink-muted)]">
              {isZh
                ? "当前关键词或分类下暂无移植记录，点击下方按钮恢复完整矩阵。"
                : "No theme ports match your filter. Restore the full registry below."}
            </p>
            <DrcButton variant="accent" onClick={resetFilters}>
              <DrcIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "恢复全部移植" : "Reset Filters"}</span>
            </DrcButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <section className="drc-card min-w-0 overflow-hidden lg:col-span-7">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--drc-border)] bg-[var(--drc-bg-deep)] text-[10.5px] tracking-[0.1em] text-[var(--drc-ink-muted)] uppercase">
                      <th className="drc-mono px-4 py-3 font-semibold">
                        {isZh ? "移植包" : "Package"}
                      </th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "说明" : "Description"}</th>
                      <th className="drc-mono px-4 py-3 text-right font-semibold">
                        {isZh ? "键数" : "Keys"}
                      </th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "状态" : "Release"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--drc-border-faint)]">
                    {filtered.map((row) => {
                      const sel = active?.id === row.id;
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          className={[
                            "drc-transition cursor-pointer",
                            sel ? "bg-[var(--drc-bg-sel)]" : "hover:bg-[var(--drc-bg-surface)]",
                          ].join(" ")}
                        >
                          <td className="drc-mono px-4 py-3 font-semibold text-[var(--drc-accent-text)]">
                            {row.name}
                          </td>
                          <td className="px-4 py-3 text-[var(--drc-ink-sub)]">
                            {isZh ? row.desc.zh : row.desc.en}
                          </td>
                          <td className="drc-mono px-4 py-3 text-right font-semibold text-[var(--drc-ink)]">
                            {row.tokensCount}
                          </td>
                          <td className="px-4 py-3">
                            <DrcBadge
                              tone={
                                row.status === "stable"
                                  ? "green"
                                  : row.status === "beta"
                                    ? "cyan"
                                    : "pink"
                              }
                            >
                              {row.status}
                            </DrcBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {active ? (
              <aside className="min-w-0 space-y-4 lg:col-span-5">
                <div className="drc-card space-y-2.5 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="drc-mono flex items-center gap-1.5 text-xs font-semibold text-[var(--drc-accent-text)]">
                      <DrcIcon icon={Terminal} size="xs" />
                      {active.name}
                    </span>
                    <DrcBadge tone={active.status === "stable" ? "green" : "cyan"}>
                      {active.tokensCount} KEYS
                    </DrcBadge>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--drc-ink-sub)]">
                    {isZh ? active.desc.zh : active.desc.en}
                  </p>
                </div>

                <DrcSyntaxWindow
                  filename={`${active.name}.config`}
                  badge={active.category.toUpperCase()}
                  lines={active.preview}
                />
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
