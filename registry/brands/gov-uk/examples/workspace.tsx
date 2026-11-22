import * as React from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
} from "lucide-react";
import {
  GovButton,
  GovErrorSummary,
  GovGlobalHeader,
  GovIcon,
  GovInsetText,
  GovLink,
  GovPhaseBanner,
  GovRadios,
  GovSummaryList,
  GovTag,
  GovTextInput,
  type GovErrorItem,
  type GovLocale,
} from "../primitives";

type StepId = 1 | 2 | 3 | 4 | 5;
type ServiceType = "renewal" | "first-time" | "accessibility-priority";

export default function GovUkWorkspaceDemo({
  locale = "zh",
}: {
  locale?: GovLocale;
}) {
  const isZh = locale === "zh";

  const [step, setStep] = React.useState<StepId>(1);
  const [serviceType, setServiceType] = React.useState<ServiceType | "">("renewal");
  const [fullName, setFullName] = React.useState("Eleanor Vance");
  const [email, setEmail] = React.useState("eleanor.vance@civic-mail.org");
  const [day, setDay] = React.useState("14");
  const [month, setMonth] = React.useState("06");
  const [year, setYear] = React.useState("2026");
  const [assistFormats, setAssistFormats] = React.useState<string[]>(["large-print"]);

  const [errors, setErrors] = React.useState<GovErrorItem[]>([]);
  const summaryRef = React.useRef<HTMLDivElement | null>(null);

  const errorMap = React.useMemo(() => {
    const m: Record<string, string> = {};
    for (const e of errors) m[e.fieldId] = e.message;
    return m;
  }, [errors]);

  const focusField = (fieldId: string) => {
    const el = document.getElementById(fieldId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus();
    }
  };

  const validateCurrentStep = (): GovErrorItem[] => {
    const next: GovErrorItem[] = [];
    if (step === 1) {
      if (!serviceType) {
        next.push({
          fieldId: "gov-service-type-renewal",
          message: isZh
            ? "请选择您要办理的公共服务类型"
            : "Select the type of public service application you need",
        });
      }
    } else if (step === 2) {
      if (fullName.trim().length < 2) {
        next.push({
          fieldId: "gov-applicant-name",
          message: isZh
            ? "请输入申请人完整姓名"
            : "Enter your full name as shown on official records",
        });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        next.push({
          fieldId: "gov-applicant-email",
          message: isZh
            ? "请输入格式正确的电子邮箱地址，例如 name@example.org"
            : "Enter an email address in the correct format, like name@example.org",
        });
      }
    } else if (step === 3) {
      const d = Number(day);
      const m = Number(month);
      const y = Number(year);
      if (!day.trim() || Number.isNaN(d) || d < 1 || d > 31) {
        next.push({
          fieldId: "gov-date-day",
          message: isZh
            ? "请输入有效的日期（1 至 31）"
            : "Appointment date must include a valid day (1 to 31)",
        });
      }
      if (!month.trim() || Number.isNaN(m) || m < 1 || m > 12) {
        next.push({
          fieldId: "gov-date-month",
          message: isZh
            ? "请输入有效的月份（1 至 12）"
            : "Appointment date must include a valid month (1 to 12)",
        });
      }
      if (!year.trim() || Number.isNaN(y) || y < 2025 || y > 2030) {
        next.push({
          fieldId: "gov-date-year",
          message: isZh
            ? "请输入 2025 至 2030 之间的四位年份"
            : "Appointment date must include a 4-digit year between 2025 and 2030",
        });
      }
    }
    return next;
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateCurrentStep();
    if (found.length > 0) {
      setErrors(found);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors([]);
    if (step < 5) {
      setStep((s) => (s + 1) as StepId);
    }
  };

  const triggerErrorDemo = () => {
    if (step === 1) {
      setServiceType("");
      setErrors([
        {
          fieldId: "gov-service-type-renewal",
          message: isZh
            ? "请选择您要办理的公共服务类型"
            : "Select the type of public service application you need",
        },
      ]);
    } else if (step === 2) {
      setFullName("");
      setEmail("invalid-email");
      setErrors([
        {
          fieldId: "gov-applicant-name",
          message: isZh
            ? "请输入申请人完整姓名"
            : "Enter your full name as shown on official records",
        },
        {
          fieldId: "gov-applicant-email",
          message: isZh
            ? "请输入格式正确的电子邮箱地址，例如 name@example.org"
            : "Enter an email address in the correct format, like name@example.org",
        },
      ]);
    } else if (step === 3) {
      setDay("35");
      setMonth("");
      setErrors([
        {
          fieldId: "gov-date-day",
          message: isZh
            ? "请输入有效的日期（1 至 31）"
            : "Appointment date must include a valid day (1 to 31)",
        },
        {
          fieldId: "gov-date-month",
          message: isZh
            ? "请输入有效的月份（1 至 12）"
            : "Appointment date must include a valid month (1 to 12)",
        },
      ]);
    } else {
      setStep(2);
      setFullName("");
      setEmail("bad-address");
      setErrors([
        {
          fieldId: "gov-applicant-name",
          message: isZh
            ? "请输入申请人完整姓名"
            : "Enter your full name as shown on official records",
        },
        {
          fieldId: "gov-applicant-email",
          message: isZh
            ? "请输入格式正确的电子邮箱地址，例如 name@example.org"
            : "Enter an email address in the correct format, like name@example.org",
        },
      ]);
    }
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  const serviceLabel =
    serviceType === "renewal"
      ? isZh
        ? "换发即将到期的公共数字通行证"
        : "Renew an expiring civic digital pass"
      : serviceType === "first-time"
        ? isZh
          ? "首次申领公共数字通行证"
          : "Apply for a first civic digital pass"
        : isZh
          ? "申请无障碍优先协助通行证"
          : "Apply for priority accessibility pass";

  const toggleFormat = (code: string) => {
    setAssistFormats((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  };

  const resetFlow = () => {
    setStep(1);
    setServiceType("renewal");
    setFullName("Eleanor Vance");
    setEmail("eleanor.vance@civic-mail.org");
    setDay("14");
    setMonth("06");
    setYear("2026");
    setAssistFormats(["large-print"]);
    setErrors([]);
  };

  return (
    <div
      style={{ fontFamily: "var(--gov-font-sans)" }}
      className="min-h-screen bg-[var(--gov-bg)] text-[var(--gov-ink)]"
    >
      <GovGlobalHeader
        locale={locale}
        serviceName={
          isZh ? "申请公共数字通行证（一页一事模式）" : "Apply for a civic digital pass"
        }
      />

      <div className="mx-auto max-w-5xl px-4 pb-14 sm:px-6">
        <GovPhaseBanner phase="BETA" locale={locale} />

        {/* Back Link + Stepper Control Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--gov-border)] py-3.5">
          <div className="flex flex-wrap items-center gap-4">
            {step > 1 && step < 5 ? (
              <GovLink
                onClick={() => {
                  setErrors([]);
                  setStep((s) => (s - 1) as StepId);
                }}
              >
                <GovIcon icon={ArrowLeft} size="sm" />
                <span>{isZh ? "返回上一步" : "Back"}</span>
              </GovLink>
            ) : (
              <span
                style={{ fontFamily: "var(--gov-font-mono)" }}
                className="text-xs font-bold tracking-wider uppercase text-[var(--gov-ink-secondary)]"
              >
                {isZh ? "一页一事 · ONE THING PER PAGE" : "ONE THING PER PAGE PATTERN"}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {step < 5 ? (
              <GovButton variant="secondary" onClick={triggerErrorDemo}>
                <span className="inline-flex items-center gap-1.5 text-sm">
                  <GovIcon icon={AlertTriangle} size="sm" />
                  <span>
                    {isZh ? "触发 5px 错误校验" : "Test 5px Error Summary"}
                  </span>
                </span>
              </GovButton>
            ) : null}
            <GovTag tone={step === 5 ? "green" : "blue"}>
              {step === 5
                ? isZh
                  ? "已提交完成"
                  : "Submitted"
                : isZh
                  ? `第 ${step} 步，共 4 步`
                  : `Question ${step} of 4`}
            </GovTag>
          </div>
        </div>

        {/* Step Navigation Jump Pills (for quick reviewer inspection) */}
        <div className="mt-4 flex flex-wrap gap-1.5" role="navigation" aria-label={isZh ? "步骤预览" : "Step switcher"}>
          {(
            [
              { id: 1, zh: "1. 服务类型", en: "1. Service" },
              { id: 2, zh: "2. 申请人信息", en: "2. Details" },
              { id: 3, zh: "3. 日期与无障碍", en: "3. Date & Access" },
              { id: 4, zh: "4. 检查答案", en: "4. Check Answers" },
              { id: 5, zh: "5. 确认回执", en: "5. Confirmation" },
            ] as const
          ).map((s) => {
            const active = step === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setErrors([]);
                  setStep(s.id);
                }}
                className={`gov-btn cursor-pointer px-3 py-1.5 text-xs font-bold sm:text-sm ${
                  active
                    ? "bg-[var(--gov-blue-solid)] text-white"
                    : "border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-ink)] hover:bg-[var(--gov-surface-hover)]"
                }`}
              >
                {isZh ? s.zh : s.en}
              </button>
            );
          })}
        </div>

        {/* Main 2/3 Form Column */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <main className="min-w-0 lg:col-span-8">
            <form onSubmit={handleContinue} noValidate className="space-y-6">
              {/* Live 5px Red Error Summary Banner */}
              <GovErrorSummary
                summaryRef={summaryRef}
                title={isZh ? "此页面存在需要更正的问题" : "There is a problem"}
                errors={errors}
                onSelectField={focusField}
              />

              {/* STEP 1: Service Type */}
              {step === 1 ? (
                <div className="space-y-6">
                  <div>
                    <span className="block text-base text-[var(--gov-ink-secondary)]">
                      {isZh ? "第 1 步（共 4 步）" : "Step 1 of 4"}
                    </span>
                    <h1 className="mt-1 text-3xl font-bold leading-tight text-[var(--gov-ink)] sm:text-4xl">
                      {isZh
                        ? "您需要办理哪项通行证业务？"
                        : "What type of digital pass do you need?"}
                    </h1>
                  </div>

                  <GovRadios<ServiceType>
                    name="gov-service-type"
                    legend={
                      isZh ? "请选择一项办理类型" : "Select one application type"
                    }
                    hint={
                      isZh
                        ? "每次仅回答一个核心问题，减少认知负担并便于随时保存。"
                        : "Each page focuses on a single question to keep civic forms clear and stress-free."
                    }
                    errorPrefix={isZh ? "错误：" : "Error:"}
                    error={errorMap["gov-service-type-renewal"]}
                    value={serviceType}
                    onChange={(next) => {
                      setServiceType(next);
                      setErrors([]);
                    }}
                    options={[
                      {
                        value: "renewal",
                        label: isZh
                          ? "换发即将到期的公共数字通行证"
                          : "Renew an expiring civic digital pass",
                        hint: isZh
                          ? "适用于原证件将在 9 个月内过期或已过期不满 2 年的情况。"
                          : "Choose this if your current pass expires within 9 months.",
                      },
                      {
                        value: "first-time",
                        label: isZh
                          ? "首次申领公共数字通行证"
                          : "Apply for a first civic digital pass",
                        hint: isZh
                          ? "需要通过在线身份验证并上传清晰正面证件照片。"
                          : "Requires identity verification and a recent digital photograph.",
                      },
                      {
                        value: "accessibility-priority",
                        label: isZh
                          ? "申请无障碍优先协助通行证"
                          : "Apply for a priority accessibility pass",
                        hint: isZh
                          ? "免收工本费，并自动启用大字版与语音提醒服务。"
                          : "Fee-exempt credential with large-print and audio-relay support.",
                      },
                    ]}
                  />

                  <div className="pt-2">
                    <GovButton type="submit" variant="primary">
                      {isZh ? "保存并继续" : "Save and continue"}
                    </GovButton>
                  </div>
                </div>
              ) : null}

              {/* STEP 2: Applicant Identity */}
              {step === 2 ? (
                <div className="space-y-6">
                  <div>
                    <span className="block text-base text-[var(--gov-ink-secondary)]">
                      {isZh ? "第 2 步（共 4 步）" : "Step 2 of 4"}
                    </span>
                    <h1 className="mt-1 text-3xl font-bold leading-tight text-[var(--gov-ink)] sm:text-4xl">
                      {isZh ? "您的姓名与联系邮箱是什么？" : "What are your contact details?"}
                    </h1>
                  </div>

                  <GovTextInput
                    id="gov-applicant-name"
                    label={isZh ? "法定全名" : "Full name"}
                    hint={
                      isZh
                        ? "请与官方身份证明文件保持一致。"
                        : "Enter your name exactly as it appears on official records."
                    }
                    errorPrefix={isZh ? "错误：" : "Error:"}
                    error={errorMap["gov-applicant-name"]}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />

                  <GovTextInput
                    id="gov-applicant-email"
                    type="email"
                    label={isZh ? "电子邮箱地址" : "Email address"}
                    hint={
                      isZh
                        ? "我们仅使用该邮箱发送申请回执与审核进度通知。"
                        : "We will only use this to send your application receipt and status updates."
                    }
                    errorPrefix={isZh ? "错误：" : "Error:"}
                    error={errorMap["gov-applicant-email"]}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <div className="pt-2">
                    <GovButton type="submit" variant="primary">
                      {isZh ? "保存并继续" : "Save and continue"}
                    </GovButton>
                  </div>
                </div>
              ) : null}

              {/* STEP 3: GDS 3-Box Date Input + Accessibility Checkboxes */}
              {step === 3 ? (
                <div className="space-y-6">
                  <div>
                    <span className="block text-base text-[var(--gov-ink-secondary)]">
                      {isZh ? "第 3 步（共 4 步）" : "Step 3 of 4"}
                    </span>
                    <h1 className="mt-1 text-3xl font-bold leading-tight text-[var(--gov-ink)] sm:text-4xl">
                      {isZh
                        ? "您期望的生效日期与无障碍格式"
                        : "Preferred start date and accessible formats"}
                    </h1>
                  </div>

                  {/* Authentic GDS 3-Box Date Input */}
                  <fieldset
                    className={
                      errorMap["gov-date-day"] ||
                      errorMap["gov-date-month"] ||
                      errorMap["gov-date-year"]
                        ? "gov-form-group-error space-y-2"
                        : "space-y-2"
                    }
                  >
                    <legend className="text-lg font-bold text-[var(--gov-ink)]">
                      {isZh ? "期望生效日期" : "When should your pass start?"}
                    </legend>
                    <p className="text-sm text-[var(--gov-ink-secondary)] sm:text-base">
                      {isZh ? "例如：14 06 2026" : "For example, 14 06 2026"}
                    </p>
                    {errorMap["gov-date-day"] ||
                    errorMap["gov-date-month"] ||
                    errorMap["gov-date-year"] ? (
                      <p className="text-base font-bold text-[var(--gov-red)]">
                        {isZh ? "错误：" : "Error:"}{" "}
                        {errorMap["gov-date-day"] ||
                          errorMap["gov-date-month"] ||
                          errorMap["gov-date-year"]}
                      </p>
                    ) : null}

                    <div className="flex flex-wrap gap-4 pt-1">
                      <div>
                        <label
                          htmlFor="gov-date-day"
                          className="mb-1 block text-sm font-bold text-[var(--gov-ink)]"
                        >
                          {isZh ? "日" : "Day"}
                        </label>
                        <input
                          id="gov-date-day"
                          inputMode="numeric"
                          maxLength={2}
                          value={day}
                          onChange={(e) => setDay(e.target.value)}
                          className={`gov-input w-16 px-2.5 py-2 text-base tabular-nums ${
                            errorMap["gov-date-day"] ? "gov-input-error" : ""
                          }`}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="gov-date-month"
                          className="mb-1 block text-sm font-bold text-[var(--gov-ink)]"
                        >
                          {isZh ? "月" : "Month"}
                        </label>
                        <input
                          id="gov-date-month"
                          inputMode="numeric"
                          maxLength={2}
                          value={month}
                          onChange={(e) => setMonth(e.target.value)}
                          className={`gov-input w-16 px-2.5 py-2 text-base tabular-nums ${
                            errorMap["gov-date-month"] ? "gov-input-error" : ""
                          }`}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="gov-date-year"
                          className="mb-1 block text-sm font-bold text-[var(--gov-ink)]"
                        >
                          {isZh ? "年" : "Year"}
                        </label>
                        <input
                          id="gov-date-year"
                          inputMode="numeric"
                          maxLength={4}
                          value={year}
                          onChange={(e) => setYear(e.target.value)}
                          className={`gov-input w-24 px-2.5 py-2 text-base tabular-nums ${
                            errorMap["gov-date-year"] ? "gov-input-error" : ""
                          }`}
                        />
                      </div>
                    </div>
                  </fieldset>

                  {/* Accessible Correspondence Checkboxes */}
                  <fieldset className="space-y-2.5">
                    <legend className="text-lg font-bold text-[var(--gov-ink)]">
                      {isZh
                        ? "是否需要额外的无障碍纸质通知？（可选）"
                        : "Do you need alternative letter formats? (optional)"}
                    </legend>
                    <div className="space-y-2 pt-1">
                      {(
                        [
                          {
                            id: "large-print",
                            zh: "大字高对比度纸质信件（18pt）",
                            en: "Large print letter (18pt bold)",
                          },
                          {
                            id: "braille",
                            zh: "盲文信件寄送",
                            en: "Braille postal correspondence",
                          },
                          {
                            id: "audio-summary",
                            zh: "纯文本与语音播报摘要",
                            en: "Plain text and audio summary",
                          },
                        ] as const
                      ).map((fmt) => (
                        <label
                          key={fmt.id}
                          className="flex cursor-pointer items-center gap-3 border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] px-3.5 py-2.5"
                        >
                          <input
                            type="checkbox"
                            checked={assistFormats.includes(fmt.id)}
                            onChange={() => toggleFormat(fmt.id)}
                            className="gov-control-focus h-5 w-5 shrink-0 accent-[#0b0c0c]"
                          />
                          <span className="min-w-0 text-base text-[var(--gov-ink)]">
                            {isZh ? fmt.zh : fmt.en}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="pt-2">
                    <GovButton type="submit" variant="primary">
                      {isZh ? "保存并继续" : "Save and continue"}
                    </GovButton>
                  </div>
                </div>
              ) : null}

              {/* STEP 4: Authentic GOV.UK Check Your Answers Summary List */}
              {step === 4 ? (
                <div className="space-y-6">
                  <div>
                    <span className="block text-base text-[var(--gov-ink-secondary)]">
                      {isZh ? "第 4 步（共 4 步）" : "Step 4 of 4"}
                    </span>
                    <h1 className="mt-1 text-3xl font-bold leading-tight text-[var(--gov-ink)] sm:text-4xl">
                      {isZh
                        ? "提交前请核对您的申请信息"
                        : "Check your answers before sending your application"}
                    </h1>
                  </div>

                  <GovSummaryList
                    rows={[
                      {
                        key: isZh ? "办理类型" : "Application type",
                        value: serviceLabel,
                        actionLabel: isZh ? "修改" : "Change",
                        onAction: () => setStep(1),
                      },
                      {
                        key: isZh ? "申请人姓名" : "Full name",
                        value: fullName || "—",
                        actionLabel: isZh ? "修改" : "Change",
                        onAction: () => setStep(2),
                      },
                      {
                        key: isZh ? "联系邮箱" : "Email address",
                        value: email || "—",
                        actionLabel: isZh ? "修改" : "Change",
                        onAction: () => setStep(2),
                      },
                      {
                        key: isZh ? "期望生效日期" : "Preferred start date",
                        value: (
                          <span style={{ fontFamily: "var(--gov-font-mono)" }}>
                            {`${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`}
                          </span>
                        ),
                        actionLabel: isZh ? "修改" : "Change",
                        onAction: () => setStep(3),
                      },
                      {
                        key: isZh ? "无障碍通知格式" : "Accessible formats",
                        value:
                          assistFormats.length > 0
                            ? assistFormats
                                .map((f) =>
                                  f === "large-print"
                                    ? isZh
                                      ? "大字版 (18pt)"
                                      : "Large print (18pt)"
                                    : f === "braille"
                                      ? isZh
                                        ? "盲文寄送"
                                        : "Braille"
                                      : isZh
                                        ? "语音摘要"
                                        : "Audio summary"
                                )
                                .join(", ")
                            : isZh
                              ? "标准电子通知"
                              : "Standard digital notice",
                        actionLabel: isZh ? "修改" : "Change",
                        onAction: () => setStep(3),
                      },
                    ]}
                  />

                  <div className="space-y-3 pt-2">
                    <h2 className="text-xl font-bold text-[var(--gov-ink)]">
                      {isZh ? "立即提交您的申请" : "Now send your application"}
                    </h2>
                    <p className="text-base leading-relaxed text-[var(--gov-ink-secondary)]">
                      {isZh
                        ? "提交此申请即表示您确认以上所填信息真实、准确、完整。"
                        : "By submitting this application you are confirming that, to the best of your knowledge, the details you are providing are correct."}
                    </p>
                    <GovButton type="submit" variant="primary" size="lg">
                      {isZh ? "同意并提交申请" : "Accept and send"}
                    </GovButton>
                  </div>
                </div>
              ) : null}

              {/* STEP 5: Iconic Solid #00703c GOV.UK Confirmation Panel */}
              {step === 5 ? (
                <div className="gov-reveal space-y-6">
                  <div className="bg-[var(--gov-green-panel)] p-6 text-center text-white sm:p-8">
                    <div className="inline-flex items-center justify-center gap-2 text-2xl font-bold sm:text-4xl">
                      <GovIcon icon={CheckCircle2} size="lg" />
                      <span>
                        {isZh ? "申请已成功提交" : "Application complete"}
                      </span>
                    </div>
                    <p className="mt-3 text-base text-white/95 sm:text-lg">
                      {isZh ? "您的受理回执编号" : "Your reference number"}
                    </p>
                    <p
                      style={{ fontFamily: "var(--gov-font-mono)" }}
                      className="mt-1 text-2xl font-bold tracking-widest text-white sm:text-3xl"
                    >
                      HDJ2123F
                    </p>
                  </div>

                  <p className="text-base leading-relaxed text-[var(--gov-ink)]">
                    {isZh
                      ? `我们已向 ${email} 发送正式确认邮件，包含完整申报副本与进度查询链接。`
                      : `We have sent a confirmation email to ${email} with a copy of your answers and tracking link.`}
                  </p>

                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-[var(--gov-ink)]">
                      {isZh ? "接下来会发生什么" : "What happens next"}
                    </h2>
                    <p className="text-base leading-relaxed text-[var(--gov-ink-secondary)]">
                      {isZh
                        ? "公共服务审核中心将在 3 个工作日内完成核验。如需补充材料，我们将通过您登记的邮箱或大字版信件联系您。"
                        : "The Civic Pass Office will review your submission within 3 working days. We will contact you if we need further evidence."}
                    </p>
                  </div>

                  <div className="pt-2">
                    <GovButton variant="secondary" onClick={resetFlow}>
                      <span className="inline-flex items-center gap-1.5">
                        <GovIcon icon={RotateCcw} size="sm" />
                        <span>
                          {isZh ? "重新演示一页一事表单" : "Start another demo application"}
                        </span>
                      </span>
                    </GovButton>
                  </div>
                </div>
              ) : null}
            </form>
          </main>

          {/* Right Help Rail */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="border-t-2 border-[var(--gov-blue-solid)] bg-[var(--gov-surface)] p-4">
              <div className="inline-flex items-center gap-1.5 text-base font-bold text-[var(--gov-ink)]">
                <GovIcon icon={ClipboardCheck} size="sm" />
                <span>
                  {isZh ? "为什么采用一页一事？" : "Why One Thing Per Page?"}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--gov-ink-secondary)]">
                <li>
                  {isZh
                    ? "1. 每次仅聚焦单一问题，屏幕阅读器与键盘跳转路径完全可预测。"
                    : "1. Single question focus gives screen-reader and keyboard users a clear, predictable flow."}
                </li>
                <li>
                  {isZh
                    ? "2. 校验失败时，5px 红边错误摘要直接锚定到出错输入框并激活 #ffdd00 焦点框。"
                    : "2. Validation failures render a 5px red Error Summary linking directly to each invalid input."}
                </li>
                <li>
                  {isZh
                    ? "3. 第 4 步 Summary List 让公民在最终提交前逐项核查并一键返回修改。"
                    : "3. Step 4 Summary List lets citizens audit every answer and jump back via Change links."}
                </li>
              </ul>
            </div>

            <div className="mt-4">
              <GovInsetText className="text-sm">
                {isZh
                  ? "提示：点击右上角「触发 5px 错误校验」按钮，可立即测试错误摘要与焦点黄联动体验。"
                  : "Tip: Click 'Test 5px Error Summary' above to test live validation and anchor-linked #ffdd00 focus."}
              </GovInsetText>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
