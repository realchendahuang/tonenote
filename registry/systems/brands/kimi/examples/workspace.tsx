import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileSearch,
  FileText,
  Layers,
  ShieldCheck,
  Table2,
} from "lucide-react";
import * as React from "react";
import {
  KimiCrescentMark,
  KmBadge,
  KmButton,
  KmCard,
  KmCitationBadge,
  KmIcon,
} from "../primitives";

type WorkspaceTab = "review" | "matrix" | "audit";

interface CorpusFile {
  id: string;
  name: { zh: string; en: string };
  ext: "PDF" | "XLSX" | "MD" | "DOCX";
  pages: { zh: string; en: string };
  chars: number;
  tag: { zh: string; en: string };
}

interface CitationRecord {
  idx: number;
  fileId: string;
  doc: { zh: string; en: string };
  page: string;
  claim: { zh: string; en: string };
  quote: { zh: string; en: string };
  defaultVerified: boolean;
}

interface MatrixRow {
  id: string;
  metric: { zh: string; en: string };
  annualVal: string;
  sheetVal: string;
  status: "aligned" | "review";
  citeIdx: number;
  fileId: string;
}

const CORPUS_FILES: CorpusFile[] = [
  {
    id: "annual-report",
    name: { zh: "2026年度财报全文.pdf", en: "FY2026_Annual_Report.pdf" },
    ext: "PDF",
    pages: { zh: "148页", en: "148 pp" },
    chars: 486000,
    tag: { zh: "主报告", en: "Primary" },
  },
  {
    id: "financial-sheet",
    name: { zh: "分季度财报数据.xlsx", en: "Quarterly_Metrics.xlsx" },
    ext: "XLSX",
    pages: { zh: "12表", en: "12 sheets" },
    chars: 218000,
    tag: { zh: "财务明细", en: "Financials" },
  },
  {
    id: "arch-review",
    name: { zh: "长上下文推理架构评审.md", en: "LongContext_Architecture.md" },
    ext: "MD",
    pages: { zh: "4.2万字", en: "42.6k ch" },
    chars: 42600,
    tag: { zh: "工程评审", en: "Engineering" },
  },
  {
    id: "benchmark-paper",
    name: { zh: "多文档检索评测基准.pdf", en: "MultiDoc_Retrieval_Bench.pdf" },
    ext: "PDF",
    pages: { zh: "64页", en: "64 pp" },
    chars: 312000,
    tag: { zh: "学术评测", en: "Benchmark" },
  },
  {
    id: "capex-survey",
    name: { zh: "行业算力资本开支调研.docx", en: "AI_Infra_CapEx_Survey.docx" },
    ext: "DOCX",
    pages: { zh: "86页", en: "86 pp" },
    chars: 364000,
    tag: { zh: "行业对照", en: "Industry" },
  },
];

