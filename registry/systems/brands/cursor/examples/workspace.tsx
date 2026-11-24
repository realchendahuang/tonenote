import {
  Check,
  CheckCheck,
  FileCode2,
  GitBranch,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CrsBadge,
  CrsButton,
  CrsDiffLine,
  CrsIcon,
  CrsKbd,
  CrsPanel,
  TraceMark,
} from "../primitives";

interface DiffHunkRow {
  lineNo: number;
  type: "add" | "del" | "ctx";
  code: string;
}

interface AgentFileDiff {
  id: string;
  path: string;
  summary: { zh: string; en: string };
  added: number;
  deleted: number;
  status: "pending" | "accepted" | "rejected";
  rows: DiffHunkRow[];
}

const INITIAL_FILES: AgentFileDiff[] = [
  {
    id: "f-stream",
    path: "src/core/stream-reader.ts",
    summary: {
      zh: "补充 AbortSignal 中断释放与缓冲边界",
      en: "Add AbortSignal release and flush boundary",
    },
    added: 4,
    deleted: 1,
    status: "pending",
    rows: [
      {
        lineNo: 12,
        type: "ctx",
        code: "export async function readChunks(body: ReadableStream<Uint8Array>, signal: AbortSignal) {",
      },
      { lineNo: 13, type: "del", code: "  const reader = body.getReader();" },
      { lineNo: 13, type: "add", code: "  if (signal.aborted) return [];" },
      { lineNo: 14, type: "add", code: "  const reader = body.getReader();" },
      {
        lineNo: 15,
        type: "add",
        code: "  signal.addEventListener('abort', () => void reader.cancel(), { once: true });",
      },
      { lineNo: 16, type: "add", code: "  const out: Uint8Array[] = [];" },
      { lineNo: 17, type: "ctx", code: "  while (true) { /* consume */ }" },
    ],
  },
  {
    id: "f-cache",
    path: "src/core/symbol-cache.ts",
    summary: { zh: "限制 LRU 容量并保持 O(1) 命中更新", en: "Bound LRU capacity with O(1) touch" },
    added: 3,
    deleted: 2,
    status: "pending",
    rows: [
      { lineNo: 28, type: "ctx", code: "  set(key: string, node: SymbolEntry) {" },
      { lineNo: 29, type: "del", code: "    this.map.set(key, node);" },
      { lineNo: 30, type: "del", code: "    if (this.map.size > 5000) this.map.clear();" },
      { lineNo: 29, type: "add", code: "    if (this.map.has(key)) this.map.delete(key);" },
      { lineNo: 30, type: "add", code: "    this.map.set(key, node);" },
      {
        lineNo: 31,
        type: "add",
        code: "    if (this.map.size > this.maxEntries) this.evictOldest();",
      },
      { lineNo: 32, type: "ctx", code: "  }" },
    ],
  },
  {
    id: "f-test",
    path: "tests/stream-reader.test.ts",
    summary: { zh: "新增中止信号释放锁单元测试", en: "Add AbortSignal lock-release unit test" },
    added: 3,
    deleted: 0,
    status: "accepted",
    rows: [
      { lineNo: 44, type: "ctx", code: "it('cancels reader immediately on abort', async () => {" },
      { lineNo: 45, type: "add", code: "  const ctrl = new AbortController();" },
      { lineNo: 46, type: "add", code: "  ctrl.abort();" },
      {
        lineNo: 47,
        type: "add",
        code: "  await expect(readChunks(mockStream, ctrl.signal)).resolves.toEqual([]);",
      },
      { lineNo: 48, type: "ctx", code: "});" },
    ],
  },
];

