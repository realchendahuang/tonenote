import {
  Check,
  Columns3,
  FileText,
  FolderOpen,
  GanttChart,
  MessageSquareText,
  PanelLeft,
  Plus,
  Share2,
  Slash,
  Sparkles,
  Table2,
} from "lucide-react";
import * as React from "react";
import {
  FeishuWingMark,
  FsAvatar,
  FsButton,
  FsIcon,
  FsTag,
  type FsTagTone,
  FsViewTabs,
} from "../primitives";

type WorkspaceDocId = "bitable-q4" | "doc-spec";
type BitableView = "grid" | "kanban" | "gantt";
type TaskStatus = "todo" | "progress" | "review" | "done";

interface BitableRecord {
  id: string;
  key: string;
  titleZh: string;
  titleEn: string;
  owner: string;
  initials: string;
  avatarTone: "blue" | "mint" | "purple" | "warning";
  status: TaskStatus;
  priority: "P0" | "P1" | "P2";
  moduleZh: string;
  moduleEn: string;
  startDay: number; // 1..20
  spanDays: number;
}

const INITIAL_RECORDS: BitableRecord[] = [
  {
    id: "r1",
    key: "FS-204",
    titleZh: "云文档划词批注支持多级回复折叠",
    titleEn: "Docs inline comment threaded collapse",
    owner: "林知行",
    initials: "林",
    avatarTone: "blue",
    status: "done",
    priority: "P0",
    moduleZh: "云文档",
    moduleEn: "Docs",
    startDay: 1,
    spanDays: 6,
  },
  {
    id: "r2",
    key: "FS-208",
    titleZh: "多维表格甘特视图拖拽工期联动",
    titleEn: "Bitable Gantt drag-to-reschedule sync",
    owner: "陈书瑶",
    initials: "陈",
    avatarTone: "mint",
    status: "progress",
    priority: "P0",
    moduleZh: "多维表格",
    moduleEn: "Bitable",
    startDay: 4,
    spanDays: 8,
  },
  {
    id: "r3",
    key: "FS-211",
    titleZh: "飞书智能伙伴会议结论一键写入表行",
    titleEn: "Feishu AI meeting action export to Bitable",
    owner: "苏远",
    initials: "苏",
    avatarTone: "purple",
    status: "review",
    priority: "P1",
    moduleZh: "智能伙伴",
    moduleEn: "Feishu AI",
    startDay: 8,
    spanDays: 6,
  },
  {
    id: "r4",
    key: "FS-215",
    titleZh: "企业 SSO 目录增量同步审计面板",
    titleEn: "Enterprise SSO delta sync audit panel",
    owner: "周明哲",
    initials: "周",
    avatarTone: "warning",
    status: "todo",
    priority: "P1",
    moduleZh: "安全治理",
    moduleEn: "Security",
    startDay: 12,
    spanDays: 6,
  },
  {
    id: "r5",
    key: "FS-219",
    titleZh: "跨组织外联群文件防截屏水印",
    titleEn: "External chat file watermark guard",
    owner: "林知行",
    initials: "林",
    avatarTone: "blue",
    status: "progress",
    priority: "P2",
    moduleZh: "即时消息",
    moduleEn: "Messenger",
    startDay: 9,
    spanDays: 7,
  },
];

const STATUS_ORDER: TaskStatus[] = ["todo", "progress", "review", "done"];

const STATUS_META: Record<TaskStatus, { tone: FsTagTone; zh: string; en: string }> = {
  todo: { tone: "neutral", zh: "待排期", en: "Backlog" },
  progress: { tone: "blue", zh: "进行中", en: "In Progress" },
  review: { tone: "purple", zh: "待评审", en: "In Review" },
  done: { tone: "success", zh: "已完成", en: "Completed" },
};

interface DocBlock {
  id: string;
  kind: "callout" | "checklist" | "bitable-embed";
  zh: string;
  en: string;
}

