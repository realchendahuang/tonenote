import { ArrowUpDown, Package, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  OdkBadge,
  OdkButton,
  OdkHuePicker,
  OdkIcon,
  OdkInput,
  OdkTabs,
  OdkWorkbenchPane,
  odkHueClass,
  type OdkCodeLine,
  type OdkHueId,
  type OdkLocale,
} from "../primitives";

type PkgCategory = "all" | "syntax" | "ui" | "linter";

interface ApmPackage {
  id: string;
  category: Exclude<PkgCategory, "all">;
  name: string;
  version: string;
  startupMs: number;
  downloads: string;
  status: "core" | "verified" | "community";
  desc: { zh: string; en: string };
  snippet: OdkCodeLine[];
}

const APM_PACKAGES: ApmPackage[] = [
  {
    id: "one-dark-ui",
    category: "ui",
    name: "one-dark-ui",
    version: "v1.12.5",
    startupMs: 4.2,
    downloads: "14.8M",
    status: "core",
    desc: {
      zh: "Atom 官方 MIT UI 主题，确立 #282C34 / #21252B 冷静板岩与 2px 晴空蓝标签条。",
      en: "Canonical MIT Atom UI theme establishing #282C34 / #21252B slate and 2px sky tab bars.",
    },
    snippet: [
      {
        tokens: [{ text: "// atom/one-dark-ui · ui-variables.less", tone: "muted", italic: true }],
      },
      {
        active: true,
        git: "modified",
        tokens: [
          { text: "@base-background-color", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "#282c34", tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "@tree-view-background-color", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "#21252b", tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "base16-onedark",
    category: "syntax",
    name: "base16-onedark.yaml",
    version: "v0.11.0",
    startupMs: 1.4,
    downloads: "9.4M",
    status: "core",
    desc: {
      zh: "源自 tinted-theming/schemes (MIT) 的 16 槽标准 OneDark YAML 语义色板。",
      en: "Normalized 16-slot OneDark YAML palette hosted in MIT-licensed tinted-theming/schemes.",
    },
    snippet: [
      { tokens: [{ text: "# tinted-theming/schemes · OneDark", tone: "muted", italic: true }] },
      {
        active: true,
        git: "added",
        tokens: [
          { text: "base0D", tone: "sky" },
          { text: ": ", tone: "cyan" },
          { text: '"61afef"', tone: "sage" },
          { text: "  # One Sky Blue", tone: "muted", italic: true },
        ],
      },
      {
        tokens: [
          { text: "base0E", tone: "lavender" },
          { text: ": ", tone: "cyan" },
          { text: '"c678dd"', tone: "sage" },
          { text: "  # One Lavender", tone: "muted", italic: true },
        ],
      },
    ],
  },
  {
    id: "one-light-ui",
    category: "ui",
    name: "one-light-ui",
    version: "v1.12.2",
    startupMs: 4.0,
    downloads: "6.2M",
    status: "verified",
    desc: {
      zh: "Atom One Light 日间稿纸主题，以 #FAFAFA / #EAEAEB 搭配深化无障碍语法色。",
      en: "Crisp Atom One Light daylight counterpart pairing #FAFAFA / #EAEAEB with AA syntax pigments.",
    },
    snippet: [
      {
        tokens: [{ text: "// atom/one-light-ui · daylight polarity", tone: "muted", italic: true }],
      },
      {
        active: true,
        tokens: [
          { text: "@syntax-background-color", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "#fafafa", tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "@syntax-text-color", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: "#383a42", tone: "gold" },
          { text: ";", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "one-dark-pro-italic",
    category: "syntax",
    name: "one-dark-pro-italic",
    version: "v3.19.0",
    startupMs: 2.1,
    downloads: "11.3M",
    status: "verified",
    desc: {
      zh: "VS Code One Dark Pro 经典斜体语法扩展，为关键词与注释提供清晰节奏。",
      en: "VS Code One Dark Pro italic syntax profile highlighting control keywords and comments.",
    },
    snippet: [
      { tokens: [{ text: "// tokenColors · One Dark Pro Italic", tone: "muted", italic: true }] },
      {
        active: true,
        tokens: [
          { text: '"fontStyle"', tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: '"italic"', tone: "sage" },
          { text: ",", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: '"foreground"', tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: '"#c678dd"', tone: "lavender" },
        ],
      },
    ],
  },
  {
    id: "linter-eslint",
    category: "linter",
    name: "linter-eslint-slate",
    version: "v8.7.1",
    startupMs: 6.8,
    downloads: "5.1M",
    status: "community",
    desc: {
      zh: "行内珊瑚红告警波浪线与麦穗金警告提示，保持 4.79:1 以上可读性。",
      en: "Inline coral error diagnostics and gold lint warnings tuned above 4.79:1 contrast.",
    },
    snippet: [
      { tokens: [{ text: "// linter-eslint · diagnostics map", tone: "muted", italic: true }] },
      {
        active: true,
        git: "deleted",
        tokens: [
          { text: "severity.error", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: '"#e06c75"', tone: "sage" },
        ],
      },
      {
        tokens: [
          { text: "severity.warn", tone: "gold" },
          { text: ": ", tone: "cyan" },
          { text: '"#e5c07b"', tone: "sage" },
        ],
      },
    ],
  },
  {
    id: "git-diff-gutter",
    category: "linter",
    name: "git-diff-gutter",
    version: "v2.4.0",
    startupMs: 2.9,
    downloads: "7.6M",
    status: "verified",
    desc: {
      zh: "在编辑器行号槽绘制 3px 鼠尾草绿、麦穗金与珊瑚红 Git 实时变更竖条。",
      en: "Renders crisp 3px sage, gold, and coral Git diff gutter markers alongside line numbers.",
    },
    snippet: [
      { tokens: [{ text: "// git-diff · gutter bar colors", tone: "muted", italic: true }] },
      {
        active: true,
        git: "added",
        tokens: [
          { text: ".git-line-added", tone: "sage" },
          { text: " { border-left: ", tone: "plain" },
          { text: "3px solid #98c379", tone: "gold" },
          { text: "; }", tone: "plain" },
        ],
      },
    ],
  },
];

export default function OneDarkApmWorkspace({ locale = "zh" }: { locale?: OdkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<OdkHueId>("sky");
  const [category, setCategory] = React.useState<PkgCategory>("all");
  const [query, setQuery] = React.useState("");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState<string>("one-dark-ui");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = APM_PACKAGES.filter((pkg) => {
      if (category !== "all" && pkg.category !== category) return false;
      if (!q) return true;
      return (
        pkg.name.toLowerCase().includes(q) ||
        pkg.version.toLowerCase().includes(q) ||
        pkg.desc.zh.toLowerCase().includes(q) ||
        pkg.desc.en.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) =>
      sortAsc ? a.startupMs - b.startupMs : b.startupMs - a.startupMs
    );
  }, [category, query, sortAsc]);

  const activePkg =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? APM_PACKAGES[0];

  return (
    <div className={`odk-root ${odkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--odk-border)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <OdkBadge tone="accent">APM REGISTRY · TINTED-THEMING</OdkBadge>
            <h1 className="odk-display text-2xl font-bold text-[var(--odk-ink)]">
              {isZh ? "APM 扩展与语法主题工作台" : "APM Package & Theme Registry"}
            </h1>
          </div>
          <OdkHuePicker value={hue} onChange={setHue} locale={locale} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Columns: Searchable & Sortable Package Table */}
          <div className="min-w-0 lg:col-span-7">
            <div className="odk-card space-y-4 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <OdkTabs
                  value={category}
                  onChange={setCategory}
                  ariaLabel={isZh ? "扩展分类" : "Package category"}
                  items={[
                    { id: "all", label: isZh ? "全部" : "All", count: APM_PACKAGES.length },
                    { id: "ui", label: "UI Theme", count: 2 },
                    { id: "syntax", label: "Syntax", count: 2 },
                    { id: "linter", label: "Linter & Git", count: 2 },
                  ]}
                />
                <OdkButton size="sm" variant="tray" onClick={() => setSortAsc((prev) => !prev)}>
                  <OdkIcon icon={ArrowUpDown} size="xs" />
                  {sortAsc
                    ? isZh
                      ? "启动耗时 ↑"
                      : "Startup ↑"
                    : isZh
                      ? "启动耗时 ↓"
                      : "Startup ↓"}
                </OdkButton>
              </div>

              <OdkInput
                label={
                  isZh ? "按扩展名、版本或描述搜索" : "Filter packages by slug, version, or summary"
                }
                placeholder={
                  isZh ? "例如 one-dark、base16 或 git..." : "e.g. one-dark, base16, or git..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              {filtered.length === 0 ? (
                <div className="odk-tray flex flex-col items-center gap-3 p-8 text-center">
                  <OdkIcon icon={Search} size="lg" className="text-[var(--odk-accent-text)]" />
                  <div className="text-sm font-bold text-[var(--odk-ink)]">
                    {isZh ? "未在 APM 仓库中找到匹配扩展" : "No matching packages in APM registry"}
                  </div>
                  <p className="text-xs text-[var(--odk-ink-muted)]">
                    {isZh
                      ? "清除搜索词或切回全部类别即可恢复完整扩展清单。"
                      : "Clear your query or switch back to All categories to restore every package."}
                  </p>
                  <OdkButton
                    size="sm"
                    variant="accent"
                    onClick={() => {
                      setCategory("all");
                      setQuery("");
                    }}
                  >
                    <OdkIcon icon={RotateCcw} size="xs" />
                    {isZh ? "复位筛选" : "Reset Filters"}
                  </OdkButton>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-[4px] border border-[var(--odk-border)]">
                  <table className="odk-mono w-full min-w-[500px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--odk-border)] bg-[var(--odk-bg-deep)] text-[var(--odk-ink-muted)]">
                        <th className="px-3 py-2 font-semibold">{isZh ? "扩展包" : "Package"}</th>
                        <th className="px-3 py-2 font-semibold">{isZh ? "版本" : "Version"}</th>
                        <th className="px-3 py-2 font-semibold">{isZh ? "启动" : "Startup"}</th>
                        <th className="px-3 py-2 font-semibold">{isZh ? "安装量" : "Installs"}</th>
                        <th className="px-3 py-2 font-semibold">{isZh ? "级别" : "Tier"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((pkg) => {
                        const selected = pkg.id === activePkg.id;
                        return (
                          <tr
                            key={pkg.id}
                            onClick={() => setSelectedId(pkg.id)}
                            style={{
                              backgroundColor: selected ? "var(--odk-bg-active)" : "transparent",
                            }}
                            className="odk-transition cursor-pointer border-b border-[var(--odk-border-faint)] hover:bg-[var(--odk-bg-surface)]"
                          >
                            <td className="px-3 py-2.5 font-semibold text-[var(--odk-ink)]">
                              {pkg.name}
                            </td>
                            <td className="px-3 py-2.5 text-[var(--odk-ink-muted)]">
                              {pkg.version}
                            </td>
                            <td className="px-3 py-2.5 text-[var(--odk-cyan-text)]">
                              {pkg.startupMs.toFixed(1)} ms
                            </td>
                            <td className="px-3 py-2.5 text-[var(--odk-ink-sub)]">
                              {pkg.downloads}
                            </td>
                            <td className="px-3 py-2.5">
                              <OdkBadge
                                tone={
                                  pkg.status === "core"
                                    ? "sky"
                                    : pkg.status === "verified"
                                      ? "sage"
                                      : "gold"
                                }
                              >
                                {pkg.status.toUpperCase()}
                              </OdkBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Right 5 Columns: Live Package & Base16 YAML Inspector */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="odk-card space-y-3 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <OdkIcon icon={Package} size="md" className="text-[var(--odk-accent-text)]" />
                  <h2 className="odk-display text-base font-bold text-[var(--odk-ink)]">
                    {activePkg.name}
                  </h2>
                </div>
                <OdkBadge tone="lavender">{activePkg.version}</OdkBadge>
              </div>
              <p className="text-xs leading-relaxed text-[var(--odk-ink-sub)]">
                {isZh ? activePkg.desc.zh : activePkg.desc.en}
              </p>
              <div className="odk-mono flex items-center justify-between border-t border-[var(--odk-border)] pt-2.5 text-xs text-[var(--odk-ink-muted)]">
                <span>Startup: {activePkg.startupMs.toFixed(1)} ms</span>
                <span>Downloads: {activePkg.downloads}</span>
              </div>
            </div>

            <OdkWorkbenchPane
              filename={activePkg.name}
              secondaryTab="package.json"
              language={activePkg.name.endsWith(".yaml") ? "Base16 YAML" : "Less / JSON"}
              lines={activePkg.snippet}
              showTree={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
