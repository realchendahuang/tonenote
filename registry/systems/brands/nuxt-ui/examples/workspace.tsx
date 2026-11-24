import {
  Activity,
  Command,
  GitBranch,
  RefreshCw,
  RotateCcw,
  Search,
  Server,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  NuxtAlert,
  NuxtBadge,
  NuxtButton,
  NuxtCard,
  type NuxtCommandItem,
  NuxtCommandPalette,
  NuxtKbd,
  NuxtTabs,
  VervePrismMark,
} from "../primitives";

type EnvFilter = "all" | "production" | "preview" | "degraded";

interface EdgeDeployment {
  id: string;
  service: string;
  region: string;
  branch: string;
  commit: string;
  env: "production" | "preview" | "degraded";
  latencyMs: number;
  updated: { zh: string; en: string };
  note: { zh: string; en: string };
}

const INITIAL_DEPLOYMENTS: EdgeDeployment[] = [
  {
    id: "dep-sin1",
    service: "vervekit-docs-web",
    region: "sin1 · Singapore",
    branch: "main",
    commit: "a84c21f",
    env: "production",
    latencyMs: 12,
    updated: { zh: "3 分钟前", en: "3m ago" },
    note: {
      zh: "Tailwind v4 @theme 静态抽离完成，首字节延迟下降 18%。",
      en: "Tailwind v4 @theme static extraction shipped; TTFB reduced by 18%.",
    },
  },
  {
    id: "dep-hnd1",
    service: "vervekit-api-gateway",
    region: "hnd1 · Tokyo",
    branch: "main",
    commit: "9f13e0b",
    env: "production",
    latencyMs: 16,
    updated: { zh: "11 分钟前", en: "11m ago" },
    note: {
      zh: "Nitro KV 缓存命中率 98.4%，零冷启动告警。",
      en: "Nitro KV cache hit ratio at 98.4% with zero cold-start alerts.",
    },
  },
  {
    id: "dep-fra1",
    service: "vervekit-playground",
    region: "fra1 · Frankfurt",
    branch: "feat/command-palette",
    commit: "4c77d9a",
    env: "preview",
    latencyMs: 24,
    updated: { zh: "27 分钟前", en: "27m ago" },
    note: {
      zh: "Reka UI 命令面板 PR #412 隔离预览环境，已通过键盘焦点校验。",
      en: "Isolated preview for Reka UI command palette PR #412; focus audit passed.",
    },
  },
  {
    id: "dep-iad1",
    service: "vervekit-image-proxy",
    region: "iad1 · Virginia",
    branch: "fix/avif-header",
    commit: "1d04b5e",
    env: "degraded",
    latencyMs: 184,
    updated: { zh: "42 分钟前", en: "42m ago" },
    note: {
      zh: "上游 AVIF 编码队列短暂堆积，建议触发区域重部署或切换回退管道。",
      en: "Upstream AVIF worker backlog detected; trigger region redeploy or fallback.",
    },
  },
];