const CITATION_RECORDS: CitationRecord[] = [
  {
    idx: 1,
    fileId: "annual-report",
    doc: { zh: "2026年度财报全文.pdf", en: "FY2026_Annual_Report.pdf" },
    page: "P.42 · 研发附注",
    claim: {
      zh: "2026 全年研发费用 48.6 亿元，同比 +24.6%，占营收 18.4%",
      en: "FY2026 R&D reached RMB 4.86B (+24.6% YoY, 18.4% of revenue)",
    },
    quote: {
      zh: "本年度研发费用投入人民币 48.6 亿元，同比增长 24.6%，占总营业收入 18.4%，重点用于长上下文稀疏注意力引擎。",
      en: "Annual R&D totaled RMB 4.86B (+24.6% YoY, 18.4% of revenue), dedicated to sparse long-context attention engines.",
    },
    defaultVerified: true,
  },
  {
    idx: 2,
    fileId: "financial-sheet",
    doc: { zh: "分季度财报数据.xlsx", en: "Quarterly_Metrics.xlsx" },
    page: "Sheet 3 · B18:F18",
    claim: {
      zh: "Q4 经营性现金流 19.2 亿元，综合毛利率稳定在 61.3%",
      en: "Q4 operating cash flow RMB 1.92B with 61.3% blended gross margin",
    },
    quote: {
      zh: "Q4 经营性现金流净额 19.2 亿元，资本开支 6.1 亿元，综合毛利率 61.3%，连续四季保持正向自由现金流。",
      en: "Q4 operating cash flow RMB 1.92B, CapEx RMB 0.61B, gross margin 61.3%, marking four consecutive positive FCF quarters.",
    },
    defaultVerified: true,
  },
  {
    idx: 3,
    fileId: "arch-review",
    doc: { zh: "长上下文推理架构评审.md", en: "LongContext_Architecture.md" },
    page: "§4.2 · 延迟基准",
    claim: {
      zh: "200 万字前缀缓存使首字延迟降至 1.74 秒、单位输入成本下降 54%",
      en: "2M-char prefix caching reduces TTFT to 1.74s and input cost by 54%",
    },
    quote: {
      zh: "稀疏块索引配合分片 KV 缓存复用后，200 万汉字追问 P95 首字延迟稳定在 1.74 秒，输入推理成本较基线下降 54%。",
      en: "Block-sparse indexing with sharded KV reuse holds 2M-char follow-up P95 TTFT at 1.74s and cuts input cost by 54%.",
    },
    defaultVerified: true,
  },
  {
    idx: 4,
    fileId: "benchmark-paper",
    doc: { zh: "多文档检索评测基准.pdf", en: "MultiDoc_Retrieval_Bench.pdf" },
    page: "P.19 · Table 4",
    claim: {
      zh: "跨 40 份混合 PDF 的页级引用召回率达 98.7%，表格跨页错误率 <0.9%",
      en: "Page-level citation recall hits 98.7% across 40 PDFs (<0.9% table error)",
    },
    quote: {
      zh: "在 40 份混合长文档测试集中，系统实现 98.7% 页级引用召回率，跨页合并表格错误率控制在 0.9% 以下。",
      en: "On the 40-file long-doc benchmark, page-level citation recall reached 98.7% with cross-page table errors under 0.9%.",
    },
    defaultVerified: false,
  },
  {
    idx: 5,
    fileId: "capex-survey",
    doc: { zh: "行业算力资本开支调研.docx", en: "AI_Infra_CapEx_Survey.docx" },
    page: "P.31 · §2.4",
    claim: {
      zh: "同业头部云厂商长上下文推理单位成本同比降幅中位数为 38%",
      en: "Peer median YoY long-context inference unit-cost reduction sits at 38%",
    },
    quote: {
      zh: "抽样 12 家头部模型服务商，2026 年度长上下文推理单百万 Token 成本同比降幅中位数为 38%。",
      en: "Across 12 sampled model providers, median YoY cost reduction per million long-context tokens was 38%.",
    },
    defaultVerified: false,
  },
];

const MATRIX_ROWS: MatrixRow[] = [
  {
    id: "m1",
    metric: { zh: "研发费用占总营收比重", en: "R&D Share of Revenue" },
    annualVal: "18.4% (¥48.6亿)",
    sheetVal: "18.4% (+2.3pp YoY)",
    status: "aligned",
    citeIdx: 1,
    fileId: "annual-report",
  },
  {
    id: "m2",
    metric: { zh: "第四季度综合毛利率", en: "Q4 Blended Gross Margin" },
    annualVal: "61.3%",
    sheetVal: "61.3% (FCF ¥13.1亿)",
    status: "aligned",
    citeIdx: 2,
    fileId: "financial-sheet",
  },
  {
    id: "m3",
    metric: { zh: "200 万字追问首字延迟", en: "2M-Char Follow-Up TTFT" },
    annualVal: "< 2.0s 目标",
    sheetVal: "1.74s (P95 实测)",
    status: "aligned",
    citeIdx: 3,
    fileId: "arch-review",
  },
  {
    id: "m4",
    metric: { zh: "40 份混合 PDF 页级召回", en: "40-PDF Page Citation Recall" },
    annualVal: "98.7%",
    sheetVal: "扫描附注待增强",
    status: "review",
    citeIdx: 4,
    fileId: "benchmark-paper",
  },
  {
    id: "m5",
    metric: { zh: "单位输入推理成本降幅", en: "Unit Input Cost Drop" },
    annualVal: "-54% (本司)",
    sheetVal: "-38% (行业中位数)",
    status: "aligned",
    citeIdx: 5,
    fileId: "capex-survey",
  },
];

