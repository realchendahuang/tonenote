import { Check, GitBranch, RotateCcw, Search, Server, SlidersHorizontal, X } from "lucide-react";
import * as React from "react";
import {
  HeroButton,
  HeroCard,
  HeroChip,
  HeroTabs,
  LuminaPrismMark,
  type HeroChipTone,
} from "../primitives";

type DeployEnv = "all" | "production" | "preview" | "canary";
type DeployState = "ready" | "canary" | "building" | "rolled-back";

interface DeploymentRecord {
  id: string;
  service: { zh: string; en: string };
  branch: string;
  env: Exclude<DeployEnv, "all">;
  region: "hkg1" | "sin1" | "sfo1" | "fra1";
  p95Ms: string;
  commit: string;
  state: DeployState;
}

const INITIAL_DEPLOYMENTS: DeploymentRecord[] = [
  {
    id: "dep_9f2a4c",
    service: { zh: "流光推理网关主节点", en: "Lumina Inference Gateway" },
    branch: "main",
    env: "production",
    region: "hkg1",
    p95Ms: "14.2 ms",
    commit: "a82f91c",
    state: "ready",
  },
  {
    id: "dep_8d1c7e",
    service: { zh: "多模态流式分片器", en: "Multimodal Stream Sharder" },
    branch: "feat/orchid-v4",
    env: "canary",
    region: "sin1",
    p95Ms: "19.6 ms",
    commit: "e41b02d",
    state: "canary",
  },
  {
    id: "dep_7b9e3a",
    service: { zh: "边缘鉴权中间件", en: "Edge Passkey Middleware" },
    branch: "fix/jwt-leeway",
    env: "preview",
    region: "sfo1",
    p95Ms: "11.8 ms",
    commit: "c904a71",
    state: "building",
  },
  {
    id: "dep_6a5d1f",
    service: { zh: "欧盟合规日志聚合器", en: "EU Compliance Log Sink" },
    branch: "release/2.7",
    env: "production",
    region: "fra1",
    p95Ms: "16.5 ms",
    commit: "77d2e19",
    state: "ready",
  },
  {
    id: "dep_5c3b8e",
    service: { zh: "计费令牌限流器", en: "Billing Quota Limiter" },
    branch: "hotfix/burst-cap",
    env: "preview",
    region: "hkg1",
    p95Ms: "28.4 ms",
    commit: "1b5f90a",
    state: "rolled-back",
  },
];

