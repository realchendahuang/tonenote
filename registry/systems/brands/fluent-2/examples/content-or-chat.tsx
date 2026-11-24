import {
  Check,
  FileText,
  History,
  MessageSquare,
  Plus,
  Send,
  Share2,
  Sparkles,
  Wand2,
} from "lucide-react";
import * as React from "react";
import {
  FluentBadge,
  FluentButton,
  FluentIcon,
  FluentInput,
  FluentPersona,
  FluentTabList,
  type FluentLocale,
} from "../primitives";

interface CopilotTurn {
  id: string;
  role: "user" | "copilot";
  text: string;
  draftSnippet?: string;
}

const COPY = {
  zh: {
    docTitle: "Q4 跨平台云协同产品发布规划",
    savedStatus: "已自动保存至云端",
    shareBtn: "共享",
    tabs: [
      { value: "document" as const, label: "正文编辑" },
      { value: "revisions" as const, label: "版本历史" },
    ],
    initialParagraphs: [
      "本季度核心目标是在桌面客户端与 Web 工作台同步推出实时云协同升级：团队成员在同一份文档中编辑、评论与审阅时，在线状态与修改历史均可在 20 毫秒内跨端同步。",
      "面向企业租户，新版本默认启用硬件通行密钥登录与自动离线草稿合并，让跨时区研发、法务与市场团队在高铁或弱网环境下也能持续高效协作。",
    ],
    revisions: [
      {
        ver: "v2.4",
        author: "林舒雅",
        time: "10 分钟前",
        note: "补充亚太与欧洲区域同步延迟实测数据",
      },
      {
        ver: "v2.3",
        author: "陈明远",
        time: "2 小时前",
        note: "更新企业通行密钥迁移时间表与回滚预案",
      },
      { ver: "v2.2", author: "周嘉禾", time: "昨天", note: "初稿完成并汇总移动端离线编辑验收清单" },
    ],
    copilotTitle: "Copilot 协作助手",
    copilotSub: "基于当前文档实时上下文",
    prompts: ["提炼 3 条核心交付里程碑", "起草客户迁移通知段落", "润色高管摘要段落"],
    placeholder: "向 Copilot 提问或要求起草段落…",
    insertBtn: "插入文档",
    insertedBtn: "已插入",
    welcomeMsg:
      "我已阅读这份发布规划文档。你可以点击下方快捷指令，直接生成可一键插入正文的结构化段落。",
    draftMap: {
      "提炼 3 条核心交付里程碑":
        "核心里程碑：① 11 月 30 日完成全区域云端实时同步灰度；② 12 月 10 日向企业管理员开放通行密钥策略；③ 12 月 18 日全量发布移动端离线自动合并。",
      起草客户迁移通知段落:
        "客户迁移说明：现有团队工作区将自动平滑升级，无需手动导出文档或重设权限；管理员可提前在控制台预览并预约开启通行密钥验证。",
      润色高管摘要段落:
        "高管摘要：本次 Q4 跨平台云协同发布将跨区域文档同步效率提升 40%，同时通过企业级通行密钥与离线续写能力进一步夯实大客户留存与合规优势。",
    } as Record<string, string>,
  },
  en: {
    docTitle: "Q4 Cross-Platform Cloud Sync Launch Plan",
    savedStatus: "Saved to OneCloud",
    shareBtn: "Share",
    tabs: [
      { value: "document" as const, label: "Document" },
      { value: "revisions" as const, label: "Revisions" },
    ],
    initialParagraphs: [
      "This quarter delivers real-time cloud collaboration upgrades across desktop and web workspaces: live edits, comments, and team availability sync within 20 milliseconds across every active region.",
      "For enterprise tenants, the release ships hardware Passkey sign-in and conflict-free offline draft merging so distributed engineering, legal, and operations teams stay productive on any connection.",
    ],
    revisions: [
      {
        ver: "v2.4",
        author: "Sarah Lin",
        time: "10m ago",
        note: "Added APAC and EU regional sync latency benchmarks",
      },
      {
        ver: "v2.3",
        author: "Marcus Chen",
        time: "2h ago",
        note: "Updated enterprise Passkey rollout schedule and fallback plan",
      },
      {
        ver: "v2.2",
        author: "Hannah Zhou",
        time: "Yesterday",
        note: "Published initial draft with mobile offline QA checklist",
      },
    ],
    copilotTitle: "Copilot Side Pane",
    copilotSub: "Grounded in active document",
    prompts: [
      "Summarize 3 key milestones",
      "Draft customer rollout note",
      "Polish executive summary",
    ],
    placeholder: "Ask Copilot to draft, rewrite, or summarize...",
    insertBtn: "Insert into doc",
    insertedBtn: "Inserted",
    welcomeMsg:
      "I have reviewed your launch plan. Pick a quick prompt below or enter an instruction to draft a ready-to-insert section.",
    draftMap: {
      "Summarize 3 key milestones":
        "Key Milestones: (1) Complete multi-region real-time sync canary by Nov 30; (2) Open enterprise Passkey policies to admins by Dec 10; (3) Ship offline mobile merge GA on Dec 18.",
      "Draft customer rollout note":
        "Customer Rollout Note: Existing workspaces upgrade automatically with zero document migration or permission resets. Tenant admins can preview Passkey policies ahead of launch.",
      "Polish executive summary":
        "Executive Summary: Our Q4 cloud collaboration launch cuts cross-region sync latency by 40% while raising enterprise security posture with Passkeys and seamless offline continuity.",
    } as Record<string, string>,
  },
} as const;

