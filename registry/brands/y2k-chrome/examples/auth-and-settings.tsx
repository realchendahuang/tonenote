import * as React from "react";
import {
  CheckCircle2,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  Y2kBarcodeStrip,
  Y2kButton,
  Y2kChromeFrame,
  Y2kMaterialToolbar,
  Y2kOrbitalSvg,
  Y2kPillBadge,
  Y2kShell,
  Y2kStarburstSvg,
  type Y2kLocale,
  type Y2kMaterial,
} from "../primitives";

export default function Y2kChromeAuthSettingsExample({ locale = "zh" }: { locale?: Y2kLocale }) {
  const isZh = locale === "zh";

  const [material, setMaterial] = React.useState<Y2kMaterial>("chrome");
  const [handle, setHandle] = React.useState<string>("NOVA-2000");
  const [tier, setTier] = React.useState<"chrome" | "holo" | "acid">("chrome");
  const [accessKey, setAccessKey] = React.useState<string>("Y2K-043-VIP");
  const [verified, setVerified] = React.useState<boolean>(false);

  // Foil Calibration Settings
  const [foilAngle, setFoilAngle] = React.useState<number>(135);
  const [specularContrast, setSpecularContrast] = React.useState<number>(85);
  const [shimmerLock, setShimmerLock] = React.useState<boolean>(false);
  const [acidHighContrast, setAcidHighContrast] = React.useState<boolean>(true);
  const [shimmerTick, setShimmerTick] = React.useState<number>(0);

  const sanitizedSerial = (handle.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "") || "GUEST-00").slice(
    0,
    12
  );

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setVerified(true);
    setShimmerTick((t) => t + 1);
  };

  const calibratedPreviewBg =
    material === "holo"
      ? `linear-gradient(${foilAngle}deg, #e9d5ff 0%, #bae6fd 26%, #a5f3fc 48%, #d9f99d 74%, #fbcfe8 100%)`
      : `linear-gradient(${foilAngle}deg, #ffffff 0%, #b4c0d0 ${Math.round(
          24 + (100 - specularContrast) * 0.1
        )}%, #2e3746 52%, #e2e8f0 78%, #ffffff 100%)`;

  const TIERS = [
    { id: "chrome" as const, zh: "铬金 VIP", en: "Chrome VIP" },
    { id: "holo" as const, zh: "全息媒体", en: "Holo Press" },
    { id: "acid" as const, zh: "酸性创始", en: "Acid Founder" },
  ];

  return (
    <Y2kShell className="min-h-[680px]">
      <div className="mx-auto max-w-[1220px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        <Y2kMaterialToolbar
          material={material}
          onMaterialChange={setMaterial}
          locale={locale}
          title={
            isZh
              ? "CYBER-PASS // VIP 通行证核验与全息箔校准"
              : "CYBER-PASS // VIP BARCODE AUTH & FOIL CALIBRATION"
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: VIP Cyber-Pass Barcode Auth (5 cols) */}
          <Y2kChromeFrame
            code="AUTH // VIP"
            title={isZh ? "VIP 千禧条形码通行证核验" : "VIP Cyber-Pass Barcode Auth"}
            material={tier}
            className="min-w-0 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Live Cyber-Pass Card */}
              <div
                className={[
                  "rounded-xl border border-[#0b0c10] p-4 shadow-md",
                  tier === "holo"
                    ? "y2k-surface-holo text-[#0b0c10]"
                    : tier === "acid"
                      ? "bg-[#ccff00] text-[#0b0c10]"
                      : "y2k-surface-chrome text-[#0b0c10]",
                ].join(" ")}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="y2k-font-mono rounded bg-[#0b0c10] px-2 py-0.5 text-[10px] font-bold text-[#ccff00]">
                    PASS // {tier.toUpperCase()}
                  </span>
                  <Y2kOrbitalSvg size={28} />
                </div>

                <div className="mt-3 rounded-lg border border-[#0b0c10] bg-white/95 p-3 text-[#0b0c10]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="y2k-font-display truncate text-sm font-extrabold">
                      {sanitizedSerial}
                    </span>
                    <span className="y2k-font-mono shrink-0 text-[10px] font-bold text-[#c8156e]">
                      {verified ? (isZh ? "已核验" : "VERIFIED") : isZh ? "待扫描" : "PENDING"}
                    </span>
                  </div>
                  <div className="mt-2.5 flex justify-center">
                    <Y2kBarcodeStrip code={`VIP-${sanitizedSerial}`} compact />
                  </div>
                </div>
              </div>

              {/* Auth Form */}
              <form onSubmit={handleVerify} className="space-y-3">
                <div className="space-y-1">
                  <label
                    htmlFor="y2k-handle"
                    className="block text-xs font-bold text-[var(--y2k-ink)]"
                  >
                    {isZh ? "会员代号 (Cyber Handle)" : "Cyber Handle"}
                  </label>
                  <input
                    id="y2k-handle"
                    type="text"
                    value={handle}
                    onChange={(e) => {
                      setHandle(e.target.value);
                      setVerified(false);
                    }}
                    className="y2k-font-mono w-full rounded-lg border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface-elevated)] px-3 py-2 text-xs font-bold text-[var(--y2k-ink)] focus:outline-2 focus:outline-[var(--y2k-acid)]"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="y2k-key"
                    className="block text-xs font-bold text-[var(--y2k-ink)]"
                  >
                    {isZh ? "条码访问密钥 (Pass Key)" : "Barcode Pass Key"}
                  </label>
                  <input
                    id="y2k-key"
                    type="password"
                    value={accessKey}
                    onChange={(e) => {
                      setAccessKey(e.target.value);
                      setVerified(false);
                    }}
                    className="y2k-font-mono w-full rounded-lg border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface-elevated)] px-3 py-2 text-xs font-bold text-[var(--y2k-ink)] focus:outline-2 focus:outline-[var(--y2k-acid)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-[var(--y2k-ink)]">
                    {isZh ? "通行证材质等级" : "Pass Tier Finish"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {TIERS.map((t) => (
                      <Y2kButton
                        key={t.id}
                        size="sm"
                        variant={tier === t.id ? t.id : "ghost"}
                        onClick={() => {
                          setTier(t.id);
                          setMaterial(t.id);
                        }}
                      >
                        <KeyRound size={12} />
                        <span>{isZh ? t.zh : t.en}</span>
                      </Y2kButton>
                    ))}
                  </div>
                </div>

                <Y2kButton type="submit" size="lg" variant="acid" className="w-full">
                  {verified ? <CheckCircle2 size={15} /> : <Lock size={15} />}
                  <span>
                    {verified
                      ? isZh
                        ? "VIP 通行证已通过条码核验"
                        : "VIP Pass Verified"
                      : isZh
                        ? "扫描并签发 VIP 通行证"
                        : "Authenticate Cyber-Pass"}
                  </span>
                </Y2kButton>
              </form>
            </div>
          </Y2kChromeFrame>

          {/* Right: Foil Calibration & Accessibility Settings (7 cols) */}
          <Y2kChromeFrame
            code="CAL // FOIL"
            title={isZh ? "金属折光与全息箔校准控制台" : "Foil Calibration & Specular Settings"}
            material={material}
            headerRight={
              <Y2kButton
                size="sm"
                variant="pink"
                onClick={() => setShimmerTick((t) => t + 1)}
              >
                <RotateCcw size={12} />
                <span>{isZh ? "测试扫光" : "Test Shimmer"}</span>
              </Y2kButton>
            }
            className="min-w-0 lg:col-span-7"
          >
            <div className="space-y-4">
              {/* Live Calibrated Foil Preview Banner */}
              <div
                style={{ background: calibratedPreviewBg }}
                className="relative overflow-hidden rounded-xl border border-[#0b0c10] p-4 text-[#0b0c10]"
              >
                {!shimmerLock ? (
                  <span
                    key={shimmerTick}
                    aria-hidden="true"
                    className="y2k-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/85 to-transparent"
                  />
                ) : null}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#0b0c10] bg-white/92 p-3">
                  <div className="min-w-0">
                    <div className="y2k-font-mono text-[10px] font-bold tracking-[0.1em] uppercase text-[#c8156e]">
                      LIVE SPECULAR CALIBRATION · {foilAngle}°
                    </div>
                    <div className="y2k-font-display mt-0.5 text-sm font-extrabold text-[#0b0c10]">
                      {isZh
                        ? `当前折光反差 ${specularContrast}% · ${shimmerLock ? "动效已锁定" : "180ms 扫光激活"}`
                        : `Specular Contrast ${specularContrast}% · ${shimmerLock ? "Shimmer Locked" : "180ms Shimmer Active"}`}
                    </div>
                  </div>
                  <Y2kStarburstSvg size={28} variant={acidHighContrast ? "acid" : "chrome"} />
                </div>
              </div>

              {/* Calibration Sliders */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="min-w-0 space-y-1.5 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="y2k-foil-angle"
                      className="inline-flex items-center gap-1.5 font-bold text-[var(--y2k-ink)]"
                    >
                      <Sliders size={13} />
                      <span>{isZh ? "全息箔入射角" : "Foil Angle"}</span>
                    </label>
                    <span className="y2k-font-mono font-bold text-[var(--y2k-acid-ink)]">
                      {foilAngle}°
                    </span>
                  </div>
                  <input
                    id="y2k-foil-angle"
                    type="range"
                    min={0}
                    max={360}
                    value={foilAngle}
                    onChange={(e) => setFoilAngle(Number(e.target.value))}
                    style={{ accentColor: "#c8156e" }}
                    className="w-full cursor-pointer"
                  />
                </div>

                <div className="min-w-0 space-y-1.5 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="y2k-foil-contrast"
                      className="inline-flex items-center gap-1.5 font-bold text-[var(--y2k-ink)]"
                    >
                      <Sparkles size={13} />
                      <span>{isZh ? "银铬反差深度" : "Chrome Depth"}</span>
                    </label>
                    <span className="y2k-font-mono font-bold text-[var(--y2k-pink-ink)]">
                      {specularContrast}%
                    </span>
                  </div>
                  <input
                    id="y2k-foil-contrast"
                    type="range"
                    min={40}
                    max={100}
                    value={specularContrast}
                    onChange={(e) => setSpecularContrast(Number(e.target.value))}
                    style={{ accentColor: "#c8156e" }}
                    className="w-full cursor-pointer"
                  />
                </div>
              </div>

              {/* Accessibility Toggle Rows */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-extrabold text-[var(--y2k-ink)]">
                      {isZh ? "酸性黑字高对比锁 (WCAG AAA 17.4:1)" : "Acid Black-Ink Lock (WCAG AAA 17.4:1)"}
                    </div>
                    <p className="mt-0.5 text-[11px] text-[var(--y2k-ink-secondary)]">
                      {isZh
                        ? "强制所有 #ccff00 酸性荧光元素绑定 #0b0c10 黑曜石字色与外描边。"
                        : "Enforces #0b0c10 obsidian ink and sharp dark borders on every #ccff00 element."}
                    </p>
                  </div>
                  <Y2kButton
                    size="sm"
                    variant={acidHighContrast ? "acid" : "ghost"}
                    onClick={() => setAcidHighContrast((v) => !v)}
                  >
                    <ShieldCheck size={13} />
                    <span>{acidHighContrast ? (isZh ? "已锁定" : "LOCKED") : isZh ? "开启" : "OFF"}</span>
                  </Y2kButton>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-extrabold text-[var(--y2k-ink)]">
                      {isZh ? "静态金属保护（关闭 180ms 扫光）" : "Static Metal Mode (Pause 180ms Shimmer)"}
                    </div>
                    <p className="mt-0.5 text-[11px] text-[var(--y2k-ink-secondary)]">
                      {isZh
                        ? "对动效敏感用户关闭扫光动画，保留完整的液态银铬与全息箔静态层次。"
                        : "Disables metallic sweep flashes while preserving full static chrome & holo foil depth."}
                    </p>
                  </div>
                  <Y2kButton
                    size="sm"
                    variant={shimmerLock ? "pink" : "chrome"}
                    onClick={() => setShimmerLock((v) => !v)}
                  >
                    <Zap size={13} />
                    <span>{shimmerLock ? (isZh ? "已静音动效" : "STATIC") : isZh ? "180ms 开启" : "ACTIVE"}</span>
                  </Y2kButton>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Y2kPillBadge variant="outline">ANGLE: {foilAngle}°</Y2kPillBadge>
                <Y2kPillBadge variant="outline">CONTRAST: {specularContrast}%</Y2kPillBadge>
                <Y2kPillBadge variant="acid">AA+ VERIFIED</Y2kPillBadge>
              </div>
            </div>
          </Y2kChromeFrame>
        </div>
      </div>
    </Y2kShell>
  );
}
