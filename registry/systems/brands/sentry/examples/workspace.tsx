import { Check, EyeOff, Filter, RotateCcw, Search, ShieldCheck, Users } from "lucide-react";
import * as React from "react";
import {
  SentryBadge,
  SentryButton,
  SentryCard,
  SentryIcon,
  SentryPlumRail,
  SentrySparkline,
} from "../primitives";

type IssueLevel = "fatal" | "error" | "warning";
type IssueStatus = "unresolved" | "resolved" | "ignored";

interface IssueRecord {
  id: string;
  code: string;
  exception: string;
  message: string;
  culprit: string;
  level: IssueLevel;
  status: IssueStatus;
  events: number;
  users: number;
  lastSeen: { zh: string; en: string };
  release: string;
  spark: number[];
}

const INITIAL_ISSUES: IssueRecord[] = [
  {
    id: "iss-1",
    code: "FW-API-9042",
    exception: "TypeError",
    message: "Cannot read properties of undefined (reading 'ledgerId')",
    culprit: "apps/api/checkout/ledger.ts",
    level: "fatal",
    status: "unresolved",
    events: 1428,
    users: 312,
    lastSeen: { zh: "2 分钟前", en: "2m ago" },
    release: "v4.18.2",
    spark: [4, 8, 12, 16, 48, 92, 86, 61],
  },
  {
    id: "iss-2",
    code: "FW-WEB-4118",
    exception: "ChunkLoadError",
    message: "Loading chunk 482 failed after CDN edge invalidation",
    culprit: "web/router/lazyMount.tsx",
    level: "error",
    status: "unresolved",
    events: 684,
    users: 205,
    lastSeen: { zh: "9 分钟前", en: "9m ago" },
    release: "v4.18.2",
    spark: [12, 14, 18, 30, 42, 39, 34, 29],
  },
  {
    id: "iss-3",
    code: "FW-WRK-2091",
    exception: "PoolTimeoutError",
    message: "Connection pool exhausted after 5000ms waiting on replica-02",
    culprit: "workers/ingest/pgPool.go",
    level: "error",
    status: "unresolved",
    events: 319,
    users: 84,
    lastSeen: { zh: "18 分钟前", en: "18m ago" },
    release: "v4.18.1",
    spark: [6, 5, 9, 15, 22, 19, 14, 11],
  },
  {
    id: "iss-4",
    code: "FW-SDK-1037",
    exception: "RateLimitWarning",
    message: "Breadcrumb buffer trimmed to 100 entries on mobile Safari",
    culprit: "sdk/browser/breadcrumbs.ts",
    level: "warning",
    status: "unresolved",
    events: 942,
    users: 511,
    lastSeen: { zh: "34 分钟前", en: "34m ago" },
    release: "v4.18.0",
    spark: [20, 22, 19, 25, 27, 24, 21, 23],
  },
  {
    id: "iss-5",
    code: "FW-AUTH-0884",
    exception: "JWTExpiredError",
    message: "Refresh token skew exceeded 30s tolerance window",
    culprit: "services/auth/verify.ts",
    level: "error",
    status: "resolved",
    events: 128,
    users: 46,
    lastSeen: { zh: "3 小时前", en: "3h ago" },
    release: "v4.17.9",
    spark: [18, 15, 9, 4, 2, 1, 0, 0],
  },
];

