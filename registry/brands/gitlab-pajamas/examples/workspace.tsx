import { Filter, GitMerge, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  ForgeFlowMark,
  GlpButton,
  GlpCard,
  GlpIcon,
  GlpPipelineChain,
  type GlpPipelineStatus,
  GlpScopedLabel,
  type GlpStageNode,
  GlpStatusPill,
  GlpWeightBadge,
} from "../primitives";

type FilterStatus = "all" | "passed" | "running" | "failed" | "manual";

interface QueueItem {
  id: string;
  iid: string;
  title: { zh: string; en: string };
  branch: string;
  author: string;
  weight: number;
  approvals: string;
  status: Exclude<FilterStatus, "all">;
  scopeLabel: { scope: string; value: string; tone: "indigo" | "orange" | "blue" | "passed" };
  stages: GlpStageNode[];
}

const QUEUE_ITEMS: QueueItem[] = [
  {
    id: "mr-1",
    iid: "!1842",
    title: {
      zh: "为 K8s Runner 弹性池新增冷启动预热队列",
      en: "Add warm-pool pre-allocation for Kubernetes autoscaling runners",
    },
    branch: "feat/runner-warm-pool",
    author: "lin.zhou",
    weight: 5,
    approvals: "2/2",
    status: "passed",
    scopeLabel: { scope: "workflow", value: "ready to merge", tone: "passed" },
    stages: [
      { id: "b", name: "Build", status: "passed" },
      { id: "t", name: "Test", status: "passed" },
      { id: "s", name: "SAST", status: "passed" },
      { id: "d", name: "Deploy", status: "passed" },
    ],
  },
  {
    id: "mr-2",
    iid: "!1839",
    title: {
      zh: "升级 OIDC 短期 JWT 令牌签发器并启用密钥轮换",
      en: "Rotate OIDC short-lived JWT signing keys across CI workers",
    },
    branch: "sec/oidc-jwt-rotation",
    author: "m.patel",
    weight: 8,
    approvals: "1/2",
    status: "running",
    scopeLabel: { scope: "security", value: "in review", tone: "indigo" },
    stages: [
      { id: "b", name: "Build", status: "passed" },
      { id: "t", name: "Test", status: "passed" },
      { id: "s", name: "SAST", status: "running" },
      { id: "d", name: "Deploy", status: "manual" },
    ],
  },
  {
    id: "mr-3",
    iid: "!1835",
    title: {
      zh: "修复 Artifact 缓存分片在多区域对象存储下的校验偏差",
      en: "Fix artifact cache checksum drift across multi-region buckets",
    },
    branch: "fix/cache-checksum",
    author: "k.sato",
    weight: 3,
    approvals: "1/2",
    status: "failed",
    scopeLabel: { scope: "priority", value: "1", tone: "orange" },
    stages: [
      { id: "b", name: "Build", status: "passed" },
      { id: "t", name: "Test", status: "failed" },
      { id: "s", name: "SAST", status: "manual" },
      { id: "d", name: "Deploy", status: "manual" },
    ],
  },
  {
    id: "mr-4",
    iid: "!1831",
    title: {
      zh: "发布 2026.11 金丝雀部署清单并等待运维手动放行",
      en: "Promote 2026.11 canary manifest awaiting manual prod release",
    },
    branch: "release/2026-11-canary",
    author: "e.alvarez",
    weight: 2,
    approvals: "2/2",
    status: "manual",
    scopeLabel: { scope: "release", value: "canary", tone: "blue" },
    stages: [
      { id: "b", name: "Build", status: "passed" },
      { id: "t", name: "Test", status: "passed" },
      { id: "s", name: "SAST", status: "passed" },
      { id: "d", name: "Deploy", status: "manual" },
    ],
  },
];