export default function FeishuWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [activeDoc, setActiveDoc] = React.useState<WorkspaceDocId>("bitable-q4");
  const [bitableView, setBitableView] = React.useState<BitableView>("grid");
  const [records, setRecords] = React.useState<BitableRecord[]>(INITIAL_RECORDS);
  const [filterStatus, setFilterStatus] = React.useState<TaskStatus | "all">("all");
  const [newTaskTitle, setNewTaskTitle] = React.useState("");
  const [copiedShare, setCopiedShare] = React.useState(false);

  // Feishu Docs state: slash-block insertion & inline comment resolution
  const [slashOpen, setSlashOpen] = React.useState(false);
  const [insertedBlocks, setInsertedBlocks] = React.useState<DocBlock[]>([]);
  const [commentResolved, setCommentResolved] = React.useState(false);
  const [commentReplies, setCommentReplies] = React.useState<
    Array<{ author: string; initials: string; tone: "blue" | "mint"; textZh: string; textEn: string }>
  >([
    {
      author: "周明哲",
      initials: "周",
      tone: "mint",
      textZh: "新加坡与法兰克福边缘节点的 SAML 回源已压测至 92ms，指标已同步到多维表格。",
      textEn: "SG and Frankfurt edge SAML round-trip tested at 92ms; metrics synced to Bitable.",
    },
  ]);
  const [replyDraft, setReplyDraft] = React.useState("");

  const cycleRecordStatus = (id: string) => {
    setRecords((prev) =>
      prev.map((rec) => {
        if (rec.id !== id) return rec;
        const idx = STATUS_ORDER.indexOf(rec.status);
        return { ...rec, status: STATUS_ORDER[(idx + 1) % STATUS_ORDER.length] };
      })
    );
  };

  const addRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTaskTitle.trim();
    if (!title) return;
    const nextNum = 220 + records.length;
    setRecords((prev) => [
      {
        id: `r-${Date.now()}`,
        key: `FS-${nextNum}`,
        titleZh: title,
        titleEn: title,
        owner: "陈书瑶",
        initials: "陈",
        avatarTone: "mint",
        status: "todo",
        priority: "P1",
        moduleZh: "多维表格",
        moduleEn: "Bitable",
        startDay: 11,
        spanDays: 5,
      },
      ...prev,
    ]);
    setNewTaskTitle("");
  };

  const insertSlashBlock = (kind: DocBlock["kind"]) => {
    const templates: Record<DocBlock["kind"], { zh: string; en: string }> = {
      callout: {
        zh: "高亮提示：请在周四 18:00 前完成跨区域灰度检查并勾选上线准备项。",
        en: "Callout: Complete regional canary checks and tick readiness boxes before Thu 18:00.",
      },
      checklist: {
        zh: "待办事项：确认多维表格自动化 Webhook 已切换至生产环境密钥",
        en: "Checklist: Verify Bitable automation webhook points to production credentials",
      },
      "bitable-embed": {
        zh: "已嵌入多维表格视图：Q4 发布排期总表（5 条实时记录 · 仅显示 P0/P1）",
        en: "Embedded Bitable view: Q4 Release Tracker (5 live rows · P0/P1 filter)",
      },
    };
    setInsertedBlocks((prev) => [
      ...prev,
      { id: `blk-${Date.now()}`, kind, ...templates[kind] },
    ]);
    setSlashOpen(false);
  };

  const addCommentReply = (e: React.FormEvent) => {
    e.preventDefault();
    const val = replyDraft.trim();
    if (!val) return;
    setCommentReplies((prev) => [
      ...prev,
      {
        author: "林知行",
        initials: "林",
        tone: "blue",
        textZh: val,
        textEn: val,
      },
    ]);
    setReplyDraft("");
    setCommentResolved(false);
  };

  const visibleRecords =
    filterStatus === "all" ? records : records.filter((r) => r.status === filterStatus);

  return (
    <div
      className="flex min-h-[680px] flex-col pb-24"
      style={{
        backgroundColor: "var(--fs-bg-canvas)",
        color: "var(--fs-ink)",
        fontFamily: "var(--fs-font-sans)",
      }}
    >
      {/* Top Workspace Header */}
      <header
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5"
        style={{
          borderColor: "var(--fs-border)",
          backgroundColor: "var(--fs-bg-elevated)",
        }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            aria-label={isZh ? "切换知识库目录" : "Toggle knowledge sidebar"}
            onClick={() => setSidebarOpen((v) => !v)}
            className="fs-control inline-flex h-7.5 w-7.5 cursor-pointer items-center justify-center"
            style={{
              borderRadius: "var(--fs-radius-sm)",
              backgroundColor: "var(--fs-bg-surface)",
              color: "var(--fs-ink-secondary)",
            }}
          >
            <FsIcon icon={PanelLeft} size="sm" />
          </button>
          <FeishuWingMark className="h-5 w-5" />
          <div className="flex min-w-0 items-center gap-1.5 text-[13px]">
            <span className="hidden sm:inline" style={{ color: "var(--fs-ink-muted)" }}>
              {isZh ? "产研协同知识库" : "Product Wiki"}
            </span>
            <span className="hidden sm:inline" style={{ color: "var(--fs-ink-muted)" }}>
              /
            </span>
            <span className="truncate font-semibold" style={{ color: "var(--fs-ink)" }}>
              {activeDoc === "bitable-q4"
                ? isZh
                  ? "Q4 核心研发排期 · 多维表格"
                  : "Q4 Delivery Schedule · Bitable"
                : isZh
                  ? "亚太区多租户 SSO 技术方案 · 云文档"
                  : "APAC Multi-Tenant SSO Spec · Docs"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center -space-x-1.5 sm:flex">
            <FsAvatar initials="林" tone="blue" size="sm" online />
            <FsAvatar initials="陈" tone="mint" size="sm" online />
            <FsAvatar initials="周" tone="warning" size="sm" />
          </div>
          <FsButton
            variant="primary"
            size="sm"
            onClick={() => {
              setCopiedShare(true);
              window.setTimeout(() => setCopiedShare(false), 1600);
            }}
          >
            <FsIcon icon={copiedShare ? Check : Share2} size="xs" />
            <span>{copiedShare ? (isZh ? "已复制链接" : "Copied") : isZh ? "分享" : "Share"}</span>
          </FsButton>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex min-w-0 flex-1 flex-col md:flex-row">
        {/* Left Collapsible Knowledge Tree */}
        {sidebarOpen ? (
          <aside
            className="w-full shrink-0 border-b p-3 md:w-60 md:border-r md:border-b-0"
            style={{
              backgroundColor: "var(--fs-bg-sidebar)",
              borderColor: "var(--fs-border)",
            }}
          >
            <div
              className="mb-2 flex items-center justify-between px-2 text-[11.5px] font-medium"
              style={{ color: "var(--fs-ink-muted)" }}
            >
              <span className="inline-flex items-center gap-1.5">
                <FsIcon icon={FolderOpen} size="xs" />
                {isZh ? "空间目录" : "Workspace Tree"}
              </span>
              <span className="fs-tabular font-mono">2</span>
            </div>

            <div className="space-y-1">
              {[
                {
                  id: "bitable-q4" as WorkspaceDocId,
                  icon: Table2,
                  zh: "Q4 核心研发排期",
                  en: "Q4 Delivery Bitable",
                  badgeZh: "多维表格",
                  badgeEn: "Base",
                },
                {
                  id: "doc-spec" as WorkspaceDocId,
                  icon: FileText,
                  zh: "多租户 SSO 技术方案",
                  en: "Multi-Tenant SSO Spec",
                  badgeZh: "云文档",
                  badgeEn: "Doc",
                },
              ].map((node) => {
                const selected = activeDoc === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveDoc(node.id)}
                    className="fs-control flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left text-[13px] font-medium focus-visible:outline-none"
                    style={{
                      borderRadius: "var(--fs-radius-sm)",
                      backgroundColor: selected ? "var(--fs-bg-active)" : "transparent",
                      color: selected ? "var(--fs-primary-text)" : "var(--fs-ink)",
                    }}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <FsIcon icon={node.icon} size="sm" />
                      <span className="truncate">{isZh ? node.zh : node.en}</span>
                    </span>
                    <span
                      className="shrink-0 text-[10.5px]"
                      style={{ color: selected ? "var(--fs-primary-text)" : "var(--fs-ink-muted)" }}
                    >
                      {isZh ? node.badgeZh : node.badgeEn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="mt-5 space-y-2 border-t pt-3.5"
              style={{ borderColor: "var(--fs-border)" }}
            >
              <div className="px-2 text-[11.5px] font-medium" style={{ color: "var(--fs-ink-muted)" }}>
                {isZh ? "快捷洞察" : "Live Metrics"}
              </div>
              <div
                className="space-y-1.5 p-2.5 text-[12px]"
                style={{
                  borderRadius: "var(--fs-radius-sm)",
                  backgroundColor: "var(--fs-bg-elevated)",
                  border: "1px solid var(--fs-border)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--fs-ink-secondary)" }}>
                    {isZh ? "已完成任务" : "Completed"}
                  </span>
                  <span className="fs-tabular font-mono font-semibold" style={{ color: "var(--fs-success-ink)" }}>
                    {records.filter((r) => r.status === "done").length}/{records.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--fs-ink-secondary)" }}>
                    {isZh ? "进行中事项" : "In Progress"}
                  </span>
                  <span className="fs-tabular font-mono font-semibold" style={{ color: "var(--fs-primary-text)" }}>
                    {records.filter((r) => r.status === "progress").length}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        ) : null}

        {/* Right Primary Pane: Bitable OR Feishu Docs */}
        <main className="min-w-0 flex-1 p-4 sm:p-6">
          {activeDoc === "bitable-q4" ? (
            <div className="fs-panel-in space-y-4">
              {/* Bitable Toolbar: Grid / Kanban / Gantt View Tabs + Filter + Add Record */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <FsViewTabs
                  ariaLabel={isZh ? "多维表格视图" : "Bitable views"}
                  value={bitableView}
                  onChange={setBitableView}
                  items={[
                    { id: "grid", label: isZh ? "表格" : "Grid", icon: Table2, count: records.length },
                    { id: "kanban", label: isZh ? "看板" : "Kanban", icon: Columns3 },
                    { id: "gantt", label: isZh ? "甘特" : "Gantt", icon: GanttChart },
                  ]}
                />

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setFilterStatus("all")}
                    className="fs-control cursor-pointer px-2 py-1 text-[12px] font-medium"
                    style={{
                      borderRadius: "var(--fs-radius-xs)",
                      backgroundColor:
                        filterStatus === "all" ? "var(--fs-primary-soft)" : "var(--fs-bg-subtle)",
                      color:
                        filterStatus === "all" ? "var(--fs-primary-text)" : "var(--fs-ink-secondary)",
                    }}
                  >
                    {isZh ? "全部" : "All"}
                  </button>
                  {STATUS_ORDER.map((st) => (
                    <FsTag
                      key={st}
                      tone={filterStatus === st ? STATUS_META[st].tone : "neutral"}
                      interactive
                      onClick={() => setFilterStatus(filterStatus === st ? "all" : st)}
                    >
                      {isZh ? STATUS_META[st].zh : STATUS_META[st].en}
                    </FsTag>
                  ))}
                </div>
              </div>

              {/* Quick Add Record Row */}
              <form onSubmit={addRecord} className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder={
                    isZh
                      ? "新增多维表格记录，例如：补充飞书会议字幕导出…"
                      : "Add a Bitable record, e.g. Export meeting captions..."
                  }
                  className="fs-field-ring h-8.5 min-w-[200px] flex-1 px-3 text-[13px] focus:outline-none"
                  style={{
                    borderRadius: "var(--fs-radius-sm)",
                    backgroundColor: "var(--fs-bg-elevated)",
                    border: "1px solid var(--fs-border)",
                    color: "var(--fs-ink)",
                  }}
                />
                <FsButton type="submit" variant="primary" size="sm">
                  <FsIcon icon={Plus} size="xs" />
                  <span>{isZh ? "添加记录" : "Add Row"}</span>
                </FsButton>
              </form>

              {/* View 1: Multidimensional Grid */}
              {bitableView === "grid" ? (
                <div
                  className="overflow-x-auto border"
                  style={{
                    borderColor: "var(--fs-border)",
                    borderRadius: "var(--fs-radius-md)",
                    backgroundColor: "var(--fs-bg-elevated)",
                  }}
                >
                  <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr
                        className="border-b text-[12px]"
                        style={{
                          borderColor: "var(--fs-border)",
                          backgroundColor: "var(--fs-bg-surface)",
                          color: "var(--fs-ink-muted)",
                        }}
                      >
                        <th className="w-20 px-3 py-2 font-medium">{isZh ? "编号" : "ID"}</th>
                        <th className="px-3 py-2 font-medium">{isZh ? "需求与交付项" : "Task Title"}</th>
                        <th className="px-3 py-2 font-medium">{isZh ? "所属模块" : "Module"}</th>
                        <th className="px-3 py-2 font-medium">{isZh ? "负责人" : "Owner"}</th>
                        <th className="px-3 py-2 font-medium">
                          {isZh ? "状态（点击切换）" : "Status (Click)"}
                        </th>
                        <th className="px-3 py-2 font-medium">{isZh ? "优先级" : "Priority"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: "var(--fs-border-subtle)" }}>
                      {visibleRecords.map((rec) => (
                        <tr key={rec.id} className="transition-colors hover:opacity-95">
                          <td
                            className="fs-tabular px-3 py-2.5 font-mono text-[12px]"
                            style={{ color: "var(--fs-ink-muted)" }}
                          >
                            {rec.key}
                          </td>
                          <td className="px-3 py-2.5 font-medium" style={{ color: "var(--fs-ink)" }}>
                            {isZh ? rec.titleZh : rec.titleEn}
                          </td>
                          <td className="px-3 py-2.5">
                            <FsTag tone="mint">{isZh ? rec.moduleZh : rec.moduleEn}</FsTag>
                          </td>
                          <td className="px-3 py-2.5">
                            <span className="inline-flex items-center gap-1.5">
                              <FsAvatar initials={rec.initials} tone={rec.avatarTone} size="sm" />
                              <span style={{ color: "var(--fs-ink-secondary)" }}>{rec.owner}</span>
                            </span>
                          </td>
                          <td className="px-3 py-2.5">
                            <FsTag
                              tone={STATUS_META[rec.status].tone}
                              dot
                              interactive
                              onClick={() => cycleRecordStatus(rec.id)}
                            >
                              {isZh ? STATUS_META[rec.status].zh : STATUS_META[rec.status].en}
                            </FsTag>
                          </td>
                          <td className="px-3 py-2.5">
                            <FsTag
                              tone={
                                rec.priority === "P0"
                                  ? "danger"
                                  : rec.priority === "P1"
                                    ? "warning"
                                    : "neutral"
                              }
                            >
                              {rec.priority}
                            </FsTag>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}

              {/* View 2: Kanban Board */}
              {bitableView === "kanban" ? (
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  {STATUS_ORDER.map((col) => {
                    const colItems = records.filter((r) => r.status === col);
                    return (
                      <div
                        key={col}
                        className="space-y-2.5 p-3"
                        style={{
                          backgroundColor: "var(--fs-bg-surface)",
                          border: "1px solid var(--fs-border)",
                          borderRadius: "var(--fs-radius-md)",
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <FsTag tone={STATUS_META[col].tone} dot>
                            {isZh ? STATUS_META[col].zh : STATUS_META[col].en}
                          </FsTag>
                          <span
                            className="fs-tabular font-mono text-[11.5px]"
                            style={{ color: "var(--fs-ink-muted)" }}
                          >
                            {colItems.length}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {colItems.map((rec) => (
                            <div
                              key={rec.id}
                              className="space-y-2.5 p-3"
                              style={{
                                backgroundColor: "var(--fs-bg-elevated)",
                                border: "1px solid var(--fs-border)",
                                borderRadius: "var(--fs-radius-sm)",
                                boxShadow: "var(--fs-shadow-sm)",
                              }}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className="fs-tabular font-mono text-[11px]"
                                  style={{ color: "var(--fs-ink-muted)" }}
                                >
                                  {rec.key}
                                </span>
                                <FsTag tone={rec.priority === "P0" ? "danger" : "warning"}>
                                  {rec.priority}
                                </FsTag>
                              </div>
                              <div className="text-[13px] leading-[1.45] font-medium">
                                {isZh ? rec.titleZh : rec.titleEn}
                              </div>
                              <div className="flex items-center justify-between pt-1">
                                <span className="inline-flex items-center gap-1.5 text-[12px]">
                                  <FsAvatar initials={rec.initials} tone={rec.avatarTone} size="sm" />
                                  <span style={{ color: "var(--fs-ink-secondary)" }}>{rec.owner}</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => cycleRecordStatus(rec.id)}
                                  className="fs-control cursor-pointer text-[11.5px] font-medium"
                                  style={{ color: "var(--fs-primary-text)" }}
                                >
                                  {isZh ? "流转下一列 →" : "Advance →"}
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null}

              {/* View 3: Gantt Timeline */}
              {bitableView === "gantt" ? (
                <div
                  className="overflow-x-auto border"
                  style={{
                    borderColor: "var(--fs-border)",
                    borderRadius: "var(--fs-radius-md)",
                    backgroundColor: "var(--fs-bg-elevated)",
                  }}
                >
                  <div className="min-w-[640px]">
                    <div
                      className="grid grid-cols-[220px_1fr] border-b text-[11.5px] font-medium"
                      style={{
                        borderColor: "var(--fs-border)",
                        backgroundColor: "var(--fs-bg-surface)",
                        color: "var(--fs-ink-muted)",
                      }}
                    >
                      <div className="border-r px-3 py-2" style={{ borderColor: "var(--fs-border)" }}>
                        {isZh ? "任务排期" : "Milestone"}
                      </div>
                      <div className="grid grid-cols-4 px-3 py-2 font-mono">
                        <span>W1 · Nov 02</span>
                        <span>W2 · Nov 09</span>
                        <span>W3 · Nov 16</span>
                        <span>W4 · Nov 23</span>
                      </div>
                    </div>
                    <div className="divide-y" style={{ borderColor: "var(--fs-border-subtle)" }}>
                      {visibleRecords.map((rec) => {
                        const leftPct = ((rec.startDay - 1) / 20) * 100;
                        const widthPct = (rec.spanDays / 20) * 100;
                        const barColor =
                          rec.status === "done"
                            ? "var(--fs-success)"
                            : rec.status === "review"
                              ? "var(--fs-purple)"
                              : "var(--fs-primary)";
                        return (
                          <div
                            key={rec.id}
                            className="grid grid-cols-[220px_1fr] items-center text-[12.5px]"
                          >
                            <div
                              className="truncate border-r px-3 py-3 font-medium"
                              style={{ borderColor: "var(--fs-border)" }}
                            >
                              {isZh ? rec.titleZh : rec.titleEn}
                            </div>
                            <div className="relative h-10 px-3">
                              <div
                                className="absolute top-2.5 flex h-5 items-center truncate px-2 text-[11px] font-medium"
                                style={{
                                  left: `${leftPct}%`,
                                  width: `${widthPct}%`,
                                  backgroundColor: barColor,
                                  color: "var(--fs-primary-fg)",
                                  borderRadius: "var(--fs-radius-xs)",
                                }}
                              >
                                {rec.owner} · {rec.spanDays}d
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            /* Feishu Docs Clean Inline Comment & Slash-Block Editor */
            <div className="fs-panel-in grid gap-6 lg:grid-cols-[1fr_290px]">
              <article
                className="space-y-4 p-5 sm:p-6"
                style={{
                  backgroundColor: "var(--fs-bg-doc)",
                  border: "1px solid var(--fs-border)",
                  borderRadius: "var(--fs-radius-md)",
                }}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <FsTag tone="blue">{isZh ? "架构评审 RFC" : "Architecture RFC"}</FsTag>
                  <FsTag tone="success">{isZh ? "已开启协作编辑" : "Co-editing live"}</FsTag>
                </div>

                <h1
                  className="text-[24px] leading-[1.3] font-semibold tracking-[-0.015em]"
                  style={{ color: "var(--fs-ink)" }}
                >
                  {isZh
                    ? "亚太区多租户 SSO 回源加速方案"
                    : "APAC Multi-Tenant SSO Edge Acceleration Spec"}
                </h1>

                <div
                  className="flex flex-wrap items-center gap-3 border-b pb-3 text-[12px]"
                  style={{ borderColor: "var(--fs-border)", color: "var(--fs-ink-muted)" }}
                >
                  <span>{isZh ? "文档作者：林知行" : "Author: Zhixing Lin"}</span>
                  <span>·</span>
                  <span className="fs-tabular font-mono">
                    {isZh ? "更新于 14:22" : "Updated 14:22"}
                  </span>
                </div>

                <p className="text-[14.5px] leading-[1.75]" style={{ color: "var(--fs-ink)" }}>
                  {isZh
                    ? "随着海外分支团队规模扩大，原有集中式身份网关在早高峰易出现握手排队。我们在新加坡与东京部署边缘 SAML/OIDC 校验层，要求 "
                    : "As global offices expand, centralized identity gateways face morning handshake queues. We are deploying Singapore and Tokyo edge SAML/OIDC verifiers with a strict target of "}
                  <span
                    className="px-1 py-0.5 font-medium"
                    style={{
                      backgroundColor: commentResolved
                        ? "var(--fs-success-soft)"
                        : "var(--fs-comment-highlight)",
                      borderBottom: `2px solid ${
                        commentResolved ? "var(--fs-success)" : "var(--fs-comment-border)"
                      }`,
                      borderRadius: "var(--fs-radius-xs)",
                    }}
                  >
                    {isZh
                      ? "全链路 P99 登录响应控制在 120ms 以内并保留完整审计日志"
                      : "end-to-end P99 login under 120ms with complete audit logs"}
                  </span>
                  {isZh ? "。" : "."}
                </p>

                {/* Dynamically inserted slash blocks */}
                {insertedBlocks.map((blk) => (
                  <div
                    key={blk.id}
                    className="fs-panel-in flex items-start gap-2.5 p-3 text-[13.5px]"
                    style={{
                      borderRadius: "var(--fs-radius-sm)",
                      backgroundColor:
                        blk.kind === "bitable-embed"
                          ? "var(--fs-primary-soft)"
                          : blk.kind === "callout"
                            ? "var(--fs-warning-soft)"
                            : "var(--fs-bg-surface)",
                      border: `1px solid ${
                        blk.kind === "bitable-embed"
                          ? "var(--fs-primary-border)"
                          : "var(--fs-border)"
                      }`,
                      color:
                        blk.kind === "bitable-embed"
                          ? "var(--fs-primary-text)"
                          : blk.kind === "callout"
                            ? "var(--fs-warning-ink)"
                            : "var(--fs-ink)",
                    }}
                  >
                    <FsIcon
                      icon={
                        blk.kind === "bitable-embed"
                          ? Table2
                          : blk.kind === "callout"
                            ? Sparkles
                            : Check
                      }
                      size="sm"
                      className="mt-0.5"
                    />
                    <span>{isZh ? blk.zh : blk.en}</span>
                  </div>
                ))}

                {/* Interactive Slash-Command Block Inserter */}
                <div className="relative pt-1">
                  <FsButton
                    variant="outline"
                    size="sm"
                    onClick={() => setSlashOpen((v) => !v)}
                  >
                    <FsIcon icon={Slash} size="xs" />
                    <span>{isZh ? "插入斜杠业务块" : "Insert Slash Block"}</span>
                  </FsButton>

                  {slashOpen ? (
                    <div
                      className="fs-panel-in mt-2 max-w-xs space-y-1 p-2"
                      style={{
                        borderRadius: "var(--fs-radius-md)",
                        backgroundColor: "var(--fs-bg-elevated)",
                        border: "1px solid var(--fs-border)",
                        boxShadow: "var(--fs-shadow-popover)",
                      }}
                    >
                      {[
                        {
                          kind: "callout" as const,
                          zh: "高亮提醒块",
                          en: "Highlight Callout",
                          cmd: "/callout",
                        },
                        {
                          kind: "checklist" as const,
                          zh: "任务待办清单",
                          en: "Action Checklist",
                          cmd: "/todo",
                        },
                        {
                          kind: "bitable-embed" as const,
                          zh: "嵌入多维表格视图",
                          en: "Embed Bitable View",
                          cmd: "/bitable",
                        },
                      ].map((opt) => (
                        <button
                          key={opt.kind}
                          type="button"
                          onClick={() => insertSlashBlock(opt.kind)}
                          className="fs-control flex w-full cursor-pointer items-center justify-between px-2.5 py-2 text-left text-[12.5px]"
                          style={{
                            borderRadius: "var(--fs-radius-xs)",
                            color: "var(--fs-ink)",
                          }}
                        >
                          <span className="font-medium">{isZh ? opt.zh : opt.en}</span>
                          <span
                            className="font-mono text-[11px]"
                            style={{ color: "var(--fs-ink-muted)" }}
                          >
                            {opt.cmd}
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>

              {/* Right Inline Comment Thread */}
              <aside
                className="flex flex-col justify-between space-y-3 p-4"
                style={{
                  backgroundColor: "var(--fs-bg-surface)",
                  border: "1px solid var(--fs-border)",
                  borderRadius: "var(--fs-radius-md)",
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
                      <FsIcon icon={MessageSquareText} size="sm" />
                      {isZh ? "划词批注" : "Inline Comment"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCommentResolved((v) => !v)}
                      className="fs-control cursor-pointer text-[12px] font-medium"
                      style={{ color: "var(--fs-primary-text)" }}
                    >
                      {commentResolved
                        ? isZh
                          ? "重新打开"
                          : "Reopen"
                        : isZh
                          ? "标记解决"
                          : "Resolve"}
                    </button>
                  </div>

                  <div
                    className="border-l-2 pl-2.5 text-[12px]"
                    style={{
                      borderColor: "var(--fs-comment-border)",
                      color: "var(--fs-ink-muted)",
                    }}
                  >
                    {isZh
                      ? "全链路 P99 登录响应控制在 120ms 以内…"
                      : "end-to-end P99 login under 120ms..."}
                  </div>

                  <div className="space-y-2.5">
                    {commentReplies.map((rep, idx) => (
                      <div
                        key={idx}
                        className="space-y-1 p-2.5 text-[12.5px]"
                        style={{
                          borderRadius: "var(--fs-radius-sm)",
                          backgroundColor: "var(--fs-bg-elevated)",
                          border: "1px solid var(--fs-border)",
                        }}
                      >
                        <div className="flex items-center gap-1.5 font-medium">
                          <FsAvatar initials={rep.initials} tone={rep.tone} size="sm" />
                          <span>{rep.author}</span>
                        </div>
                        <p className="leading-[1.55]" style={{ color: "var(--fs-ink-secondary)" }}>
                          {isZh ? rep.textZh : rep.textEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <form onSubmit={addCommentReply} className="flex gap-1.5 pt-2">
                  <input
                    type="text"
                    value={replyDraft}
                    onChange={(e) => setReplyDraft(e.target.value)}
                    placeholder={isZh ? "回复此批注…" : "Reply to thread..."}
                    className="fs-field-ring h-8 min-w-0 flex-1 px-2.5 text-[12.5px] focus:outline-none"
                    style={{
                      borderRadius: "var(--fs-radius-sm)",
                      backgroundColor: "var(--fs-bg-elevated)",
                      border: "1px solid var(--fs-border)",
                      color: "var(--fs-ink)",
                    }}
                  />
                  <FsButton type="submit" variant="primary" size="sm">
                    {isZh ? "发送" : "Post"}
                  </FsButton>
                </form>
              </aside>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
