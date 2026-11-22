import * as React from "react";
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
import {
  FluentBadge,
  FluentButton,
  FluentIcon,
  FluentInput,
  FluentPersona,
  FluentPivot,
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
    docTitle: "Q4 跨平台体验架构评审纪要",
    savedStatus: "已自动保存至云端",
    shareBtn: "共享",
    tabs: [
      { value: "document" as const, label: "正文编辑" },
      { value: "revisions" as const, label: "版本历史" },
    ],
    initialParagraphs: [
      "本季度核心目标是在桌面端与 Web 工作台全面落地 Fluent 2 双材质规范：常驻窗口采用 Mica 云母基底降低视觉疲劳，临时弹出菜单与 AI 侧栏采用 Acrylic 磨砂玻璃聚焦任务流。",
      "所有核心按钮与输入控件严格统一为 4px 圆角与底部斜边描边；深色模式下通信蓝采用 #115ea3 填充按钮配 #479ef5 前景高亮，确保 WCAG AA+ 无障碍对比度。",
    ],
    revisions: [
      { ver: "v2.4", author: "林舒雅", time: "10 分钟前", note: "补充 Shadow16 与 Acrylic 模糊对比度规范" },
      { ver: "v2.3", author: "陈明远", time: "2 小时前", note: "校准 Presence 五态 SVG 几何规范" },
      { ver: "v2.2", author: "周嘉禾", time: "昨天", note: "初稿完成并同步 390px 移动端适配清单" },
    ],
    copilotTitle: "Copilot 协作助手",
    copilotSub: "基于当前文档实时上下文 · Acrylic 侧栏",
    prompts: [
      "提炼 3 条关键交付结论",
      "起草移动端 390px 验收条款",
      "润色高管摘要段落",
    ],
    placeholder: "向 Copilot 提问或要求起草段落…",
    insertBtn: "插入文档",
    insertedBtn: "已插入",
    welcomeMsg:
      "我已阅读这份评审纪要。你可以点击下方快捷指令，直接生成可一键插入文档的结构化段落。",
    draftMap: {
      "提炼 3 条关键交付结论":
        "关键结论：① Mica 云母画布仅承载常驻层级；② 控件统一 4px 圆角并保留 2px 聚焦底线；③ 全部交互曲线收敛至 100ms 标准态与 200ms Fast-Out/Slow-In。",
      "起草移动端 390px 验收条款":
        "移动端验收标准：在 390px 视口下，所有网格容器与文档卡片均须声明 min-w-0 并保证 0px 横向溢出，Ribbon 功能区自动换行折叠。",
      "润色高管摘要段落":
        "高管摘要：本次 Fluent 2 升级将在不增加研发维护成本的前提下，使跨端视觉一致性提升 40%，并全面满足企业级暗黑模式与无障碍合规要求。",
    } as Record<string, string>,
  },
  en: {
    docTitle: "Q4 Cross-Platform Experience Architecture Brief",
    savedStatus: "Saved to OneCloud",
    shareBtn: "Share",
    tabs: [
      { value: "document" as const, label: "Document" },
      { value: "revisions" as const, label: "Revisions" },
    ],
    initialParagraphs: [
      "This quarter establishes unified Fluent 2 material discipline across desktop and web suites: persistent window frames rest on calm Mica cloud-tinted surfaces, while transient popovers and AI drawers leverage frosted Acrylic glass.",
      "Interactive controls standardize on crisp 4px corners with subtle bottom-bevel strokes. Dark Mode splits Communication Blue into #115ea3 button fills and #479ef5 foreground accents to preserve WCAG AA+ contrast.",
    ],
    revisions: [
      { ver: "v2.4", author: "Sarah Lin", time: "10m ago", note: "Added Shadow16 & Acrylic blur contrast audit" },
      { ver: "v2.3", author: "Marcus Chen", time: "2h ago", note: "Calibrated 5-state Presence badge SVG geometry" },
      { ver: "v2.2", author: "Hannah Zhou", time: "Yesterday", note: "Published initial draft with 390px mobile checklist" },
    ],
    copilotTitle: "Copilot Side Pane",
    copilotSub: "Grounded in active doc · Acrylic surface",
    prompts: [
      "Summarize 3 key takeaways",
      "Draft 390px mobile QA criteria",
      "Polish executive summary",
    ],
    placeholder: "Ask Copilot to draft, rewrite, or summarize...",
    insertBtn: "Insert into doc",
    insertedBtn: "Inserted",
    welcomeMsg:
      "I have reviewed your architecture brief. Pick a quick prompt below or enter an instruction to draft a ready-to-insert section.",
    draftMap: {
      "Summarize 3 key takeaways":
        "Key Takeaways: (1) Reserve Mica strictly for base window layers; (2) Keep 4px control geometry with 2px focus underlines; (3) Converge motion on 100ms standard fills and 200ms Fast-Out/Slow-In entrances.",
      "Draft 390px mobile QA criteria":
        "Mobile Acceptance Criteria: Every grid container and card must set min-w-0 to maintain strict 0px horizontal overflow at 390px viewports while Ribbon commands wrap gracefully.",
      "Polish executive summary":
        "Executive Summary: Adopting Fluent 2 harmonizes desktop and web productivity surfaces while guaranteeing enterprise Dark Mode legibility and accessible Presence status indicators.",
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

  // Keep sample copy synced when user switches locale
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
        ? `已根据「${clean}」生成建议段落：建议在跨端组件发布前同步检验 Light/Dark 下的 Mica 对比度与 Shadow16 浮层层次。`
        : `Drafted section for "${clean}": Validate Mica canvas legibility and Shadow16 Acrylic elevation across both Light and Dark themes prior to release.`);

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
              <FluentPivot value={docTab} onChange={setDocTab} items={[...t.tabs]} />
            </div>

            {docTab === "document" ? (
              <article className="flex-1 space-y-5 p-5 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <FluentBadge tone="brand">Fluent 2 Spec</FluentBadge>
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
                <FluentBadge tone="brand">Acrylic</FluentBadge>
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
                          turn.role === "user" ? "var(--fl2-brand)" : "var(--fl2-surface-1)",
                        color:
                          turn.role === "user" ? "var(--fl2-brand-on-fill)" : "var(--fl2-ink-1)",
                        borderColor:
                          turn.role === "user" ? "transparent" : "var(--fl2-stroke-2)",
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
                      backgroundColor: "var(--fl2-surface-1)",
                      borderColor: "var(--fl2-stroke-2)",
                      color: "var(--fl2-ink-2)",
                    }}
                    className="fl2-control inline-flex items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[11px] font-medium hover:border-[var(--fl2-brand-stroke)] hover:text-[var(--fl2-brand-fg)]"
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
