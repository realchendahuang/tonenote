import { ArrowLeft, ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react";
import * as React from "react";
import {
  UsaAlert,
  UsaButton,
  UsaHeader,
  UsaIdentifierFooter,
  UsaStepIndicator,
  UsaTextField,
  UsaTileRadio,
  UswIcon,
  type UswLocale,
} from "../primitives";

const STEPS = [
  { zh: "选择补助项目", en: "Select Program" },
  { zh: "申请人信息", en: "Applicant Details" },
  { zh: "居住与证明", en: "Residency & Proof" },
  { zh: "核对与回执", en: "Review & Receipt" },
] as const;

export default function UswdsCivicContentExample({ locale = "zh" }: { locale?: UswLocale }) {
  const isZh = locale === "zh";
  const [step, setStep] = React.useState(0);
  const [program, setProgram] = React.useState<"weatherization" | "transit">("weatherization");
  const [fullName, setFullName] = React.useState("Elena Morales");
  const [birthMonth, setBirthMonth] = React.useState("04");
  const [birthDay, setBirthDay] = React.useState("18");
  const [birthYear, setBirthYear] = React.useState("1986");
  const [zipCode, setZipCode] = React.useState("20001");
  const [household, setHousehold] = React.useState("3");
  const [errors, setErrors] = React.useState<string[]>([]);
  const [submittedReceipt, setSubmittedReceipt] = React.useState<string | null>(null);

  const validateCurrentStep = (): boolean => {
    const nextErrors: string[] = [];
    if (step === 1) {
      if (fullName.trim().length < 2) {
        nextErrors.push(isZh ? "请填写申请人法定全名。" : "Enter the applicant's full legal name.");
      }
      if (!/^(0?[1-9]|1[0-2])$/.test(birthMonth.trim()) || !/^\d{4}$/.test(birthYear.trim())) {
        nextErrors.push(
          isZh
            ? "请按有效月份 (01–12) 与四位年份填写出生日期。"
            : "Enter a valid birth month (01-12) and 4-digit year."
        );
      }
    }
    if (step === 2) {
      if (!/^\d{5}$/.test(zipCode.trim())) {
        nextErrors.push(
          isZh ? "请输入 5 位数字常住地邮政编码。" : "Enter a valid 5-digit residential ZIP code."
        );
      }
      if (!/^[1-9]\d?$/.test(household.trim())) {
        nextErrors.push(
          isZh ? "请填写 1 至 20 之间的家庭常住人数。" : "Enter a household size between 1 and 20."
        );
      }
    }
    setErrors(nextErrors);
    return nextErrors.length === 0;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setSubmittedReceipt("CW-2026-91047");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--usw-bg)",
        color: "var(--usw-ink)",
        fontFamily: "var(--usw-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <UsaHeader
        locale={locale}
        activeNav="apply"
        section={isZh ? "分步无障碍公共补助申办" : "Step-by-Step Public Benefit Form"}
      />

      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
        <div className="space-y-2">
          <h1
            style={{ fontFamily: "var(--usw-font-serif)" }}
            className="text-xl font-bold sm:text-2xl"
          >
            {isZh ? "CivicWorks 公共补助在线申请表" : "CivicWorks Public Benefit Application"}
          </h1>
          <p style={{ color: "var(--usw-ink-secondary)" }} className="text-sm">
            {isZh
              ? "标注 (*) 的字段为必填项。您可随时返回上一步修改信息，全程不丢失已填内容。"
              : "Fields marked (*) are required. You may return to any previous step without losing entries."}
          </p>
        </div>

        {/* Signature Segmented USWDS Step Indicator */}
        <section
          style={{
            backgroundColor: "var(--usw-bg-alt)",
            borderColor: "var(--usw-border)",
          }}
          className="border p-5"
        >
          <UsaStepIndicator steps={STEPS} currentStep={step} locale={locale} />
        </section>

        {/* Top Accessible Error Summary Banner */}
        {errors.length > 0 ? (
          <UsaAlert
            tone="error"
            title={
              isZh
                ? `请修正以下 ${errors.length} 项必填信息后再继续`
                : `Please fix ${errors.length} item(s) before continuing`
            }
          >
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {errors.map((err) => (
                <li key={err} className="font-semibold">
                  {err}
                </li>
              ))}
            </ul>
          </UsaAlert>
        ) : null}

        {submittedReceipt ? (
          <section
            style={{
              backgroundColor: "var(--usw-surface)",
              borderColor: "var(--usw-border)",
            }}
            className="usw-step-panel space-y-4 border p-6"
          >
            <UsaAlert
              tone="success"
              title={
                isZh
                  ? `申请已受理 · 官方回执编号 ${submittedReceipt}`
                  : `Application Received · Receipt ${submittedReceipt}`
              }
            >
              {isZh
                ? "我们已保存您的无障碍申办记录，审核结果将在 10 个工作日内通过您选择的通知方式送达。"
                : "Your filing has been recorded securely. Expect a written determination within 10 business days."}
            </UsaAlert>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span
                style={{ color: "var(--usw-ink-muted)" }}
                className="inline-flex items-center gap-1.5 font-mono text-xs"
              >
                <UswIcon icon={FileCheck2} size="sm" />
                <span>
                  {submittedReceipt} · {fullName}
                </span>
              </span>
              <UsaButton
                size="sm"
                variant="outline"
                onClick={() => {
                  setSubmittedReceipt(null);
                  setStep(0);
                  setErrors([]);
                }}
              >
                {isZh ? "发起另一份申请" : "Start Another Application"}
              </UsaButton>
            </div>
          </section>
        ) : (
          <section
            style={{
              backgroundColor: "var(--usw-surface)",
              borderColor: "var(--usw-border)",
            }}
            className="usw-step-panel space-y-5 border p-5 sm:p-6"
          >
            {step === 0 ? (
              <div className="space-y-4">
                <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-lg font-bold">
                  {isZh ? "您要申请哪一项公共补助？" : "Which public benefit are you applying for?"}
                </h2>
                <div
                  role="radiogroup"
                  aria-label={isZh ? "选择公共补助项目" : "Select public benefit"}
                  className="space-y-3"
                >
                  <UsaTileRadio
                    checked={program === "weatherization"}
                    onSelect={() => setProgram("weatherization")}
                    title={
                      isZh
                        ? "家庭保温与节能改造补助 (最高 $4,200)"
                        : "Home Weatherization Grant (Up to $4,200)"
                    }
                    description={
                      isZh
                        ? "适用于常住住宅的门窗密封、屋顶隔热及取暖热泵改造。"
                        : "Covers weatherstripping, attic insulation, and high-efficiency heat pumps."
                    }
                  />
                  <UsaTileRadio
                    checked={program === "transit"}
                    onSelect={() => setProgram("transit")}
                    title={isZh ? "社区公共交通半价年卡" : "Community Public Transit 50% Pass"}
                    description={
                      isZh
                        ? "适用于符合条件的通勤居民、长者与全日制学生。"
                        : "Half-fare pass across regional commuter buses and light rail."
                    }
                  />
                </div>
              </div>
            ) : null}

            {step === 1 ? (
              <div className="space-y-5">
                <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-lg font-bold">
                  {isZh ? "请填写申请人基本信息" : "Tell us about the primary applicant"}
                </h2>
                <UsaTextField
                  id="usw-app-name"
                  label={isZh ? "申请人法定全名" : "Full Legal Name"}
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  hint={
                    isZh
                      ? "请与水电账单或有效身份证件一致。"
                      : "Match the name on your utility bill or ID."
                  }
                />
                {/* Signature USWDS Memorable Date Pattern */}
                <fieldset className="space-y-2">
                  <legend style={{ color: "var(--usw-ink)" }} className="text-sm font-bold">
                    {isZh ? "出生日期 (记忆式分段输入)" : "Date of Birth (Memorable Date)"}{" "}
                    <span style={{ color: "var(--usw-error-ink)" }} aria-hidden="true">
                      (*)
                    </span>
                  </legend>
                  <p style={{ color: "var(--usw-ink-muted)" }} className="text-xs">
                    {isZh
                      ? "示例：月 04 · 日 18 · 年 1986"
                      : "For example: Month 04, Day 18, Year 1986"}
                  </p>
                  <div className="grid grid-cols-3 gap-3 sm:max-w-sm">
                    <div>
                      <label htmlFor="usw-dob-m" className="mb-1 block text-xs font-bold">
                        {isZh ? "月" : "Month"}
                      </label>
                      <input
                        id="usw-dob-m"
                        inputMode="numeric"
                        maxLength={2}
                        value={birthMonth}
                        onChange={(e) => setBirthMonth(e.target.value)}
                        className="usw-input usw-tabular w-full px-3 py-2 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="usw-dob-d" className="mb-1 block text-xs font-bold">
                        {isZh ? "日" : "Day"}
                      </label>
                      <input
                        id="usw-dob-d"
                        inputMode="numeric"
                        maxLength={2}
                        value={birthDay}
                        onChange={(e) => setBirthDay(e.target.value)}
                        className="usw-input usw-tabular w-full px-3 py-2 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="usw-dob-y" className="mb-1 block text-xs font-bold">
                        {isZh ? "年" : "Year"}
                      </label>
                      <input
                        id="usw-dob-y"
                        inputMode="numeric"
                        maxLength={4}
                        value={birthYear}
                        onChange={(e) => setBirthYear(e.target.value)}
                        className="usw-input usw-tabular w-full px-3 py-2 font-mono text-sm"
                      />
                    </div>
                  </div>
                </fieldset>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-5">
                <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-lg font-bold">
                  {isZh ? "常住地址邮编与家庭规模" : "Residential ZIP Code & Household Size"}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <UsaTextField
                    id="usw-app-zip"
                    label={isZh ? "5 位邮政编码" : "5-Digit ZIP Code"}
                    required
                    inputMode="numeric"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    hint={
                      isZh ? "用于核对本地区能源补助配额。" : "Checks regional grant allocation."
                    }
                  />
                  <UsaTextField
                    id="usw-app-household"
                    label={isZh ? "家庭常住人数" : "Household Members"}
                    required
                    inputMode="numeric"
                    value={household}
                    onChange={(e) => setHousehold(e.target.value)}
                    hint={isZh ? "包含申请人本人在内。" : "Include yourself and dependents."}
                  />
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-4">
                <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-lg font-bold">
                  {isZh ? "提交前核对申请信息" : "Review Your Information Before Submitting"}
                </h2>
                <dl
                  style={{
                    backgroundColor: "var(--usw-bg-alt)",
                    borderColor: "var(--usw-border)",
                  }}
                  className="space-y-2.5 border p-4 text-sm"
                >
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: "var(--usw-ink-muted)" }}>
                      {isZh ? "补助项目" : "Program"}
                    </dt>
                    <dd className="font-bold">
                      {program === "weatherization"
                        ? isZh
                          ? "家庭保温与节能改造补助"
                          : "Home Weatherization Grant"
                        : isZh
                          ? "社区公共交通半价年卡"
                          : "Community Transit 50% Pass"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: "var(--usw-ink-muted)" }}>
                      {isZh ? "申请人" : "Applicant"}
                    </dt>
                    <dd className="font-bold">{fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: "var(--usw-ink-muted)" }}>
                      {isZh ? "出生日期" : "Date of Birth"}
                    </dt>
                    <dd className="usw-tabular font-mono font-bold">
                      {birthYear}-{birthMonth.padStart(2, "0")}-{birthDay.padStart(2, "0")}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: "var(--usw-ink-muted)" }}>
                      {isZh ? "邮编 / 家庭人数" : "ZIP / Household"}
                    </dt>
                    <dd className="usw-tabular font-mono font-bold">
                      {zipCode} · {household}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : null}

            {/* Step Action Footer */}
            <div
              style={{ borderColor: "var(--usw-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
            >
              <UsaButton
                variant="base"
                disabled={step === 0}
                onClick={() => {
                  setErrors([]);
                  setStep((s) => Math.max(0, s - 1));
                }}
              >
                <UswIcon icon={ArrowLeft} size="xs" />
                <span>{isZh ? "返回上一步" : "Back"}</span>
              </UsaButton>

              <UsaButton variant="primary" onClick={handleNext}>
                {step === STEPS.length - 1 ? (
                  <>
                    <UswIcon icon={CheckCircle2} size="xs" />
                    <span>{isZh ? "确认并正式提交" : "Submit Official Application"}</span>
                  </>
                ) : (
                  <>
                    <span>{isZh ? "保存并继续" : "Save & Continue"}</span>
                    <UswIcon icon={ArrowRight} size="xs" />
                  </>
                )}
              </UsaButton>
            </div>
          </section>
        )}
      </main>
      <UsaIdentifierFooter locale={locale} />
    </div>
  );
}
