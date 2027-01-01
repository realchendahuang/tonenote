"use client";

import {
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  FileCode2,
  Globe,
  Heading2,
  MessageSquare,
  Pencil,
  Plus,
  Quote,
  RotateCcw,
  Send,
} from "lucide-react";
import * as React from "react";
import { ToneAvatar, ToneAvatarGroup } from "../avatar";
import { toneCn } from "../cn";
import { ToneSlashMenu, type ToneAnnotationThreadItem } from "../editorial";
import { ToneSelectionToolbar } from "../fluid";
import { formatToneNumber, triggerToneSound, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { ToneSplitPane } from "../patterns";
import { isImeComposing, triggerToneHaptic, useToneLocale } from "../runtime";
import { ToneAlert } from "../ui/alert";
import { ToneBadge } from "../ui/badge";
import { ToneButton } from "../ui/button";
import { ToneCodeBlock } from "../ui/code-block";
import { ToneInput } from "../ui/input";
import { ToneProse } from "../ui/prose";
import { ToneSegmentedControl } from "../ui/segmented-control";
import { ToneTransitionPanel } from "../ui/transition-panel";
import { ToneTreeView, type ToneTreeNode } from "../ui/tree-view";

/* --- 10. ToneKnowledgeDocsBlock (DocTree + DocumentHeader + SelectionToolbar + SlashMenu + Annotations) --- */

export interface ToneKnowledgeDocsBlockProps {
  /** Render inside a bounded embedded card (default `true`); pass `false` for full-viewport standalone workspace */
  contained?: boolean;
  /** Heading level for the document title (defaults to `"h2"` when contained, `"h1"` when standalone) */
  headingAs?: "h1" | "h2" | "h3";
  locale?: ToneLocale;
  className?: string;
}

interface DocRecord {
  id: string;
  code: string;
  titleZh: string;
  titleEn: string;
  updatedZh: string;
  updatedEn: string;
  readingMinutes: number;
  tagZh: string;
  tagEn: string;
}

const DEFAULT_DOC_RECORD: DocRecord = {
  id: "doc-wal",
  code: "RFC-042",
  titleZh: "边缘 SQLite WAL 读写隔离提案",
  titleEn: "Edge SQLite WAL Pool Isolation",
  updatedZh: "15 分钟前",
  updatedEn: "15m ago",
  readingMinutes: 4,
  tagZh: "SQLite WAL",
  tagEn: "SQLite WAL",
};

const DOC_RECORDS: Readonly<Record<string, DocRecord>> = {
  "doc-wal": DEFAULT_DOC_RECORD,
  "doc-timeouts": {
    id: "doc-timeouts",
    code: "RFC-044",
    titleZh: "长连接健康检查与 Busy 超时策略",
    titleEn: "Keepalive Checks & Busy Timeout Policy",
    updatedZh: "2 小时前",
    updatedEn: "2h ago",
    readingMinutes: 5,
    tagZh: "连接治理",
    tagEn: "Pool Policy",
  },
  "doc-checkpoint": {
    id: "doc-checkpoint",
    code: "RFC-047",
    titleZh: "WAL Checkpoint 回收与空闲调度",
    titleEn: "WAL Checkpoint & Idle Truncation",
    updatedZh: "昨天",
    updatedEn: "Yesterday",
    readingMinutes: 6,
    tagZh: "存储引擎",
    tagEn: "Storage Engine",
  },
  "doc-snapshot": {
    id: "doc-snapshot",
    code: "RFC-051",
    titleZh: "增量快照与边缘压缩流同步",
    titleEn: "Incremental Snapshots & Compressed Sync",
    updatedZh: "3 天前",
    updatedEn: "3d ago",
    readingMinutes: 7,
    tagZh: "同步协议",
    tagEn: "Sync Protocol",
  },
  "doc-failover": {
    id: "doc-failover",
    code: "OPS-118",
    titleZh: "只读副本降级与主库故障切换手册",
    titleEn: "Replica Fallback & Primary Failover Runbook",
    updatedZh: "4 天前",
    updatedEn: "4d ago",
    readingMinutes: 5,
    tagZh: "故障切换",
    tagEn: "Failover",
  },
  "doc-draining": {
    id: "doc-draining",
    code: "OPS-124",
    titleZh: "边缘节点平滑排空与租约迁移",
    titleEn: "Graceful Node Drain & Lease Handoff",
    updatedZh: "上周",
    updatedEn: "Last week",
    readingMinutes: 4,
    tagZh: "发布运维",
    tagEn: "Operations",
  },
  "doc-backpressure": {
    id: "doc-backpressure",
    code: "OPS-131",
    titleZh: "突发读放大限流与队列降级预案",
    titleEn: "Read Amplification & Queue Backpressure",
    updatedZh: "上周",
    updatedEn: "Last week",
    readingMinutes: 5,
    tagZh: "稳定性",
    tagEn: "Reliability",
  },
  "doc-slo": {
    id: "doc-slo",
    code: "ENG-009",
    titleZh: "尾延迟 SLO 基线与告警分级规范",
    titleEn: "Tail-Latency SLOs & Alert Thresholds",
    updatedZh: "2 周前",
    updatedEn: "2w ago",
    readingMinutes: 4,
    tagZh: "可观测性",
    tagEn: "Observability",
  },
  "doc-bench": {
    id: "doc-bench",
    code: "ENG-014",
    titleZh: "多区域压测复现与基准采集脚本",
    titleEn: "Multi-Region Benchmark Harness",
    updatedZh: "2 周前",
    updatedEn: "2w ago",
    readingMinutes: 6,
    tagZh: "性能基准",
    tagEn: "Benchmarks",
  },
  "doc-adr": {
    id: "doc-adr",
    code: "ENG-021",
    titleZh: "存储与路由架构决策记录索引",
    titleEn: "Storage & Routing ADR Index",
    updatedZh: "上月",
    updatedEn: "Last month",
    readingMinutes: 3,
    tagZh: "架构决策",
    tagEn: "ADR",
  },
};

export function ToneKnowledgeDocsBlock({
  contained = true,
  headingAs,
  locale,
  className = "",
}: ToneKnowledgeDocsBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const resolvedHeadingAs = headingAs ?? (contained ? "h2" : "h1");
  const HeadingTag = resolvedHeadingAs;
  const docInstanceId = React.useId();

  const [activeDocId, setActiveDocId] = React.useState("doc-wal");
  const activeDoc = DOC_RECORDS[activeDocId] ?? DEFAULT_DOC_RECORD;

  const [docTitle, setDocTitle] = React.useState(isZh ? activeDoc.titleZh : activeDoc.titleEn);
  const [editingTitle, setEditingTitle] = React.useState(false);
  const [titleDraft, setTitleDraft] = React.useState(docTitle);

  const [slashOpen, setSlashOpen] = React.useState(false);
  const [rightTab, setRightTab] = React.useState<"annotations" | "toc">("annotations");
  const [threadFilter, setThreadFilter] = React.useState<"open" | "resolved">("open");
  const [replyDrafts, setReplyDrafts] = React.useState<Record<string, string>>({});
  const [reviewStatus, setReviewStatus] = React.useState<"pending" | "accepted" | "reverted">(
    "pending"
  );
  const [activeOutlineId, setActiveOutlineId] = React.useState("sec-principle");
  const [insertedBlocks, setInsertedBlocks] = React.useState<string[]>([]);

  const buildInitialThreads = React.useCallback(
    (zh: boolean): ToneAnnotationThreadItem[] => [
      {
        id: "ann-1",
        quote: zh
          ? "写操作通过作用域隔离的串行租约提交至本地 WAL，只读查询路由至常驻只读副本连接池，避免长查询阻塞 Checkpoint 回收。"
          : "Write transactions acquire a scoped single-writer lease against the primary WAL, while read-only queries route to pooled read replicas so long scans never stall checkpoint truncation.",
        status: "open",
        suggestion: zh
          ? "将 PRAGMA busy_timeout 固定为 1500ms，并在连接回收前触发 PASSIVE checkpoint，避免尾部写入排队突增。"
          : "Pin PRAGMA busy_timeout to 1500ms and schedule a PASSIVE checkpoint before pool eviction to keep p99 write queuing flat.",
        comments: [
          {
            id: "cm-1",
            author: zh ? "林知夏" : "Maya Lin",
            body: zh
              ? "已对比压测曲线，读写池拆开后长查询不再拖慢写入队列，P95 延迟稳住了。"
              : "Confirmed on the staging trace—separating the read pool keeps analytical scans from stalling the writer queue and holds p95 latency steady.",
            timestamp: zh ? "12 分钟前" : "12m ago",
          },
        ],
      },
    ],
    []
  );

  const [threads, setThreads] = React.useState<ToneAnnotationThreadItem[]>(() =>
    buildInitialThreads(isZh)
  );

  React.useEffect(() => {
    setThreads((prev) => {
      const defaults = buildInitialThreads(isZh);
      const nextDefault = defaults[0];
      if (!nextDefault) return prev;
      return prev.map((t) => (t.id === "ann-1" ? { ...nextDefault, status: t.status } : t));
    });
  }, [isZh, buildInitialThreads]);

  React.useEffect(() => {
    const nextTitle = isZh ? activeDoc.titleZh : activeDoc.titleEn;
    setDocTitle(nextTitle);
    setTitleDraft(nextTitle);
    setEditingTitle(false);
  }, [activeDoc, isZh]);

  const docTree = React.useMemo<ReadonlyArray<ToneTreeNode>>(
    () => [
      {
        id: "dir-storage",
        label: isZh ? "存储架构" : "Storage RFCs",
        kind: "folder",
        children: [
          { id: "doc-wal", label: isZh ? "WAL 读写隔离池" : "WAL Pool Isolation", kind: "file" },
          {
            id: "doc-timeouts",
            label: isZh ? "Busy 超时策略" : "Busy Timeout Policy",
            kind: "file",
          },
          {
            id: "doc-checkpoint",
            label: isZh ? "Checkpoint 回收调度" : "Checkpoint Scheduling",
            kind: "file",
          },
          {
            id: "doc-snapshot",
            label: isZh ? "增量快照与压缩流" : "Incremental Snapshots",
            kind: "file",
          },
        ],
      },
      {
        id: "dir-ops",
        label: isZh ? "运行手册" : "Runbooks",
        kind: "folder",
        children: [
          {
            id: "doc-failover",
            label: isZh ? "副本故障切换" : "Replica Failover",
            kind: "file",
          },
          {
            id: "doc-draining",
            label: isZh ? "边缘节点平滑排空" : "Graceful Node Drain",
            kind: "file",
          },
          {
            id: "doc-backpressure",
            label: isZh ? "读放大限流预案" : "Read Backpressure",
            kind: "file",
          },
        ],
      },
      {
        id: "dir-handbook",
        label: isZh ? "工程规范" : "Handbook",
        kind: "folder",
        children: [
          {
            id: "doc-slo",
            label: isZh ? "尾延迟 SLO 基线" : "Tail-Latency SLOs",
            kind: "file",
          },
          {
            id: "doc-bench",
            label: isZh ? "压测复现与脚本" : "Benchmark Harness",
            kind: "file",
          },
          {
            id: "doc-adr",
            label: isZh ? "架构决策记录索引" : "ADR Index",
            kind: "file",
          },
        ],
      },
    ],
    [isZh]
  );

  const tocItems = React.useMemo(
    () => [
      {
        id: "sec-principle",
        label: isZh ? "单写者租约与只读复用" : "Single-Writer Lease & Read Reuse",
      },
      {
        id: "sec-review",
        label: isZh ? "连接池隔离与超时回退" : "Pool Isolation & Timeout Backoff",
      },
      {
        id: "sec-config",
        label: isZh ? "运行时配置参数" : "Runtime Configuration",
      },
      {
        id: "sec-refs",
        label: isZh ? "压测基准与参考" : "Benchmarks & References",
      },
    ],
    [isZh]
  );

  const commitTitle = () => {
    const trimmed = titleDraft.trim();
    if (trimmed && trimmed !== docTitle) {
      setDocTitle(trimmed);
    } else {
      setTitleDraft(docTitle);
    }
    setEditingTitle(false);
  };

  const handleAddAnnotation = (note: string, selectedText: string) => {
    const next: ToneAnnotationThreadItem = {
      id: `ann-${Date.now()}`,
      quote: selectedText,
      status: "open",
      comments: [
        {
          id: `cm-${Date.now()}`,
          author: isZh ? "沈清音" : "Alex Chen",
          body: note,
          timestamp: isZh ? "刚刚" : "Just now",
        },
      ],
    };
    setThreads((prev) => [next, ...prev]);
    setThreadFilter("open");
    setRightTab("annotations");
  };

  const submitReply = (threadId: string) => {
    const text = (replyDrafts[threadId] ?? "").trim();
    if (!text) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              comments: [
                ...t.comments,
                {
                  id: `r-${Date.now()}`,
                  author: isZh ? "沈清音" : "Alex Chen",
                  body: text,
                  timestamp: isZh ? "刚刚" : "Just now",
                },
              ],
            }
          : t
      )
    );
    setReplyDrafts((prev) => ({ ...prev, [threadId]: "" }));
    triggerToneHaptic("selection");
    triggerToneSound("tick");
  };

  const openThreadsCount = threads.filter((t) => t.status === "open").length;
  const resolvedThreadsCount = threads.length - openThreadsCount;
  const visibleThreads = threads.filter((t) => t.status === threadFilter);

  const reviewOriginal = isZh
    ? "读写查询共用单一全局 SQLite 连接池，未设置 busy_timeout 退避与定期 Checkpoint 回收。"
    : "Read scans and write transactions share one global SQLite pool without busy_timeout backoff or periodic checkpoint truncation.";
  const reviewProposed = isZh
    ? "将单写者连接与常驻只读副本池解耦，固定 PRAGMA busy_timeout = 1500，并在空闲窗口执行 PASSIVE WAL Checkpoint。"
    : "Isolate a single-writer handle from pooled read replicas, pin PRAGMA busy_timeout = 1500, and run PASSIVE WAL checkpoints during idle windows.";

  const collaborators = isZh
    ? [{ name: "沈清音" }, { name: "林知夏" }, { name: "周明远" }]
    : [{ name: "Alex Chen" }, { name: "Maya Lin" }, { name: "Daniel Zhou" }];

  const DocMainTag = contained ? "div" : "main";

  return (
    <div
      data-slot={contained ? "card" : undefined}
      className={toneCn(
        "w-full min-w-0",
        contained
          ? "tone-card h-[960px] overflow-hidden lg:h-[620px]"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg)] shadow-none lg:h-dvh lg:overflow-hidden",
        className
      )}
    >
      <ToneSplitPane
        className={toneCn("rounded-none border-0", contained ? "h-full" : "min-h-dvh lg:h-full")}
        stackBelow={780}
        defaultRatio={0.22}
        defaultThirdRatio={0.28}
        collapsible="both"
        locale={activeLocale}
        first={
          <div className="tone-scrollbar flex h-full min-h-0 min-w-0 flex-col overflow-y-auto bg-[var(--tone-bg-sidebar)] p-3">
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-1.5 pb-2.5">
              <span
                style={{ fontSize: "var(--tone-text-caption)" }}
                className="font-semibold text-[var(--tone-ink)]"
              >
                {isZh ? "工程知识库" : "Engineering Wiki"}
              </span>
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="tone-tabular text-[var(--tone-ink-muted)]"
              >
                {isZh
                  ? `${formatToneNumber(10, { locale: activeLocale })} 篇`
                  : `${formatToneNumber(10, { locale: activeLocale })} docs`}
              </span>
            </div>
            <ToneTreeView
              nodes={docTree}
              selectedId={activeDocId}
              defaultExpanded={["dir-storage", "dir-ops", "dir-handbook"]}
              onSelect={(id) => {
                if (id.startsWith("doc-")) {
                  setActiveDocId(id);
                  triggerToneSound("tick");
                }
              }}
            />
          </div>
        }
        second={
          <DocMainTag
            className={toneCn(
              "tone-scrollbar relative h-full min-h-0 min-w-0 overflow-y-auto bg-[var(--tone-bg)]",
              contained
                ? "px-4 pt-5 pb-8 sm:px-7 sm:pt-7"
                : "px-5 pt-7 pb-14 sm:px-8 lg:px-12 lg:pt-9 lg:pb-16"
            )}
          >
            <div className="mx-auto max-w-[65ch] space-y-5">
              {/* Clean Document Header (no boxed icon beside H1; doc code shown once calmly) */}
              <header
                lang={activeLocale}
                className="space-y-3.5 border-b border-[var(--tone-border)] pb-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="tone-tabular font-medium text-[var(--tone-ink-muted)]"
                    >
                      {activeDoc.code}
                    </span>
                    <span aria-hidden="true" className="text-[var(--tone-border-strong)]">
                      /
                    </span>
                    <ToneBadge tone="success">{isZh ? "已核验" : "Verified"}</ToneBadge>
                    <ToneBadge tone="neutral">{isZh ? activeDoc.tagZh : activeDoc.tagEn}</ToneBadge>
                  </div>

                  <ToneButton
                    variant={slashOpen ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setSlashOpen((v) => !v)}
                  >
                    <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{isZh ? "/ 插入块" : "/ Insert block"}</span>
                  </ToneButton>
                </div>

                <div>
                  {editingTitle ? (
                    <input
                      autoFocus
                      value={titleDraft}
                      onChange={(e) => setTitleDraft(e.target.value)}
                      onBlur={commitTitle}
                      onKeyDown={(e) => {
                        if (isImeComposing(e)) return;
                        if (e.key === "Enter") {
                          e.preventDefault();
                          commitTitle();
                        } else if (e.key === "Escape") {
                          setTitleDraft(docTitle);
                          setEditingTitle(false);
                        }
                      }}
                      aria-label={isZh ? "文档标题" : "Document title"}
                      style={{ fontSize: "var(--tone-text-2xl)" }}
                      className="tone-display-heading tone-focus w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-accent)] bg-[var(--tone-bg-input)] px-2 py-0.5 text-[var(--tone-ink)] outline-none"
                    />
                  ) : (
                    <HeadingTag
                      lang={activeLocale}
                      style={{ fontSize: "var(--tone-text-2xl)" }}
                      className="tone-display-heading text-balance text-[var(--tone-ink)]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setTitleDraft(docTitle);
                          setEditingTitle(true);
                        }}
                        className="group tone-focus inline-flex max-w-full cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] text-start"
                      >
                        <span className="min-w-0 break-words">{docTitle}</span>
                        <Pencil
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          aria-hidden="true"
                          className="tone-hover-reveal shrink-0 text-[var(--tone-ink-muted)]"
                        />
                      </button>
                    </HeadingTag>
                  )}
                </div>

                <div
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[var(--tone-ink-muted)]"
                >
                  <div className="inline-flex items-center gap-2">
                    <ToneAvatarGroup items={collaborators} size="xs" max={4} />
                    <span>
                      {collaborators[0]?.name}
                      {isZh
                        ? ` 等 ${formatToneNumber(collaborators.length, { locale: activeLocale })} 人`
                        : ` +${formatToneNumber(collaborators.length - 1, { locale: activeLocale })}`}
                    </span>
                  </div>
                  <span className="tone-tabular">
                    {isZh ? `更新于 ${activeDoc.updatedZh}` : `Updated ${activeDoc.updatedEn}`}
                  </span>
                  <span className="tone-tabular inline-flex items-center gap-1">
                    <Clock size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>
                      {isZh
                        ? `约 ${formatToneNumber(activeDoc.readingMinutes, { locale: activeLocale })} 分钟阅读`
                        : `${formatToneNumber(activeDoc.readingMinutes, { locale: activeLocale })} min read`}
                    </span>
                  </span>
                </div>
              </header>

              {slashOpen && (
                <ToneSlashMenu
                  open={slashOpen}
                  onOpenChange={setSlashOpen}
                  showPreview
                  locale={activeLocale}
                  items={[
                    {
                      id: "blk-h2",
                      group: isZh ? "基础块" : "Basic",
                      label: isZh ? "二级标题" : "Heading 2",
                      icon: (
                        <Heading2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      ),
                      shortcut: "##",
                    },
                    {
                      id: "blk-callout",
                      group: isZh ? "基础块" : "Basic",
                      label: isZh ? "语义提示块" : "Callout Note",
                      icon: <Quote size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                      shortcut: ">",
                    },
                    {
                      id: "blk-code",
                      group: isZh ? "研发" : "Engineering",
                      label: isZh ? "多标签代码块" : "Tabbed Code Block",
                      icon: (
                        <FileCode2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      ),
                      shortcut: "```",
                    },
                    {
                      id: "blk-ai",
                      group: "AI",
                      label: isZh ? "AI 句级审校建议" : "AI Inline Review",
                      icon: <Cpu size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                    },
                  ]}
                  onSelect={(item) => {
                    setInsertedBlocks((prev) => [...prev, item.label]);
                  }}
                />
              )}

              <section id={`${docInstanceId}-sec-principle`} className="space-y-4">
                <ToneSelectionToolbar
                  locale={activeLocale}
                  clearOnAction
                  actions={[
                    {
                      id: "annotate",
                      label: isZh ? "添加批注" : "Annotate",
                      icon: (
                        <MessageSquare
                          size={12}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                        />
                      ),
                      inlineInput: {
                        placeholder: isZh
                          ? "输入批注意见，回车提交…"
                          : "Add a note and press Enter…",
                        submitLabel: isZh ? "发布" : "Post",
                        onSubmit: handleAddAnnotation,
                      },
                    },
                    {
                      id: "rewrite",
                      label: isZh ? "AI 精简" : "Tighten",
                      icon: <Cpu size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                      inlineInput: {
                        placeholder: isZh ? "输入改写要求…" : "Describe rewrite…",
                        submitLabel: isZh ? "生成" : "Apply",
                        onSubmit: (instruction, selected) =>
                          handleAddAnnotation(`[AI · ${instruction}]`, selected),
                      },
                    },
                  ]}
                >
                  <ToneProse>
                    <p>
                      {isZh
                        ? "写操作通过作用域隔离的串行租约提交至本地 WAL，只读查询路由至常驻只读副本连接池，避免长查询阻塞 Checkpoint 回收。在高并发读放大场景下，句柄层隔离可将写入排队与分析型扫描彻底解耦，确保边缘节点 P99 写延迟稳定在可预测边界内。"
                        : "Write transactions acquire a scoped single-writer lease against the primary WAL, while read-only queries route to pooled read replicas so long scans never stall checkpoint truncation. Under burst read amplification, handle-level isolation decouples write queuing from analytical scans and keeps edge node p99 write latency predictable."}
                    </p>
                  </ToneProse>
                </ToneSelectionToolbar>

                <ToneAlert
                  tone="info"
                  title={isZh ? "只读查询零写锁阻塞" : "Zero Writer Contention on Reads"}
                >
                  <span className="tone-tabular">
                    {isZh
                      ? "读写连接在句柄层彻底隔离，突发读流量仅在只读副本内排队，主库写入 P99 保持在 12ms 以内并支持降级直连。"
                      : "Read and write handles are isolated at pool checkout; burst read traffic queues strictly against replicas while primary writes stay under 12ms p99 with direct fallback."}
                  </span>
                </ToneAlert>
              </section>

              {/* Calm 2-Line Block Diff Suggestion Card (Sole Solid Primary CTA on Screen) */}
              <section
                id={`${docInstanceId}-sec-review`}
                data-slot="card"
                data-tone-inline-review-status={reviewStatus}
                className="tone-card overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <span
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="inline-flex items-center gap-1.5 font-medium text-[var(--tone-ink)]"
                    >
                      <Cpu
                        size={13}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        className="text-[var(--tone-ink-secondary)]"
                      />
                      <span>
                        {reviewStatus === "pending"
                          ? isZh
                            ? "建议修改"
                            : "Suggested edit"
                          : reviewStatus === "accepted"
                            ? isZh
                              ? "已应用修改"
                              : "Edit applied"
                            : isZh
                              ? "已恢复原文"
                              : "Reverted to original"}
                      </span>
                    </span>

                    <ToneBadge tone="success" className="tone-tabular">
                      {isZh ? "置信度 96%" : "96% confidence"}
                    </ToneBadge>

                    <span
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="tone-tabular text-[var(--tone-ink-muted)]"
                    >
                      §2.1
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {reviewStatus === "pending" ? (
                      <>
                        <ToneButton
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setReviewStatus("reverted");
                            triggerToneHaptic("impact-light");
                            triggerToneSound("toggle-off");
                          }}
                        >
                          <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          <span>{isZh ? "忽略" : "Dismiss"}</span>
                        </ToneButton>
                        <ToneButton
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            setReviewStatus("accepted");
                            triggerToneHaptic("success");
                            triggerToneSound("confirm");
                          }}
                        >
                          <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          <span>{isZh ? "接受" : "Accept"}</span>
                        </ToneButton>
                      </>
                    ) : reviewStatus === "accepted" ? (
                      <ToneButton
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setReviewStatus("reverted");
                          triggerToneSound("toggle-off");
                        }}
                      >
                        <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{isZh ? "撤回" : "Undo"}</span>
                      </ToneButton>
                    ) : (
                      <ToneButton
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setReviewStatus("accepted");
                          triggerToneSound("confirm");
                        }}
                      >
                        <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{isZh ? "重新应用" : "Re-apply"}</span>
                      </ToneButton>
                    )}
                  </div>
                </div>

                <div className="p-4">
                  {reviewStatus === "pending" ? (
                    <div className="space-y-2">
                      <div className="flex items-start gap-2.5 rounded-[var(--tone-radius-md)] border-s-2 border-[var(--tone-danger)] bg-[var(--tone-danger-soft)] px-3 py-2">
                        <span
                          aria-hidden="true"
                          style={{
                            fontFamily: "var(--tone-font-mono)",
                            fontSize: "var(--tone-text-sm)",
                          }}
                          className="shrink-0 font-semibold text-[var(--tone-danger-ink)] select-none"
                        >
                          −
                        </span>
                        <p
                          style={{ fontSize: "var(--tone-text-caption)" }}
                          className="leading-relaxed text-[var(--tone-danger-ink)]"
                        >
                          {reviewOriginal}
                        </p>
                      </div>
                      <div className="flex items-start gap-2.5 rounded-[var(--tone-radius-md)] border-s-2 border-[var(--tone-success)] bg-[var(--tone-success-soft)] px-3 py-2">
                        <span
                          aria-hidden="true"
                          style={{
                            fontFamily: "var(--tone-font-mono)",
                            fontSize: "var(--tone-text-sm)",
                          }}
                          className="shrink-0 font-semibold text-[var(--tone-success-ink)] select-none"
                        >
                          +
                        </span>
                        <p
                          style={{ fontSize: "var(--tone-text-caption)" }}
                          className="leading-relaxed text-[var(--tone-success-ink)]"
                        >
                          {reviewProposed}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className={toneCn(
                        "leading-relaxed",
                        reviewStatus === "accepted"
                          ? "text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-secondary)]"
                      )}
                    >
                      {reviewStatus === "accepted" ? reviewProposed : reviewOriginal}
                    </p>
                  )}
                </div>
              </section>

              <section id={`${docInstanceId}-sec-config`}>
                <ToneCodeBlock
                  title="sqlite-pool.ts"
                  language="ts"
                  code={`export const walPoolConfig = {\n  journalMode: "WAL",\n  busyTimeoutMs: 1500,\n  maxReadHandles: 12,\n};`}
                  locale={activeLocale}
                />
              </section>

              {insertedBlocks.length > 0 && (
                <div className="space-y-2">
                  {insertedBlocks.map((label, idx) => (
                    <div
                      key={`${label}-${idx}`}
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-[var(--tone-ink-secondary)]"
                    >
                      <span>
                        {isZh ? `已通过 / 指令插入：${label}` : `Inserted via / menu: ${label}`}
                      </span>
                      <ToneBadge tone="neutral" className="tone-tabular">
                        {isZh ? `块 #${idx + 1}` : `Block #${idx + 1}`}
                      </ToneBadge>
                    </div>
                  ))}
                </div>
              )}

              {/* Clean Localized Reference Link Card (Zero Bilingual Collision, Clean Bottom Margin) */}
              <section id={`${docInstanceId}-sec-refs`}>
                <a
                  href="https://docs.tonenote.dev/benchmarks/wal-pool-isolation"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="tone-card tone-hover-card tone-focus flex flex-col gap-2 rounded-[var(--tone-radius-xl)] px-4 py-3.5 text-start transition-colors duration-[var(--tone-dur-micro)]"
                >
                  <div
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="font-semibold text-[var(--tone-ink)]"
                  >
                    {isZh
                      ? "边缘存储基准报告：WAL 隔离池与副本尾延迟对照"
                      : "Edge Storage Benchmark: WAL Pool Isolation & Replica Tail Latency"}
                  </div>
                  <p
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="leading-relaxed text-[var(--tone-ink-muted)]"
                  >
                    {isZh
                      ? "包含 12 节点并发读写压测曲线、Checkpoint 停顿分布与副本故障切换演练记录。"
                      : "Includes 12-node concurrent read/write traces, checkpoint stall histograms, and failover drills."}
                  </p>
                  <div
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                    className="tone-tabular flex items-center gap-2 text-[var(--tone-ink-muted)]"
                  >
                    <Globe
                      size={12}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="shrink-0"
                    />
                    <span className="truncate">docs.tonenote.dev</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">
                      {isZh ? "基准报告 · 2026 Q1" : "Benchmark · Q1 2026"}
                    </span>
                  </div>
                </a>
              </section>
            </div>
          </DocMainTag>
        }
        third={
          <div className="flex h-full min-h-0 min-w-0 flex-col bg-[var(--tone-bg-sidebar)] p-3">
            <div className="mb-3 shrink-0">
              <ToneSegmentedControl<"annotations" | "toc">
                size="sm"
                value={rightTab}
                onChange={setRightTab}
                ariaLabel={isZh ? "文档侧栏视图" : "Document rail view"}
                options={[
                  {
                    value: "annotations",
                    label: (
                      <span className="tone-tabular">
                        {isZh ? `批注 (${threads.length})` : `Notes (${threads.length})`}
                      </span>
                    ),
                  },
                  { value: "toc", label: isZh ? "大纲" : "Outline" },
                ]}
              />
            </div>

            <ToneTransitionPanel
              activeKey={rightTab}
              direction={rightTab === "toc" ? 1 : -1}
              className="min-h-0 flex-1 [&>div]:h-full [&>div>div]:flex [&>div>div]:h-full [&>div>div]:flex-col"
            >
              {rightTab === "annotations" ? (
                <div className="flex min-h-0 flex-1 flex-col">
                  {/* Quiet filter row directly under the Notes tab (zero redundant "Annotations" header) */}
                  <div className="mb-2.5 flex shrink-0 items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2.5">
                    <div
                      role="group"
                      aria-label={isZh ? "批注状态筛选" : "Filter notes"}
                      className="inline-flex items-center gap-1"
                    >
                      {(
                        [
                          {
                            id: "open" as const,
                            label: isZh ? "待处理" : "Open",
                            count: openThreadsCount,
                          },
                          {
                            id: "resolved" as const,
                            label: isZh ? "已解决" : "Resolved",
                            count: resolvedThreadsCount,
                          },
                        ] as const
                      ).map((opt) => {
                        const active = threadFilter === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              setThreadFilter(opt.id);
                              triggerToneSound("tick");
                            }}
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className={toneCn(
                              "tone-focus tone-tabular cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-medium transition-colors duration-[var(--tone-dur-micro)]",
                              active
                                ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                                : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                            )}
                          >
                            {opt.label} {formatToneNumber(opt.count, { locale: activeLocale })}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Thread list (hairline dividers; secondary button so only 1 solid CTA exists on screen) */}
                  <div className="tone-scrollbar min-h-0 flex-1 divide-y divide-[var(--tone-border)] overflow-y-auto">
                    {visibleThreads.length === 0 ? (
                      <div
                        style={{ fontSize: "var(--tone-text-caption)" }}
                        className="py-8 text-center text-[var(--tone-ink-muted)]"
                      >
                        {threadFilter === "open"
                          ? isZh
                            ? "暂无待处理批注"
                            : "No open notes"
                          : isZh
                            ? "暂无已解决批注"
                            : "No resolved notes"}
                      </div>
                    ) : (
                      visibleThreads.map((thread) => {
                        const draft = replyDrafts[thread.id] ?? "";
                        return (
                          <div key={thread.id} className="space-y-3 py-3 first:pt-1">
                            <div className="flex items-start justify-between gap-2">
                              <blockquote
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className="line-clamp-2 min-w-0 flex-1 border-s-2 border-[var(--tone-border-strong)] ps-2.5 text-[var(--tone-ink-secondary)]"
                              >
                                {thread.quote}
                              </blockquote>
                              <button
                                type="button"
                                onClick={() => {
                                  const nextStatus = thread.status === "open" ? "resolved" : "open";
                                  setThreads((prev) =>
                                    prev.map((t) =>
                                      t.id === thread.id ? { ...t, status: nextStatus } : t
                                    )
                                  );
                                  triggerToneHaptic("success");
                                  triggerToneSound("tick");
                                }}
                                aria-label={
                                  thread.status === "open"
                                    ? isZh
                                      ? "标记已解决"
                                      : "Resolve note"
                                    : isZh
                                      ? "重新打开"
                                      : "Reopen note"
                                }
                                title={
                                  thread.status === "open"
                                    ? isZh
                                      ? "标记已解决"
                                      : "Resolve note"
                                    : isZh
                                      ? "重新打开"
                                      : "Reopen note"
                                }
                                className="tone-focus tone-touch-target inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                              >
                                {thread.status === "open" ? (
                                  <CheckCircle2
                                    size={13}
                                    strokeWidth={TONE_ICON_STROKE}
                                    absoluteStrokeWidth
                                  />
                                ) : (
                                  <RotateCcw
                                    size={13}
                                    strokeWidth={TONE_ICON_STROKE}
                                    absoluteStrokeWidth
                                  />
                                )}
                              </button>
                            </div>

                            {thread.suggestion && (
                              <div className="space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    style={{ fontSize: "var(--tone-text-sm)" }}
                                    className="inline-flex items-center gap-1.5 font-medium text-[var(--tone-ink-secondary)]"
                                  >
                                    <Cpu
                                      size={12}
                                      strokeWidth={TONE_ICON_STROKE}
                                      absoluteStrokeWidth
                                    />
                                    <span>{isZh ? "建议替换为" : "Suggested edit"}</span>
                                  </span>
                                  {thread.status === "open" && (
                                    <ToneButton
                                      variant="secondary"
                                      size="sm"
                                      onClick={() => {
                                        setThreads((prev) =>
                                          prev.map((t) =>
                                            t.id === thread.id ? { ...t, status: "resolved" } : t
                                          )
                                        );
                                        triggerToneHaptic("success");
                                        triggerToneSound("confirm");
                                      }}
                                    >
                                      <Check
                                        size={12}
                                        strokeWidth={TONE_ICON_STROKE}
                                        absoluteStrokeWidth
                                      />
                                      <span>{isZh ? "采纳" : "Apply"}</span>
                                    </ToneButton>
                                  )}
                                </div>
                                <p
                                  style={{ fontSize: "var(--tone-text-caption)" }}
                                  className="leading-relaxed text-[var(--tone-ink)]"
                                >
                                  {thread.suggestion}
                                </p>
                              </div>
                            )}

                            <div className="space-y-2.5">
                              {thread.comments.map((c) => (
                                <div key={c.id} className="flex items-start gap-2">
                                  <ToneAvatar name={c.author} size="xs" />
                                  <div className="min-w-0 flex-1 space-y-0.5">
                                    <div className="flex items-baseline justify-between gap-2">
                                      <span
                                        style={{ fontSize: "var(--tone-text-sm)" }}
                                        className="font-semibold text-[var(--tone-ink)]"
                                      >
                                        {c.author}
                                      </span>
                                      <span
                                        style={{ fontSize: "var(--tone-text-sm)" }}
                                        className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
                                      >
                                        {c.timestamp}
                                      </span>
                                    </div>
                                    <p
                                      style={{ fontSize: "var(--tone-text-caption)" }}
                                      className="leading-relaxed text-[var(--tone-ink-secondary)]"
                                    >
                                      {c.body}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {thread.status === "open" && (
                              <div className="flex items-center gap-1.5 pt-1">
                                <ToneInput
                                  value={draft}
                                  onChange={(e) =>
                                    setReplyDrafts((prev) => ({
                                      ...prev,
                                      [thread.id]: e.target.value,
                                    }))
                                  }
                                  placeholder={isZh ? "回复此批注…" : "Reply to note…"}
                                  aria-label={isZh ? "回复此批注" : "Reply to note"}
                                  onKeyDown={(e) => {
                                    if (isImeComposing(e)) return;
                                    if (e.key === "Enter") {
                                      e.preventDefault();
                                      submitReply(thread.id);
                                    }
                                  }}
                                />
                                <ToneButton
                                  variant="secondary"
                                  size="icon"
                                  disabled={!draft.trim()}
                                  aria-label={isZh ? "发送回复" : "Send reply"}
                                  onClick={() => submitReply(thread.id)}
                                >
                                  <Send
                                    size={13}
                                    strokeWidth={TONE_ICON_STROKE}
                                    absoluteStrokeWidth
                                  />
                                </ToneButton>
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              ) : (
                <nav
                  aria-label={isZh ? "文档目录" : "Table of contents"}
                  className="space-y-1 border-s border-[var(--tone-border)] ps-3"
                >
                  {tocItems.map((item) => {
                    const isActive = activeOutlineId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveOutlineId(item.id);
                          triggerToneSound("tick");
                          if (typeof document !== "undefined") {
                            const target = document.getElementById(`${docInstanceId}-${item.id}`);
                            target?.scrollIntoView({ behavior: "auto", block: "start" });
                          }
                        }}
                        style={{ fontSize: "var(--tone-text-caption)" }}
                        className={toneCn(
                          "tone-focus block w-full cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-start transition-colors duration-[var(--tone-dur-micro)]",
                          isActive
                            ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                            : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        )}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </nav>
              )}
            </ToneTransitionPanel>
          </div>
        }
      />
    </div>
  );
}
