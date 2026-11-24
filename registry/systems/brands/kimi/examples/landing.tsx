import {
  ArrowUp,
  BookOpen,
  FileSearch,
  Layers,
  Paperclip,
  Plus,
  Sparkles,
  Table2,
} from "lucide-react";
import * as React from "react";
import {
  KimiCrescentMark,
  KM_SAMPLE_DOCS,
  KmBadge,
  KmButton,
  KmCard,
  KmCitationBadge,
  KmFilePill,
  KmIcon,
} from "../primitives";

type ResearchMode = "longdoc" | "deep-research" | "academic" | "table-compare";

interface ModeChipSpec {
  id: ResearchMode;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  zh: string;
  en: string;
}

const MODE_CHIPS: ModeChipSpec[] = [
  { id: "longdoc", icon: FileSearch, zh: "长文解析", en: "Long-Doc Read" },
  { id: "deep-research", icon: Sparkles, zh: "深度研究", en: "Deep Research" },
  { id: "academic", icon: BookOpen, zh: "学术检索", en: "Academic" },
  { id: "table-compare", icon: Table2, zh: "表格对比", en: "Table Matrix" },
];

interface StarterTask {
  id: string;
  mode: ResearchMode;
  label: { zh: string; en: string };
  prompt: { zh: string; en: string };
  summaryLead: { zh: string; en: string };
  summaryHighlight: { zh: string; en: string };
  summaryTail: { zh: string; en: string };
  sources: Array<{
    idx: number;
    doc: { zh: string; en: string };
    page: string;
    excerpt: { zh: string; en: string };
  }>;
}