export default function NuxtUiWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [deployments, setDeployments] = React.useState<EdgeDeployment[]>(INITIAL_DEPLOYMENTS);
  const [envFilter, setEnvFilter] = React.useState<EnvFilter>("all");
  const [search, setSearch] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("dep-sin1");
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [redeployingId, setRedeployingId] = React.useState<string | null>(null);
  const [bannerMsg, setBannerMsg] = React.useState<string | null>(null);

  const filtered = deployments.filter((d) => {
    if (envFilter !== "all" && d.env !== envFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      d.service.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q) ||
      d.branch.toLowerCase().includes(q) ||
      d.commit.toLowerCase().includes(q)
    );
  });

  const selected = deployments.find((d) => d.id === selectedId) ?? deployments[0];

  const handleRedeploy = (id: string) => {
    setRedeployingId(id);
    window.setTimeout(() => {
      setDeployments((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                env: "production",
                latencyMs: Math.max(11, Math.min(d.latencyMs, 19)),
                updated: { zh: "刚刚", en: "Just now" },
              }
            : d
        )
      );
      setRedeployingId(null);
      setBannerMsg(
        isZh
          ? `节点 ${id} 已完成零停机边缘重建并恢复绿色健康状态。`
          : `Node ${id} rebuilt cleanly with zero downtime and returned to healthy status.`
      );
    }, 650);
  };

  const commandItems: NuxtCommandItem[] = [
    ...deployments.map((d) => ({
      id: `jump-${d.id}`,
      group: isZh ? "边缘部署" : "Deployments",
      label: d.service,
      hint: `${d.region} · ${d.commit}`,
      shortcut: "↵",
    })),
    {
      id: "filter-degraded",
      group: isZh ? "快捷筛选" : "Quick Filter",
      label: isZh ? "仅查看异常降级节点" : "Filter degraded edge regions",
      hint: "env:degraded",
      shortcut: "G D",
    },
    {
      id: "reset-all",
      group: isZh ? "快捷筛选" : "Quick Filter",
      label: isZh ? "清除所有过滤条件" : "Reset all workspace filters",
      hint: "env:all",
      shortcut: "G A",
    },
  ];

  const handleCommandSelect = (item: NuxtCommandItem) => {
    if (item.id === "filter-degraded") {
      setEnvFilter("degraded");
      setSearch("");
      return;
    }
    if (item.id === "reset-all") {
      setEnvFilter("all");
      setSearch("");
      return;
    }
    const targetId = item.id.replace("jump-", "");
    setSelectedId(targetId);
    setBannerMsg(
      isZh
        ? `已通过 ⌘K 命令面板聚焦服务：${item.label}`
        : `Focused service via Cmd+K: ${item.label}`
    );
  };

  const statusBadge = (env: EdgeDeployment["env"]) => {
    if (env === "production") {
      return (
        <NuxtBadge tone="emerald" variant="subtle">
          {isZh ? "生产运行中" : "Production"}
        </NuxtBadge>
      );
    }
    if (env === "preview") {
      return (
        <NuxtBadge tone="info" variant="subtle">
          {isZh ? "预览分支" : "Preview"}
        </NuxtBadge>
      );
    }
    return (
      <NuxtBadge tone="warning" variant="subtle">
        {isZh ? "延迟告警" : "Degraded"}
      </NuxtBadge>
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nux-bg-canvas)",
        color: "var(--nux-ink)",
        fontFamily: "var(--nux-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* UDashboardPanel Top Toolbar */}
      <header
        style={{
          backgroundColor: "var(--nux-bg-surface)",
          borderColor: "var(--nux-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <VervePrismMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold">
                {isZh ? "VerveKit 边缘部署控制台" : "VerveKit Edge Console"}
              </div>
              <div style={{ color: "var(--nux-ink-muted)" }} className="truncate text-[11px]">
                {isZh ? "UDashboardPanel · Nitro 全球节点" : "UDashboardPanel · Global Nitro PoPs"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NuxtButton variant="subtle" size="sm" onClick={() => setPaletteOpen(true)}>
              <Command size={14} />
              <span>{isZh ? "命令面板" : "Commands"}</span>
              <NuxtKbd>⌘K</NuxtKbd>
            </NuxtButton>
            <NuxtButton
              variant="solid"
              size="sm"
              loading={redeployingId === selected.id}
              onClick={() => handleRedeploy(selected.id)}
            >
              <RefreshCw size={13} />
              <span>{isZh ? "重建选中节点" : "Rebuild Node"}</span>
            </NuxtButton>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* UDashboardSidebar Rail */}
        <aside className="min-w-0 lg:col-span-3">
          <nav
            aria-label={isZh ? "控制台侧栏导航" : "Dashboard sidebar"}
            style={{
              backgroundColor: "var(--nux-bg-surface)",
              borderColor: "var(--nux-border)",
              borderRadius: "var(--nux-radius-lg)",
            }}
            className="space-y-1 border p-3"
          >
            <div
              style={{ color: "var(--nux-ink-muted)", fontFamily: "var(--nux-font-mono)" }}
              className="px-2.5 py-1.5 text-[10.5px] font-semibold uppercase"
            >
              {isZh ? "Nitro 集群导航" : "Nitro Cluster"}
            </div>
            {(
              [
                { id: "all", zh: "边缘部署清单", en: "Deployments", count: deployments.length },
                {
                  id: "production",
                  zh: "生产节点",
                  en: "Production",
                  count: deployments.filter((d) => d.env === "production").length,
                },
                {
                  id: "preview",
                  zh: "预览环境",
                  en: "Preview PRs",
                  count: deployments.filter((d) => d.env === "preview").length,
                },
                {
                  id: "degraded",
                  zh: "异常告警",
                  en: "Degraded",
                  count: deployments.filter((d) => d.env === "degraded").length,
                },
              ] as const
            ).map((navItem) => {
              const active = envFilter === navItem.id;
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => setEnvFilter(navItem.id)}
                  style={{
                    backgroundColor: active ? "var(--nux-primary-soft)" : "transparent",
                    color: active ? "var(--nux-primary-ink-soft)" : "var(--nux-ink-secondary)",
                    borderColor: active ? "var(--nux-primary-border)" : "transparent",
                    borderRadius: "var(--nux-radius-sm)",
                  }}
                  className="nux-ctrl nux-focus flex w-full cursor-pointer items-center justify-between border px-2.5 py-2 text-xs font-semibold"
                >
                  <span>{isZh ? navItem.zh : navItem.en}</span>
                  <span
                    style={{ fontFamily: "var(--nux-font-mono)" }}
                    className="nux-tabular text-[11px]"
                  >
                    {navItem.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0 space-y-5 lg:col-span-9">
          {bannerMsg && (
            <NuxtAlert
              tone="emerald"
              title={isZh ? "控制台操作已同步" : "Console Action Applied"}
              description={bannerMsg}
            />
          )}

          {/* Filter & Search Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <NuxtTabs
              ariaLabel={isZh ? "环境筛选" : "Environment filter"}
              value={envFilter}
              onChange={setEnvFilter}
              options={[
                { value: "all", label: isZh ? "全部节点" : "All Regions" },
                { value: "production", label: isZh ? "生产环境" : "Production" },
                { value: "preview", label: isZh ? "预览分支" : "Preview" },
                { value: "degraded", label: isZh ? "延迟告警" : "Degraded" },
              ]}
            />

            <div className="relative w-full sm:w-64">
              <Search
                size={14}
                style={{ color: "var(--nux-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label={isZh ? "搜索服务或分支" : "Search services or branches"}
                placeholder={
                  isZh ? "搜索服务、区域或提交哈希..." : "Filter service, region, commit..."
                }
                style={{
                  backgroundColor: "var(--nux-bg-surface)",
                  color: "var(--nux-ink)",
                  borderColor: "var(--nux-border-strong)",
                  borderRadius: "var(--nux-radius-sm)",
                }}
                className="nux-ctrl nux-focus h-8 w-full border pr-3 pl-8 text-xs sm:text-[13px]"
              />
            </div>
          </div>

          {/* Main Split: Deployment Inventory Table + Node Inspector */}
          <div className="grid gap-5 lg:grid-cols-12">
            <NuxtCard variant="surface" className="overflow-hidden lg:col-span-8">
              <div
                style={{ borderColor: "var(--nux-border)" }}
                className="flex items-center justify-between border-b px-4 py-3"
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Server size={15} style={{ color: "var(--nux-primary-ink)" }} />
                  <span>{isZh ? "边缘发布清单" : "Edge Deployment Inventory"}</span>
                </div>
                <span
                  style={{ color: "var(--nux-ink-muted)", fontFamily: "var(--nux-font-mono)" }}
                  className="nux-tabular text-xs"
                >
                  {filtered.length}/{deployments.length}
                </span>
              </div>

              {filtered.length === 0 ? (
                <div className="space-y-3 px-4 py-10 text-center">
                  <p style={{ color: "var(--nux-ink-muted)" }} className="text-sm">
                    {isZh
                      ? "当前筛选条件下没有匹配的边缘节点。"
                      : "No edge deployments match the active filters."}
                  </p>
                  <NuxtButton
                    variant="subtle"
                    size="sm"
                    onClick={() => {
                      setEnvFilter("all");
                      setSearch("");
                    }}
                  >
                    <RotateCcw size={13} />
                    {isZh ? "重置全部筛选" : "Reset filters"}
                  </NuxtButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--nux-bg-subtle)",
                          borderColor: "var(--nux-border)",
                          color: "var(--nux-ink-muted)",
                        }}
                        className="border-b"
                      >
                        <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                          {isZh ? "服务与区域" : "Service / PoP"}
                        </th>
                        <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                          {isZh ? "状态" : "Status"}
                        </th>
                        <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                          {isZh ? "分支" : "Branch"}
                        </th>
                        <th className="px-4 py-2.5 text-right font-semibold whitespace-nowrap">
                          {isZh ? "P95 延迟" : "P95 TTFB"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row) => {
                        const active = row.id === selected.id;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            style={{
                              backgroundColor: active ? "var(--nux-primary-soft)" : "transparent",
                              borderColor: "var(--nux-border)",
                            }}
                            className="nux-ctrl cursor-pointer border-b last:border-b-0"
                          >
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div
                                style={{
                                  color: active ? "var(--nux-primary-ink-soft)" : "var(--nux-ink)",
                                }}
                                className="font-semibold"
                              >
                                {row.service}
                              </div>
                              <div
                                style={{ color: "var(--nux-ink-muted)" }}
                                className="text-[11px]"
                              >
                                {row.region}
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">{statusBadge(row.env)}</td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span
                                style={{
                                  color: "var(--nux-ink-secondary)",
                                  fontFamily: "var(--nux-font-mono)",
                                }}
                                className="inline-flex items-center gap-1 text-xs"
                              >
                                <GitBranch size={12} />
                                {row.branch}
                              </span>
                            </td>
                            <td
                              style={{
                                color:
                                  row.latencyMs > 100
                                    ? "var(--nux-warning-ink)"
                                    : "var(--nux-primary-ink)",
                                fontFamily: "var(--nux-font-mono)",
                              }}
                              className="nux-tabular px-4 py-3 text-right font-bold whitespace-nowrap"
                            >
                              {row.latencyMs} ms
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </NuxtCard>

            {/* Right Spotlight Inspector */}
            <NuxtCard variant="spotlight" className="nux-fade-in space-y-4 p-5 lg:col-span-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Activity size={14} style={{ color: "var(--nux-primary-ink)" }} />
                    <span style={{ color: "var(--nux-primary-ink)" }}>
                      {isZh ? "节点检视器" : "Node Inspector"}
                    </span>
                  </div>
                  <h2 className="mt-1 truncate text-base font-bold">{selected.service}</h2>
                </div>
                {statusBadge(selected.env)}
              </div>

              <dl
                style={{
                  backgroundColor: "var(--nux-bg-subtle)",
                  borderColor: "var(--nux-border)",
                  borderRadius: "var(--nux-radius-md)",
                }}
                className="space-y-2 border p-3 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <dt style={{ color: "var(--nux-ink-muted)" }}>
                    {isZh ? "边缘区域" : "PoP Region"}
                  </dt>
                  <dd className="font-semibold">{selected.region}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt style={{ color: "var(--nux-ink-muted)" }}>
                    {isZh ? "提交哈希" : "Commit SHA"}
                  </dt>
                  <dd style={{ fontFamily: "var(--nux-font-mono)" }} className="font-semibold">
                    {selected.commit}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt style={{ color: "var(--nux-ink-muted)" }}>
                    {isZh ? "P95 延迟" : "P95 Latency"}
                  </dt>
                  <dd
                    style={{ color: "var(--nux-primary-ink)", fontFamily: "var(--nux-font-mono)" }}
                    className="nux-tabular font-bold"
                  >
                    {selected.latencyMs} ms
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt style={{ color: "var(--nux-ink-muted)" }}>
                    {isZh ? "最后同步" : "Last Sync"}
                  </dt>
                  <dd>{isZh ? selected.updated.zh : selected.updated.en}</dd>
                </div>
              </dl>

              <p style={{ color: "var(--nux-ink-secondary)" }} className="text-xs leading-relaxed">
                {isZh ? selected.note.zh : selected.note.en}
              </p>

              <div className="flex flex-wrap gap-2">
                <NuxtButton
                  variant="solid"
                  size="sm"
                  loading={redeployingId === selected.id}
                  onClick={() => handleRedeploy(selected.id)}
                >
                  <Sparkles size={13} />
                  {isZh ? "触发零停机重建" : "Redeploy Edge"}
                </NuxtButton>
                <NuxtButton variant="outline" size="sm" onClick={() => setPaletteOpen(true)}>
                  <Command size={13} />
                  {isZh ? "切换节点" : "Switch PoP"}
                </NuxtButton>
              </div>
            </NuxtCard>
          </div>
        </main>
      </div>

      <NuxtCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={commandItems}
        locale={locale}
        onSelect={handleCommandSelect}
      />
    </div>
  );
}
