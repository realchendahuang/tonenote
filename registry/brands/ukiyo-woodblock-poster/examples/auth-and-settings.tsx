import { CheckCircle2, KeyRound, ShieldCheck, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  UkyBadge,
  UkyButton,
  UkyCartoucheSeal,
  UkyHanmotoMark,
  UkyIcon,
  UkyInput,
  UkyKentoBar,
  UkySheetFrame,
  UkySwitch,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function UkiyoWoodblockPosterAuthSettings({
  locale = "zh",
}: {
  locale?: AuthLocale;
}) {
  const isZh = locale === "zh";
  const [guildCode, setGuildCode] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<{
    guildCode?: string;
    email?: string;
    passkey?: string;
  }>({});
  const [verified, setVerified] = React.useState(false);

  const [bokashiHorizon, setBokashiHorizon] = React.useState(true);
  const [verticalCartouche, setVerticalCartouche] = React.useState(true);
  const [kentoMarks, setKentoMarks] = React.useState(true);
  const [pigmentPreset, setPigmentPreset] = React.useState<"prussian" | "vermilion" | "pine">(
    "prussian"
  );

  const fillDemo = () => {
    setGuildCode("ANH56-08");
    setEmail("printer@asakusa-hanmoto.edo");
    setPasskey("Bokashi-Washi-1856");
    setErrors({});
    setVerified(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^ANH56-[A-Z0-9]{2,}$/i.test(guildCode.trim())) {
      next.guildCode = isZh
        ? "版元堂印鉴编号须以 ANH56- 开头（例如 ANH56-08）。"
        : "Guild seal ID must start with ANH56- (e.g. ANH56-08).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh ? "请输入有效的版元堂联系邮箱。" : "Enter a valid guild email address.";
    }
    if (passkey.trim().length < 8) {
      next.passkey = isZh
        ? "雕版库通行口令至少需要 8 位字符。"
        : "Block vault passkey must be at least 8 characters.";
    }
    setErrors(next);
    setVerified(Object.keys(next).length === 0);
  };

  return (
    <div
      className={`uky-root min-h-full w-full overflow-x-hidden ${bokashiHorizon ? "uky-bokashi-sky" : "uky-washi-grain"}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Hanmoto Guild Verification */}
          <UkySheetFrame
            code="ANH-1856 HANMOTO SEAL PASS"
            blocks="GUILD VERIFICATION"
            title={isZh ? "浅草版元堂印鉴通行核验" : "Hanmoto Publisher Seal Pass"}
            band="prussian"
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center justify-between gap-3 border-b-2 border-[var(--uky-border-strong)] pb-4">
              <div className="flex min-w-0 items-center gap-3">
                <UkyHanmotoMark className="h-10 w-10 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--uky-ink)]">
                    {isZh ? "浅草锦绘版元堂（ANH-1856）" : "Asakusa Nishiki-e Hanmoto (ANH-1856)"}
                  </div>
                  <div className="text-xs text-[var(--uky-ink-muted)]">
                    {isZh
                      ? "核验 ANH56-* 印鉴编号即可调阅初刷樱木雕版档案。"
                      : "Verify an ANH56-* guild seal ID to inspect first-state cherrywood blocks."}
                  </div>
                </div>
              </div>
              {verticalCartouche && <UkyCartoucheSeal title={isZh ? "版元印" : "SEAL"} />}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <UkyInput
                label={isZh ? "版元堂印鉴号" : "Hanmoto Seal ID"}
                placeholder="ANH56-08"
                value={guildCode}
                onChange={(e) => setGuildCode(e.target.value)}
                error={errors.guildCode}
              />
              <UkyInput
                label={isZh ? "藏家或刷师邮箱" : "Collector or Printer Email"}
                type="email"
                placeholder="printer@asakusa-hanmoto.edo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
              <UkyInput
                label={isZh ? "雕版库口令" : "Block Vault Passkey"}
                type="password"
                placeholder="••••••••••••"
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                error={errors.passkey}
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <UkyButton type="submit" variant="prussian">
                  <UkyIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "核验版元印鉴" : "Verify Guild Seal"}</span>
                </UkyButton>
                <UkyButton type="button" variant="vermilion" onClick={fillDemo}>
                  <span>{isZh ? "填充示例印鉴" : "Fill Demo Seal"}</span>
                </UkyButton>
              </div>
            </form>

            {verified && (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--uky-pine-soft)",
                  borderColor: "var(--uky-pine)",
                  color: "var(--uky-pine-text)",
                }}
                className="mt-5 flex items-start gap-2.5 rounded-[var(--uky-radius-control)] border-2 p-3.5"
              >
                <UkyIcon icon={CheckCircle2} size="md" />
                <div className="min-w-0 text-xs leading-relaxed font-bold">
                  {isZh
                    ? `印鉴 ${guildCode.toUpperCase()} 核验通过：已开放浅草锦绘版元堂初刷大判与晕染配方库。`
                    : `Seal ${guildCode.toUpperCase()} verified: full access granted to Asakusa first-state oban proofs.`}
                </div>
              </div>
            )}
          </UkySheetFrame>

          {/* Right Paper & Bokashi Press Preferences */}
          <UkySheetFrame
            code="WASHI & BOKASHI SETTINGS"
            blocks="PRINTROOM PROFILE"
            title={isZh ? "和纸晕染与题签排布偏好" : "Washi Paper & Cartouche Preferences"}
            band="surface"
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <UkySwitch
                checked={bokashiHorizon}
                onChange={setBokashiHorizon}
                label={isZh ? "外框普鲁士蓝晕染天际色带" : "Outer Prussian Bokashi Horizon Bands"}
                description={
                  isZh
                    ? "在古楮和纸与江户夜漆画布边缘保留广重式手擦晕染渐变。"
                    : "Keep Hiroshige-style graded sky washes framing elevated washi cards."
                }
              />
              <UkySwitch
                checked={verticalCartouche}
                onChange={setVerticalCartouche}
                label={isZh ? "竖排朱红双线题签框" : "Upright Vertical Red Title Cartouches"}
                description={
                  isZh
                    ? "在标题与检视面板旁呈现 writing-mode: vertical-rl 传统锦绘朱印。"
                    : "Render authentic upright vertical-rl persimmon title seals on exhibition panels."
                }
              />
              <UkySwitch
                checked={kentoMarks}
                onChange={setKentoMarks}
                label={isZh ? "见当套准与四色版标尺" : "Kento Registration & 4-Pigment Strip"}
                description={
                  isZh
                    ? "展示柏林蓝、柿朱红、松叶绿与黄檗赭套色核对栏。"
                    : "Display Prussian, Persimmon, Pine, and Ochre proof swatches along print footers."
                }
              />

              <div className="border-t-2 border-[var(--uky-border-strong)] pt-4">
                <div className="uky-mono mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-[var(--uky-ink)] uppercase">
                  <UkyIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "默认主套印颜料" : "Primary Woodblock Pigment"}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <UkyButton
                    variant={pigmentPreset === "prussian" ? "prussian" : "washi"}
                    size="sm"
                    onClick={() => setPigmentPreset("prussian")}
                  >
                    {isZh ? "柏林普鲁士蓝" : "Prussian Blue"}
                  </UkyButton>
                  <UkyButton
                    variant={pigmentPreset === "vermilion" ? "vermilion" : "washi"}
                    size="sm"
                    onClick={() => setPigmentPreset("vermilion")}
                  >
                    {isZh ? "柿朱红" : "Persimmon"}
                  </UkyButton>
                  <UkyButton
                    variant={pigmentPreset === "pine" ? "pine" : "washi"}
                    size="sm"
                    onClick={() => setPigmentPreset("pine")}
                  >
                    {isZh ? "松叶绿青" : "Botanical Pine"}
                  </UkyButton>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "var(--uky-bg-surface)",
                  borderColor: "var(--uky-border-strong)",
                }}
                className="space-y-3 rounded-[var(--uky-radius-control)] border-2 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="uky-mono flex items-center gap-1.5 text-[10.5px] font-bold text-[var(--uky-ink)] uppercase">
                    <UkyIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "当前刷印室配置" : "ACTIVE PRINTROOM PROFILE"}</span>
                  </span>
                  <UkyBadge tone={pigmentPreset}>{pigmentPreset.toUpperCase()}</UkyBadge>
                </div>
                {kentoMarks && (
                  <UkyKentoBar
                    blockSpec={bokashiHorizon ? "BOKASHI SKY · ON" : "PLAIN KOZO WASHI"}
                    editionCode={verticalCartouche ? "VERTICAL SEAL" : "HORIZONTAL"}
                  />
                )}
              </div>
            </div>
          </UkySheetFrame>
        </div>
      </div>
    </div>
  );
}
