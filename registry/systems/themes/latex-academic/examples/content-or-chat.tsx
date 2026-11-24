import { BookOpen, Check, Copy, FileCode2, Hash, Quote, Sigma, Sparkles } from "lucide-react";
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
  LatexTheoremBox,
  LatexToggle,
  type LatexLocale,
} from "../primitives";

interface EquationMeta {
  num: "1.1" | "1.2" | "1.3" | "1.4";
  title: { zh: string; en: string };
  note: { zh: string; en: string };
  tex: string;
}

const EQUATIONS: Record<EquationMeta["num"], EquationMeta> = {
  "1.1": {
    num: "1.1",
    title: { zh: "紧度量证明树距离泛函", en: "Compact Proof-Tree Metric" },
    note: {
      zh: "按节点深度以 2^{-depth(e)} 指数衰减加权路径边长，确保无限分支证明树完备化后保持紧致性。",
      en: "Weights path edges by 2^{-depth(e)} so the metric completion of an infinite branching proof tree remains compact.",
    },
    tex: `\\begin{equation}
  d_{\\mathcal{T}}(u, v) = \\sum_{e \\in P(u,v)} \\frac{1}{2^{\\mathrm{depth}(e)}}
\\end{equation}`,
  },
  "1.2": {
    num: "1.2",
    title: { zh: "Dirichlet 能量单步收缩", en: "Dirichlet Energy Contraction" },
    note: {
      zh: "每执行一轮归结分支算子 K，能量泛函至少以 (1 − γ)² 因子衰减，排除启发式振荡。",
      en: "Each resolution kernel application contracts the Dirichlet energy by at least (1 − γ)², preventing heuristic oscillation.",
    },
    tex: `\\begin{equation}
  \\mathcal{E}(Kf, Kf) \\le (1 - \\gamma)^2 \\, \\mathcal{E}(f, f)
\\end{equation}`,
  },
  "1.3": {
    num: "1.3",
    title: { zh: "累积残差谱积分界", en: "Cumulative Residual Spectral Integral" },
    note: {
      zh: "将全变差距离沿时间积分，证明证明证书期望压缩比由谱隙倒数 1/γ 严格控制。",
      en: "Integrates total-variation decay over continuous relaxation time, bounding expected certificate compression by 1/γ.",
    },
    tex: `\\begin{equation}
  \\int_0^{\\infty} e^{-\\gamma t} \\|K^t \\mu_0 - \\pi^*\\|_{\\mathrm{TV}} \\, dt \\le \\frac{1}{\\gamma \\sqrt{2 \\pi_{\\min}}}
\\end{equation}`,
  },
  "1.4": {
    num: "1.4",
    title: { zh: "ε-精度核验步数上界", en: "ε-Certificate Verification Horizon" },
    note: {
      zh: "对任意允许误差 ε ∈ (0, 1)，机器校验器只需对数阶步数即可确认紧致证书的完备性。",
      en: "For any tolerance ε ∈ (0, 1), a mechanical verifier certifies completeness in logarithmic inference steps.",
    },
    tex: `\\begin{equation}
  T_{\\mathrm{verify}}(\\varepsilon) = \\left\\lceil \\frac{1}{\\gamma} \\ln\\!\\left(\\frac{1}{\\varepsilon \\sqrt{2 \\pi_{\\min}}}\\right) \\right\\rceil
\\end{equation}`,
  },
};

interface ReferenceItem {
  id: 1 | 2 | 3 | 4;
  key: string;
  authors: string;
  title: string;
  venue: string;
  year: number;
}

const REFERENCES: ReferenceItem[] = [
  {
    id: 1,
    key: "knuth1981breaking",
    authors: "D. E. Knuth and M. F. Plass",
    title: "Breaking Paragraphs into Lines",
    venue: "Software: Practice and Experience, vol. 11, no. 11, pp. 1119–1184",
    year: 1981,
  },
  {
    id: 2,
    key: "lindqvist2021resolution",
    authors: "E. Lindqvist",
    title: "Resolution Complexity on Compact Metric Proof Trees",
    venue: "Journal of Symbolic Logic, vol. 84, no. 2, pp. 210–239",
    year: 2021,
  },
  {
    id: 3,
    key: "saloff1997lectures",
    authors: "L. Saloff-Coste",
    title: "Lectures on Finite Markov Chains and Spectral Gaps",
    venue: "Lecture Notes in Mathematics, vol. 1665, pp. 301–413",
    year: 1997,
  },
  {
    id: 4,
    key: "lin2026spectral",
    authors: "Q. Lin, M. Lindholm, and Y. Su",
    title: "Deterministic Certificate Compression for Automated Solvers",
    venue: "Annals of Formal Computation, vol. 42, no. 3, pp. 1–38",
    year: 2026,
  },
];

