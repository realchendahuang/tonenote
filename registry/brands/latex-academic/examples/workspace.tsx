import {
  Bookmark,
  BookOpen,
  Check,
  Copy,
  FileCode2,
  Filter,
  Quote,
  RotateCcw,
  Search,
  Sigma,
} from "lucide-react";
import * as React from "react";
import {
  LatexBadge,
  LatexButton,
  LatexIcon,
  LatexInput,
  LatexSealMark,
  LatexTabs,
  LatexToggle,
  type LatexLocale,
} from "../primitives";

type SubjectFilter = "all" | "proof-theory" | "type-systems" | "algorithms" | "geometry";
type CitationStyle = "bibtex" | "ams" | "ieee";

interface PreprintRecord {
  id: string;
  subject: Exclude<SubjectFilter, "all">;
  msc: string;
  year: number;
  citations: number;
  status: "published" | "preprint" | "errata";
  peerReviewed: boolean;
  authors: { zh: string; en: string };
  bibtexAuthor: string;
  bibtexKey: string;
  title: { zh: string; en: string };
  abstract: { zh: string; en: string };
  keyTheorem: { zh: string; en: string };
  doi: string;
  pages: string;
}

const PREPRINTS: PreprintRecord[] = [
  {
    id: "AFC-2026-0418",
    subject: "proof-theory",
    msc: "03F05",
    year: 2026,
    citations: 48,
    status: "published",
    peerReviewed: true,
    authors: { zh: "林清羽 · 玛伦·林德霍姆 · 苏砚衡", en: "Q. Lin, M. Lindholm, Y. Su" },
    bibtexAuthor: "Lin, Qingyu and Lindholm, Maren and Su, Yanheng",
    bibtexKey: "lin2026spectral",
    title: {
      zh: "紧度量树上可验证证明搜索的谱收敛定理",
      en: "Spectral Convergence of Verified Proof Search Over Compact Metric Trees",
    },
    abstract: {
      zh: "给出紧度量树归结搜索算子的谱隙估计与多项式证明证书压缩界。",
      en: "Establishes spectral-gap contraction bounds for resolution kernels on compact metric proof trees.",
    },
    keyTheorem: {
      zh: "Theorem 1.1: ‖Kᵗμ₀ − π*‖_TV ≤ (1 − γ)ᵗ / √(2π_min)",
      en: "Theorem 1.1: ‖Kᵗμ₀ − π*‖_TV ≤ (1 − γ)ᵗ / √(2π_min)",
    },
    doi: "10.4201/afc.2026.42.3.01",
    pages: "1--38",
  },
  {
    id: "AFC-2026-0409",
    subject: "algorithms",
    msc: "68U15",
    year: 2026,
    citations: 31,
    status: "published",
    peerReviewed: true,
    authors: { zh: "周秉文 · 亨利克·索伦森", en: "B. Zhou, H. Sørensen" },
    bibtexAuthor: "Zhou, Bingwen and S{\\o}rensen, Henrik",
    bibtexKey: "zhou2026linebreaking",
    title: {
      zh: "可变栏宽双语数学文献的线性时间最优断行算法",
      en: "Linear-Time Optimal Line Breaking for Bilingual Mathematical Monographs",
    },
    abstract: {
      zh: "拓展 Knuth–Plass 弹性胶水惩罚模型以支持 CJK 与行内公式无溢出混排。",
      en: "Extends Knuth–Plass glue-penalty dynamic programming to mixed CJK and inline formula typesetting.",
    },
    keyTheorem: {
      zh: "Theorem 2.3: 全篇全局最优断行可在 O(n · w̄) 步内唯一确定",
      en: "Theorem 2.3: Global optimal line breaks resolve uniquely in O(n · w̄) steps",
    },
    doi: "10.4201/afc.2026.42.3.02",
    pages: "39--64",
  },
  {
    id: "AFC-2026-0392",
    subject: "type-systems",
    msc: "03B38",
    year: 2026,
    citations: 19,
    status: "preprint",
    peerReviewed: false,
    authors: { zh: "渡边理沙 · 卢卡斯·迈尔", en: "R. Watanabe, L. Meyer" },
    bibtexAuthor: "Watanabe, Risa and Meyer, Lukas",
    bibtexKey: "watanabe2026quotient",
    title: {
      zh: "依值类型论中商诱导类型的范式存在性",
      en: "Canonical Forms for Quotient Inductive Types in Dependent Type Theory",
    },
    abstract: {
      zh: "利用胶合语义构造保持计算等式的正规化证明，并附带内核机器校验记录。",
      en: "Constructs a normalization-by-evaluation gluing proof preserving definitional quotient equalities.",
    },
    keyTheorem: {
      zh: "Lemma 3.2: 每一闭项均弱正规化至唯一 βη-商范式",
      en: "Lemma 3.2: Every closed term normalizes to a unique βη-canonical representative",
    },
    doi: "10.4201/afc.2026.pre.0392",
    pages: "1--29",
  },
  {
    id: "AFC-2025-0341",
    subject: "geometry",
    msc: "53C23",
    year: 2025,
    citations: 64,
    status: "published",
    peerReviewed: true,
    authors: { zh: "艾琳娜·莫罗佐娃 · 顾知远", en: "E. Morozova, Z. Gu" },
    bibtexAuthor: "Morozova, Elena and Gu, Zhiyuan",
    bibtexKey: "morozova2025discrete",
    title: {
      zh: "离散曲率流下单纯复形的稳定性与误差估计",
      en: "Stability and Error Bounds of Discrete Curvature Flows on Simplicial Complexes",
    },
    abstract: {
      zh: "建立二维流形三角剖分在 Ricci 离散演化过程中的一致 L∞ 误差界。",
      en: "Derives uniform L∞ convergence bounds for discrete combinatorial Ricci flows on triangulated surfaces.",
    },
    keyTheorem: {
      zh: "Theorem 4.1: 网格细化步长 h → 0 时离散曲率以 O(h²) 收敛",
      en: "Theorem 4.1: Discrete curvature converges at rate O(h²) as mesh diameter h → 0",
    },
    doi: "10.4201/afc.2025.41.4.07",
    pages: "211--248",
  },
  {
    id: "AFC-2025-0315",
    subject: "algorithms",
    msc: "68Q15",
    year: 2025,
    citations: 27,
    status: "errata",
    peerReviewed: true,
    authors: { zh: "阿米拉·卡迪尔 · 陈思远", en: "A. Qadir, S. Chen" },
    bibtexAuthor: "Qadir, Amira and Chen, Siyuan",
    bibtexKey: "qadir2025sparse",
    title: {
      zh: "零知识交互式证明中的低度多项式稀疏投影（附勘误补遗）",
      en: "Sparse Low-Degree Projections in Zero-Knowledge Proofs (with Corrigendum)",
    },
    abstract: {
      zh: "补充原定理 2.4 在特征 2 有限域上的常数因子修正，主渐近结论保持成立。",
      en: "Supplies a sharp constant-factor corrigendum to Theorem 2.4 over characteristic-2 fields; main asymptotics hold.",
    },
    keyTheorem: {
      zh: "Corrigendum 2.4: 校验域规模下界由 q ≥ 4d 修正为 q ≥ 6d",
      en: "Corrigendum 2.4: Verifier field threshold tightened from q ≥ 4d to q ≥ 6d",
    },
    doi: "10.4201/afc.2025.41.2.04",
    pages: "88--119",
  },
];

