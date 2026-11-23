import * as React from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Fingerprint,
  KeyRound,
  Palette,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  M3Button,
  M3ExpressiveShape,
  M3Icon,
  M3PrismMark,
  M3SeedSwitcher,
  M3SegmentedButtons,
  M3Switch,
  M3TextField,
  type M3Locale,
  type M3SeedId,
} from "../primitives";

const COPY = {
  zh: {
    settingsTitle: "个性化与外观偏好",
    signInTitle: "登录 Prism 账户",
    tabSettings: "个性化设置",
    tabSignIn: "账户登录",
    previewLabel: "当前主题与动效预览",
    previewLively: "灵动过渡已开启",
    previewCalm: "舒缓平稳过渡",
    previewTags: ["主色调", "柔和底色", "点缀色"],
    seedGroupTitle: "工作区主题配色",
    seedGroupSub: "根据你偏爱的色系，自动协调卡片背景、按钮与标签层次",
    motionGroupTitle: "视觉与交互体验",
    expressiveToggle: "灵动交互反馈",
    expressiveHint: "在开关、菜单展开与卡片切换时提供轻快的弹性过渡",
    highContrastToggle: "高对比度模式",
    highContrastHint: "提升文字、主按钮与边框对比度，增强弱光环境下的可读性",
    hapticToggle: "触控按压反馈",
    hapticHint: "点击按钮与操作芯片时呈现更清晰的按压状态变化",
    signInSubtitle: "一个账户同步你的个人配色、笔记收藏与跨设备偏好设置。",
    emailLabel: "电子邮箱",
    emailPlaceholder: "alex@prism.studio",
    passLabel: "账户密码",
    passPlaceholder: "至少 8 位字符",
    continueBtn: "继续登录",
    signingInBtn: "正在验证…",
    passkeyBtn: "使用生物通行密钥",
    passkeyLoadingBtn: "正在唤起通行密钥…",
    emailRequired: "请输入电子邮箱地址",
    emailInvalid: "邮箱格式不正确，请检查是否包含 @ 与域名",
    passRequired: "请输入账户密码",
    passTooShort: "密码长度至少需要 8 位字符",
    errorBannerTitle: "请先修正以下输入项后再继续：",
    signedInMsg: "验证成功，已同步你的个人外观配置：",
    footerNote: "支持 FIDO2 通行密钥与端到端加密同步",
  },
  en: {
    settingsTitle: "Personalization & Appearance",
    signInTitle: "Sign in to Prism ID",
    tabSettings: "Settings",
    tabSignIn: "Sign-In",
    previewLabel: "Active Appearance Preview",
    previewLively: "Lively Transitions Active",
    previewCalm: "Calm Transitions Active",
    previewTags: ["Accent", "Surface", "Highlight"],
    seedGroupTitle: "Workspace Accent Palette",
    seedGroupSub: "Harmonizes surfaces, buttons, and reading panels around your chosen hue",
    motionGroupTitle: "Motion & Readability",
    expressiveToggle: "Lively Transition Feel",
    expressiveHint: "Adds responsive spring movement to menus, switches, and sheet transitions",
    highContrastToggle: "High Contrast Mode",
    highContrastHint: "Boosts foreground, button, and border contrast for sharper legibility",
    hapticToggle: "Tactile Press Feedback",
    hapticHint: "Shows subtle shape feedback whenever buttons and controls are pressed",
    signInSubtitle: "Sync your accent palette, notes, and accessibility preferences across devices.",
    emailLabel: "Email address",
    emailPlaceholder: "alex@prism.studio",
    passLabel: "Password",
    passPlaceholder: "At least 8 characters",
    continueBtn: "Continue",
    signingInBtn: "Verifying...",
    passkeyBtn: "Use Passkey",
    passkeyLoadingBtn: "Waiting for Passkey...",
    emailRequired: "Please enter your email address",
    emailInvalid: "Enter a valid email address with @ and domain",
    passRequired: "Please enter your password",
    passTooShort: "Password must be at least 8 characters",
    errorBannerTitle: "Please fix the highlighted fields to continue:",
    signedInMsg: "Verified securely. Synced workspace theme:",
    footerNote: "Protected with FIDO2 Passkeys & end-to-end sync",
  },
} as const;