export default function LatexAcademicContentReader({ locale = "zh" }: { locale?: LatexLocale }) {
  const isZh = locale === "zh";
  const [columns, setColumns] = React.useState<1 | 2>(1);
  const [activeEq, setActiveEq] = React.useState<EquationMeta["num"]>("1.3");
  const [activeRef, setActiveRef] = React.useState<number | null>(1);
  const [flashTick, setFlashTick] = React.useState(0);
  const [showTexSource, setShowTexSource] = React.useState(true);
  const [copiedTex, setCopiedTex] = React.useState(false);

  const refNodes = React.useRef<Record<number, HTMLLIElement | null>>({});

  const jumpToCitation = (num: number) => {
    setActiveRef(num);
    setFlashTick((t) => t + 1);
    const el = refNodes.current[num];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const currentEq = EQUATIONS[activeEq];
  const currentRef = REFERENCES.find((r) => r.id === activeRef) ?? REFERENCES[0];

  const handleCopyTex = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(currentEq.tex).catch(() => {});
    }
    setCopiedTex(true);
    window.setTimeout(() => setCopiedTex(false), 1600);
  };

  return (
    <div className="ltx-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Interactive Reader Toolbar */}
        <header
          style={{
            borderColor: "var(--ltx-rule-strong)",
            backgroundColor: "var(--ltx-bg-surface)",
          }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-b px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <LatexSealMark className="h-7 w-7 shrink-0 text-[var(--ltx-ink)]" />
            <div className="min-w-0">
              <div className="ltx-smallcaps truncate text-xs font-bold text-[var(--ltx-ink)]">
                {isZh
                  ? "形式计算年刊 · 交互式 TeX 论文精读器"
                  : "Annals of Formal Computation · Interactive TeX Reader"}
              </div>
              <div className="ltx-mono text-[11px] text-[var(--ltx-ink-muted)]">
                AFC-2026-0418 · § 1–§ 3 ·{" "}
                {isZh ? "点击公式或 [1]–[4] 引文联动检视" : "Click equations or [1]–[4] citations"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <LatexColumnSwitch columns={columns} onChange={setColumns} locale={locale} />
            <div className="inline-flex items-center gap-1.5">
              <span className="ltx-mono text-[10px] uppercase text-[var(--ltx-ink-muted)]">
                TeX
              </span>
              <LatexToggle
                checked={showTexSource}
                onChange={setShowTexSource}
                ariaLabel={isZh ? "在检视器中显示 TeX 源码" : "Show TeX source in inspector"}
              />
            </div>
          </div>
        </header>

        {/* Reader Main Sheet + Live Theorem & Equation Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Manuscript Paper Column */}
          <article className="ltx-paper-sheet min-w-0 px-5 py-7 sm:px-9 sm:py-10 lg:col-span-8">
            {/* Centered Paper Frontmatter */}
            <div className="mx-auto max-w-[660px] text-center">
              <div className="ltx-mono mb-2 text-[11px] uppercase tracking-[0.12em] text-[var(--ltx-cobalt)]">
                {isZh ? "原创数学论文 · VOL. 42, NO. 3" : "ORIGINAL MONOGRAPH · VOL. 42, NO. 3"}
              </div>
              <h1 className="ltx-display text-2xl leading-[1.22] font-bold text-[var(--ltx-ink)] sm:text-3xl">
                {isZh
                  ? "紧度量树上可验证证明搜索的谱收敛定理"
                  : "Spectral Convergence of Verified Proof Search Over Compact Metric Trees"}
              </h1>
              <p className="mt-2.5 text-sm text-[var(--ltx-ink-secondary)]">
                {isZh
                  ? "林清羽¹ · 玛伦·林德霍姆² · 苏砚衡¹"
                  : "Qingyu Lin¹ · Maren Lindholm² · Yanheng Su¹"}
              </p>
            </div>

            <LatexAbstractBox
              heading={isZh ? "摘要 · ABSTRACT" : "Abstract"}
              mscCode="MSC 03F05 · 47H10"
            >
              {isZh
                ? "我们为紧度量证明树构造指数衰减路径度量 (1.1)，证明归结转移核在严格谱隙 γ > 0 下满足 Dirichlet 能量收缩 (1.2) 与累积谱积分界 (1.3)，并由此给出机械校验器的对数步数上界 (1.4)。"
                : "We construct an exponentially weighted proof-tree metric (1.1), prove Dirichlet energy contraction (1.2) and cumulative spectral residual bounds (1.3) under strict gap γ > 0, and deduce the logarithmic verification horizon (1.4)."}
            </LatexAbstractBox>

            {/* Body (switches cleanly between 1-col and 2-col via .ltx-twocol) */}
            <div className={columns === 2 ? "ltx-twocol" : "space-y-5"}>
              {/* Section 1 */}
              <section className="mb-4">
                <h2 className="ltx-display mb-2 text-base font-bold text-[var(--ltx-ink)]">
                  {isZh ? "1. 紧度量证明树与基本记号" : "1. Preliminaries & Compact Metric Trees"}
                </h2>
                <p className="text-[14.5px] leading-[1.76] text-[var(--ltx-ink-secondary)]">
                  {isZh ? (
                    <>
                      仿照 Knuth–Plass 段落动态规划的全局代价思想
                      <LatexCitation
                        number={1}
                        active={activeRef === 1}
                        onClick={() => jumpToCitation(1)}
                      />
                      ，我们将每一归结推理步骤视为带权有向边，并在紧度量证明树{" "}
                      <em className="ltx-math">(𝒯, d_𝒯)</em> 上定义路径测度
                      <LatexCitation
                        number={2}
                        active={activeRef === 2}
                        onClick={() => jumpToCitation(2)}
                      />
                      。
                    </>
                  ) : (
                    <>
                      Motivated by Knuth–Plass global cost optimization
                      <LatexCitation
                        number={1}
                        active={activeRef === 1}
                        onClick={() => jumpToCitation(1)}
                      />
                      , we treat each resolution step as a weighted directed edge on a compact proof
                      tree <em className="ltx-math">(𝒯, d_𝒯)</em>
                      <LatexCitation
                        number={2}
                        active={activeRef === 2}
                        onClick={() => jumpToCitation(2)}
                      />
                      .
                    </>
                  )}
                </p>

                <LatexTheoremBox
                  kind="definition"
                  number="1.1"
                  title={isZh ? "深度衰减树度量" : "Depth-Weighted Tree Metric"}
                  locale={locale}
                >
                  <p>
                    {isZh
                      ? "对证明树中任意两节点 u, v ∈ 𝒯，记 P(u, v) 为其唯一最短路径，则度量定义为："
                      : "For any two proof states u, v ∈ 𝒯 joined by unique simple path P(u, v), define:"}
                  </p>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveEq("1.1")}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveEq("1.1");
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]"
                  >
                    <LatexEquation number="1.1" highlighted={activeEq === "1.1"}>
                      <em className="ltx-math">d</em>
                      <sub>𝒯</sub>
                      <span>(</span>
                      <em className="ltx-math">u, v</em>
                      <span>) =</span>
                      <LatexOp symbol="∑" lower={<span>e ∈ P(u,v)</span>} />
                      <LatexFrac
                        num={<span>1</span>}
                        den={
                          <span>
                            2<sup>depth(e)</sup>
                          </span>
                        }
                      />
                    </LatexEquation>
                  </div>
                </LatexTheoremBox>
              </section>

              {/* Section 2 */}
              <section className="mb-4">
                <h2 className="ltx-display mb-2 text-base font-bold text-[var(--ltx-ink)]">
                  {isZh
                    ? "2. 谱隙收缩引理与主定理"
                    : "2. Spectral Contraction Lemma & Main Theorem"}
                </h2>

                <LatexTheoremBox
                  kind="lemma"
                  number="2.1"
                  title={isZh ? "Dirichlet 能量收缩" : "Dirichlet Energy Decay"}
                  locale={locale}
                >
                  <p>
                    {isZh ? (
                      <>
                        若可逆转移核 <em className="ltx-math">K</em> 在平稳测度{" "}
                        <em className="ltx-math">π*</em> 上满足谱隙{" "}
                        <em className="ltx-math">γ &gt; 0</em>
                        <LatexCitation
                          number={3}
                          active={activeRef === 3}
                          onClick={() => jumpToCitation(3)}
                        />
                        ，则对任意零均值函数 <em className="ltx-math">f ∈ L²(π*)</em> 成立：
                      </>
                    ) : (
                      <>
                        If a reversible kernel <em className="ltx-math">K</em> admits spectral gap{" "}
                        <em className="ltx-math">γ &gt; 0</em> with respect to{" "}
                        <em className="ltx-math">π*</em>
                        <LatexCitation
                          number={3}
                          active={activeRef === 3}
                          onClick={() => jumpToCitation(3)}
                        />
                        , then every zero-mean <em className="ltx-math">f ∈ L²(π*)</em> obeys:
                      </>
                    )}
                  </p>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveEq("1.2")}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveEq("1.2");
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]"
                  >
                    <LatexEquation number="1.2" highlighted={activeEq === "1.2"}>
                      <span>ℰ(</span>
                      <em className="ltx-math">Kf, Kf</em>
                      <span>) ≤ (1 − γ)² · ℰ(</span>
                      <em className="ltx-math">f, f</em>
                      <span>)</span>
                    </LatexEquation>
                  </div>
                </LatexTheoremBox>

                <LatexTheoremBox
                  kind="proof"
                  locale={locale}
                  collapsible
                  defaultOpen={false}
                  showQed
                >
                  <ol className="list-decimal space-y-1.5 pl-5 text-sm">
                    <li>
                      {isZh
                        ? "令 {φⱼ}_{j≥0} 为 K 在 L²(π*) 中的规范正交特征基，其中 λ₀ = 1 且 |λⱼ| ≤ 1 − γ。"
                        : "Let {φⱼ}_{j≥0} be an orthonormal eigenbasis of K in L²(π*) with λ₀ = 1 and |λⱼ| ≤ 1 − γ."}
                    </li>
                    <li>
                      {isZh
                        ? "展开 ℰ(Kf, Kf) = ∑_{j≥1} (1 − λⱼ) λⱼ² ⟨f, φⱼ⟩² ≤ (1 − γ)² ∑_{j≥1} (1 − λⱼ) ⟨f, φⱼ⟩²。"
                        : "Expand ℰ(Kf, Kf) = ∑_{j≥1} (1 − λⱼ) λⱼ² ⟨f, φⱼ⟩² ≤ (1 − γ)² ∑_{j≥1} (1 − λⱼ) ⟨f, φⱼ⟩²."}
                    </li>
                    <li>
                      {isZh
                        ? "右侧求和即为 (1 − γ)² ℰ(f, f)，引理得证。"
                        : "Identifying the right-hand sum as (1 − γ)² ℰ(f, f) completes the lemma."}
                    </li>
                  </ol>
                </LatexTheoremBox>

                <LatexTheoremBox
                  kind="theorem"
                  number="2.2"
                  title={isZh ? "全局证书压缩谱积分界" : "Global Certificate Spectral Integral"}
                  locale={locale}
                >
                  <p>
                    {isZh ? (
                      <>
                        结合引理 2.1 与紧算子半群估计
                        <LatexCitation
                          number={4}
                          active={activeRef === 4}
                          onClick={() => jumpToCitation(4)}
                        />
                        ，未闭合子句的连续松弛总误差严格受控于谱隙倒数：
                      </>
                    ) : (
                      <>
                        Combining Lemma 2.1 with compact semigroup bounds
                        <LatexCitation
                          number={4}
                          active={activeRef === 4}
                          onClick={() => jumpToCitation(4)}
                        />
                        , the integrated residual mass obeys:
                      </>
                    )}
                  </p>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveEq("1.3")}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveEq("1.3");
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]"
                  >
                    <LatexEquation number="1.3" highlighted={activeEq === "1.3"}>
                      <LatexOp symbol="∫" lower={<span>0</span>} upper={<span>∞</span>} />
                      <span>e</span>
                      <sup>−γt</sup>
                      <span>‖K</span>
                      <sup>t</sup>
                      <span>μ₀ − π*‖</span>
                      <sub>TV</sub>
                      <span>dt ≤</span>
                      <LatexFrac num={<span>1</span>} den={<span>γ · √(2 π_min)</span>} />
                    </LatexEquation>
                  </div>
                </LatexTheoremBox>

                <LatexTheoremBox kind="proof" locale={locale} collapsible defaultOpen showQed>
                  <ol className="list-decimal space-y-1.5 pl-5 text-sm">
                    <li>
                      {isZh
                        ? "由 Cauchy–Schwarz 不等式，2‖Kᵗμ₀ − π*‖_TV ≤ ‖Kᵗ(μ₀/π* − 1)‖_{L²(π*)}。"
                        : "By Cauchy–Schwarz, 2‖Kᵗμ₀ − π*‖_TV ≤ ‖Kᵗ(μ₀/π* − 1)‖_{L²(π*)}."}
                    </li>
                    <li>
                      {isZh
                        ? "反复应用引理 2.1 得衰减因子 (1 − γ)ᵗ ≤ e^{-γt}，且初值范数受 1/√π_min 控制。"
                        : "Iterating Lemma 2.1 yields factor (1 − γ)ᵗ ≤ e^{-γt} with initial norm bounded by 1/√π_min."}
                    </li>
                    <li>
                      {isZh
                        ? "在 [0, ∞) 上对指数项积分即得式 (1.3)，并导出下节的离散步数上界 (1.4)。"
                        : "Integrating the exponential over [0, ∞) establishes (1.3) and implies the discrete horizon (1.4)."}
                    </li>
                  </ol>
                </LatexTheoremBox>
              </section>

              {/* Section 3: Clean-Room Convergence Diagram + Equation 1.4 */}
              <section className="ltx-avoid-break mb-4">
                <h2 className="ltx-display mb-2 text-base font-bold text-[var(--ltx-ink)]">
                  {isZh
                    ? "3. 校验步数上界与收敛图版"
                    : "3. Verification Horizon & Convergence Figure"}
                </h2>

                <figure
                  style={{
                    borderColor: "var(--ltx-rule)",
                    backgroundColor: "var(--ltx-bg)",
                  }}
                  className="my-3 border p-4"
                >
                  <svg
                    viewBox="0 0 420 148"
                    className="h-auto w-full"
                    role="img"
                    aria-label={
                      isZh
                        ? "不同谱隙下的残差指数衰减曲线"
                        : "Residual decay curves across spectral gaps"
                    }
                  >
                    {/* Hairline Grid & Axes */}
                    <line
                      x1="42"
                      y1="18"
                      x2="42"
                      y2="120"
                      stroke="var(--ltx-rule-strong)"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="42"
                      y1="120"
                      x2="396"
                      y2="120"
                      stroke="var(--ltx-rule-strong)"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="42"
                      y1="52"
                      x2="396"
                      y2="52"
                      stroke="var(--ltx-rule-faint)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="42"
                      y1="86"
                      x2="396"
                      y2="86"
                      stroke="var(--ltx-rule-faint)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />

                    {/* Curves for γ = 0.15 (muted), γ = 0.30 (ink), γ = 0.45 (cobalt) */}
                    <path
                      d="M42 22 C110 38, 210 64, 392 98"
                      fill="none"
                      stroke="var(--ltx-ink-muted)"
                      strokeWidth="1.35"
                      strokeDasharray="4 3"
                    />
                    <path
                      d="M42 22 C96 54, 180 94, 392 115"
                      fill="none"
                      stroke="var(--ltx-ink)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M42 22 C78 72, 145 109, 392 119"
                      fill="none"
                      stroke="var(--ltx-cobalt)"
                      strokeWidth="2"
                    />

                    {/* Labels */}
                    <text
                      x="12"
                      y="25"
                      fill="var(--ltx-ink-muted)"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      1.0
                    </text>
                    <text
                      x="12"
                      y="122"
                      fill="var(--ltx-ink-muted)"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      0.0
                    </text>
                    <text
                      x="372"
                      y="136"
                      fill="var(--ltx-ink-muted)"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      t →
                    </text>
                    <text
                      x="275"
                      y="75"
                      fill="var(--ltx-ink-muted)"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      γ = 0.15
                    </text>
                    <text x="245" y="102" fill="var(--ltx-ink)" fontSize="9" fontFamily="monospace">
                      γ = 0.30
                    </text>
                    <text
                      x="148"
                      y="112"
                      fill="var(--ltx-cobalt)"
                      fontSize="9.5"
                      fontWeight="600"
                      fontFamily="monospace"
                    >
                      γ = 0.45 (Eq. 1.3)
                    </text>
                  </svg>
                  <figcaption className="mt-2 text-center text-xs text-[var(--ltx-ink-muted)]">
                    <strong className="font-semibold text-[var(--ltx-ink)]">
                      {isZh ? "图 1." : "Figure 1."}
                    </strong>{" "}
                    {isZh
                      ? "不同谱隙 γ 下未闭合叶测度 ‖Kᵗμ₀ − π*‖_TV 的几何收敛曲线。"
                      : "Geometric decay of open-leaf total variation ‖Kᵗμ₀ − π*‖_TV across spectral gap values γ."}
                  </figcaption>
                </figure>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveEq("1.4")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveEq("1.4");
                    }
                  }}
                  className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]"
                >
                  <LatexEquation number="1.4" highlighted={activeEq === "1.4"}>
                    <em className="ltx-math">T</em>
                    <sub>verify</sub>
                    <span>(ε) = ⌈</span>
                    <LatexFrac num={<span>1</span>} den={<span>γ</span>} />
                    <span>· ln(</span>
                    <LatexFrac num={<span>1</span>} den={<span>ε · √(2 π_min)</span>} />
                    <span>) ⌉</span>
                  </LatexEquation>
                </div>
              </section>
            </div>

            {/* Numbered Bibliography & Interactive Citation Target List */}
            <section
              style={{ borderColor: "var(--ltx-rule-strong)" }}
              className="mt-8 border-t pt-5"
            >
              <h2 className="ltx-smallcaps mb-3 text-xs font-bold tracking-[0.12em] text-[var(--ltx-ink)]">
                {isZh ? "参考文献 · REFERENCES [1]–[4]" : "References [1]–[4]"}
              </h2>
              <ol className="space-y-2 text-xs leading-relaxed text-[var(--ltx-ink-secondary)]">
                {REFERENCES.map((ref) => {
                  const isActive = activeRef === ref.id;
                  return (
                    <li
                      key={`${ref.id}-${isActive ? flashTick : 0}`}
                      ref={(node) => {
                        refNodes.current[ref.id] = node;
                      }}
                      onClick={() => setActiveRef(ref.id)}
                      style={{
                        borderColor: isActive
                          ? "var(--ltx-cobalt-border)"
                          : "var(--ltx-rule-faint)",
                      }}
                      className={`cursor-pointer rounded-[2px] border px-3 py-2 ${isActive ? "ltx-cite-flash" : ""}`}
                    >
                      <span className="ltx-mono mr-2 font-semibold text-[var(--ltx-cobalt)]">
                        [{ref.id}]
                      </span>
                      <span className="font-medium text-[var(--ltx-ink)]">{ref.authors}</span>,{" "}
                      <span>“{ref.title},”</span> <em className="italic">{ref.venue}</em>,{" "}
                      {ref.year}.
                    </li>
                  );
                })}
              </ol>
            </section>
          </article>

          {/* Right Live Theorem & Equation Inspector */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            {/* Equation Selector & Inspector Card */}
            <div
              style={{
                borderColor: "var(--ltx-rule)",
                backgroundColor: "var(--ltx-bg-elevated)",
                borderRadius: "var(--ltx-radius-subtle)",
              }}
              className="border p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="ltx-smallcaps inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ltx-cobalt)]">
                  <LatexIcon icon={Sigma} size="sm" />
                  <span>{isZh ? "公式与定理实时检视器" : "Live Equation Inspector"}</span>
                </span>
                <LatexBadge tone="cobalt">Eq. ({currentEq.num})</LatexBadge>
              </div>

              <div className="mb-4 flex flex-wrap gap-1.5">
                {(["1.1", "1.2", "1.3", "1.4"] as const).map((num) => (
                  <LatexButton
                    key={num}
                    size="sm"
                    variant={activeEq === num ? "cobalt" : "outline"}
                    onClick={() => setActiveEq(num)}
                  >
                    <LatexIcon icon={Hash} size="xs" />
                    <span>({num})</span>
                  </LatexButton>
                ))}
              </div>

              <h3 className="ltx-display text-base font-bold text-[var(--ltx-ink)]">
                {isZh ? currentEq.title.zh : currentEq.title.en}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ltx-ink-secondary)]">
                {isZh ? currentEq.note.zh : currentEq.note.en}
              </p>

              {showTexSource ? (
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="ltx-mono inline-flex items-center gap-1 text-[10px] uppercase text-[var(--ltx-ink-muted)]">
                      <LatexIcon icon={FileCode2} size="xs" />
                      <span>LaTeX Source</span>
                    </span>
                    <LatexButton size="sm" variant="ghost" onClick={handleCopyTex}>
                      <LatexIcon icon={copiedTex ? Check : Copy} size="xs" />
                      <span>
                        {copiedTex ? (isZh ? "已复制" : "Copied") : isZh ? "复制源码" : "Copy TeX"}
                      </span>
                    </LatexButton>
                  </div>
                  <pre
                    style={{
                      borderColor: "var(--ltx-rule)",
                      backgroundColor: "var(--ltx-bg-code)",
                      color: "var(--ltx-ink)",
                    }}
                    className="ltx-mono overflow-x-auto rounded-[2px] border p-3 text-[11px] leading-relaxed"
                  >
                    {currentEq.tex}
                  </pre>
                </div>
              ) : null}
            </div>

            {/* Active Citation Inspector Card */}
            <div
              style={{
                borderColor: "var(--ltx-rule)",
                backgroundColor: "var(--ltx-bg-surface)",
                borderRadius: "var(--ltx-radius-subtle)",
              }}
              className="border p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="ltx-smallcaps inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ltx-ink)]">
                  <LatexIcon icon={Quote} size="sm" className="text-[var(--ltx-cobalt)]" />
                  <span>{isZh ? "当前聚焦引文" : "Focused Citation"}</span>
                </span>
                <span className="ltx-mono text-xs font-semibold text-[var(--ltx-cobalt)]">
                  [{currentRef.id}]
                </span>
              </div>

              <div className="mb-3 flex flex-wrap gap-1.5">
                {REFERENCES.map((r) => (
                  <LatexCitation
                    key={r.id}
                    number={r.id}
                    active={activeRef === r.id}
                    onClick={() => jumpToCitation(r.id)}
                  />
                ))}
              </div>

              <div className="text-sm font-semibold text-[var(--ltx-ink)]">{currentRef.title}</div>
              <div className="mt-1 text-xs text-[var(--ltx-ink-muted)]">{currentRef.authors}</div>
              <div className="mt-1 text-xs italic text-[var(--ltx-ink-secondary)]">
                {currentRef.venue} ({currentRef.year})
              </div>
              <div
                style={{ borderColor: "var(--ltx-rule-faint)" }}
                className="ltx-mono mt-3 flex items-center justify-between border-t pt-2.5 text-[11px] text-[var(--ltx-ink-muted)]"
              >
                <span>\cite&#123;{currentRef.key}&#125;</span>
                <span className="inline-flex items-center gap-1 text-[var(--ltx-cobalt)]">
                  <LatexIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "已定位脚注" : "Linked"}</span>
                </span>
              </div>
            </div>

            {/* Symbol Glossary Quick Legend */}
            <div
              style={{
                borderColor: "var(--ltx-rule)",
                backgroundColor: "var(--ltx-bg-paper)",
                borderRadius: "var(--ltx-radius-subtle)",
              }}
              className="border p-4"
            >
              <div className="ltx-smallcaps mb-2 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ltx-ink)]">
                <LatexIcon icon={Sparkles} size="xs" className="text-[var(--ltx-cobalt)]" />
                <span>{isZh ? "核心数学符号表" : "Notation Glossary"}</span>
              </div>
              <dl className="space-y-1.5 text-xs text-[var(--ltx-ink-secondary)]">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="ltx-math font-semibold text-[var(--ltx-ink)]">γ = 1 − λ₁</dt>
                  <dd className="text-right text-[var(--ltx-ink-muted)]">
                    {isZh ? "转移核绝对谱隙" : "Kernel spectral gap"}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="ltx-math font-semibold text-[var(--ltx-ink)]">ℰ(f, f)</dt>
                  <dd className="text-right text-[var(--ltx-ink-muted)]">
                    {isZh ? "Dirichlet 二次能量" : "Dirichlet energy form"}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="ltx-math font-semibold text-[var(--ltx-ink)]">‖·‖_TV</dt>
                  <dd className="text-right text-[var(--ltx-ink-muted)]">
                    {isZh ? "概率测度全变差范数" : "Total-variation norm"}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
