import {
  ArrowUp,
  BookOpen,
  Check,
  Copy,
  FileText,
  MessageSquarePlus,
  PanelLeft,
  Paperclip,
  Plus,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import * as React from "react";
import {
  KimiCrescentMark,
  KM_SAMPLE_DOCS,
  KmBadge,
  KmButton,
  KmCitationBadge,
  KmFilePill,
  KmIcon,
} from "../primitives";

interface CitationSource {
  idx: number;
  docName: { zh: string; en: string };
  ext: "PDF" | "XLSX" | "MD";
  page: { zh: string; en: string };
  section: { zh: string; en: string };
  contextBefore: { zh: string; en: string };
  highlightQuote: { zh: string; en: string };
  contextAfter: { zh: string; en: string };
  confidence: string;
}

interface RichParagraph {
  lead: { zh: string; en: string };
  bold?: { zh: string; en: string };
  code?: string;
  tail?: { zh: string; en: string };
  citeIdxs?: number[];
}

interface DocChatTurn {
  id: string;
  role: "user" | "assistant";
  attachments?: Array<{ id: string; name: { zh: string; en: string }; ext: string; meta: { zh: string; en: string } }>;
  userText?: { zh: string; en: string };
  paragraphs?: RichParagraph[];
}

interface DocThread {
  id: string;
  group: "today" | "week";
  title: { zh: string; en: string };
  charCountLabel: { zh: string; en: string };
  sources: CitationSource[];
  turns: DocChatTurn[];
}

const INITIAL_THREADS: DocThread[] = [
  {
    id: "fy26-audit",
    group: "today",
    title: { zh: "2026年报与季度财报交叉核验", en: "FY2026 Report & Sheet Cross-Audit" },
    charCountLabel: { zh: "74.6 万字", en: "746k chars" },
    sources: [
      {
        idx: 1,
        docName: { zh: "2026年度财报全文.pdf", en: "FY2026_Annual_Report.pdf" },
        ext: "PDF",
        page: { zh: "第 42 页", en: "Page 42" },
        section: { zh: "第三章 · 研发投入与费用结构", en: "Ch. 3 · R&D Structure" },
        contextBefore: {
          zh: "面对长上下文模型基础设施扩容需求，公司持续加大底层推理与稀疏注意力团队建设。",
          en: "To scale long-context model infrastructure, the company expanded its sparse-attention and systems engineering teams.",
        },
        highlightQuote: {
          zh: "2026 年度研发费用总计人民币 48.6 亿元，同比增长 24.6%，占全年总营业收入的 18.4%。",
          en: "FY2026 R&D expenses totaled RMB 4.86 billion, increasing 24.6% YoY and representing 18.4% of total revenue.",
        },
        contextAfter: {
          zh: "其中算力折旧与训练集群投入占比 58%，算法与数据工程人力占比 42%。",
          en: "Compute depreciation represented 58% of spend, with research and data engineering personnel at 42%.",
        },
        confidence: "99.4%",
      },
      {
        idx: 2,
        docName: { zh: "分季度财报数据.xlsx", en: "Quarterly_Metrics.xlsx" },
        ext: "XLSX",
        page: { zh: "Sheet 3 · B18:F18", en: "Sheet 3 · B18:F18" },
        section: { zh: "现金流量与毛利明细", en: "Cash Flow & Gross Margin" },
        contextBefore: {
          zh: "Q1–Q3 经营性现金流分别为 11.4 亿、13.8 亿与 16.1 亿元，呈现逐季加速趋势。",
          en: "Q1–Q3 operating cash flows recorded RMB 1.14B, 1.38B, and 1.61B respectively.",
        },
        highlightQuote: {
          zh: "Q4 经营性现金流净额达 19.2 亿元，综合毛利率稳定在 61.3%，连续四个季度实现正向自由现金流。",
          en: "Q4 operating cash flow reached RMB 1.92 billion with a steady 61.3% gross margin and four straight positive FCF quarters.",
        },
        contextAfter: {
          zh: "企业级长上下文订阅续费率（NDR）维持在 126%。",
          en: "Enterprise long-context net dollar retention held at 126%.",
        },
        confidence: "99.8%",
      },
      {
        idx: 3,
        docName: { zh: "长上下文推理架构评审.md", en: "LongContext_Architecture.md" },
        ext: "MD",
        page: { zh: "§4.2 · 第 118 行", en: "§4.2 · Line 118" },
        section: { zh: "KV 缓存复用与单位成本", en: "KV Cache Reuse & Unit Cost" },
        contextBefore: {
          zh: "针对多文档反复追问场景，我们在推理网关默认开启前缀块级缓存。",
          en: "For multi-turn document follow-ups, the inference gateway enables block-level prefix caching by default.",
        },
        highlightQuote: {
          zh: "200 万字窗口下结合稀疏块路由与前缀缓存，单次追问首字延迟降至 1.74 秒，输入推理成本下降 54%。",
          en: "With block-sparse routing and prefix caching at 2M-char scale, follow-up TTFT drops to 1.74s and input cost falls 54%.",
        },
        contextAfter: {
          zh: "该优化已于 Q3 全量上线并直接反映在 Q4 毛利率改善中。",
          en: "The optimization shipped broadly in Q3 and flowed directly into Q4 margin expansion.",
        },
        confidence: "98.9%",
      },
    ],
    turns: [
      {
        id: "u-1",
        role: "user",
        attachments: [
          {
            id: "annual-report",
            name: { zh: "2026年度财报全文.pdf", en: "FY2026_Annual_Report.pdf" },
            ext: "PDF",
            meta: { zh: "148页 · 6.4 MB", en: "148 pp · 6.4 MB" },
          },
          {
            id: "financial-sheet",
            name: { zh: "分季度财报数据.xlsx", en: "Quarterly_Metrics.xlsx" },
            ext: "XLSX",
            meta: { zh: "12张工作表 · 2.1 MB", en: "12 sheets · 2.1 MB" },
          },
          {
            id: "arch-review",
            name: { zh: "长上下文推理架构评审.md", en: "LongContext_Architecture.md" },
            ext: "MD",
            meta: { zh: "42,600字", en: "42.6k chars" },
          },
        ],
        userText: {
          zh: "请交叉核对这三份资料：2026 年研发投入增速、第四季度现金流与毛利率表现，以及推理架构优化对单位成本的实际贡献，关键结论请附原文角标。",
          en: "Cross-check these three files for FY2026 R&D growth, Q4 cash flow & gross margin, and how inference caching impacted unit costs. Include inline citations.",
        },
      },
      {
        id: "a-1",
        role: "assistant",
        paragraphs: [
          {
            lead: {
              zh: "1. 研发投入与强度：年报附注披露 2026 年全年研发费用达 ",
              en: "1. R&D Intensity: Annual footnotes confirm FY2026 R&D totaled ",
            },
            bold: { zh: "48.6 亿元（同比 +24.6%）", en: "RMB 4.86B (+24.6% YoY)" },
            tail: {
              zh: "，研发费用率提升至 18.4%，增量资金主要流向长上下文稀疏推理引擎与训练集群建设。",
              en: ", raising the R&D ratio to 18.4%, driven primarily by sparse long-context engine and cluster buildout.",
            },
            citeIdxs: [1],
          },
          {
            lead: {
              zh: "2. 现金流与盈利质量：对照季度财务工作表，第四季度经营性现金流净额增至 ",
              en: "2. Cash Flow & Margin Quality: Per the quarterly workbook, Q4 operating cash flow reached ",
            },
            bold: { zh: "19.2 亿元，综合毛利率稳定在 61.3%", en: "RMB 1.92B with 61.3% gross margin" },
            tail: {
              zh: "，已连续四个季度录得正向自由现金流，表明高研发投入未侵蚀主营利润率。",
              en: ", achieving four consecutive positive FCF quarters without margin erosion.",
            },
            citeIdxs: [2],
          },
          {
            lead: {
              zh: "3. 架构降本归因：架构评审记录显示，推理网关启用 ",
              en: "3. Architectural Cost Driver: Engineering notes verify that enabling ",
            },
            code: "prefix_block_cache",
            tail: {
              zh: " 与稀疏块路由后，200 万字追问首字延迟压缩至 1.74 秒、单位输入成本下降 54%，这是下半年毛利率企稳的核心技术支点。",
              en: " alongside sparse block routing cut 2M-char follow-up TTFT to 1.74s and reduced unit input cost by 54%, directly supporting H2 gross margin stability.",
            },
            citeIdxs: [3, 2],
          },
        ],
      },
    ],
  },
  {
    id: "bench-review",
    group: "week",
    title: { zh: "多文档评测基准召回率排查", en: "Multi-Doc Benchmark Recall Audit" },
    charCountLabel: { zh: "35.4 万字", en: "354k chars" },
    sources: [
      {
        idx: 1,
        docName: { zh: "多文档检索评测基准.pdf", en: "MultiDoc_Retrieval_Bench.pdf" },
        ext: "PDF",
        page: { zh: "第 19 页 · Table 4", en: "Page 19 · Table 4" },
        section: { zh: "跨 40 份 PDF 混合召回", en: "40-PDF Mixed Needle Recall" },
        contextBefore: {
          zh: "我们在 100 万与 200 万汉字两个档位下测试了跨文件事实拼接任务。",
          en: "We tested multi-file fact stitching across 1M and 2M Chinese character tiers.",
        },
        highlightQuote: {
          zh: "跨 40 份 PDF 混合评测中，页级引用准确召回率达 98.7%，表格跨页合并错误率低于 0.9%。",
          en: "Across 40 mixed PDFs, page-level citation recall reached 98.7% with cross-page table merge errors under 0.9%.",
        },
        contextAfter: {
          zh: "主要失误集中在扫描版低分辨率双栏财务附注。",
          en: "Residual errors clustered around low-DPI scanned two-column footnotes.",
        },
        confidence: "99.1%",
      },
    ],
    turns: [
      {
        id: "u-2",
        role: "user",
        attachments: [
          {
            id: "benchmark-paper",
            name: { zh: "多文档检索评测基准.pdf", en: "MultiDoc_Retrieval_Bench.pdf" },
            ext: "PDF",
            meta: { zh: "64页 · 4.8 MB", en: "64 pp · 4.8 MB" },
          },
        ],
        userText: {
          zh: "40 份混合 PDF 的页级引用召回率表现如何，残留误差集中在哪些文档类型？",
          en: "How did page-level citation recall perform across 40 mixed PDFs, and where did residual errors cluster?",
        },
      },
      {
        id: "a-2",
        role: "assistant",
        paragraphs: [
          {
            lead: {
              zh: "在 40 份混合文档评测中，页级引用召回率达到 ",
              en: "Across 40 mixed documents, page-level citation recall reached ",
            },
            bold: { zh: "98.7%，跨页表格合并错误率低于 0.9%", en: "98.7% with under 0.9% table-merge error" },
            tail: {
              zh: "；剩余误差主要来自低分辨率扫描版双栏附注，建议前置版面 OCR 增强通道。",
              en: "; residual errors occurred mainly in low-DPI scanned two-column footnotes.",
            },
            citeIdxs: [1],
          },
        ],
      },
    ],
  },
];

export default function KimiCitationChat({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [drawerOpen, setDrawerOpen] = React.useState(true);
  const [threads, setThreads] = React.useState<DocThread[]>(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = React.useState<string>(INITIAL_THREADS[0].id);
  const [activeCiteIdx, setActiveCiteIdx] = React.useState<number>(1);
  const [pulseKey, setPulseKey] = React.useState<number>(0);
  const [draft, setDraft] = React.useState("");
  const [composerFileIds, setComposerFileIds] = React.useState<string[]>(["annual-report"]);
  const [sending, setSending] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [votes, setVotes] = React.useState<Record<string, "up" | "down">>({});

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? threads[0];
  const activeSource =
    activeThread.sources.find((s) => s.idx === activeCiteIdx) ?? activeThread.sources[0];
  const composerDocs = KM_SAMPLE_DOCS.filter((d) => composerFileIds.includes(d.id));
  const extraDoc = KM_SAMPLE_DOCS.find((d) => !composerFileIds.includes(d.id));

  const openCitation = (idx: number) => {
    setActiveCiteIdx(idx);
    setDrawerOpen(true);
    setPulseKey((k) => k + 1);
  };

  const copyText = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1400);
  };

  const handleNewChat = () => {
    const id = `thread-${Date.now()}`;
    const fresh: DocThread = {
      id,
      group: "today",
      title: { zh: "新文档会话", en: "New Document Thread" },
      charCountLabel: { zh: "0 字", en: "0 chars" },
      sources: INITIAL_THREADS[0].sources.slice(0, 1),
      turns: [],
    };
    setThreads((prev) => [fresh, ...prev]);
    setActiveThreadId(id);
    setActiveCiteIdx(1);
  };

  const handleSend = () => {
    const content = draft.trim();
    if (!content || sending) return;

    const attachedForTurn = composerDocs.map((d) => ({
      id: d.id,
      name: d.name,
      ext: d.ext,
      meta: d.pagesOrRows,
    }));

    const userTurn: DocChatTurn = {
      id: `u-${Date.now()}`,
      role: "user",
      attachments: attachedForTurn.length > 0 ? attachedForTurn : undefined,
      userText: { zh: content, en: content },
    };

    setDraft("");
    setSending(true);
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id ? { ...t, turns: [...t.turns, userTurn] } : t
      )
    );

    window.setTimeout(() => {
      const targetCite = activeThread.sources[0]?.idx ?? 1;
      const replyTurn: DocChatTurn = {
        id: `a-${Date.now()}`,
        role: "assistant",
        paragraphs: [
          {
            lead: {
              zh: `已结合当前语料库检索「${content}」：原文记录显示核心口径与前文财务附注保持一致，关键支撑指标可点击右侧 `,
              en: `Searched the active corpus for "${content}": source records align with the footnotes above; inspect the anchored excerpt via `,
            },
            bold: {
              zh: activeThread.sources[0]?.docName.zh ?? "已挂载文档",
              en: activeThread.sources[0]?.docName.en ?? "attached corpus",
            },
            tail: {
              zh: " 直接核验对应页码与上下文原文。",
              en: " to verify the exact page and surrounding paragraph.",
            },
            citeIdxs: [targetCite],
          },
        ],
      };

      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThread.id ? { ...t, turns: [...t.turns, replyTurn] } : t
        )
      );
      setSending(false);
    }, 480);
  };

  return (
    <div
      className="km-paper-canvas flex min-h-[700px] w-full overflow-hidden"
      style={{
        color: "var(--km-ink)",
        fontFamily: "var(--km-font-sans)",
      }}
    >
      {/* 1. Left Warm-Sand Thread Rail */}
      {sidebarOpen ? (
        <aside
          className="hidden w-[248px] shrink-0 flex-col border-r p-3.5 lg:flex"
          style={{
            backgroundColor: "var(--km-bg-sidebar)",
            borderColor: "var(--km-border)",
          }}
        >
          <div className="mb-3.5 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <KimiCrescentMark className="h-5 w-5" />
              <span
                className="text-[16px] font-semibold tracking-[-0.025em]"
                style={{ fontFamily: "var(--km-font-display)", color: "var(--km-ink)" }}
              >
                Kimi
              </span>
            </div>
            <button
              type="button"
              aria-label={isZh ? "收起侧栏" : "Collapse sidebar"}
              onClick={() => setSidebarOpen(false)}
              className="km-control inline-flex h-8 w-8 cursor-pointer items-center justify-center hover:opacity-80"
              style={{
                borderRadius: "var(--km-radius-sm)",
                color: "var(--km-ink-secondary)",
              }}
            >
              <KmIcon icon={PanelLeft} size="sm" />
            </button>
          </div>

          <KmButton variant="cta" size="md" className="mb-5 w-full" onClick={handleNewChat}>
            <KmIcon icon={MessageSquarePlus} size="sm" />
            <span>{isZh ? "新建长文会话" : "New Doc Chat"}</span>
          </KmButton>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-0.5">
            {(["today", "week"] as const).map((group) => {
              const items = threads.filter((t) => t.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="space-y-1">
                  <div
                    className="px-2.5 text-[11.5px] font-medium"
                    style={{ color: "var(--km-ink-muted)" }}
                  >
                    {group === "today" ? (isZh ? "今天" : "Today") : isZh ? "近 7 天" : "Past 7 Days"}
                  </div>
                  {items.map((thread) => {
                    const selected = thread.id === activeThread.id;
                    return (
                      <button
                        key={thread.id}
                        type="button"
                        onClick={() => {
                          setActiveThreadId(thread.id);
                          setActiveCiteIdx(thread.sources[0]?.idx ?? 1);
                        }}
                        className="km-control block w-full cursor-pointer px-2.5 py-2 text-left"
                        style={{
                          borderRadius: "var(--km-radius-sm)",
                          backgroundColor: selected ? "var(--km-bg-hover)" : "transparent",
                        }}
                      >
                        <div
                          className="truncate text-[13px]"
                          style={{
                            color: selected ? "var(--km-ink)" : "var(--km-ink-secondary)",
                            fontWeight: selected ? 500 : 400,
                          }}
                        >
                          {thread.title[locale]}
                        </div>
                        <div
                          className="km-tabular mt-0.5 font-mono text-[10.5px]"
                          style={{ color: "var(--km-ink-muted)" }}
                        >
                          {thread.charCountLabel[locale]} · {thread.sources.length}{" "}
                          {isZh ? "处溯源" : "cites"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <div
            className="mt-3 space-y-1.5 border-t pt-3 text-[11.5px]"
            style={{ borderColor: "var(--km-border)", color: "var(--km-ink-muted)" }}
          >
            <div className="flex items-center justify-between">
              <span>{isZh ? "上下文容量" : "Context Window"}</span>
              <span className="km-tabular font-mono" style={{ color: "var(--km-primary-text)" }}>
                {activeThread.charCountLabel[locale]} / 200万
              </span>
            </div>
            <div
              className="h-1.5 w-full overflow-hidden"
              style={{
                borderRadius: "var(--km-radius-pill)",
                backgroundColor: "var(--km-bg-subtle)",
              }}
            >
              <div
                className="h-full"
                style={{
                  width: "38%",
                  borderRadius: "var(--km-radius-pill)",
                  backgroundColor: "var(--km-primary)",
                }}
              />
            </div>
          </div>
        </aside>
      ) : null}

      {/* 2. Center Citation-Anchored Conversation Pane */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Minimal Thread Header */}
        <header
          className="flex h-13 items-center justify-between gap-3 border-b px-4 sm:px-6"
          style={{ borderColor: "var(--km-border)" }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {!sidebarOpen ? (
              <button
                type="button"
                aria-label={isZh ? "展开侧栏" : "Expand sidebar"}
                onClick={() => setSidebarOpen(true)}
                className="km-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                style={{
                  borderRadius: "var(--km-radius-sm)",
                  color: "var(--km-ink-secondary)",
                }}
              >
                <KmIcon icon={PanelLeft} size="sm" />
              </button>
            ) : null}
            <h1 className="truncate text-[14px] font-semibold" style={{ color: "var(--km-ink)" }}>
              {activeThread.title[locale]}
            </h1>
          </div>

          <button
            type="button"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
            className="km-control inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 px-3 text-[12.5px] font-medium"
            style={{
              borderRadius: "var(--km-radius-btn)",
              backgroundColor: drawerOpen ? "var(--km-primary-soft)" : "var(--km-bg-elevated)",
              border: `1px solid ${drawerOpen ? "var(--km-primary-border)" : "var(--km-border)"}`,
              color: drawerOpen ? "var(--km-primary-text)" : "var(--km-ink-secondary)",
            }}
          >
            <KmIcon icon={BookOpen} size="xs" />
            <span>
              {isZh
                ? `原文溯源 (${activeThread.sources.length})`
                : `Sources (${activeThread.sources.length})`}
            </span>
          </button>
        </header>

        {/* Thread Scroll Area */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-7">
          <div className="mx-auto max-w-2xl space-y-6">
            {activeThread.turns.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div
                  className="mb-3 flex h-11 w-11 items-center justify-center border"
                  style={{
                    borderRadius: "var(--km-radius-md)",
                    backgroundColor: "var(--km-bg-elevated)",
                    borderColor: "var(--km-border)",
                  }}
                >
                  <KimiCrescentMark className="h-6 w-6" />
                </div>
                <p className="text-[18px] font-semibold" style={{ color: "var(--km-ink)" }}>
                  {isZh ? "拖入长文档，开启逐句溯源问答" : "Attach documents to start cited Q&A"}
                </p>
                <p className="mt-1 text-[13px]" style={{ color: "var(--km-ink-muted)" }}>
                  {isZh
                    ? "支持 PDF、Excel、Word 与 Markdown，回答自动关联右侧原文抽屉。"
                    : "PDF, Excel, Word, and Markdown answers link straight to the Source Drawer."}
                </p>
              </div>
            ) : (
              activeThread.turns.map((turn) =>
                turn.role === "user" ? (
                  <div key={turn.id} className="km-msg-in space-y-2.5">
                    {/* Uploaded File Strip in User Turn */}
                    {turn.attachments && turn.attachments.length > 0 ? (
                      <div className="flex flex-wrap justify-end gap-2">
                        {turn.attachments.map((file) => (
                          <KmFilePill
                            key={file.id}
                            name={file.name[locale]}
                            ext={file.ext}
                            meta={file.meta[locale]}
                            onClick={() => {
                              const match = activeThread.sources.find(
                                (s) => s.docName.zh === file.name.zh
                              );
                              if (match) openCitation(match.idx);
                            }}
                          />
                        ))}
                      </div>
                    ) : null}

                    {turn.userText ? (
                      <div className="flex justify-end">
                        <div
                          className="max-w-[88%] border px-4 py-3 text-[14.5px] leading-[1.68]"
                          style={{
                            borderRadius: "var(--km-radius-lg)",
                            backgroundColor: "var(--km-bg-surface)",
                            borderColor: "var(--km-border)",
                            color: "var(--km-ink)",
                          }}
                        >
                          {turn.userText[locale]}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div key={turn.id} className="km-msg-in flex items-start gap-3">
                    <div
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border"
                      style={{
                        borderRadius: "var(--km-radius-sm)",
                        borderColor: "var(--km-border)",
                        backgroundColor: "var(--km-bg-elevated)",
                        color: "var(--km-ink)",
                      }}
                    >
                      <KimiCrescentMark className="h-4 w-4" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-3.5">
                      <div className="space-y-3 text-[15px] leading-[1.74]" style={{ color: "var(--km-ink-body)" }}>
                        {turn.paragraphs?.map((para, pIdx) => (
                          <p key={pIdx}>
                            {para.lead[locale]}
                            {para.bold ? (
                              <strong className="font-semibold" style={{ color: "var(--km-ink)" }}>
                                {para.bold[locale]}
                              </strong>
                            ) : null}
                            {para.code ? (
                              <code
                                className="mx-0.5 px-1.5 py-0.5 text-[0.88em]"
                                style={{
                                  fontFamily: "var(--km-font-mono)",
                                  borderRadius: "6px",
                                  backgroundColor: "var(--km-bg-subtle)",
                                  color: "var(--km-ink)",
                                }}
                              >
                                {para.code}
                              </code>
                            ) : null}
                            {para.tail ? para.tail[locale] : null}
                            {para.citeIdxs?.map((cIdx) => {
                              const sourceObj = activeThread.sources.find((s) => s.idx === cIdx);
                              return (
                                <KmCitationBadge
                                  key={cIdx}
                                  index={cIdx}
                                  active={drawerOpen && activeCiteIdx === cIdx}
                                  label={
                                    sourceObj
                                      ? `${isZh ? "查看引用" : "Inspect source"} [${cIdx}] ${sourceObj.docName[locale]} ${sourceObj.page[locale]}`
                                      : `${isZh ? "查看引用" : "Inspect source"} [${cIdx}]`
                                  }
                                  onClick={() => openCitation(cIdx)}
                                />
                              );
                            })}
                          </p>
                        ))}
                      </div>

                      {/* Quick Citation Footer Chips */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {activeThread.sources.map((src) => {
                          const focused = drawerOpen && activeCiteIdx === src.idx;
                          return (
                            <button
                              key={src.idx}
                              type="button"
                              onClick={() => openCitation(src.idx)}
                              className="km-control inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11.5px]"
                              style={{
                                borderRadius: "var(--km-radius-pill)",
                                backgroundColor: focused
                                  ? "var(--km-primary-soft)"
                                  : "var(--km-bg-elevated)",
                                borderColor: focused
                                  ? "var(--km-primary-border)"
                                  : "var(--km-border)",
                                color: focused
                                  ? "var(--km-primary-text)"
                                  : "var(--km-ink-secondary)",
                              }}
                            >
                              <span
                                className="km-tabular font-mono font-semibold"
                                style={{ color: "var(--km-primary-text)" }}
                              >
                                [{src.idx}]
                              </span>
                              <span className="max-w-[140px] truncate">{src.docName[locale]}</span>
                              <span
                                className="km-tabular font-mono text-[10.5px]"
                                style={{ color: "var(--km-ink-muted)" }}
                              >
                                {src.page[locale]}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Quiet Action Bar */}
                      <div
                        className="flex items-center gap-1 pt-0.5"
                        style={{ color: "var(--km-ink-muted)" }}
                      >
                        <button
                          type="button"
                          aria-label={isZh ? "复制结论" : "Copy synthesis"}
                          onClick={() =>
                            copyText(
                              turn.id,
                              (turn.paragraphs ?? [])
                                .map((p) => `${p.lead[locale]}${p.bold?.[locale] ?? ""}${p.tail?.[locale] ?? ""}`)
                                .join("\n")
                            )
                          }
                          className="km-control inline-flex h-7 w-7 cursor-pointer items-center justify-center hover:opacity-80"
                          style={{ borderRadius: "var(--km-radius-sm)" }}
                        >
                          <KmIcon icon={copiedId === turn.id ? Check : Copy} size="xs" />
                        </button>
                        <button
                          type="button"
                          aria-label={isZh ? "有帮助" : "Helpful"}
                          onClick={() => setVotes((prev) => ({ ...prev, [turn.id]: "up" }))}
                          className="km-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                          style={{
                            borderRadius: "var(--km-radius-sm)",
                            color:
                              votes[turn.id] === "up"
                                ? "var(--km-primary-text)"
                                : "var(--km-ink-muted)",
                          }}
                        >
                          <KmIcon icon={ThumbsUp} size="xs" />
                        </button>
                        <button
                          type="button"
                          aria-label={isZh ? "需改进" : "Not helpful"}
                          onClick={() => setVotes((prev) => ({ ...prev, [turn.id]: "down" }))}
                          className="km-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                          style={{
                            borderRadius: "var(--km-radius-sm)",
                            color:
                              votes[turn.id] === "down"
                                ? "var(--km-danger-ink)"
                                : "var(--km-ink-muted)",
                          }}
                        >
                          <KmIcon icon={ThumbsDown} size="xs" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              )
            )}
          </div>
        </div>

        {/* Bottom Floating #ffffff 20px Follow-up Composer (with pb-24 safety) */}
        <div className="px-4 pt-2 pb-24 sm:px-7">
          <div className="mx-auto max-w-2xl space-y-2">
            <div
              className="km-composer-ring p-3.5"
              style={{
                borderRadius: "var(--km-radius-composer)",
                backgroundColor: "var(--km-bg-elevated)",
                border: "1px solid var(--km-border)",
                boxShadow: "var(--km-shadow-composer)",
              }}
            >
              {/* Follow-up Attachment Tray */}
              <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                {composerDocs.map((doc) => (
                  <KmFilePill
                    key={doc.id}
                    name={doc.name[locale]}
                    ext={doc.ext}
                    meta={doc.pagesOrRows[locale]}
                    removable
                    removeLabel={isZh ? `移除 ${doc.name.zh}` : `Remove ${doc.name.en}`}
                    onRemove={() =>
                      setComposerFileIds((prev) => prev.filter((id) => id !== doc.id))
                    }
                  />
                ))}
                {extraDoc ? (
                  <button
                    type="button"
                    onClick={() => setComposerFileIds((prev) => [...prev, extraDoc.id])}
                    className="km-control inline-flex h-8 cursor-pointer items-center gap-1 border border-dashed px-2.5 text-[11.5px] font-medium"
                    style={{
                      borderRadius: "var(--km-radius-md)",
                      borderColor: "var(--km-border-strong)",
                      color: "var(--km-ink-secondary)",
                    }}
                  >
                    <KmIcon icon={Plus} size="xs" />
                    <span>{isZh ? "追加附件" : "Attach"}</span>
                  </button>
                ) : null}
              </div>

              <div className="flex items-end gap-2">
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={
                    isZh
                      ? "继续追问文档细节，例如：对比 Q3 与 Q4 资本开支变化…"
                      : "Ask a follow-up across attached files…"
                  }
                  className="min-w-0 flex-1 resize-none bg-transparent px-1 text-[14px] leading-[1.55] focus:outline-none"
                  style={{ color: "var(--km-ink)" }}
                />
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={isZh ? "选择本地文件" : "Upload file"}
                    onClick={() => {
                      if (extraDoc) setComposerFileIds((prev) => [...prev, extraDoc.id]);
                    }}
                    className="km-control inline-flex h-9 w-9 cursor-pointer items-center justify-center hover:opacity-80"
                    style={{
                      borderRadius: "var(--km-radius-btn)",
                      backgroundColor: "var(--km-bg-surface)",
                      color: "var(--km-ink-secondary)",
                    }}
                  >
                    <KmIcon icon={Paperclip} size="sm" />
                  </button>
                  <KmButton
                    variant="cta"
                    size="md"
                    disabled={!draft.trim()}
                    loading={sending}
                    aria-label={isZh ? "发送追问" : "Send message"}
                    onClick={handleSend}
                  >
                    {!sending ? <KmIcon icon={ArrowUp} size="sm" /> : null}
                  </KmButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Right Interactive Source Drawer (Live Synced to [1][2][3] Badges) */}
      {drawerOpen ? (
        <aside
          aria-label={isZh ? "原文引用溯源抽屉" : "Source Provenance Drawer"}
          className="km-drawer-in hidden w-[340px] shrink-0 flex-col border-l md:flex"
          style={{
            backgroundColor: "var(--km-bg-elevated)",
            borderColor: "var(--km-border)",
            boxShadow: "var(--km-shadow-drawer)",
          }}
        >
          <div
            className="flex h-13 items-center justify-between gap-2 border-b px-4"
            style={{ borderColor: "var(--km-border)" }}
          >
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--km-primary-text)" }}>
                <KmIcon icon={BookOpen} size="sm" />
              </span>
              <span className="text-[13.5px] font-semibold" style={{ color: "var(--km-ink)" }}>
                {isZh ? "原文引用溯源" : "Source Provenance"}
              </span>
              <KmBadge tone="success">{isZh ? "已核验" : "Verified"}</KmBadge>
            </div>
            <button
              type="button"
              aria-label={isZh ? "关闭溯源抽屉" : "Close source drawer"}
              onClick={() => setDrawerOpen(false)}
              className="km-control inline-flex h-7 w-7 cursor-pointer items-center justify-center hover:opacity-80"
              style={{
                borderRadius: "var(--km-radius-sm)",
                color: "var(--km-ink-muted)",
              }}
            >
              <KmIcon icon={X} size="xs" />
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 pb-24">
            {activeSource ? (
              <div
                className="flex items-center justify-between gap-2 border px-3 py-2 text-[12px]"
                style={{
                  borderRadius: "var(--km-radius-md)",
                  backgroundColor: "var(--km-bg-surface)",
                  borderColor: "var(--km-border)",
                }}
              >
                <div className="flex min-w-0 items-center gap-1.5">
                  <KmIcon icon={FileText} size="xs" />
                  <span className="truncate font-medium" style={{ color: "var(--km-ink)" }}>
                    {activeSource.docName[locale]}
                  </span>
                </div>
                <span
                  className="km-tabular shrink-0 font-mono text-[11px]"
                  style={{ color: "var(--km-primary-text)" }}
                >
                  {activeSource.page[locale]}
                </span>
              </div>
            ) : null}

            {/* Source Snippet Cards */}
            {activeThread.sources.map((src) => {
              const isSelected = src.idx === activeCiteIdx;
              return (
                <div
                  key={`${src.idx}-${isSelected ? pulseKey : 0}`}
                  className={`km-control space-y-2.5 border p-3.5 ${isSelected ? "km-cite-pulse" : ""}`}
                  style={{
                    borderRadius: "var(--km-radius-md)",
                    backgroundColor: isSelected ? "var(--km-bg-highlight)" : "var(--km-bg-canvas)",
                    borderColor: isSelected ? "var(--km-primary-border)" : "var(--km-border)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => openCitation(src.idx)}
                    className="flex w-full cursor-pointer items-start justify-between gap-2 text-left focus-visible:outline-none"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="km-tabular inline-flex h-5 min-w-[22px] items-center justify-center px-1.5 font-mono text-[10.5px] font-semibold"
                          style={{
                            borderRadius: "var(--km-radius-pill)",
                            backgroundColor: isSelected
                              ? "var(--km-primary)"
                              : "var(--km-primary-soft)",
                            color: isSelected ? "var(--km-primary-fg)" : "var(--km-primary-text)",
                          }}
                        >
                          [{src.idx}]
                        </span>
                        <span
                          className="truncate text-[12.5px] font-semibold"
                          style={{ color: "var(--km-ink)" }}
                        >
                          {src.docName[locale]}
                        </span>
                      </div>
                      <div className="text-[11.5px]" style={{ color: "var(--km-ink-muted)" }}>
                        {src.section[locale]} · {src.page[locale]}
                      </div>
                    </div>
                    <span
                      className="km-tabular shrink-0 font-mono text-[10.5px]"
                      style={{ color: "var(--km-success-ink)" }}
                    >
                      {src.confidence}
                    </span>
                  </button>

                  {/* Contextual Excerpt with Highlighted Quote */}
                  <p
                    className="text-[12.5px] leading-[1.68]"
                    style={{ color: "var(--km-ink-secondary)" }}
                  >
                    <span>{src.contextBefore[locale]} </span>
                    <mark
                      className="px-1 py-0.5 font-medium"
                      style={{
                        borderRadius: "4px",
                        backgroundColor: isSelected
                          ? "var(--km-bg-elevated)"
                          : "var(--km-primary-soft)",
                        color: "var(--km-ink)",
                      }}
                    >
                      {src.highlightQuote[locale]}
                    </mark>
                    <span> {src.contextAfter[locale]}</span>
                  </p>

                  <div className="flex items-center justify-between pt-0.5">
                    <span className="font-mono text-[10.5px]" style={{ color: "var(--km-ink-muted)" }}>
                      {src.ext}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(`src-${src.idx}`, src.highlightQuote[locale])}
                      className="km-control inline-flex cursor-pointer items-center gap-1 text-[11.5px] font-medium hover:opacity-80"
                      style={{ color: "var(--km-primary-text)" }}
                    >
                      <KmIcon icon={copiedId === `src-${src.idx}` ? Check : Copy} size="xs" />
                      <span>
                        {copiedId === `src-${src.idx}`
                          ? isZh
                            ? "已复制引文"
                            : "Copied"
                          : isZh
                            ? "复制原句"
                            : "Copy quote"}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      ) : null}
    </div>
  );
}