const STARTER_TASKS: StarterTask[] = [
  {
    id: "annual-rd",
    mode: "longdoc",
    label: { zh: "核对年报研发投入与季度现金流", en: "Cross-check R&D spend vs Q4 cash flow" },
    prompt: {
      zh: "结合已上传的年报与季度财务表，核对 2026 年研发费用占比变化及第四季度自由现金流表现，并逐句标注页码来源。",
      en: "Cross-check FY2026 R&D ratio and Q4 free cash flow across the uploaded annual report and spreadsheet with page citations.",
    },
    summaryLead: {
      zh: "跨文档核对显示，2026 年全年研发投入达 48.6 亿元、同比增长 ",
      en: "Cross-document verification shows FY2026 R&D reached RMB 4.86B, rising ",
    },
    summaryHighlight: {
      zh: "24.6%（占总营收 18.4%）",
      en: "24.6% YoY (18.4% of revenue)",
    },
    summaryTail: {
      zh: "；第四季度经营性现金流净额为 19.2 亿元，连续四个季度保持正向自由现金流且毛利率稳定在 61.3%。",
      en: ", while Q4 operating cash flow hit RMB 1.92B with four consecutive positive FCF quarters at 61.3% gross margin.",
    },
    sources: [
      {
        idx: 1,
        doc: { zh: "2026年度财报全文.pdf", en: "FY2026_Annual_Report.pdf" },
        page: "P.42 · 研发费用附注",
        excerpt: {
          zh: "报告期内公司研发费用总计 48.6 亿元，同比增长 24.6%，研发费用率由 16.1% 提升至 18.4%，重点投向长上下文稀疏推理引擎。",
          en: "Total R&D reached RMB 4.86B (+24.6% YoY), lifting the R&D ratio from 16.1% to 18.4%, focused on sparse long-context engines.",
        },
      },
      {
        idx: 2,
        doc: { zh: "分季度财报数据.xlsx", en: "Quarterly_Metrics.xlsx" },
        page: "Sheet 3 · B18:F18",
        excerpt: {
          zh: "Q4 经营性现金流净额 19.2 亿元，资本开支 6.1 亿元，季度自由现金流 +13.1 亿元，综合毛利率 61.3%。",
          en: "Q4 operating cash flow RMB 1.92B, CapEx RMB 0.61B, quarterly FCF +RMB 1.31B, blended gross margin 61.3%.",
        },
      },
    ],
  },
  {
    id: "arch-ttft",
    mode: "deep-research",
    label: { zh: "梳理 200 万字上下文延迟瓶颈", en: "Audit 2M-character latency bottlenecks" },
    prompt: {
      zh: "对照架构评审文档，总结 200 万字窗口下首字延迟与显存带宽的权衡方案。",
      en: "Summarize time-to-first-token and memory bandwidth trade-offs at 2M-character scale from the architecture doc.",
    },
    summaryLead: {
      zh: "架构评审指出，采用 ",
      en: "The architecture review confirms that pairing ",
    },
    summaryHighlight: {
      zh: "分块稀疏索引 + 跨节点 KV 缓存复用",
      en: "block-sparse indexing with cross-node KV reuse",
    },
    summaryTail: {
      zh: " 后，200 万字整册预填充首字延迟降至 1.74 秒，较全量密集注意力降低 68% HBM 读取量。",
      en: " brings 2M-character prefill TTFT down to 1.74s while cutting HBM reads by 68% compared with dense attention.",
    },
    sources: [
      {
        idx: 1,
        doc: { zh: "长上下文推理架构评审.md", en: "LongContext_Architecture.md" },
        page: "§4.2 · 延迟基准",
        excerpt: {
          zh: "在 200 万汉字输入规模下，分块稀疏路由将 Prefill 阶段 HBM 访存量降低 68%，P95 首字输出时间稳定在 1.74 秒。",
          en: "At 2M-character input scale, block-sparse routing cuts prefill HBM traffic by 68% with P95 TTFT steady at 1.74 seconds.",
        },
      },
      {
        idx: 2,
        doc: { zh: "多文档检索评测基准.pdf", en: "MultiDoc_Retrieval_Bench.pdf" },
        page: "P.19 · Table 4",
        excerpt: {
          zh: "跨 40 份 PDF 混合大海捞针评测中，页级引用召回率达 98.7%，未出现长距离注意力坍塌。",
          en: "Across 40 mixed PDFs in needle-in-a-haystack evaluation, page-level citation recall achieved 98.7% without decay.",
        },
      },
    ],
  },
  {
    id: "table-audit",
    mode: "table-compare",
    label: { zh: "抽取三份文档关键指标对照表", en: "Extract cross-document KPI matrix" },
    prompt: {
      zh: "把年报 PDF 与季度工作表中的关键增长指标对齐，列出差异项与对应出处。",
      en: "Align key growth metrics across the annual PDF and quarterly workbook, flagging variance with sources.",
    },
    summaryLead: {
      zh: "已对齐 14 项核心财务与效率指标，其中企业级 API 活跃调用量同比增长 ",
      en: "Aligned 14 core financial and latency KPIs; enterprise API volume grew ",
    },
    summaryHighlight: {
      zh: "192%，长文缓存命中成本下降 54%",
      en: "192% YoY while cached long-doc input cost fell 54%",
    },
    summaryTail: {
      zh: "，口径在年报附注与分季工作表中完全一致。",
      en: ", matching cleanly across both the annual footnotes and quarterly workbook.",
    },
    sources: [
      {
        idx: 1,
        doc: { zh: "分季度财报数据.xlsx", en: "Quarterly_Metrics.xlsx" },
        page: "Sheet 1 · D9",
        excerpt: {
          zh: "企业 API 年度总调用 Token 较去年增长 192%，其中超长上下文会话占比达到 47%。",
          en: "Enterprise API annual token volume rose 192% YoY, with ultra-long-context sessions making up 47%.",
        },
      },
      {
        idx: 2,
        doc: { zh: "2026年度财报全文.pdf", en: "FY2026_Annual_Report.pdf" },
        page: "P.88 · 算力成本分析",
        excerpt: {
          zh: "通过前缀上下文缓存策略，单次多文档复核平均输入成本较未缓存方案下降 54%。",
          en: "Prefix context caching lowered average multi-document review input cost by 54% versus uncached calls.",
        },
      },
    ],
  },
];

