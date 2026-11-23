import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  HlgAngleSwitcher,
  HlgBadge,
  HlgButton,
  HlgIcon,
  HlgInput,
  HlgPrismCard,
  HlgPrismMark,
  HlgToggle,
  hlgAngleClass,
  type HlgAngleId,
  type HlgLocale,
} from "../primitives";

export default function HolographicIridescentAuthAndSettings({
  locale = "zh",
}: {
  locale?: HlgLocale;
}) {
  const isZh = locale === "zh";
  const [angle, setAngle] = React.useState<HlgAngleId>("prism");
  const [curatorId, setCuratorId] = React.useState("OPTIC-CURATOR-200");
  const [vaultKey, setVaultKey] = React.useState("SPC200-PRISM-485");
  const [keyError, setKeyError] = React.useState<string | undefined>(undefined);
  const [authorized, setAuthorized] = React.useState(false);

  const [borderRefraction, setBorderRefraction] = React.useState(true);
  const [behindInkShimmer, setBehindInkShimmer] = React.useState(true);
  const [sealOrbit, setSealOrbit] = React.useState(true);
  const [pearlDaylightSync, setPearlDaylightSync] = React.useState(true);

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = vaultKey.trim();
    if (!trimmed.startsWith("SPC200-") || trimmed.length < 11) {
      setAuthorized(false);
      setKeyError(
        isZh
          ? "光学金库密匙无效：必须以 SPC200- 开头且长度不少于 11 位。"
          : "Invalid optical vault key: must begin with SPC200- and be >= 11 characters."
      );
      return;
    }
    setKeyError(undefined);
    setAuthorized(true);
  };

  const shaderManifest = JSON.stringify(
    {
      archive: "SPECTRA-200",
      curator: curatorId.trim() || "OPTIC-CURATOR-200",
      incidenceProfile: angle === "prism" ? "45deg-prism-cyan-iris" : "135deg-opal-rose-violet",
      prismBorderRefraction: borderRefraction,
      shimmerLayerIsolation: behindInkShimmer ? "isolation:isolate;z-index:-1" : "disabled",
      guillocheSealOrbit: sealOrbit,
      pearlAlabasterLightSync: pearlDaylightSync,
      vaultUnlocked: authorized,
    },
    null,
    2
  );

  return (
    <div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <HlgPrismCard active={borderRefraction} shimmer={behindInkShimmer}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <HlgPrismMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="hlg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                  SPECTRA-200 // OPTICAL VAULT AUTH & CALIBRATION
                </div>
                <h1 className="hlg-display text-[22px] font-bold text-[var(--hlg-ink)] sm:text-[26px]">
                  {isZh
                    ? "光学金库鉴权与护墨层参数校准"
                    : "Optical Vault Auth & Refraction Settings"}
                </h1>
              </div>
            </div>
            <HlgAngleSwitcher angle={angle} onChange={setAngle} locale={locale} />
          </div>
        </HlgPrismCard>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Optical Vault Access Form */}
          <div className="min-w-0 lg:col-span-6">
            <HlgPrismCard active={authorized && borderRefraction} shimmer={behindInkShimmer}>
              <form onSubmit={handleAuthorize} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <HlgIcon icon={KeyRound} size="sm" className="text-[var(--hlg-angle-text)]" />
                    <h2 className="hlg-display text-[17px] font-bold text-[var(--hlg-ink)]">
                      {isZh ? "全息母版金库鉴权" : "Master Hologram Vault Access"}
                    </h2>
                  </div>
                  <HlgBadge tone={authorized ? "mint" : "muted"}>
                    {authorized ? (isZh ? "已解封" : "VERIFIED") : isZh ? "待核验" : "LOCKED"}
                  </HlgBadge>
                </div>

                <HlgInput
                  id="hlg-curator-id"
                  label={isZh ? "光学策展员编号" : "OPTICAL CURATOR ID"}
                  value={curatorId}
                  onChange={(e) => setCuratorId(e.target.value)}
                  helper={
                    isZh
                      ? "签发全息印章证书时自动刻录"
                      : "Stamped onto newly minted seal certificates"
                  }
                />

                <HlgInput
                  id="hlg-vault-key"
                  label={isZh ? "金库密钥（SPC200-*）" : "VAULT PASSKEY (SPC200-*)"}
                  value={vaultKey}
                  onChange={(e) => {
                    setVaultKey(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  error={keyError}
                  helper={
                    isZh
                      ? "修改前缀可验证无障碍红宝告警，或点击示范一键填入。"
                      : "Edit prefix to test accessible ruby alerts, or autofill the sample key."
                  }
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  <HlgButton type="submit" variant="primary">
                    <HlgIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "核验光学密匙" : "Verify Passkey"}</span>
                  </HlgButton>
                  <HlgButton
                    variant="outline"
                    onClick={() => {
                      setVaultKey("SPC200-PRISM-485");
                      setKeyError(undefined);
                    }}
                  >
                    {isZh ? "填入示范密匙" : "Fill Demo Key"}
                  </HlgButton>
                  <HlgButton
                    variant="ghost"
                    onClick={() => {
                      setVaultKey("INVALID");
                      setAuthorized(false);
                    }}
                  >
                    {isZh ? "测试报错态" : "Test Error"}
                  </HlgButton>
                </div>

                {authorized ? (
                  <div
                    role="status"
                    className="hlg-deck flex items-center gap-2 border-[var(--hlg-mint)] px-3.5 py-2.5 text-[12.5px] font-medium text-[var(--hlg-mint-text)]"
                  >
                    <HlgIcon icon={Check} size="sm" className="shrink-0" />
                    <span>
                      {isZh
                        ? `金库权限核验通过：${curatorId || "OPTIC-CURATOR-200"} 已获得母版铸印授权。`
                        : `Vault unlocked: ${curatorId || "OPTIC-CURATOR-200"} cleared for master seal minting.`}
                    </span>
                  </div>
                ) : null}
              </form>
            </HlgPrismCard>
          </div>

          {/* Right: Refraction Controls & Live JSON Manifest */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <HlgPrismCard active={borderRefraction}>
              <div className="flex items-center gap-2">
                <HlgIcon icon={Sliders} size="sm" className="text-[var(--hlg-angle-text)]" />
                <h2 className="hlg-display text-[17px] font-bold text-[var(--hlg-ink)]">
                  {isZh ? "折射边框与护墨层校准" : "Refraction & Ink-Shield Calibration"}
                </h2>
              </div>
              <div className="mt-3 space-y-2.5">
                <HlgToggle
                  label={isZh ? "1.5px 棱镜折射渐变边框" : "1.5px Prismatic Gradient Rim"}
                  description={
                    isZh
                      ? "在激活面板外缘渲染薄膜折射边框"
                      : "Applies thin-film spectral rim to active cards"
                  }
                  checked={borderRefraction}
                  onChange={setBorderRefraction}
                />
                <HlgToggle
                  label={
                    isZh
                      ? "底层薄膜微光（isolation + z-index: -1）"
                      : "Behind-Ink Foil Shimmer (z-index: -1)"
                  }
                  description={
                    isZh
                      ? "确保微光严格置于护墨层之下，零可读性衰减"
                      : "Guarantees shimmer sits beneath opaque WCAG ink plane"
                  }
                  checked={behindInkShimmer}
                  onChange={setBehindInkShimmer}
                />
                <HlgToggle
                  label={isZh ? "防伪印章微缩扭索纹旋轨" : "Authentication Seal Orbit"}
                  description={
                    isZh
                      ? "自动遵守系统减弱动态偏好设置"
                      : "Automatically honors prefers-reduced-motion"
                  }
                  checked={sealOrbit}
                  onChange={setSealOrbit}
                />
                <HlgToggle
                  label={isZh ? "珠光雪花石膏浅色同步" : "Pearl Alabaster Daylight Sync"}
                  description={
                    isZh
                      ? "亮色模式切换至珠光雪花石膏与深光学青墨"
                      : "Maps light mode to pearl alabaster & deep optical teal"
                  }
                  checked={pearlDaylightSync}
                  onChange={setPearlDaylightSync}
                />
              </div>
            </HlgPrismCard>

            <HlgPrismCard>
              <div className="flex items-center gap-2">
                <HlgIcon icon={Terminal} size="sm" className="text-[var(--hlg-angle-text)]" />
                <span className="hlg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
                  {isZh ? "实时光学着色器 JSON 配置" : "LIVE OPTICAL SHADER JSON"}
                </span>
              </div>
              <div className="hlg-chamber mt-3 overflow-x-auto p-3.5">
                <pre className="hlg-mono text-[11.5px] leading-[1.6] text-[var(--hlg-ink-sub)]">
                  {shaderManifest}
                </pre>
              </div>
            </HlgPrismCard>
          </div>
        </div>
      </div>
    </div>
  );
}
