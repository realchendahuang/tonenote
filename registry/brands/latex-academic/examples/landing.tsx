import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileCode2,
  FileText,
  Quote,
  Sigma,
} from "lucide-react";
import * as React from "react";
import {
  LatexAbstractBox,
  LatexBadge,
  LatexButton,
  LatexCitation,
  LatexColumnSwitch,
  LatexEquation,
  LatexFrac,
  LatexIcon,
  LatexOp,
  LatexSealMark,
  LatexTabs,
  LatexTheoremBox,
  type LatexLocale,
} from "../primitives";

type IssueTrack = "all" | "proof-theory" | "complexity" | "typesetting";

interface IssueArticle {
  id: string;
  track: Exclude<IssueTrack, "all">;
  pages: string;
  doi: string;
  msc: string;
  authors: { zh: string; en: string };
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  equations: number;
  theorems: number;
}

const ISSUE_ARTICLES: IssueArticle[] = [
  {
    id: "AFC-42-01",
    track: "proof-theory",
    pages: "pp. 1–38",
    doi: "10.4201/afc.2026.42.3.01",
    msc: "03F05",
    authors: { zh: "林清羽 · 玛伦·林德霍姆 · 苏砚衡", en: "Q. Lin, M. Lindholm, Y. Su" },
    title: {
      zh: "紧度量树上可验证证明搜索的谱收敛定理",
      en: "Spectral Convergence of Verified Proof Search Over Compact Metric Trees",
    },
    summary: {
      zh: "建立归结证明树与算子谱隙的对应关系，给出多项式时间证书压缩的紧致下界。",
      en: "Establishes an operator spectral-gap correspondence for resolution proof trees and tight lower bounds for polynomial certificate compression.",
    },
    equations: 18,
    theorems: 6,
  },
  {
    id: "AFC-42-02",
    track: "typesetting",
    pages: "pp. 39–64",
    doi: "10.4201/afc.2026.42.3.02",
    msc: "68U15",
    authors: { zh: "周秉文 · 亨利克·索伦森", en: "B. Zhou, H. Sørensen" },
    title: {
      zh: "可变栏宽双语数学文献的线性时间最优断行算法",
      en: "Linear-Time Optimal Line Breaking for Bilingual Mathematical Monographs",
    },
    summary: {
      zh: "将 Knuth–Plass 弹性胶水模型扩展至中日韩与拉丁公式混排环境，消除孤字与过紧行距。",
      en: "Extends the Knuth–Plass glue-penalty model to mixed CJK and Latin display formulas while eliminating widow glyphs.",
    },
    equations: 14,
    theorems: 4,
  },
  {
    id: "AFC-42-03",
    track: "complexity",
    pages: "pp. 65–96",
    doi: "10.4201/afc.2026.42.3.03",
    msc: "68Q15",
    authors: { zh: "阿米拉·卡迪尔 · 陈思远", en: "A. Qadir, S. Chen" },
    title: {
      zh: "零知识交互式证明中的低度多项式稀疏投影",
      en: "Sparse Low-Degree Projections in Zero-Knowledge Interactive Proofs",
    },
    summary: {
      zh: "证明在常数轮交互模型下，有限域随机投影可在不损失可靠性前提下将校验开销降低 42%。",
      en: "Proves that finite-field random projections reduce verifier arithmetic by 42% in constant-round protocols without soundness loss.",
    },
    equations: 22,
    theorems: 7,
  },
  {
    id: "AFC-42-04",
    track: "proof-theory",
    pages: "pp. 97–128",
    doi: "10.4201/afc.2026.42.3.04",
    msc: "03B38",
    authors: { zh: "渡边理沙 · 卢卡斯·迈尔", en: "R. Watanabe, L. Meyer" },
    title: {
      zh: "依值类型论中商诱导类型的范式存在性",
      en: "Canonical Forms for Quotient Inductive Types in Dependent Type Theory",
    },
    summary: {
      zh: "通过胶合模型构造出保持计算等式的正规化证明，并给出形式化内核的机械校验脚本。",
      en: "Constructs a gluing normalization proof preserving definitional equalities alongside a mechanically checked kernel certificate.",
    },
    equations: 11,
    theorems: 5,
  },
];

const FEATURED_BIBTEX = `@article{lin2026spectral,
  author  = {Lin, Qingyu and Lindholm, Maren and Su, Yanheng},
  title   = {Spectral Convergence of Verified Proof Search Over Compact Metric Trees},
  journal = {Annals of Formal Computation},
  volume  = {42},
  number  = {3},
  pages   = {1--38},
  year    = {2026},
  doi     = {10.4201/afc.2026.42.3.01}
}`;

