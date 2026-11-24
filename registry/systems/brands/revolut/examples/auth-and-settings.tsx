import { CheckCircle2, Lock, ShieldCheck, Snowflake, Unlock } from "lucide-react";
import * as React from "react";
import {
  RVL_CARD_FINISHES,
  RvlBadge,
  RvlButton,
  RvlCard,
  type RvlCardFinish,
  RvlIcon,
  RvlSwitch,
  RvlTextField,
  RvlVirtualCard,
  VeloBankMark,
} from "../primitives";

export default function RevolutAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("wei.lin@velobank.example");
  const [passcode, setPasscode] = React.useState("284910");
  const [monthlyCap, setMonthlyCap] = React.useState("5000");

  const [emailErr, setEmailErr] = React.useState<string | null>(null);
  const [passcodeErr, setPasscodeErr] = React.useState<string | null>(null);
  const [capErr, setCapErr] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [savedBanner, setSavedBanner] = React.useState<string | null>(null);

  const [finish, setFinish] = React.useState<RvlCardFinish>("metal");
  const [frozen, setFrozen] = React.useState(false);
  const [controls, setControls] = React.useState({
    onlinePayments: true,
    contactless: true,
    locationSecurity: true,
    atmWithdrawals: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailErr(
        isZh
          ? "请输入合法的注册邮箱地址（例如 name@domain.com）。"
          : "Enter a valid account email address (e.g. name@domain.com)."
      );
      hasErr = true;
    } else {
      setEmailErr(null);
    }

    if (!/^\d{6}$/.test(passcode.trim())) {
      setPasscodeErr(
        isZh
          ? "安全通行码必须为 6 位纯数字（例如 284910）。"
          : "Security passcode must be exactly 6 numeric digits."
      );
      hasErr = true;
    } else {
      setPasscodeErr(null);
    }

    const capVal = Number(monthlyCap);
    if (Number.isNaN(capVal) || capVal < 100 || capVal > 50000) {
      setCapErr(
        isZh
          ? "月度消费上限需在 $100 至 $50,000 USD 之间。"
          : "Monthly spend limit must be between $100 and $50,000 USD."
      );
      hasErr = true;
    } else {
      setCapErr(null);
    }

    if (hasErr) {
      setSavedBanner(null);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSavedBanner(
        isZh
          ? `身份已核验 · ${RVL_CARD_FINISHES[finish].label.zh} 月度限额已更新为 $${capVal.toLocaleString()}。`
          : `Session verified · ${RVL_CARD_FINISHES[finish].label.en} monthly cap updated to $${capVal.toLocaleString()}.`
      );
    }, 360);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--rvl-bg-canvas)",
        color: "var(--rvl-ink)",
        fontFamily: "var(--rvl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left: Passcode Auth & Spend Cap Validation Form */}
        <RvlCard elevated className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <VeloBankMark className="h-6 w-6" />
                <span
                  style={{ color: "var(--rvl-ink-muted)" }}
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                >
                  {isZh ? "安全核验与消费限额" : "SECURITY ACCESS & CAP"}
                </span>
              </div>
              <h1 className="text-xl font-extrabold tracking-tight">
                {isZh ? "验证通行码并保存卡片策略" : "Verify passcode & update card policy"}
              </h1>
            </div>
            <RvlBadge tone="cobalt" dot>
              <RvlIcon icon={ShieldCheck} size="xs" />
              <span>Passkey + 6-PIN</span>
            </RvlBadge>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <RvlTextField
              id="rvl-auth-email"
              type="email"
              label={isZh ? "账户注册邮箱" : "Account email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailErr}
              placeholder="wei.lin@velobank.example"
            />

            <RvlTextField
              id="rvl-auth-pin"
              type="password"
              inputMode="numeric"
              maxLength={6}
              label={isZh ? "6 位动态安全通行码" : "6-digit security passcode"}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              error={passcodeErr}
              hint={
                isZh
                  ? "用于授权高额换汇与卡片冻结变更"
                  : "Required to authorize limit or card security edits"
              }
            />

            <RvlTextField
              id="rvl-auth-cap"
              inputMode="numeric"
              label={isZh ? "单卡月度消费限额 (USD)" : "Monthly card spend limit (USD)"}
              value={monthlyCap}
              onChange={(e) => setMonthlyCap(e.target.value)}
              error={capErr}
              hint={isZh ? "允许范围：$100 – $50,000 USD" : "Allowed range: $100 – $50,000 USD"}
            />

            {savedBanner ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--rvl-positive-soft)",
                  color: "var(--rvl-positive-ink)",
                  borderRadius: "var(--rvl-radius-sm)",
                }}
                className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold"
              >
                <RvlIcon icon={CheckCircle2} size="sm" />
                <span>{savedBanner}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <RvlButton type="submit" variant="primary" loading={submitting}>
                <RvlIcon icon={Lock} size="xs" />
                <span>{isZh ? "核验并保存风控策略" : "Verify & save policy"}</span>
              </RvlButton>
              <RvlButton
                variant="secondary"
                onClick={() => {
                  setEmail("bad-email");
                  setPasscode("12");
                  setMonthlyCap("999999");
                  setSavedBanner(null);
                }}
              >
                <span>{isZh ? "填入非法值测试校验" : "Fill invalid test"}</span>
              </RvlButton>
            </div>
          </form>
        </RvlCard>

        {/* Right: Virtual Card Freeze & Channel Switches */}
        <RvlCard className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold tracking-tight">
              {isZh ? "虚拟卡通道实时开关" : "Virtual Card Security Controls"}
            </h2>
            <RvlButton
              variant={frozen ? "cobalt" : "danger"}
              size="sm"
              onClick={() => setFrozen((v) => !v)}
            >
              <RvlIcon icon={frozen ? Unlock : Snowflake} size="xs" />
              <span>
                {frozen ? (isZh ? "解除冻结" : "Unfreeze") : isZh ? "立即冻结卡片" : "Freeze card"}
              </span>
            </RvlButton>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(["metal", "chroma", "disposable"] as RvlCardFinish[]).map((f) => {
              const active = finish === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFinish(f)}
                  style={{
                    backgroundColor: active ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                    color: active ? "var(--rvl-cta-ink)" : "var(--rvl-ink-secondary)",
                  }}
                  className="rvl-pill-motion cursor-pointer rounded-full px-3 py-1 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:outline-none"
                >
                  {RVL_CARD_FINISHES[f].label[locale]}
                </button>
              );
            })}
          </div>

          <RvlVirtualCard finish={finish} frozen={frozen} locale={locale} />

          <div style={{ borderColor: "var(--rvl-border)" }} className="space-y-3 border-t pt-4">
            <RvlSwitch
              checked={controls.onlinePayments}
              onCheckedChange={(v) => setControls((c) => ({ ...c, onlinePayments: v }))}
              disabled={frozen}
              label={isZh ? "线上与跨境电商支付" : "Online & e-commerce payments"}
              description={
                isZh ? "支持 3DS 动态生物识别核验" : "Protected with instant 3DS biometric approval"
              }
            />
            <RvlSwitch
              checked={controls.contactless}
              onCheckedChange={(v) => setControls((c) => ({ ...c, contactless: v }))}
              disabled={frozen}
              label={isZh ? "非接触式 NFC 闪付" : "Contactless tap-to-pay"}
              description={
                isZh ? "地铁闸机与线下 POS 毫秒扣款" : "Transit gates and instant POS tap"
              }
            />
            <RvlSwitch
              checked={controls.locationSecurity}
              onCheckedChange={(v) => setControls((c) => ({ ...c, locationSecurity: v }))}
              disabled={frozen}
              label={isZh ? "地理位置反盗刷围栏" : "Location-based security"}
              description={
                isZh
                  ? "刷卡城市与手机定位不符时自动拦截"
                  : "Auto-blocks POS charges far from your phone"
              }
            />
            <RvlSwitch
              checked={controls.atmWithdrawals}
              onCheckedChange={(v) => setControls((c) => ({ ...c, atmWithdrawals: v }))}
              disabled={frozen}
              label={isZh ? "境外 ATM 现金取款" : "Global ATM withdrawals"}
              description={
                isZh ? "建议仅在需要取现时临时开启" : "Keep off when travelling cashless"
              }
            />
          </div>
        </RvlCard>
      </div>
    </div>
  );
}
