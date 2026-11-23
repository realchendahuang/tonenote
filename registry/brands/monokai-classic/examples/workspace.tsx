import { ArrowUpDown, Braces, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  MnkBadge,
  MnkButton,
  MnkEditorWindow,
  MnkIcon,
  MnkInput,
  MnkSpectrumPicker,
  MnkTabs,
  mnkHueClass,
  type MnkCodeLine,
  type MnkHueId,
  type MnkLocale,
} from "../primitives";

type PkgCategory = "all" | "grammar" | "build" | "keymap";

interface GrammarPackageRow {
  id: string;
  category: Exclude<PkgCategory, "all">;
  name: string;
  desc: { zh: string; en: string };
  parseMs: number;
  scopes: number;
  state: "verified" | "beta" | "deprecated";
  yaml: MnkCodeLine[];
}

const PACKAGE_ROWS: GrammarPackageRow[] = [
  {
    id: "ts-grammar",
    category: "grammar",
    name: "TypeScript · TextMate",
    desc: {
      zh: "完整支持 TSX 泛型、斜体 storage.type 与装饰器词法规则",
      en: "Full TSX generics, italic storage.type, and decorator scopes",
    },
    parseMs: 0.84,
    scopes: 142,
    state: "verified",
    yaml: [
      { tokens: [{ text: "# scopes/typescript.tmLanguage.yaml", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "storage.type", tone: "cyan", italic: true },
          { text: ": ", tone: "magenta" },
          { text: '"#66d9ef"', tone: "straw" },
          { text: " # italic cyan", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "entity.name.function", tone: "lime" },
          { text: ": ", tone: "magenta" },
          { text: '"#a6e22e"', tone: "straw" },
        ],
      },
    ],
  },
  {
    id: "base16-monokai",
    category: "grammar",
    name: "base16-monokai.yaml",
    desc: {
      zh: "来自 tinted-theming/schemes 的 16 色标准 Monokai YAML 令牌",
      en: "Normalized 16-slot Monokai YAML palette from tinted-theming",
    },
    parseMs: 0.22,
    scopes: 16,
    state: "verified",
    yaml: [
      { tokens: [{ text: "# tinted-theming/schemes · Monokai", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "base00", tone: "amber", italic: true },
          { text: ": ", tone: "magenta" },
          { text: '"272822"', tone: "straw" },
          { text: "  # warm charcoal", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "base0B", tone: "lime" },
          { text: ": ", tone: "magenta" },
          { text: '"a6e22e"', tone: "straw" },
          { text: "  # vivid lime", tone: "muted" },
        ],
      },
    ],
  },
  {
    id: "cargo-build",
    category: "build",
    name: "Rust · Cargo Build System",
    desc: {
      zh: "零配置增量编译与行内错误正则捕获（热品红诊断标记）",
      en: "Incremental Cargo build runner with hot-magenta error capture",
    },
    parseMs: 1.45,
    scopes: 64,
    state: "beta",
    yaml: [
      { tokens: [{ text: "# build/rust-cargo.sublime-build", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "shell_cmd", tone: "cyan", italic: true },
          { text: ": ", tone: "magenta" },
          { text: '"cargo check --message-format=short"', tone: "straw" },
        ],
      },
      {
        tokens: [
          { text: "working_dir", tone: "amber", italic: true },
          { text: ": ", tone: "magenta" },
          { text: '"$project_path"', tone: "violet" },
        ],
      },
    ],
  },
  {
    id: "multi-select",
    category: "keymap",
    name: "Cmd+D · Quick Add Next",
    desc: {
      zh: "经典多光标逐词增量选中与列块编辑快捷键映射",
      en: "Iconic incremental multi-cursor word selection & column keymap",
    },
    parseMs: 0.11,
    scopes: 28,
    state: "verified",
    yaml: [
      { tokens: [{ text: "# keymaps/multicursor.json", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "keys", tone: "cyan", italic: true },
          { text: ": [", tone: "plain" },
          { text: '"super+d"', tone: "straw" },
          { text: "], command: ", tone: "plain" },
          { text: '"find_under_expand"', tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "legacy-tm",
    category: "grammar",
    name: "Legacy Plist .tmTheme",
    desc: {
      zh: "旧版 XML 主题解析器（建议迁移至标准 Base16 YAML）",
      en: "Legacy XML parser superseded by Base16 YAML normalization",
    },
    parseMs: 4.18,
    scopes: 310,
    state: "deprecated",
    yaml: [
      { tokens: [{ text: "# warning: legacy XML scope table (>4ms)", tone: "magenta" }] },
      {
        active: true,
        tokens: [
          { text: "migrate_to", tone: "magenta" },
          { text: ": ", tone: "plain" },
          { text: '"base16-monokai.yaml"', tone: "straw" },
        ],
      },
    ],
  },
];

export default function MonokaiWorkspace({ locale = "zh" }: { locale?: MnkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<MnkHueId>("cyan");
  const [category, setCategory] = React.useState<PkgCategory>("all");
  const [query, setQuery] = React.useState("");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState("ts-grammar");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return PACKAGE_ROWS.filter((row) => {
      if (category !== "all" && row.category !== category) return false;
      if (!q) return true;
      return (
        row.name.toLowerCase().includes(q) ||
        row.desc.zh.toLowerCase().includes(q) ||
        row.desc.en.toLowerCase().includes(q)
      );
    }).sort((a, b) => (sortAsc ? a.parseMs - b.parseMs : b.parseMs - a.parseMs));
  }, [category, query, sortAsc]);

  const activeRow = PACKAGE_ROWS.find((r) => r.id === selectedId) ?? PACKAGE_ROWS[0];

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
  };

  return (
    <div className={`mnk-root ${mnkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Bar */}
        <div className="mnk-card flex flex-wrap items-center justify-between gap-4 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--mnk-radius-ctrl)] border border-[var(--mnk-border-strong)] bg-[var(--mnk-bg-deep)] text-[var(--mnk-accent-text)]">
              <MnkIcon icon={Braces} size="md" />
            </span>
            <div className="min-w-0">
              <h1 className="mnk-display truncate text-lg font-bold text-[var(--mnk-ink)] sm:text-xl">
                {isZh ? "TextMate 语法包与基准工作台" : "TextMate Package & Grammar Workbench"}
              </h1>
              <p className="mnk-mono truncate text-xs text-[var(--mnk-ink-muted)]">
                TEXTCRAFT REGISTRY · ONIGURUMA REGEX ENGINE
              </p>
            </div>
          </div>
          <MnkSpectrumPicker value={hue} onChange={setHue} locale={locale} />
        </div>

        {/* Filter Toolbar */}
        <div className="mnk-card flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <MnkTabs
            value={category}
            onChange={setCategory}
            ariaLabel={isZh ? "包分类筛选" : "Package category filter"}
            items={[
              { id: "all", label: isZh ? "全部 (5)" : "All (5)" },
              { id: "grammar", label: isZh ? "语法高亮" : "Grammars" },
              { id: "build", label: isZh ? "构建系统" : "Build" },
              { id: "keymap", label: isZh ? "快捷键" : "Keymaps" },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="min-w-0 flex-1 sm:w-56 sm:flex-none">
              <MnkInput
                aria-label={isZh ? "搜索语法包或作用域" : "Search packages or scopes"}
                placeholder={
                  isZh ? "搜索 TypeScript、base16、Cmd+D..." : "Search TypeScript, base16, Cmd+D..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <MnkButton size="sm" variant="tray" onClick={() => setSortAsc((p) => !p)}>
              <MnkIcon icon={ArrowUpDown} size="xs" />
              {isZh ? (sortAsc ? "耗时升序" : "耗时降序") : sortAsc ? "Parse Asc" : "Parse Desc"}
            </MnkButton>
          </div>
        </div>

        {/* 12-Col Table + Base16 YAML Inspector */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="mnk-card min-w-0 overflow-hidden lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[var(--mnk-border)] px-4 py-3">
              <span className="mnk-mono text-xs font-semibold text-[var(--mnk-ink-sub)]">
                {isZh
                  ? `共匹配 ${filtered.length} 个语法套件`
                  : `${filtered.length} packages matched`}
              </span>
              <MnkBadge tone="lime">BASE16 · VERIFIED</MnkBadge>
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                <MnkIcon icon={Search} size="lg" className="text-[var(--mnk-ink-muted)]" />
                <div className="text-sm font-semibold text-[var(--mnk-ink)]">
                  {isZh ? "未检索到匹配的语法包" : "No matching TextMate packages"}
                </div>
                <p className="text-xs text-[var(--mnk-ink-muted)]">
                  {isZh
                    ? "清空关键词或切回全部分类继续检视。"
                    : "Clear your search or return to all categories."}
                </p>
                <MnkButton size="sm" variant="accent" onClick={resetFilters}>
                  <MnkIcon icon={RotateCcw} size="xs" />
                  {isZh ? "复位检索条件" : "Reset Filters"}
                </MnkButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="mnk-mono border-b border-[var(--mnk-border)] bg-[var(--mnk-bg-deep)] text-[11px] text-[var(--mnk-ink-muted)]">
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "套件名称" : "PACKAGE"}</th>
                      <th className="px-3 py-2.5 font-semibold">{isZh ? "作用域" : "SCOPES"}</th>
                      <th className="px-3 py-2.5 font-semibold">
                        {isZh ? "解析耗时" : "PARSE MS"}
                      </th>
                      <th className="px-4 py-2.5 text-right font-semibold">
                        {isZh ? "状态" : "STATUS"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--mnk-border-faint)]">
                    {filtered.map((row) => {
                      const selected = row.id === activeRow.id;
                      const tone =
                        row.state === "verified"
                          ? "lime"
                          : row.state === "beta"
                            ? "amber"
                            : "magenta";
                      const label =
                        row.state === "verified"
                          ? isZh
                            ? "已验证"
                            : "VERIFIED"
                          : row.state === "beta"
                            ? isZh
                              ? "测试版"
                              : "BETA"
                            : isZh
                              ? "待迁移"
                              : "LEGACY";
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          style={{
                            backgroundColor: selected ? "var(--mnk-bg-active)" : "transparent",
                          }}
                          className="mnk-transition cursor-pointer hover:bg-[var(--mnk-bg-surface)]"
                        >
                          <td className="px-4 py-3">
                            <div className="font-semibold text-[var(--mnk-ink)]">{row.name}</div>
                            <div className="mt-0.5 text-[11px] text-[var(--mnk-ink-muted)]">
                              {isZh ? row.desc.zh : row.desc.en}
                            </div>
                          </td>
                          <td className="mnk-mono px-3 py-3 text-[var(--mnk-ink-sub)]">
                            {row.scopes}
                          </td>
                          <td className="mnk-mono px-3 py-3 font-semibold text-[var(--mnk-cyan-text)]">
                            {row.parseMs.toFixed(2)}ms
                          </td>
                          <td className="px-4 py-3 text-right">
                            <MnkBadge tone={tone}>{label}</MnkBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Right: Live Scope Inspector */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <MnkEditorWindow
              file={`packages/${activeRow.id}.yaml`}
              lines={activeRow.yaml}
              showMinimap
              italicTypes
              statusLeft={`INSPECTING: ${activeRow.name}`}
              statusRight={`${activeRow.parseMs.toFixed(2)}ms · ${activeRow.scopes} SCOPES`}
            />
            <div className="mnk-tray space-y-2 p-4 text-xs">
              <div className="mnk-mono font-semibold text-[var(--mnk-amber-text)]">
                {isZh ? "Base16 规范映射说明" : "Base16 Normalization Note"}
              </div>
              <p className="leading-relaxed text-[var(--mnk-ink-sub)]">
                {isZh
                  ? "所有语法高亮令牌均从 warm charcoal #272822（base00）与雪花白 #F8F8F2（base05）出发，通过 --mnk-*-text 双极变量同时保障暗黑与浅色稿纸的 AA 可读性。"
                  : "All grammar scopes extend base00 (#272822 warm charcoal) and base05 (#f8f8f2 alabaster), mapped through --mnk-*-text variables for guaranteed dark and light AA legibility."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
