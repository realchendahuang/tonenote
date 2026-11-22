import * as React from "react";
import {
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
  type M3Locale,
  type M3SeedId,
} from "../primitives";

const COPY = {
  zh: {
    settingsTitle: "个性化与动态外观",
    signInTitle: "登录 Material 账户",
    tabSettings: "个性化设置",
    tabSignIn: "圆角登录",
    previewLabel: "实时动态主题与弹簧预览",
    previewExpressive: "Expressive 活泼弹簧（ζ=0.6）",
    previewStandard: "Standard 稳健阻尼（ζ=0.9）",
    seedGroupTitle: "壁纸动态种子色（HCT）",
    seedGroupSub: "实时派生全部 5 级表面阶梯与主/次/第三容器角色",
    motionGroupTitle: "动效与可读性",
    expressiveToggle: "Expressive 弹性物理",
    expressiveHint: "对按钮形变、开关变径与菜单绽放启用轻微过冲",
    highContrastToggle: "增强边界对比度",
    highContrastHint: "在色调容器外侧叠加清晰描边，提升弱光可读性",
    hapticToggle: "微触觉形变反馈",
    hapticHint: "按压胶囊按钮时圆角收缩至 12px",
    motionSchemeLabel: "弹簧方案",
    motionExpressive: "表现力 Expressive",
    motionStandard: "标准 Standard",
    signInSubtitle: "一个账户同步你的动态种子色、组件密度与无障碍偏好。",
    emailLabel: "电子邮箱",
    emailPlaceholder: "designer@prism.studio",
    passLabel: "通行密钥 / 密码",
    passPlaceholder: "••••••••••••",
    continueBtn: "继续登录",
    passkeyBtn: "使用生物通行密钥",
    signedInMsg: "已通过通行密钥验证，正在同步 HCT 动态色配置：",
  },
  en: {
    settingsTitle: "Personalization & Dynamic Color",
    signInTitle: "Sign in to Prism ID",
    tabSettings: "Settings",
    tabSignIn: "Sign-In",
    previewLabel: "Live Dynamic Theme & Motion Preview",
    previewExpressive: "Expressive Spring (ζ=0.6)",
    previewStandard: "Standard Damped (ζ=0.9)",
    seedGroupTitle: "Dynamic Wallpaper Seed (HCT)",
    seedGroupSub: "Derives all 5 surface-container tiers and primary/secondary/tertiary roles live",
    motionGroupTitle: "Motion & Accessibility",
    expressiveToggle: "Expressive Spring Physics",
    expressiveHint: "Enable playful overshoot on morphs, switches, and blooming menus",
    highContrastToggle: "Enhanced Outline Contrast",
    highContrastHint: "Adds crisp 1px outline-variant rings around tonal cards",
    hapticToggle: "Corner-Morph Press Feedback",
    hapticHint: "Softly morphs pill corners down to 12px on press",
    motionSchemeLabel: "Motion Scheme",
    motionExpressive: "Expressive",
    motionStandard: "Standard",
    signInSubtitle: "Sync your dynamic color seed, density, and motion preferences across devices.",
    emailLabel: "Email address",
    emailPlaceholder: "designer@prism.studio",
    passLabel: "Passkey or password",
    passPlaceholder: "••••••••••••",
    continueBtn: "Continue",
    passkeyBtn: "Use Passkey",
    signedInMsg: "Verified securely. Synced dynamic seed:",
  },
} as const;

export default function Material3AuthAndSettingsExample({ locale = "zh" }: { locale?: M3Locale }) {
  const t = COPY[locale];
  const [screen, setScreen] = React.useState<"settings" | "signin">("settings");
  const [seed, setSeed] = React.useState<M3SeedId>("rose");
  const [motionScheme, setMotionScheme] = React.useState<"expressive" | "standard">("expressive");
  const [highContrast, setHighContrast] = React.useState(false);
  const [cornerMorph, setCornerMorph] = React.useState(true);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [signedIn, setSignedIn] = React.useState(false);

  const borderStyle = highContrast ? "1.5px solid var(--m3-outline)" : "1px solid transparent";

  return (
    <div
      data-m3-seed={seed}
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
              { value: "settings", label: t.tabSettings },
              { value: "signin", label: t.tabSignIn },
            ]}
          />
        </div>

        {screen === "settings" ? (
          <div className="m3-menu-bloom space-y-5">
            {/* Live Dynamic Wallpaper & Motion Banner */}
            <div
              style={{
                backgroundColor: "var(--m3-primary-container)",
                color: "var(--m3-on-primary-container)",
                border: borderStyle,
              }}
              className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] p-5 sm:p-6"
            >
              <div className="min-w-0 space-y-1.5">
                <div
                  style={{ fontFamily: "var(--m3-font-mono)" }}
                  className="text-[11px] font-medium uppercase tracking-wider opacity-80"
                >
                  {t.previewLabel}
                </div>
                <div
                  style={{ fontFamily: "var(--m3-font-display)" }}
                  className="text-lg font-semibold"
                >
                  {motionScheme === "expressive" ? t.previewExpressive : t.previewStandard}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["Primary", "Secondary", "Tertiary"].map((role, idx) => (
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
                shape={motionScheme === "expressive" ? "cookie-8" : "squircle"}
                size={76}
                fill="var(--m3-surface-container-lowest)"
                color="var(--m3-primary)"
              >
                <M3Icon icon={motionScheme === "expressive" ? Sparkles : Wand2} size="lg" />
              </M3ExpressiveShape>
            </div>

            {/* Dynamic Seed Card */}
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

            {/* M3 Expressive Grouped Preference Stack (24px outer, 4px inner gap!) */}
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
                  checked={motionScheme === "expressive"}
                  onChange={(v) => setMotionScheme(v ? "expressive" : "standard")}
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
                  checked={cornerMorph}
                  onChange={setCornerMorph}
                  ariaLabel={t.hapticToggle}
                />
              </div>
            </div>
          </div>
        ) : (
          /* Rounded Material 3 Account Sign-In Card */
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
                color="var(--m3-on-primary-container)"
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

            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSignedIn(true);
              }}
            >
              <div className="space-y-1.5">
                <label className="block pl-1 text-xs font-medium text-[var(--m3-on-surface-variant)]">
                  {t.emailLabel}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  style={{
                    backgroundColor: "var(--m3-surface-container-low)",
                    borderColor: "var(--m3-outline)",
                  }}
                  className="h-12 w-full rounded-[14px] border px-4 text-sm text-[var(--m3-on-surface)] focus:border-2 focus:border-[var(--m3-primary)] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block pl-1 text-xs font-medium text-[var(--m3-on-surface-variant)]">
                  {t.passLabel}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.passPlaceholder}
                  style={{
                    backgroundColor: "var(--m3-surface-container-low)",
                    borderColor: "var(--m3-outline)",
                  }}
                  className="h-12 w-full rounded-[14px] border px-4 text-sm text-[var(--m3-on-surface)] focus:border-2 focus:border-[var(--m3-primary)] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <M3Button type="submit" variant="filled" size="lg" className="w-full">
                  <span>{t.continueBtn}</span>
                  <M3Icon icon={ArrowRight} size="sm" />
                </M3Button>
                <M3Button
                  type="button"
                  variant="tonal"
                  size="lg"
                  className="w-full"
                  onClick={() => setSignedIn(true)}
                >
                  <M3Icon icon={Fingerprint} size="sm" />
                  <span>{t.passkeyBtn}</span>
                </M3Button>
              </div>
            </form>

            {signedIn ? (
              <div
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
                <span>FIDO2 · Material 3 Clean-Room Auth</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
