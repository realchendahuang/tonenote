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
  status: "verified" | "beta" | "needs-aa";
  preview: DrcCodeLine[];
}

const PORT_ROWS: ThemePortRow[] = [
  {
    id: "vscode-dracula",
    category: "editor",
    name: "vscode-nocturne",
    desc: {
      zh: "TextMate + LSP 语义高亮与 Alucard 昼夜双包",
      en: "TextMate + LSP semantic pack with Alucard light",
    },
    tokensCount: 148,
    status: "verified",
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
    status: "verified",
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
      zh: "双链文档高对比暖象牙与暗夜双样式表",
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
    status: "needs-aa",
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
        tokens: [{ text: "# upgrade muted comment hex to #b6bfdf", tone: "red", italic: true }],
      },
    ],
  },
];

function toneFor(st: ThemePortRow["status"]) {
  if (st === "verified") return "green" as const;
  if (st === "beta") return "cyan" as const;
  return "red" as const;
}

export default function DraculaVampireWorkspace({ locale = "zh" }: { locale?: DrcLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<DrcAccentId>("purple");
  const [category, setCategory] = React.useState<PortCategory>("all");
  const [query, setQuery] = React.useState("");
  const [sortDesc, setSortDesc] = React.useState(true);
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
    }).sort((a, b) => (sortDesc ? b.tokensCount - a.tokensCount : a.tokensCount - b.tokensCount));
  }, [category, query, sortDesc]);

  const activeRow = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className={`drc-root ${drcAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-10">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="drc-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--drc-accent-text)]">
              NOCTURNE REGISTRY · 400+ PORTS MATRIX
            </div>
            <h1 className="drc-display mt-0.5 text-2xl font-bold text-[var(--drc-ink)] sm:text-3xl">
              {isZh ? "跨端主题移植与 Token 审计台" : "Cross-Platform Theme Port Registry"}
            </h1>
          </div>
          <DrcAccentPicker value={accent} onChange={setAccent} locale={locale} />
        </header>

        <div className="drc-card mb-6 flex flex-col gap-3 p-4 md:flex-row md:items-end md:justify-between">
          <DrcTabs<PortCategory>
            value={category}
            onChange={setCategory}
            options={[
              { value: "all", label: isZh ? "全部" : "ALL", count: String(PORT_ROWS.length) },
              { value: "editor", label: isZh ? "编辑器" : "EDITOR", count: "1" },
              { value: "terminal", label: isZh ? "终端" : "TERM", count: "2" },
              { value: "app", label: isZh ? "应用" : "APP", count: "1" },
            ]}
          />

          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 md:max-w-md md:justify-end">
            <div className="min-w-0 flex-1">
              <DrcInput
                aria-label={isZh ? "检索移植包名称" : "Filter port package"}
                placeholder={isZh ? "搜索 vscode / kitty / alucard..." : "Search vscode / kitty..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                mono
              />
            </div>
            <DrcButton size="sm" variant="surface" onClick={() => setSortDesc((v) => !v)}>
              <DrcIcon icon={ArrowUpDown} size="xs" />
              <span>
                {sortDesc ? (isZh ? "令牌降序" : "Tokens ↓") : isZh ? "令牌升序" : "Tokens ↑"}
              </span>
            </DrcButton>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="drc-card flex flex-col items-center justify-center px-6 py-14 text-center">
            <DrcIcon icon={Search} size="lg" className="mb-3 text-[var(--drc-accent-text)]" />
            <h2 className="drc-display text-xl font-bold text-[var(--drc-ink)]">
              {isZh ? "未匹配到主题移植包" : "No Theme Ports Match This Filter"}
            </h2>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--drc-ink-sub)]">
              {isZh
                ? "请清空筛选条件以浏览完整的编辑器、终端与桌面应用移植列表。"
                : "Reset filters to restore the full editor, terminal, and app registry."}
            </p>
            <DrcButton
              size="sm"
              variant="accent"
              className="mt-5"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
            >
              <DrcIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置全部筛选" : "Reset All Filters"}</span>
            </DrcButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="drc-card min-w-0 overflow-hidden lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[var(--drc-border)] bg-[var(--drc-bg-deep)] px-4 py-2.5">
                <span className="drc-mono text-[11px] font-semibold text-[var(--drc-ink)]">
                  {isZh ? `端口列表 (${filtered.length})` : `PORT LEDGER (${filtered.length})`}
                </span>
                <DrcBadge tone="accent">
                  <DrcIcon icon={Terminal} size="xs" />
                  <span>SPEC V3</span>
                </DrcBadge>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="drc-mono border-b border-[var(--drc-border)] bg-[var(--drc-bg-surface)] text-[10px] uppercase text-[var(--drc-ink-muted)]">
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "移植包" : "Package"}</th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "特性" : "Notes"}</th>
                      <th className="px-4 py-2.5 text-right font-semibold">
                        {isZh ? "令牌数" : "Tokens"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "状态" : "Status"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => {
                      const active = activeRow?.id === row.id;
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          style={{
                            backgroundColor: active ? "var(--drc-bg-sel)" : "transparent",
                          }}
                          className="drc-transition cursor-pointer border-b border-[var(--drc-border-faint)] hover:bg-[var(--drc-bg-surface)]"
                        >
                          <td className="drc-mono px-4 py-3 font-semibold text-[var(--drc-accent-text)]">
                            {row.name}
                          </td>
                          <td className="px-4 py-3 text-[var(--drc-ink)]">
                            {isZh ? row.desc.zh : row.desc.en}
                          </td>
                          <td className="drc-mono px-4 py-3 text-right text-[var(--drc-ink-sub)]">
                            {row.tokensCount}
                          </td>
                          <td className="px-4 py-3">
                            <DrcBadge tone={toneFor(row.status)}>
                              {row.status.toUpperCase()}
                            </DrcBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-5">
              {activeRow ? (
                <>
                  <div className="drc-card p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <DrcBadge tone="pink">
                        <DrcIcon icon={Moon} size="xs" />
                        <span>{activeRow.category.toUpperCase()}</span>
                      </DrcBadge>
                      <DrcBadge tone={toneFor(activeRow.status)}>
                        {activeRow.status.toUpperCase()}
                      </DrcBadge>
                    </div>
                    <h2 className="drc-display text-lg font-bold text-[var(--drc-ink)]">
                      {activeRow.name}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--drc-ink-sub)]">
                      {isZh ? activeRow.desc.zh : activeRow.desc.en}
                    </p>
                  </div>

                  <DrcSyntaxWindow
                    filename={`${activeRow.name}.spec`}
                    badge={`${activeRow.tokensCount} TOKENS`}
                    lines={activeRow.preview}
                  />
                </>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