export default function GitLabPajamasWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [statusFilter, setStatusFilter] = React.useState<FilterStatus>("all");
  const [query, setQuery] = React.useState("");
  const [minWeight, setMinWeight] = React.useState<number | null>(null);

  const q = query.trim().toLowerCase();
  const visible = QUEUE_ITEMS.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (minWeight !== null && item.weight < minWeight) return false;
    if (!q) return true;
    return `${item.iid} ${item.title.zh} ${item.title.en} ${item.branch} ${item.author}`
      .toLowerCase()
      .includes(q);
  });

  const resetFilters = () => {
    setStatusFilter("all");
    setQuery("");
    setMinWeight(null);
  };

  const totalWeight = visible.reduce((sum, item) => sum + item.weight, 0);

  return (
    <div
      style={{
        backgroundColor: "var(--glp-bg-canvas)",
        color: "var(--glp-ink)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Project Header & Summary Strip */}
        <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <ForgeFlowMark className="h-5 w-5" />
              <span
                style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-ink-muted)" }}
                className="truncate text-[11px]"
              >
                forgeflow / core-platform / merge_requests
              </span>
            </div>
            <h1 className="text-lg font-bold tracking-[-0.02em]">
              {isZh ? "合并请求与 CI/CD 流水线队列" : "Merge Requests & Pipeline Queue"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <GlpWeightBadge
              weight={totalWeight}
              label={isZh ? `当前视图总权重 ${totalWeight}` : `Total visible weight ${totalWeight}`}
            />
            <GlpStatusPill
              status="indigo"
              label={`${visible.length} / ${QUEUE_ITEMS.length} MRs`}
            />
          </div>
        </header>

        {/* Pajamas Filter Bar */}
        <GlpCard bodyClassName="space-y-3 p-3.5">
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative min-w-0 flex-1">
              <span
                style={{ color: "var(--glp-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
              >
                <GlpIcon icon={Search} size="xs" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "按 MR 编号、分支或作者过滤..." : "Filter by !iid, branch, or author..."
                }
                aria-label={isZh ? "过滤合并请求" : "Filter merge requests"}
                style={{
                  backgroundColor: "var(--glp-bg-surface)",
                  borderColor: "var(--glp-border-strong)",
                  borderRadius: "var(--glp-radius-sm)",
                  color: "var(--glp-ink)",
                }}
                className="glp-input-shell w-full border py-1.5 pr-3 pl-7 text-xs outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(["all", "passed", "running", "failed", "manual"] as FilterStatus[]).map((st) => {
                const active = st === statusFilter;
                const labelMap: Record<FilterStatus, string> = {
                  all: isZh ? "全部状态" : "All",
                  passed: "Passed",
                  running: "Running",
                  failed: "Failed",
                  manual: "Manual",
                };
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    style={{
                      backgroundColor: active ? "var(--glp-indigo-soft)" : "var(--glp-bg-canvas)",
                      borderColor: active ? "var(--glp-indigo)" : "var(--glp-border)",
                      color: active ? "var(--glp-indigo-ink)" : "var(--glp-ink-secondary)",
                      borderRadius: "var(--glp-radius-sm)",
                    }}
                    className="glp-btn-motion glp-focus-ring cursor-pointer border px-2.5 py-1 text-[11px] font-semibold"
                  >
                    {labelMap[st]}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setMinWeight((prev) => (prev === 5 ? null : 5))}
                style={{
                  backgroundColor:
                    minWeight === 5 ? "var(--glp-orange-soft)" : "var(--glp-bg-canvas)",
                  borderColor: minWeight === 5 ? "var(--glp-orange)" : "var(--glp-border)",
                  color: minWeight === 5 ? "var(--glp-orange-ink)" : "var(--glp-ink-secondary)",
                  borderRadius: "var(--glp-radius-sm)",
                  fontFamily: "var(--glp-font-mono)",
                }}
                className="glp-btn-motion glp-focus-ring cursor-pointer border px-2 py-1 text-[11px] font-semibold"
              >
                Weight &gt;= 5
              </button>
            </div>
          </div>
        </GlpCard>

        {/* Queue Rows or Empty-State Recovery */}
        <GlpCard
          header={isZh ? "活跃合并请求" : "Active Merge Requests"}
          actions={
            statusFilter !== "all" || query.trim() !== "" || minWeight !== null ? (
              <GlpButton variant="default" size="sm" onClick={resetFilters}>
                <GlpIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置条件" : "Reset"}</span>
              </GlpButton>
            ) : null
          }
          bodyClassName="p-0"
        >
          {visible.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-10 text-center">
              <span
                style={{
                  backgroundColor: "var(--glp-indigo-soft)",
                  color: "var(--glp-indigo-ink)",
                  borderRadius: "var(--glp-radius-md)",
                }}
                className="inline-flex h-10 w-10 items-center justify-center"
              >
                <GlpIcon icon={Filter} size="lg" />
              </span>
              <div className="max-w-sm space-y-1">
                <h2 className="text-sm font-bold">
                  {isZh ? "未找到符合条件的合并请求" : "No merge requests match your filters"}
                </h2>
                <p style={{ color: "var(--glp-ink-muted)" }} className="text-xs leading-relaxed">
                  {isZh
                    ? "当前流水线状态、权重阈值或关键字筛选返回空列表。点击下方按钮立即恢复全部队列。"
                    : "Your active pipeline status, weight threshold, or search query returned 0 merge requests. Reset filters to restore the full DevSecOps queue."}
                </p>
              </div>
              <GlpButton variant="indigo" size="sm" onClick={resetFilters}>
                <GlpIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "清除所有筛选并恢复列表" : "Clear filters & restore queue"}</span>
              </GlpButton>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--glp-border)]">
              {visible.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-3 px-4 py-3.5 hover:bg-[var(--glp-bg-hover)] lg:flex-row lg:items-center"
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <GlpIcon icon={GitMerge} size="sm" className="text-[var(--glp-indigo-ink)]" />
                      <span className="text-[13px] font-semibold">
                        {isZh ? item.title.zh : item.title.en}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span
                        style={{
                          fontFamily: "var(--glp-font-mono)",
                          color: "var(--glp-indigo-ink)",
                        }}
                        className="font-semibold"
                      >
                        {item.iid}
                      </span>
                      <code
                        style={{
                          backgroundColor: "var(--glp-bg-code)",
                          borderColor: "var(--glp-border)",
                          color: "var(--glp-ink-secondary)",
                          fontFamily: "var(--glp-font-mono)",
                          borderRadius: "var(--glp-radius-sm)",
                        }}
                        className="border px-1.5 py-0.5 text-[10px]"
                      >
                        {item.branch}
                      </code>
                      <span style={{ color: "var(--glp-ink-muted)" }}>@{item.author}</span>
                      <GlpScopedLabel
                        scope={item.scopeLabel.scope}
                        value={item.scopeLabel.value}
                        tone={item.scopeLabel.tone}
                      />
                    </div>
                  </div>

                  {/* Right: Weight Badge + Inline Connected Circular Stages + Status Pill */}
                  <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                    <GlpWeightBadge weight={item.weight} />
                    <span
                      style={{
                        fontFamily: "var(--glp-font-mono)",
                        color: "var(--glp-ink-secondary)",
                      }}
                      className="glp-tabular text-[11px] font-semibold"
                    >
                      {isZh ? "审批" : "Appr"} {item.approvals}
                    </span>
                    <GlpPipelineChain stages={item.stages} compact />
                    <GlpStatusPill status={item.status as GlpPipelineStatus} compact />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </GlpCard>
      </div>
    </div>
  );
}
