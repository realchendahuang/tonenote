import { Check, Eye, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  PrcBadge,
  PrcButton,
  PrcIcon,
  PrcInput,
  PrcKilnSealMark,
  PrcToggle,
  PrcVitrineCard,
  type PrcLocale,
} from "../primitives";

export default function PorcelainCeladonGlazeAuthAndSettings({
  locale = "zh",
}: {
  locale?: PrcLocale;
}) {
  const isZh = locale === "zh";
  const [curatorEmail, setCuratorEmail] = React.useState("conservator@ruyao-vitrine.org");
  const [passkey, setPasskey] = React.useState("KILN-1127-CELADON");
  const [errorMsg, setErrorMsg] = React.useState<string | undefined>(undefined);
  const [unlocked, setUnlocked] = React.useState(false);

  const [luxPreset, setLuxPreset] = React.useState<50 | 120 | 200>(120);
  const [craquelureOn, setCraquelureOn] = React.useState(true);
  const [specularRim, setSpecularRim] = React.useState(true);
  const [humidityGuard, setHumidityGuard] = React.useState(true);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passkey.trim();
    if (!trimmed.startsWith("KILN-") || trimmed.length < 10) {
      setUnlocked(false);
      setErrorMsg(
        isZh
          ? "策展密匙格式无效：须以 KILN- 开头且不少于 10 位字符。"
          : "Invalid curator passkey: must begin with KILN- and contain at least 10 characters."
      );
      return;
    }
    setErrorMsg(undefined);
    setUnlocked(true);
  };

  const vitrineProfileJson = JSON.stringify(
    {
      archive: "ru-yao-celadon-vitrine",
      curator: curatorEmail || "guest@ruyao-vitrine.org",
      galleryLux: luxPreset,
      craquelureSvgOverlay: craquelureOn,
      specularPorcelainRim: specularRim,
      humidityLockRh: humidityGuard ? 48 : null,
      prefersReducedMotion: reducedMotion,
      kilnGlazeTier: "Ru-Yao Pale Celadon",
    },
    null,
    2
  );

  return (
    <div className="prc-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1160px]">
        <PrcVitrineCard active craquelure={craquelureOn} craquelureVariant="mixed">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <PrcKilnSealMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="prc-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--prc-cobalt-text)] uppercase">
                  CURATOR KILN PASSKEY · VITRINE LIGHTING CONSOLE
                </div>
                <h1 className="prc-display text-2xl font-bold text-[var(--prc-ink)] sm:text-3xl">
                  {isZh ? "策展人密匙与展柜光学调校" : "Curator Passkey & Vitrine Lighting"}
                </h1>
              </div>
            </div>
            <PrcBadge tone={unlocked ? "celadon" : "cobalt"}>
              {unlocked
                ? isZh
                  ? "窑印身份已核验"
                  : "CURATOR VERIFIED"
                : isZh
                  ? "待窑印核验"
                  : "AWAITING KILN KEY"}
            </PrcBadge>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left KILN-* Curator Passkey Verification Form */}
            <form
              onSubmit={handleSubmit}
              className="prc-plinth min-w-0 space-y-4 p-5 lg:col-span-5"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--prc-ink)]">
                <PrcIcon icon={KeyRound} size="sm" className="text-[var(--prc-cobalt-text)]" />
                <span>{isZh ? "器物馆策展权限解锁" : "Archive Curator Unlock"}</span>
              </div>

              <PrcInput
                label={isZh ? "策展人档案邮箱" : "Curator Archive Email"}
                type="email"
                value={curatorEmail}
                onChange={(e) => setCuratorEmail(e.target.value)}
              />

              <PrcInput
                label={isZh ? "窑印通行密匙（KILN-*）" : "Kiln Passkey (KILN-*)"}
                value={passkey}
                onChange={(e) => {
                  setPasskey(e.target.value);
                  if (errorMsg) setErrorMsg(undefined);
                }}
                error={errorMsg}
                helper={
                  isZh
                    ? "清空 KILN- 前缀提交可测试朱砂窑印无障碍告警"
                    : "Remove KILN- prefix and submit to inspect cinnabar accessible alert"
                }
              />

              <div className="flex flex-wrap gap-2 pt-1">
                <PrcButton type="submit" variant="cobalt">
                  <PrcIcon icon={ShieldCheck} size="sm" />
                  {isZh ? "核验窑印密匙" : "Verify Kiln Key"}
                </PrcButton>
                <PrcButton
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setPasskey("KILN-1127-CELADON");
                    setErrorMsg(undefined);
                    setUnlocked(false);
                  }}
                >
                  {isZh ? "填入示范密匙" : "Fill Demo Key"}
                </PrcButton>
              </div>

              {unlocked ? (
                <div className="prc-tray flex items-center gap-2.5 p-3 text-xs font-medium text-[var(--prc-celadon-text)]">
                  <PrcIcon icon={Check} size="sm" />
                  <span>
                    {isZh
                      ? "KILN-* 策展密匙校验通过，已启用展柜照明与恒湿写权限。"
                      : "KILN-* curator passkey verified. Vitrine illumination & humidity writes unlocked."}
                  </span>
                </div>
              ) : null}
            </form>

            {/* Right Museum Vitrine Optical & Conservation Settings */}
            <div className="prc-plinth min-w-0 space-y-5 p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--prc-ink)]">
                  <PrcIcon icon={Sliders} size="sm" className="text-[var(--prc-cobalt-text)]" />
                  <span>
                    {isZh ? "博物馆展柜光学与保护参数" : "Vitrine Illumination & Glaze Settings"}
                  </span>
                </div>
                <PrcBadge tone="neutral">{`${luxPreset} LUX`}</PrcBadge>
              </div>

              <div className="prc-tray flex flex-wrap items-center justify-between gap-3 p-3.5">
                <span className="text-xs font-semibold text-[var(--prc-ink-sub)]">
                  {isZh ? "展柜顶灯照度档位" : "Overhead Vitrine Lux Preset"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {([50, 120, 200] as const).map((lx) => (
                    <PrcButton
                      key={lx}
                      size="sm"
                      variant={luxPreset === lx ? "cobalt" : "outline"}
                      onClick={() => setLuxPreset(lx)}
                    >
                      {lx} lux
                    </PrcButton>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[var(--prc-border-faint)]">
                <PrcToggle
                  checked={craquelureOn}
                  onChange={setCraquelureOn}
                  label={isZh ? "冰裂开片纯 SVG 肌理层" : "Inline SVG Craquelure Hairlines"}
                  description={
                    isZh
                      ? "以低干扰矢量冰裂纹呈现釉面开片层次，始终置于文字底层。"
                      : "Renders delicate ceramic crackle lines strictly isolated behind foreground text."
                  }
                />
                <PrcToggle
                  checked={specularRim}
                  onChange={setSpecularRim}
                  label={isZh ? "1px 陶瓷镜面顶左釉边" : "1px Porcelain Specular Rim"}
                  description={
                    isZh
                      ? "保留展卡左上侧温润白瓷高光棱线，呼应展柜顶光入射角。"
                      : "Maintains top-left ceramic sheen rim echoing overhead museum lighting."
                  }
                />
                <PrcToggle
                  checked={humidityGuard}
                  onChange={setHumidityGuard}
                  label={isZh ? "48% RH 恒湿防风化监测" : "48% RH Conservation Humidity Lock"}
                  description={
                    isZh
                      ? "持续锁定展柜微环境湿度以保护古瓷金丝开片与支钉胎面。"
                      : "Holds steady micro-climate humidity to preserve historic glaze seams."
                  }
                />
                <PrcToggle
                  checked={reducedMotion}
                  onChange={setReducedMotion}
                  label={isZh ? "减弱展陈过渡与微光呼吸" : "Prefer Reduced Exhibition Motion"}
                  description={
                    isZh
                      ? "开启后暂停状态光点缓息并将展卡过渡折叠为瞬时响应。"
                      : "Pauses ambient beacon breath and collapses vitrine transitions cleanly."
                  }
                />
              </div>

              <div className="min-w-0 space-y-1.5">
                <div className="prc-mono flex items-center justify-between text-[11px] text-[var(--prc-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <PrcIcon icon={Eye} size="xs" />
                    ruyao.vitrine.json
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--prc-cobalt-text)]">
                    <PrcIcon icon={Sparkles} size="xs" />
                    {isZh ? "实时展陈配置" : "LIVE PROFILE"}
                  </span>
                </div>
                <pre className="prc-tray prc-mono overflow-x-auto p-3.5 text-[11.5px] leading-relaxed text-[var(--prc-ink-sub)]">
                  <code>{vitrineProfileJson}</code>
                </pre>
              </div>
            </div>
          </div>
        </PrcVitrineCard>
      </div>
    </div>
  );
}