export default function KimiResearchWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedFileIds, setSelectedFileIds] = React.useState<string[]>([
    "annual-report",
    "financial-sheet",
    "arch-review",
    "benchmark-paper",
  ]);
  const [activeTab, setActiveTab] = React.useState<WorkspaceTab>("review");
  const [activeCiteIdx, setActiveCiteIdx] = React.useState<number>(1);
  const [verifiedMap, setVerifiedMap] = React.useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    for (const c of CITATION_RECORDS) initial[c.idx] = c.defaultVerified;
    return initial;
  });
  const [showBriefPreview, setShowBriefPreview] = React.useState(false);
  const [copiedBrief, setCopiedBrief] = React.useState(false);

  const toggleFile = (id: string) => {
    setSelectedFileIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const activeFiles = CORPUS_FILES.filter((f) => selectedFileIds.includes(f.id));
  const totalChars = activeFiles.reduce((acc, f) => acc + f.chars, 0);
  const budgetPct = Math.min(100, Math.round((totalChars / 2000000) * 100));
  const activeCitations = CITATION_RECORDS.filter((c) => selectedFileIds.includes(c.fileId));
  const focusedCite =
    activeCitations.find((c) => c.idx === activeCiteIdx) ?? activeCitations[0] ?? CITATION_RECORDS[0];
  const verifiedCount = activeCitations.filter((c) => verifiedMap[c.idx]).length;

  const briefPlainText = isZh
    ? [
        "【Kimi 多文档研究简报 · 2026 长上下文与盈利质量交叉分析】",
        `纳入语料：${activeFiles.map((f) => f.name.zh).join("、")}（合计 ${(totalChars / 10000).toFixed(1)} 万字）`,
        "核心结论：",
        ...activeCitations.map((c) => `[${c.idx}] ${c.claim.zh}（来源：${c.doc.zh} ${c.page}）`),
      ].join("\n")
    : [
        "[Kimi Multi-Document Research Brief — FY2026 Long-Context & Margin Synthesis]",
        `Corpus: ${activeFiles.map((f) => f.name.en).join(", ")} (${(totalChars / 1000).toFixed(0)}k chars)`,
        "Key Findings:",
        ...activeCitations.map((c) => `[${c.idx}] ${c.claim.en} (Source: ${c.doc.en} ${c.page})`),
      ].join("\n");

  const handleCopyBrief = () => {
    navigator.clipboard?.writeText(briefPlainText).catch(() => {});
    setCopiedBrief(true);
    window.setTimeout(() => setCopiedBrief(false), 1600);
  };

  return (
    <div
      className="km-paper-canvas flex min-h-[700px] flex-col"
      style={{
        color: "var(--km-ink)",
        fontFamily: "var(--km-font-sans)",
      }}
    >
      {/* Workspace Header */}
      <header
        className="border-b px-4 py-3 sm:px-6"
        style={{
          backgroundColor: "var(--km-bg-elevated)",
          borderColor: "var(--km-border)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <KimiCrescentMark className="h-5 w-5" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  className="truncate text-[15px] font-semibold tracking-[-0.015em]"
                  style={{ fontFamily: "var(--km-font-display)", color: "var(--km-ink)" }}
                >
                  {isZh ? "深度研究 · 多文档综合工作台" : "Deep Research · Multi-Doc Synthesis"}
                </h1>
                <KmBadge tone="brand">
                  {isZh ? `${activeFiles.length} 份语料生效中` : `${activeFiles.length} active docs`}
                </KmBadge>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <KmButton
              variant="outline"
              size="sm"
              onClick={() => setShowBriefPreview((v) => !v)}
            >
              <KmIcon icon={FileText} size="xs" />
              <span>
                {showBriefPreview
                  ? isZh
                    ? "收起简报"
                    : "Hide Brief"
                  : isZh
                    ? "预览研究简报"
                    : "Preview Brief"}
              </span>
            </KmButton>
            <KmButton variant="cta" size="sm" onClick={handleCopyBrief}>
              <KmIcon icon={copiedBrief ? Check : Download} size="xs" />
              <span>
                {copiedBrief
                  ? isZh
                    ? "简报已复制"
                    : "Brief Copied"
                  : isZh
                    ? "导出研究简报"
                    : "Export Brief"}
              </span>
            </KmButton>
          </div>
        </div>
      </header>

      {/* Main Split Research Workbench */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* Left Corpus Panel & 2M-Character Context Budget Meter */}
        <aside
          className="w-full shrink-0 border-b p-4 lg:w-[296px] lg:border-r lg:border-b-0"
          style={{
            backgroundColor: "var(--km-bg-sidebar)",
            borderColor: "var(--km-border)",
          }}
        >
          {/* 200万字 Context Budget Meter */}
          <div
            className="mb-4 space-y-2 border p-3.5"
            style={{
              borderRadius: "var(--km-radius-md)",
              backgroundColor: "var(--km-bg-elevated)",
              borderColor: "var(--km-border)",
            }}
          >
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium" style={{ color: "var(--km-ink)" }}>
                {isZh ? "200 万字上下文预算" : "2M-Char Context Budget"}
              </span>
              <span
                className="km-tabular font-mono font-semibold"
                style={{
                  color: budgetPct > 80 ? "var(--km-warning-ink)" : "var(--km-primary-text)",
                }}
              >
                {budgetPct}%
              </span>
            </div>
            <div
              className="h-2 w-full overflow-hidden"
              style={{
                borderRadius: "var(--km-radius-pill)",
                backgroundColor: "var(--km-bg-subtle)",
              }}
            >
              <div
                className="h-full transition-all duration-200"
                style={{
                  width: `${budgetPct}%`,
                  borderRadius: "var(--km-radius-pill)",
                  backgroundColor: budgetPct > 80 ? "var(--km-warning)" : "var(--km-primary)",
                }}
              />
            </div>
            <div
              className="km-tabular flex items-center justify-between font-mono text-[11px]"
              style={{ color: "var(--km-ink-muted)" }}
            >
              <span>
                {isZh
                  ? `已纳入 ${(totalChars / 10000).toFixed(1)} 万字`
                  : `${(totalChars / 1000).toFixed(0)}k chars active`}
              </span>
              <span>{isZh ? "上限 200 万字" : "2,000k max"}</span>
            </div>
          </div>

          <div className="mb-2.5 flex items-center justify-between px-0.5">
            <span className="text-[12px] font-semibold" style={{ color: "var(--km-ink-secondary)" }}>
              {isZh ? "知识语料库（勾选参与综合）" : "Knowledge Corpus"}
            </span>
            <button
              type="button"
              onClick={() => setSelectedFileIds(CORPUS_FILES.map((f) => f.id))}
              className="cursor-pointer text-[11.5px] font-medium hover:opacity-80"
              style={{ color: "var(--km-primary-text)" }}
            >
              {isZh ? "全选" : "Select all"}
            </button>
          </div>

          <div className="space-y-2">
            {CORPUS_FILES.map((file) => {
              const checked = selectedFileIds.includes(file.id);
              return (
                <button
                  key={file.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleFile(file.id)}
                  className="km-control flex w-full cursor-pointer items-start gap-2.5 border p-2.5 text-left"
                  style={{
                    borderRadius: "var(--km-radius-md)",
                    backgroundColor: checked ? "var(--km-bg-elevated)" : "transparent",
                    borderColor: checked ? "var(--km-border-strong)" : "var(--km-border)",
                    opacity: checked ? 1 : 0.72,
                  }}
                >
                  <span
                    className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border"
                    style={{
                      borderRadius: "5px",
                      backgroundColor: checked ? "var(--km-primary)" : "var(--km-bg-elevated)",
                      borderColor: checked ? "var(--km-primary)" : "var(--km-border-strong)",
                      color: "var(--km-primary-fg)",
                    }}
                  >
                    {checked ? <KmIcon icon={Check} size="xs" /> : null}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div
                      className="truncate text-[12.5px] font-medium"
                      style={{ color: "var(--km-ink)" }}
                    >
                      {file.name[locale]}
                    </div>
                    <div
                      className="km-tabular mt-0.5 flex items-center gap-1.5 font-mono text-[10.5px]"
                      style={{ color: "var(--km-ink-muted)" }}
                    >
                      <span>{file.ext}</span>
                      <span>·</span>
                      <span>{file.pages[locale]}</span>
                      <span>·</span>
                      <span>{file.tag[locale]}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Synthesis & Verification Pane */}
        <main className="min-w-0 flex-1 overflow-y-auto px-4 pt-5 pb-24 sm:px-7">
          <div className="mx-auto max-w-4xl space-y-5">
            {/* Exportable Research Brief Drawer Card */}
            {showBriefPreview ? (
              <KmCard elevated className="km-msg-in space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <KmIcon icon={Layers} size="sm" />
                    <span className="text-[13.5px] font-semibold" style={{ color: "var(--km-ink)" }}>
                      {isZh ? "可导出研究简报正文" : "Exportable Research Brief"}
                    </span>
                  </div>
                  <KmButton variant="soft" size="sm" onClick={handleCopyBrief}>
                    <KmIcon icon={copiedBrief ? Check : Copy} size="xs" />
                    <span>{copiedBrief ? (isZh ? "已复制" : "Copied") : isZh ? "复制全文" : "Copy text"}</span>
                  </KmButton>
                </div>
                <pre
                  className="overflow-x-auto border p-3.5 text-[12.5px] leading-[1.68] whitespace-pre-wrap"
                  style={{
                    borderRadius: "var(--km-radius-md)",
                    backgroundColor: "var(--km-bg-code)",
                    borderColor: "var(--km-border)",
                    color: "var(--km-ink-body)",
                    fontFamily: "var(--km-font-sans)",
                  }}
                >
                  {briefPlainText}
                </pre>
              </KmCard>
            ) : null}

            {/* Synthesis Outline Tabs */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b pb-3"
              style={{ borderColor: "var(--km-border)" }}
            >
              <nav className="flex flex-wrap items-center gap-1.5" aria-label="Research views">
                {(
                  [
                    { id: "review", icon: BookOpen, zh: "文献综述", en: "Literature Review" },
                    { id: "matrix", icon: Table2, zh: "关键数据对照", en: "Data Matrix" },
                    { id: "audit", icon: ShieldCheck, zh: "引用溯源", en: "Citation Audit" },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className="km-control inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium"
                      style={{
                        borderRadius: "var(--km-radius-btn)",
                        backgroundColor: active ? "var(--km-primary-soft)" : "transparent",
                        border: `1px solid ${active ? "var(--km-primary-border)" : "transparent"}`,
                        color: active ? "var(--km-primary-text)" : "var(--km-ink-secondary)",
                      }}
                    >
                      <KmIcon icon={tab.icon} size="xs" />
                      <span>{isZh ? tab.zh : tab.en}</span>
                    </button>
                  );
                })}
              </nav>

              <KmBadge tone={verifiedCount === activeCitations.length ? "success" : "neutral"}>
                <KmIcon icon={CheckCircle2} size="xs" />
                <span className="km-tabular">
                  {isZh
                    ? `引用复核 ${verifiedCount}/${activeCitations.length}`
                    : `${verifiedCount}/${activeCitations.length} verified`}
                </span>
              </KmBadge>
            </div>

            {/* Tab 1: Literature Review / Structured Synthesis */}
            {activeTab === "review" ? (
              <div className="space-y-4">
                <KmCard elevated className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2
                      className="text-[17px] font-semibold tracking-[-0.015em]"
                      style={{ fontFamily: "var(--km-font-display)", color: "var(--km-ink)" }}
                    >
                      {isZh
                        ? "跨文档综合综述：研发投入、缓存效率与毛利稳健性"
                        : "Cross-Document Synthesis: R&D Intensity, Caching & Margin Durability"}
                    </h2>
                    <KmBadge tone="neutral">
                      <KmIcon icon={FileSearch} size="xs" />
                      <span>{isZh ? "点击角标即时核验" : "Click badges to inspect"}</span>
                    </KmBadge>
                  </div>

                  <div
                    className="space-y-3 text-[14.5px] leading-[1.76]"
                    style={{ color: "var(--km-ink-body)" }}
                  >
                    <p>
                      {isZh ? (
                        <>
                          <strong className="font-semibold" style={{ color: "var(--km-ink)" }}>
                            一、高强度研发与正向现金流并行：
                          </strong>
                          2026 财年研发总支出增至 48.6 亿元（占总营收 18.4%，同比 +24.6%）
                          <KmCitationBadge
                            index={1}
                            active={focusedCite.idx === 1}
                            onClick={() => setActiveCiteIdx(1)}
                          />
                          ，但并未导致主营现金流承压——第四季度经营性现金流净额达 19.2
                          亿元，综合毛利率稳定维持在 61.3%
                          <KmCitationBadge
                            index={2}
                            active={focusedCite.idx === 2}
                            onClick={() => setActiveCiteIdx(2)}
                          />
                          。
                        </>
                      ) : (
                        <>
                          <strong className="font-semibold" style={{ color: "var(--km-ink)" }}>
                            1. Sustained R&D alongside positive cash generation:
                          </strong>{" "}
                          FY2026 R&D expanded to RMB 4.86B (18.4% of revenue, +24.6% YoY)
                          <KmCitationBadge
                            index={1}
                            active={focusedCite.idx === 1}
                            onClick={() => setActiveCiteIdx(1)}
                          />{" "}
                          while Q4 operating cash flow reached RMB 1.92B at 61.3% blended gross
                          margin
                          <KmCitationBadge
                            index={2}
                            active={focusedCite.idx === 2}
                            onClick={() => setActiveCiteIdx(2)}
                          />
                          .
                        </>
                      )}
                    </p>

                    <p>
                      {isZh ? (
                        <>
                          <strong className="font-semibold" style={{ color: "var(--km-ink)" }}>
                            二、长上下文工程优化释放单位成本空间：
                          </strong>
                          架构评审显示，稀疏块索引与分片 KV 缓存将 200 万字追问 P95 首字延迟压降至
                          1.74 秒，单位输入推理成本下降 54%
                          <KmCitationBadge
                            index={3}
                            active={focusedCite.idx === 3}
                            onClick={() => setActiveCiteIdx(3)}
                          />
                          ；同时在 40 份混合 PDF 评测中页级引用召回率达 98.7%
                          <KmCitationBadge
                            index={4}
                            active={focusedCite.idx === 4}
                            onClick={() => setActiveCiteIdx(4)}
                          />
                          。
                        </>
                      ) : (
                        <>
                          <strong className="font-semibold" style={{ color: "var(--km-ink)" }}>
                            2. Long-context systems efficiency drives cost leverage:
                          </strong>{" "}
                          Sparse block indexing and sharded KV caching bring 2M-char follow-up P95
                          TTFT to 1.74s and cut input inference cost by 54%
                          <KmCitationBadge
                            index={3}
                            active={focusedCite.idx === 3}
                            onClick={() => setActiveCiteIdx(3)}
                          />
                          , while maintaining 98.7% page-level citation recall across 40 mixed PDFs
                          <KmCitationBadge
                            index={4}
                            active={focusedCite.idx === 4}
                            onClick={() => setActiveCiteIdx(4)}
                          />
                          .
                        </>
                      )}
                    </p>
                  </div>

                  {/* Interactive Inline Source Verification Strip */}
                  {focusedCite ? (
                    <div
                      key={focusedCite.idx}
                      className="km-cite-pulse space-y-2 border p-4"
                      style={{
                        borderRadius: "var(--km-radius-md)",
                        backgroundColor: "var(--km-bg-highlight)",
                        borderColor: "var(--km-primary-border)",
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[12.5px]">
                          <span
                            className="km-tabular font-mono font-semibold"
                            style={{ color: "var(--km-primary-text)" }}
                          >
                            [{focusedCite.idx}]
                          </span>
                          <span className="font-semibold" style={{ color: "var(--km-ink)" }}>
                            {focusedCite.doc[locale]}
                          </span>
                          <span
                            className="km-tabular font-mono text-[11.5px]"
                            style={{ color: "var(--km-ink-muted)" }}
                          >
                            {focusedCite.page}
                          </span>
                        </div>
                        <KmButton
                          variant={verifiedMap[focusedCite.idx] ? "soft" : "outline"}
                          size="sm"
                          onClick={() =>
                            setVerifiedMap((prev) => ({
                              ...prev,
                              [focusedCite.idx]: !prev[focusedCite.idx],
                            }))
                          }
                        >
                          <KmIcon icon={CheckCircle2} size="xs" />
                          <span>
                            {verifiedMap[focusedCite.idx]
                              ? isZh
                                ? "已人工复核"
                                : "Verified"
                              : isZh
                                ? "标记已复核"
                                : "Mark Verified"}
                          </span>
                        </KmButton>
                      </div>
                      <p className="text-[13.5px] leading-[1.68]" style={{ color: "var(--km-ink-body)" }}>
                        {focusedCite.quote[locale]}
                      </p>
                    </div>
                  ) : null}
                </KmCard>
              </div>
            ) : activeTab === "matrix" ? (
              /* Tab 2: Cross-Document Comparison Matrix */
              <div
                className="overflow-x-auto border"
                style={{
                  borderRadius: "var(--km-radius-lg)",
                  borderColor: "var(--km-border)",
                  backgroundColor: "var(--km-bg-elevated)",
                }}
              >
                <table className="km-tabular w-full min-w-[540px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--km-bg-surface)",
                        borderBottom: "1px solid var(--km-border)",
                        color: "var(--km-ink-muted)",
                      }}
                    >
                      <th className="px-4 py-3 font-medium">{isZh ? "研究指标" : "Metric"}</th>
                      <th className="px-4 py-3 font-medium">{isZh ? "主报告口径" : "Primary Source"}</th>
                      <th className="px-4 py-3 font-medium">{isZh ? "交叉对照值" : "Cross-Check"}</th>
                      <th className="px-4 py-3 font-medium">{isZh ? "一致性" : "Status"}</th>
                      <th className="px-4 py-3 font-medium">{isZh ? "溯源" : "Source"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MATRIX_ROWS.filter((r) => selectedFileIds.includes(r.fileId)).map((row, i) => (
                      <tr
                        key={row.id}
                        style={{ borderTop: i > 0 ? "1px solid var(--km-border)" : "none" }}
                      >
                        <td className="px-4 py-3 font-medium" style={{ color: "var(--km-ink)" }}>
                          {row.metric[locale]}
                        </td>
                        <td className="px-4 py-3 font-mono text-[12.5px]">{row.annualVal}</td>
                        <td
                          className="px-4 py-3 font-mono text-[12.5px]"
                          style={{ color: "var(--km-ink-secondary)" }}
                        >
                          {row.sheetVal}
                        </td>
                        <td className="px-4 py-3">
                          <KmBadge tone={row.status === "aligned" ? "success" : "warning"}>
                            {row.status === "aligned"
                              ? isZh
                                ? "口径一致"
                                : "Aligned"
                              : isZh
                                ? "需复核"
                                : "Needs Review"}
                          </KmBadge>
                        </td>
                        <td className="px-4 py-3">
                          <KmCitationBadge
                            index={row.citeIdx}
                            active={focusedCite.idx === row.citeIdx}
                            onClick={() => {
                              setActiveCiteIdx(row.citeIdx);
                              setActiveTab("audit");
                            }}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              /* Tab 3: Interactive Citation Verification Audit List */
              <div className="space-y-3">
                {activeCitations.map((cite) => {
                  const verified = Boolean(verifiedMap[cite.idx]);
                  return (
                    <KmCard
                      key={cite.idx}
                      elevated
                      className="space-y-2.5"
                      style={{
                        borderColor:
                          focusedCite.idx === cite.idx
                            ? "var(--km-primary-border)"
                            : "var(--km-border)",
                      }}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <KmCitationBadge
                              index={cite.idx}
                              active={focusedCite.idx === cite.idx}
                              onClick={() => setActiveCiteIdx(cite.idx)}
                            />
                            <span className="text-[13.5px] font-semibold" style={{ color: "var(--km-ink)" }}>
                              {cite.claim[locale]}
                            </span>
                          </div>
                          <div
                            className="km-tabular font-mono text-[11.5px]"
                            style={{ color: "var(--km-ink-muted)" }}
                          >
                            {cite.doc[locale]} · {cite.page}
                          </div>
                        </div>
                        <KmButton
                          variant={verified ? "soft" : "outline"}
                          size="sm"
                          onClick={() =>
                            setVerifiedMap((prev) => ({ ...prev, [cite.idx]: !verified }))
                          }
                        >
                          <KmIcon icon={CheckCircle2} size="xs" />
                          <span>
                            {verified
                              ? isZh
                                ? "已核验"
                                : "Verified"
                              : isZh
                                ? "点击核验"
                                : "Verify"}
                          </span>
                        </KmButton>
                      </div>
                      <p
                        className="border-l-2 pl-3 text-[13px] leading-[1.68]"
                        style={{
                          borderColor: "var(--km-primary-border)",
                          color: "var(--km-ink-secondary)",
                        }}
                      >
                        {cite.quote[locale]}
                      </p>
                    </KmCard>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
