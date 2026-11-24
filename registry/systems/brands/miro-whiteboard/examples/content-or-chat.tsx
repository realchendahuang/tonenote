import {
  CheckCircle2,
  Circle,
  Download,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import * as React from "react";
import {
  BoardSparkMark,
  MroAlert,
  MroBadge,
  MroButton,
  MroCursorPill,
  MroFloatingToolbar,
  MroIcon,
  MroInput,
  MroSectionHeader,
  type MroLocale,
  type MroStickyTone,
} from "../primitives";

interface ThreadReply {
  id: string;
  author: { zh: string; en: string };
  role: { zh: string; en: string };
  time: string;
  text: { zh: string; en: string };
}

interface CritiqueThread {
  id: string;
  stickyCode: string;
  tone: MroStickyTone;
  resolved: boolean;
  votes: number;
  stickyHeadline: { zh: string; en: string };
  laneLabel: { zh: string; en: string };
  replies: ThreadReply[];
}

interface ActionRow {
  id: string;
  code: string;
  task: { zh: string; en: string };
  owner: string;
  votes: number;
  status: "queued" | "active" | "done";
}

const INITIAL_THREADS: CritiqueThread[] = [
  {
    id: "th-1",
    stickyCode: "STK-04",
    tone: "coral",
    resolved: false,
    votes: 8,
    stickyHeadline: {
      zh: "预发环境 OAuth 测试令牌每 30 分钟过期，阻塞移动端验收",
      en: "Staging OAuth tokens expire every 30 min, stalling mobile QA verification",
    },
    laneLabel: { zh: "阻碍摩擦 · Friction", en: "Friction" },
    replies: [
      {
        id: "r-101",
        author: { zh: "健司", en: "Kenji T." },
        role: { zh: "平台研发", en: "Platform Eng" },
        time: "14:12",
        text: {
          zh: "已定位到预发网关把 Refresh TTL 硬编码为 1800 秒，计划把 QA 沙箱白名单延长至 8 小时。",
          en: "Traced it to a hardcoded 1800s refresh TTL on the staging gateway; raising QA sandbox TTL to 8h.",
        },
      },
      {
        id: "r-102",
        author: { zh: "玛雅", en: "Maya R." },
        role: { zh: "设计系统", en: "Design Systems" },
        time: "14:19",
        text: {
          zh: "太及时了！顺便加一个令牌即将过期前 5 分钟的顶部轻提示，避免录屏演示中断。",
          en: "Huge win! Let us also show a soft 5-minute expiry toast so live walkthroughs never cut out.",
        },
      },
    ],
  },
  {
    id: "th-2",
    stickyCode: "STK-01",
    tone: "sun",
    resolved: true,
    votes: 9,
    stickyHeadline: {
      zh: "结账新组件库灰度放量 100% 零故障，首屏下降 190ms",
      en: "Checkout component rollout hit 100% with zero incidents and -190ms LCP",
    },
    laneLabel: { zh: "做得好 · Went Well", en: "Went Well" },
    replies: [
      {
        id: "r-201",
        author: { zh: "林舒", en: "Lin Shu" },
        role: { zh: "复盘主持", en: "Facilitator" },
        time: "13:45",
        text: {
          zh: "已把这套分阶段灰度清单沉淀进团队工作坊模板库，下周支付改造直接复用。",
          en: "Captured this staged rollout checklist inside our BoardSpark template kit for next week's billing sprint.",
        },
      },
    ],
  },
  {
    id: "th-3",
    stickyCode: "STK-07",
    tone: "mint",
    resolved: false,
    votes: 6,
    stickyHeadline: {
      zh: "支持一键将高票便签导出为 Markdown 行动清单并同步迭代看板",
      en: "Ship 1-click export of top-voted stickies into Markdown sprint action lists",
    },
    laneLabel: { zh: "下个迭代 · Next Sprint", en: "Next Sprint" },
    replies: [
      {
        id: "r-301",
        author: { zh: "索菲亚", en: "Sofia M." },
        role: { zh: "产品经理", en: "Product" },
        time: "14:32",
        text: {
          zh: "建议默认只导出得票 >= 4 的便签，并附上所属泳道和关联讨论的最终结论。",
          en: "Suggest exporting stickies with >= 4 dot votes by default, grouped by lane with resolved decisions.",
        },
      },
    ],
  },
];

const INITIAL_ACTIONS: ActionRow[] = [
  {
    id: "act-1",
    code: "ACT-421",
    task: {
      zh: "延长预发 QA 沙箱 OAuth TTL 至 8 小时",
      en: "Extend staging QA OAuth TTL to 8 hours",
    },
    owner: "KENJI T.",
    votes: 8,
    status: "active",
  },
  {
    id: "act-2",
    code: "ACT-422",
    task: {
      zh: "上线高票便签一键导出 Markdown 纪要",
      en: "Launch 1-click Markdown export for top stickies",
    },
    owner: "LIN SHU",
    votes: 7,
    status: "queued",
  },
  {
    id: "act-3",
    code: "ACT-423",
    task: {
      zh: "补充移动端结账流程与夜间主题端到端回归检查",
      en: "Add mobile checkout & night-theme end-to-end smoke checks",
    },
    owner: "MAYA R.",
    votes: 6,
    status: "done",
  },
  {
    id: "act-4",
    code: "ACT-424",
    task: {
      zh: "制定冲刺中段临时插入需求的分诊阈值",
      en: "Define mid-sprint scope intake triage rule",
    },
    owner: "SOFIA M.",
    votes: 4,
    status: "queued",
  },
];

const TONE_SWATCH: Record<MroStickyTone, { bg: string; border: string; ink: string }> = {
  sun: {
    bg: "var(--mro-sticky-sun-bg)",
    border: "var(--mro-sticky-sun-border)",
    ink: "var(--mro-sticky-sun-ink)",
  },
  mint: {
    bg: "var(--mro-sticky-mint-bg)",
    border: "var(--mro-sticky-mint-border)",
    ink: "var(--mro-sticky-mint-ink)",
  },
  coral: {
    bg: "var(--mro-sticky-coral-bg)",
    border: "var(--mro-sticky-coral-border)",
    ink: "var(--mro-sticky-coral-ink)",
  },
  sky: {
    bg: "var(--mro-sticky-sky-bg)",
    border: "var(--mro-sticky-sky-border)",
    ink: "var(--mro-sticky-sky-ink)",
  },
};

export default function MiroWhiteboardContentOrChat({ locale = "zh" }: { locale?: MroLocale }) {
  const isZh = locale === "zh";
  const [threads, setThreads] = React.useState<CritiqueThread[]>(INITIAL_THREADS);
  const [actions, setActions] = React.useState<ActionRow[]>(INITIAL_ACTIONS);
  const [statusFilter, setStatusFilter] = React.useState<"all" | "open" | "resolved">("all");
  const [activeThreadId, setActiveThreadId] = React.useState<string>("th-1");
  const [replyText, setReplyText] = React.useState("");
  const [replyError, setReplyError] = React.useState<string | undefined>(undefined);
  const [exporting, setExporting] = React.useState(false);
  const [exportedBanner, setExportedBanner] = React.useState(false);

  const filteredThreads = threads.filter((t) => {
    if (statusFilter === "open") return !t.resolved;
    if (statusFilter === "resolved") return t.resolved;
    return true;
  });

  const activeThread =
    threads.find((t) => t.id === activeThreadId) ?? filteredThreads[0] ?? threads[0];

  const handleToggleResolve = (id: string) => {
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, resolved: !t.resolved } : t)));
  };

  const handleAddReply = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = replyText.trim();
    if (cleaned.length < 2) {
      setReplyError(
        isZh ? "请输入批注回复内容后再发送。" : "Write a comment reply before posting."
      );
      return;
    }
    setReplyError(undefined);
    const nextReply: ThreadReply = {
      id: `r-${Date.now()}`,
      author: { zh: "我（主持人）", en: "You (Host)" },
      role: { zh: "工作坊协调人", en: "Facilitator" },
      time: isZh ? "刚刚" : "Just now",
      text: { zh: cleaned, en: cleaned },
    };
    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? { ...t, replies: [...t.replies, nextReply] } : t))
    );
    setReplyText("");
  };

  const cycleActionStatus = (id: string) => {
    setActions((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        const next: ActionRow["status"] =
          row.status === "queued" ? "active" : row.status === "active" ? "done" : "queued";
        return { ...row, status: next };
      })
    );
  };

  const handleExport = () => {
    setExporting(true);
    window.setTimeout(() => {
      setExporting(false);
      setExportedBanner(true);
    }, 500);
  };

  return (
    <div
      style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-sans)" }}
      className="mro-dot-grid min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Floating Header */}
        <MroFloatingToolbar
          ariaLabel={isZh ? "复盘纪要顶部工具栏" : "Critique synthesis header"}
          className="justify-between px-3.5 py-2.5"
        >
          <BoardSparkMark
            locale={locale}
            subtitle={
              isZh
                ? "异步便签批注流 · 迭代 #42 复盘纪要"
                : "Async Sticky Critique · Sprint #42 Synthesis"
            }
          />
          <div className="flex flex-wrap items-center gap-2">
            <MroBadge tone="sun">
              <MroIcon icon={Sparkles} size="xs" />
              <span>{isZh ? "已聚合 23 票共识" : "23 Votes Synthesized"}</span>
            </MroBadge>
            <MroButton
              variant="primary"
              size="sm"
              loading={exporting}
              leftIcon={<MroIcon icon={Download} size="xs" />}
              onClick={handleExport}
            >
              {isZh ? "导出 Markdown 纪要" : "Export Markdown"}
            </MroButton>
          </div>
        </MroFloatingToolbar>

        {exportedBanner ? (
          <MroAlert
            tone="success"
            title={
              isZh ? "已生成 sprint-42-retro-summary.md" : "Generated sprint-42-retro-summary.md"
            }
            action={
              <MroButton variant="ghost" size="sm" onClick={() => setExportedBanner(false)}>
                {isZh ? "收起" : "Dismiss"}
              </MroButton>
            }
          >
            {isZh
              ? "包含 3 条便签批注线程与 4 项已指派行动条目，可直接粘贴到团队文档。"
              : "Includes 3 sticky critique threads and 4 assigned sprint action items ready for docs."}
          </MroAlert>
        ) : null}

        {/* Split Main Grid: Thread List + Active Sticky Critique Panel */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Rail: Sticky-Anchored Thread List */}
          <aside
            style={{
              backgroundColor: "var(--mro-surface)",
              borderColor: "var(--mro-border)",
              borderRadius: "var(--mro-radius-lg)",
              boxShadow: "var(--mro-shadow-card)",
            }}
            className="min-w-0 space-y-3.5 border p-4 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-display)" }}
                className="text-[16px] font-bold"
              >
                {isZh ? "便签锚点讨论" : "Sticky-Anchored Threads"}
              </h2>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: "all", zh: "全部", en: "All" },
                    { id: "open", zh: "待决", en: "Open" },
                    { id: "resolved", zh: "已决", en: "Resolved" },
                  ] as const
                ).map((st) => (
                  <MroButton
                    key={st.id}
                    variant="default"
                    size="sm"
                    active={statusFilter === st.id}
                    onClick={() => setStatusFilter(st.id)}
                  >
                    {isZh ? st.zh : st.en}
                  </MroButton>
                ))}
              </div>
            </div>

            {filteredThreads.length === 0 ? (
              <div
                style={{ borderColor: "var(--mro-border)", borderRadius: "var(--mro-radius-sm)" }}
                className="space-y-2 border border-dashed p-6 text-center"
              >
                <div style={{ color: "var(--mro-ink-muted)" }} className="text-[12.5px]">
                  {isZh ? "该状态下暂无批注线程" : "No critique threads in this status"}
                </div>
                <MroButton
                  variant="default"
                  size="sm"
                  leftIcon={<MroIcon icon={RotateCcw} size="xs" />}
                  onClick={() => setStatusFilter("all")}
                >
                  {isZh ? "查看全部线程" : "Show All"}
                </MroButton>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredThreads.map((th) => {
                  const isSelected = activeThread?.id === th.id;
                  const sw = TONE_SWATCH[th.tone];
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => setActiveThreadId(th.id)}
                      style={{
                        backgroundColor: isSelected
                          ? "var(--mro-primary-soft)"
                          : "var(--mro-surface-inset)",
                        borderColor: isSelected ? "var(--mro-primary)" : "var(--mro-border)",
                        borderRadius: "var(--mro-radius-md)",
                      }}
                      className="mro-ctrl mro-focus flex w-full min-w-0 cursor-pointer flex-col gap-2 border p-3 text-left"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            style={{
                              backgroundColor: sw.bg,
                              borderColor: sw.border,
                              color: sw.ink,
                              borderRadius: "var(--mro-radius-sticky)",
                              fontFamily: "var(--mro-font-mono)",
                            }}
                            className="mro-tabular border px-1.5 py-0.5 text-[10.5px] font-bold"
                          >
                            {th.stickyCode}
                          </span>
                          <MroBadge tone={th.resolved ? "success" : "warning"}>
                            {th.resolved
                              ? isZh
                                ? "已解决"
                                : "Resolved"
                              : isZh
                                ? "讨论中"
                                : "Open"}
                          </MroBadge>
                        </div>
                        <span
                          style={{
                            color: "var(--mro-ink-muted)",
                            fontFamily: "var(--mro-font-mono)",
                          }}
                          className="mro-tabular inline-flex items-center gap-1 text-[11px] font-semibold"
                        >
                          <MroIcon icon={ThumbsUp} size="xs" />+{th.votes}
                        </span>
                      </div>

                      <div
                        style={{ color: "var(--mro-ink)" }}
                        className="text-[13px] leading-snug font-semibold"
                      >
                        {isZh ? th.stickyHeadline.zh : th.stickyHeadline.en}
                      </div>

                      <div
                        style={{ color: "var(--mro-ink-muted)" }}
                        className="flex items-center justify-between text-[11px]"
                      >
                        <span>{isZh ? th.laneLabel.zh : th.laneLabel.en}</span>
                        <span className="inline-flex items-center gap-1">
                          <MroIcon icon={MessageSquare} size="xs" />
                          {th.replies.length}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <div
              style={{ borderTopColor: "var(--mro-border)" }}
              className="flex flex-wrap items-center gap-2 border-t pt-3"
            >
              <MroCursorPill name={isZh ? "林舒" : "Lin"} tone="violet" />
              <MroCursorPill name={isZh ? "健司" : "Kenji"} tone="teal" />
              <MroCursorPill name={isZh ? "玛雅" : "Maya"} tone="coral" />
            </div>
          </aside>

          {/* Right Main Pane: Active Thread Conversation & Reply Composer */}
          <section
            style={{
              backgroundColor: "var(--mro-surface)",
              borderColor: "var(--mro-border)",
              borderRadius: "var(--mro-radius-lg)",
              boxShadow: "var(--mro-shadow-card)",
            }}
            className="flex min-w-0 flex-col justify-between gap-4 border p-4 sm:p-5 lg:col-span-7"
          >
            {activeThread ? (
              <>
                <div className="space-y-4">
                  {/* Pinned Sticky Quote Header */}
                  <div
                    style={{
                      backgroundColor: TONE_SWATCH[activeThread.tone].bg,
                      borderColor: TONE_SWATCH[activeThread.tone].border,
                      color: TONE_SWATCH[activeThread.tone].ink,
                      borderRadius: "var(--mro-radius-sticky)",
                    }}
                    className="flex flex-wrap items-start justify-between gap-3 border p-3.5"
                  >
                    <div className="min-w-0 space-y-1">
                      <div
                        style={{ fontFamily: "var(--mro-font-mono)" }}
                        className="mro-tabular text-[11px] font-semibold"
                      >
                        {activeThread.stickyCode} ·{" "}
                        {isZh ? activeThread.laneLabel.zh : activeThread.laneLabel.en} · +
                        {activeThread.votes} {isZh ? "票" : "votes"}
                      </div>
                      <h3 className="text-[15px] leading-snug font-bold">
                        {isZh ? activeThread.stickyHeadline.zh : activeThread.stickyHeadline.en}
                      </h3>
                    </div>

                    <MroButton
                      variant={activeThread.resolved ? "default" : "primary"}
                      size="sm"
                      leftIcon={
                        <MroIcon
                          icon={activeThread.resolved ? RotateCcw : CheckCircle2}
                          size="xs"
                        />
                      }
                      onClick={() => handleToggleResolve(activeThread.id)}
                    >
                      {activeThread.resolved
                        ? isZh
                          ? "重新打开"
                          : "Reopen"
                        : isZh
                          ? "标记已解决"
                          : "Resolve"}
                    </MroButton>
                  </div>

                  {/* Replies Stream */}
                  <div className="space-y-3">
                    {activeThread.replies.map((rep) => (
                      <div
                        key={rep.id}
                        style={{
                          backgroundColor: "var(--mro-surface-inset)",
                          borderColor: "var(--mro-border)",
                          borderRadius: "var(--mro-radius-md)",
                        }}
                        className="space-y-1.5 border p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              style={{ color: "var(--mro-ink)" }}
                              className="text-[13px] font-bold"
                            >
                              {isZh ? rep.author.zh : rep.author.en}
                            </span>
                            <MroBadge tone="neutral">{isZh ? rep.role.zh : rep.role.en}</MroBadge>
                          </div>
                          <span
                            style={{
                              color: "var(--mro-ink-muted)",
                              fontFamily: "var(--mro-font-mono)",
                            }}
                            className="mro-tabular text-[11px]"
                          >
                            {rep.time}
                          </span>
                        </div>
                        <p
                          style={{ color: "var(--mro-ink-secondary)" }}
                          className="max-w-prose text-[13.5px] leading-[1.68]"
                        >
                          {isZh ? rep.text.zh : rep.text.en}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Reply Composer */}
                <form
                  onSubmit={handleAddReply}
                  style={{ borderTopColor: "var(--mro-border)" }}
                  className="flex flex-col gap-2.5 border-t pt-4 sm:flex-row sm:items-start"
                >
                  <div className="min-w-0 flex-1">
                    <MroInput
                      id="mro-chat-reply"
                      value={replyText}
                      onChange={(val) => {
                        setReplyText(val);
                        if (replyError) setReplyError(undefined);
                      }}
                      placeholder={
                        isZh
                          ? "补充该便签的根因结论或行动人..."
                          : "Add root-cause synthesis or assign an owner..."
                      }
                      error={replyError}
                    />
                  </div>
                  <MroButton
                    type="submit"
                    variant="primary"
                    leftIcon={<MroIcon icon={Send} size="xs" />}
                  >
                    {isZh ? "发表批注" : "Post Note"}
                  </MroButton>
                </form>
              </>
            ) : null}
          </section>
        </div>

        {/* Bottom Sprint Action-Item Responsibility Matrix (Wrapped in overflow-x-auto) */}
        <section
          style={{
            backgroundColor: "var(--mro-surface)",
            borderColor: "var(--mro-border)",
            borderRadius: "var(--mro-radius-lg)",
            boxShadow: "var(--mro-shadow-card)",
          }}
          className="space-y-4 border p-4 sm:p-5"
        >
          <MroSectionHeader
            eyebrow={isZh ? "高票沉淀行动项" : "SYNTHESIZED SPRINT ACTIONS"}
            title={
              isZh
                ? "复盘行动责任矩阵（点击状态芯片可循环推进）"
                : "Sprint Action Matrix (Click status to cycle)"
            }
          />

          <div
            style={{ borderColor: "var(--mro-border)", borderRadius: "var(--mro-radius-md)" }}
            className="overflow-x-auto border"
          >
            <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--mro-surface-elevated)",
                    borderBottomColor: "var(--mro-border)",
                    color: "var(--mro-ink-secondary)",
                  }}
                  className="border-b text-[11.5px] font-bold uppercase"
                >
                  <th className="px-3.5 py-2.5">{isZh ? "编号" : "ID"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "改进任务" : "Action Item"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "负责人" : "Owner"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "关联票数" : "Votes"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "当前状态" : "Status"}</th>
                </tr>
              </thead>
              <tbody>
                {actions.map((row) => (
                  <tr
                    key={row.id}
                    style={{ borderBottomColor: "var(--mro-border)" }}
                    className="border-b last:border-b-0"
                  >
                    <td
                      style={{
                        color: "var(--mro-primary-ink)",
                        fontFamily: "var(--mro-font-mono)",
                      }}
                      className="mro-tabular px-3.5 py-2.5 font-bold"
                    >
                      {row.code}
                    </td>
                    <td style={{ color: "var(--mro-ink)" }} className="px-3.5 py-2.5 font-medium">
                      {isZh ? row.task.zh : row.task.en}
                    </td>
                    <td
                      style={{
                        color: "var(--mro-ink-secondary)",
                        fontFamily: "var(--mro-font-mono)",
                      }}
                      className="px-3.5 py-2.5 text-[12px] font-semibold"
                    >
                      {row.owner}
                    </td>
                    <td
                      style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-mono)" }}
                      className="mro-tabular px-3.5 py-2.5 font-bold"
                    >
                      +{row.votes}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <button
                        type="button"
                        onClick={() => cycleActionStatus(row.id)}
                        className="mro-focus cursor-pointer rounded-full"
                      >
                        <MroBadge
                          tone={
                            row.status === "done"
                              ? "success"
                              : row.status === "active"
                                ? "cobalt"
                                : "warning"
                          }
                        >
                          <MroIcon icon={row.status === "done" ? CheckCircle2 : Circle} size="xs" />
                          <span>
                            {row.status === "done"
                              ? isZh
                                ? "已落地"
                                : "Shipped"
                              : row.status === "active"
                                ? isZh
                                  ? "进行中"
                                  : "In Progress"
                                : isZh
                                  ? "待排期"
                                  : "Queued"}
                          </span>
                        </MroBadge>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
