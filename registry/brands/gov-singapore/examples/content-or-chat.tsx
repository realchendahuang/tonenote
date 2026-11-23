import { ArrowLeft, ArrowRight, CheckCircle2, FileCheck2, Sparkles } from "lucide-react";
import * as React from "react";
import {
  CivicShieldMark,
  SgdsBadge,
  SgdsButton,
  SgdsCallout,
  SgdsCard,
  SgdsInput,
  SgdsLanguageBar,
  SgdsMasthead,
  SgdsStepper,
  type SgvLangCode,
} from "../primitives";

const STEPS = [
  { zh: "选择服务类型", en: "Service Type" },
  { zh: "申请人信息", en: "Applicant Details" },
  { zh: "住址与邮编", en: "Residency Info" },
  { zh: "声明与回执", en: "Declaration" },
] as const;

export default function GovSingaporeContentExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [lang, setLang] = React.useState<SgvLangCode>(isZh ? "zh" : "en");
  const [step, setStep] = React.useState(0);
  const [serviceType, setServiceType] = React.useState<"housing-grant" | "skills-claim">(
    "housing-grant"
  );
  const [fullName, setFullName] = React.useState("Tan Wei Ming");
  const [passId, setPassId] = React.useState("S8429104K");
  const [postalCode, setPostalCode] = React.useState("520214");
  const [unitNo, setUnitNo] = React.useState("#08-112");
  const [declared, setDeclared] = React.useState(true);
  const [prefilled, setPrefilled] = React.useState(false);
  const [errors, setErrors] = React.useState<string[]>([]);
  const [receipt, setReceipt] = React.useState<string | null>(null);

  const multilingualBanner: Record<SgvLangCode, string> = {
    en: "Your progress is saved per step. You may pre-fill verified fields with CivicPass MyData at Step 2.",
    zh: "系统按步骤保留您已填写的信息；在第 2 步可使用 CivicPass MyData 一键核填个人资料。",
    ms: "Maklumat anda disimpan pada setiap langkah. Anda boleh pra-isi butiran menggunakan CivicPass pada Langkah 2.",
    ta: "உங்கள் விவரங்கள் ஒவ்வொரு படியிலும் சேமிக்கப்படும். படி 2-இல் CivicPass மூலம் தானாக நிரப்பலாம்.",
  };

  const handlePrefill = () => {
    setFullName("Tan Wei Ming");
    setPassId("S8429104K");
    setPostalCode("520214");
    setUnitNo("#08-112");
    setPrefilled(true);
    setErrors([]);
  };

  const validateStep = (): boolean => {
    const next: string[] = [];
    if (step === 1) {
      if (fullName.trim().length < 2) {
        next.push(isZh ? "请填写申请人法定全名。" : "Enter the applicant's full legal name.");
      }
      if (!/^[STFG]\d{7}[A-Z]$/i.test(passId.trim())) {
        next.push(
          isZh
            ? "请填写有效的 9 位模拟 CivicPass 编号（如 S8429104K）。"
            : "Enter a valid 9-character sample CivicPass ID (e.g. S8429104K)."
        );
      }
    }
    if (step === 2) {
      if (!/^\d{6}$/.test(postalCode.trim())) {
        next.push(
          isZh
            ? "请输入 6 位数字狮城邮政编码（如 520214）。"
            : "Enter a valid 6-digit postal code (e.g. 520214)."
        );
      }
      if (unitNo.trim().length < 2) {
        next.push(isZh ? "请填写有效门牌单元号。" : "Enter a residential unit number.");
      }
    }
    if (step === 3 && !declared) {
      next.push(
        isZh
          ? "请勾选法定真实性声明后再提交申请。"
          : "Tick the statutory truthfulness declaration before submitting."
      );
    }
    setErrors(next);
    return next.length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setReceipt("MC-2026-90831");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--sgv-bg-canvas)",
        color: "var(--sgv-ink)",
        fontFamily: "var(--sgv-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <SgdsMasthead locale={locale} />

      <header
        style={{
          backgroundColor: "var(--sgv-bg-surface)",
          borderColor: "var(--sgv-border)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <CivicShieldMark className="h-7 w-7" />
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold sm:text-lg">
                {isZh ? "多语种分步 e-Service 在线申办" : "Multilingual Civic e-Service Form"}
              </h1>
              <p style={{ color: "var(--sgv-ink-muted)" }} className="truncate text-xs">
                {isZh
                  ? "Meridian 公共数字政务 · 标准四步申办流"
                  : "Meridian Civic · Standard 4-Step Filing"}
              </p>
            </div>
          </div>

          <SgdsLanguageBar
            value={lang}
            onChange={setLang}
            ariaLabel={isZh ? "选择表单提示语种" : "Form notice language"}
          />
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-5 px-4 py-6 sm:px-6">
        <SgdsCallout
          tone="info"
          title={isZh ? "多语种填报指引" : "Multilingual Filing Guidance"}
          description={multilingualBanner[lang]}
        />

        <SgdsCard variant="surface" className="p-5">
          <SgdsStepper steps={STEPS} currentStep={step} locale={locale} />
        </SgdsCard>

        {errors.length > 0 && (
          <SgdsCallout
            tone="danger"
            title={
              isZh
                ? `请修正以下 ${errors.length} 项必填错误后再继续`
                : `Please correct ${errors.length} required error(s) before continuing`
            }
            description={errors.join(" ")}
          />
        )}

        {receipt ? (
          <SgdsCard variant="surface" className="sgv-step-panel space-y-4 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2
                size={24}
                style={{ color: "var(--sgv-success-ink)" }}
                className="shrink-0"
              />
              <div className="min-w-0 space-y-1">
                <h2 className="text-lg font-bold">
                  {isZh ? "您的公共服务申请已正式受理" : "Your e-Service Application Is Submitted"}
                </h2>
                <p
                  style={{ color: "var(--sgv-ink-secondary)" }}
                  className="text-sm leading-relaxed"
                >
                  {isZh
                    ? "电子回执与审批进度通知已发送至您的 CivicPass 收件箱。"
                    : "An official receipt and stage alerts have been delivered to your CivicPass inbox."}
                </p>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--sgv-success-soft)",
                borderColor: "var(--sgv-success-border)",
                borderRadius: "var(--sgv-radius-md)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border p-4"
            >
              <span style={{ color: "var(--sgv-success-ink)" }} className="text-xs font-bold">
                {isZh ? "官方受理回执编号" : "Official Receipt Reference"}
              </span>
              <span
                style={{ color: "var(--sgv-success-ink)", fontFamily: "var(--sgv-font-mono)" }}
                className="sgv-tabular text-base font-bold"
              >
                {receipt}
              </span>
            </div>

            <div>
              <SgdsButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setReceipt(null);
                  setStep(0);
                  setErrors([]);
                }}
              >
                {isZh ? "发起另一项申请" : "Start Another Filing"}
              </SgdsButton>
            </div>
          </SgdsCard>
        ) : (
          <SgdsCard variant="surface" className="sgv-step-panel space-y-5 p-5 sm:p-6">
            {step === 0 && (
              <div className="space-y-4">
                <h2 className="text-base font-bold">
                  {isZh ? "1. 选择本次在线办理的公共服务" : "1. Select Public e-Service"}
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      {
                        id: "housing-grant",
                        zhTitle: "家庭购屋津贴评估",
                        enTitle: "Family Housing Grant",
                        zhDesc: "面向首次置业居民的阶梯式住房津贴申请。",
                        enDesc: "Tiered housing grant assessment for first-time resident buyers.",
                      },
                      {
                        id: "skills-claim",
                        zhTitle: "终身学习积分核销",
                        enTitle: "Lifelong Learning Claim",
                        zhDesc: "使用年度学习学分在线核销认证培训课程费。",
                        enDesc: "Redeem annual learning credits against accredited courses.",
                      },
                    ] as const
                  ).map((opt) => {
                    const active = serviceType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setServiceType(opt.id)}
                        style={{
                          backgroundColor: active
                            ? "var(--sgv-primary-soft)"
                            : "var(--sgv-bg-surface)",
                          borderColor: active
                            ? "var(--sgv-primary-border-strong)"
                            : "var(--sgv-border)",
                          borderRadius: "var(--sgv-radius-md)",
                        }}
                        className="sgv-ctrl sgv-focus cursor-pointer border p-4 text-left"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            style={{
                              color: active ? "var(--sgv-primary-ink-soft)" : "var(--sgv-ink)",
                            }}
                            className="text-sm font-bold"
                          >
                            {isZh ? opt.zhTitle : opt.enTitle}
                          </span>
                          {active && (
                            <SgdsBadge tone="crimson" variant="solid">
                              {isZh ? "已选" : "Selected"}
                            </SgdsBadge>
                          )}
                        </div>
                        <p
                          style={{ color: "var(--sgv-ink-secondary)" }}
                          className="mt-1.5 text-xs leading-relaxed"
                        >
                          {isZh ? opt.zhDesc : opt.enDesc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-bold">
                    {isZh ? "2. 申请人基本信息" : "2. Applicant Personal Details"}
                  </h2>
                  <SgdsButton variant="secondary" size="xs" onClick={handlePrefill}>
                    <Sparkles size={13} />
                    {prefilled
                      ? isZh
                        ? "已由 CivicPass 预填"
                        : "Pre-filled via CivicPass"
                      : isZh
                        ? "使用 CivicPass 一键预填"
                        : "Retrieve via CivicPass"}
                  </SgdsButton>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <SgdsInput
                    label={isZh ? "申请人法定全名" : "Full Legal Name"}
                    requiredMark
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <SgdsInput
                    label={isZh ? "模拟 CivicPass 编号" : "Sample CivicPass ID"}
                    requiredMark
                    value={passId}
                    onChange={(e) => setPassId(e.target.value)}
                    hint={isZh ? "格式示例：S8429104K" : "Format example: S8429104K"}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-base font-bold">
                  {isZh ? "3. 常住地址与邮编核验" : "3. Registered Residency & Postal Code"}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <SgdsInput
                    label={isZh ? "6 位邮政编码" : "6-Digit Postal Code"}
                    requiredMark
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    hint={isZh ? "例如 520214" : "Example: 520214"}
                  />
                  <SgdsInput
                    label={isZh ? "楼层与单元号" : "Floor & Unit Number"}
                    requiredMark
                    value={unitNo}
                    onChange={(e) => setUnitNo(e.target.value)}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-base font-bold">
                  {isZh ? "4. 信息核对与法定声明" : "4. Review & Statutory Declaration"}
                </h2>
                <dl
                  style={{
                    backgroundColor: "var(--sgv-bg-subtle)",
                    borderColor: "var(--sgv-border)",
                    borderRadius: "var(--sgv-radius-md)",
                  }}
                  className="grid gap-2 border p-4 text-xs sm:grid-cols-2"
                >
                  <div>
                    <dt style={{ color: "var(--sgv-ink-muted)" }}>
                      {isZh ? "申请人" : "Applicant"}
                    </dt>
                    <dd className="font-bold">{fullName}</dd>
                  </div>
                  <div>
                    <dt style={{ color: "var(--sgv-ink-muted)" }}>CivicPass</dt>
                    <dd
                      style={{ fontFamily: "var(--sgv-font-mono)" }}
                      className="sgv-tabular font-bold"
                    >
                      {passId}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ color: "var(--sgv-ink-muted)" }}>
                      {isZh ? "常住邮编" : "Postal Code"}
                    </dt>
                    <dd
                      style={{ fontFamily: "var(--sgv-font-mono)" }}
                      className="sgv-tabular font-bold"
                    >
                      S({postalCode}) · {unitNo}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ color: "var(--sgv-ink-muted)" }}>
                      {isZh ? "办理类别" : "Category"}
                    </dt>
                    <dd className="font-bold">
                      {serviceType === "housing-grant"
                        ? isZh
                          ? "家庭购屋津贴评估"
                          : "Family Housing Grant"
                        : isZh
                          ? "终身学习积分核销"
                          : "Lifelong Learning Claim"}
                    </dd>
                  </div>
                </dl>

                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed">
                  <input
                    type="checkbox"
                    checked={declared}
                    onChange={(e) => setDeclared(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0"
                  />
                  <span style={{ color: "var(--sgv-ink-secondary)" }}>
                    {isZh
                      ? "本人声明以上所填全部资料真实准确，并授权 Meridian 公共数字政务机构核验相关居住与补贴资格记录。"
                      : "I declare that all details provided above are true and authorize Meridian Civic Digital Services to verify eligibility records."}
                  </span>
                </label>
              </div>
            )}

            <div
              style={{ borderColor: "var(--sgv-border)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-t pt-4"
            >
              <SgdsButton
                variant="outline"
                size="md"
                disabled={step === 0}
                onClick={() => {
                  setErrors([]);
                  setStep((s) => Math.max(0, s - 1));
                }}
              >
                <ArrowLeft size={14} />
                {isZh ? "返回上一步" : "Back"}
              </SgdsButton>
              <SgdsButton variant="primary" size="md" onClick={handleNext}>
                {step === STEPS.length - 1 ? <FileCheck2 size={15} /> : null}
                <span>
                  {step === STEPS.length - 1
                    ? isZh
                      ? "确认并提交申请"
                      : "Submit Application"
                    : isZh
                      ? "保存并继续"
                      : "Save & Continue"}
                </span>
                {step < STEPS.length - 1 ? <ArrowRight size={14} /> : null}
              </SgdsButton>
            </div>
          </SgdsCard>
        )}
      </main>
    </div>
  );
}
