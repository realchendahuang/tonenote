import { Check, KeyRound, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  AcrAcrylicPane,
  AcrBadge,
  AcrButton,
  AcrIcon,
  AcrInput,
  AcrPrismMark,
  AcrToggle,
  type AcrLocale,
} from "../primitives";

export default function FrostedAcrylicFluentAuthAndSettings({
  locale = "zh",
}: {
  locale?: AcrLocale;
}) {
  const isZh = locale === "zh";
  const [operatorEmail, setOperatorEmail] = React.useState("optics@vero-surface.lab");
  const [workspaceKey, setWorkspaceKey] = React.useState("VRO-4820-ACRYLIC");
  const [errorMsg, setErrorMsg] = React.useState<string | undefined>(undefined);
  const [unlocked, setUnlocked] = React.useState(false);

  const [blurRadius, setBlurRadius] = React.useState<16 | 22 | 28>(22);
  const [microNoise, setMicroNoise] = React.useState(true);
  const [revealRim, setRevealRim] = React.useState(true);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = workspaceKey.trim();
    if (!cleaned.startsWith("VRO-") || cleaned.length < 10) {
      setUnlocked(false);
      setErrorMsg(
        isZh
          ? "工坊光学凭证无效：必须以 VRO- 开头且长度不少于 10 位字符。"
          : "Invalid lab credential: must start with VRO- and contain at least 10 characters."
      );
      return;
    }
    setErrorMsg(undefined);
    setUnlocked(true);
  };

  const configPreview = JSON.stringify(
    {
      lab: "vero-surface-fluent",
      operator: operatorEmail || "guest@vero-surface.lab",
      backdropBlurPx: blurRadius,
      isolatedSvgMicroNoise: microNoise,
      revealHighlightRim1px: revealRim,
      prefersReducedMotion: reducedMotion,
      wcagFloor: "AA >= 5.18:1",
    },
    null,
    2
  );

  return (
    <div className="acr-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1160px]">
        <AcrAcrylicPane accentRule>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--acr-border-faint)] pb-4">
            <div className="flex min-w-0 items-center gap-3">
              <AcrPrismMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="acr-mono text-[10.5px] font-semibold tracking-[0.11em] text-[var(--acr-accent-text)]">
                  VERO ACCESS · ACRYLIC CALIBRATION PROFILE
                </div>
                <h1 className="acr-display text-xl font-bold text-[var(--acr-ink)] sm:text-2xl">
                  {isZh ? "工坊密匙校验与亚克力光感配置" : "Lab Key Access & Acrylic Calibration"}
                </h1>
              </div>
            </div>

            <AcrBadge tone={unlocked ? "teal" : "accent"}>
              {unlocked
                ? isZh
                  ? "会话已核验"
                  : "SESSION VERIFIED"
                : isZh
                  ? "等待凭证校验"
                  : "AWAITING LAB KEY"}
            </AcrBadge>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left VRO-* Credential Verification Form */}
            <form
              onSubmit={handleSubmit}
              className="acr-layer min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-5"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--acr-ink)]">
                <AcrIcon icon={KeyRound} size="sm" className="text-[var(--acr-accent-text)]" />
                <span>{isZh ? "光学工作台身份核验" : "Optical Bench Authentication"}</span>
              </div>

              <AcrInput
                label={isZh ? "工程师标识" : "Engineer Identity"}
                type="email"
                value={operatorEmail}
                onChange={(e) => setOperatorEmail(e.target.value)}
              />

              <AcrInput
                label={isZh ? "工坊通行密匙（VRO-*）" : "Studio Passkey (VRO-*)"}
                value={workspaceKey}
                onChange={(e) => {
                  setWorkspaceKey(e.target.value);
                  if (errorMsg) setErrorMsg(undefined);
                }}
                error={errorMsg}
                helper={
                  isZh
                    ? "清空前缀 VRO- 后提交可验证 aria-invalid 与无障碍行内报错"
                    : "Remove the VRO- prefix and submit to inspect accessible alert validation"
                }
              />

              <div className="flex flex-wrap gap-2 pt-1">
                <AcrButton type="submit" variant="accent">
                  <AcrIcon icon={ShieldCheck} size="sm" />
                  {isZh ? "校验并解锁" : "Verify & Unlock"}
                </AcrButton>
                <AcrButton
                  type="button"
                  variant="acrylic"
                  onClick={() => {
                    setWorkspaceKey("VRO-4820-ACRYLIC");
                    setErrorMsg(undefined);
                    setUnlocked(false);
                  }}
                >
                  {isZh ? "填入示例密匙" : "Fill Demo Key"}
                </AcrButton>
              </div>

              {unlocked ? (
                <div className="acr-well flex items-center gap-2.5 p-3 text-xs font-semibold text-[var(--acr-teal-text)]">
                  <AcrIcon icon={Check} size="sm" />
                  <span>
                    {isZh
                      ? "VRO 凭证校验通过，已同步双极亚克力磨砂配置文件。"
                      : "VRO passkey verified. Dual-polarity acrylic profile synchronized."}
                  </span>
                </div>
              ) : null}
            </form>

            {/* Right Live Acrylic Calibration Switches & JSON Preview */}
            <div className="acr-layer min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--acr-ink)]">
                  <AcrIcon icon={Sliders} size="sm" className="text-[var(--acr-accent-text)]" />
                  <span>
                    {isZh ? "亚克力磨砂与揭示棱边调校" : "Acrylic Frost & Reveal Calibration"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {([16, 22, 28] as const).map((px) => (
                    <AcrButton
                      key={px}
                      size="sm"
                      variant={blurRadius === px ? "neutral" : "acrylic"}
                      onClick={() => setBlurRadius(px)}
                    >
                      {px}px
                    </AcrButton>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <AcrToggle
                  checked={microNoise}
                  onChange={setMicroNoise}
                  label={isZh ? "启用隔离 SVG 微噪点纹理" : "Enable Isolated SVG Micro-Noise"}
                  description={
                    isZh
                      ? "将 feTurbulence 颗粒限定在 isolation: isolate + z-index: -1 底层"
                      : "Confines feTurbulence surface grain strictly to z-index: -1 behind text"
                  }
                />
                <AcrToggle
                  checked={revealRim}
                  onChange={setRevealRim}
                  label={isZh ? "1px 揭示高光边界扫掠" : "1px Reveal-Highlight Border Rim"}
                  description={
                    isZh
                      ? "悬停及键盘焦点点亮 --acr-rim-reveal 与 135deg 漫反射光带"
                      : "Illuminates --acr-rim-reveal and 135deg directional sheen on hover & focus"
                  }
                />
                <AcrToggle
                  checked={reducedMotion}
                  onChange={setReducedMotion}
                  label={isZh ? "遵循减弱动态效果" : "Enforce Reduced Motion"}
                  description={
                    isZh
                      ? "将面板浮现与状态呼吸动效收敛为 0.01ms 静止切换"
                      : "Collapses reveal transitions and ambient pulse to 0.01ms instant switches"
                  }
                />
              </div>

              <div className="space-y-1.5">
                <div className="acr-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--acr-ink-muted)] uppercase">
                  {isZh ? "实时光学配置 JSON 快照" : "LIVE OPTICAL PROFILE JSON"}
                </div>
                <div className="acr-well overflow-x-auto p-3.5">
                  <pre className="acr-mono text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                    {configPreview}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </AcrAcrylicPane>
      </div>
    </div>
  );
}
