import { Check, Lock, LogOut, Settings, Shield, Stamp, User } from "lucide-react";
import * as React from "react";
import {
  OrigamiButton,
  OrigamiCraneMark,
  OrigamiCreaseDivider,
  OrigamiFoldCard,
  OrigamiIcon,
  OrigamiInput,
  OrigamiStampBadge,
  OrigamiToggle,
  type OrigamiLocale,
} from "../primitives";

interface FormErrors {
  email?: string;
  passCode?: string;
  passphrase?: string;
}

export default function PaperOrigamiAuthAndSettings({ locale = "zh" }: { locale?: OrigamiLocale }) {
  const isZh = locale === "zh";

  // Sign-In Form State
  const [email, setEmail] = React.useState("lin.yan@orupaper.lab");
  const [passCode, setPassCode] = React.useState("ORU-4082");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Paper & Studio Preferences
  const [defaultGsm, setDefaultGsm] = React.useState<"160gsm" | "240gsm" | "320gsm">("240gsm");
  const [yoshizawaNotation, setYoshizawaNotation] = React.useState(true);
  const [deepReliefShadows, setDeepReliefShadows] = React.useState(true);
  const [metricUnits, setMetricUnits] = React.useState(true);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = isZh
        ? "请输入有效的工坊邮箱地址（例如 member@orupaper.lab）。"
        : "Enter a valid atelier email address (e.g. member@orupaper.lab).";
    }
    if (!/^ORU-\d{4}$/i.test(passCode.trim())) {
      nextErrors.passCode = isZh
        ? "工坊通行编号必须符合 ORU-XXXX（4 位数字）格式。"
        : "Atelier pass code must follow ORU-XXXX (4 digits).";
    }
    if (passphrase.trim().length < 8) {
      nextErrors.passphrase = isZh
        ? "通行口令长度不得少于 8 位字符。"
        : "Passphrase must be at least 8 characters long.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 420);
  };

  const fillDemoCredentials = () => {
    setEmail("lin.yan@orupaper.lab");
    setPassCode("ORU-4082");
    setPassphrase("cotton240gsm");
    setErrors({});
  };

  return (
    <div className="org-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--org-rule)] pb-5">
          <div className="flex items-center gap-3">
            <OrigamiCraneMark className="h-7 w-7 text-[var(--org-ink)]" />
            <div className="min-w-0">
              <div className="org-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--org-vermilion-text)]">
                {isZh ? "ORU PAPER LAB · 通行证与纸张设定" : "ORU PAPER LAB · ATELIER PASS & PREFS"}
              </div>
              <h1 className="org-display text-xl font-bold text-[var(--org-ink)] sm:text-2xl">
                {isZh ? "工坊成员核验与折纸台偏好" : "Member Verification & Paper Bench Settings"}
              </h1>
            </div>
          </div>
          <OrigamiStampBadge tone={signedIn ? "sage" : "neutral"}>
            <OrigamiIcon icon={signedIn ? Check : Lock} size="xs" />
            <span>
              {signedIn ? (isZh ? "已核验入场" : "VERIFIED") : isZh ? "待核验" : "LOCKED"}
            </span>
          </OrigamiStampBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Auth Verification Form */}
          <div className="min-w-0 lg:col-span-6">
            <OrigamiFoldCard elevated accent="vermilion" innerClassName="p-6 pr-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <OrigamiIcon
                    icon={Shield}
                    size="sm"
                    className="text-[var(--org-vermilion-text)]"
                  />
                  <h2 className="org-display text-lg font-bold text-[var(--org-ink)]">
                    {isZh ? "工坊通行证登录校验" : "Atelier Pass Sign-In"}
                  </h2>
                </div>
                {!signedIn ? (
                  <OrigamiButton size="sm" variant="ghost" onClick={fillDemoCredentials}>
                    {isZh ? "填入示例凭证" : "Fill Demo"}
                  </OrigamiButton>
                ) : null}
              </div>

              {signedIn ? (
                <div className="space-y-4">
                  <div
                    style={{
                      backgroundColor: "var(--org-sage-soft)",
                      borderColor: "var(--org-sage)",
                    }}
                    className="rounded-[2px] border p-4 text-sm text-[var(--org-sage-text)]"
                  >
                    <div className="font-semibold">
                      {isZh
                        ? "通行证已核验，工作台切割垫与压痕库已解锁。"
                        : "Atelier pass verified. Cutting bench & crease archive unlocked."}
                    </div>
                    <div className="org-mono mt-1 text-xs opacity-90">
                      {`${passCode.toUpperCase()} · ${email}`}
                    </div>
                  </div>
                  <OrigamiButton
                    variant="paper"
                    onClick={() => {
                      setSignedIn(false);
                      setPassphrase("");
                    }}
                  >
                    <OrigamiIcon icon={LogOut} size="xs" />
                    <span>{isZh ? "退出当前工位" : "Sign Out of Bench"}</span>
                  </OrigamiButton>
                </div>
              ) : (
                <form onSubmit={validateAndSubmit} noValidate className="space-y-4">
                  <OrigamiInput
                    label={isZh ? "工坊邮箱" : "ATELIER EMAIL"}
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    error={errors.email}
                    placeholder="lin.yan@orupaper.lab"
                  />

                  <OrigamiInput
                    label={isZh ? "折纸工坊编号 (ORU-XXXX)" : "STUDIO PASS CODE (ORU-XXXX)"}
                    mono
                    value={passCode}
                    onChange={(e) => {
                      setPassCode(e.target.value.toUpperCase());
                      if (errors.passCode) setErrors((p) => ({ ...p, passCode: undefined }));
                    }}
                    error={errors.passCode}
                    placeholder="ORU-4082"
                  />

                  <OrigamiInput
                    label={isZh ? "通行口令（至少 8 位）" : "PASSPHRASE (MIN 8 CHARS)"}
                    type="password"
                    value={passphrase}
                    onChange={(e) => {
                      setPassphrase(e.target.value);
                      if (errors.passphrase) setErrors((p) => ({ ...p, passphrase: undefined }));
                    }}
                    error={errors.passphrase}
                    helperText={
                      isZh
                        ? "直接点击提交可触发 7 态表单错误校验，或点击右上角“填入示例凭证”。"
                        : "Submit blank to verify accessible error states, or click Fill Demo above."
                    }
                    placeholder="••••••••"
                  />

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <OrigamiButton type="submit" variant="primary" loading={submitting}>
                      <OrigamiIcon icon={Stamp} size="xs" />
                      <span>
                        {submitting
                          ? isZh
                            ? "核验印记中..."
                            : "Verifying Seal..."
                          : isZh
                            ? "核验并解锁工位"
                            : "Verify & Unlock"}
                      </span>
                    </OrigamiButton>
                  </div>
                </form>
              )}
            </OrigamiFoldCard>
          </div>

          {/* Right Paper Preferences & Live Dog-Ear Pass Preview */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <OrigamiFoldCard elevated accent="indigo" innerClassName="p-6 pr-8 space-y-5">
              <div className="flex items-center gap-2">
                <OrigamiIcon icon={Settings} size="sm" className="text-[var(--org-indigo-text)]" />
                <h2 className="org-display text-lg font-bold text-[var(--org-ink)]">
                  {isZh ? "默认纸张与折痕渲染设定" : "Cardstock & Crease Preferences"}
                </h2>
              </div>

              <div className="space-y-2">
                <div className="org-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--org-ink-muted)]">
                  {isZh ? "默认裁切纸张克重" : "DEFAULT CARDSTOCK WEIGHT"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["160gsm", "240gsm", "320gsm"] as const).map((weight) => (
                    <button
                      key={weight}
                      type="button"
                      onClick={() => setDefaultGsm(weight)}
                      style={{
                        backgroundColor:
                          defaultGsm === weight
                            ? "var(--org-indigo-fill)"
                            : "var(--org-bg-surface)",
                        color: defaultGsm === weight ? "var(--org-on-indigo)" : "var(--org-ink)",
                        borderColor:
                          defaultGsm === weight ? "var(--org-indigo)" : "var(--org-rule)",
                      }}
                      className="org-mono org-transition cursor-pointer rounded-[2px] border py-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]"
                    >
                      {weight}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <OrigamiToggle
                  checked={yoshizawaNotation}
                  onChange={setYoshizawaNotation}
                  label={isZh ? "吉泽章山谷折痕图例" : "Yoshizawa Mountain/Valley Legend"}
                  hint={
                    isZh
                      ? "在所有折痕图谱旁标注点划山折与虚线谷折符号"
                      : "Annotate every diagram with standard dash-dot & dashed keys"
                  }
                />
                <OrigamiToggle
                  checked={deepReliefShadows}
                  onChange={setDeepReliefShadows}
                  label={isZh ? "纸面浮雕投影增强" : "Enhanced Paper Relief Shadows"}
                  hint={
                    isZh
                      ? "强化折角三角形背影与卡纸层叠空间感"
                      : "Deepen dog-ear flap cast shadows across stacked cardstock"
                  }
                />
                <OrigamiToggle
                  checked={metricUnits}
                  onChange={setMetricUnits}
                  label={isZh ? "公制毫米刻度 (mm)" : "Metric Millimeter Scale (mm)"}
                  hint={
                    isZh
                      ? "切换 210mm 公制标尺或传统寸分比例"
                      : "Switch between 210mm metric sizing and traditional sun units"
                  }
                />
              </div>
            </OrigamiFoldCard>

            {/* Live Dog-Ear Atelier Pass Card Preview */}
            <OrigamiFoldCard elevated accent="vermilion" innerClassName="p-5 pr-8 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="org-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--org-vermilion-text)]">
                  {isZh ? "实时工坊纸质通行证预览" : "LIVE CARDSTOCK PASS PREVIEW"}
                </span>
                <OrigamiStampBadge tone="indigo">{defaultGsm}</OrigamiStampBadge>
              </div>
              <OrigamiCreaseDivider kind="valley" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    style={{
                      backgroundColor: "var(--org-vermilion-soft)",
                      borderColor: "var(--org-vermilion)",
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-[2px] border text-[var(--org-vermilion-text)]"
                  >
                    <OrigamiIcon icon={User} size="md" />
                  </div>
                  <div className="min-w-0">
                    <div className="org-mono text-sm font-bold text-[var(--org-ink)]">
                      {passCode || "ORU-0000"}
                    </div>
                    <div className="truncate text-xs text-[var(--org-ink-muted)]">
                      {email || "member@orupaper.lab"}
                    </div>
                  </div>
                </div>
                <div className="org-mono text-right text-[10px] text-[var(--org-ink-secondary)]">
                  <div>{yoshizawaNotation ? "YOSHIZAWA · ON" : "YOSHIZAWA · OFF"}</div>
                  <div>{metricUnits ? "210 × 210 MM" : "7.0 × 7.0 SUN"}</div>
                </div>
              </div>
            </OrigamiFoldCard>
          </div>
        </div>
      </div>
    </div>
  );
}
