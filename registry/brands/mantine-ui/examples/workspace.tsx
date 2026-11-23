import {
  Check,
  Command,
  CornerDownLeft,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";
import {
  MantineBadge,
  MantineButton,
  MantineKbd,
  MantinePaper,
  type MantineTone,
  OpenForgeMark,
} from "../primitives";

type ModuleStatus = "stable" | "beta" | "deprecated";

interface HookEntry {
  id: string;
  name: string;
  pkg: string;
  size: string;
  status: ModuleStatus;
  signature: string;
  summary: { zh: string; en: string };
}

const INITIAL_HOOKS: HookEntry[] = [
  {
    id: "hk-1",
    name: "useSpotlight",
    pkg: "@openforge/spotlight",
    size: "2.9 kB",
    status: "stable",
    signature: "useSpotlight({ shortcut: 'mod + K', fuzzy: true })",
    summary: {
      zh: "全局命令面板控制器，支持模糊匹配、分组快捷键与异步指令流。",
      en: "Global command palette controller with fuzzy matching, grouped shortcuts, and async actions.",
    },
  },
  {
    id: "hk-2",
    name: "useForm",
    pkg: "@openforge/form",
    size: "4.1 kB",
    status: "stable",
    signature: "useForm<T>({ mode: 'uncontrolled', validateInputOnBlur: true })",
    summary: {
      zh: "高性能非受控/受控双模表单引擎，支持字段级验证与自动聚焦错误项。",
      en: "High-performance controlled/uncontrolled form manager with field-level schema validation.",
    },
  },
  {
    id: "hk-3",
    name: "useHotkeys",
    pkg: "@openforge/hooks",
    size: "1.1 kB",
    status: "stable",
    signature: "useHotkeys([['mod+J', toggleColorScheme], ['mod+K', open]])",
    summary: {
      zh: "声明式跨平台组合键绑定，自动适配 macOS ⌘ 与 Windows Ctrl。",
      en: "Declarative cross-platform keyboard bindings translating mod to ⌘ on macOS and Ctrl elsewhere.",
    },
  },
  {
    id: "hk-4",
    name: "useColorScheme",
    pkg: "@openforge/hooks",
    size: "0.7 kB",
    status: "beta",
    signature: "useColorScheme('light', { getInitialValueInEffect: false })",
    summary: {
      zh: "同步系统 prefers-color-scheme 与本地持久化偏好，消除 SSR 闪烁。",
      en: "Synchronizes prefers-color-scheme and persisted theme preferences with zero SSR flicker.",
    },
  },
  {
    id: "hk-5",
    name: "useScrollLockLegacy",
    pkg: "@openforge/hooks",
    size: "0.9 kB",
    status: "deprecated",
    signature: "useScrollLockLegacy(opened) // migrate to RemoveScroll",
    summary: {
      zh: "旧版滚动锁定钩子，计划于 v8 移除，请迁移至原生滚动锁容器。",
      en: "Legacy scroll lock helper scheduled for removal in v8; migrate to native lock wrapper.",
    },
  },
];

interface SpotlightCommand {
  id: string;
  group: { zh: string; en: string };
  label: { zh: string; en: string };
  shortcut: string;
  action: () => void;
}

export default function MantineWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [hooks] = React.useState<HookEntry[]>(INITIAL_HOOKS);
  const [tableQuery, setTableQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | ModuleStatus>("all");
  const [selectedId, setSelectedId] = React.useState<string>("hk-1");
  const [checkedIds, setCheckedIds] = React.useState<string[]>(["hk-1", "hk-2"]);

  // Signature interactive Spotlight Command Palette state
  const [spotlightOpen, setSpotlightOpen] = React.useState(true);
  const [spotlightQuery, setSpotlightQuery] = React.useState("");
  const [lastCommand, setLastCommand] = React.useState<string | null>(null);

  const commands: SpotlightCommand[] = [
    {
      id: "cmd-spotlight",
      group: { zh: "工作区导航", en: "Navigation" },
      label: { zh: "检查 useSpotlight 命令控制器", en: "Inspect useSpotlight Controller" },
      shortcut: "⌘ 1",
      action: () => {
        setSelectedId("hk-1");
        setLastCommand(isZh ? "已聚焦 useSpotlight 属性面板" : "Focused useSpotlight inspector");
      },
    },
    {
      id: "cmd-forms",
      group: { zh: "工作区导航", en: "Navigation" },
      label: { zh: "检查 useForm 校验钩子", en: "Inspect useForm Validation Hook" },
      shortcut: "⌘ 2",
      action: () => {
        setSelectedId("hk-2");
        setLastCommand(isZh ? "已聚焦 useForm 表单引擎" : "Focused useForm inspector");
      },
    },
    {
      id: "cmd-stable",
      group: { zh: "快速筛选", en: "Quick Filters" },
      label: { zh: "仅显示 Stable 稳定版本模块", en: "Filter Stable Modules Only" },
      shortcut: "F S",
      action: () => {
        setStatusFilter("stable");
        setLastCommand(isZh ? "已筛选状态：Stable" : "Filtered status: Stable");
      },
    },
    {
      id: "cmd-reset",
      group: { zh: "快速筛选", en: "Quick Filters" },
      label: { zh: "重置所有表格筛选条件", en: "Reset All Table Filters" },
      shortcut: "R A",
      action: () => {
        setTableQuery("");
        setStatusFilter("all");
        setLastCommand(isZh ? "已重置全部筛选条件" : "All filters reset");
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) => {
    const q = spotlightQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      cmd.label.zh.toLowerCase().includes(q) ||
      cmd.label.en.toLowerCase().includes(q) ||
      cmd.group.en.toLowerCase().includes(q)
    );
  });

  const filteredHooks = hooks.filter((item) => {
    const matchStatus = statusFilter === "all" || item.status === statusFilter;
    const q = tableQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.pkg.toLowerCase().includes(q) ||
      item.summary.zh.toLowerCase().includes(q) ||
      item.summary.en.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const inspected = hooks.find((h) => h.id === selectedId) ?? hooks[0];

  const toggleChecked = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const statusMeta = (status: ModuleStatus): { label: string; tone: MantineTone } => {
    if (status === "stable") return { label: isZh ? "稳定" : "Stable", tone: "success" };
    if (status === "beta") return { label: "Beta", tone: "blue" };
    return { label: isZh ? "已弃用" : "Deprecated", tone: "warning" };
  };

  return (
    <div
      style={{
        backgroundColor: "var(--mnt-bg-canvas)",
        color: "var(--mnt-ink)",
        fontFamily: "var(--mnt-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Workbench Navigation with Spotlight Trigger */}
      <header
        style={{
          backgroundColor: "var(--mnt-bg-surface)",
          borderColor: "var(--mnt-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <OpenForgeMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold">
                {isZh ? "Spotlight ⌘K 与 Hook 工作台" : "Spotlight ⌘K & Hook Workbench"}
              </h1>
              <p className="text-[11px] text-[var(--mnt-ink-muted)]">
                {isZh
                  ? "实时模糊命令面板 · 包体积审计 · 属性签名检查"
                  : "Live fuzzy Spotlight palette · bundle audit · hook signature inspector"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <MantineButton
              variant={spotlightOpen ? "light" : "default"}
              size="xs"
              onClick={() => setSpotlightOpen((v) => !v)}
            >
              <Command size={13} />
              <span>
                {spotlightOpen ? (isZh ? "收起 Spotlight" : "Hide Spotlight") : "Spotlight"}
              </span>
              <MantineKbd>⌘ K</MantineKbd>
            </MantineButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Signature Interactive Spotlight Command Palette */}
        {spotlightOpen ? (
          <div
            style={{
              backgroundColor: "var(--mnt-bg-spotlight)",
              borderColor: "var(--mnt-primary-border)",
              borderRadius: "var(--mnt-radius-md)",
              boxShadow: "var(--mnt-shadow-spotlight)",
            }}
            className="mnt-spotlight-in overflow-hidden border"
          >
            <div
              style={{ borderColor: "var(--mnt-border)" }}
              className="flex items-center gap-2.5 border-b px-3.5 py-2.5"
            >
              <Search size={16} style={{ color: "var(--mnt-primary-ink)" }} className="shrink-0" />
              <input
                type="text"
                value={spotlightQuery}
                onChange={(e) => setSpotlightQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "Spotlight 模糊检索：输入 useForm / Stable / 重置..."
                    : "Spotlight search: type useForm, Stable, or Reset..."
                }
                aria-label={isZh ? "Spotlight 命令搜索" : "Spotlight command search"}
                style={{ color: "var(--mnt-ink)" }}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--mnt-ink-muted)]"
              />
              {spotlightQuery ? (
                <button
                  type="button"
                  onClick={() => setSpotlightQuery("")}
                  aria-label="Clear Spotlight query"
                  className="mnt-ctrl mnt-focus cursor-pointer rounded p-1 text-[var(--mnt-ink-muted)] hover:bg-[var(--mnt-bg-subtle)]"
                >
                  <X size={14} />
                </button>
              ) : null}
              <MantineKbd>ESC</MantineKbd>
            </div>

            <div className="grid grid-cols-1 gap-1.5 p-2 sm:grid-cols-2">
              {filteredCommands.length === 0 ? (
                <div className="col-span-full flex flex-wrap items-center justify-between gap-2 px-3 py-3 text-xs text-[var(--mnt-ink-muted)]">
                  <span>
                    {isZh
                      ? `未匹配到命令 "${spotlightQuery}"`
                      : `No Spotlight commands matched "${spotlightQuery}"`}
                  </span>
                  <MantineButton variant="subtle" size="xs" onClick={() => setSpotlightQuery("")}>
                    {isZh ? "清空输入" : "Clear Query"}
                  </MantineButton>
                </div>
              ) : (
                filteredCommands.map((cmd, idx) => (
                  <button
                    key={cmd.id}
                    type="button"
                    onClick={cmd.action}
                    style={{
                      backgroundColor: idx === 0 ? "var(--mnt-primary-soft)" : "transparent",
                      color: idx === 0 ? "var(--mnt-primary-ink-soft)" : "var(--mnt-ink)",
                      borderRadius: "var(--mnt-radius-sm)",
                    }}
                    className="mnt-ctrl mnt-focus flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs hover:bg-[var(--mnt-primary-soft)]"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-semibold">
                        {isZh ? cmd.label.zh : cmd.label.en}
                      </div>
                      <div className="text-[10px] opacity-80">
                        {isZh ? cmd.group.zh : cmd.group.en}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <MantineKbd>{cmd.shortcut}</MantineKbd>
                      <CornerDownLeft size={12} className="opacity-70" />
                    </div>
                  </button>
                ))
              )}
            </div>

            {lastCommand ? (
              <div
                style={{
                  backgroundColor: "var(--mnt-bg-subtle)",
                  borderColor: "var(--mnt-border)",
                }}
                className="flex items-center justify-between border-t px-3.5 py-1.5 text-[11px] text-[var(--mnt-ink-secondary)]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles size={12} style={{ color: "var(--mnt-primary-ink)" }} />
                  <span>{lastCommand}</span>
                </span>
                <span style={{ fontFamily: "var(--mnt-font-mono)" }} className="mnt-tabular">
                  1.4 ms
                </span>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Split Workbench: Hook Inventory Table + Right API Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <MantinePaper className="space-y-4 p-4 sm:p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="relative min-w-[200px] flex-1">
                <Search
                  size={14}
                  style={{ color: "var(--mnt-ink-muted)" }}
                  className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                />
                <input
                  type="text"
                  value={tableQuery}
                  onChange={(e) => setTableQuery(e.target.value)}
                  placeholder={isZh ? "筛选 Hook 或包名..." : "Filter hooks or packages..."}
                  aria-label={isZh ? "筛选模块清单" : "Filter module inventory"}
                  style={{
                    backgroundColor: "var(--mnt-bg-surface)",
                    borderColor: "var(--mnt-border-strong)",
                    color: "var(--mnt-ink)",
                    borderRadius: "var(--mnt-radius-sm)",
                  }}
                  className="mnt-ctrl mnt-focus h-8 w-full border pr-3 pl-8 text-xs"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(["all", "stable", "beta", "deprecated"] as const).map((st) => (
                  <MantineButton
                    key={st}
                    size="xs"
                    variant={statusFilter === st ? "light" : "subtle"}
                    onClick={() => setStatusFilter(st)}
                  >
                    <span className="capitalize">{st === "all" && isZh ? "全部" : st}</span>
                  </MantineButton>
                ))}
              </div>
            </div>

            {filteredHooks.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--mnt-bg-subtle)",
                  borderColor: "var(--mnt-border)",
                  borderRadius: "var(--mnt-radius-sm)",
                }}
                className="flex flex-col items-center justify-center gap-2.5 border border-dashed px-4 py-8 text-center"
              >
                <p className="text-xs text-[var(--mnt-ink-secondary)]">
                  {isZh
                    ? "当前筛选条件下未找到匹配 Hook 模块。"
                    : "No hook modules match the active search or status filter."}
                </p>
                <MantineButton
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    setTableQuery("");
                    setStatusFilter("all");
                  }}
                >
                  <RotateCcw size={12} />
                  <span>{isZh ? "重置筛选条件" : "Reset Filters"}</span>
                </MantineButton>
              </div>
            ) : (
              <div
                style={{
                  borderColor: "var(--mnt-border)",
                  borderRadius: "var(--mnt-radius-sm)",
                }}
                className="overflow-x-auto border"
              >
                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--mnt-bg-subtle)",
                        borderColor: "var(--mnt-border)",
                        color: "var(--mnt-ink-muted)",
                      }}
                      className="border-b font-semibold"
                    >
                      <th className="w-9 px-3 py-2.5">{isZh ? "选" : "Sel"}</th>
                      <th className="px-3 py-2.5">Hook</th>
                      <th className="px-3 py-2.5">{isZh ? "所属包" : "Package"}</th>
                      <th className="px-3 py-2.5">{isZh ? "体积" : "Gzip"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "Status"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--mnt-border)]">
                    {filteredHooks.map((row) => {
                      const active = row.id === inspected.id;
                      const checked = checkedIds.includes(row.id);
                      const meta = statusMeta(row.status);
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          style={{
                            backgroundColor: active ? "var(--mnt-primary-soft)" : "transparent",
                          }}
                          className="mnt-ctrl cursor-pointer hover:bg-[var(--mnt-bg-hover)]"
                        >
                          <td className="px-3 py-2.5">
                            <button
                              type="button"
                              aria-label={`Toggle ${row.name}`}
                              aria-pressed={checked}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleChecked(row.id);
                              }}
                              style={{
                                backgroundColor: checked
                                  ? "var(--mnt-primary)"
                                  : "var(--mnt-bg-surface)",
                                borderColor: checked
                                  ? "var(--mnt-primary)"
                                  : "var(--mnt-border-strong)",
                                color: "var(--mnt-ink-on-primary)",
                                borderRadius: "var(--mnt-radius-xs)",
                              }}
                              className="mnt-focus flex h-4 w-4 cursor-pointer items-center justify-center border"
                            >
                              {checked ? <Check size={11} /> : null}
                            </button>
                          </td>
                          <td
                            style={{ fontFamily: "var(--mnt-font-mono)" }}
                            className="px-3 py-2.5 font-semibold text-[var(--mnt-ink)]"
                          >
                            {row.name}
                          </td>
                          <td className="px-3 py-2.5 text-[var(--mnt-ink-secondary)]">{row.pkg}</td>
                          <td
                            style={{ fontFamily: "var(--mnt-font-mono)" }}
                            className="mnt-tabular px-3 py-2.5 text-[var(--mnt-ink-secondary)]"
                          >
                            {row.size}
                          </td>
                          <td className="px-3 py-2.5">
                            <MantineBadge tone={meta.tone}>{meta.label}</MantineBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--mnt-ink-muted)]">
              <span className="mnt-tabular">
                {isZh
                  ? `已勾选 ${checkedIds.length} 项待打包导出 · 显示 ${filteredHooks.length}/${hooks.length}`
                  : `${checkedIds.length} selected for bundle · showing ${filteredHooks.length}/${hooks.length}`}
              </span>
              <MantineButton variant="outline" size="xs" onClick={() => setCheckedIds([])}>
                {isZh ? "清空勾选" : "Clear Selection"}
              </MantineButton>
            </div>
          </MantinePaper>

          {/* Right API Signature Inspector */}
          <MantinePaper elevated className="mnt-panel-in space-y-4 p-5 lg:col-span-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--mnt-border)] pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--mnt-ink)]">
                <Terminal size={14} style={{ color: "var(--mnt-primary-ink)" }} />
                <span>{isZh ? "实时 API 检查器" : "Live API Inspector"}</span>
              </span>
              <MantineBadge tone={statusMeta(inspected.status).tone}>
                {statusMeta(inspected.status).label}
              </MantineBadge>
            </div>

            <div className="space-y-1.5">
              <div
                style={{ fontFamily: "var(--mnt-font-mono)" }}
                className="text-base font-bold text-[var(--mnt-primary-ink)]"
              >
                {inspected.name}
              </div>
              <div className="text-xs text-[var(--mnt-ink-muted)]">{inspected.pkg}</div>
              <p className="pt-1 text-xs leading-relaxed text-[var(--mnt-ink-secondary)]">
                {isZh ? inspected.summary.zh : inspected.summary.en}
              </p>
            </div>

            <div
              style={{
                backgroundColor: "var(--mnt-bg-subtle)",
                borderColor: "var(--mnt-border)",
                borderRadius: "var(--mnt-radius-sm)",
                fontFamily: "var(--mnt-font-mono)",
              }}
              className="overflow-x-auto border p-3 text-[11px] leading-relaxed text-[var(--mnt-ink)]"
            >
              <code>{inspected.signature}</code>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <MantineButton
                variant="filled"
                size="xs"
                onClick={() =>
                  setLastCommand(
                    isZh ? `已复制 ${inspected.name} 签名` : `Copied ${inspected.name} signature`
                  )
                }
              >
                {isZh ? "复制调用模板" : "Copy Snippet"}
              </MantineButton>
              <MantineButton variant="light" size="xs" onClick={() => setSpotlightOpen(true)}>
                {isZh ? "在 Spotlight 中打开" : "Open in Spotlight"}
              </MantineButton>
            </div>
          </MantinePaper>
        </div>
      </main>
    </div>
  );
}