export default function Material3AuthAndSettingsExample({ locale = "zh" }: { locale?: M3Locale }) {
  const t = COPY[locale];
  const [screen, setScreen] = React.useState<"settings" | "signin">("signin");
  const [seed, setSeed] = React.useState<M3SeedId>("rose");
  const [livelyMotion, setLivelyMotion] = React.useState(true);
  const [highContrast, setHighContrast] = React.useState(false);
  const [pressFeedback, setPressFeedback] = React.useState(true);

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | undefined>();
  const [passwordError, setPasswordError] = React.useState<string | undefined>();
  const [submitting, setSubmitting] = React.useState(false);
  const [passkeyLoading, setPasskeyLoading] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const borderStyle = highContrast
    ? "1.5px solid var(--m3-outline)"
    : "1px solid transparent";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignedIn(false);

    const trimmedEmail = email.trim();
    const nextEmailError = !trimmedEmail
      ? t.emailRequired
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
        ? t.emailInvalid
        : undefined;

    const nextPassError = !password
      ? t.passRequired
      : password.length < 8
        ? t.passTooShort
        : undefined;

    setEmailError(nextEmailError);
    setPasswordError(nextPassError);

    if (nextEmailError || nextPassError) {
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 450);
  };

  const handlePasskey = () => {
    setEmailError(undefined);
    setPasswordError(undefined);
    setSignedIn(false);
    setPasskeyLoading(true);
    window.setTimeout(() => {
      setPasskeyLoading(false);
      setSignedIn(true);
    }, 450);
  };

  const hasFormError = Boolean(emailError || passwordError);

  return (
    <div
      data-m3-seed={seed}
      data-m3-contrast={highContrast ? "high" : "standard"}
      style={{
        backgroundColor: "var(--m3-surface)",
        color: "var(--m3-on-surface)",
        fontFamily: "var(--m3-font-body)",
      }}
      className="min-h-full p-5 sm:p-10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <M3PrismMark className="h-7 w-7" />
            <h1
              style={{ fontFamily: "var(--m3-font-display)" }}
              className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl"
            >
              {screen === "settings" ? t.settingsTitle : t.signInTitle}
            </h1>
          </div>

          <M3SegmentedButtons
            size="sm"
            value={screen}
            onChange={(v) => setScreen(v as "settings" | "signin")}
            options={[
              { value: "signin", label: t.tabSignIn },
              { value: "settings", label: t.tabSettings },
            ]}
          />
        </div>

        {screen === "settings" ? (
          <div className="m3-menu-bloom space-y-5">
            {/* Appearance Preview Banner */}
            <div
              style={{
                backgroundColor: "var(--m3-primary-container)",
                color: "var(--m3-on-primary-container)",
                border: borderStyle,
              }}
              className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] p-5 sm:p-6"
            >
              <div className="min-w-0 space-y-1.5">
                <div className="text-xs font-medium opacity-80">{t.previewLabel}</div>
                <div
                  style={{ fontFamily: "var(--m3-font-display)" }}
                  className="text-lg font-semibold"
                >
                  {livelyMotion ? t.previewLively : t.previewCalm}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {t.previewTags.map((role, idx) => (
                    <span
                      key={role}
                      style={{
                        backgroundColor:
                          idx === 0
                            ? "var(--m3-primary)"
                            : idx === 1
                              ? "var(--m3-secondary)"
                              : "var(--m3-tertiary)",
                        color:
                          idx === 0
                            ? "var(--m3-on-primary)"
                            : idx === 1
                              ? "var(--m3-on-secondary)"
                              : "var(--m3-on-tertiary)",
                      }}
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <M3ExpressiveShape
                shape={livelyMotion ? "cookie-8" : "squircle"}
                size={76}
                fill="var(--m3-surface-container-lowest)"
                color="var(--m3-primary)"
              >
                <M3Icon icon={livelyMotion ? Sparkles : Wand2} size="lg" />
              </M3ExpressiveShape>
            </div>

            {/* Accent Color Card */}
            <div
              style={{
                backgroundColor: "var(--m3-surface-container-low)",
                border: borderStyle,
              }}
              className="space-y-3.5 rounded-[26px] p-5"
            >
              <div className="flex items-start gap-3">
                <span
                  style={{
                    backgroundColor: "var(--m3-secondary-container)",
                    color: "var(--m3-on-secondary-container)",
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                >
                  <M3Icon icon={Palette} size="md" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold">{t.seedGroupTitle}</div>
                  <div className="text-xs text-[var(--m3-on-surface-variant)]">
                    {t.seedGroupSub}
                  </div>
                </div>
              </div>

              <M3SeedSwitcher value={seed} onChange={setSeed} locale={locale} />
            </div>

            {/* Grouped Preference Stack */}
            <div className="space-y-1">
              <div className="px-2 pb-1.5 text-xs font-semibold text-[var(--m3-primary)]">
                {t.motionGroupTitle}
              </div>

              <div
                style={{
                  backgroundColor: "var(--m3-surface-container-low)",
                  border: borderStyle,
                }}
                className="flex items-center justify-between gap-3 rounded-t-[24px] rounded-b-[6px] px-5 py-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium">{t.expressiveToggle}</div>
                  <div className="text-xs text-[var(--m3-on-surface-variant)]">
                    {t.expressiveHint}
                  </div>
                </div>
                <M3Switch
                  checked={livelyMotion}
                  onChange={setLivelyMotion}
                  ariaLabel={t.expressiveToggle}
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--m3-surface-container-low)",
                  border: borderStyle,
                }}
                className="flex items-center justify-between gap-3 rounded-[6px] px-5 py-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium">{t.highContrastToggle}</div>
                  <div className="text-xs text-[var(--m3-on-surface-variant)]">
                    {t.highContrastHint}
                  </div>
                </div>
                <M3Switch
                  checked={highContrast}
                  onChange={setHighContrast}
                  ariaLabel={t.highContrastToggle}
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--m3-surface-container-low)",
                  border: borderStyle,
                }}
                className="flex items-center justify-between gap-3 rounded-t-[6px] rounded-b-[24px] px-5 py-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium">{t.hapticToggle}</div>
                  <div className="text-xs text-[var(--m3-on-surface-variant)]">
                    {t.hapticHint}
                  </div>
                </div>
                <M3Switch
                  checked={pressFeedback}
                  onChange={setPressFeedback}
                  ariaLabel={t.hapticToggle}
                />
              </div>
            </div>
          </div>
        ) : (
          /* Account Sign-In Card with Real Validation & Loading States */
          <div
            style={{
              backgroundColor: "var(--m3-surface-container-lowest)",
              borderColor: "var(--m3-outline-variant)",
              boxShadow: "var(--m3-elev-2)",
            }}
            className="m3-menu-bloom mx-auto max-w-md space-y-6 rounded-[30px] border p-6 sm:p-8"
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <M3ExpressiveShape
                shape="clover-4"
                size={68}
                fill="var(--m3-primary-container)"
                color="var(--m3-on-primary-container-vibrant)"
              >
                <M3Icon icon={ShieldCheck} size="lg" />
              </M3ExpressiveShape>
              <div className="space-y-1">
                <h2
                  style={{ fontFamily: "var(--m3-font-display)" }}
                  className="text-xl font-semibold"
                >
                  {t.signInTitle}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--m3-on-surface-variant)]">
                  {t.signInSubtitle}
                </p>
              </div>
            </div>

            {hasFormError ? (
              <div
                role="alert"
                style={{
                  backgroundColor: "var(--m3-error-container)",
                  color: "var(--m3-on-error-container)",
                }}
                className="flex items-start gap-2.5 rounded-[18px] px-4 py-3 text-xs font-medium"
              >
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                <span>{t.errorBannerTitle}</span>
              </div>
            ) : null}

            <form className="space-y-4" noValidate onSubmit={handleSubmit}>
              <M3TextField
                type="email"
                label={t.emailLabel}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(undefined);
                }}
                placeholder={t.emailPlaceholder}
                error={emailError}
                autoComplete="email"
              />

              <M3TextField
                type="password"
                label={t.passLabel}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError(undefined);
                }}
                placeholder={t.passPlaceholder}
                error={passwordError}
                autoComplete="current-password"
              />

              <div className="flex flex-col gap-2.5 pt-2">
                <M3Button
                  type="submit"
                  variant="filled"
                  size="lg"
                  loading={submitting}
                  disabled={passkeyLoading}
                  className="w-full"
                >
                  <span>{submitting ? t.signingInBtn : t.continueBtn}</span>
                  {!submitting ? <M3Icon icon={ArrowRight} size="sm" /> : null}
                </M3Button>
                <M3Button
                  type="button"
                  variant="tonal"
                  size="lg"
                  loading={passkeyLoading}
                  disabled={submitting}
                  className="w-full"
                  onClick={handlePasskey}
                >
                  {!passkeyLoading ? <M3Icon icon={Fingerprint} size="sm" /> : null}
                  <span>{passkeyLoading ? t.passkeyLoadingBtn : t.passkeyBtn}</span>
                </M3Button>
              </div>
            </form>

            {signedIn ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--m3-secondary-container)",
                  color: "var(--m3-on-secondary-container)",
                }}
                className="flex items-center gap-2.5 rounded-[18px] px-4 py-3 text-xs font-medium"
              >
                <CheckCircle2 size={16} className="shrink-0" />
                <span>
                  {t.signedInMsg} <strong className="uppercase">{seed}</strong>
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--m3-on-surface-variant)]">
                <KeyRound size={12} />
                <span>{t.footerNote}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