function formatCitation(rec: PreprintRecord, style: CitationStyle): string {
  if (style === "bibtex") {
    return `@article{${rec.bibtexKey},
  author  = {${rec.bibtexAuthor}},
  title   = {${rec.title.en}},
  journal = {Annals of Formal Computation},
  year    = {${rec.year}},
  pages   = {${rec.pages}},
  doi     = {${rec.doi}}
}`;
  }
  if (style === "ams") {
    return `${rec.authors.en}, "${rec.title.en}," Annals of Formal Computation (${rec.year}), ${rec.pages.replace("--", "–")}. MR/MSC ${rec.msc}. DOI ${rec.doi}.`;
  }
  return `[1] ${rec.authors.en}, "${rec.title.en}," Ann. Formal Comput., pp. ${rec.pages.replace("--", "–")}, ${rec.year}, doi: ${rec.doi}.`;
}

export default function LatexAcademicWorkspace({ locale = "zh" }: { locale?: LatexLocale }) {
  const isZh = locale === "zh";
  const [subject, setSubject] = React.useState<SubjectFilter>("all");
  const [query, setQuery] = React.useState("");
  const [peerOnly, setPeerOnly] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string>(PREPRINTS[0].id);
  const [citeStyle, setCiteStyle] = React.useState<CitationStyle>("bibtex");
  const [savedIds, setSavedIds] = React.useState<string[]>(["AFC-2026-0418"]);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const filtered = PREPRINTS.filter((item) => {
    if (subject !== "all" && item.subject !== subject) return false;
    if (peerOnly && !item.peerReviewed) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.id.toLowerCase().includes(q) ||
      item.msc.toLowerCase().includes(q) ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.authors.zh.toLowerCase().includes(q) ||
      item.authors.en.toLowerCase().includes(q) ||
      item.abstract.en.toLowerCase().includes(q)
    );
  });

  const activeRecord = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? PREPRINTS[0];

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleCopyCitation = (rec: PreprintRecord) => {
    const text = formatCitation(rec, citeStyle);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(rec.id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const resetFilters = () => {
    setSubject("all");
    setQuery("");
    setPeerOnly(false);
  };

  return (
    <div className="ltx-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1140px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Archive Masthead */}
        <header
          style={{ borderColor: "var(--ltx-rule-strong)" }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 pb-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <LatexSealMark className="h-8 w-8 shrink-0 text-[var(--ltx-ink)]" />
            <div className="min-w-0">
              <p className="ltx-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ltx-cobalt)]">
                {isZh ? "预印本与 BIBTEX 引文台账" : "PREPRINT & BIBTEX ARCHIVE LEDGER"}
              </p>
              <h1 className="ltx-display text-2xl font-bold text-[var(--ltx-ink)] sm:text-3xl">
                {isZh ? "形式计算年刊 · 文献索引库" : "Annals of Formal Computation — Index"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LatexBadge tone="cobalt">
              <LatexIcon icon={Bookmark} size="xs" />
              <span>
                {isZh ? `待导出 .bib：${savedIds.length} 篇` : `Reading .bib: ${savedIds.length}`}
              </span>
            </LatexBadge>
            <LatexBadge tone="muted">
              <span>
                {filtered.length} / {PREPRINTS.length}
              </span>
            </LatexBadge>
          </div>
        </header>

        {/* Search & Classification Filter Bar */}
        <section
          style={{
            borderColor: "var(--ltx-rule)",
            backgroundColor: "var(--ltx-bg-surface)",
            borderRadius: "var(--ltx-radius-subtle)",
          }}
          className="mb-6 space-y-4 border p-4 sm:p-5"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-6">
              <LatexInput
                label={
                  isZh
                    ? "检索论文编号、作者、MSC 码或关键词"
                    : "SEARCH ID, AUTHOR, MSC CODE OR KEYWORD"
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "例如：AFC-2026、Knuth、03F05、谱收敛..."
                    : "e.g., AFC-2026, Knuth, 03F05, spectral..."
                }
              />
            </div>

            <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 md:col-span-6 md:justify-end">
              <div className="inline-flex items-center gap-2">
                <LatexToggle
                  checked={peerOnly}
                  onChange={setPeerOnly}
                  ariaLabel={isZh ? "仅显示同行评议录用稿" : "Peer-reviewed manuscripts only"}
                />
                <span className="text-xs font-medium text-[var(--ltx-ink-secondary)]">
                  {isZh ? "仅同行评议终稿" : "Peer-reviewed only"}
                </span>
              </div>

              <LatexButton
                size="sm"
                variant="outline"
                onClick={() => setQuery("nonexistent-theorem-99")}
              >
                <LatexIcon icon={Filter} size="xs" />
                <span>{isZh ? "演示空结果态" : "Test Empty State"}</span>
              </LatexButton>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <LatexTabs
              value={subject}
              onChange={setSubject}
              options={[
                { value: "all", label: isZh ? "全部领域" : "All Subjects" },
                { value: "proof-theory", code: "03F", label: isZh ? "证明论" : "Proof Theory" },
                { value: "type-systems", code: "03B", label: isZh ? "类型系统" : "Type Systems" },
                { value: "algorithms", code: "68Q", label: isZh ? "算法与排印" : "Algorithms" },
                { value: "geometry", code: "53C", label: isZh ? "离散几何" : "Geometry" },
              ]}
            />
            {(query || subject !== "all" || peerOnly) && (
              <LatexButton size="sm" variant="ghost" onClick={resetFilters}>
                <LatexIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "清除筛选" : "Reset Filters"}</span>
              </LatexButton>
            )}
          </div>
        </section>

        {/* Main Ledger + BibTeX Citation Drawer */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Ledger List */}
          <div className="min-w-0 lg:col-span-7">
            {filtered.length === 0 ? (
              /* Rich Scholarly Empty-State Recovery Panel */
              <div
                style={{
                  borderColor: "var(--ltx-rule)",
                  backgroundColor: "var(--ltx-bg-surface)",
                  borderRadius: "var(--ltx-radius-subtle)",
                }}
                className="border p-8 text-center"
              >
                <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center border border-[var(--ltx-rule)] bg-[var(--ltx-bg)] text-[var(--ltx-cobalt)]">
                  <LatexIcon icon={Search} size="md" />
                </div>
                <h2 className="ltx-display text-lg font-bold text-[var(--ltx-ink)]">
                  {isZh
                    ? "未在当前目录中检索到匹配文献"
                    : "No Matching Manuscripts in Current Ledger"}
                </h2>
                <p className="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-[var(--ltx-ink-muted)]">
                  {isZh
                    ? `检索词 “${query || "—"}” 在当前学科与评议条件下返回 0 条结果。您可以清空条件恢复全部 5 篇馆藏，或试检示例主题。`
                    : `Query "${query || "—"}" returned 0 entries under the active subject and peer-review constraints. Reset filters to restore all 5 archived papers or try a sample query.`}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <LatexButton variant="cobalt" onClick={resetFilters}>
                    <LatexIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置全部筛选条件" : "Reset All Filters"}</span>
                  </LatexButton>
                  <LatexButton
                    variant="outline"
                    onClick={() => {
                      setSubject("all");
                      setPeerOnly(false);
                      setQuery("Knuth");
                    }}
                  >
                    <LatexIcon icon={BookOpen} size="xs" />
                    <span>{isZh ? "载入示例检索：Knuth" : "Try Query: Knuth"}</span>
                  </LatexButton>
                </div>
              </div>
            ) : (
              <div
                style={{ borderColor: "var(--ltx-rule-strong)" }}
                className="divide-y border-t-2 border-b-2"
              >
                {filtered.map((item) => {
                  const selected = activeRecord.id === item.id;
                  const saved = savedIds.includes(item.id);
                  return (
                    <article
                      key={item.id}
                      style={{
                        borderColor: "var(--ltx-rule)",
                        backgroundColor: selected ? "var(--ltx-cobalt-soft)" : "var(--ltx-bg)",
                      }}
                      className="ltx-transition min-w-0 p-4"
                    >
                      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="ltx-mono text-xs font-semibold text-[var(--ltx-cobalt)]">
                            {item.id}
                          </span>
                          <LatexBadge
                            tone={
                              item.status === "published"
                                ? "definition"
                                : item.status === "errata"
                                  ? "crimson"
                                  : "muted"
                            }
                          >
                            {item.status === "published"
                              ? isZh
                                ? "已录用"
                                : "Published"
                              : item.status === "errata"
                                ? isZh
                                  ? "含勘误"
                                  : "Corrigendum"
                                : isZh
                                  ? "预印本"
                                  : "Preprint"}
                          </LatexBadge>
                          <span className="ltx-mono text-[11px] text-[var(--ltx-ink-muted)]">
                            MSC {item.msc} · {item.year}
                          </span>
                        </div>

                        <span className="ltx-mono text-[11px] text-[var(--ltx-ink-muted)]">
                          {isZh ? `被引 ${item.citations}` : `${item.citations} cites`}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className="ltx-transition cursor-pointer text-left text-base font-bold leading-snug text-[var(--ltx-ink)] hover:text-[var(--ltx-cobalt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]"
                      >
                        {isZh ? item.title.zh : item.title.en}
                      </button>

                      <p className="mt-1 text-xs text-[var(--ltx-ink-muted)]">
                        {isZh ? item.authors.zh : item.authors.en}
                      </p>

                      <p className="mt-2 text-sm leading-relaxed text-[var(--ltx-ink-secondary)]">
                        {isZh ? item.abstract.zh : item.abstract.en}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="ltx-mono truncate text-[11px] text-[var(--ltx-ink-muted)]">
                          DOI: {item.doi}
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          <LatexButton
                            size="sm"
                            variant={saved ? "cobalt" : "outline"}
                            onClick={() => toggleSaved(item.id)}
                          >
                            <LatexIcon icon={saved ? Check : Bookmark} size="xs" />
                            <span>
                              {saved
                                ? isZh
                                  ? "已入 .bib"
                                  : "Saved"
                                : isZh
                                  ? "加入 .bib"
                                  : "Save .bib"}
                            </span>
                          </LatexButton>
                          <LatexButton
                            size="sm"
                            variant="ghost"
                            onClick={() => setSelectedId(item.id)}
                          >
                            <LatexIcon icon={Quote} size="xs" />
                            <span>{isZh ? "查看引文" : "Inspect"}</span>
                          </LatexButton>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Citation & BibTeX Drawer */}
          <aside className="min-w-0 lg:col-span-5">
            <div
              style={{
                borderColor: "var(--ltx-rule)",
                backgroundColor: "var(--ltx-bg-elevated)",
                borderRadius: "var(--ltx-radius-subtle)",
              }}
              className="sticky top-6 border p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ltx-cobalt)]">
                  <LatexIcon icon={FileCode2} size="sm" />
                  <span className="ltx-smallcaps">
                    {isZh ? "引文抽屉与 BIBTEX 导出" : "Citation & BibTeX Drawer"}
                  </span>
                </div>
                <span className="ltx-mono text-[11px] text-[var(--ltx-ink-muted)]">
                  {activeRecord.id}
                </span>
              </div>

              <h2 className="ltx-display text-lg font-bold leading-snug text-[var(--ltx-ink)]">
                {isZh ? activeRecord.title.zh : activeRecord.title.en}
              </h2>
              <p className="mt-1 text-xs text-[var(--ltx-ink-muted)]">
                {isZh ? activeRecord.authors.zh : activeRecord.authors.en}
              </p>

              {/* Key Theorem Highlight Box */}
              <div
                style={{
                  borderColor: "var(--ltx-rule)",
                  borderLeftColor: "var(--ltx-theorem-accent)",
                  backgroundColor: "var(--ltx-bg-surface)",
                }}
                className="my-4 border border-l-2 px-3.5 py-2.5"
              >
                <div className="ltx-mono mb-1 inline-flex items-center gap-1 text-[10px] uppercase text-[var(--ltx-cobalt)]">
                  <LatexIcon icon={Sigma} size="xs" />
                  <span>{isZh ? "核心结果摘要" : "KEY FORMAL RESULT"}</span>
                </div>
                <div className="ltx-math text-xs font-medium text-[var(--ltx-ink)]">
                  {isZh ? activeRecord.keyTheorem.zh : activeRecord.keyTheorem.en}
                </div>
              </div>

              {/* Citation Format Tabs */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <LatexTabs
                  value={citeStyle}
                  onChange={setCiteStyle}
                  options={[
                    { value: "bibtex", label: "BibTeX" },
                    { value: "ams", label: "AMS" },
                    { value: "ieee", label: "IEEE" },
                  ]}
                />
                <LatexButton
                  size="sm"
                  variant="cobalt"
                  onClick={() => handleCopyCitation(activeRecord)}
                >
                  <LatexIcon icon={copiedId === activeRecord.id ? Check : Copy} size="xs" />
                  <span>
                    {copiedId === activeRecord.id
                      ? isZh
                        ? "已复制"
                        : "Copied"
                      : isZh
                        ? "复制引文"
                        : "Copy"}
                  </span>
                </LatexButton>
              </div>

              <pre
                style={{
                  borderColor: "var(--ltx-rule)",
                  backgroundColor: "var(--ltx-bg-code)",
                  color: "var(--ltx-ink)",
                  borderRadius: "var(--ltx-radius-subtle)",
                }}
                className="ltx-mono overflow-x-auto border p-3 text-[11px] leading-relaxed whitespace-pre-wrap break-words"
              >
                {formatCitation(activeRecord, citeStyle)}
              </pre>

              {/* Saved Reading List Queue */}
              <div
                style={{ borderColor: "var(--ltx-rule-faint)" }}
                className="mt-4 border-t pt-3.5"
              >
                <div className="ltx-smallcaps mb-2 text-xs font-semibold text-[var(--ltx-ink-secondary)]">
                  {isZh ? "已收藏 BibTeX 队列" : "Queued .bib Entries"}
                </div>
                {savedIds.length === 0 ? (
                  <p className="text-xs text-[var(--ltx-ink-muted)]">
                    {isZh
                      ? "暂无收藏条目，点击论文行右侧按钮即可加入。"
                      : "No queued entries yet. Click Save .bib on any row."}
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {savedIds.map((id) => (
                      <LatexBadge key={id} tone="cobalt">
                        <span>{id}</span>
                      </LatexBadge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