export default function FluentContentOrChatExample({ locale = "zh" }: { locale?: FluentLocale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";
  const [docTab, setDocTab] = React.useState<"document" | "revisions">("document");
  const [paragraphs, setParagraphs] = React.useState<string[]>([...t.initialParagraphs]);
  const [input, setInput] = React.useState("");
  const [insertedIds, setInsertedIds] = React.useState<Record<string, boolean>>({});
  const [turns, setTurns] = React.useState<CopilotTurn[]>([
    { id: "welcome", role: "copilot", text: t.welcomeMsg },
  ]);

  React.useEffect(() => {
    setParagraphs([...COPY[locale].initialParagraphs]);
    setTurns([{ id: "welcome", role: "copilot", text: COPY[locale].welcomeMsg }]);
    setInsertedIds({});
  }, [locale]);

  const askCopilot = (promptText: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    const reply =
      t.draftMap[clean] ??
      (isZh
        ? `已根据「${clean}」生成建议段落：建议在全量发布前完成跨地域压测与企业租户灰度回访，确保核心团队零中断切换。`
        : `Drafted section for "${clean}": Complete multi-region load validation and enterprise pilot check-ins prior to GA to guarantee zero-disruption adoption.`);

    const id = `turn-${Date.now()}`;
    setTurns((prev) => [
      ...prev,
      { id: `${id}-u`, role: "user", text: clean },
      { id: `${id}-c`, role: "copilot", text: reply, draftSnippet: reply },
    ]);
    setInput("");
  };

  const insertSnippet = (turnId: string, snippet: string) => {
    if (insertedIds[turnId]) return;
    setParagraphs((prev) => [...prev, snippet]);
    setInsertedIds((prev) => ({ ...prev, [turnId]: true }));
    setDocTab("document");
  };

  return (
    <div className="fl2-root fl2-mica-canvas min-h-[680px] p-4 sm:p-6">
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Document Collaboration Header Bar */}
        <header className="fl2-card flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              style={{
                backgroundColor: "var(--fl2-brand-tint)",
                color: "var(--fl2-brand-fg)",
              }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px]"
            >
              <FluentIcon icon={FileText} size="sm" />
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold text-[var(--fl2-ink-1)] sm:text-[15px]">
                {t.docTitle}
              </h1>
              <div className="text-[11px] text-[var(--fl2-ink-3)]">{t.savedStatus}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <FluentPersona initials="SL" status="available" size="sm" />
              <FluentPersona
                initials="MC"
                status="busy"
                tint="var(--fl2-danger-bg)"
                fg="var(--fl2-danger-fg)"
                size="sm"
              />
              <FluentPersona
                initials="HZ"
                status="away"
                tint="var(--fl2-warning-bg)"
                fg="var(--fl2-warning-fg)"
                size="sm"
              />
            </div>
            <FluentButton variant="primary" size="sm">
              <FluentIcon icon={Share2} size="xs" />
              <span>{t.shareBtn}</span>
            </FluentButton>
          </div>
        </header>

        {/* Main Collaborative Document + Frosted Acrylic AI Copilot Side Pane */}
        <div className="grid gap-4 lg:grid-cols-[1.35fr_0.9fr]">
          {/* Opaque Paper Sheet */}
          <main className="fl2-card flex min-w-0 flex-col overflow-hidden">
            <div className="px-4 pt-2 sm:px-6">
              <FluentTabList value={docTab} onChange={setDocTab} items={[...t.tabs]} />
            </div>

            {docTab === "document" ? (
              <article className="flex-1 space-y-5 p-5 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <FluentBadge tone="brand">{isZh ? "Q4 发布规划" : "Q4 Launch Plan"}</FluentBadge>
                  <FluentBadge tone="success">
                    {isZh ? "3 位协作者在线" : "3 live collaborators"}
                  </FluentBadge>
                </div>

                <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--fl2-ink-1)] sm:text-2xl">
                  {t.docTitle}
                </h2>

                <div className="space-y-4">
                  {paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      style={{
                        backgroundColor: idx >= 2 ? "var(--fl2-brand-tint)" : "transparent",
                        borderColor: idx >= 2 ? "var(--fl2-brand-stroke)" : "transparent",
                      }}
                      className={`text-[14px] leading-[1.7] text-[var(--fl2-ink-2)] ${
                        idx >= 2 ? "rounded-[6px] border p-3.5 text-[var(--fl2-ink-1)]" : ""
                      }`}
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            ) : (
              <div className="divide-y divide-[var(--fl2-stroke-2)] p-4 sm:p-6">
                {t.revisions.map((rev) => (
                  <div key={rev.ver} className="flex items-start justify-between gap-3 py-3.5">
                    <div className="flex min-w-0 items-start gap-2.5">
                      <FluentIcon
                        icon={History}
                        size="sm"
                        className="mt-0.5 text-[var(--fl2-brand-fg)]"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            style={{ fontFamily: "var(--fl2-font-mono)" }}
                            className="text-xs font-semibold text-[var(--fl2-ink-1)]"
                          >
                            {rev.ver}
                          </span>
                          <span className="text-xs text-[var(--fl2-ink-2)]">{rev.author}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-[var(--fl2-ink-3)]">{rev.note}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] text-[var(--fl2-ink-3)]">{rev.time}</span>
                  </div>
                ))}
              </div>
            )}
          </main>

          {/* Interactive Acrylic Frosted AI Copilot Side Pane */}
          <aside className="fl2-acrylic flex min-w-0 flex-col justify-between gap-4 rounded-[12px] p-4 sm:p-5">
            <div className="space-y-4">
              <div
                style={{ borderColor: "var(--fl2-stroke-2)" }}
                className="flex items-center justify-between gap-2 border-b pb-3"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    style={{ background: "var(--fl2-copilot-accent)" }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-white"
                  >
                    <FluentIcon icon={Sparkles} size="sm" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[var(--fl2-ink-1)]">
                      {t.copilotTitle}
                    </div>
                    <div className="truncate text-[11px] text-[var(--fl2-ink-3)]">
                      {t.copilotSub}
                    </div>
                  </div>
                </div>
                <FluentBadge tone="brand">Copilot</FluentBadge>
              </div>

              {/* Conversation Feed */}
              <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1">
                {turns.map((turn) => (
                  <div
                    key={turn.id}
                    className={`flex flex-col ${
                      turn.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      style={{
                        backgroundColor:
                          turn.role === "user" ? "var(--fl2-brand)" : "var(--fl2-surface-2)",
                        color:
                          turn.role === "user" ? "var(--fl2-brand-on-fill)" : "var(--fl2-ink-1)",
                        borderColor: turn.role === "user" ? "transparent" : "var(--fl2-stroke-2)",
                      }}
                      className="max-w-[92%] rounded-[8px] border px-3.5 py-2.5 text-xs leading-relaxed shadow-[var(--fl2-shadow-2)]"
                    >
                      <p>{turn.text}</p>
                      {turn.draftSnippet ? (
                        <div className="mt-2.5 flex items-center justify-end">
                          <FluentButton
                            variant={insertedIds[turn.id] ? "subtle" : "secondary"}
                            size="sm"
                            onClick={() => insertSnippet(turn.id, turn.draftSnippet!)}
                          >
                            <FluentIcon
                              icon={insertedIds[turn.id] ? Check : Plus}
                              size="xs"
                              className="text-[var(--fl2-brand-fg)]"
                            />
                            <span>{insertedIds[turn.id] ? t.insertedBtn : t.insertBtn}</span>
                          </FluentButton>
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Prompt Chips & Input Composer */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {t.prompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => askCopilot(p)}
                    style={{
                      backgroundColor: "var(--fl2-surface-2)",
                      borderColor: "var(--fl2-stroke-2)",
                      color: "var(--fl2-ink-2)",
                    }}
                    className="fl2-control fl2-focus inline-flex items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[11px] font-medium hover:border-[var(--fl2-brand-stroke)] hover:text-[var(--fl2-brand-fg)]"
                  >
                    <FluentIcon icon={Wand2} size="xs" />
                    <span>{p}</span>
                  </button>
                ))}
              </div>

              <form
                className="flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  askCopilot(input);
                }}
              >
                <FluentInput
                  value={input}
                  onChange={setInput}
                  leadingIcon={MessageSquare}
                  placeholder={t.placeholder}
                  className="flex-1"
                />
                <FluentButton type="submit" variant="primary" size="md" aria-label="Send">
                  <FluentIcon icon={Send} size="xs" />
                </FluentButton>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
