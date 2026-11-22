import * as React from "react";
import {
  CheckCircle2,
  Eye,
  KeyRound,
  Lock,
  Mail,
  SlidersHorizontal,
  Sparkles,
  Wind,
} from "lucide-react";
import {
  AurButton,
  AurGlassPanel,
  AurLuminousBadge,
  AurMoodToolbar,
  AurShell,
  type AurLocale,
  type AurMood,
} from "../primitives";

export default function AuroraGlassAuthSettingsExample({ locale = "zh" }: { locale?: AurLocale }) {
  const isZh = locale === "zh";

  const [mood, setMood] = React.useState<AurMood>("dawn");
  const [authTab, setAuthTab] = React.useState<"passkey" | "email">("passkey");
  const [email, setEmail] = React.useState<string>("lin.aurora@lumina.cloud");
  const [passcode, setPasscode] = React.useState<string>("aurora-glass-22");
  const [signedIn, setSignedIn] = React.useState<boolean>(false);

  // Ambient Accessibility & Blur Settings
  const [blurPx, setBlurPx] = React.useState<number>(22);
  const [highFrost, setHighFrost] = React.useState<boolean>(false);
  const [pauseDrift, setPauseDrift] = React.useState<boolean>(false);
  const [rimTop, setRimTop] = React.useState<boolean>(true);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setSignedIn(true);
  };

  return (
    <AurShell mood={mood} blurPx={blurPx} paused={pauseDrift} className="min-h-[680px]">
      <div className="mx-auto max-w-[1220px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        <AurMoodToolbar
          mood={mood}
          onMoodChange={setMood}
          locale={locale}
          title={
            isZh
              ? "AURORA ACCESS // 悬浮磨砂登录与光学无障碍设置"
              : "AURORA ACCESS // FLOATING SIGN-IN & OPTICS SETTINGS"
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Floating Frosted Sign-In Card (5 cols) */}
          <AurGlassPanel
            tier="elevated"
            highFrost={highFrost}
            rimTop={rimTop}
            className="min-w-0 space-y-4 p-5 sm:p-6 lg:col-span-5"
          >
            <div className="space-y-2 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--aur-border-strong)] bg-[var(--aur-glass-subtle)] text-[var(--aur-accent-ink)]">
                <Sparkles size={20} strokeWidth={1.5} />
              </div>
              <h1 className="aur-font-display text-lg font-bold text-[var(--aur-ink)]">
                {isZh ? "进入极光空间工作台" : "Sign In to Aurora Space"}
              </h1>
              <p className="text-xs text-[var(--aur-ink-secondary)]">
                {isZh
                  ? "悬浮于柔焦极光之上的静谧安全身份验证。"
                  : "Serene frosted authentication suspended over ambient aurora ribbons."}
              </p>
            </div>

            {/* Passkey vs Email Switcher */}
            <div className="grid grid-cols-2 gap-1.5 rounded-full border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-1">
              <AurButton
                size="sm"
                variant={authTab === "passkey" ? "aurora" : "ghost"}
                onClick={() => {
                  setAuthTab("passkey");
                  setSignedIn(false);
                }}
              >
                <KeyRound size={13} strokeWidth={1.5} />
                <span>{isZh ? "通行密钥" : "Passkey"}</span>
              </AurButton>
              <AurButton
                size="sm"
                variant={authTab === "email" ? "aurora" : "ghost"}
                onClick={() => {
                  setAuthTab("email");
                  setSignedIn(false);
                }}
              >
                <Mail size={13} strokeWidth={1.5} />
                <span>{isZh ? "邮箱密码" : "Email"}</span>
              </AurButton>
            </div>

            <form onSubmit={handleSignIn} className="space-y-3">
              <div className="space-y-1">
                <label
                  htmlFor="aur-email"
                  className="block text-xs font-semibold text-[var(--aur-ink-secondary)]"
                >
                  {isZh ? "空间账号邮箱" : "Workspace Email"}
                </label>
                <input
                  id="aur-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSignedIn(false);
                  }}
                  className="w-full rounded-xl border border-[var(--aur-border-strong)] bg-[var(--aur-glass-strong)] px-3.5 py-2.5 text-xs text-[var(--aur-ink)] focus:outline-2 focus:outline-[var(--aur-accent-ink)]"
                />
              </div>

              {authTab === "email" ? (
                <div className="space-y-1">
                  <label
                    htmlFor="aur-pass"
                    className="block text-xs font-semibold text-[var(--aur-ink-secondary)]"
                  >
                    {isZh ? "访问密码" : "Password"}
                  </label>
                  <input
                    id="aur-pass"
                    type="password"
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      setSignedIn(false);
                    }}
                    className="w-full rounded-xl border border-[var(--aur-border-strong)] bg-[var(--aur-glass-strong)] px-3.5 py-2.5 text-xs text-[var(--aur-ink)] focus:outline-2 focus:outline-[var(--aur-accent-ink)]"
                  />
                </div>
              ) : (
                <AurGlassPanel tier="subtle" className="p-3 text-xs text-[var(--aur-ink-secondary)]">
                  <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--aur-teal-ink)]">
                    <Lock size={13} strokeWidth={1.5} />
                    <span>{isZh ? "生物识别 / 硬件密钥已就绪" : "Biometric / Passkey Ready"}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed">
                    {isZh
                      ? "使用端到端加密签名验证身份，无需在云端留存明文口令。"
                      : "Verifies your device cryptographically without storing plaintext passwords."}
                  </p>
                </AurGlassPanel>
              )}

              <AurButton type="submit" size="lg" variant="aurora" className="w-full">
                {signedIn ? (
                  <CheckCircle2 size={15} strokeWidth={1.5} />
                ) : (
                  <Sparkles size={15} strokeWidth={1.5} />
                )}
                <span>
                  {signedIn
                    ? isZh
                      ? "已安全登录极光空间"
                      : "Signed In Securely"
                    : authTab === "passkey"
                      ? isZh
                        ? "使用通行密钥静谧登录"
                        : "Continue with Passkey"
                      : isZh
                        ? "使用邮箱登录"
                        : "Sign In with Email"}
                </span>
              </AurButton>
            </form>
          </AurGlassPanel>

          {/* Right: Ambient Accessibility & Blur Settings (7 cols) */}
          <AurGlassPanel
            tier="base"
            highFrost={highFrost}
            rimTop={rimTop}
            className="min-w-0 space-y-4 p-5 sm:p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <SlidersHorizontal size={16} strokeWidth={1.5} className="text-[var(--aur-accent-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh ? "环境毛玻璃光学与无障碍偏好" : "Ambient Glass Optics & Accessibility"}
                </h2>
              </div>
              <AurLuminousBadge tone="rose">
                <Eye size={12} strokeWidth={1.5} />
                <span>{`BLUR ${blurPx}PX`}</span>
              </AurLuminousBadge>
            </div>

            {/* Live Blur Depth Slider */}
            <AurGlassPanel tier="subtle" highFrost={highFrost} className="space-y-2 p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="aur-settings-blur" className="font-semibold text-[var(--aur-ink)]">
                  {isZh ? "实时玻璃模糊半径 (8–32px)" : "Live Backdrop Blur Depth (8–32px)"}
                </label>
                <span className="aur-font-mono font-bold text-[var(--aur-teal-ink)]">
                  {blurPx}px
                </span>
              </div>
              <input
                id="aur-settings-blur"
                type="range"
                min={8}
                max={32}
                value={blurPx}
                onChange={(e) => setBlurPx(Number(e.target.value))}
                style={{ accentColor: "#4f46e5" }}
                className="w-full cursor-pointer"
              />
              <p className="text-[11px] text-[var(--aur-ink-secondary)]">
                {isZh
                  ? "调节当前页面所有毛玻璃卡片的实时景深羽化；推荐 20–24px 获得柔雾通透平衡。"
                  : "Updates backdrop-filter blur live across every frosted card; 20–24px gives optimal airy balance."}
              </p>
            </AurGlassPanel>

            {/* Interactive Accessibility Toggle Rows */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-subtle)] p-3.5">
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-[var(--aur-ink)]">
                    {isZh ? "降低透明度（高磨砂易读模式）" : "Reduce Transparency (High-Frost Mode)"}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--aur-ink-secondary)]">
                    {isZh
                      ? "提升毛玻璃背景密度至高霜层，为强光环境或低视力用户增强文本反差。"
                      : "Raises frosted fill opacity for maximum readability in bright light or low-vision viewing."}
                  </p>
                </div>
                <AurButton
                  size="sm"
                  variant={highFrost ? "aurora" : "glass"}
                  onClick={() => setHighFrost((v) => !v)}
                >
                  <Eye size={13} strokeWidth={1.5} />
                  <span>{highFrost ? (isZh ? "高磨砂 ON" : "High Frost") : isZh ? "标准透景" : "Standard"}</span>
                </AurButton>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-subtle)] p-3.5">
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-[var(--aur-ink)]">
                    {isZh ? "暂停极光光带漂移（动态减弱）" : "Pause Aurora Ribbon Drift (Reduced Motion)"}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--aur-ink-secondary)]">
                    {isZh
                      ? "静止背景 64px 柔焦光带并保留色彩氛围，降低视觉晕动负担。"
                      : "Freezes ambient 64px aurora ribbons while preserving full atmospheric color grading."}
                  </p>
                </div>
                <AurButton
                  size="sm"
                  variant={pauseDrift ? "aurora" : "glass"}
                  onClick={() => setPauseDrift((v) => !v)}
                >
                  <Wind size={13} strokeWidth={1.5} />
                  <span>{pauseDrift ? (isZh ? "已静止" : "Paused") : isZh ? "漂移中" : "Drifting"}</span>
                </AurButton>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-subtle)] p-3.5">
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-[var(--aur-ink)]">
                    {isZh ? "1px 顶部微光高光棱边" : "1px Luminous Top-Edge Rim"}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--aur-ink-secondary)]">
                    {isZh
                      ? "在磨砂面板顶部边缘投射柔和 1px 折光线，强化玻璃浮层立体边界。"
                      : "Casts a delicate 1px specular hairline along the upper border of every frosted panel."}
                  </p>
                </div>
                <AurButton
                  size="sm"
                  variant={rimTop ? "aurora" : "glass"}
                  onClick={() => setRimTop((v) => !v)}
                >
                  <Sparkles size={13} strokeWidth={1.5} />
                  <span>{rimTop ? (isZh ? "微光开启" : "Rim ON") : isZh ? "已关闭" : "Rim OFF"}</span>
                </AurButton>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <AurLuminousBadge tone="teal">{`BLUR: ${blurPx}PX`}</AurLuminousBadge>
              <AurLuminousBadge tone="indigo">
                {highFrost ? "HIGH-FROST" : "STANDARD FROST"}
              </AurLuminousBadge>
              <AurLuminousBadge tone="rose">
                {pauseDrift ? "DRIFT PAUSED" : "DRIFT ACTIVE"}
              </AurLuminousBadge>
            </div>
          </AurGlassPanel>
        </div>
      </div>
    </AurShell>
  );
}
