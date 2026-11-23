import { CheckCircle2, CreditCard, Phone, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  BaseBadge,
  BaseButton,
  BaseCard,
  BaseIcon,
  BaseInputWell,
  BaseSwitch,
  MetroRideMark,
} from "../primitives";

export default function BaseAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [phone, setPhone] = React.useState("+1 415 555 0198");
  const [pickupPin, setPickupPin] = React.useState("4820");
  const [phoneErr, setPhoneErr] = React.useState<string | null>(null);
  const [pinErr, setPinErr] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [verifiedMsg, setVerifiedMsg] = React.useState<string | null>(null);

  const [profile, setProfile] = React.useState<"personal" | "business">("business");
  const [safety, setSafety] = React.useState({
    pinVerify: true,
    rideCheck: true,
    shareEta: false,
    quietCabin: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    const digits = phone.replace(/[^\d]/g, "");
    if (digits.length < 8) {
      setPhoneErr(
        isZh
          ? "请输入至少 8 位有效手机号（例如 +86 138 0013 8000 或 +1 415 555 0198）。"
          : "Enter a valid mobile number with at least 8 digits (e.g. +1 415 555 0198)."
      );
      hasErr = true;
    } else {
      setPhoneErr(null);
    }

    if (!/^\d{4}$/.test(pickupPin.trim())) {
      setPinErr(
        isZh
          ? "上车核验码必须为 4 位数字（例如 4820）。"
          : "Pickup verification PIN must be exactly 4 numeric digits."
      );
      hasErr = true;
    } else {
      setPinErr(null);
    }

    if (hasErr) {
      setVerifiedMsg(null);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setVerifiedMsg(
        isZh
          ? `乘客档案已验证 · 专属上车码 ${pickupPin} 已绑定。`
          : `Rider identity verified · Pickup PIN ${pickupPin} armed.`
      );
    }, 360);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ubr-bg-canvas)",
        color: "var(--ubr-ink)",
        fontFamily: "var(--ubr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left: Rider Verification & Pickup PIN Validation */}
        <BaseCard elevated className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <MetroRideMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--ubr-font-mono)", color: "var(--ubr-ink-muted)" }}
                  className="text-[11px] font-semibold uppercase tracking-[0.1em]"
                >
                  {isZh ? "乘客身份与安全码" : "RIDER IDENTITY & PIN"}
                </span>
              </div>
              <h1
                style={{ fontFamily: "var(--ubr-font-display)" }}
                className="text-xl font-extrabold tracking-[-0.025em]"
              >
                {isZh ? "行程安全核验与登录设置" : "Rider Verification & Pickup PIN"}
              </h1>
            </div>
            <BaseBadge tone={verifiedMsg ? "positive" : "neutral"} dot>
              {verifiedMsg ? (isZh ? "已核验" : "Verified") : isZh ? "标准档案" : "Standard"}
            </BaseBadge>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <BaseInputWell
              id="ubr-rider-phone"
              label={isZh ? "联系手机号" : "Mobile Number"}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (phoneErr) setPhoneErr(null);
              }}
              mono
              leading={<BaseIcon icon={Phone} size="xs" className="text-[var(--ubr-ink-muted)]" />}
              error={phoneErr}
            />

            <BaseInputWell
              id="ubr-pickup-pin"
              label={isZh ? "固定 4 位上车安全码 (PIN)" : "4-Digit Pickup Safety PIN"}
              value={pickupPin}
              onChange={(e) => {
                setPickupPin(e.target.value);
                if (pinErr) setPinErr(null);
              }}
              mono
              maxLength={6}
              error={pinErr}
              hint={
                isZh
                  ? "每次行程启动前司机需输入此 4 位数字"
                  : "Driver enters these 4 digits before starting your ride"
              }
            />

            {verifiedMsg ? (
              <div
                style={{
                  backgroundColor: "var(--ubr-positive-soft)",
                  color: "var(--ubr-positive-ink)",
                  borderRadius: "var(--ubr-radius-sm)",
                }}
                className="flex items-center gap-2 px-3 py-2.5 text-xs font-semibold"
              >
                <BaseIcon icon={CheckCircle2} size="sm" />
                <span>{verifiedMsg}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <BaseButton type="submit" variant="primary" loading={submitting}>
                <span>
                  {submitting
                    ? isZh
                      ? "正在保存…"
                      : "Saving…"
                    : isZh
                      ? "保存并启用核验"
                      : "Save Verification"}
                </span>
              </BaseButton>
              <BaseButton
                variant="secondary"
                onClick={() => {
                  setPhone("123");
                  setPickupPin("99X");
                }}
              >
                <span>{isZh ? "填入非法样例" : "Test Invalid Input"}</span>
              </BaseButton>
            </div>
          </form>
        </BaseCard>

        {/* Right: Payment Profile & Ride Safety Toggles */}
        <BaseCard className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-extrabold">
              <BaseIcon icon={CreditCard} size="sm" />
              <span>{isZh ? "支付档案与安全守护" : "Payment Profile & RideCheck"}</span>
            </div>
            <BaseIcon icon={ShieldCheck} size="sm" className="text-[var(--ubr-positive)]" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: "personal", label: isZh ? "个人出行 · 尾号 8842" : "Personal · ••8842" },
                { id: "business", label: isZh ? "企业报销 · 自动开票" : "Business · Auto Receipt" },
              ] as const
            ).map((opt) => {
              const active = profile === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setProfile(opt.id)}
                  style={{
                    backgroundColor: active ? "var(--ubr-primary)" : "var(--ubr-bg-well)",
                    color: active ? "var(--ubr-ink-on-primary)" : "var(--ubr-ink)",
                    borderRadius: "var(--ubr-radius-sm)",
                  }}
                  className="ubr-btn-motion ubr-focus-ring cursor-pointer px-3 py-2.5 text-left text-xs font-bold"
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            {(
              [
                {
                  key: "pinVerify",
                  title: { zh: "上车 PIN 核验", en: "Verify Your Ride PIN" },
                  desc: {
                    zh: "仅在核对 4 位安全码后开启计费与导航。",
                    en: "Require your 4-digit PIN before any trip starts.",
                  },
                },
                {
                  key: "rideCheck",
                  title: { zh: "异常停留自动检测", en: "RideCheck Route Guard" },
                  desc: {
                    zh: "路线偏离或长时间异常静止时主动弹窗关怀。",
                    en: "Proactive check-in on unexpected stops or route deviations.",
                  },
                },
                {
                  key: "quietCabin",
                  title: { zh: "默认静音座舱偏好", en: "Quiet Cabin Preference" },
                  desc: {
                    zh: "向舒适/专车司机提前同步偏好安静行程。",
                    en: "Signal quiet-ride preference to Comfort & Black drivers.",
                  },
                },
                {
                  key: "shareEta",
                  title: { zh: "夜间自动分享行程", en: "Auto-Share Late-Night ETA" },
                  desc: {
                    zh: "晚 22:00 后自动向紧急联系人同步实时定位。",
                    en: "Share live location with trusted contacts after 10 PM.",
                  },
                },
              ] as const
            ).map((item) => (
              <div
                key={item.key}
                style={{
                  backgroundColor: "var(--ubr-bg-well)",
                  borderRadius: "var(--ubr-radius-sm)",
                }}
                className="flex items-start justify-between gap-3 p-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs font-bold">{item.title[locale]}</div>
                  <div style={{ color: "var(--ubr-ink-muted)" }} className="text-[11px]">
                    {item.desc[locale]}
                  </div>
                </div>
                <BaseSwitch
                  checked={safety[item.key]}
                  onCheckedChange={() =>
                    setSafety((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                  }
                  label={item.title[locale]}
                />
              </div>
            ))}
          </div>
        </BaseCard>
      </div>
    </div>
  );
}
