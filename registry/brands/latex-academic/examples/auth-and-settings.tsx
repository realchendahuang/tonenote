import {
  AlertCircle,
  BookOpen,
  Check,
  FileText,
  KeyRound,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  LatexBadge,
  LatexButton,
  LatexCitation,
  LatexColumnSwitch,
  LatexEquation,
  LatexFrac,
  LatexIcon,
  LatexInput,
  LatexSealMark,
  LatexTabs,
  LatexTheoremBox,
  LatexToggle,
  type LatexLocale,
} from "../primitives";

type PortalRole = "author" | "reviewer";
type FontPointSize = "10pt" | "11pt" | "12pt";
type EqNumberMode = "section" | "sequential";
type BibStyle = "ams" | "ieee" | "alpha";

interface FormErrors {
  email?: string;
  orcid?: string;
  passphrase?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ORCID_RE = /^(\d{4}-\d{4}-\d{4}-\d{3}[\dX]|AFC-[A-Z0-9-]{4,})$/i;

export default function LatexAcademicAuthAndSettings({ locale = "zh" }: { locale?: LatexLocale }) {
  const isZh = locale === "zh";

  // Submission / Reviewer Portal Auth State
  const [role, setRole] = React.useState<PortalRole>("reviewer");
  const [email, setEmail] = React.useState("q.lin@meridian-fc.org");
  const [orcid, setOrcid] = React.useState("0000-0002-1825-0097");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // TeX Typesetting Preferences State
  const [fontSize, setFontSize] = React.useState<FontPointSize>("11pt");
  const [columns, setColumns] = React.useState<1 | 2>(1);
  const [eqNumbering, setEqNumbering] = React.useState<EqNumberMode>("section");
  const [bibStyle, setBibStyle] = React.useState<BibStyle>("ams");
  const [showQed, setShowQed] = React.useState(true);
  const [showRunningHead, setShowRunningHead] = React.useState(true);
  const [colorLinks, setColorLinks] = React.useState(true);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的学术机构邮箱（例如 q.lin@meridian-fc.org）。"
        : "Enter a valid institutional email address (e.g. q.lin@meridian-fc.org).";
    }
    if (!ORCID_RE.test(orcid.trim())) {
      next.orcid = isZh
        ? "请输入标准 16 位 ORCID（如 0000-0002-1825-0097）或审稿码 AFC-*。"
        : "Enter a 16-digit ORCID (0000-0002-1825-0097) or AFC-* desk code.";
    }
    if (passphrase.trim().length < 6) {
      next.passphrase = isZh
        ? "请输入至少 6 位审稿台口令以通过核验。"
        : "Enter your editorial passphrase (at least 6 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSignedIn(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 320);
  };

  const fillDemo = () => {
    setEmail("q.lin@meridian-fc.org");
    setOrcid("0000-0002-1825-0097");
    setPassphrase("knuth-tex-2026");
    setErrors({});
  };

  const previewFontPx = fontSize === "10pt" ? "13px" : fontSize === "12pt" ? "15.5px" : "14px";
  const previewEqTag = eqNumbering === "section" ? "1.1" : "1";
  const previewCiteLabel = bibStyle === "alpha" ? "KP81" : bibStyle === "ieee" ? "1" : "1";