export default function CursorWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [files, setFiles] = React.useState<AgentFileDiff[]>(INITIAL_FILES);
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_FILES[0].id);
  const [query, setQuery] = React.useState<string>("");
  const [statusFilter, setStatusFilter] = React.useState<
    "all" | "pending" | "accepted" | "rejected"
  >("all");
  const [applyingAll, setApplyingAll] = React.useState(false);

  const filteredFiles = files.filter((f) => {
    if (statusFilter !== "all" && f.status !== statusFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      f.path.toLowerCase().includes(q) ||
      f.summary.zh.toLowerCase().includes(q) ||
      f.summary.en.toLowerCase().includes(q)
    );
  });

  const activeFile = filteredFiles.find((f) => f.id === selectedId) ?? filteredFiles[0] ?? null;

  const totalAdded = files.reduce((sum, f) => sum + f.added, 0);
  const totalDeleted = files.reduce((sum, f) => sum + f.deleted, 0);
  const pendingCount = files.filter((f) => f.status === "pending").length;

  const updateStatus = (id: string, status: AgentFileDiff["status"]) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status } : f)));
  };

  const handleAcceptAll = () => {
    setApplyingAll(true);
    window.setTimeout(() => {
      setFiles((prev) => prev.map((f) => ({ ...f, status: "accepted" })));
      setApplyingAll(false);
    }, 450);
  };

  const handleRevertAll = () => {
    setFiles(INITIAL_FILES);
  };

  const resetFilters = () => {
    setQuery("");
    setStatusFilter("all");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--crs-bg-canvas)",
        color: "var(--crs-ink)",
        fontFamily: "var(--crs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Agent Review Top Command Strip */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--crs-border)] pb-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <TraceMark className="h-6 w-6 text-[var(--crs-ink)]" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-base font-semibold tracking-[-0.02em]">
                  {isZh ? "多文件 Agent 变更审校台" : "Multi-File Agent Review Panel"}
                </h1>
                <CrsBadge tone="accent">
                  <CrsIcon icon={Sparkles} size="xs" />
                  <span>trace-composer-2</span>
                </CrsBadge>
              </div>
              <div
                style={{ fontFamily: "var(--crs-font-mono)" }}
                className="crs-tabular mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-[var(--crs-ink-muted)]"
              >
                <span className="inline-flex items-center gap-1">
                  <CrsIcon icon={GitBranch} size="xs" />
                  <span>feat/abort-safe-stream</span>
                </span>
                <span>·</span>
                <span className="text-[var(--crs-diff-add-ink)]">+{totalAdded}</span>
                <span className="text-[var(--crs-diff-del-ink)]">−{totalDeleted}</span>
                <span>·</span>
                <span>
                  {pendingCount} {isZh ? "个待审校" : "pending"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CrsButton variant="outline" size="sm" onClick={handleRevertAll}>
              <CrsIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置审校" : "Reset"}</span>
            </CrsButton>
            <CrsButton
              variant="primary"
              size="sm"
              loading={applyingAll}
              disabled={pendingCount === 0}
              onClick={handleAcceptAll}
            >
              <CrsIcon icon={CheckCheck} size="xs" />
              <span>{isZh ? "全部采纳" : "Accept All"}</span>
              <CrsKbd>⌘⏎</CrsKbd>
            </CrsButton>
          </div>
        </header>

        {/* Split Layout: File Tree + Inline Diff Viewport */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Filterable Changed Files Tree */}
          <CrsPanel className="min-w-0 space-y-3 p-3.5 lg:col-span-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--crs-ink)]">
                {isZh ? "变更文件列表" : "Changed Files"}
              </span>
              <span className="crs-tabular text-[11px] text-[var(--crs-ink-muted)]">
                {filteredFiles.length}/{files.length}
              </span>
            </div>

            <div
              style={{
                backgroundColor: "var(--crs-bg-canvas)",
                borderColor: "var(--crs-border)",
                borderRadius: "var(--crs-radius-sm)",
              }}
              className="crs-input-ring flex items-center gap-2 border px-2.5 py-1.5"
            >
              <CrsIcon icon={Search} size="xs" className="text-[var(--crs-ink-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={isZh ? "过滤变更文件" : "Filter changed files"}
                placeholder={isZh ? "按路径或摘要搜索…" : "Filter path or summary…"}
                className="min-w-0 flex-1 bg-transparent text-xs text-[var(--crs-ink)] outline-none placeholder:text-[var(--crs-ink-muted)]"
              />
            </div>

            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: "all", label: isZh ? "全部" : "All" },
                  { id: "pending", label: isZh ? "待审" : "Pending" },
                  { id: "accepted", label: isZh ? "已采纳" : "Accepted" },
                  { id: "rejected", label: isZh ? "已驳回" : "Rejected" },
                ] as const
              ).map((tab) => {
                const active = tab.id === statusFilter;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--crs-action)" : "var(--crs-bg-subtle)",
                      color: active ? "var(--crs-action-ink)" : "var(--crs-ink-secondary)",
                      borderRadius: "var(--crs-radius-xs)",
                    }}
                    className="crs-btn cursor-pointer px-2 py-1 text-[11px] font-medium"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {filteredFiles.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--crs-bg-canvas)",
                  borderColor: "var(--crs-border)",
                  borderRadius: "var(--crs-radius-sm)",
                }}
                className="space-y-3 border p-4 text-center"
              >
                <div className="text-xs font-semibold text-[var(--crs-ink)]">
                  {isZh ? "无匹配的变更文件" : "No matching changed files"}
                </div>
                <p className="text-[11px] leading-relaxed text-[var(--crs-ink-muted)]">
                  {isZh
                    ? `筛选条件「${query || statusFilter}」没有命中的文件，可一键重置恢复全部审校项。`
                    : `No files matched "${query || statusFilter}". Reset filters to inspect all agent edits.`}
                </p>
                <CrsButton variant="outline" size="xs" onClick={resetFilters}>
                  <CrsIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置筛选" : "Reset filters"}</span>
                </CrsButton>
              </div>
            ) : (
              <div className="space-y-1.5">
                {filteredFiles.map((f) => {
                  const selected = activeFile?.id === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedId(f.id)}
                      style={{
                        backgroundColor: selected ? "var(--crs-bg-elevated)" : "transparent",
                        borderColor: selected ? "var(--crs-border-strong)" : "transparent",
                        borderRadius: "var(--crs-radius-sm)",
                      }}
                      className="crs-btn block w-full cursor-pointer border p-2.5 text-left hover:bg-[var(--crs-bg-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--crs-border-focus)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ fontFamily: "var(--crs-font-mono)" }}
                          className="inline-flex min-w-0 items-center gap-1.5 truncate text-xs font-medium text-[var(--crs-ink)]"
                        >
                          <CrsIcon
                            icon={FileCode2}
                            size="xs"
                            className="text-[var(--crs-ink-muted)]"
                          />
                          <span className="truncate">{f.path}</span>
                        </span>
                        <span
                          style={{ fontFamily: "var(--crs-font-mono)" }}
                          className="crs-tabular shrink-0 text-[10px]"
                        >
                          <span className="text-[var(--crs-diff-add-ink)]">+{f.added}</span>{" "}
                          <span className="text-[var(--crs-diff-del-ink)]">−{f.deleted}</span>
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="truncate text-[11px] text-[var(--crs-ink-muted)]">
                          {f.summary[locale]}
                        </span>
                        <CrsBadge
                          tone={
                            f.status === "accepted"
                              ? "add"
                              : f.status === "rejected"
                                ? "del"
                                : "neutral"
                          }
                        >
                          {f.status === "accepted"
                            ? isZh
                              ? "已采纳"
                              : "Accepted"
                            : f.status === "rejected"
                              ? isZh
                                ? "已驳回"
                                : "Rejected"
                              : isZh
                                ? "待审"
                                : "Pending"}
                        </CrsBadge>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </CrsPanel>

          {/* Right: Inline Diff Hunk Inspector */}
          <CrsPanel className="min-w-0 overflow-hidden lg:col-span-8">
            {activeFile ? (
              <div className="flex h-full flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--crs-border)] px-4 py-3">
                  <div className="min-w-0">
                    <div
                      style={{ fontFamily: "var(--crs-font-mono)" }}
                      className="truncate text-xs font-semibold text-[var(--crs-ink)]"
                    >
                      {activeFile.path}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--crs-ink-secondary)]">
                      {activeFile.summary[locale]}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <CrsButton
                      variant="accept"
                      size="xs"
                      onClick={() => updateStatus(activeFile.id, "accepted")}
                    >
                      <CrsIcon icon={Check} size="xs" />
                      <span>{isZh ? "采纳此文件" : "Accept"}</span>
                    </CrsButton>
                    <CrsButton
                      variant="reject"
                      size="xs"
                      onClick={() => updateStatus(activeFile.id, "rejected")}
                    >
                      <CrsIcon icon={X} size="xs" />
                      <span>{isZh ? "驳回" : "Reject"}</span>
                    </CrsButton>
                  </div>
                </div>

                <div
                  style={{ backgroundColor: "var(--crs-bg-canvas)" }}
                  className="crs-diff-settle flex-1 overflow-x-auto py-3"
                >
                  {activeFile.rows.map((row, idx) => (
                    <CrsDiffLine
                      key={`${activeFile.id}-${idx}`}
                      lineNo={row.lineNo}
                      type={row.type}
                      code={row.code}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--crs-border)] px-4 py-2.5 text-[11px] text-[var(--crs-ink-muted)]">
                  <span>
                    {isZh
                      ? "通过 TypeScript 静态类型检查与 14 条单元测试"
                      : "Verified against TypeScript strict mode & 14 unit tests"}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <CrsKbd>⌘Y</CrsKbd>
                    <span>{isZh ? "采纳" : "Accept"}</span>
                    <CrsKbd>⌘N</CrsKbd>
                    <span>{isZh ? "驳回" : "Reject"}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-56 flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="text-sm font-semibold text-[var(--crs-ink)]">
                  {isZh ? "当前筛选下无可审校的 Diff" : "No file selected in current filter"}
                </div>
                <CrsButton variant="outline" size="sm" onClick={resetFilters}>
                  <CrsIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "显示全部变更文件" : "Show all changed files"}</span>
                </CrsButton>
              </div>
            )}
          </CrsPanel>
        </div>
      </div>
    </div>
  );
}
