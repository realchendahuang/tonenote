import { Check, KeyRound, LogOut, ShieldCheck, SlidersHorizontal, UserCheck } from "lucide-react";
import * as React from "react";
import {
  CnvBadge,
  CnvBroadsheetPanel,
  CnvButton,
  CnvIcon,
  CnvInput,
  CnvSwitch,
  CnvTabs,
  CnvWedgeMark,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type StampTone = "red" | "ochre" | "ink";

interface FormErrors {
  email?: string;
  pressCode?: string;
  passkey?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PRESS_CODE_RE = /^PR24-[A-Z0-9-]{3,}$/i;

export default function ConstructivistAuthAndSettings({
  locale = "zh",
}: {
  locale?: SettingsLocale;
}) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("v.stepanova@redwedge24.org");
  const [pressCode, setPressCode] = React.useState("PR24-MSK-019");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const [stampTone, setStampTone] = React.useState<StampTone>("red");
  const [halftoneGrain, setHalftoneGrain] = React.useState(true);
  const [diagonalRibbon, setDiagonalRibbon] = React.useState(true);
  const [duotoneLock, setDuotoneLock] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的印社工作邮箱（例如 press@redwedge24.org）。"
        : "Enter a valid press collective email (e.g. press@redwedge24.org).";
    }
    if (!PRESS_CODE_RE.test(pressCode.trim())) {
      next.pressCode = isZh
        ? "印务编号必须以 PR24- 开头并包含至少 3 位字符（如 PR24-MSK-019）。"
        : "Operator badge must start with PR24- followed by 3+ characters (e.g. PR24-MSK-019).";
    }
    if (passkey.trim().length < 6) {
      next.passkey = isZh
        ? "制版房通行口令至少需要 6 位字符。"
        : "Pressroom passkey must be at least 6 characters.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSignedIn(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 320);
  };

  const fillDemo = () => {
    setEmail("v.stepanova@redwedge24.org");
    setPressCode("PR24-MSK-019");
    setPasskey("wedge-1924");
    setErrors({});
  };

  const savePrefs = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div
      className={`cnv-root min-h-full w-full overflow-x-hidden ${halftoneGrain ? "cnv-halftone" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--cnv-rule)",
            borderWidth: "var(--cnv-rule-width)",
            backgroundColor: "var(--cnv-bg-elevated)",
            boxShadow: "var(--cnv-shadow-press)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-solid p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <CnvWedgeMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="cnv-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--cnv-red-text)]">
                RED WEDGE PRESS 24 · {isZh ? "印务主管名录" : "OPERATOR REGISTRY"}
              </div>
              <h1 className="cnv-display text-2xl uppercase sm:text-3xl">
                {isZh ? "制版房核验与印刷设定" : "PRESS AUTH & EDITION SETTINGS"}
              </h1>
            </div>
          </div>
          <CnvBadge tone={signedIn ? "red" : "ink"} wedge={signedIn}>
            <CnvIcon icon={signedIn ? UserCheck : ShieldCheck} size="xs" />
            <span>
              {signedIn
                ? isZh
                  ? "印务会话生效中"
                  : "PRESSROOM VERIFIED"
                : isZh
                  ? "等待主管核验"
                  : "PENDING VERIFICATION"}
            </span>
          </CnvBadge>
        </header>

        {diagonalRibbon && (
          <div className="px-1">
            <div
              style={{
                backgroundColor: "var(--cnv-red-fill)",
                color: "var(--cnv-on-red)",
              }}
              className="cnv-mono -rotate-1 px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase"
            >
              {isZh
                ? "制版安全规程：全部印版发布前须完成主管凭证核验"
                : "PRESSROOM PROTOCOL: OPERATOR CREDENTIALS REQUIRED BEFORE PLATE RELEASE"}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <CnvBroadsheetPanel
              code="AUTH · PR24"
              title={isZh ? "印务主管凭证登录" : "OPERATOR SIGN-IN"}
              ribbon="PRESSROOM"
              striped
            >
              {signedIn ? (
                <div className="space-y-4">
                  <div
                    style={{
                      borderColor: "var(--cnv-rule)",
                      backgroundColor: "var(--cnv-red-soft)",
                    }}
                    className="border-[3px] p-4"
                  >
                    <div className="cnv-mono flex items-center gap-2 text-xs font-bold uppercase text-[var(--cnv-red-text)]">
                      <CnvIcon icon={Check} size="sm" />
                      <span>
                        {isZh ? "双色轮转印机控制权已解锁" : "ROTARY PRESS ACCESS GRANTED"}
                      </span>
                    </div>
                    <div className="mt-2 space-y-1 text-sm">
                      <div className="cnv-mono font-bold">{pressCode}</div>
                      <div className="text-xs text-[var(--cnv-ink-secondary)]">{email}</div>
                    </div>
                  </div>
                  <CnvButton
                    variant="surface"
                    onClick={() => {
                      setSignedIn(false);
                      setPasskey("");
                    }}
                  >
                    <CnvIcon icon={LogOut} size="xs" />
                    <span>{isZh ? "退出印务会话" : "Sign Out Operator"}</span>
                  </CnvButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <CnvInput
                    label={isZh ? "印社工作邮箱" : "OPERATOR EMAIL"}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={errors.email}
                  />
                  <CnvInput
                    label={isZh ? "主管工牌编号 (PR24-*)" : "BADGE CODE (PR24-*)"}
                    value={pressCode}
                    onChange={(e) => setPressCode(e.target.value)}
                    error={errors.pressCode}
                  />
                  <CnvInput
                    label={isZh ? "制版房通行口令" : "PRESSROOM PASSKEY"}
                    type="password"
                    value={passkey}
                    onChange={(e) => setPasskey(e.target.value)}
                    placeholder={
                      isZh
                        ? "至少 6 位字符（可点示范填充）"
                        : "At least 6 characters (or click demo fill)"
                    }
                    error={errors.passkey}
                  />
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <CnvButton type="submit" variant={stampTone} loading={submitting}>
                      <CnvIcon icon={KeyRound} size="xs" />
                      <span>{isZh ? "验证并解锁印机" : "Verify & Unlock Press"}</span>
                    </CnvButton>
                    <CnvButton variant="surface" onClick={fillDemo}>
                      {isZh ? "填充示范凭证" : "Fill Demo Credentials"}
                    </CnvButton>
                  </div>
                </form>
              )}
            </CnvBroadsheetPanel>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <CnvBroadsheetPanel
              code="CONFIG · 2-INK"
              title={isZh ? "印前制版与双色画布偏好" : "PREPRESS & DUOTONE PREFERENCES"}
              shadow="red"
            >
              <div className="space-y-5">
                <div>
                  <div className="cnv-mono mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase">
                    <CnvIcon icon={SlidersHorizontal} size="xs" />
                    <span>{isZh ? "主印章色板" : "PRIMARY STAMP ACCENT"}</span>
                  </div>
                  <CnvTabs
                    value={stampTone}
                    onChange={setStampTone}
                    accent={stampTone === "ink" ? "ink" : "red"}
                    items={[
                      { value: "red", label: isZh ? "朱红主印" : "Vermilion" },
                      { value: "ochre", label: isZh ? "信号赭黄" : "Ochre" },
                      { value: "ink", label: isZh ? "碳黑印版" : "Carbon" },
                    ]}
                  />
                </div>

                <div
                  style={{
                    borderColor: "var(--cnv-rule)",
                    backgroundColor: "var(--cnv-bg-surface)",
                  }}
                  className="space-y-4 border-2 p-4"
                >
                  <CnvSwitch
                    checked={halftoneGrain}
                    onChange={setHalftoneGrain}
                    label={isZh ? "启用新闻纸网点纸纹" : "Enable Newsprint Halftone Screen"}
                    description={
                      isZh ? "背景叠加 10px 纯 CSS 网点" : "Renders 10px pure-CSS halftone dots"
                    }
                  />
                  <CnvSwitch
                    checked={diagonalRibbon}
                    onChange={setDiagonalRibbon}
                    label={isZh ? "显示倾斜警示口号带" : "Show Angled Callout Ribbon"}
                    description={
                      isZh ? "页面顶部保留 -1° 醒目斜带" : "Displays subtle -1° announcement strip"
                    }
                  />
                  <CnvSwitch
                    checked={duotoneLock}
                    onChange={setDuotoneLock}
                    label={isZh ? "锁定双色叠印锐利校样" : "Lock Duotone Crisp Proofing"}
                    description={
                      isZh ? "限制附加色板防止低对比失真" : "Restricts off-palette pastel hues"
                    }
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <CnvButton variant="ink" onClick={savePrefs}>
                    {isZh ? "保存制版房偏好" : "Save Press Preferences"}
                  </CnvButton>
                  {savedNotice && (
                    <CnvBadge tone="ochre">
                      <CnvIcon icon={Check} size="xs" />
                      <span>{isZh ? "偏好已写入" : "PREFS SAVED"}</span>
                    </CnvBadge>
                  )}
                </div>
              </div>
            </CnvBroadsheetPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
