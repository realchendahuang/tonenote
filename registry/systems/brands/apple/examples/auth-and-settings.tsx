import { ArrowRight, CheckCircle2, Eye, Layers, Lock, Volume2, Wind } from "lucide-react";
import * as React from "react";
import {
  AppleIcon,
  ApplePillButton,
  AppleSquircleGlyph,
  AppleTextField,
  LiquidGlassSegmentedControl,
  LiquidGlassSlider,
  LiquidGlassSurface,
  LiquidGlassToggle,
} from "../primitives";

const COPY = {
  en: {
    titleSettings: "Display & Appearance",
    titleSignIn: "Account Sheet",
    tabSettings: "Settings",
    tabSignIn: "Sign-In",
    livePreviewLabel: "Appearance Preview",
    liveModeGlass: "Liquid Glass · Dynamic",
    liveModeSolid: "High-Contrast Solid",
    liveModeReduced: "Reduced Motion · Cross-Fade",
    materials: "Appearance & Accessibility",
    chrome: "Liquid Glass Navigation",
    chromeHint: "Translucent floating bars over workspace content",
    transparency: "Reduce Transparency",
    transparencyHint: "Increases surface contrast over busy wallpapers",
    motion: "Reduce Motion",
    motionHint: "Replaces spring movement with calm cross-fades",
    luminosity: "Luminosity & Vibrancy",
    vibrancy: "Adaptive Vibrancy Intensity",
    signInTitle: "Sign in with Cloud ID",
    signInBody: "Sync your workspace preferences, appearance mode, and spatial layouts seamlessly.",
    emailPlaceholder: "Email or Phone Number",
    emailError: "Enter a valid email address or mobile number to continue.",
    continueLabel: "Continue",
    sentPrefix: "Verification request sent to",
  },
  zh: {
    titleSettings: "显示与外观",
    titleSignIn: "账户面板",
    tabSettings: "分组设置",
    tabSignIn: "登录面板",
    livePreviewLabel: "外观实时预览",
    liveModeGlass: "液态玻璃 · 动态光学",
    liveModeSolid: "高对比实体材质",
    liveModeReduced: "减弱动态 · 柔和过渡",
    materials: "材质与辅助功能",
    chrome: "液态玻璃导航栏",
    chromeHint: "在工作区内容上方呈现半透明悬浮导航与工具栏",
    transparency: "降低透明度",
    transparencyHint: "提升复杂壁纸上方导航与卡片的清晰对比度",
    motion: "减弱动态效果",
    motionHint: "以克制的柔和过渡替代弹性位移",
    luminosity: "亮度与鲜艳度",
    vibrancy: "自适应鲜艳度强度",
    signInTitle: "使用 Cloud ID 登录",
    signInBody: "无缝同步你的工作区偏好、外观模式与空间布局。",
    emailPlaceholder: "电子邮件或手机号码",
    emailError: "请输入有效的电子邮箱或手机号码后再继续。",
    continueLabel: "继续",
    sentPrefix: "验证请求已发送至",
  },
} as const;

