import { CheckCircle2, KeyRound, ShieldCheck, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  SvmBadge,
  SvmBrassFrieze,
  SvmButton,
  SvmIcon,
  SvmInput,
  SvmMonumentFrame,
  SvmPavilionMark,
  SvmSwitch,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function SovietSpaceMosaicAuthSettings({ locale = "zh" }: { locale?: AuthLocale }) {
  const isZh = locale === "zh";
  const [badgeId, setBadgeId] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<{
    badgeId?: string;
    email?: string;
    passkey?: string;
  }>({});
  const [cleared, setCleared] = React.useState(false);

  const [groutBackdrop, setGroutBackdrop] = React.useState(true);
  const [orbitalSweep, setOrbitalSweep] = React.useState(true);
  const [brassFriezeRule, setBrassFriezeRule] = React.useState(true);
  const [glazePreset, setGlazePreset] = React.useState<"cobalt" | "vermilion" | "brassTile">(
    "cobalt"
  );

  const fillDemo = () => {
    setBadgeId("ZOP61-04");
    setEmail("archivist@zvezda-pavilion.space");
    setPasskey("Sputnik-Smalt-1961");
    setErrors({});
    setCleared(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^ZOP61-[A-Z0-9]{2,}$/i.test(badgeId.trim())) {
      next.badgeId = isZh
        ? "馆员凭证编号须以 ZOP61- 开头（例如 ZOP61-04）。"
        : "Archivist ID must start with ZOP61- (e.g. ZOP61-04).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh ? "请输入有效的纪念馆电子邮箱。" : "Enter a valid pavilion email address.";
    }
    if (passkey.trim().length < 8) {
      next.passkey = isZh
        ? "档案库通行口令至少需要 8 位字符。"
        : "Vault passkey must be at least 8 characters.";
    }
    setErrors(next);
    setCleared(Object.keys(next).length === 0);
  };

  return (
    <div
      className={`svm-root min-h-full w-full overflow-x-hidden ${groutBackdrop ? "svm-tessera-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Archivist Verification */}
          <SvmMonumentFrame
            code="ZOP-61 ARCHIVIST CLEARANCE"
            orbit="VAULT ACCESS"
            title={isZh ? "航天纪念馆研究员通行核验" : "Pavilion Archivist Clearance"}
            band="cobalt"
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3 border-b-2 border-[var(--svm-border-strong)] pb-4">
              <SvmPavilionMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[var(--svm-ink)]">
                  {isZh ? "星辰轨道镶嵌纪念馆（ZOP-61）" : "Zvezda Orbital Pavilion (ZOP-61)"}
                </div>
                <div className="text-xs text-[var(--svm-ink-muted)]">
                  {isZh
                    ? "核验 ZOP61-* 研究员编号以查阅釉面配方与壁画修复档案。"
                    : "Verify a ZOP61-* archivist badge to access smalt glaze formulas and restoration blueprints."}
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <SvmInput
                label={isZh ? "研究员编号" : "Archivist Badge ID"}
                placeholder="ZOP61-04"
                value={badgeId}
                onChange={(e) => setBadgeId(e.target.value)}
                error={errors.badgeId}
              />
              <SvmInput
                label={isZh ? "展馆邮箱" : "Pavilion Email"}
                type="email"
                placeholder="archivist@zvezda-pavilion.space"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
              <SvmInput
                label={isZh ? "档案库口令" : "Vault Passkey"}
                type="password"
                placeholder="••••••••••••"
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                error={errors.passkey}
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <SvmButton type="submit" variant="cobalt">
                  <SvmIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "核验馆员凭证" : "Verify Clearance"}</span>
                </SvmButton>
                <SvmButton type="button" variant="brassTile" onClick={fillDemo}>
                  <span>{isZh ? "填充示例编号" : "Fill Demo Badge"}</span>
                </SvmButton>
              </div>
            </form>

            {cleared && (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--svm-pine-soft)",
                  borderColor: "var(--svm-pine)",
                  color: "var(--svm-pine-text)",
                }}
                className="mt-5 flex items-start gap-2.5 rounded-[var(--svm-radius-control)] border-2 p-3.5"
              >
                <SvmIcon icon={CheckCircle2} size="md" />
                <div className="min-w-0 text-xs leading-relaxed font-bold">
                  {isZh
                    ? `凭证 ${badgeId.toUpperCase()} 已通过核验：星辰轨道马赛克修复档案权限已开启。`
                    : `Badge ${badgeId.toUpperCase()} verified: Zvezda smalt conservation archive unlocked.`}
                </div>
              </div>
            )}
          </SvmMonumentFrame>

          {/* Right Pavilion Display Settings */}
          <SvmMonumentFrame
            code="PAVILION DISPLAY CALIBRATION"
            orbit="SMALT & TELEMETRY"
            title={isZh ? "马赛克砖缝与轨道遥测偏好" : "Smalt Grout & Telemetry Preferences"}
            band="surface"
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <SvmSwitch
                checked={groutBackdrop}
                onChange={setGroutBackdrop}
                label={isZh ? "外墙 18px 釉面砖缝底纹" : "Outer 18px Smalt Grout Grid"}
                description={
                  isZh
                    ? "在石灰华与深空玄武岩背景展示建筑级玻璃砖接缝。"
                    : "Render architectural mortar joints outside elevated stone cards."
                }
              />
              <SvmSwitch
                checked={orbitalSweep}
                onChange={setOrbitalSweep}
                label={isZh ? "伴星轨道矢量扫描动效" : "Orbital Vector Sweep Animation"}
                description={
                  isZh
                    ? "开启 130ms 沉稳按压回弹与遥测轨道扫描条（自动遵循减动系统设置）。"
                    : "Enable 130ms stone detent snaps and orbital loader sweep (honors reduced motion)."
                }
              />
              <SvmSwitch
                checked={brassFriezeRule}
                onChange={setBrassFriezeRule}
                label={isZh ? "伴星黄铜嵌饰分隔条" : "Sputnik Brass-Gold Frieze Rules"}
                description={
                  isZh
                    ? "在展区卡片与铭牌底部保留高对比黄铜镶嵌标尺。"
                    : "Display high-contrast cast-brass telemetry strips along architectural cards."
                }
              />

              <div className="border-t-2 border-[var(--svm-border-strong)] pt-4">
                <div className="svm-mono mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-[var(--svm-ink)] uppercase">
                  <SvmIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "主导釉面强调色系" : "Dominant Smalt Accent Glaze"}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <SvmButton
                    variant={glazePreset === "cobalt" ? "cobalt" : "stone"}
                    size="sm"
                    onClick={() => setGlazePreset("cobalt")}
                  >
                    {isZh ? "宇宙钴蓝" : "Cosmic Cobalt"}
                  </SvmButton>
                  <SvmButton
                    variant={glazePreset === "vermilion" ? "vermilion" : "stone"}
                    size="sm"
                    onClick={() => setGlazePreset("vermilion")}
                  >
                    {isZh ? "航天员朱红" : "Vermilion"}
                  </SvmButton>
                  <SvmButton
                    variant={glazePreset === "brassTile" ? "brassTile" : "stone"}
                    size="sm"
                    onClick={() => setGlazePreset("brassTile")}
                  >
                    {isZh ? "伴星黄铜金 AAA" : "Brass Gold AAA"}
                  </SvmButton>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "var(--svm-bg-surface)",
                  borderColor: "var(--svm-border-strong)",
                }}
                className="space-y-3 rounded-[var(--svm-radius-control)] border-2 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="svm-mono flex items-center gap-1.5 text-[10.5px] font-bold text-[var(--svm-ink)] uppercase">
                    <SvmIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "当前展陈配置" : "ACTIVE PAVILION PROFILE"}</span>
                  </span>
                  <SvmBadge tone={glazePreset}>{glazePreset.toUpperCase()}</SvmBadge>
                </div>
                <SvmBrassFrieze
                  orbitLabel={orbitalSweep ? "VECTOR SWEEP · ON" : "STATIC TELEMETRY"}
                  tileCount={brassFriezeRule ? "BRASS FRIEZE · ON" : "STONE RULE"}
                />
              </div>
            </div>
          </SvmMonumentFrame>
        </div>
      </div>
    </div>
  );
}
