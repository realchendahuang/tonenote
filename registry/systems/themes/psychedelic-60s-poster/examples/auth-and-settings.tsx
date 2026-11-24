import { CheckCircle2, KeyRound, ShieldCheck, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  PsyBadge,
  PsyBallroomMark,
  PsyButton,
  PsyIcon,
  PsyInput,
  PsyPosterFrame,
  PsySwitch,
  PsyWaveDivider,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function Psychedelic60sPosterAuthSettings({
  locale = "zh",
}: {
  locale?: AuthLocale;
}) {
  const isZh = locale === "zh";
  const [stubCode, setStubCode] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<{
    stubCode?: string;
    email?: string;
    passphrase?: string;
  }>({});
  const [admitted, setAdmitted] = React.useState(false);

  const [sunburstBackdrop, setSunburstBackdrop] = React.useState(true);
  const [notchedStubs, setNotchedStubs] = React.useState(true);
  const [strictAaInks, setStrictAaInks] = React.useState(true);
  const [duotonePreset, setDuotonePreset] = React.useState<"plum" | "marigold" | "teal">("plum");

  const fillDemo = () => {
    setStubCode("SBP67-0674");
    setEmail("collector@sunburst-ballroom.sf");
    setPassphrase("Fillmore-Sunburst-67");
    setErrors({});
    setAdmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^SBP67-[0-9]{4,}$/i.test(stubCode.trim())) {
      next.stubCode = isZh
        ? "票根编号须以 SBP67- 开头加 4 位数字（例如 SBP67-0674）。"
        : "Stub serial must start with SBP67- followed by 4 digits (e.g. SBP67-0674).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh ? "请输入有效的藏家电子邮箱。" : "Enter a valid collector email address.";
    }
    if (passphrase.trim().length < 8) {
      next.passphrase = isZh
        ? "后台通行口令至少需要 8 位字符。"
        : "Backstage passphrase must be at least 8 characters.";
    }
    setErrors(next);
    setAdmitted(Object.keys(next).length === 0);
  };

  return (
    <div
      className={`psy-root min-h-full w-full overflow-x-hidden ${sunburstBackdrop ? "psy-sunburst-wash" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Backstage Ticket Stub Authentication */}
          <PsyPosterFrame
            billNo="SBP-67 BACKSTAGE ADMISSION"
            duotone="COLLECTOR PASS"
            title={isZh ? "后台通行票根实时核验" : "Backstage Ticket-Stub Verification"}
            band="plum"
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3 border-b-2 border-dashed border-[var(--psy-border-strong)] pb-4">
              <PsyBallroomMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[var(--psy-ink)]">
                  {isZh
                    ? "旧金山日冕舞厅印坊俱乐部（SBP-67）"
                    : "Sunburst Ballroom Print Club (SBP-67)"}
                </div>
                <div className="text-xs text-[var(--psy-ink-muted)]">
                  {isZh
                    ? "核验 SBP67-* 票根流水号即可领取头版双色调海报校样。"
                    : "Verify an SBP67-* concert stub serial to access first-printing duotone proofs."}
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <PsyInput
                label={isZh ? "演出票根流水号" : "Admission Stub Serial"}
                placeholder="SBP67-0674"
                value={stubCode}
                onChange={(e) => setStubCode(e.target.value)}
                error={errors.stubCode}
              />
              <PsyInput
                label={isZh ? "藏家联系邮箱" : "Collector Email"}
                type="email"
                placeholder="collector@sunburst-ballroom.sf"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
              <PsyInput
                label={isZh ? "舞厅后台口令" : "Backstage Passphrase"}
                type="password"
                placeholder="••••••••••••"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                error={errors.passphrase}
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <PsyButton type="submit" variant="plum">
                  <PsyIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "核验入场票根" : "Verify Stub"}</span>
                </PsyButton>
                <PsyButton type="button" variant="marigold" onClick={fillDemo}>
                  <span>{isZh ? "填充示例票根" : "Fill Demo Stub"}</span>
                </PsyButton>
              </div>
            </form>

            {admitted && (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--psy-teal-soft)",
                  borderColor: "var(--psy-teal)",
                  color: "var(--psy-teal-text)",
                }}
                className="mt-5 flex items-start gap-2.5 rounded-[var(--psy-radius-control)] border-2 p-3.5"
              >
                <PsyIcon icon={CheckCircle2} size="md" />
                <div className="min-w-0 text-xs leading-relaxed font-bold">
                  {isZh
                    ? `票根 ${stubCode.toUpperCase()} 核验通过：欢迎进入 1967 菲尔莫尔初版海报典藏室。`
                    : `Stub ${stubCode.toUpperCase()} verified: backstage access granted to 1967 first-printing vault.`}
                </div>
              </div>
            )}
          </PsyPosterFrame>

          {/* Right Press Room & Duotone Preferences */}
          <PsyPosterFrame
            billNo="PRESS ROOM PREFERENCES"
            duotone="DUOTONE CALIBRATION"
            title={isZh ? "海报印坊与可读性偏好设定" : "Print Shop & Legibility Preferences"}
            band="surface"
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <PsySwitch
                checked={sunburstBackdrop}
                onChange={setSunburstBackdrop}
                label={isZh ? "外框同心日冕洗染底纹" : "Concentric Sunburst Canvas Wash"}
                description={
                  isZh
                    ? "在奶油纸与午夜天鹅绒外背景启用低对比同心波纹。"
                    : "Display subtle radial Fillmore sunburst rings outside poster containers."
                }
              />
              <PsySwitch
                checked={notchedStubs}
                onChange={setNotchedStubs}
                label={isZh ? "复古半圆打孔门票样式" : "Vintage Punched Ticket-Stub Frames"}
                description={
                  isZh
                    ? "为演出日程与藏品摘要保留半圆切口和虚线撕口装饰。"
                    : "Render semicircular side notches and dashed perforations on ticket cards."
                }
              />
              <PsySwitch
                checked={strictAaInks}
                onChange={setStrictAaInks}
                label={isZh ? "高反差石版套色油墨锁定" : "High-Separation Duotone Ink Lock"}
                description={
                  isZh
                    ? "抑制相邻高饱和荧光油墨串色，保持奶油海报纸与午夜绒底版面锐利清晰。"
                    : "Prevents neighboring neon ink bleed so cream poster stock and velvet night plates stay crisp."
                }
              />

              <div className="border-t-2 border-dashed border-[var(--psy-border-strong)] pt-4">
                <div className="psy-mono mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-[var(--psy-ink)] uppercase">
                  <PsyIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "默认主套色油墨" : "Primary Duotone Ink"}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <PsyButton
                    variant={duotonePreset === "plum" ? "plum" : "cream"}
                    size="sm"
                    onClick={() => setDuotonePreset("plum")}
                  >
                    {isZh ? "饱满李子紫" : "Saturated Plum"}
                  </PsyButton>
                  <PsyButton
                    variant={duotonePreset === "marigold" ? "marigold" : "cream"}
                    size="sm"
                    onClick={() => setDuotonePreset("marigold")}
                  >
                    {isZh ? "菲尔莫尔金盏花" : "Marigold"}
                  </PsyButton>
                  <PsyButton
                    variant={duotonePreset === "teal" ? "teal" : "cream"}
                    size="sm"
                    onClick={() => setDuotonePreset("teal")}
                  >
                    {isZh ? "孔雀蓝青" : "Peacock Teal"}
                  </PsyButton>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "var(--psy-bg-surface)",
                  borderColor: "var(--psy-border-strong)",
                }}
                className="space-y-3 rounded-[var(--psy-radius-control)] border-2 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="psy-mono flex items-center gap-1.5 text-[10.5px] font-bold text-[var(--psy-ink)] uppercase">
                    <PsyIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "当前印坊设定" : "ACTIVE PRESS PROFILE"}</span>
                  </span>
                  <PsyBadge tone={duotonePreset}>{duotonePreset.toUpperCase()}</PsyBadge>
                </div>
                <PsyWaveDivider
                  label={
                    strictAaInks
                      ? notchedStubs
                        ? "LITHO LOCK · NOTCHED"
                        : "LITHO LOCK · ARCHED"
                      : "STANDARD"
                  }
                />
              </div>
            </div>
          </PsyPosterFrame>
        </div>
      </div>
    </div>
  );
}