export default function LatexAcademicLanding({ locale = "zh" }: { locale?: LatexLocale }) {
  const isZh = locale === "zh";
  const [columns, setColumns] = React.useState<1 | 2>(1);
  const [track, setTrack] = React.useState<IssueTrack>("all");
  const [expandedId, setExpandedId] = React.useState<string>("AFC-42-01");
  const [activeRef, setActiveRef] = React.useState<number | null>(null);
  const [flashTick, setFlashTick] = React.useState(0);
  const [copiedBib, setCopiedBib] = React.useState(false);

  const visibleArticles =
    track === "all" ? ISSUE_ARTICLES : ISSUE_ARTICLES.filter((a) => a.track === track);

  const jumpToRef = (num: number) => {
    setActiveRef(num);
    setFlashTick((t) => t + 1);
  };

  const handleCopyBib = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(FEATURED_BIBTEX).catch(() => {});
    }
    setCopiedBib(true);
    window.setTimeout(() => setCopiedBib(false), 1800);
  };

  return (
    <div className="ltx-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1060px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Journal Masthead Running Header */}
        <header
          style={{ borderColor: "var(--ltx-rule-strong)" }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b-2 pb-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <LatexSealMark className="h-9 w-9 shrink-0 text-[var(--ltx-ink)]" />
            <div className="min-w-0">
              <div className="ltx-smallcaps text-base font-bold tracking-[0.08em] text-[var(--ltx-ink)] sm:text-lg">
                {isZh ? "形式计算年刊" : "Annals of Formal Computation"}
              </div>
              <div className="ltx-mono text-[11px] text-[var(--ltx-ink-muted)]">
                ISSN 2994-810X · VOL. 42, NO. 3 · {isZh ? "2026 年秋卷" : "AUTUMN 2026"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <LatexColumnSwitch columns={columns} onChange={setColumns} locale={locale} />
            <LatexBadge tone="definition">{isZh ? "开放获取 · CC-BY" : "OPEN ACCESS"}</LatexBadge>
          </div>
        </header>

        {/* Centered Monograph Frontmatter Sheet */}
        <article className="ltx-paper-sheet mb-12 px-5 py-8 sm:px-10 sm:py-12">
          <div className="mx-auto max-w-[760px] text-center">
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
              <LatexBadge tone="cobalt">
                <LatexIcon icon={Sigma} size="xs" />
                <span>{isZh ? "本期卷首专论 · AFC-42-01" : "LEAD MONOGRAPH · AFC-42-01"}</span>
              </LatexBadge>
              <span className="ltx-mono text-[11px] text-[var(--ltx-ink-muted)]">
                DOI: 10.4201/afc.2026.42.3.01
              </span>
            </div>

            <h1 className="ltx-display text-[clamp(1.7rem,4.1vw,2.75rem)] leading-[1.18] font-bold text-[var(--ltx-ink)]">
              {isZh
                ? "紧度量树上可验证证明搜索的谱收敛定理"
                : "Spectral Convergence of Verified Proof Search Over Compact Metric Trees"}
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[15px] text-[var(--ltx-ink)]">
              <span>
                {isZh ? "林清羽" : "Qingyu Lin"}
                <sup className="ltx-mono ml-0.5 text-[10px] text-[var(--ltx-cobalt)]">1,*</sup>
              </span>
              <span>
                {isZh ? "玛伦·林德霍姆" : "Maren Lindholm"}
                <sup className="ltx-mono ml-0.5 text-[10px] text-[var(--ltx-cobalt)]">2</sup>
              </span>
              <span>
                {isZh ? "苏砚衡" : "Yanheng Su"}
                <sup className="ltx-mono ml-0.5 text-[10px] text-[var(--ltx-cobalt)]">1</sup>
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[var(--ltx-ink-muted)]">
              {isZh
                ? "¹ 子午形式计算研究所 · ² 北方数理逻辑中心 · 收稿 2026-04-12 · 录用 2026-09-03"
                : "¹ Meridian Institute for Formal Computation · ² Nordic Center for Mathematical Logic · Received 12 Apr 2026 · Accepted 3 Sep 2026"}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <LatexButton variant="cobalt" onClick={handleCopyBib}>
                <LatexIcon icon={copiedBib ? Check : Copy} size="xs" />
                <span>
                  {copiedBib
                    ? isZh
                      ? "已复制 BibTeX 引文"
                      : "BibTeX Copied"
                    : isZh
                      ? "复制 BibTeX"
                      : "Cite BibTeX"}
                </span>
              </LatexButton>
              <LatexButton variant="outline" onClick={() => setColumns((c) => (c === 1 ? 2 : 1))}>
                <LatexIcon icon={BookOpen} size="xs" />
                <span>
                  {columns === 1
                    ? isZh
                      ? "切换双栏期刊排版"
                      : "Switch to 2-Col Journal"
                    : isZh
                      ? "切回单栏预印本"
                      : "Return to 1-Col Preprint"}
                </span>
              </LatexButton>
            </div>
          </div>

          <LatexAbstractBox
            heading={isZh ? "摘 要 · ABSTRACT" : "Abstract"}
            keywordsLabel={isZh ? "关键词：" : "Keywords:"}
            keywords={
              isZh
                ? ["自动定理证明", "谱收敛率", "紧度量树", "证书压缩"]
                : [
                    "Automated Proof Search",
                    "Spectral Convergence",
                    "Compact Metric Trees",
                    "Proof Compression",
                  ]
            }
            mscCode="MSC 2020: 03F05 · 47H10"
          >
            {isZh
              ? "本文针对紧度量证明树上的启发式归结搜索，提出一套基于压缩转移算子的谱分析框架。我们证明当子目标分支测度满足严格谱隙条件 λ₁ < 1 时，可验证证明证书的期望深度以几何速率收敛至最优下界，且可在 O(N log N) 步内完成机械核验。"
              : "We introduce an operator-theoretic spectral framework for heuristic resolution search over compact metric proof trees. Whenever the subgoal branching kernel satisfies a strict spectral gap λ₁ < 1, verified certificate depth converges geometrically to the minimal proof bound and admits mechanical verification in O(N log N) elementary inferences."}
          </LatexAbstractBox>

          {/* Excerpt Body (responds live to 1-Col / 2-Col toggle!) */}
          <div className={`mt-8 ${columns === 2 ? "ltx-twocol" : "mx-auto max-w-[740px]"}`}>
            <section className="mb-5">
              <h2 className="ltx-display mb-2.5 text-lg font-bold text-[var(--ltx-ink)]">
                {isZh ? "1. 引言与核心定理" : "1. Introduction and Principal Theorem"}
              </h2>
              <p className="text-[15px] leading-[1.78] text-[var(--ltx-ink-secondary)]">
                {isZh ? (
                  <>
                    形式化验证系统的核心瓶颈在于证明树随子句规模呈指数膨胀。经典归结策略仅依赖局部子句权重，难以刻画全局搜索空间的收缩速度
                    <LatexCitation
                      number={1}
                      active={activeRef === 1}
                      onClick={() => jumpToRef(1)}
                    />
                    。借助 Knuth 式结构不变量与紧算子谱分解
                    <LatexCitation
                      number={2}
                      active={activeRef === 2}
                      onClick={() => jumpToRef(2)}
                    />
                    ，我们将启发式分支过程建模为马尔可夫转移核 <em className="ltx-math">K</em>
                    ，并导出如下主定理。
                  </>
                ) : (
                  <>
                    The principal bottleneck in automated formal verification is the combinatorial
                    explosion of clause derivation trees. Classical heuristics rely on local clause
                    weight and fail to quantify global search contraction
                    <LatexCitation
                      number={1}
                      active={activeRef === 1}
                      onClick={() => jumpToRef(1)}
                    />
                    . Drawing on structural invariants and compact operator decomposition
                    <LatexCitation
                      number={2}
                      active={activeRef === 2}
                      onClick={() => jumpToRef(2)}
                    />
                    , we model guided branching as a Markov transition kernel{" "}
                    <em className="ltx-math">K</em> and establish our main bound below.
                  </>
                )}
              </p>
            </section>

            <LatexTheoremBox
              kind="theorem"
              number="1.1"
              title={isZh ? "几何证明深度收敛界" : "Geometric Depth Contraction"}
              locale={locale}
            >
              <p>
                {isZh ? (
                  <>
                    设 <em className="ltx-math">(𝒯, d)</em> 为紧度量证明树且转移算子{" "}
                    <em className="ltx-math">K</em> 具有谱隙{" "}
                    <em className="ltx-math">γ = 1 − λ₁ &gt; 0</em>。 对任意初始目标分布{" "}
                    <em className="ltx-math">μ₀</em>，第 <em className="ltx-math">t</em>{" "}
                    轮迭代后的未闭合叶测度满足：
                  </>
                ) : (
                  <>
                    Let <em className="ltx-math">(𝒯, d)</em> be a compact metric proof tree whose
                    kernel <em className="ltx-math">K</em> possesses spectral gap{" "}
                    <em className="ltx-math">γ = 1 − λ₁ &gt; 0</em>. For any initial goal measure{" "}
                    <em className="ltx-math">μ₀</em>, the residual open-leaf mass after{" "}
                    <em className="ltx-math">t</em> rounds satisfies:
                  </>
                )}
              </p>
              <LatexEquation number="1.1">
                <span>‖K</span>
                <sup>t</sup>
                <span>μ₀ − π*‖</span>
                <sub>TV</sub>
                <span>≤</span>
                <LatexFrac num={<span>(1 − γ)ᵗ</span>} den={<span>√(2 · π_min)</span>} />
                <span>·</span>
                <LatexOp symbol="∑" lower={<span>k=1</span>} upper={<span>m</span>} />
                <span>wₖ · e</span>
                <sup>−γk</sup>
              </LatexEquation>
            </LatexTheoremBox>

            <LatexTheoremBox kind="proof" locale={locale} collapsible defaultOpen={false} showQed>
              <p>
                {isZh
                  ? "在加权 L²(π*) 空间中展开 μ₀ − π* 的正交特征基，利用 Cauchy–Schwarz 不等式将全变差范数放缩至 L² 范数，再由 |λⱼ| ≤ 1 − γ（j ≥ 1）即可得到式 (1.1) 的几何衰减上界。"
                  : "Expand μ₀ − π* in an orthonormal eigenbasis of L²(π*), bound the total-variation norm by Cauchy–Schwarz against the L² norm, and apply |λⱼ| ≤ 1 − γ for all non-trivial eigenvalues j ≥ 1 to conclude (1.1)."}
              </p>
            </LatexTheoremBox>

            {/* Compact Footnote Tray inside Frontpage Excerpt */}
            <div
              style={{ borderColor: "var(--ltx-rule-faint)" }}
              className="ltx-avoid-break mt-4 border-t pt-3 text-xs text-[var(--ltx-ink-muted)]"
            >
              <ol className="space-y-1">
                {[
                  {
                    id: 1,
                    body: 'E. Lindqvist, "Resolution Complexity on Metric Spaces," J. Symbolic Logic, vol. 84, pp. 210–239, 2021.',
                  },
                  {
                    id: 2,
                    body: "D. E. Knuth, The Art of Computer Programming, Vol. 4A: Combinatorial Algorithms, Reading, MA, 2011.",
                  },
                ].map((item) => {
                  const active = activeRef === item.id;
                  return (
                    <li
                      key={`${item.id}-${active ? flashTick : 0}`}
                      style={{ borderColor: active ? "var(--ltx-cobalt-border)" : "transparent" }}
                      className={`rounded-[2px] border px-2 py-1 ${active ? "ltx-cite-flash" : ""}`}
                    >
                      <span className="ltx-mono mr-1.5 font-semibold text-[var(--ltx-cobalt)]">
                        [{item.id}]
                      </span>
                      <span>{item.body}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </article>

        {/* Current Issue Contents — Authentic LaTeX Booktabs Table */}
        <section className="mb-12">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="ltx-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ltx-cobalt)]">
                {isZh ? "本期目录 · VOL. 42, NO. 3" : "ISSUE CONTENTS · VOL. 42, NO. 3"}
              </span>
              <h2 className="ltx-display mt-1 text-2xl font-bold text-[var(--ltx-ink)]">
                {isZh
                  ? "当期录用论文与数学综述（Booktabs 排表）"
                  : "Peer-Reviewed Monographs & Surveys"}
              </h2>
            </div>

            <LatexTabs
              value={track}
              onChange={setTrack}
              options={[
                { value: "all", label: isZh ? "全部学科" : "All Tracks" },
                { value: "proof-theory", label: isZh ? "证明论" : "Proof Theory" },
                { value: "complexity", label: isZh ? "计算复杂性" : "Complexity" },
                { value: "typesetting", label: isZh ? "排印算法" : "Typesetting" },
              ]}
            />
          </div>

          <div className="w-full overflow-x-auto">
            <table className="ltx-booktabs min-w-[540px] text-left text-sm">
              <thead>
                <tr className="ltx-smallcaps text-xs text-[var(--ltx-ink-muted)]">
                  <th className="py-2.5 pr-4 font-semibold">{isZh ? "编号 / 分类" : "ID / MSC"}</th>
                  <th className="py-2.5 pr-4 font-semibold">
                    {isZh ? "论文题名与作者" : "Title & Authors"}
                  </th>
                  <th className="py-2.5 pr-4 font-semibold">{isZh ? "定理 / 公式" : "Thm / Eq"}</th>
                  <th className="py-2.5 text-right font-semibold">{isZh ? "页码" : "Pages"}</th>
                </tr>
              </thead>
              <tbody>
                {visibleArticles.map((art) => {
                  const isOpen = expandedId === art.id;
                  return (
                    <tr
                      key={art.id}
                      style={{
                        backgroundColor: isOpen ? "var(--ltx-bg-surface)" : "transparent",
                      }}
                      className="ltx-transition align-top"
                    >
                      <td className="ltx-mono py-3.5 pr-4 text-xs whitespace-nowrap">
                        <div className="font-semibold text-[var(--ltx-cobalt)]">{art.id}</div>
                        <div className="mt-0.5 text-[11px] text-[var(--ltx-ink-muted)]">
                          MSC {art.msc}
                        </div>
                      </td>
                      <td className="py-3.5 pr-4">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isOpen ? "" : art.id)}
                          aria-expanded={isOpen}
                          className="ltx-transition cursor-pointer text-left font-semibold text-[var(--ltx-ink)] hover:text-[var(--ltx-cobalt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]"
                        >
                          {isZh ? art.title.zh : art.title.en}
                        </button>
                        <div className="mt-0.5 text-xs text-[var(--ltx-ink-muted)]">
                          {isZh ? art.authors.zh : art.authors.en}
                        </div>
                        {isOpen ? (
                          <div className="ltx-proof-unfold mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--ltx-ink-secondary)]">
                            <p>{isZh ? art.summary.zh : art.summary.en}</p>
                            <div className="ltx-mono flex flex-wrap items-center gap-3 text-[11px] text-[var(--ltx-cobalt)]">
                              <span className="inline-flex items-center gap-1">
                                <LatexIcon icon={FileCode2} size="xs" />
                                <span>TeX Source</span>
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <LatexIcon icon={Quote} size="xs" />
                                <span>DOI: {art.doi}</span>
                              </span>
                            </div>
                          </div>
                        ) : null}
                      </td>
                      <td className="ltx-mono py-3.5 pr-4 text-xs whitespace-nowrap text-[var(--ltx-ink-muted)]">
                        {art.theorems} thm · {art.equations} eq
                      </td>
                      <td className="ltx-mono py-3.5 text-right text-xs whitespace-nowrap text-[var(--ltx-ink-secondary)]">
                        {art.pages}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Colophon & Editorial Board Footer */}
        <footer
          style={{ borderColor: "var(--ltx-rule-strong)" }}
          className="grid grid-cols-1 gap-6 border-t pt-6 text-xs text-[var(--ltx-ink-muted)] sm:grid-cols-3"
        >
          <div className="min-w-0">
            <div className="ltx-smallcaps mb-1 font-bold text-[var(--ltx-ink)]">
              {isZh ? "编委会与同行评议" : "Editorial Colophon"}
            </div>
            <p className="leading-relaxed">
              {isZh
                ? "《形式计算年刊》实行双盲同行评议与开放 TeX 源码归档，所有定理均附机器核验摘要。"
                : "Published quarterly by the Meridian Society for Formal Computation under double-blind review with open TeX archival."}
            </p>
          </div>
          <div className="min-w-0">
            <div className="ltx-smallcaps mb-1 font-bold text-[var(--ltx-ink)]">
              {isZh ? "排印技术规范" : "Typesetting Engine"}
            </div>
            <p className="ltx-mono leading-relaxed">
              STIX Two Text 10.5pt · Booktabs Rules · AMS-LaTeX 2.2 · Hyperref Cobalt
            </p>
          </div>
          <div className="min-w-0 sm:text-right">
            <div className="ltx-smallcaps mb-1 font-bold text-[var(--ltx-ink)]">
              {isZh ? "征稿截止日期" : "Next Issue Deadline"}
            </div>
            <p className="ltx-mono inline-flex items-center gap-1 text-[var(--ltx-cobalt)]">
              <LatexIcon icon={FileText} size="xs" />
              <span>Vol. 43, No. 1 · 2026-12-15</span>
              <LatexIcon icon={ArrowUpRight} size="xs" />
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
