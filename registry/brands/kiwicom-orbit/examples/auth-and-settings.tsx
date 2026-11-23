import { CheckCircle2, CreditCard, ShieldCheck, UserCheck } from "lucide-react";
import * as React from "react";
import {
  OrbAlert,
  OrbBadge,
  OrbButton,
  OrbCard,
  OrbIcon,
  OrbInput,
  OrbStepper,
  OrbSwitch,
  WayfareArcMark,
} from "../primitives";

export default function KiwiOrbitBookingStepper({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeStep, setActiveStep] = React.useState(2);
  const [fullName, setFullName] = React.useState("LIN WEI");
  const [passportNo, setPassportNo] = React.useState("EA8429104");
  const [email, setEmail] = React.useState("wei.lin@wayfare.example");
  const [nameError, setNameError] = React.useState<string | undefined>(undefined);
  const [passportError, setPassportError] = React.useState<string | undefined>(undefined);
  const [emailError, setEmailError] = React.useState<string | undefined>(undefined);

  const [addCheckedBag, setAddCheckedBag] = React.useState(true);
  const [addProtection, setAddProtection] = React.useState(true);
  const [autoCheckIn, setAutoCheckIn] = React.useState(true);
  const [submitting, setSubmitting] = React.useState(false);
  const [confirmedPnr, setConfirmedPnr] = React.useState<string | null>(null);

  const baseFare = 428;
  const bagFee = addCheckedBag ? 36 : 0;
  const guardFee = addProtection ? 24 : 0;
  const grandTotal = baseFare + bagFee + guardFee;

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    let invalid = false;

    if (fullName.trim().length < 3 || !/^[a-zA-Z\s-]+$/.test(fullName.trim())) {
      setNameError(
        isZh
          ? "请填写与护照机读区一致的英文拼音姓名（至少 3 个字母）。"
          : "Enter passenger name using Latin letters matching the passport MRZ."
      );
      invalid = true;
    } else {
      setNameError(undefined);
    }

    if (!/^[A-Z0-9]{7,10}$/i.test(passportNo.trim())) {
      setPassportError(
        isZh
          ? "护照号码应为 7–10 位字母或数字组合。"
          : "Passport number must be 7–10 alphanumeric characters."
      );
      invalid = true;
    } else {
      setPassportError(undefined);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError(
        isZh
          ? "请输入有效的电子客票接收邮箱。"
          : "Enter a valid email address for e-ticket and boarding pass delivery."
      );
      invalid = true;
    } else {
      setEmailError(undefined);
    }

    if (invalid) {
      setConfirmedPnr(null);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setActiveStep(4);
      setConfirmedPnr("WF-849KQ");
    }, 700);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--orb-bg)",
        color: "var(--orb-ink)",
        fontFamily: "var(--orb-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-4">
        {/* Header & 4-Step Booking Stepper */}
        <OrbCard bodyClassName="space-y-4 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <WayfareArcMark className="h-7 w-7" />
              <div className="min-w-0">
                <h2 className="truncate text-[15px] font-bold">
                  {isZh ? "Wayfare 乘机人校验与预订结账" : "Wayfare Passenger Details & Checkout"}
                </h2>
                <p style={{ color: "var(--orb-ink-muted)" }} className="text-[11px]">
                  {isZh
                    ? "PRG → ZRH → NRT · 14 May · 税费全包实时出票"
                    : "PRG → ZRH → NRT · 14 May · Instant protected e-ticketing"}
                </p>
              </div>
            </div>
            <OrbBadge tone="primary" icon={ShieldCheck}>
              {isZh ? "256-bit 安全结账" : "Verified Secure Checkout"}
            </OrbBadge>
          </div>

          <OrbStepper
            activeStep={activeStep}
            onStepSelect={setActiveStep}
            steps={[
              { id: 1, label: isZh ? "航程已选" : "Itinerary", detail: "PRG → NRT" },
              { id: 2, label: isZh ? "乘机人信息" : "Passenger", detail: fullName || "—" },
              { id: 3, label: isZh ? "行李与保障" : "Add-ons", detail: `€${bagFee + guardFee}` },
              { id: 4, label: isZh ? "确认出票" : "Ticketed", detail: `€${grandTotal}` },
            ]}
          />
        </OrbCard>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left Validated Passenger Form */}
          <OrbCard
            className="lg:col-span-7"
            title={
              <span className="flex items-center gap-2">
                <OrbIcon icon={UserCheck} size="sm" />
                <span>
                  {isZh ? "乘机人证件与服务配置" : "Passenger Passport & Add-On Services"}
                </span>
              </span>
            }
            bodyClassName="p-4"
          >
            <form onSubmit={handleContinue} className="space-y-3.5" noValidate>
              <OrbInput
                label={isZh ? "乘机人姓名 (护照拼音)" : "Passenger Full Name (Passport MRZ)"}
                value={fullName}
                onChange={(v) => {
                  setFullName(v);
                  if (nameError) setNameError(undefined);
                }}
                mono
                error={nameError}
                helperText={
                  isZh
                    ? "清空或输入数字并提交可预览无障碍报错提示。"
                    : "Clear or type digits and submit to preview accessible error alerts."
                }
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <OrbInput
                  label={isZh ? "护照号码" : "Passport Number"}
                  value={passportNo}
                  onChange={(v) => {
                    setPassportNo(v);
                    if (passportError) setPassportError(undefined);
                  }}
                  mono
                  error={passportError}
                />

                <OrbInput
                  label={isZh ? "电子客票接收邮箱" : "E-Ticket Email"}
                  value={email}
                  onChange={(v) => {
                    setEmail(v);
                    if (emailError) setEmailError(undefined);
                  }}
                  error={emailError}
                />
              </div>

              <div
                style={{ borderColor: "var(--orb-divider)" }}
                className="space-y-1 border-t pt-3"
              >
                <OrbSwitch
                  checked={addCheckedBag}
                  onChange={setAddCheckedBag}
                  label={
                    isZh ? "添加 23kg 托运行李 (全程三段通用)" : "Add 23kg Checked Bag (All Legs)"
                  }
                  priceBadge="+€36"
                  description={
                    isZh
                      ? "预购托运行李比机场柜台现买平均节省 42%。"
                      : "Pre-booking online saves 42% compared to airport desk baggage rates."
                  }
                />
                <OrbSwitch
                  checked={addProtection}
                  onChange={setAddProtection}
                  label={isZh ? "Wayfare 联运延误保障" : "Wayfare Disruption Protection"}
                  priceBadge="+€24"
                  description={
                    isZh
                      ? "承运人延误或取消导致错失苏黎世转机时，免费重订下一航班。"
                      : "Instant replacement flight or refund if a delay breaks your Zurich self-transfer."
                  }
                />
                <OrbSwitch
                  checked={autoCheckIn}
                  onChange={setAutoCheckIn}
                  label={isZh ? "开启自动值机并推送登机牌" : "Auto Check-In & Mobile Boarding Pass"}
                  priceBadge={isZh ? "免费" : "Free"}
                  description={
                    isZh
                      ? "起飞前 24 小时自动完成值机并发送至邮箱与手机钱包。"
                      : "Automatically checks you in 24h before departure and emails QR passes."
                  }
                />
              </div>

              {confirmedPnr ? (
                <OrbAlert
                  tone="success"
                  title={
                    isZh
                      ? `行程校验通过 · 定位码 ${confirmedPnr}`
                      : `Passenger Verified · PNR ${confirmedPnr}`
                  }
                >
                  {isZh
                    ? `电子客票与值机凭证已准备发送至 ${email}，总价 €${grandTotal} 已锁定。`
                    : `E-ticket and boarding passes ready for ${email}; total €${grandTotal} locked.`}
                </OrbAlert>
              ) : null}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                <OrbButton
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    setActiveStep(2);
                    setFullName("LIN WEI");
                    setPassportNo("EA8429104");
                    setEmail("wei.lin@wayfare.example");
                    setNameError(undefined);
                    setPassportError(undefined);
                    setEmailError(undefined);
                    setConfirmedPnr(null);
                  }}
                >
                  {isZh ? "重置表单" : "Reset"}
                </OrbButton>
                <OrbButton type="submit" variant="primary" size="lg" loading={submitting}>
                  {!submitting ? <OrbIcon icon={CreditCard} size="sm" /> : null}
                  {isZh ? `确认并锁定 €${grandTotal}` : `Verify & Lock €${grandTotal}`}
                </OrbButton>
              </div>
            </form>
          </OrbCard>

          {/* Right Live Fare Breakdown Table */}
          <OrbCard
            className="lg:col-span-5"
            title={isZh ? "透明费用明细表" : "Itemized Fare Breakdown"}
            bodyClassName="space-y-3 p-4"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[260px] border-collapse text-left">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--orb-surface-inset)",
                      borderColor: "var(--orb-divider)",
                      color: "var(--orb-ink-muted)",
                    }}
                    className="border-b text-[11px] font-semibold uppercase tracking-[0.05em]"
                  >
                    <th className="px-3 py-2">{isZh ? "费用项目" : "Line Item"}</th>
                    <th className="px-3 py-2 text-right">{isZh ? "金额" : "Amount"}</th>
                  </tr>
                </thead>
                <tbody className="text-[12px]">
                  <tr style={{ borderColor: "var(--orb-divider)" }} className="border-b">
                    <td className="px-3 py-2.5">
                      {isZh ? "1× 成人基础联运票 + 税费" : "1× Adult Interlining Fare + Taxes"}
                    </td>
                    <td
                      style={{ fontFamily: "var(--orb-font-mono)" }}
                      className="orb-tabular px-3 py-2.5 text-right font-semibold"
                    >
                      €{baseFare}
                    </td>
                  </tr>
                  <tr style={{ borderColor: "var(--orb-divider)" }} className="border-b">
                    <td className="px-3 py-2.5">
                      {isZh ? "1× 手提行李 (8kg)" : "1× Cabin Bag (8kg)"}
                    </td>
                    <td
                      style={{
                        color: "var(--orb-success-ink)",
                        fontFamily: "var(--orb-font-mono)",
                      }}
                      className="orb-tabular px-3 py-2.5 text-right font-semibold"
                    >
                      {isZh ? "免费" : "Included"}
                    </td>
                  </tr>
                  <tr style={{ borderColor: "var(--orb-divider)" }} className="border-b">
                    <td className="px-3 py-2.5">{isZh ? "23kg 托运行李" : "23kg Checked Bag"}</td>
                    <td
                      style={{ fontFamily: "var(--orb-font-mono)" }}
                      className="orb-tabular px-3 py-2.5 text-right font-semibold"
                    >
                      {addCheckedBag ? `€${bagFee}` : "€0"}
                    </td>
                  </tr>
                  <tr style={{ borderColor: "var(--orb-divider)" }} className="border-b">
                    <td className="px-3 py-2.5">
                      {isZh ? "Wayfare 联运延误保障" : "Disruption Protection"}
                    </td>
                    <td
                      style={{ fontFamily: "var(--orb-font-mono)" }}
                      className="orb-tabular px-3 py-2.5 text-right font-semibold"
                    >
                      {addProtection ? `€${guardFee}` : "€0"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div
              style={{
                backgroundColor: "var(--orb-surface-code)",
                borderColor: "var(--orb-border)",
                borderRadius: "var(--orb-radius-md)",
              }}
              className="flex items-center justify-between border px-3.5 py-3"
            >
              <span className="text-[13px] font-bold">
                {isZh ? "应付总额 (EUR)" : "Grand Total (EUR)"}
              </span>
              <span
                style={{ color: "var(--orb-primary-ink)", fontFamily: "var(--orb-font-mono)" }}
                className="orb-tabular text-[22px] font-bold"
              >
                €{grandTotal}
              </span>
            </div>

            <div
              style={{ color: "var(--orb-success-ink)" }}
              className="flex items-center gap-1.5 text-[12px] font-medium"
            >
              <OrbIcon icon={CheckCircle2} size="xs" />
              {isZh
                ? "含 24 小时免费取消及全额退款权益"
                : "Free cancellation within 24 hours of ticketing"}
            </div>
          </OrbCard>
        </div>
      </div>
    </div>
  );
}
