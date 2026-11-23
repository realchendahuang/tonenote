import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  RotateCcw,
  Scale,
} from "lucide-react";
import {
  DfrAlert,
  DfrBadge,
  DfrButton,
  DfrCallout,
  DfrIcon,
  type DfrLocale,
  DfrPortalHeader,
  DfrStepper,
  DfrTextField,
} from "../primitives";

type ApplicantKind = "resident" | "student" | "senior";

interface GuidanceFaq {
  id: string;
  title: { zh: string; en: string };
  body: { zh: string; en: string };
  statute: string;
}

const GUIDANCE_ACCORDION: GuidanceFaq[] = [
  {
    id: "acc-validity",
    title: {
      zh: "电子居住证明的法定有效期是多久？",
      en: "How long is an electronically sealed residence certificate valid?",
    },
    body: {
      zh: "电子居住证明自签发之日起 3 个月内有效，内置 PAdES 电子签章与二维码核验通道，与窗口纸质原件具有同等行政效力。",
      en: "Certificates remain valid for 3 months from issue date. Each PDF carries a PAdES electronic seal carrying identical administrative force to paper extracts.",
    },
    statute: "Art. R.113-8",
  },
  {
    id: "acc-documents",
    title: {
      zh: "哪些账单可作为常住地址佐证材料？",
      en: "Which supporting documents qualify as proof of residence?",
    },
    body: {
      zh: "系统接受近 90 天内出具的水电燃气账单、市政住房税单、正规租房收据或经核验的寄宿声明；不支持手机话费账单或银行流水截图。",
      en: "Accepted proofs include utility bills, municipal housing tax notices, official rent receipts, or verified host attestations issued within 90 days. Mobile phone bills are not accepted.",
    },
    statute: "Arr. 2024-09",
  },
  {
    id: "acc-rgaa",
    title: {
      zh: "无法在线提交时如何申请无障碍人工协助？",
      en: "How can citizens request assisted or accessible filing?",
    },
    body: {
      zh: "您可拨打免费市政专线 39 39 预约手语或通俗易读协助，也可携带证件前往任意市政公共服务站（Maison Civique）由专员代录。",
      en: "Call toll-free helpline 39 39 for sign-language or plain-language assistance, or visit any local Maison Civique counter for in-person guided filing.",
    },
    statute: "RGAA 4.1",
  },
  {
    id: "acc-privacy",
    title: {
      zh: "提交的个人身份与证明材料将保存多久？",
      en: "How long are submitted identity records and scans retained?",
    },
    body: {
      zh: "所有上传材料仅用于本次资格核验，办结归档后最长保留 12 个月，到期自动脱敏销毁，您亦可随时在「政务通行与无障碍」中导出审计记录。",
      en: "Uploaded proofs are processed strictly for eligibility verification and purged automatically 12 months after closure. Full access logs remain auditable in Civic Access.",
    },
    statute: "RGPD Art. 6",
  },
];