  return (
    <div className="ltx-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1140px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Editorial Portal Header */}
        <header
          style={{ borderColor: "var(--ltx-rule-strong)" }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 pb-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <LatexSealMark className="h-8 w-8 shrink-0 text-[var(--ltx-ink)]" />
            <div className="min-w-0">
              <p className="ltx-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ltx-cobalt)]">
                {isZh ? "投稿与同行评议门户 · 排印偏好" : "EDITORIAL SUBMISSION PORTAL & TEX PREFS"}
              </p>
              <h1 className="ltx-display text-2xl font-bold text-[var(--ltx-ink)] sm:text-3xl">
                {isZh ? "形式计算年刊 · 作者与审稿人工作台" : "Annals of Formal Computation — Desk"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LatexBadge tone="cobalt">VOL. 43, NO. 1 · OPEN</LatexBadge>
            <LatexBadge tone={signedIn ? "definition" : "muted"}>
              <LatexIcon icon={signedIn ? UserCheck : KeyRound} size="xs" />
              <span>
                {signedIn
                  ? isZh
                    ? "已核验登录"
                    : "Verified Session"
                  : isZh
                    ? "等待身份核验"
                    : "Sign-In Required"}
              </span>
            </LatexBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* LEFT: Reviewer / Author Portal Sign-In Card */}
          <section
            style={{
              borderColor: "var(--ltx-rule)",
              backgroundColor: "var(--ltx-bg-elevated)",
              borderRadius: "var(--ltx-radius-subtle)",
            }}
            className="min-w-0 border p-5 sm:p-6 lg:col-span-5"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5">
                <LatexIcon icon={ShieldCheck} size="sm" className="text-[var(--ltx-cobalt)]" />
                <h2 className="ltx-display text-lg font-bold text-[var(--ltx-ink)]">
                  {isZh ? "审稿人与作者身份核验" : "Editorial Desk Sign-In"}
                </h2>
              </div>
              <LatexTabs
                value={role}
                onChange={setRole}
                options={[
                  { value: "reviewer", label: isZh ? "审稿人" : "Reviewer" },
                  { value: "author", label: isZh ? "作者投稿" : "Author" },
                ]}
              />
            </div>

            {signedIn ? (
              <div className="ltx-proof-unfold space-y-4">
                <div
                  style={{
                    borderColor: "var(--ltx-definition-accent)",
                    backgroundColor: "var(--ltx-definition-soft)",
                  }}
                  className="rounded-[2px] border p-4"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ltx-definition-accent)]">
                    <LatexIcon icon={Check} size="sm" />
                    <span>
                      {isZh
                        ? role === "reviewer"
                          ? "双盲审稿席位已激活"
                          : "作者投稿通道已就绪"
                        : role === "reviewer"
                          ? "Double-Blind Reviewer Desk Active"
                          : "Author Submission Channel Ready"}
                    </span>
                  </div>
                  <p className="ltx-mono mt-1.5 text-xs text-[var(--ltx-ink-secondary)]">
                    {email} · ORCID {orcid}
                  </p>
                </div>

                <div
                  style={{ borderColor: "var(--ltx-rule)" }}
                  className="divide-y rounded-[2px] border"
                >
                  {[
                    {
                      code: "AFC-2026-0431",
                      title: isZh
                        ? "有限域多线性承诺的紧致归约"
                        : "Tight Reductions for Multilinear Commitments",
                      due: isZh ? "截止 2026-12-08" : "Due 08 Dec 2026",
                    },
                    {
                      code: "AFC-2026-0439",
                      title: isZh
                        ? "无依赖图上的并行 TeX 断页算法"
                        : "Parallel TeX Pagination on Acyclic Graphs",
                      due: isZh ? "截止 2026-12-19" : "Due 19 Dec 2026",
                    },
                  ].map((ms) => (
                    <div
                      key={ms.code}
                      style={{ borderColor: "var(--ltx-rule-faint)" }}
                      className="flex items-start justify-between gap-3 p-3.5"
                    >
                      <div className="min-w-0">
                        <div className="ltx-mono text-xs font-semibold text-[var(--ltx-cobalt)]">
                          {ms.code}
                        </div>
                        <div className="mt-0.5 text-sm font-medium text-[var(--ltx-ink)]">
                          {ms.title}
                        </div>
                      </div>
                      <span className="ltx-mono shrink-0 text-[11px] text-[var(--ltx-ink-muted)]">
                        {ms.due}
                      </span>
                    </div>
                  ))}
                </div>

                <LatexButton
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSignedIn(false);
                    setPassphrase("");
                  }}
                >
                  <span>{isZh ? "退出审稿台会话" : "Sign Out of Desk"}</span>
                </LatexButton>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-4">
                {Object.keys(errors).length > 0 ? (
                  <div
                    role="alert"
                    style={{
                      borderColor: "var(--ltx-crimson)",
                      backgroundColor: "var(--ltx-crimson-soft)",
                      color: "var(--ltx-crimson)",
                    }}
                    className="flex items-start gap-2 rounded-[2px] border p-3 text-xs font-medium"
                  >
                    <LatexIcon icon={AlertCircle} size="sm" className="mt-0.5" />
                    <span>
                      {isZh
                        ? "核验未通过：请修正标红字段后重新提交，或点击下方填入演示凭据。"
                        : "Validation failed: correct the highlighted fields or use Demo Autofill below."}
                    </span>
                  </div>
                ) : null}

