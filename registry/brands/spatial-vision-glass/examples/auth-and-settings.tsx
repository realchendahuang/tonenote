import { Check, Eye, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  VsnBadge,
  VsnButton,
  VsnGlassWindow,
  VsnIcon,
  VsnInput,
  VsnPrismMark,
  VsnToggle,
  type VsnLocale,
} from "../primitives";

export default function SpatialVisionGlassAuthAndSettings({
  locale = "zh",
}: {
  locale?: VsnLocale;
}) {
  const isZh = locale === "zh";
  const [operatorId, setOperatorId] = React.useState("atelier@lumina.space");
  const [passkey, setPasskey] = React.useState("LMN-9402-OPTIC");
  const [errorMsg, setErrorMsg] = React.useState<string | undefined>(undefined);
  const [unlocked, setUnlocked] = React.useState(false);

  const [blurPx, setBlurPx] = React.useState<16 | 24 | 32>(24);
  const [specularRim, setSpecularRim] = React.useState(true);
  const [gazeGlow, setGazeGlow] = React.useState(true);
  const [reduceMotion, setReduceMotion] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passkey.trim().startsWith("LMN-") || passkey.trim().length < 8) {
      setUnlocked(false);
      setErrorMsg(
        isZh
          ? "光学凭证格式无效：须以 LMN- 开头且不少于 8 位字符。"
          : "Invalid optic passkey: must begin with LMN- and contain at least 8 characters."
      );
      return;
    }
    setErrorMsg(undefined);
    setUnlocked(true);
  };

  const configPreview = JSON.stringify(
    {
      studio: "lumina-spatial-os",
      operator: operatorId || "guest@lumina.space",
      backdropBlurPx: blurPx,
      specularTopLeftRim: specularRim,
      gazeFocusBloom: gazeGlow,
      prefersReducedMotion: reduceMotion,
      wcagTarget: "AA >= 5.05:1",
    },
    null,
    2
  );

  return (
    <div className="vsn-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1140px]">
        <VsnGlassWindow
          showGrabber
          grabberLabel={isZh ? "校准视窗悬浮抓手" : "Calibration window grabber"}
          className="p-5 sm:p-7"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <VsnPrismMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="vsn-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--vsn-ink-muted)]">
                  OPTIC ID · GLASS MATERIAL CALIBRATION
                </div>
                <h1 className="vsn-display text-xl font-semibold text-[var(--vsn-ink)] sm:text-2xl">
                  {isZh ? "光学凭证与磨砂材质校准" : "Optic Passkey & Glass Calibration"}
                </h1>
              </div>
            </div>
            <VsnBadge tone={unlocked ? "jade" : "accent"}>
              {unlocked
                ? isZh
                  ? "空间会话已解锁"
                  : "SESSION UNLOCKED"
                : isZh
                  ? "待光学核验"
                  : "AWAITING OPTIC CHECK"}
            </VsnBadge>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Optic Passkey Auth Platter */}
            <form
              onSubmit={handleSubmit}
              className="vsn-glass-platter min-w-0 space-y-4 p-5 lg:col-span-5"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--vsn-ink)]">
                <VsnIcon icon={KeyRound} size="sm" className="text-[var(--vsn-accent-text)]" />
                <span>{isZh ? "空间视场身份核验" : "Spatial Workspace Authentication"}</span>
              </div>

              <VsnInput
                label={isZh ? "工作站标识" : "Workspace Identity"}
                type="email"
                value={operatorId}
                onChange={(e) => setOperatorId(e.target.value)}
              />

              <VsnInput
                label={isZh ? "光学通行密匙（LMN-*）" : "Optic Passkey (LMN-*)"}
                value={passkey}
                onChange={(e) => {
                  setPasskey(e.target.value);
                  if (errorMsg) setErrorMsg(undefined);
                }}
                error={errorMsg}
                helper={
                  isZh
                    ? "尝试清空前缀可验证错误态无障碍告警"
                    : "Remove the LMN- prefix to inspect accessible validation alerts"
                }
              />

              <div className="flex flex-wrap gap-2 pt-1">
                <VsnButton type="submit" variant="neutral">
                  <VsnIcon icon={ShieldCheck} size="sm" />
                  {isZh ? "验证并解锁" : "Verify & Unlock"}
                </VsnButton>
                <VsnButton
                  type="button"
                  variant="glass"
                  onClick={() => {
                    setPasskey("LMN-9402-OPTIC");
                    setErrorMsg(undefined);
                    setUnlocked(false);
                  }}
                >
                  {isZh ? "填入示例密匙" : "Fill Demo Key"}
                </VsnButton>
              </div>

              {unlocked ? (
                <div className="vsn-glass-recessed flex items-center gap-2.5 p-3 text-xs font-medium text-[var(--vsn-jade-text)]">
                  <VsnIcon icon={Check} size="sm" />
                  <span>
                    {isZh
                      ? "光学密匙核验通过，已同步双极磨砂材质配置。"
                      : "Optic passkey verified. Dual-polarity glass profile synced."}
                  </span>
                </div>
              ) : null}
            </form>

            {/* Right Optical Glass Material Calibration */}
            <div className="vsn-glass-platter min-w-0 space-y-5 p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--vsn-ink)]">
                  <VsnIcon icon={Sliders} size="sm" className="text-[var(--vsn-accent-text)]" />
                  <span>{isZh ? "磨砂玻璃实时光学参数" : "Live Frosted Glass Calibration"}</span>
                </div>
                <VsnBadge tone="neutral">{`BLUR ${blurPx}PX`}</VsnBadge>
              </div>

              <div className="vsn-glass-recessed flex flex-wrap items-center justify-between gap-3 p-3.5">
                <span className="text-xs font-medium text-[var(--vsn-ink-sub)]">
                  {isZh ? "背景磨砂模糊半径" : "Backdrop Blur Intensity"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {([16, 24, 32] as const).map((px) => (
                    <VsnButton
                      key={px}
                      size="sm"
                      variant={blurPx === px ? "neutral" : "glass"}
                      onClick={() => setBlurPx(px)}
                    >
                      {px}px
                    </VsnButton>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[var(--vsn-rim-edge)]">
                <VsnToggle
                  checked={specularRim}
                  onChange={setSpecularRim}
                  label={isZh ? "1px 左上角镜面折射棱边" : "1px Top-Left Specular Rim"}
                  description={
                    isZh
                      ? "为所有悬浮窗体与胶囊栏保留方向性顶光玻璃棱线。"
                      : "Preserves directional overhead light rims on floating windows and pills."
                  }
                />
                <VsnToggle
                  checked={gazeGlow}
                  onChange={setGazeGlow}
                  label={isZh ? "凝视微光聚焦反馈" : "Gaze-Focus Specular Glow"}
                  description={
                    isZh
                      ? "悬停与键盘聚焦呈现温和中性径向光泽，无剧烈缩放抖动。"
                      : "Illuminates soft neutral top-down sheen on hover and focus with zero bounce."
                  }
                />
                <VsnToggle
                  checked={reduceMotion}
                  onChange={setReduceMotion}
                  label={isZh ? "减弱空间视差与呼吸动效" : "Prefer Reduced Spatial Motion"}
                  description={
                    isZh
                      ? "开启后暂停呼吸光点并将玻璃过渡折叠为瞬时切换。"
                      : "Pauses ambient optical breath and folds glass transitions to instant updates."
                  }
                />
              </div>

              <div className="space-y-1.5">
                <div className="vsn-mono flex items-center justify-between text-[11px] text-[var(--vsn-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <VsnIcon icon={Eye} size="xs" />
                    lumina.optics.json
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--vsn-accent-text)]">
                    <Sparkles size={12} aria-hidden="true" />
                    {isZh ? "实时同步" : "LIVE SYNC"}
                  </span>
                </div>
                <pre className="vsn-glass-recessed vsn-mono overflow-x-auto p-3.5 text-[11.5px] leading-relaxed text-[var(--vsn-ink-sub)]">
                  <code>{configPreview}</code>
                </pre>
              </div>
            </div>
          </div>
        </VsnGlassWindow>
      </div>
    </div>
  );
}