export function AppleAuthAndSettingsExample({ locale = "en" }: { locale?: "zh" | "en" }) {
  const t = COPY[locale];
  const [screen, setScreen] = React.useState<"settings" | "signin">("settings");
  const [liquidChrome, setLiquidChrome] = React.useState(true);
  const [reduceTransparency, setReduceTransparency] = React.useState(false);
  const [reduceMotion, setReduceMotion] = React.useState(false);
  const [glassTint, setGlassTint] = React.useState(72);

  const [appleEmail, setAppleEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | undefined>(undefined);
  const [signedIn, setSignedIn] = React.useState(false);

  const previewStatus = reduceTransparency
    ? t.liveModeSolid
    : reduceMotion
      ? t.liveModeReduced
      : t.liveModeGlass;

  return (
    <div
      style={{
        backgroundColor: "var(--apple-grouped-bg)",
        color: "var(--apple-ink)",
        fontFamily: "var(--apple-font-text)",
      }}
      className="min-h-full p-5 pb-20 sm:p-10"
    >
      <div className="mx-auto max-w-2xl space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1
            style={{ fontFamily: "var(--apple-font-display)", letterSpacing: "-0.02em" }}
            className="text-2xl font-bold"
          >
            {screen === "settings" ? t.titleSettings : t.titleSignIn}
          </h1>

          <LiquidGlassSegmentedControl
            value={screen}
            onChange={setScreen}
            options={[
              { value: "settings", label: t.tabSettings },
              { value: "signin", label: t.tabSignIn },
            ]}
          />
        </div>

        {screen === "settings" ? (
          <div
            key="settings"
            className={reduceMotion ? "space-y-6" : "apple-sheet-enter space-y-6"}
          >
            {/* Live Reactive Optics Banner — every toggle below visibly transforms this bar! */}
            <div
              style={{
                background:
                  "radial-gradient(circle at 18% 30%, #38bdf8 0%, transparent 48%), radial-gradient(circle at 82% 70%, #f59e0b 0%, transparent 50%), linear-gradient(120deg, #1d4ed8 0%, #5856d6 55%, #ec4899 100%)",
                filter: `saturate(${0.5 + (glassTint / 100) * 0.9})`,
              }}
              className="overflow-hidden rounded-[22px] p-4 sm:p-5"
            >
              {liquidChrome && !reduceTransparency ? (
                <LiquidGlassSurface
                  variant="regular"
                  interactiveSheen={!reduceMotion}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] px-4 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <AppleSquircleGlyph kind="liquid-glass" className="h-9 w-9" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{t.livePreviewLabel}</div>
                      <div
                        style={{ color: "var(--apple-ink-secondary)" }}
                        className="truncate text-[11px]"
                      >
                        {previewStatus}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--apple-font-mono)",
                      backgroundColor: "var(--apple-active-fill)",
                      color: "var(--apple-ink)",
                    }}
                    className="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium tabular-nums"
                  >
                    {glassTint}%
                  </span>
                </LiquidGlassSurface>
              ) : (
                <div
                  style={{
                    backgroundColor: "var(--apple-grouped-card)",
                    borderColor: "var(--apple-border-strong)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border px-4 py-3 shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <AppleSquircleGlyph kind="optics-lens" className="h-9 w-9" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{t.livePreviewLabel}</div>
                      <div
                        style={{ color: "var(--apple-ink-secondary)" }}
                        className="truncate text-[11px]"
                      >
                        {previewStatus}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--apple-font-mono)",
                      color: "var(--apple-ink-secondary)",
                    }}
                    className="shrink-0 text-[11px] font-medium tabular-nums"
                  >
                    100% Solid
                  </span>
                </div>
              )}
            </div>

            {/* Grouped Inset List — Content Layer stays solid & crisp */}
            <div className="space-y-2">
              <div
                style={{ color: "var(--apple-ink-secondary)" }}
                className="px-4 text-xs font-medium uppercase tracking-wider"
              >
                {t.materials}
              </div>

              <div
                style={{
                  backgroundColor: "var(--apple-grouped-card)",
                  borderColor: "var(--apple-border)",
                }}
                className="divide-y divide-[var(--apple-separator)] rounded-[18px] border"
              >
                <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      style={{ backgroundColor: "var(--apple-blue)" }}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] text-white"
                    >
                      <AppleIcon icon={Layers} size="xs" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[14.5px] font-medium">{t.chrome}</div>
                      <div style={{ color: "var(--apple-ink-secondary)" }} className="text-xs">
                        {t.chromeHint}
                      </div>
                    </div>
                  </div>
                  <LiquidGlassToggle
                    checked={liquidChrome}
                    onChange={setLiquidChrome}
                    reducedMotion={reduceMotion}
                    label={t.chrome}
                  />
                </div>

                <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      style={{ backgroundColor: "var(--apple-indigo)" }}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] text-white"
                    >
                      <AppleIcon icon={Eye} size="xs" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[14.5px] font-medium">{t.transparency}</div>
                      <div style={{ color: "var(--apple-ink-secondary)" }} className="text-xs">
                        {t.transparencyHint}
                      </div>
                    </div>
                  </div>
                  <LiquidGlassToggle
                    checked={reduceTransparency}
                    onChange={setReduceTransparency}
                    reducedMotion={reduceMotion}
                    label={t.transparency}
                  />
                </div>

                <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      style={{ backgroundColor: "var(--apple-green)" }}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] text-white"
                    >
                      <AppleIcon icon={Wind} size="xs" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[14.5px] font-medium">{t.motion}</div>
                      <div style={{ color: "var(--apple-ink-secondary)" }} className="text-xs">
                        {t.motionHint}
                      </div>
                    </div>
                  </div>
                  <LiquidGlassToggle
                    checked={reduceMotion}
                    onChange={setReduceMotion}
                    reducedMotion={reduceMotion}
                    label={t.motion}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div
                style={{ color: "var(--apple-ink-secondary)" }}
                className="px-4 text-xs font-medium uppercase tracking-wider"
              >
                {t.luminosity}
              </div>

              <div
                style={{
                  backgroundColor: "var(--apple-grouped-card)",
                  borderColor: "var(--apple-border)",
                }}
                className="space-y-3 rounded-[18px] border px-4 py-4"
              >
                <div className="flex items-center justify-between gap-3 text-[14.5px] font-medium">
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <AppleIcon icon={Volume2} size="sm" className="text-[var(--apple-blue)]" />
                    <span className="truncate">{t.vibrancy}</span>
                  </span>
                  <span
                    style={{
                      color: "var(--apple-ink-secondary)",
                      fontFamily: "var(--apple-font-mono)",
                    }}
                    className="shrink-0 text-xs tabular-nums"
                  >
                    {glassTint}%
                  </span>
                </div>
                <LiquidGlassSlider
                  value={glassTint}
                  onChange={setGlassTint}
                  reducedMotion={reduceMotion}
                  ariaLabel={t.vibrancy}
                />
              </div>
            </div>
          </div>
        ) : (
          /* Floating Modal Sign-In Sheet (.apple-sheet-enter) */
          <div key="signin" className="flex justify-center pt-4">
            <LiquidGlassSurface
              variant="regular"
              className="apple-sheet-enter w-full max-w-md rounded-[28px] p-6 text-center sm:p-7"
            >
              <div
                style={{
                  backgroundColor: "color-mix(in srgb, var(--apple-blue) 18%, transparent)",
                  color: "var(--apple-blue)",
                }}
                className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full"
              >
                <AppleIcon icon={Lock} size="md" filled />
              </div>

              <h2
                style={{ fontFamily: "var(--apple-font-display)" }}
                className="text-2xl font-semibold tracking-tight"
              >
                {t.signInTitle}
              </h2>
              <p
                style={{ color: "var(--apple-ink-secondary)" }}
                className="mt-1.5 text-sm leading-relaxed"
              >
                {t.signInBody}
              </p>

              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  const val = appleEmail.trim();
                  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
                  const isValidPhone = /^\+?[\d\s-]{8,}$/.test(val);
                  if (!isValidEmail && !isValidPhone) {
                    setSignedIn(false);
                    setEmailError(t.emailError);
                    return;
                  }
                  setEmailError(undefined);
                  setSignedIn(true);
                }}
                className="mt-6 space-y-3.5 text-left"
              >
                <AppleTextField
                  id="apple-cloud-id"
                  type="text"
                  value={appleEmail}
                  onChange={(e) => {
                    setAppleEmail(e.target.value);
                    if (emailError) setEmailError(undefined);
                    if (signedIn) setSignedIn(false);
                  }}
                  placeholder={t.emailPlaceholder}
                  error={emailError}
                />

                <ApplePillButton type="submit" variant="blue" className="w-full">
                  <span>{t.continueLabel}</span>
                  <AppleIcon icon={ArrowRight} size="sm" />
                </ApplePillButton>

                {signedIn ? (
                  <div
                    style={{
                      backgroundColor: "color-mix(in srgb, var(--apple-green) 16%, transparent)",
                      color: "var(--apple-green)",
                    }}
                    className="apple-sheet-enter flex items-center justify-center gap-1.5 rounded-[12px] px-3 py-2 text-xs font-medium"
                  >
                    <AppleIcon icon={CheckCircle2} size="xs" filled />
                    <span className="break-all">
                      {t.sentPrefix} {appleEmail}
                    </span>
                  </div>
                ) : null}
              </form>
            </LiquidGlassSurface>
          </div>
        )}
      </div>
    </div>
  );
}

export default AppleAuthAndSettingsExample;