                <LatexInput
                  type="email"
                  label={isZh ? "机构电子邮箱" : "INSTITUTIONAL EMAIL"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  error={errors.email}
                  placeholder="name@meridian-fc.org"
                />

                <LatexInput
                  mono
                  label={isZh ? "ORCID 编号或审稿码" : "ORCID OR DESK CODE"}
                  value={orcid}
                  onChange={(e) => {
                    setOrcid(e.target.value);
                    if (errors.orcid) setErrors((prev) => ({ ...prev, orcid: undefined }));
                  }}
                  error={errors.orcid}
                  hint={
                    isZh
                      ? "支持 0000-0002-1825-0097 或 AFC-REV-2026"
                      : "Accepts 0000-0002-1825-0097 or AFC-REV-2026"
                  }
                />

                <LatexInput
                  type="password"
                  label={isZh ? "审稿台口令" : "EDITORIAL PASSPHRASE"}
                  value={passphrase}
                  onChange={(e) => {
                    setPassphrase(e.target.value);
                    if (errors.passphrase)
                      setErrors((prev) => ({ ...prev, passphrase: undefined }));
                  }}
                  error={errors.passphrase}
                  placeholder={isZh ? "输入至少 6 位口令..." : "At least 6 characters..."}
                />

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <LatexButton
                    type="submit"
                    variant="cobalt"
                    loading={submitting}
                    className="flex-1"
                  >
                    <LatexIcon icon={FileText} size="xs" />
                    <span>
                      {submitting
                        ? isZh
                          ? "正在核验凭据..."
                          : "Verifying..."
                        : isZh
                          ? "进入编审工作台"
                          : "Enter Editorial Desk"}
                    </span>
                  </LatexButton>
                  <LatexButton type="button" variant="outline" onClick={fillDemo}>
                    <span>{isZh ? "填入演示凭据" : "Demo Autofill"}</span>
                  </LatexButton>
                </div>
              </form>
            )}
          </section>

          {/* RIGHT: TeX Typesetting Preferences & Live Manuscript Preview Card */}
          <section className="min-w-0 space-y-5 lg:col-span-7">
            <div
              style={{
                borderColor: "var(--ltx-rule)",
                backgroundColor: "var(--ltx-bg-surface)",
                borderRadius: "var(--ltx-radius-subtle)",
              }}
              className="border p-5"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5">
                  <LatexIcon
                    icon={SlidersHorizontal}
                    size="sm"
                    className="text-[var(--ltx-cobalt)]"
                  />
                  <h2 className="ltx-display text-lg font-bold text-[var(--ltx-ink)]">
                    {isZh ? "TeX 稿纸排印引擎偏好" : "TeX Typesetting Preferences"}
                  </h2>
                </div>
                <span className="ltx-mono text-[11px] text-[var(--ltx-ink-muted)]">
                  \documentclass[{fontSize},{columns === 2 ? "twocolumn" : "onecolumn"}
                  ]&#123;article&#125;
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <div className="ltx-smallcaps mb-1.5 text-xs font-semibold text-[var(--ltx-ink-secondary)]">
                    {isZh ? "正文基准字号" : "Body Point Size"}
                  </div>
                  <LatexTabs
                    value={fontSize}
                    onChange={setFontSize}
                    options={[
                      { value: "10pt", label: "10pt" },
                      { value: "11pt", label: "11pt" },
                      { value: "12pt", label: "12pt" },
                    ]}
                  />
                </div>

                <div className="min-w-0">
                  <div className="ltx-smallcaps mb-1.5 text-xs font-semibold text-[var(--ltx-ink-secondary)]">
                    {isZh ? "期刊分栏模式" : "Column Layout"}
                  </div>
                  <LatexColumnSwitch columns={columns} onChange={setColumns} locale={locale} />
                </div>

                <div className="min-w-0">
                  <div className="ltx-smallcaps mb-1.5 text-xs font-semibold text-[var(--ltx-ink-secondary)]">
                    {isZh ? "公式编号规则" : "Equation Numbering"}
                  </div>
                  <LatexTabs
                    value={eqNumbering}
                    onChange={setEqNumbering}
                    options={[
                      { value: "section", label: isZh ? "按节 (1.1)" : "Section (1.1)" },
                      { value: "sequential", label: isZh ? "顺序 (1)" : "Sequential (1)" },
                    ]}
                  />
                </div>

                <div className="min-w-0">
                  <div className="ltx-smallcaps mb-1.5 text-xs font-semibold text-[var(--ltx-ink-secondary)]">
                    {isZh ? "参考文献样式" : "Bibliography Style"}
                  </div>
                  <LatexTabs
                    value={bibStyle}
                    onChange={setBibStyle}
                    options={[
                      { value: "ams", label: "AMS" },
                      { value: "ieee", label: "IEEE" },
                      { value: "alpha", label: "Alpha [KP81]" },
                    ]}
                  />
                </div>
              </div>

              <div
                style={{ borderColor: "var(--ltx-rule)" }}
                className="mt-4 grid grid-cols-1 gap-3 border-t pt-4 sm:grid-cols-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--ltx-ink-secondary)]">
                    {isZh ? "Halmos 证毕符 □" : "Halmos QED □"}
                  </span>
                  <LatexToggle
                    checked={showQed}
                    onChange={setShowQed}
                    ariaLabel={isZh ? "切换 Halmos 证毕符显示" : "Toggle Halmos QED tombstone"}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--ltx-ink-secondary)]">
                    {isZh ? "钴蓝引文着墨" : "Cobalt Hyperref"}
                  </span>
                  <LatexToggle
                    checked={colorLinks}
                    onChange={setColorLinks}
                    ariaLabel={
                      isZh ? "切换学术钴蓝引文着墨" : "Toggle cobalt hyperref citation color"
                    }
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--ltx-ink-secondary)]">
                    {isZh ? "页眉书名栏" : "Running Header"}
                  </span>
                  <LatexToggle
                    checked={showRunningHead}
                    onChange={setShowRunningHead}
                    ariaLabel={isZh ? "切换页眉书名栏显示" : "Toggle running folio header"}
                  />
                </div>
              </div>
            </div>

            {/* Live Typeset Manuscript Preview Card */}
            <div className="ltx-paper-sheet p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="ltx-mono inline-flex items-center gap-1.5 text-[11px] uppercase text-[var(--ltx-cobalt)]">
                  <LatexIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "实时稿纸排版预览" : "LIVE MANUSCRIPT PROOF SHEET"}</span>
                </span>
                <span className="ltx-mono text-[11px] text-[var(--ltx-ink-muted)]">
                  {fontSize} · {columns === 2 ? "twocolumn" : "onecolumn"} ·{" "}
                  {bibStyle.toUpperCase()}
                </span>
              </div>

              {showRunningHead ? (
                <div
                  style={{ borderColor: "var(--ltx-rule)" }}
                  className="ltx-smallcaps mb-4 flex items-center justify-between border-b pb-1.5 text-[11px] text-[var(--ltx-ink-muted)]"
                >
                  <span>
                    {isZh
                      ? "形式计算年刊 · 样张预览"
                      : "Annals of Formal Computation · Galley Proof"}
                  </span>
                  <span className="ltx-mono">p. 14</span>
                </div>
              ) : null}

              <div
                style={{ fontSize: previewFontPx }}
                className={columns === 2 ? "ltx-twocol leading-[1.68]" : "leading-[1.68]"}
              >
                <p className="mb-3 text-[var(--ltx-ink-secondary)]">
                  {isZh ? (
                    <>
                      本预览区严格同步上方 TeX 宏包参数：当前采用{" "}
                      <strong className="font-semibold text-[var(--ltx-ink)]">{fontSize}</strong>{" "}
                      衬线正文与{" "}
                      <strong className="font-semibold text-[var(--ltx-ink)]">
                        {eqNumbering === "section" ? "按节公式编号" : "全局顺序编号"}
                      </strong>
                      {colorLinks ? (
                        <LatexCitation number={previewCiteLabel} />
                      ) : (
                        <span className="ltx-mono ml-1 text-[0.82em] text-[var(--ltx-ink)]">
                          [{previewCiteLabel}]
                        </span>
                      )}
                      。
                    </>
                  ) : (
                    <>
                      This live galley proof tracks your active TeX preamble at{" "}
                      <strong className="font-semibold text-[var(--ltx-ink)]">{fontSize}</strong>{" "}
                      with{" "}
                      <strong className="font-semibold text-[var(--ltx-ink)]">
                        {eqNumbering === "section" ? "section-scoped" : "sequential"}
                      </strong>{" "}
                      equation tags
                      {colorLinks ? (
                        <LatexCitation number={previewCiteLabel} />
                      ) : (
                        <span className="ltx-mono ml-1 text-[0.82em] text-[var(--ltx-ink)]">
                          [{previewCiteLabel}]
                        </span>
                      )}
                      .
                    </>
                  )}
                </p>

                <LatexTheoremBox
                  kind="theorem"
                  number={eqNumbering === "section" ? "1.1" : "1"}
                  locale={locale}
                  showQed={showQed}
                >
                  <p>
                    {isZh
                      ? "在给定谱隙 γ > 0 条件下，单步误差满足如下收缩恒等式："
                      : "Under strict spectral gap γ > 0, the one-step residual satisfies:"}
                  </p>
                  <LatexEquation number={previewEqTag}>
                    <span>‖</span>
                    <em className="ltx-math">r</em>
                    <sub>k+1</sub>
                    <span>‖ ≤</span>
                    <LatexFrac num={<span>1 − γ</span>} den={<span>1 + δ</span>} />
                    <span>· ‖</span>
                    <em className="ltx-math">r</em>
                    <sub>k</sub>
                    <span>‖</span>
                  </LatexEquation>
                </LatexTheoremBox>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
