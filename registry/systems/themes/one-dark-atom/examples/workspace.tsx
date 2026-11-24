import {
  ArrowUpDown,
  Check,
  Copy,
  Download,
  Package,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import * as React from "react";
import {
  OdkBadge,
  OdkButton,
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

type PkgCategory = "all" | "ui" | "syntax" | "linter";
type SettingsNav = "installed" | "themes" | "updates" | "featured";

interface ApmPackage {
  id: string;
  category: Exclude<PkgCategory, "all">;
  name: string;
  author: string;
  version: string;
  latestVersion?: string;
  startupMs: number;
  downloads: string;
  tier: "core" | "verified" | "community";
  defaultInstalled: boolean;
  desc: { zh: string; en: string };
  snippet: OdkCodeLine[];
}

const APM_PACKAGES: ApmPackage[] = [
  {
    id: "one-dark-ui",
    category: "ui",
    name: "one-dark-ui",
    author: "atom",
    version: "1.12.5",
    startupMs: 4.2,
    downloads: "14.8M",
    tier: "core",
    defaultInstalled: true,
    desc: {
      zh: "Atom 经典冷静板岩 UI 主题，提供 #282c34 编辑画布、#21252b Tree-View 与 2px 晴空蓝标签条。",
      en: "Signature cool-slate Atom UI chrome pairing #282c34 buffers, #21252b Tree-View, and 2px sky tab bars.",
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
    id: "one-dark-syntax",
    category: "syntax",
    name: "one-dark-syntax",
    author: "atom",
    version: "1.8.2",
    latestVersion: "1.9.0",
    startupMs: 1.9,
    downloads: "13.6M",
    tier: "core",
    defaultInstalled: true,
    desc: {
      zh: "以珊瑚红、鼠尾草绿、晴空蓝、薰衣草紫、麦穗金与矿青六色构建舒适语法层次。",
      en: "Balanced six-hue syntax grammar across coral, sage, sky blue, purple, gold, and cyan.",
    },
    snippet: [
      { tokens: [{ text: "// atom/one-dark-syntax · colors.less", tone: "muted", italic: true }] },
      {
        active: true,
        git: "added",
        tokens: [
          { text: "@hue-1", tone: "cyan" },
          { text: ": ", tone: "plain" },
          { text: "#56b6c2", tone: "sage" },
          { text: ";  @hue-2: ", tone: "plain" },
          { text: "#61afef", tone: "sky" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "@hue-3", tone: "lavender" },
          { text: ": ", tone: "plain" },
          { text: "#c678dd", tone: "lavender" },
          { text: ";  @hue-4: ", tone: "plain" },
          { text: "#98c379", tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "one-light-ui",
    category: "ui",
    name: "one-light-ui",
    author: "atom",
    version: "1.12.2",
    startupMs: 4.0,
    downloads: "6.2M",
    tier: "verified",
    defaultInstalled: true,
    desc: {
      zh: "Atom One Light 日间稿纸界面主题，以 #fafafa 画布配 #eaeaeb 侧栏，适合强光环境编码。",
      en: "Crisp Atom One Light daylight chrome pairing #fafafa canvas with #eaeaeb sidebars.",
    },
    snippet: [
      {
        tokens: [{ text: "// atom/one-light-ui · ui-variables.less", tone: "muted", italic: true }],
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
    id: "tree-view-git-status",
    category: "linter",
    name: "tree-view-git-status",
    author: "proton",
    version: "1.5.1",
    latestVersion: "1.6.0",
    startupMs: 2.6,
    downloads: "4.8M",
    tier: "verified",
    defaultInstalled: true,
    desc: {
      zh: "在左侧 Tree-View 项目目录与分支标签同步高亮新增、修改与冲突文件。",
      en: "Highlights modified, staged, and untracked files across the Atom Tree-View explorer.",
    },
    snippet: [
      { tokens: [{ text: "// tree-view-git-status · package.json", tone: "muted", italic: true }] },
      {
        active: true,
        git: "added",
        tokens: [
          { text: '"git-added"', tone: "sage" },
          { text: ": ", tone: "cyan" },
          { text: '"#98c379"', tone: "sage" },
          { text: ",", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: '"git-modified"', tone: "gold" },
          { text: ": ", tone: "cyan" },
          { text: '"#e5c07b"', tone: "gold" },
        ],
      },
    ],
  },
  {
    id: "linter-eslint",
    category: "linter",
    name: "linter-eslint-slate",
    author: "steelbrain",
    version: "8.7.1",
    startupMs: 6.4,
    downloads: "5.1M",
    tier: "community",
    defaultInstalled: false,
    desc: {
      zh: "在缓冲区行内绘制珊瑚红错误波浪线与麦穗金诊断气泡，支持保存时自动修复。",
      en: "Inline coral error squiggles and gold lint tooltips with automatic fix-on-save hooks.",
    },
    snippet: [
      { tokens: [{ text: "// linter-eslint · diagnostics.cson", tone: "muted", italic: true }] },
      {
        active: true,
        git: "deleted",
        tokens: [
          { text: "severityError", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: '"#e06c75"', tone: "sage" },
        ],
      },
      {
        tokens: [
          { text: "severityWarn", tone: "gold" },
          { text: ": ", tone: "cyan" },
          { text: '"#e5c07b"', tone: "sage" },
        ],
      },
    ],
  },
  {
    id: "minimap-git-diff",
    category: "syntax",
    name: "minimap-git-diff",
    author: "atom-minimap",
    version: "4.3.1",
    startupMs: 3.1,
    downloads: "3.9M",
    tier: "community",
    defaultInstalled: false,
    desc: {
      zh: "把 3px Git 行号变更槽映射到代码缩略图，快速定位长文件中的增删改区块。",
      en: "Mirrors 3px sage, gold, and coral Git gutter markers onto the editor minimap overview.",
    },
    snippet: [
      { tokens: [{ text: "// minimap-git-diff · styles.less", tone: "muted", italic: true }] },
      {
        active: true,
        git: "added",
        tokens: [
          { text: ".minimap .git-line-added", tone: "sky" },
          { text: " { background: ", tone: "plain" },
          { text: "#98c379", tone: "sage" },
          { text: "; }", tone: "plain" },
        ],
      },
    ],
  },
];

export default function OneDarkApmWorkspace({ locale = "zh" }: { locale?: OdkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<OdkHueId>("sky");
  const [navSection, setNavSection] = React.useState<SettingsNav>("installed");
  const [category, setCategory] = React.useState<PkgCategory>("all");
  const [query, setQuery] = React.useState("");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState<string>("one-dark-ui");
  const [installedIds, setInstalledIds] = React.useState<string[]>(
    APM_PACKAGES.filter((p) => p.defaultInstalled).map((p) => p.id)
  );
  const [disabledIds, setDisabledIds] = React.useState<string[]>([]);
  const [updatedIds, setUpdatedIds] = React.useState<string[]>([]);
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const pendingUpdates = APM_PACKAGES.filter(
    (p) => p.latestVersion && installedIds.includes(p.id) && !updatedIds.includes(p.id)
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = APM_PACKAGES.filter((pkg) => {
      if (navSection === "installed" && !installedIds.includes(pkg.id)) return false;
      if (navSection === "themes" && pkg.category !== "ui" && pkg.category !== "syntax") {
        return false;
      }
      if (
        navSection === "updates" &&
        !(pkg.latestVersion && installedIds.includes(pkg.id) && !updatedIds.includes(pkg.id))
      ) {
        return false;
      }
      if (category !== "all" && pkg.category !== category) return false;
      if (!q) return true;
      return (
        pkg.name.toLowerCase().includes(q) ||
        pkg.author.toLowerCase().includes(q) ||
        pkg.desc.zh.toLowerCase().includes(q) ||
        pkg.desc.en.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) =>
      sortAsc ? a.startupMs - b.startupMs : b.startupMs - a.startupMs
    );
  }, [navSection, category, query, sortAsc, installedIds, updatedIds]);

  const activePkg =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? APM_PACKAGES[0];

  const isInstalled = (id: string) => installedIds.includes(id);
  const isEnabled = (id: string) => isInstalled(id) && !disabledIds.includes(id);

  const toggleInstall = (id: string) => {
    setBusyId(id);
    window.setTimeout(() => {
      setInstalledIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
      setDisabledIds((prev) => prev.filter((item) => item !== id));
      setBusyId(null);
    }, 280);
  };

  const toggleEnable = (id: string, next: boolean) => {
    setDisabledIds((prev) => (next ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const updatePackage = (id: string) => {
    setBusyId(id);
    window.setTimeout(() => {
      setUpdatedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setBusyId(null);
    }, 320);
  };

  const handleCopyApm = () => {
    const cmd = `apm install ${activePkg.name}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(cmd);
    }
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1500);
  };

  const totalStartup = APM_PACKAGES.filter((p) => isEnabled(p.id)).reduce(
    (sum, p) => sum + p.startupMs,
    0
  );

  return (
    <div className={`odk-root ${odkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1260px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Settings View Header */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--odk-border)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <OdkBadge tone="accent">APM · PACKAGE MANAGER</OdkBadge>
              <OdkBadge tone="cyan">
                {isZh
                  ? `启动总耗时 ${totalStartup.toFixed(1)} ms`
                  : `Boot ${totalStartup.toFixed(1)} ms`}
              </OdkBadge>
              {pendingUpdates.length > 0 ? (
                <OdkBadge tone="gold">
                  {pendingUpdates.length} {isZh ? "个可更新" : "updates"}
                </OdkBadge>
              ) : (
                <OdkBadge tone="sage">{isZh ? "全部最新" : "All up to date"}</OdkBadge>
              )}
            </div>
            <h1 className="odk-display text-2xl font-bold text-[var(--odk-ink)]">
              {isZh ? "Atom 扩展与主题管理台 (apm)" : "Atom Package Manager (apm)"}
            </h1>
          </div>
          <OdkHuePicker value={hue} onChange={setHue} locale={locale} />
        </header>

        {/* Main Atom Settings Shell: Left Nav (2) + Package List (6) + Inspector (4) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Settings Navigation Sidebar */}
          <aside className="min-w-0 space-y-3 lg:col-span-2">
            <div className="odk-card p-2">
              {(
                [
                  {
                    id: "installed" as SettingsNav,
                    label: isZh ? "已安装" : "Installed",
                    count: installedIds.length,
                  },
                  {
                    id: "featured" as SettingsNav,
                    label: isZh ? "扩展商店" : "Registry",
                    count: APM_PACKAGES.length,
                  },
                  {
                    id: "themes" as SettingsNav,
                    label: isZh ? "UI 与语法" : "Themes",
                    count: 4,
                  },
                  {
                    id: "updates" as SettingsNav,
                    label: isZh ? "待更新" : "Updates",
                    count: pendingUpdates.length,
                  },
                ] as const
              ).map((item) => {
                const active = navSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setNavSection(item.id)}
                    style={{
                      borderRadius: "var(--odk-radius-ctrl)",
                      backgroundColor: active ? "var(--odk-bg-active)" : "transparent",
                      borderLeftColor: active ? "var(--odk-accent)" : "transparent",
                    }}
                    className="odk-transition flex w-full cursor-pointer items-center justify-between border-l-2 px-2.5 py-2 text-left text-xs font-semibold hover:bg-[var(--odk-bg-surface)]"
                  >
                    <span
                      className={active ? "text-[var(--odk-ink)]" : "text-[var(--odk-ink-sub)]"}
                    >
                      {item.label}
                    </span>
                    <span className="odk-mono text-[10px] text-[var(--odk-ink-muted)]">
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {pendingUpdates.length > 0 ? (
              <OdkButton
                size="sm"
                variant="accent"
                className="w-full"
                onClick={() => setUpdatedIds(APM_PACKAGES.map((p) => p.id))}
              >
                <OdkIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "全部更新" : "Update All"}</span>
              </OdkButton>
            ) : null}
          </aside>

          {/* Center 6 Columns: Filterable Package Registry & Startup Benchmark */}
          <div className="min-w-0 lg:col-span-6">
            <div className="odk-card space-y-4 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <OdkTabs
                  value={category}
                  onChange={setCategory}
                  ariaLabel={isZh ? "扩展分类" : "Package category"}
                  items={[
                    { id: "all", label: isZh ? "全部" : "All" },
                    { id: "ui", label: "UI" },
                    { id: "syntax", label: "Syntax" },
                    { id: "linter", label: "Linter & Git" },
                  ]}
                />
                <OdkButton size="sm" variant="tray" onClick={() => setSortAsc((prev) => !prev)}>
                  <OdkIcon icon={ArrowUpDown} size="xs" />
                  {sortAsc ? (isZh ? "耗时 ↑" : "Boot ↑") : isZh ? "耗时 ↓" : "Boot ↓"}
                </OdkButton>
              </div>

              <OdkInput
                label={isZh ? "检索 apm 包名、作者或功能" : "Filter apm packages by name or author"}
                placeholder={
                  isZh ? "输入 one-dark、git 或 eslint..." : "Type one-dark, git, eslint..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              {filtered.length === 0 ? (
                <div className="odk-tray flex flex-col items-center gap-3 p-8 text-center">
                  <OdkIcon icon={Search} size="lg" className="text-[var(--odk-accent-text)]" />
                  <div className="text-sm font-bold text-[var(--odk-ink)]">
                    {isZh ? "当前筛选条件下没有扩展包" : "No packages match current filters"}
                  </div>
                  <p className="text-xs text-[var(--odk-ink-muted)]">
                    {isZh
                      ? "重置筛选或切换到「扩展商店」即可浏览全部 apm 主题与工具。"
                      : "Reset filters or switch to Registry to browse every apm package."}
                  </p>
                  <OdkButton
                    size="sm"
                    variant="accent"
                    onClick={() => {
                      setNavSection("featured");
                      setCategory("all");
                      setQuery("");
                    }}
                  >
                    <OdkIcon icon={RotateCcw} size="xs" />
                    {isZh ? "恢复全部扩展" : "Show All Packages"}
                  </OdkButton>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filtered.map((pkg) => {
                    const installed = isInstalled(pkg.id);
                    const enabled = isEnabled(pkg.id);
                    const hasUpdate =
                      Boolean(pkg.latestVersion) && installed && !updatedIds.includes(pkg.id);
                    const active = pkg.id === activePkg.id;
                    const displayedVersion =
                      pkg.latestVersion && updatedIds.includes(pkg.id)
                        ? pkg.latestVersion
                        : pkg.version;

                    return (
                      <article
                        key={pkg.id}
                        onClick={() => setSelectedId(pkg.id)}
                        style={{
                          borderRadius: "var(--odk-radius-ctrl)",
                          borderColor: active ? "var(--odk-accent)" : "var(--odk-border)",
                          backgroundColor: active ? "var(--odk-bg-active)" : "var(--odk-bg-deep)",
                        }}
                        className="odk-transition cursor-pointer border p-3.5 hover:border-[var(--odk-accent)]"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="odk-mono text-xs font-bold text-[var(--odk-ink)]">
                                {pkg.name}
                              </span>
                              <span className="odk-mono text-[11px] text-[var(--odk-ink-muted)]">
                                v{displayedVersion}
                              </span>
                              <OdkBadge
                                tone={
                                  pkg.tier === "core"
                                    ? "sky"
                                    : pkg.tier === "verified"
                                      ? "sage"
                                      : "gold"
                                }
                              >
                                {pkg.tier.toUpperCase()}
                              </OdkBadge>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[var(--odk-ink-sub)]">
                              {isZh ? pkg.desc.zh : pkg.desc.en}
                            </p>
                          </div>

                          <div
                            className="flex shrink-0 items-center gap-1.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {hasUpdate ? (
                              <OdkButton
                                size="sm"
                                variant="sage"
                                loading={busyId === pkg.id}
                                onClick={() => updatePackage(pkg.id)}
                              >
                                <OdkIcon icon={RefreshCw} size="xs" />
                                <span>v{pkg.latestVersion}</span>
                              </OdkButton>
                            ) : null}
                            <OdkButton
                              size="sm"
                              variant={installed ? "outline" : "accent"}
                              loading={busyId === pkg.id && !hasUpdate}
                              onClick={() => toggleInstall(pkg.id)}
                            >
                              <OdkIcon icon={installed ? Trash2 : Download} size="xs" />
                              <span>
                                {installed
                                  ? isZh
                                    ? "卸载"
                                    : "Uninstall"
                                  : isZh
                                    ? "安装"
                                    : "Install"}
                              </span>
                            </OdkButton>
                          </div>
                        </div>

                        <div className="odk-mono mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--odk-border-faint)] pt-2 text-[11px] text-[var(--odk-ink-muted)]">
                          <span>
                            @{pkg.author} · {pkg.downloads}
                          </span>
                          <div className="flex items-center gap-3">
                            <span className="text-[var(--odk-cyan-text)]">
                              {pkg.startupMs.toFixed(1)} ms
                            </span>
                            {installed ? (
                              <span
                                className={
                                  enabled
                                    ? "font-semibold text-[var(--odk-sage-text)]"
                                    : "text-[var(--odk-ink-muted)]"
                                }
                              >
                                {enabled
                                  ? isZh
                                    ? "已启用"
                                    : "Enabled"
                                  : isZh
                                    ? "已停用"
                                    : "Disabled"}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right 4 Columns: Live Package Inspector & Source Preview */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            <div className="odk-card space-y-3.5 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <OdkIcon icon={Package} size="md" className="text-[var(--odk-accent-text)]" />
                  <h2 className="odk-mono truncate text-sm font-bold text-[var(--odk-ink)]">
                    {activePkg.name}
                  </h2>
                </div>
                <OdkBadge tone="lavender">v{activePkg.version}</OdkBadge>
              </div>

              <p className="text-xs leading-relaxed text-[var(--odk-ink-sub)]">
                {isZh ? activePkg.desc.zh : activePkg.desc.en}
              </p>

              {isInstalled(activePkg.id) ? (
                <OdkToggle
                  checked={isEnabled(activePkg.id)}
                  onChange={(next) => toggleEnable(activePkg.id, next)}
                  label={isZh ? "启用该扩展包" : "Enable Package"}
                  hint={`~/.proton/packages/${activePkg.name}`}
                />
              ) : null}

              <div
                style={{
                  borderColor: "var(--odk-border)",
                  backgroundColor: "var(--odk-bg-deep)",
                  borderRadius: "var(--odk-radius-ctrl)",
                }}
                className="flex items-center justify-between gap-2 border px-3 py-2"
              >
                <code className="odk-mono truncate text-xs text-[var(--odk-ink)]">
                  <span className="text-[var(--odk-accent-text)]">$ </span>
                  apm install {activePkg.name}
                </code>
                <button
                  type="button"
                  onClick={handleCopyApm}
                  className="odk-mono cursor-pointer text-[11px] font-semibold text-[var(--odk-accent-text)] hover:underline"
                >
                  {copiedCmd ? (
                    <span className="inline-flex items-center gap-1 text-[var(--odk-sage-text)]">
                      <OdkIcon icon={Check} size="xs" />
                      {isZh ? "已复制" : "Copied"}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <OdkIcon icon={Copy} size="xs" />
                      {isZh ? "复制" : "Copy"}
                    </span>
                  )}
                </button>
              </div>
            </div>

            <OdkWorkbenchPane
              filename={activePkg.name}
              secondaryTab="package.json"
              language={activePkg.category === "ui" ? "Less Stylesheet" : "Atom Package"}
              lines={activePkg.snippet}
              showTree={false}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}