export default function SentryWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [railTab, setRailTab] = React.useState("issues");
  const [issues, setIssues] = React.useState<IssueRecord[]>(INITIAL_ISSUES);
  const [query, setQuery] = React.useState("");
  const [levelFilter, setLevelFilter] = React.useState<"all" | IssueLevel>("all");
  const [statusFilter, setStatusFilter] = React.useState<"all" | IssueStatus>("unresolved");
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["iss-1"]);

  const unresolvedCount = issues.filter((i) => i.status === "unresolved").length;

  const filtered = issues.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (levelFilter !== "all" && item.level !== levelFilter) return false;
    if (query.trim().length > 0) {
      const q = query.trim().toLowerCase();
      return (
        item.exception.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        item.culprit.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const updateStatus = (nextStatus: IssueStatus) => {
    if (selectedIds.length === 0) return;
    setIssues((prev) =>
      prev.map((issue) =>
        selectedIds.includes(issue.id) ? { ...issue, status: nextStatus } : issue
      )
    );
    setSelectedIds([]);
  };

  const resetFilters = () => {
    setQuery("");
    setLevelFilter("all");
    setStatusFilter("all");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--snt-bg-canvas)",
        color: "var(--snt-ink)",
        fontFamily: "var(--snt-font-sans)",
      }}
      className="flex min-h-[600px] min-w-0 flex-col overflow-x-hidden md:flex-row"
    >
      {/* Persistent Deep Plum-Violet Sidebar Rail */}
      <SentryPlumRail
        activeId={railTab}
        onSelect={setRailTab}
        locale={locale}
        orgName="faultwatch-core"
        unresolvedCount={unresolvedCount}
      />

      {/* Main Issue Stream Workspace */}
      <main className="min-w-0 flex-1 space-y-4 p-4 sm:p-5">
        {/* Top Workspace Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1
              style={{ fontFamily: "var(--snt-font-display)" }}
              className="text-lg font-bold tracking-tight"
            >
              {isZh ? "问题排查流" : "Issues Stream"}
            </h1>
            <p style={{ color: "var(--snt-ink-muted)" }} className="text-xs">
              {isZh
                ? "checkout-api · production · 近 24 小时实时归因"
                : "checkout-api · production · Last 24h live grouping"}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <SentryBadge tone="success" dot mono>
              99.84% CRASH-FREE
            </SentryBadge>
            <SentryBadge tone="iris" mono>
              {isZh ? `${unresolvedCount} 待处理` : `${unresolvedCount} OPEN`}
            </SentryBadge>
          </div>
        </div>

        {/* Search Query Bar & Filters */}
        <SentryCard className="space-y-3 p-3.5">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div
              style={{
                backgroundColor: "var(--snt-bg-canvas)",
                borderColor: "var(--snt-border-strong)",
                borderRadius: "var(--snt-radius-sm)",
              }}
              className="snt-input-ring flex min-w-0 flex-1 items-center gap-2 border px-3 py-1.5"
            >
              <SentryIcon icon={Search} size="sm" className="text-[var(--snt-ink-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={
                  isZh ? "搜索异常、文件路径或工单号" : "Search issues, culprit files, or IDs"
                }
                placeholder={
                  isZh
                    ? "搜索 TypeError、ledger.ts 或 FW-API-9042..."
                    : "Filter by exception, culprit file, or FW-API-9042..."
                }
                style={{ fontFamily: "var(--snt-font-mono)", color: "var(--snt-ink)" }}
                className="w-full min-w-0 bg-transparent text-xs outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  style={{ color: "var(--snt-ink-muted)" }}
                  className="cursor-pointer text-[11px] font-semibold hover:underline"
                >
                  {isZh ? "清除" : "Clear"}
                </button>
              ) : null}
            </div>
            <SentryButton
              variant="outline"
              size="sm"
              onClick={() => setQuery("nonexistent-module-xyz")}
            >
              <SentryIcon icon={Filter} size="xs" />
              {isZh ? "测试空状态" : "Test Empty"}
            </SentryButton>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(["unresolved", "resolved", "ignored", "all"] as const).map((st) => {
                const active = statusFilter === st;
                const labels: Record<typeof st, { zh: string; en: string }> = {
                  unresolved: { zh: "未解决", en: "Unresolved" },
                  resolved: { zh: "已解决", en: "Resolved" },
                  ignored: { zh: "已忽略", en: "Ignored" },
                  all: { zh: "全部状态", en: "All" },
                };
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    style={{
                      backgroundColor: active ? "var(--snt-iris)" : "var(--snt-bg-subtle)",
                      color: active ? "var(--snt-ink-on-iris)" : "var(--snt-ink-secondary)",
                      borderRadius: "var(--snt-radius-xs)",
                    }}
                    className="cursor-pointer px-2.5 py-1 text-[11.5px] font-semibold transition-colors"
                  >
                    {isZh ? labels[st].zh : labels[st].en}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(["all", "fatal", "error", "warning"] as const).map((lv) => {
                const active = levelFilter === lv;
                return (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => setLevelFilter(lv)}
                    style={{
                      backgroundColor: active ? "var(--snt-rail-bg)" : "transparent",
                      color: active ? "var(--snt-rail-ink)" : "var(--snt-ink-muted)",
                      borderColor: active ? "var(--snt-rail-bg)" : "var(--snt-border)",
                      borderRadius: "var(--snt-radius-xs)",
                    }}
                    className="cursor-pointer border px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase transition-colors"
                  >
                    {lv}
                  </button>
                );
              })}
            </div>
          </div>
        </SentryCard>

        {/* Bulk Triage Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <SentryButton
              variant="iris"
              size="sm"
              disabled={selectedIds.length === 0}
              onClick={() => updateStatus("resolved")}
            >
              <SentryIcon icon={Check} size="xs" />
              {isZh ? `解决 (${selectedIds.length})` : `Resolve (${selectedIds.length})`}
            </SentryButton>
            <SentryButton
              variant="outline"
              size="sm"
              disabled={selectedIds.length === 0}
              onClick={() => updateStatus("ignored")}
            >
              <SentryIcon icon={EyeOff} size="xs" />
              {isZh ? "忽略" : "Ignore"}
            </SentryButton>
            <SentryButton
              variant="ghost"
              size="sm"
              onClick={() => {
                setIssues(INITIAL_ISSUES);
                setSelectedIds(["iss-1"]);
                setStatusFilter("unresolved");
                setLevelFilter("all");
                setQuery("");
              }}
            >
              <SentryIcon icon={RotateCcw} size="xs" />
              {isZh ? "重置演示数据" : "Reset Demo"}
            </SentryButton>
          </div>
          <span
            style={{ color: "var(--snt-ink-muted)" }}
            className="snt-tabular font-mono text-[11px]"
          >
            {isZh
              ? `显示 ${filtered.length} / ${issues.length}`
              : `${filtered.length} of ${issues.length}`}
          </span>
        </div>

        {/* Issues Table or Empty State Recovery */}
        <SentryCard className="overflow-hidden">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
              <div
                style={{
                  backgroundColor: "var(--snt-iris-soft)",
                  color: "var(--snt-iris-ink)",
                  borderRadius: "var(--snt-radius-md)",
                }}
                className="flex h-11 w-11 items-center justify-center"
              >
                <SentryIcon icon={ShieldCheck} size="lg" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold">
                  {isZh ? "当前筛选条件下没有匹配的异常问题" : "No issues match the current query"}
                </div>
                <p style={{ color: "var(--snt-ink-muted)" }} className="max-w-sm text-xs">
                  {isZh
                    ? "请清空搜索关键词或放宽级别/状态过滤，恢复完整的生产监控流。"
                    : "Clear your query syntax or reset level and status filters to restore the full production stream."}
                </p>
              </div>
              <SentryButton variant="iris" size="sm" onClick={resetFilters}>
                <SentryIcon icon={RotateCcw} size="xs" />
                {isZh ? "一键重置所有筛选" : "Reset All Filters"}
              </SentryButton>
            </div>
          ) : (
            <div className="divide-y divide-[var(--snt-border)]">
              {filtered.map((issue) => {
                const checked = selectedIds.includes(issue.id);
                const levelTone =
                  issue.level === "fatal" || issue.level === "error" ? "error" : "warning";
                return (
                  <div
                    key={issue.id}
                    style={{
                      backgroundColor: checked ? "var(--snt-iris-soft)" : "transparent",
                    }}
                    className="flex flex-col gap-3 px-4 py-3 transition-colors hover:bg-[var(--snt-bg-hover)] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSelect(issue.id)}
                        aria-label={`Select ${issue.code}`}
                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--snt-iris)]"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <SentryBadge tone={levelTone} dot mono>
                            {issue.level.toUpperCase()}
                          </SentryBadge>
                          <span
                            style={{ fontFamily: "var(--snt-font-mono)" }}
                            className="text-xs font-bold"
                          >
                            {issue.exception}
                          </span>
                          <span
                            style={{
                              fontFamily: "var(--snt-font-mono)",
                              color: "var(--snt-ink-muted)",
                            }}
                            className="truncate text-[11px]"
                          >
                            {issue.culprit}
                          </span>
                        </div>
                        <p
                          style={{ color: "var(--snt-ink-secondary)" }}
                          className="truncate text-xs"
                        >
                          {issue.message}
                        </p>
                        <div
                          style={{ color: "var(--snt-ink-muted)" }}
                          className="flex flex-wrap items-center gap-3 font-mono text-[10.5px]"
                        >
                          <span>{issue.code}</span>
                          <span>{issue.release}</span>
                          <span>{isZh ? issue.lastSeen.zh : issue.lastSeen.en}</span>
                          {issue.status !== "unresolved" ? (
                            <SentryBadge
                              tone={issue.status === "resolved" ? "success" : "neutral"}
                              mono
                            >
                              {issue.status.toUpperCase()}
                            </SentryBadge>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-4 pl-7 sm:justify-end sm:pl-0">
                      <SentrySparkline
                        data={issue.spark}
                        tone={issue.level === "warning" ? "iris" : "error"}
                        width={76}
                        height={22}
                      />
                      <div className="flex items-center gap-4 text-right font-mono text-xs">
                        <div>
                          <div className="snt-tabular font-bold">
                            {issue.events.toLocaleString("en-US")}
                          </div>
                          <div style={{ color: "var(--snt-ink-muted)" }} className="text-[10px]">
                            {isZh ? "事件" : "EVENTS"}
                          </div>
                        </div>
                        <div>
                          <div className="snt-tabular inline-flex items-center gap-1 font-semibold">
                            <SentryIcon
                              icon={Users}
                              size="xs"
                              className="text-[var(--snt-ink-muted)]"
                            />
                            {issue.users}
                          </div>
                          <div style={{ color: "var(--snt-ink-muted)" }} className="text-[10px]">
                            {isZh ? "用户" : "USERS"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </SentryCard>
      </main>
    </div>
  );
}