export default function FranceDsfrStepperGuidanceExample({
  locale = "zh",
}: {
  locale?: DfrLocale;
}) {
  const isZh = locale === "zh";

  const [step, setStep] = React.useState<1 | 2 | 3 | 4>(1);
  const [applicantKind, setApplicantKind] = React.useState<ApplicantKind>("resident");
  const [eligibleConfirmed, setEligibleConfirmed] = React.useState(true);

  const [fullName, setFullName] = React.useState("Camille Laurent");
  const [civicId, setCivicId] = React.useState("CIV-7501-8842");
  const [postalCode, setPostalCode] = React.useState("75005");
  const [email, setEmail] = React.useState("camille.laurent@citoyen-demo.org");

  const [checkedDocs, setCheckedDocs] = React.useState<Record<string, boolean>>({
    identity: true,
    utility: true,
    declaration: true,
  });

  const [stepError, setStepError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [receiptRef, setReceiptRef] = React.useState<string | null>(null);
  const [openAccId, setOpenAccId] = React.useState<string>("acc-validity");

  const stepTitles = isZh
    ? [
        "资格核验与适用情形",
        "申请人身份信息填写",
        "证明材料核对与声明",
        "核对提交与电子回执",
      ]
    : [
        "Eligibility & Filing Category",
        "Applicant Identity Details",
        "Supporting Document Checklist",
        "Summary & Official Receipt",
      ];

  const docItems = [
    {
      id: "identity",
      title: isZh ? "有效公民身份证或护照核验状态" : "Valid National ID or Passport Verification",
      detail: isZh
        ? "已通过 Accès Civique 实名通道自动关联"
        : "Linked automatically via verified Accès Civique session",
    },
    {
      id: "utility",
      title: isZh ? "近 90 日常住地址账单（PDF / JPG）" : "Utility or Municipal Bill (< 90 days)",
      detail: isZh
        ? "已附带：facture-energie-2026-05.pdf (182 KB)"
        : "Attached: facture-energie-2026-05.pdf (182 KB)",
    },
    {
      id: "declaration",
      title: isZh ? "真实居住地法定荣誉声明" : "Statutory Honor Declaration of Primary Residence",
      detail: isZh
        ? "我确认所填地址为本人当前主要合法居所"
        : "I attest that the declared address is my primary lawful residence",
    },
  ];

  const validateAndNext = () => {
    setStepError(null);
    setFieldErrors({});

    if (step === 1) {
      if (!eligibleConfirmed) {
        setStepError(
          isZh
            ? "请先勾选确认您满足本项公共服务的常住地申办资格。"
            : "Confirm that you meet the primary residence eligibility criteria before continuing."
        );
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      const nextErrs: Record<string, string> = {};
      if (fullName.trim().length < 2) {
        nextErrs.fullName = isZh
          ? "请输入至少 2 个字符的申请人法定姓名"
          : "Enter your full legal name (minimum 2 characters)";
      }
      if (!/^CIV-\d{4}-\d{4}$/.test(civicId.trim())) {
        nextErrs.civicId = isZh
          ? "公民编号需符合 CIV-XXXX-XXXX 格式（如 CIV-7501-8842）"
          : "Civic ID must match CIV-XXXX-XXXX (e.g. CIV-7501-8842)";
      }
      if (!/^\d{5}$/.test(postalCode.trim())) {
        nextErrs.postalCode = isZh
          ? "请输入 5 位邮政编码（如 75005）"
          : "Enter a 5-digit postal code (e.g. 75005)";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        nextErrs.email = isZh
          ? "请输入有效的通知电子邮箱地址"
          : "Enter a valid contact email address";
      }
      if (Object.keys(nextErrs).length > 0) {
        setFieldErrors(nextErrs);
        setStepError(
          isZh
            ? "请修正下方标记为错误底线的表单字段后继续。"
            : "Correct the highlighted bottom-bordered fields below before advancing."
        );
        return;
      }
      setStep(3);
      return;
    }

    if (step === 3) {
      const missing = docItems.filter((item) => !checkedDocs[item.id]);
      if (missing.length > 0) {
        setStepError(
          isZh
            ? `尚有 ${missing.length} 项必备证明材料未勾选确认，请完成核对后再进入最终汇总。`
            : `${missing.length} mandatory checklist item(s) remain unchecked. Confirm all items to proceed.`
        );
        return;
      }
      setStep(4);
    }
  };

  const handleFinalSubmit = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setReceiptRef(`PCP-2026-${postalCode.slice(-2) || "75"}49`);
    }, 750);
  };

  const handleRestart = () => {
    setStep(1);
    setReceiptRef(null);
    setStepError(null);
    setFieldErrors({});
  };

  const applicantKindLabels: Record<ApplicantKind, { zh: string; en: string }> = {
    resident: { zh: "常住居民标准申办", en: "Standard Primary Resident" },
    student: { zh: "在读学生减免通道", en: "Higher-Education Student" },
    senior: { zh: "长者与优先无障碍通道", en: "Senior & Priority Access" },
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dfr-bg)",
        color: "var(--dfr-ink)",
        fontFamily: "var(--dfr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-12"
    >
      <DfrPortalHeader
        locale={locale}
        serviceTitle={
          isZh
            ? "在线申办：电子居住证明"
            : "Online Procedure: Digital Residence Certificate"
        }
        serviceTagline={
          isZh
            ? "Indicateur d'étapes 四步公共服务流与法定 Accordéon 指南"
            : "4-Step Indicateur d'étapes Civic Workflow & Official Accordéon Guidance"
        }
        rightSlot={<DfrBadge tone="blue">SVC-101 · RGAA AA</DfrBadge>}
      />

      <main className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 sm:px-6 lg:grid-cols-12">
        {/* Left 7 Columns: Signature Multi-Step Civic Service Stepper */}
        <section className="min-w-0 space-y-6 lg:col-span-7">
          <DfrStepper
            currentStep={step}
            totalSteps={4}
            currentTitle={stepTitles[step - 1]}
            nextTitle={step < 4 ? stepTitles[step] : undefined}
            locale={locale}
          />

          {stepError ? (
            <DfrAlert tone="error" title={stepError} />
          ) : null}

          {receiptRef ? (
            <div className="dfr-step-reveal space-y-5">
              <DfrAlert
                tone="success"
                title={
                  isZh
                    ? "电子居住证明申请已正式受理并签发回执"
                    : "Application Accepted & Official Receipt Issued"
                }
              >
                <p>
                  {isZh
                    ? "系统已为您生成具备法定时间戳的受理编号，电子证明副本已同步发送至您的联系邮箱。"
                    : "A time-stamped reference has been recorded and your sealed certificate copy has been dispatched by email."}
                </p>
              </DfrAlert>

              <div
                style={{
                  backgroundColor: "var(--dfr-bg-alt)",
                  borderColor: "var(--dfr-border)",
                  borderLeft: "4px solid var(--dfr-success)",
                }}
                className="space-y-3 border p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span style={{ color: "var(--dfr-ink-muted)" }} className="text-xs font-semibold">
                    {isZh ? "官方办件参考编号" : "Official Reference ID"}
                  </span>
                  <span
                    style={{
                      color: "var(--dfr-blue-ink)",
                      fontFamily: "var(--dfr-font-mono)",
                    }}
                    className="dfr-tabular text-base font-extrabold"
                  >
                    {receiptRef}
                  </span>
                </div>
                <dl
                  style={{ borderColor: "var(--dfr-border)" }}
                  className="grid gap-3 border-t pt-3 text-xs sm:grid-cols-2"
                >
                  <div>
                    <dt style={{ color: "var(--dfr-ink-muted)" }}>{isZh ? "申请人" : "Applicant"}</dt>
                    <dd className="mt-0.5 font-semibold">{fullName}</dd>
                  </div>
                  <div>
                    <dt style={{ color: "var(--dfr-ink-muted)" }}>{isZh ? "公民编号" : "Civic ID"}</dt>
                    <dd className="dfr-tabular mt-0.5 font-mono font-semibold">{civicId}</dd>
                  </div>
                </dl>
              </div>

              <DfrButton variant="secondary" onClick={handleRestart}>
                <DfrIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重新演示四步申办流程" : "Restart 4-step workflow"}</span>
              </DfrButton>
            </div>
          ) : (
            <div key={step} className="dfr-step-reveal space-y-6">
              {/* STEP 1: Eligibility */}
              {step === 1 ? (
                <div className="space-y-5">
                  <fieldset className="space-y-2.5">
                    <legend className="text-sm font-bold">
                      {isZh ? "请选择您的申办人身份类别" : "Select your filing category"}
                    </legend>
                    <div className="space-y-2">
                      {(["resident", "student", "senior"] as ApplicantKind[]).map((kind) => {
                        const selected = applicantKind === kind;
                        return (
                          <label
                            key={kind}
                            style={{
                              backgroundColor: selected
                                ? "var(--dfr-bg-blue-soft)"
                                : "var(--dfr-bg)",
                              borderColor: selected ? "var(--dfr-blue)" : "var(--dfr-border)",
                            }}
                            className="flex cursor-pointer items-center gap-3 border p-3.5 transition-colors duration-100"
                          >
                            <input
                              type="radio"
                              name="dfr-applicant-kind"
                              value={kind}
                              checked={selected}
                              onChange={() => setApplicantKind(kind)}
                              className="h-4 w-4 accent-[var(--dfr-blue)]"
                            />
                            <span className="text-sm font-semibold">
                              {isZh ? applicantKindLabels[kind].zh : applicantKindLabels[kind].en}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <label
                    style={{
                      backgroundColor: "var(--dfr-bg-alt)",
                      borderColor: "var(--dfr-border)",
                    }}
                    className="flex cursor-pointer items-start gap-3 border p-4"
                  >
                    <input
                      type="checkbox"
                      checked={eligibleConfirmed}
                      onChange={(e) => {
                        setEligibleConfirmed(e.target.checked);
                        setStepError(null);
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--dfr-blue)]"
                    />
                    <span style={{ color: "var(--dfr-ink-body)" }} className="text-xs leading-relaxed">
                      {isZh
                        ? "我已阅读并确认本人为该辖区合法常住居民，且申请用途仅限于公共行政、教育或住房核验。"
                        : "I confirm that I reside lawfully within the jurisdiction and request this certificate for official civic, housing, or educational verification."}
                    </span>
                  </label>

                  <DfrCallout
                    accent="blue"
                    title={isZh ? "法定免费服务保障" : "Statutory Zero-Fee Public Guarantee"}
                  >
                    {isZh
                      ? "通过 Portail Civique Public 办理的电子居住证明全程免费。任何第三方收费代办网站均非官方授权渠道。"
                      : "Certificates issued via Portail Civique Public are 100% free of charge. Third-party commercial filing sites are unaffiliated."}
                  </DfrCallout>
                </div>
              ) : null}

              {/* STEP 2: Identity Details */}
              {step === 2 ? (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <DfrTextField
                      id="dfr-step-fullname"
                      label={isZh ? "申请人法定姓名" : "Applicant Full Legal Name"}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      error={fieldErrors.fullName}
                    />
                    <DfrTextField
                      id="dfr-step-civid"
                      label={isZh ? "统一公民编号 (CIV)" : "Civic Identifier (CIV)"}
                      hint={isZh ? "格式：CIV-XXXX-XXXX" : "Format: CIV-XXXX-XXXX"}
                      value={civicId}
                      onChange={(e) => setCivicId(e.target.value)}
                      error={fieldErrors.civicId}
                      mono
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <DfrTextField
                      id="dfr-step-postal"
                      label={isZh ? "常住地邮政编码" : "Residence Postal Code"}
                      hint={isZh ? "5 位数字邮编" : "5-digit municipal code"}
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      error={fieldErrors.postalCode}
                      mono
                    />
                    <DfrTextField
                      id="dfr-step-email"
                      label={isZh ? "电子回执接收邮箱" : "Official Receipt Email"}
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      error={fieldErrors.email}
                    />
                  </div>
                </div>
              ) : null}

              {/* STEP 3: Document Checklist */}
              {step === 3 ? (
                <div className="space-y-5">
                  <div
                    style={{ borderColor: "var(--dfr-border)" }}
                    className="divide-y divide-[var(--dfr-border)] border"
                  >
                    {docItems.map((doc) => {
                      const isChecked = Boolean(checkedDocs[doc.id]);
                      return (
                        <label
                          key={doc.id}
                          style={{
                            backgroundColor: isChecked
                              ? "var(--dfr-bg)"
                              : "var(--dfr-bg-alt)",
                          }}
                          className="flex cursor-pointer items-start gap-3.5 p-4"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              setCheckedDocs((prev) => ({
                                ...prev,
                                [doc.id]: e.target.checked,
                              }));
                              setStepError(null);
                            }}
                            className="mt-1 h-4 w-4 shrink-0 accent-[var(--dfr-blue)]"
                          />
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="text-sm font-bold">{doc.title}</p>
                            <p style={{ color: "var(--dfr-ink-muted)" }} className="text-xs">
                              {doc.detail}
                            </p>
                          </div>
                          <DfrBadge tone={isChecked ? "success" : "warning"}>
                            {isChecked
                              ? isZh
                                ? "已核对"
                                : "Ready"
                              : isZh
                                ? "待确认"
                                : "Pending"}
                          </DfrBadge>
                        </label>
                      );
                    })}
                  </div>

                  <DfrCallout
                    accent="red"
                    title={isZh ? "刑法典第 441-1 条虚假申报警示" : "Statutory False-Declaration Notice"}
                  >
                    {isZh
                      ? "提交伪造地址账单或冒用他人公民编号属于严重违法行为。进入下一步即视为您对上述 3 项材料的真实性承担法律责任。"
                      : "Submitting altered proofs or misrepresenting civic identity carries administrative and statutory penalties. Proceeding attests that all 3 items are authentic."}
                  </DfrCallout>
                </div>
              ) : null}

              {/* STEP 4: Summary Receipt Review */}
              {step === 4 ? (
                <div className="space-y-5">
                  <div
                    style={{
                      backgroundColor: "var(--dfr-bg-alt)",
                      borderColor: "var(--dfr-border)",
                    }}
                    className="border p-5"
                  >
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.04em]">
                      {isZh ? "申办信息核对清单 (Récapitulatif)" : "Application Summary (Récapitulatif)"}
                    </h3>
                    <dl className="divide-y divide-[var(--dfr-border)] text-sm">
                      {[
                        {
                          k: isZh ? "适用类别" : "Category",
                          v: isZh
                            ? applicantKindLabels[applicantKind].zh
                            : applicantKindLabels[applicantKind].en,
                          mono: false,
                        },
                        { k: isZh ? "申请人姓名" : "Applicant Name", v: fullName, mono: false },
                        { k: isZh ? "公民编号" : "Civic Identifier", v: civicId, mono: true },
                        { k: isZh ? "常住邮编" : "Postal Code", v: postalCode, mono: true },
                        { k: isZh ? "回执邮箱" : "Receipt Email", v: email, mono: false },
                        {
                          k: isZh ? "证明材料状态" : "Supporting Proofs",
                          v: isZh ? "3 / 3 项已核对就绪" : "3 / 3 verified & attached",
                          mono: false,
                        },
                      ].map((row) => (
                        <div
                          key={row.k}
                          className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
                        >
                          <dt style={{ color: "var(--dfr-ink-muted)" }} className="text-xs font-semibold">
                            {row.k}
                          </dt>
                          <dd
                            style={{
                              fontFamily: row.mono ? "var(--dfr-font-mono)" : "var(--dfr-font-sans)",
                            }}
                            className="dfr-tabular font-semibold"
                          >
                            {row.v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              ) : null}

              {/* Step Action Controls */}
              <div
                style={{ borderColor: "var(--dfr-border)" }}
                className="flex flex-wrap items-center justify-between gap-3 border-t pt-5"
              >
                <DfrButton
                  variant="secondary"
                  disabled={step === 1 || submitting}
                  onClick={() => {
                    setStepError(null);
                    setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : 1));
                  }}
                >
                  <DfrIcon icon={ArrowLeft} size="xs" />
                  <span>{isZh ? "返回上一步" : "Previous step"}</span>
                </DfrButton>

                {step < 4 ? (
                  <DfrButton variant="primary" onClick={validateAndNext}>
                    <span>{isZh ? "保存并继续" : "Save and continue"}</span>
                    <DfrIcon icon={ArrowRight} size="xs" />
                  </DfrButton>
                ) : (
                  <DfrButton
                    variant="primary"
                    loading={submitting}
                    onClick={handleFinalSubmit}
                  >
                    {!submitting ? <DfrIcon icon={FileCheck2} size="xs" /> : null}
                    <span>
                      {submitting
                        ? isZh
                          ? "正在加盖电子签章..."
                          : "Sealing official receipt..."
                        : isZh
                          ? "确认提交并签发回执"
                          : "Submit & issue receipt"}
                    </span>
                  </DfrButton>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Right 5 Columns: Official Legal Guidance & Expandable Accordéon */}
        <aside className="min-w-0 space-y-6 lg:col-span-5">
          <div
            style={{
              backgroundColor: "var(--dfr-bg-alt)",
              borderColor: "var(--dfr-border)",
            }}
            className="space-y-4 border p-5"
          >
            <div className="flex items-center gap-2">
              <DfrIcon icon={BookOpen} size="md" className="text-[var(--dfr-blue-ink)]" />
              <div>
                <p
                  style={{ color: "var(--dfr-blue-ink)", fontFamily: "var(--dfr-font-mono)" }}
                  className="text-[11px] font-bold tracking-[0.05em] uppercase"
                >
                  ACCORDÉON · OFFICIAL GUIDANCE
                </p>
                <h2 className="text-base font-extrabold">
                  {isZh ? "法规依据与常见办事问答" : "Legal Basis & Citizen FAQ"}
                </h2>
              </div>
            </div>

            <div
              style={{ borderColor: "var(--dfr-border)" }}
              className="divide-y divide-[var(--dfr-border)] border-t border-b"
            >
              {GUIDANCE_ACCORDION.map((item) => {
                const expanded = openAccId === item.id;
                const panelId = `${item.id}-panel`;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setOpenAccId(expanded ? "" : item.id)}
                      style={{
                        color: expanded ? "var(--dfr-blue-ink)" : "var(--dfr-ink)",
                      }}
                      className="dfr-focus flex w-full cursor-pointer items-center justify-between gap-3 py-3.5 text-left text-sm font-bold transition-colors duration-100 hover:text-[var(--dfr-blue-ink)]"
                    >
                      <span className="min-w-0 flex-1 leading-snug">
                        {isZh ? item.title.zh : item.title.en}
                      </span>
                      <DfrIcon
                        icon={ChevronDown}
                        size="sm"
                        className={`transition-transform duration-150 ${expanded ? "rotate-180" : ""}`}
                      />
                    </button>
                    {expanded ? (
                      <div
                        id={panelId}
                        style={{ color: "var(--dfr-ink-body)" }}
                        className="dfr-step-reveal space-y-2 pb-4 text-xs leading-relaxed"
                      >
                        <p>{isZh ? item.body.zh : item.body.en}</p>
                        <p
                          style={{
                            color: "var(--dfr-ink-muted)",
                            fontFamily: "var(--dfr-font-mono)",
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold"
                        >
                          <DfrIcon icon={Scale} size="xs" />
                          <span>{item.statute}</span>
                        </p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <DfrCallout
            accent="blue"
            title={isZh ? "您的进度受离线草稿保护" : "Procedural Integrity & Step Audit"}
          >
            <ul className="space-y-1.5 text-xs">
              {[
                isZh
                  ? "每一步表单均遵循 RGAA 4.1 语义标签与错误关联规范"
                  : "Every step honors RGAA 4.1 programmatic labels and aria-describedby errors",
                isZh
                  ? "签发后的回执将自动同步至「我的政务办件」档案库"
                  : "Issued receipts synchronize immediately to your Civic Dossier Tracker",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <DfrIcon
                    icon={Check}
                    size="xs"
                    className="mt-0.5 text-[var(--dfr-blue-ink)]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </DfrCallout>

          <div
            style={{
              backgroundColor: "var(--dfr-bg)",
              borderColor: "var(--dfr-border)",
            }}
            className="flex items-center gap-2.5 border p-4 text-xs"
          >
            <DfrIcon icon={CheckCircle2} size="sm" className="text-[var(--dfr-success)]" />
            <span style={{ color: "var(--dfr-ink-body)" }}>
              {isZh
                ? "预计完成时间：约 3 分钟 · 支持全程键盘 Tab / Enter 操作"
                : "Estimated completion: 3 minutes · Fully operable via keyboard Tab / Enter"}
            </span>
          </div>
        </aside>
      </main>
    </div>
  );
}