export default function HeroUIWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [records, setRecords] = React.useState<DeploymentRecord[]>(INITIAL_DEPLOYMENTS);
  const [envFilter, setEnvFilter] = React.useState<DeployEnv>("all");
  const [regionFilter, setRegionFilter] = React.useState<string>("all");
  const [query, setQuery] = React.useState("");
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["dep_8d1c7e"]);
  const [inspectId, setInspectId] = React.useState<string | null>("dep_9f2a4c");

  const filtered = records.filter((item) => {
    const matchEnv = envFilter === "all" || item.env === envFilter;
    const matchRegion = regionFilter === "all" || item.region === regionFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.id.toLowerCase().includes(q) ||
      item.branch.toLowerCase().includes(q) ||
      item.service.zh.toLowerCase().includes(q) ||
      item.service.en.toLowerCase().includes(q);
    return matchEnv && matchRegion && matchQuery;
  });

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const promoteSelected = () => {
    setRecords((prev) =>
      prev.map((r) =>
        selectedIds.includes(r.id) ? { ...r, env: "production", state: "ready" } : r
      )
    );
  };

  const rollbackSelected = () => {
    setRecords((prev) =>
      prev.map((r) => (selectedIds.includes(r.id) ? { ...r, state: "rolled-back" } : r))
    );
  };

  const resetFilters = () => {
    setEnvFilter("all");
    setRegionFilter("all");
    setQuery("");
  };

  const stateBadge = (state: DeployState): { label: string; tone: HeroChipTone } => {
    if (state === "ready") return { label: isZh ? "运行中" : "Ready", tone: "success" };
    if (state === "canary") return { label: isZh ? "灰度 15%" : "Canary 15%", tone: "secondary" };
    if (state === "building") return { label: isZh ? "构建中" : "Building", tone: "primary" };
    return { label: isZh ? "已回滚" : "Rolled Back", tone: "danger" };
  };

  const inspected = records.find((r) => r.id === inspectId) ?? null;

  return (
    <div
      style={{
        backgroundColor: "var(--hru-bg-canvas)",
        color: "var(--hru-ink)",
        fontFamily: "var(--hru-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Frosted Console Header */}
      <header className="hru-glass border-b px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <LuminaPrismMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "边缘部署与流量控制面" : "Edge Deployment Control Plane"}
              </h1>
              <p className="text-xs text-[var(--hru-ink-muted)]">
                {isZh
                  ? "按环境胶囊与区域芯片即时筛选、提升生产或原子回滚"
                  : "Filter by environment pills and frosted region chips with atomic promotion"}
              </p>
            </div>
          </div>

          <HeroTabs
            ariaLabel={isZh ? "部署环境筛选" : "Environment Filter"}
            value={envFilter}
            onChange={setEnvFilter}
            items={[
              { id: "all", label: isZh ? "全部" : "All", badge: String(records.length) },
              { id: "production", label: isZh ? "生产" : "Prod" },
              { id: "canary", label: isZh ? "灰度" : "Canary" },
              { id: "preview", label: isZh ? "预览" : "Preview" },
            ]}
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6">
        {/* Filter Toolbar Card */}
        <HeroCard className="space-y-3 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative min-w-0 flex-1 sm:max-w-sm">
              <Search
                size={14}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--hru-ink-muted)]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={isZh ? "搜索部署 ID 或分支" : "Search deployment ID or branch"}
                placeholder={
                  isZh ? "搜索部署 ID、服务或分支..." : "Search ID, service, or branch..."
                }
                style={{
                  backgroundColor: "var(--hru-content-2)",
                  color: "var(--hru-ink)",
                  borderColor: "var(--hru-border-strong)",
                  borderRadius: "var(--hru-radius-md)",
                }}
                className="hru-ctrl hru-focus w-full border py-1.5 pr-3 pl-8 text-xs placeholder:text-[var(--hru-ink-muted)] sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <HeroButton
                variant="shadow"
                color="primary"
                size="sm"
                disabled={selectedIds.length === 0}
                onClick={promoteSelected}
              >
                <Check size={13} />
                <span>
                  {isZh ? `提升生产 (${selectedIds.length})` : `Promote (${selectedIds.length})`}
                </span>
              </HeroButton>
              <HeroButton
                variant="flat"
                color="danger"
                size="sm"
                disabled={selectedIds.length === 0}
                onClick={rollbackSelected}
              >
                <RotateCcw size={13} />
                <span>{isZh ? "回滚选中" : "Rollback"}</span>
              </HeroButton>
            </div>
          </div>

          {/* Translucent Region Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-[var(--hru-ink-muted)]">
              <SlidersHorizontal size={12} />
              <span>{isZh ? "边缘区域：" : "Edge PoP:"}</span>
            </span>
            {(["all", "hkg1", "sin1", "sfo1", "fra1"] as const).map((reg) => {
              const active = regionFilter === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegionFilter(reg)}
                  style={{
                    backgroundColor: active ? "var(--hru-primary-soft)" : "var(--hru-content-2)",
                    color: active ? "var(--hru-primary-ink-soft)" : "var(--hru-ink-secondary)",
                    borderColor: active ? "var(--hru-primary-border)" : "var(--hru-border)",
                    borderRadius: "var(--hru-radius-pill)",
                    fontFamily: "var(--hru-font-mono)",
                  }}
                  className="hru-ctrl hru-focus hru-press cursor-pointer border px-2.5 py-1 text-[11px] font-medium"
                >
                  {reg === "all" ? (isZh ? "全部节点" : "all-pops") : reg}
                </button>
              );
            })}
          </div>
        </HeroCard>

        {/* Main Split Grid: Table + Detail Sheet */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <HeroCard
            className={
              inspected ? "overflow-hidden lg:col-span-8" : "overflow-hidden lg:col-span-12"
            }
          >
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                <Server size={24} className="text-[var(--hru-ink-muted)]" />
                <div className="text-sm font-semibold text-[var(--hru-ink)]">
                  {isZh ? "没有匹配的边缘部署记录" : "No matching edge deployments"}
                </div>
                <p className="max-w-sm text-xs text-[var(--hru-ink-muted)]">
                  {isZh
                    ? "当前环境胶囊或区域芯片筛选无结果，可一键清空条件恢复完整部署队列。"
                    : "Adjust your environment pill or region chip filter, or reset all criteria below."}
                </p>
                <HeroButton variant="flat" color="primary" size="sm" onClick={resetFilters}>
                  <RotateCcw size={13} />
                  <span>{isZh ? "重置筛选条件" : "Reset Filters"}</span>
                </HeroButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--hru-content-2)",
                        borderColor: "var(--hru-border)",
                      }}
                      className="border-b text-[11px] font-semibold text-[var(--hru-ink-muted)]"
                    >
                      <th className="w-10 px-3 py-2.5" aria-label="Select" />
                      <th className="px-3 py-2.5">{isZh ? "部署服务" : "Deployment"}</th>
                      <th className="px-3 py-2.5">{isZh ? "节点" : "Region"}</th>
                      <th className="px-3 py-2.5">{isZh ? "P95 延迟" : "P95 Latency"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "Status"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hru-border)]">
                    {filtered.map((row) => {
                      const isSel = selectedIds.includes(row.id);
                      const isInspected = inspectId === row.id;
                      const badge = stateBadge(row.state);
                      return (
                        <tr
                          key={row.id}
                          style={{
                            backgroundColor: isInspected
                              ? "var(--hru-primary-soft)"
                              : "transparent",
                          }}
                          className="hru-ctrl"
                        >
                          <td className="px-3 py-3">
                            <button
                              type="button"
                              aria-label={`Select ${row.id}`}
                              aria-pressed={isSel}
                              onClick={() => toggleSelect(row.id)}
                              style={{
                                backgroundColor: isSel
                                  ? "var(--hru-primary)"
                                  : "var(--hru-content-2)",
                                borderColor: isSel
                                  ? "var(--hru-primary)"
                                  : "var(--hru-border-strong)",
                                color: "var(--hru-ink-on-primary)",
                                borderRadius: "var(--hru-radius-sm)",
                              }}
                              className="hru-ctrl hru-focus flex h-4.5 w-4.5 cursor-pointer items-center justify-center border"
                            >
                              {isSel ? <Check size={11} /> : null}
                            </button>
                          </td>
                          <td className="px-3 py-3">
                            <button
                              type="button"
                              onClick={() => setInspectId(row.id)}
                              className="hru-focus cursor-pointer text-left"
                            >
                              <div className="font-semibold text-[var(--hru-ink)]">
                                {row.service[locale]}
                              </div>
                              <div
                                style={{ fontFamily: "var(--hru-font-mono)" }}
                                className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[var(--hru-ink-muted)]"
                              >
                                <span>{row.id}</span>
                                <span>·</span>
                                <GitBranch size={11} />
                                <span>{row.branch}</span>
                              </div>
                            </button>
                          </td>
                          <td className="px-3 py-3">
                            <HeroChip variant="glass" tone="default">
                              <span style={{ fontFamily: "var(--hru-font-mono)" }}>
                                {row.region}
                              </span>
                            </HeroChip>
                          </td>
                          <td
                            style={{ fontFamily: "var(--hru-font-mono)" }}
                            className="hru-tabular px-3 py-3 font-medium text-[var(--hru-ink)]"
                          >
                            {row.p95Ms}
                          </td>
                          <td className="px-3 py-3">
                            <HeroChip
                              variant="dot"
                              tone={badge.tone}
                              pulse={row.state === "ready" || row.state === "canary"}
                            >
                              {badge.label}
                            </HeroChip>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </HeroCard>

          {inspected ? (
            <HeroCard key={inspected.id} className="hru-spring-in space-y-4 p-4 lg:col-span-4">
              <div className="flex items-start justify-between gap-2 border-b border-[var(--hru-border)] pb-3">
                <div className="min-w-0">
                  <div
                    style={{ fontFamily: "var(--hru-font-mono)" }}
                    className="text-[11px] font-semibold text-[var(--hru-primary-ink)]"
                  >
                    {inspected.id}
                  </div>
                  <h2 className="mt-0.5 truncate text-sm font-bold text-[var(--hru-ink)]">
                    {inspected.service[locale]}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label={isZh ? "关闭详情" : "Close inspector"}
                  onClick={() => setInspectId(null)}
                  style={{
                    backgroundColor: "var(--hru-content-2)",
                    borderRadius: "var(--hru-radius-sm)",
                  }}
                  className="hru-ctrl hru-focus cursor-pointer p-1.5 text-[var(--hru-ink-secondary)]"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {[
                  { label: isZh ? "环境" : "Environment", val: inspected.env },
                  { label: isZh ? "主节点" : "Primary PoP", val: inspected.region },
                  { label: isZh ? "提交哈希" : "Git Commit", val: inspected.commit },
                  { label: isZh ? "P95 延迟" : "P95 Latency", val: inspected.p95Ms },
                ].map((kv) => (
                  <div
                    key={kv.label}
                    style={{
                      backgroundColor: "var(--hru-content-2)",
                      borderRadius: "var(--hru-radius-md)",
                    }}
                    className="p-2.5"
                  >
                    <div className="text-[11px] text-[var(--hru-ink-muted)]">{kv.label}</div>
                    <div
                      style={{ fontFamily: "var(--hru-font-mono)" }}
                      className="hru-tabular mt-0.5 font-semibold text-[var(--hru-ink)]"
                    >
                      {kv.val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <HeroButton
                  variant="shadow"
                  color="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    setRecords((prev) =>
                      prev.map((r) =>
                        r.id === inspected.id ? { ...r, env: "production", state: "ready" } : r
                      )
                    );
                  }}
                >
                  {isZh ? "设为全量生产" : "Promote to Prod"}
                </HeroButton>
                <HeroButton
                  variant="bordered"
                  color="danger"
                  size="sm"
                  onClick={() => {
                    setRecords((prev) =>
                      prev.map((r) => (r.id === inspected.id ? { ...r, state: "rolled-back" } : r))
                    );
                  }}
                >
                  {isZh ? "回滚" : "Rollback"}
                </HeroButton>
              </div>
            </HeroCard>
          ) : null}
        </div>
      </main>
    </div>
  );
}
