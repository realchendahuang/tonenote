"use client";

import { CheckCircle2, ChevronLeft, KeyRound, RotateCcw } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneFluidTray } from "../fluid";
import { triggerToneSound, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { ToneField } from "../patterns";
import { isImeComposing, triggerToneHaptic, useToneLocale } from "../runtime";
import { ToneButton } from "../ui/button";
import { ToneInput } from "../ui/input";
import { ToneMark } from "../ui/mark";
import { ToneOtpInput } from "../ui/otp-input";

/* --- 1. ToneAuthGlassBlock --- */

export type ToneAuthStep = "email" | "otp" | "success";

export interface ToneAuthGlassBlockProps {
  /** Render inside a bounded embedded frame (default `true`); pass `false` for full-viewport standalone page */
  contained?: boolean;
  /** Brand header slot (defaults to ToneMark + ToneNote) */
  brand?: React.ReactNode;
  /** Initial email address */
  defaultEmail?: string;
  /** Solid neutral paper card (default `"solid"`) or overlay glass surface when floated */
  surface?: "solid" | "glass";
  /** Show hardware passkey sign-in option (default `true`) */
  allowPasskey?: boolean;
  /** Optional custom async/sync code dispatch callback */
  onSendCode?: (email: string) => void;
  /** Fired once OTP verification or passkey login succeeds */
  onComplete?: (payload: { email: string; method: "otp" | "passkey" }) => void;
  locale?: ToneLocale;
  className?: string;
}

export function ToneAuthGlassBlock({
  contained = true,
  brand,
  defaultEmail = "lin@tonenote.io",
  allowPasskey = true,
  onSendCode,
  onComplete,
  locale,
  className = "",
}: ToneAuthGlassBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const [step, setStep] = React.useState<ToneAuthStep>("email");
  const [email, setEmail] = React.useState(defaultEmail);
  const [otp, setOtp] = React.useState("");
  const [method, setMethod] = React.useState<"otp" | "passkey">("otp");
  const [verifying, setVerifying] = React.useState(false);
  const [ssoMode, setSsoMode] = React.useState(false);
  const [footerNotice, setFooterNotice] = React.useState<string | null>(null);

  const timerRef = React.useRef<number | null>(null);
  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const clearVerifyTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = email.trim();
    if (!normalized) return;
    setFooterNotice(null);
    onSendCode?.(normalized);
    setMethod("otp");
    setOtp("");
    setStep("otp");
  };

  const verifyCode = (code: string) => {
    if (code.length < 6 || verifying) return;
    clearVerifyTimer();
    setVerifying(true);
    triggerToneHaptic("selection");
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setVerifying(false);
      setMethod("otp");
      setStep("success");
      triggerToneHaptic("success");
      triggerToneSound("confirm");
      onComplete?.({ email: email.trim() || defaultEmail, method: "otp" });
    }, 240);
  };

  const triggerPasskey = () => {
    clearVerifyTimer();
    setFooterNotice(null);
    setMethod("passkey");
    setStep("success");
    triggerToneHaptic("success");
    triggerToneSound("confirm");
    onComplete?.({ email: email.trim() || defaultEmail, method: "passkey" });
  };

  const resetFlow = () => {
    clearVerifyTimer();
    setOtp("");
    setVerifying(false);
    setFooterNotice(null);
    setStep("email");
  };

  const brandLabel = typeof brand === "string" && brand.trim() ? brand.trim() : "ToneNote";
  const customBrandNode = brand && typeof brand !== "string" ? brand : null;

  const headingText =
    step === "email"
      ? ssoMode
        ? isZh
          ? `企业 SSO 登录`
          : `Enterprise SSO`
        : isZh
          ? `登录 ${brandLabel}`
          : `Sign in to ${brandLabel}`
      : step === "otp"
        ? isZh
          ? "输入 6 位验证码"
          : "Enter verification code"
        : isZh
          ? "身份已验证"
          : "Session verified";

  const contextLine =
    step === "email"
      ? ssoMode
        ? isZh
          ? "输入企业工作邮箱以匹配所属组织单点登录策略。"
          : "Enter your corporate email to route through your SAML provider."
        : isZh
          ? "使用工作邮箱或通行密钥进入工作区。"
          : "Continue with your work email or hardware passkey."
      : step === "otp"
        ? isZh
          ? `验证码已发送至 ${email.trim() || defaultEmail}，5 分钟内有效。`
          : `Sent a 6-digit code to ${email.trim() || defaultEmail}. Valid for 5 minutes.`
        : isZh
          ? "当前设备会话已安全建立，可直接进入工作区。"
          : "Your session is authenticated and ready on this device.";

  const RootTag = contained ? "div" : "main";
  const HeadingTag = contained ? "h2" : "h1";

  return (
    <RootTag
      className={toneCn(
        "relative flex w-full flex-col items-center overflow-x-clip text-[var(--tone-ink)]",
        contained
          ? "tone-stage min-h-[420px] justify-start rounded-[var(--tone-radius-xl)] px-5 py-8 sm:px-8 sm:py-10"
          : "min-h-dvh justify-between rounded-none border-0 bg-[var(--tone-bg-stage)] px-5 pt-[13vh] pb-8 shadow-none sm:px-8",
        className
      )}
    >
      <div
        className={toneCn("relative z-10 w-full", contained ? "max-w-[404px]" : "max-w-[420px]")}
      >
        <ToneFluidTray
          open
          placement="inline"
          surface="solid"
          viewKey={step}
          locale={activeLocale}
          className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)]"
          contentClassName="p-6 sm:p-7"
        >
          <div className="mb-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {customBrandNode ?? <ToneMark className="h-6 w-6 shrink-0" />}
              </div>
              {step === "otp" && (
                <button
                  type="button"
                  onClick={() => {
                    clearVerifyTimer();
                    setVerifying(false);
                    setStep("email");
                  }}
                  className="tone-focus tone-touch-target inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
                >
                  <ChevronLeft
                    size={14}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="tone-rtl-flip"
                  />
                  <span>{isZh ? "更换邮箱" : "Change email"}</span>
                </button>
              )}
              {step === "email" && ssoMode && (
                <button
                  type="button"
                  onClick={() => {
                    setSsoMode(false);
                    setFooterNotice(null);
                  }}
                  className="tone-focus tone-touch-target inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
                >
                  <ChevronLeft
                    size={14}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="tone-rtl-flip"
                  />
                  <span>{isZh ? "标准登录" : "Standard sign-in"}</span>
                </button>
              )}
            </div>

            <HeadingTag
              style={{
                fontSize: "var(--tone-text-2xl)",
                lineHeight: "var(--tone-leading-tight)",
              }}
              className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
            >
              {headingText}
            </HeadingTag>
            <p className="mt-1.5 text-[length:var(--tone-text-caption)] leading-[var(--tone-leading-snug)] text-[var(--tone-ink-muted)]">
              {contextLine}
            </p>
          </div>

          {step === "email" && (
            <form onSubmit={submitEmail} className="space-y-4">
              <ToneField label={isZh ? "工作邮箱" : "Work email"}>
                <ToneInput
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (isImeComposing(e) && e.key === "Enter") {
                      e.preventDefault();
                    }
                  }}
                  placeholder="zhiyao@tonenote.app"
                  autoComplete="email"
                />
              </ToneField>

              <ToneButton
                type="submit"
                variant="primary"
                className="w-full"
                disabled={!email.trim()}
              >
                {ssoMode
                  ? isZh
                    ? "继续单点登录"
                    : "Continue with SSO"
                  : isZh
                    ? "发送验证码"
                    : "Continue with email"}
              </ToneButton>

              {allowPasskey && !ssoMode && (
                <>
                  <div className="flex items-center gap-3 py-0.5">
                    <span className="h-px flex-1 bg-[var(--tone-border)]" />
                    <span className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                      {isZh ? "或" : "or"}
                    </span>
                    <span className="h-px flex-1 bg-[var(--tone-border)]" />
                  </div>

                  <ToneButton
                    type="button"
                    variant="secondary"
                    className="w-full"
                    onClick={triggerPasskey}
                  >
                    <KeyRound size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{isZh ? "使用通行密钥登录" : "Sign in with passkey"}</span>
                  </ToneButton>
                </>
              )}
            </form>
          )}

          {step === "otp" && (
            <div className="space-y-5">
              <div className="flex justify-center py-1">
                <ToneOtpInput
                  length={6}
                  value={otp}
                  onChange={setOtp}
                  onComplete={verifyCode}
                  disabled={verifying}
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOtp("842916");
                    verifyCode("842916");
                  }}
                  className="tone-focus tone-touch-target tone-tabular cursor-pointer text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] hover:underline motion-reduce:transition-none"
                >
                  {isZh ? "填入验证码 842916" : "Fill code 842916"}
                </button>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]"
                >
                  {otp.length}/6
                </span>
              </div>

              <ToneButton
                type="button"
                variant="primary"
                className="w-full"
                loading={verifying}
                disabled={otp.length < 6}
                onClick={() => verifyCode(otp)}
              >
                {isZh ? "验证并登录" : "Verify and continue"}
              </ToneButton>
            </div>
          )}

          {step === "success" && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] text-[var(--tone-success-ink)]">
                  <CheckCircle2 size={18} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                    {email.trim() || defaultEmail}
                  </div>
                  <div className="tone-tabular mt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                    {method === "passkey"
                      ? isZh
                        ? "通行密钥已验证 · 本机设备"
                        : "Passkey verified · This device"
                      : isZh
                        ? "会话有效期 14 天 · 香港节点"
                        : "14-day session · Hong Kong"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <ToneButton type="button" variant="secondary" size="sm" onClick={resetFlow}>
                  <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "切换账号" : "Switch account"}</span>
                </ToneButton>
                <ToneButton
                  type="button"
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => onComplete?.({ email: email.trim() || defaultEmail, method })}
                >
                  {isZh ? "进入工作区" : "Open workspace"}
                </ToneButton>
              </div>
            </div>
          )}
        </ToneFluidTray>

        {footerNotice && !contained && (
          <p
            role="status"
            aria-live="polite"
            className="mt-4 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]"
          >
            {footerNotice}
          </p>
        )}
      </div>

      {!contained && (
        <footer className="relative z-10 mt-12 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
          <button
            type="button"
            onClick={() =>
              setFooterNotice(
                isZh
                  ? "服务条款适用于当前工作区的所有成员与组织账户。"
                  : "Terms of service apply to all workspace members and organizations."
              )
            }
            className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] px-1 py-0.5 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
          >
            {isZh ? "服务条款" : "Terms"}
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() =>
              setFooterNotice(
                isZh
                  ? "所有登录凭据均经端到端加密传输，默认不存储明文密钥。"
                  : "Authentication credentials are encrypted in transit and never stored in plaintext."
              )
            }
            className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] px-1 py-0.5 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
          >
            {isZh ? "隐私政策" : "Privacy"}
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => {
              setSsoMode((prev) => !prev);
              setStep("email");
              setFooterNotice(null);
            }}
            className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] px-1 py-0.5 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
          >
            {isZh ? "企业 SSO" : "Enterprise SSO"}
          </button>
        </footer>
      )}
    </RootTag>
  );
}
