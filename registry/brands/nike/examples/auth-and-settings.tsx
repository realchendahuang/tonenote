import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import * as React from "react";
import {
  NkeBadge,
  NkeButton,
  NkeIcon,
  NkePlinthCard,
  NkeSwitch,
  NkeTextField,
  StrideLabMark,
} from "../primitives";

export default function NikeAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("runner@stridelab.example");
  const [inviteCode, setInviteCode] = React.useState("STRIDE-2026");
  const [defaultUsSize, setDefaultUsSize] = React.useState("10");

  const [emailErr, setEmailErr] = React.useState<string | null>(null);
  const [codeErr, setCodeErr] = React.useState<string | null>(null);
  const [sizeErr, setSizeErr] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [savedMsg, setSavedMsg] = React.useState<string | null>(null);

  const [prefs, setPrefs] = React.useState({
    voltEarlyAccess: true,
    dropPushAlerts: true,
    preferEuSizing: false,
    expressCheckout: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailErr(
        isZh
          ? "请输入有效的会员电子邮箱（例如 runner@stridelab.example）。"
          : "Enter a valid member email address (e.g. runner@stridelab.example)."
      );
      hasErr = true;
    } else {
      setEmailErr(null);
    }

    if (!/^STRIDE-\d{4}$/.test(inviteCode.trim().toUpperCase())) {
      setCodeErr(
        isZh
          ? "会员发售码格式必须为 STRIDE- 加 4 位数字（例如 STRIDE-2026）。"
          : "Drop invite code must match STRIDE- followed by 4 digits (e.g. STRIDE-2026)."
      );
      hasErr = true;
    } else {
      setCodeErr(null);
    }

    const numSize = Number(defaultUsSize);
    if (Number.isNaN(numSize) || numSize < 5 || numSize > 15) {
      setSizeErr(
        isZh
          ? "默认 US 鞋码须介于 5 至 15 之间（支持 .5 半码）。"
          : "Default US shoe size must be between 5 and 15 (half sizes supported)."
      );
      hasErr = true;
    } else {
      setSizeErr(null);
    }

    if (hasErr) {
      setSavedMsg(null);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSavedMsg(
        isZh
          ? `STRIDE LAB 会员通行证已激活 · 默认鞋码 US ${numSize} 已同步至抽签档案。`
          : `STRIDE LAB Member Pass verified · Default size US ${numSize} locked for drops.`
      );
    }, 340);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nke-bg-canvas)",
        color: "var(--nke-ink)",
        fontFamily: "var(--nke-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left: Validated Member Pass Registration & Sizing Form */}
        <NkePlinthCard className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <StrideLabMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--nke-font-mono)", color: "var(--nke-ink-muted)" }}
                  className="text-[11px] font-bold uppercase tracking-[0.12em]"
                >
                  {isZh ? "会员通行证与默认尺码" : "MEMBER PASS & SIZING"}
                </span>
              </div>
              <h1
                style={{ fontFamily: "var(--nke-font-condensed)" }}
                className="text-2xl font-extrabold uppercase"
              >
                {isZh ? "激活 VOLT 会员抽签资格" : "ACTIVATE VOLT DROP PASS"}
              </h1>
            </div>
            <NkeBadge tone="volt" dot>
              <NkeIcon icon={Zap} size="xs" />
              <span>VOLT TIER</span>
            </NkeBadge>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <NkeTextField
              id="nke-auth-email"
              type="email"
              label={isZh ? "会员邮箱" : "Member Email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailErr}
              placeholder="runner@stridelab.example"
            />

            <NkeTextField
              id="nke-auth-code"
              label={isZh ? "限量发售优先码" : "Drop Early-Access Code"}
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
              error={codeErr}
              hint={
                isZh
                  ? "格式：STRIDE-2026（用于抢先 15 分钟进入抽签）"
                  : "Format: STRIDE-2026 (unlocks 15m early draw entry)"
              }
            />

            <NkeTextField
              id="nke-auth-size"
              inputMode="decimal"
              label={isZh ? "默认 US 跑鞋尺码" : "Default US Shoe Size"}
              value={defaultUsSize}
              onChange={(e) => setDefaultUsSize(e.target.value)}
              error={sizeErr}
              hint={
                isZh
                  ? "允许范围：US 5 – US 15（例如 9.5 或 10）"
                  : "Allowed range: US 5 – US 15 (e.g. 9.5 or 10)"
              }
            />

            {savedMsg ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--nke-positive-soft)",
                  color: "var(--nke-positive-ink)",
                  borderRadius: "var(--nke-radius-sm)",
                }}
                className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold"
              >
                <NkeIcon icon={CheckCircle2} size="sm" />
                <span>{savedMsg}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <NkeButton type="submit" variant="solid" loading={submitting}>
                <NkeIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "校验并激活通行证" : "Verify & Save Pass"}</span>
              </NkeButton>
              <NkeButton
                variant="outline"
                onClick={() => {
                  setEmail("invalid");
                  setInviteCode("NOPE");
                  setDefaultUsSize("22");
                  setSavedMsg(null);
                }}
              >
                <span>{isZh ? "触发校验报错示例" : "Fill invalid test"}</span>
              </NkeButton>
            </div>
          </form>
        </NkePlinthCard>

        {/* Right: Member Drop Alerts & Checkout Preferences */}
        <NkePlinthCard plinth className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
          <div className="space-y-1">
            <h2
              style={{ fontFamily: "var(--nke-font-condensed)" }}
              className="text-xl font-extrabold uppercase"
            >
              {isZh ? "发售通知与尺码偏好" : "DROP ALERTS & PREFERENCES"}
            </h2>
            <p style={{ color: "var(--nke-ink-secondary)" }} className="text-xs">
              {isZh
                ? "提前锁定尺码单位与闪电下单开关，开售瞬间一步完成登记。"
                : "Pre-configure size units and instant draw alerts ahead of launch windows."}
            </p>
          </div>

          <div style={{ borderColor: "var(--nke-border)" }} className="space-y-3 border-t pt-4">
            <NkeSwitch
              checked={prefs.voltEarlyAccess}
              onCheckedChange={(v) => setPrefs((p) => ({ ...p, voltEarlyAccess: v }))}
              label={isZh ? "VOLT 会员 15 分钟抢先购" : "Volt 15-min early access"}
              description={
                isZh ? "碳板限量款优先解锁抽签通道" : "Priority entry for limited carbon drops"
              }
            />
            <NkeSwitch
              checked={prefs.dropPushAlerts}
              onCheckedChange={(v) => setPrefs((p) => ({ ...p, dropPushAlerts: v }))}
              label={isZh ? "开售前 10 分钟倒计时推送" : "10-min pre-drop push"}
              description={
                isZh ? "含实时尺码库存补货提醒" : "Includes live restock alerts for your size"
              }
            />
            <NkeSwitch
              checked={prefs.preferEuSizing}
              onCheckedChange={(v) => setPrefs((p) => ({ ...p, preferEuSizing: v }))}
              label={isZh ? "默认优先显示 EU 欧码" : "Default to EU sizing grid"}
              description={
                isZh
                  ? "在所有鞋款展台默认切换至 EU 尺码"
                  : "Display EU scale first across every plinth"
              }
            />
            <NkeSwitch
              checked={prefs.expressCheckout}
              onCheckedChange={(v) => setPrefs((p) => ({ ...p, expressCheckout: v }))}
              label={isZh ? "中签后一键极速扣款" : "Express draw checkout"}
              description={
                isZh
                  ? "自动使用已认证默认收货地址与卡号"
                  : "Use verified default address and payment card"
              }
            />
          </div>

          <div
            style={{
              backgroundColor: "var(--nke-bg-card)",
              borderColor: "var(--nke-border)",
              borderRadius: "var(--nke-radius-sm)",
            }}
            className="nke-tabular flex items-center justify-between border p-3.5 text-xs"
          >
            <div>
              <div
                style={{ color: "var(--nke-ink-muted)" }}
                className="font-mono text-[10px] uppercase"
              >
                {isZh ? "当前默认尺码" : "LOCKED PROFILE SIZE"}
              </div>
              <div className="mt-0.5 font-mono font-extrabold">
                {prefs.preferEuSizing
                  ? `EU ${(Number(defaultUsSize) + 34 || 44).toFixed(0)}`
                  : `US ${defaultUsSize || "10"}`}
              </div>
            </div>
            <NkeBadge tone="positive">{isZh ? "已就绪" : "READY"}</NkeBadge>
          </div>
        </NkePlinthCard>
      </div>
    </div>
  );
}
