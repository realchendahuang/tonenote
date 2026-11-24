import { ArrowLeft, ArrowRight, CheckCircle2, FileCheck2, Printer, RotateCcw } from "lucide-react";
import * as React from "react";
import {
  CivicDeskMark,
  DjpBanner,
  DjpBreadcrumb,
  DjpButton,
  DjpCard,
  DjpDisclosure,
  DjpIcon,
  DjpStepTracker,
  DjpTag,
  DjpTextField,
} from "../primitives";

type CertTypeId = "resident-full" | "resident-self" | "tax-2025";
type DeliveryMethod = "pdf" | "kiosk" | "mail";

const CERT_OPTIONS: {
  id: CertTypeId;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  baseFee: number;
}[] = [
  {
    id: "resident-full",
    title: { zh: "居民登记证明（全户成员）", en: "Resident Certificate (Full Household)" },
    desc: {
      zh: "包含户主与同住家庭成员登记信息，适用于入学与公租房审核。",
      en: "Lists all registered household members; suited for school enrollment and housing.",
    },
    baseFee: 300,
  },
  {
    id: "resident-self",
    title: { zh: "居民登记证明（仅本人）", en: "Resident Certificate (Individual)" },
    desc: {
      zh: "仅载明申请人本人现住址与迁入日期，适用于驾照更新与银行开户。",
      en: "Shows only your personal current address; suited for licensing and banking.",
    },
    baseFee: 200,
  },
  {
    id: "tax-2025",
    title: { zh: "2025 年度住民税课税证明", en: "FY2025 Municipal Tax Certificate" },
    desc: {
      zh: "载明年度所得额与已缴税额，适用于贷款、补助金及奖学金申请。",
      en: "Certifies annual taxable income and municipal tax paid for loans or grants.",
    },
    baseFee: 200,
  },
];

export default function DigitalAgencyJpContentOrChatExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [step, setStep] = React.useState(0);
  const [certType, setCertType] = React.useState<CertTypeId>("resident-full");
  const [copies, setCopies] = React.useState(1);
  const [delivery, setDelivery] = React.useState<DeliveryMethod>("pdf");

  // Applicant Form State
  const [fullName, setFullName] = React.useState(isZh ? "高桥 健太" : "Kenta Takahashi");
  const [postalCode, setPostalCode] = React.useState("001-0419");
  const [address, setAddress] = React.useState(
    isZh
      ? "中央市民区青叶町 2-14-8 晴空公寓 402"
      : "402 Hare-Sora Apt, 2-14-8 Aoba-cho, Central Ward"
  );
  const [phone, setPhone] = React.useState("090-4120-8831");
  const [purposeNote, setPurposeNote] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  // Review Consent & Submit
  const [confirmed, setConfirmed] = React.useState(false);
  const [consentError, setConsentError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const steps = [
    { id: "select", label: isZh ? "1. 选择证明" : "1. Certificate" },
    { id: "form", label: isZh ? "2. 申请人信息" : "2. Applicant Form" },
    { id: "review", label: isZh ? "3. 核对内容" : "3. Review" },
    { id: "done", label: isZh ? "4. 受理回执" : "4. Receipt" },
  ];

  const activeCert = CERT_OPTIONS.find((c) => c.id === certType) ?? CERT_OPTIONS[0];
  const deliveryFee = delivery === "mail" ? 110 : 0;
  const totalFee = activeCert.baseFee * copies + deliveryFee;

  const validateFormStep = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = isZh
        ? "请输入与居民登记一致的完整姓名。"
        : "Enter your full legal name matching your resident record.";
    }
    if (!/^\d{3}-\d{4}$/.test(postalCode.trim())) {
      next.postalCode = isZh
        ? "请输入半角 7 位邮政编码并带连字符（例：001-0419）。"
        : "Enter a 7-digit postal code with hyphen (e.g. 001-0419).";
    }
    if (address.trim().length < 6) {
      next.address = isZh
        ? "请填写完整街道、门牌与室号。"
        : "Enter your full street address and apartment unit.";
    }
    if (!/^[0-9-]{9,15}$/.test(phone.trim())) {
      next.phone = isZh
        ? "请输入可接听紧急确认电话的半角数字号码（例：090-4120-8831）。"
        : "Enter a reachable phone number using digits and hyphens (e.g. 090-4120-8831).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNextFromForm = () => {
    if (validateFormStep()) {
      setStep(2);
    }
  };

  const handleSubmitFiling = () => {
    if (!confirmed) {
      setConsentError(
        isZh
          ? "提交前请勾选上方声明框，确认以上登记信息真实无误。"
          : "Please check the confirmation box above before submitting your filing."
      );
      return;
    }
    setConsentError(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setStep(3);
    }, 400);
  };

  const resetWorkflow = () => {
    setStep(0);
    setConfirmed(false);
    setConsentError(null);
    setErrors({});
  };

  return (
    <div
      style={{
        backgroundColor: "var(--djp-bg-canvas)",
        color: "var(--djp-ink)",
        fontFamily: "var(--djp-font-sans)",
      }}
      className="djp-body min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Breadcrumb */}
        <DjpBreadcrumb
          ariaLabel={isZh ? "当前位置" : "Breadcrumb"}
          items={[
            { label: isZh ? "未来市首页" : "Mirai Home" },
            { label: isZh ? "在线行政大厅" : "Digital Services" },
            { label: isZh ? "住民票与税证明申办" : "Certificate Application" },
          ]}
        />

        {/* Procedure Header */}
        <header className="space-y-2 border-b border-[var(--djp-border)] pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <CivicDeskMark className="h-7 w-7" />
            <DjpTag tone="info">
              {isZh ? "未来市デジタル窓口 · 在线申办" : "Mirai Municipal Desk · Online Filing"}
            </DjpTag>
            <DjpTag tone="neutral">{isZh ? "预计 3 分钟完成" : "~3 min procedure"}</DjpTag>
          </div>
          <h1
            style={{ lineHeight: "var(--djp-leading-heading)" }}
            className="text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl"
          >
            {isZh
              ? "住民票与住民税证明分步在线申办"
              : "Step-by-Step Resident & Tax Certificate Filing"}
          </h1>
          <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm">
            {isZh
              ? "标注「必须」的项目为法定必填项；标注「任意」的项目可留空。随时可返回上一步修改，已填信息不会丢失。"
              : "Fields marked Required must be completed; Optional fields may be left blank. You can return to earlier steps without losing entered data."}
          </p>
        </header>

        {/* Signature 4-Step Civic Tracker */}
        <DjpStepTracker steps={steps} activeIndex={step} onSelectStep={(idx) => setStep(idx)} />

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Main Step Panel */}
          <div className="min-w-0 space-y-5 lg:col-span-8">
            {step === 0 ? (
              <DjpCard className="djp-step-reveal space-y-5 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold">
                    {isZh
                      ? "步骤 1：选择所需证明与交付方式"
                      : "Step 1: Choose Certificate & Delivery"}
                  </h2>
                  <DjpTag tone="required">{isZh ? "必须" : "Required"}</DjpTag>
                </div>

                <fieldset className="space-y-2.5">
                  <legend className="mb-2 text-xs font-bold text-[var(--djp-ink-secondary)]">
                    {isZh ? "证明类别" : "Certificate Type"}
                  </legend>
                  {CERT_OPTIONS.map((opt) => {
                    const selected = opt.id === certType;
                    return (
                      <label
                        key={opt.id}
                        style={{
                          backgroundColor: selected ? "var(--djp-blue-soft)" : "var(--djp-bg-card)",
                          borderColor: selected ? "var(--djp-blue)" : "var(--djp-border)",
                          borderRadius: "var(--djp-radius-md)",
                        }}
                        className="djp-focus flex cursor-pointer items-start gap-3 border-2 p-4"
                      >
                        <input
                          type="radio"
                          name="djp-cert-type"
                          checked={selected}
                          onChange={() => setCertType(opt.id)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[var(--djp-blue)]"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-extrabold">{opt.title[locale]}</span>
                            <span
                              style={{
                                fontFamily: "var(--djp-font-mono)",
                                color: "var(--djp-blue)",
                              }}
                              className="djp-tabular text-xs font-extrabold"
                            >
                              ¥{opt.baseFee} / {isZh ? "份" : "copy"}
                            </span>
                          </div>
                          <p style={{ color: "var(--djp-ink-secondary)" }} className="text-xs">
                            {opt.desc[locale]}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{isZh ? "申请份数" : "Copies"}</span>
                      <DjpTag tone="required">{isZh ? "必须" : "Required"}</DjpTag>
                    </div>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setCopies(n)}
                          style={{
                            backgroundColor:
                              copies === n ? "var(--djp-blue)" : "var(--djp-bg-card)",
                            color: copies === n ? "var(--djp-ink-on-blue)" : "var(--djp-ink)",
                            borderColor:
                              copies === n ? "var(--djp-blue)" : "var(--djp-border-strong)",
                            borderRadius: "var(--djp-radius-md)",
                          }}
                          className="djp-focus djp-tabular min-h-[44px] flex-1 cursor-pointer border-2 text-sm font-extrabold"
                        >
                          {n} {isZh ? "份" : n === 1 ? "copy" : "copies"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">
                        {isZh ? "领取方式" : "Delivery Mode"}
                      </span>
                      <DjpTag tone="required">{isZh ? "必须" : "Required"}</DjpTag>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: "pdf", zh: "电子 PDF", en: "PDF" },
                          { id: "kiosk", zh: "便利店", en: "Kiosk" },
                          { id: "mail", zh: "邮寄 +¥110", en: "Mail +¥110" },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setDelivery(m.id)}
                          style={{
                            backgroundColor:
                              delivery === m.id ? "var(--djp-blue)" : "var(--djp-bg-card)",
                            color: delivery === m.id ? "var(--djp-ink-on-blue)" : "var(--djp-ink)",
                            borderColor:
                              delivery === m.id ? "var(--djp-blue)" : "var(--djp-border-strong)",
                            borderRadius: "var(--djp-radius-md)",
                          }}
                          className="djp-focus min-h-[44px] cursor-pointer border-2 px-2 text-xs font-bold"
                        >
                          {isZh ? m.zh : m.en}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end border-t border-[var(--djp-border-subtle)] pt-4">
                  <DjpButton variant="primary" onClick={() => setStep(1)}>
                    <span>{isZh ? "下一步：填写申请人信息" : "Next: Applicant Details"}</span>
                    <DjpIcon icon={ArrowRight} size="xs" />
                  </DjpButton>
                </div>
              </DjpCard>
            ) : null}

            {step === 1 ? (
              <DjpCard className="djp-step-reveal space-y-5 p-5 sm:p-6">
                <h2 className="text-lg font-extrabold">
                  {isZh ? "步骤 2：填写申请人登记信息" : "Step 2: Enter Applicant Details"}
                </h2>

                {Object.keys(errors).length > 0 ? (
                  <DjpBanner
                    tone="error"
                    title={
                      isZh
                        ? `发现 ${Object.keys(errors).length} 处填写错误，请修正后继续`
                        : `${Object.keys(errors).length} field(s) require attention before continuing`
                    }
                  >
                    {isZh
                      ? "请逐项检查下方红框标示的必填字段，所有格式示例均位于输入框上方。"
                      : "Review each highlighted required input below using the persistent format example above it."}
                  </DjpBanner>
                ) : null}

                <div className="space-y-4">
                  <DjpTextField
                    id="djp-filing-name"
                    label={isZh ? "申请人姓名" : "Full Legal Name"}
                    required
                    requiredTag={isZh ? "必须" : "Required"}
                    hint={
                      isZh
                        ? "请与居民台账一致（例：高桥 健太）"
                        : "Match your official resident record (e.g. Kenta Takahashi)"
                    }
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
                    }}
                    error={errors.fullName || null}
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <DjpTextField
                      id="djp-filing-postal"
                      label={isZh ? "现住址邮政编码" : "Postal Code"}
                      required
                      requiredTag={isZh ? "必须" : "Required"}
                      hint={
                        isZh
                          ? "半角数字带连字符（例：001-0419）"
                          : "Half-width digits with hyphen (e.g. 001-0419)"
                      }
                      value={postalCode}
                      onChange={(e) => {
                        setPostalCode(e.target.value);
                        if (errors.postalCode) setErrors((p) => ({ ...p, postalCode: "" }));
                      }}
                      error={errors.postalCode || null}
                    />

                    <DjpTextField
                      id="djp-filing-phone"
                      label={isZh ? "日间联络电话" : "Daytime Phone"}
                      required
                      requiredTag={isZh ? "必须" : "Required"}
                      hint={
                        isZh
                          ? "审核需核实时拨打（例：090-4120-8831）"
                          : "Used only if clerk verification is required"
                      }
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
                      }}
                      error={errors.phone || null}
                    />
                  </div>

                  <DjpTextField
                    id="djp-filing-address"
                    label={isZh ? "现居住详细地址" : "Current Street Address"}
                    required
                    requiredTag={isZh ? "必须" : "Required"}
                    hint={
                      isZh
                        ? "请包含区、街道、门牌与公寓室号"
                        : "Include ward, street, building, and apartment unit"
                    }
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errors.address) setErrors((p) => ({ ...p, address: "" }));
                    }}
                    error={errors.address || null}
                  />

                  <DjpTextField
                    id="djp-filing-purpose"
                    label={isZh ? "提交机构与用途说明" : "Submitting Institution / Purpose"}
                    optionalTag={isZh ? "任意" : "Optional"}
                    hint={
                      isZh
                        ? "如需在回执单上备注提交用途（例：银行房贷审核），可填写此栏。"
                        : "Optional memo printed on your personal receipt (e.g. Mortgage review)."
                    }
                    value={purposeNote}
                    onChange={(e) => setPurposeNote(e.target.value)}
                    placeholder={isZh ? "可留空" : "May be left blank"}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--djp-border-subtle)] pt-4">
                  <DjpButton variant="secondary" onClick={() => setStep(0)}>
                    <DjpIcon icon={ArrowLeft} size="xs" />
                    <span>{isZh ? "返回步骤 1" : "Back to Step 1"}</span>
                  </DjpButton>
                  <DjpButton variant="primary" onClick={handleNextFromForm}>
                    <span>{isZh ? "核对填写内容" : "Review Summary"}</span>
                    <DjpIcon icon={ArrowRight} size="xs" />
                  </DjpButton>
                </div>
              </DjpCard>
            ) : null}

            {step === 2 ? (
              <DjpCard className="djp-step-reveal space-y-5 p-5 sm:p-6">
                <h2 className="text-lg font-extrabold">
                  {isZh ? "步骤 3：提交前逐项核对" : "Step 3: Review Before Submission"}
                </h2>

                <dl
                  style={{
                    borderColor: "var(--djp-border)",
                    borderRadius: "var(--djp-radius-md)",
                  }}
                  className="divide-y divide-[var(--djp-border-subtle)] border text-sm"
                >
                  {[
                    { k: isZh ? "申请证明" : "Certificate", v: activeCert.title[locale] },
                    {
                      k: isZh ? "份数与领取" : "Copies & Delivery",
                      v: `${copies} · ${delivery.toUpperCase()}`,
                    },
                    { k: isZh ? "申请人姓名" : "Applicant", v: fullName },
                    { k: isZh ? "邮政编码" : "Postal Code", v: postalCode },
                    { k: isZh ? "现住址" : "Address", v: address },
                    { k: isZh ? "联络电话" : "Phone", v: phone },
                    {
                      k: isZh ? "用途备注（任意）" : "Purpose (Optional)",
                      v: purposeNote.trim() || (isZh ? "未填写" : "None provided"),
                    },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="grid gap-1 px-4 py-3 sm:grid-cols-12 sm:items-center sm:gap-3"
                    >
                      <dt
                        style={{ color: "var(--djp-ink-muted)" }}
                        className="text-xs font-bold sm:col-span-4"
                      >
                        {row.k}
                      </dt>
                      <dd className="min-w-0 font-bold break-words sm:col-span-8">{row.v}</dd>
                    </div>
                  ))}
                </dl>

                <label
                  style={{
                    backgroundColor: "var(--djp-bg-subtle)",
                    borderColor: consentError ? "var(--djp-danger)" : "var(--djp-border)",
                    borderRadius: "var(--djp-radius-md)",
                  }}
                  className="djp-focus flex cursor-pointer items-start gap-3 border-2 p-4"
                >
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => {
                      setConfirmed(e.target.checked);
                      if (e.target.checked) setConsentError(null);
                    }}
                    className="mt-1 h-4.5 w-4.5 shrink-0 accent-[var(--djp-blue)]"
                  />
                  <span className="text-xs sm:text-sm">
                    {isZh
                      ? "我确认上述申请人为本人且所填住址准确无误，同意通过电子通道核验居民登记台账。"
                      : "I confirm this application is filed on my own behalf with accurate address details and consent to electronic registry verification."}
                  </span>
                </label>

                {consentError ? (
                  <DjpBanner
                    tone="error"
                    title={isZh ? "尚未勾选确认声明" : "Confirmation required"}
                  >
                    {consentError}
                  </DjpBanner>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--djp-border-subtle)] pt-4">
                  <DjpButton variant="secondary" onClick={() => setStep(1)}>
                    <DjpIcon icon={ArrowLeft} size="xs" />
                    <span>{isZh ? "返回修改" : "Edit Details"}</span>
                  </DjpButton>
                  <DjpButton variant="primary" loading={submitting} onClick={handleSubmitFiling}>
                    <DjpIcon icon={FileCheck2} size="xs" />
                    <span>
                      {submitting
                        ? isZh
                          ? "正在签发受理号…"
                          : "Issuing receipt…"
                        : isZh
                          ? `正式提交申请（¥${totalFee}）`
                          : `Submit Application (¥${totalFee})`}
                    </span>
                  </DjpButton>
                </div>
              </DjpCard>
            ) : null}

            {step === 3 ? (
              <DjpCard className="djp-step-reveal space-y-5 p-5 sm:p-6">
                <DjpBanner
                  tone="success"
                  title={
                    isZh ? "居民证明申请已正式受理" : "Resident Certificate Application Accepted"
                  }
                >
                  {isZh
                    ? "电子签章证明已生成，请保存以下受理编号以便后续查询或向第三方核验。"
                    : "Your digitally sealed certificate is generated. Save the receipt number below for tracking or third-party verification."}
                </DjpBanner>

                <div
                  style={{
                    backgroundColor: "var(--djp-bg-subtle)",
                    borderColor: "var(--djp-border)",
                    borderRadius: "var(--djp-radius-md)",
                  }}
                  className="djp-tabular flex flex-wrap items-center justify-between gap-3 border p-4"
                >
                  <div>
                    <div style={{ color: "var(--djp-ink-muted)" }} className="text-xs font-bold">
                      {isZh ? "官方电子受理编号" : "Official Receipt Number"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--djp-font-mono)", color: "var(--djp-blue)" }}
                      className="mt-0.5 text-xl font-extrabold"
                    >
                      MIR-2026-0419
                    </div>
                  </div>
                  <span
                    style={{ color: "var(--djp-success-ink)" }}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold"
                  >
                    <DjpIcon icon={CheckCircle2} size="sm" />
                    <span>{isZh ? "电子印章已加盖" : "Digitally Sealed"}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <DjpButton variant="primary" onClick={() => window.print()}>
                    <DjpIcon icon={Printer} size="xs" />
                    <span>{isZh ? "打印受理回执" : "Print Receipt"}</span>
                  </DjpButton>
                  <DjpButton variant="secondary" onClick={resetWorkflow}>
                    <DjpIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "继续办理其他证明" : "Start New Filing"}</span>
                  </DjpButton>
                </div>
              </DjpCard>
            ) : null}
          </div>

          {/* Sticky Summary & Help Column */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            <DjpCard subtle className="space-y-3 p-5">
              <h2 className="text-sm font-extrabold">
                {isZh ? "费用与办理摘要" : "Fee & Delivery Summary"}
              </h2>
              <div className="djp-tabular space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span style={{ color: "var(--djp-ink-secondary)" }}>
                    {activeCert.title[locale]}
                  </span>
                  <span className="font-bold">¥{activeCert.baseFee * copies}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span style={{ color: "var(--djp-ink-secondary)" }}>
                    {isZh ? "投递费用" : "Delivery Fee"}
                  </span>
                  <span className="font-bold">¥{deliveryFee}</span>
                </div>
                <div
                  style={{ borderColor: "var(--djp-border)" }}
                  className="flex justify-between gap-2 border-t pt-2 text-sm font-extrabold"
                >
                  <span>{isZh ? "合计手续费" : "Total Fee"}</span>
                  <span style={{ color: "var(--djp-blue)", fontFamily: "var(--djp-font-mono)" }}>
                    ¥{totalFee}
                  </span>
                </div>
              </div>
            </DjpCard>

            <div className="space-y-2">
              <DjpDisclosure
                question={
                  isZh ? "填写错误提交后可以修改吗？" : "Can I amend details after submission?"
                }
              >
                {isZh
                  ? "在签发完成前，您可在「我的办件进度」页面点击撤回并重新填写，不重复扣费。"
                  : "Before final issuance, withdraw the pending request from your Procedure Desk without incurring duplicate fees."}
              </DjpDisclosure>
              <DjpDisclosure
                question={
                  isZh
                    ? "需要大字版邮寄或长者电话协办怎么办？"
                    : "Need large-print mail or telephone assistance?"
                }
              >
                {isZh
                  ? "您可在「提交机构与用途说明」中注明大字版需求，或于工作日 08:30–17:15 致电未来市市民支援专线 0120-001-0419 免费预约专人协助与手语翻译。"
                  : "Note large-print preferences in the optional memo field, or call the Mirai Citizen Support Desk at 0120-001-0419 (weekdays 08:30–17:15) for free assisted filing and sign-language interpretation."}
              </DjpDisclosure>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
