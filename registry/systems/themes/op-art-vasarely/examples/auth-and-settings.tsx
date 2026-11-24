import { CheckCircle2, KeyRound, ShieldCheck, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  OpaBadge,
  OpaButton,
  OpaChamberFrame,
  OpaIcon,
  OpaInput,
  OpaOpticalMark,
  OpaPhaseScaleBar,
  OpaSwitch,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function OpArtVasarelyAuthSettings({ locale = "zh" }: { locale?: AuthLocale }) {
  const isZh = locale === "zh";
  const [curatorCode, setCuratorCode] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<{
    curatorCode?: string;
    email?: string;
    passphrase?: string;
  }>({});
  const [verified, setVerified] = React.useState(false);

  const [moireWall, setMoireWall] = React.useState(true);
  const [vestibularDampening, setVestibularDampening] = React.useState(true);
  const [highContrastFrames, setHighContrastFrames] = React.useState(true);
  const [focalPreference, setFocalPreference] = React.useState<"cobalt" | "vermilion" | "gold">(
    "cobalt"
  );

  const fillDemo = () => {
    setCuratorCode("ACL65-09");
    setEmail("curator@atelier-cinetique.paris");
    setPassphrase("Vega-Parity-1965");
    setErrors({});
    setVerified(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^ACL65-[A-Z0-9]{2,}$/i.test(curatorCode.trim())) {
      next.curatorCode = isZh
        ? "通行证编号须以 ACL65- 开头（例如 ACL65-09）。"
        : "Curator pass must start with ACL65- (e.g. ACL65-09).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的机构电子邮箱。"
        : "Enter a valid institutional email address.";
    }
    if (passphrase.trim().length < 8) {
      next.passphrase = isZh
        ? "光学暗室口令至少需要 8 位字符。"
        : "Optical chamber passphrase must be at least 8 characters.";
    }
    setErrors(next);
    setVerified(Object.keys(next).length === 0);
  };

  return (
    <div
      className={`opa-root min-h-full w-full overflow-x-hidden ${moireWall ? "opa-checker-field" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Curator Authentication Form */}
          <OpaChamberFrame
            code="ACL-65 CURATOR CLEARANCE"
            phase="PARITY AUTHENTICATION"
            title={isZh ? "光学实验室研究员通行核验" : "Optical Chamber Curator Pass"}
            band="cobalt"
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3 border-b-2 border-[var(--opa-border-strong)] pb-4">
              <OpaOpticalMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[var(--opa-ink)]">
                  {isZh ? "巴黎光动几何档案库（ACL-65）" : "Atelier Cinetique Archive (ACL-65)"}
                </div>
                <div className="text-xs text-[var(--opa-ink-muted)]">
                  {isZh
                    ? "输入 ACL65-* 馆员编号以解锁高精度维加矩阵校样。"
                    : "Verify an ACL65-* curator code to unlock high-frequency Vega proof sheets."}
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <OpaInput
                label={isZh ? "馆员通行编号" : "Curator Pass ID"}
                placeholder="ACL65-09"
                value={curatorCode}
                onChange={(e) => setCuratorCode(e.target.value)}
                error={errors.curatorCode}
              />
              <OpaInput
                label={isZh ? "机构邮箱" : "Institutional Email"}
                type="email"
                placeholder="curator@atelier-cinetique.paris"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
              <OpaInput
                label={isZh ? "光学暗室口令" : "Chamber Passphrase"}
                type="password"
                placeholder="••••••••••••"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                error={errors.passphrase}
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <OpaButton type="submit" variant="cobalt">
                  <OpaIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "核验通行证" : "Verify Pass"}</span>
                </OpaButton>
                <OpaButton type="button" variant="gold" onClick={fillDemo}>
                  <span>{isZh ? "填充示例凭证" : "Fill Demo Pass"}</span>
                </OpaButton>
              </div>
            </form>

            {verified && (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--opa-emerald-soft)",
                  borderColor: "var(--opa-emerald)",
                  color: "var(--opa-emerald-text)",
                }}
                className="mt-5 flex items-start gap-2.5 border-2 p-3.5"
              >
                <OpaIcon icon={CheckCircle2} size="md" />
                <div className="min-w-0 text-xs leading-relaxed font-bold">
                  {isZh
                    ? `通行证 ${curatorCode.toUpperCase()} 核验通过：已开放全部 1965 维加与赖利光学母版读写权限。`
                    : `Pass ${curatorCode.toUpperCase()} verified: full access granted to 1965 Vega and Riley master plates.`}
                </div>
              </div>
            )}
          </OpaChamberFrame>

          {/* Right Optical Calibration & Comfort Settings */}
          <OpaChamberFrame
            code="OPTICAL CALIBRATION PREFERENCES"
            phase="VESTIBULAR-SAFE CONTROLS"
            title={isZh ? "视网膜舒适度与焦点偏好设定" : "Retinal Comfort & Focal Preferences"}
            band="surface"
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <OpaSwitch
                checked={moireWall}
                onChange={setMoireWall}
                label={isZh ? "外框棋盘光栅底纹" : "Outer Monochrome Checker Wall"}
                description={
                  isZh
                    ? "仅在卡片外侧展壁渲染低对比阶梯棋盘，正文区始终保持纯色。"
                    : "Render subtle stepped-checker walls outside cards while keeping reading surfaces opaque."
                }
              />
              <OpaSwitch
                checked={vestibularDampening}
                onChange={setVestibularDampening}
                label={isZh ? "护眼减动保护（禁止高频闪烁）" : "Vestibular Safe Lock (Zero Strobe)"}
                description={
                  isZh
                    ? "严格限定所有光学相位变化为离散手动步进，避免高频视觉疲劳。"
                    : "Restrict optical phase transitions to discrete user-triggered steps with zero harsh flashing."
                }
              />
              <OpaSwitch
                checked={highContrastFrames}
                onChange={setHighContrastFrames}
                label={isZh ? "2px 锐利光学边框锁定" : "2px Sharp Optical Rule Lock"}
                description={
                  isZh
                    ? "在纯白展壁与暗室黑曜展厅间均保持锋利 2px 几何边界。"
                    : "Preserve razor-sharp 2px frame perimeter geometry across Gallery White and Chamber Obsidian."
                }
              />

              {/* Focal Accent Selector */}
              <div className="border-t-2 border-[var(--opa-border-strong)] pt-4">
                <div className="opa-mono mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-[var(--opa-ink)] uppercase">
                  <OpaIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "默认光学焦点方块色系" : "Default Optical Focal Square"}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <OpaButton
                    variant={focalPreference === "cobalt" ? "cobalt" : "chamber"}
                    size="sm"
                    onClick={() => setFocalPreference("cobalt")}
                  >
                    {isZh ? "瓦萨雷利钴蓝" : "Vasarely Cobalt"}
                  </OpaButton>
                  <OpaButton
                    variant={focalPreference === "vermilion" ? "vermilion" : "chamber"}
                    size="sm"
                    onClick={() => setFocalPreference("vermilion")}
                  >
                    {isZh ? "动感朱红" : "Kinetic Vermilion"}
                  </OpaButton>
                  <OpaButton
                    variant={focalPreference === "gold" ? "gold" : "chamber"}
                    size="sm"
                    onClick={() => setFocalPreference("gold")}
                  >
                    {isZh ? "光学金块" : "Optical Gold"}
                  </OpaButton>
                </div>
              </div>

              {/* Active Policy Summary */}
              <div
                style={{
                  backgroundColor: "var(--opa-bg-surface)",
                  borderColor: "var(--opa-border-strong)",
                }}
                className="space-y-3 border-2 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="opa-mono flex items-center gap-1.5 text-[10.5px] font-bold text-[var(--opa-ink)] uppercase">
                    <OpaIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "当前光学策略状态" : "ACTIVE OPTICAL PROFILE"}</span>
                  </span>
                  <OpaBadge tone={focalPreference}>{focalPreference.toUpperCase()}</OpaBadge>
                </div>
                <OpaPhaseScaleBar
                  phaseLabel={vestibularDampening ? "STROBE LOCKED · SAFE" : "STANDARD STEP"}
                  parityLabel={highContrastFrames ? "2PX SHARP" : "HAIRLINE"}
                />
              </div>
            </div>
          </OpaChamberFrame>
        </div>
      </div>
    </div>
  );
}