export default function KimiLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const [viewLang, setViewLang] = React.useState<"zh" | "en">(locale);
  const [attachedIds, setAttachedIds] = React.useState<string[]>([
    "annual-report",
    "financial-sheet",
    "arch-review",
  ]);
  const [activeMode, setActiveMode] = React.useState<ResearchMode>("longdoc");
  const [prompt, setPrompt] = React.useState("");
  const [result, setResult] = React.useState<StarterTask | null>(null);
  const [selectedSourceIdx, setSelectedSourceIdx] = React.useState<number>(1);
  const [submitting, setSubmitting] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    setViewLang(locale);
  }, [locale]);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const isZh = viewLang === "zh";
  const attachedDocs = KM_SAMPLE_DOCS.filter((d) => attachedIds.includes(d.id));
  const availableExtraDocs = KM_SAMPLE_DOCS.filter((d) => !attachedIds.includes(d.id));
  const totalChars = attachedDocs.reduce((sum, d) => sum + d.chars, 0);
  const usagePct = Math.min(100, Math.round((totalChars / 2000000) * 100));

  const handleSubmit = (task?: StarterTask) => {
    const base = task ?? STARTER_TASKS[0];
    const queryText = task ? task.prompt[viewLang] : prompt.trim() || base.prompt[viewLang];
    if (task) {
      setPrompt(queryText);
      setActiveMode(task.mode);
    }

    const nextResult: StarterTask = task
      ? task
      : {
          ...base,
          id: `custom-${Date.now()}`,
          prompt: { zh: queryText, en: queryText },
          summaryLead: {
            zh: `已基于当前挂载的 ${attachedDocs.length} 份文档（共 ${(totalChars / 10000).toFixed(1)} 万字）完成解析：针对「${queryText}」，核心结论指向 `,
            en: `Synthesized across ${attachedDocs.length} attached documents (${(totalChars / 1000).toFixed(0)}k chars): for "${queryText}", evidence points to `,
          },
          summaryHighlight: base.summaryHighlight,
          summaryTail: base.summaryTail,
        };

    setSubmitting(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setResult(nextResult);
      setSelectedSourceIdx(1);
      setSubmitting(false);
    }, 420);
  };

  const activeExcerpt =
    result?.sources.find((s) => s.idx === selectedSourceIdx) ?? result?.sources[0];

  return (
    <div
      className="km-paper-canvas min-h-full"
      style={{
        color: "var(--km-ink)",
        fontFamily: "var(--km-font-sans)",
      }}
    >
      {/* Top Minimal Paper Navigation */}
      <header
        className="border-b px-4 py-3.5 sm:px-8"
        style={{ borderColor: "var(--km-border-subtle)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span style={{ color: "var(--km-ink)" }}>
              <KimiCrescentMark className="h-6 w-6" />
            </span>
            <span
              className="text-[18px] font-semibold tracking-[-0.025em]"
              style={{ fontFamily: "var(--km-font-display)", color: "var(--km-ink)" }}
            >
              Kimi
            </span>
            <KmBadge tone="brand" className="hidden sm:inline-flex">
              {isZh ? "200 万字无损上下文" : "2M-Char Context"}
            </KmBadge>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className="inline-flex items-center p-0.5 text-[12px]"
              style={{
                borderRadius: "var(--km-radius-btn)",
                border: "1px solid var(--km-border)",
                backgroundColor: "var(--km-bg-surface)",
              }}
            >
              {(["zh", "en"] as const).map((lang) => {
                const selected = viewLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setViewLang(lang)}
                    className="km-control cursor-pointer px-2.5 py-1 font-medium"
                    style={{
                      borderRadius: "var(--km-radius-sm)",
                      backgroundColor: selected ? "var(--km-bg-elevated)" : "transparent",
                      color: selected ? "var(--km-ink)" : "var(--km-ink-muted)",
                      boxShadow: selected ? "var(--km-shadow-card)" : "none",
                    }}
                  >
                    {lang === "zh" ? "中文" : "EN"}
                  </button>
                );
              })}
            </div>
            <KmButton variant="cta" size="sm">
              {isZh ? "开始使用" : "Get Started"}
            </KmButton>
          </div>
        </div>
      </header>

      {/* Main Centered Long-Context Entry Stage */}
      <section className="px-4 pt-12 pb-12 sm:px-8 sm:pt-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div
            className="mb-4 inline-flex items-center gap-2 border px-3 py-1 text-[12.5px]"
            style={{
              borderRadius: "var(--km-radius-pill)",
              backgroundColor: "var(--km-bg-elevated)",
              borderColor: "var(--km-border)",
              color: "var(--km-ink-secondary)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--km-primary)" }}
            />
            <span>
              {isZh
                ? "单次支持 50 份长文档联合精读 · 回答逐句附带原文页码"
                : "Read up to 50 documents together · Page-anchored citations on every claim"}
            </span>
          </div>

          <h1
            className="mb-3 text-[28px] font-semibold tracking-[-0.025em] sm:text-[40px]"
            style={{
              fontFamily: "var(--km-font-display)",
              color: "var(--km-ink)",
              lineHeight: 1.22,
            }}
          >
            {isZh ? "200 万字无损上下文，逐句溯源" : "2M-Character Reading. Every Claim Cited."}
          </h1>

          <p
            className="mb-8 max-w-xl text-[14.5px] leading-[1.68]"
            style={{ color: "var(--km-ink-secondary)" }}
          >
            {isZh
              ? "拖入年报 PDF、财报表格或技术长文，直接提炼跨文档结论并一键定位原文页码。"
              : "Drop annual PDFs, spreadsheets, or technical specs to synthesize cross-file findings with exact page links."}
          </p>

          {/* Signature Floating Pure White #ffffff 20px Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="km-composer-ring w-full text-left"
            style={{
              borderRadius: "var(--km-radius-composer)",
              backgroundColor: "var(--km-bg-elevated)",
              border: "1px solid var(--km-border)",
              boxShadow: "var(--km-shadow-composer)",
            }}
          >
            {/* Interactive File-Attachment Pill Tray */}
            <div
              className="flex flex-wrap items-center gap-2 border-b px-4 py-3"
              style={{ borderColor: "var(--km-border-subtle)" }}
            >
              {attachedDocs.map((doc) => (
                <KmFilePill
                  key={doc.id}
                  name={doc.name[viewLang]}
                  ext={doc.ext}
                  meta={doc.pagesOrRows[viewLang]}
                  removable
                  removeLabel={isZh ? `移除 ${doc.name.zh}` : `Remove ${doc.name.en}`}
                  onRemove={() => setAttachedIds((prev) => prev.filter((id) => id !== doc.id))}
                />
              ))}

              {availableExtraDocs.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setAttachedIds((prev) => [...prev, availableExtraDocs[0].id])}
                  className="km-control inline-flex h-[42px] cursor-pointer items-center gap-1.5 border border-dashed px-3 text-[12px] font-medium hover:opacity-85"
                  style={{
                    borderRadius: "var(--km-radius-md)",
                    borderColor: "var(--km-border-strong)",
                    color: "var(--km-ink-secondary)",
                    backgroundColor: "transparent",
                  }}
                >
                  <KmIcon icon={Plus} size="xs" />
                  <span>
                    {isZh
                      ? `追加 ${availableExtraDocs[0].name.zh.split(".")[0]}`
                      : `Add ${availableExtraDocs[0].ext}`}
                  </span>
                </button>
              ) : null}

              <div
                className="km-tabular ml-auto hidden items-center gap-1.5 font-mono text-[11px] sm:flex"
                style={{ color: "var(--km-ink-muted)" }}
              >
                <span>
                  {isZh
                    ? `${(totalChars / 10000).toFixed(1)}万 / 200万字 (${usagePct}%)`
                    : `${(totalChars / 1000).toFixed(0)}k / 2M (${usagePct}%)`}
                </span>
              </div>
            </div>

            {/* Query Input Body */}
            <div className="px-4 pt-3.5 pb-3">
              <textarea
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder={
                  isZh
                    ? "针对已挂载的 3 份文档提问，或粘贴任意长链接与研究问题…"
                    : "Ask across your attached files, or paste a long report URL…"
                }
                className="w-full resize-none bg-transparent text-[15px] leading-[1.6] focus:outline-none"
                style={{ color: "var(--km-ink)" }}
              />

              {/* Mode Chips + Stark Monochrome 10px CTA */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {MODE_CHIPS.map((chip) => {
                    const active = activeMode === chip.id;
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveMode(chip.id)}
                        className="km-control inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-[12.5px] font-medium"
                        style={{
                          borderRadius: "var(--km-radius-pill)",
                          backgroundColor: active
                            ? "var(--km-primary-soft)"
                            : "var(--km-bg-surface)",
                          border: `1px solid ${active ? "var(--km-primary-border)" : "var(--km-border)"}`,
                          color: active ? "var(--km-primary-text)" : "var(--km-ink-secondary)",
                        }}
                      >
                        <KmIcon icon={chip.icon} size="xs" />
                        <span>{isZh ? chip.zh : chip.en}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={isZh ? "上传更多文档" : "Attach document"}
                    onClick={() => {
                      if (availableExtraDocs.length > 0) {
                        setAttachedIds((prev) => [...prev, availableExtraDocs[0].id]);
                      }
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
                  <KmButton type="submit" variant="cta" size="md" loading={submitting}>
                    <span>{isZh ? "发送" : "Ask"}</span>
                    {!submitting ? <KmIcon icon={ArrowUp} size="xs" /> : null}
                  </KmButton>
                </div>
              </div>
            </div>
          </form>

          {/* Starter Task Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {STARTER_TASKS.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => handleSubmit(task)}
                className="km-control cursor-pointer px-3.5 py-1.5 text-[12.5px] hover:opacity-85"
                style={{
                  borderRadius: "var(--km-radius-pill)",
                  backgroundColor: "var(--km-bg-elevated)",
                  border: "1px solid var(--km-border)",
                  color: "var(--km-ink-secondary)",
                }}
              >
                {task.label[viewLang]}
              </button>
            ))}
          </div>

          {/* Instant Citation-Backed Answer Preview */}
          {result ? (
            <div
              className="km-msg-in mt-7 w-full space-y-3.5 border p-5 text-left"
              style={{
                borderRadius: "var(--km-radius-lg)",
                backgroundColor: "var(--km-bg-elevated)",
                borderColor: "var(--km-border)",
                boxShadow: "var(--km-shadow-card)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[13.5px] font-semibold" style={{ color: "var(--km-ink)" }}>
                  {result.prompt[viewLang]}
                </span>
                <KmBadge tone="brand">
                  {isZh ? `已核验 ${result.sources.length} 处原文` : `${result.sources.length} sources verified`}
                </KmBadge>
              </div>

              <p className="text-[14.5px] leading-[1.74]" style={{ color: "var(--km-ink-body)" }}>
                {result.summaryLead[viewLang]}
                <strong className="font-semibold" style={{ color: "var(--km-ink)" }}>
                  {result.summaryHighlight[viewLang]}
                </strong>
                <KmCitationBadge
                  index={1}
                  active={selectedSourceIdx === 1}
                  label={isZh ? "查看来源 1" : "Inspect source 1"}
                  onClick={() => setSelectedSourceIdx(1)}
                />
                {result.summaryTail[viewLang]}
                {result.sources[1] ? (
                  <KmCitationBadge
                    index={2}
                    active={selectedSourceIdx === 2}
                    label={isZh ? "查看来源 2" : "Inspect source 2"}
                    onClick={() => setSelectedSourceIdx(2)}
                  />
                ) : null}
              </p>

              {activeExcerpt ? (
                <div
                  key={`${result.id}-${activeExcerpt.idx}`}
                  className="km-cite-pulse space-y-1 border p-3.5"
                  style={{
                    borderRadius: "var(--km-radius-md)",
                    backgroundColor: "var(--km-bg-highlight)",
                    borderColor: "var(--km-primary-border)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span className="font-medium" style={{ color: "var(--km-primary-text)" }}>
                      [{activeExcerpt.idx}] {activeExcerpt.doc[viewLang]}
                    </span>
                    <span
                      className="km-tabular font-mono text-[11px]"
                      style={{ color: "var(--km-ink-muted)" }}
                    >
                      {activeExcerpt.page}
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.62]" style={{ color: "var(--km-ink-body)" }}>
                    {activeExcerpt.excerpt[viewLang]}
                  </p>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {/* Quiet Editorial Capability Cards */}
      <section
        className="border-t px-4 pt-10 pb-24 sm:px-8"
        style={{ borderColor: "var(--km-border)" }}
      >
        <div className="mx-auto max-w-5xl space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                className="text-[19px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--km-font-display)", color: "var(--km-ink)" }}
              >
                {isZh ? "为长文深读与多源核验而建" : "Built for Deep Multi-Document Reading"}
              </h2>
              <p className="mt-1 text-[13.5px]" style={{ color: "var(--km-ink-muted)" }}>
                {isZh
                  ? "摒弃多余界面噪音，把注意力留给文档正文、数据对比与原文出处"
                  : "Quiet warm-paper surfaces engineered to keep focus on prose, figures, and provenance"}
              </p>
            </div>
            <KmBadge tone="neutral">PDF · XLSX · DOCX · Markdown</KmBadge>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Layers,
                metric: "2,000,000",
                unit: isZh ? "汉字单次输入" : "chars / session",
                title: isZh ? "无损整册精读" : "Lossless Full-Corpus Ingestion",
                desc: isZh
                  ? "无需手动切片或二次摘要，直接吞吐完整财报、招股书与长篇学术论文，保持跨章节逻辑连贯。"
                  : "Ingest complete annual reports, filings, and papers without manual chunking or broken cross-chapter logic.",
              },
              {
                icon: BookOpen,
                metric: "100%",
                unit: isZh ? "页码句级定位" : "page-anchored",
                title: isZh ? "交互式原文溯源" : "Interactive Source Drawer",
                desc: isZh
                  ? "每个关键数字与论断均附 Kimi 蓝上标角标，一键展开对应页码与高亮摘录，告别盲信幻觉。"
                  : "Every figure and claim carries a clickable Kimi Blue footnote opening exact page excerpts side by side.",
              },
              {
                icon: Table2,
                metric: "50+",
                unit: isZh ? "混合文件同窗" : "mixed files",
                title: isZh ? "多文档交叉比对" : "Cross-File Synthesis Matrix",
                desc: isZh
                  ? "同时挂载 PDF、Excel 与 Markdown 评审稿，自动对齐口径差异并导出结构化研究简报。"
                  : "Mount PDFs, Excel sheets, and Markdown specs simultaneously to align metrics and export clean briefs.",
              },
            ].map((card) => (
              <KmCard key={card.metric} elevated className="flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center"
                      style={{
                        borderRadius: "var(--km-radius-sm)",
                        backgroundColor: "var(--km-bg-surface)",
                        color: "var(--km-ink)",
                      }}
                    >
                      <KmIcon icon={card.icon} size="sm" />
                    </span>
                    <span
                      className="km-tabular font-mono text-[11.5px]"
                      style={{ color: "var(--km-primary-text)" }}
                    >
                      {card.metric} · {card.unit}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-semibold" style={{ color: "var(--km-ink)" }}>
                    {card.title}
                  </h3>
                  <p className="text-[13px] leading-[1.65]" style={{ color: "var(--km-ink-secondary)" }}>
                    {card.desc}
                  </p>
                </div>
              </KmCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
