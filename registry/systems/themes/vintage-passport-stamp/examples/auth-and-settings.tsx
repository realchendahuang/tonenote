import { CheckCircle2, KeyRound, ShieldCheck, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  PspBadge,
  PspBookletFrame,
  PspButton,
  PspConsularSeal,
  PspIcon,
  PspInput,
  PspSwitch,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function VintagePassportAuthAndSettings({ locale = "zh" }: { locale?: AuthLocale }) {
  const isZh = locale === "zh";
  const [docNo, setDocNo] = React.useState("");
  const [consularEmail, setConsularEmail] = React.useState("");
  const [cipher, setCipher] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const [securityLevel, setSecurityLevel] = React.useState<"standard" | "diplomatic" | "uv">(
    "diplomatic"
  );
  const [strictMrz, setStrictMrz] = React.useState(true);
  const [perforatedFrames, setPerforatedFrames] = React.useState(true);
  const [saved, setSaved] = React.useState(false);

  const docValid = /^UTO-1962-[A-Z0-9]{2,6}$/i.test(docNo.trim());
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(consularEmail.trim());
  const cipherValid = cipher.trim().length >= 8;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (docValid && emailValid && cipherValid) {
      setVerified(true);
    } else {
      setVerified(false);
    }
  };

  const fillDemo = () => {
    setDocNo("UTO-1962-884");
    setConsularEmail("consul@aurea-foreign.example");
    setCipher("guilloche-mrz-62");
    setSubmitted(true);
    setVerified(true);
  };

  return (
    <div className="psp-root psp-guilloche-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="psp-booklet flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <PspConsularSeal className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="psp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--psp-teal-text)] uppercase">
                CONSULAR VERIFICATION · SECURITY PAPER SETTINGS
              </div>
              <h1 className="psp-serif text-lg font-bold text-[var(--psp-ink)] sm:text-xl">
                {isZh ? "领事官查验凭证与防伪页设定" : "Consular Officer Seal & Booklet Settings"}
              </h1>
            </div>
          </div>
          <PspBadge tone={verified ? "teal" : "burgundy"}>
            {verified
              ? isZh
                ? "领事印鉴通过"
                : "CONSUL VERIFIED"
              : isZh
                ? "待核验通行"
                : "COUNTER LOCKED"}
          </PspBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <PspBookletFrame
            pageNo="OFFICER CREDENTIAL · UTO-1962"
            code="DIPLOMATIC SEAL"
            title={isZh ? "口岸领事官查验台登录" : "Border Consular Desk Sign-In"}
            className="lg:col-span-6"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <PspInput
                label={isZh ? "外交护照 / 查验官编号" : "Diplomatic Booklet / Officer Code"}
                prefix="P<"
                placeholder="UTO-1962-884"
                value={docNo}
                onChange={(e) => {
                  setDocNo(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !docValid
                    ? isZh
                      ? "编号须匹配 UTO-1962-XXXX（例如 UTO-1962-884）。"
                      : "Must match UTO-1962-XXXX (e.g. UTO-1962-884)."
                    : undefined
                }
              />

              <PspInput
                label={isZh ? "领事外交电邮" : "Consular Dispatch Email"}
                type="email"
                placeholder="consul@aurea-foreign.example"
                value={consularEmail}
                onChange={(e) => {
                  setConsularEmail(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !emailValid
                    ? isZh
                      ? "请输入有效的领事馆联络电邮。"
                      : "Enter a valid consular email address."
                    : undefined
                }
              />

              <PspInput
                label={isZh ? "印章库安全口令" : "Stamp Vault Passphrase"}
                type="password"
                placeholder="••••••••••••"
                value={cipher}
                onChange={(e) => {
                  setCipher(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !cipherValid
                    ? isZh
                      ? "安全口令不得少于 8 位字符。"
                      : "Passphrase must be at least 8 characters."
                    : undefined
                }
              />

              {verified && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 border border-[var(--psp-teal)] bg-[var(--psp-teal-soft)] p-3 text-xs font-medium text-[var(--psp-teal-text)]"
                >
                  <PspIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                  <span>
                    {isZh
                      ? "领事印鉴核验成功：奥雷亚口岸入境青印、外交酒红戳及 MRZ 核发台已启用。"
                      : "Consular seal verified: Aurea entry teal, diplomatic burgundy stamps, and MRZ encoder unlocked."}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                <PspButton type="submit" variant="teal">
                  <PspIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "核验领事凭证" : "Verify Consular Seal"}</span>
                </PspButton>
                <PspButton variant="paper" onClick={fillDemo}>
                  <span>{isZh ? "填入示范领事凭据" : "Fill Demo Credential"}</span>
                </PspButton>
              </div>
            </form>
          </PspBookletFrame>

          <PspBookletFrame
            pageNo="SECURITY PRINT PREFERENCES"
            code={securityLevel.toUpperCase()}
            perforated={perforatedFrames}
            title={isZh ? "防伪扭索与机读校验设定" : "Guilloché & MRZ Inspection Settings"}
            className="lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <div className="psp-mono mb-2 text-[11px] font-semibold tracking-[0.1em] text-[var(--psp-ink-secondary)] uppercase">
                  {isZh ? "防伪签证纸密级预设" : "Security Booklet Paper Preset"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["standard", "diplomatic", "uv"] as const).map((preset) => (
                    <PspButton
                      key={preset}
                      variant={securityLevel === preset ? "burgundy" : "paper"}
                      size="sm"
                      onClick={() => {
                        setSecurityLevel(preset);
                        setSaved(false);
                      }}
                    >
                      {preset === "standard"
                        ? isZh
                          ? "标准护照"
                          : "STANDARD"
                        : preset === "diplomatic"
                          ? isZh
                            ? "外交特使"
                            : "DIPLOMATIC"
                          : isZh
                            ? "紫光查验"
                            : "UV DESK"}
                    </PspButton>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t border-[var(--psp-border)] pt-4">
                <PspSwitch
                  checked={strictMrz}
                  onChange={(v) => {
                    setStrictMrz(v);
                    setSaved(false);
                  }}
                  label={isZh ? "强制 44 字符 MRZ 校验位" : "Enforce 44-Char MRZ Checksum"}
                  description={
                    isZh
                      ? "自动将拉丁姓名转换为大写并补齐 `<` 光学填充符。"
                      : "Automatically normalize bearer names with uppercase '<' optical filler chevrons."
                  }
                />
                <PspSwitch
                  checked={perforatedFrames}
                  onChange={(v) => {
                    setPerforatedFrames(v);
                    setSaved(false);
                  }}
                  label={isZh ? "启用齿孔签证内页边框" : "Render Perforated Visa Borders"}
                  description={
                    isZh
                      ? "在签证卡与领事通告页外缘显示虚线齿孔装饰。"
                      : "Display dashed postage-perforation outlines around endorsement sheets."
                  }
                />
              </div>

              {saved && (
                <div
                  role="status"
                  className="border border-[var(--psp-ochre)] bg-[var(--psp-ochre-soft)] p-3 text-xs font-medium text-[var(--psp-ochre-text)]"
                >
                  {isZh
                    ? `防伪页设定已归档：预设 ${securityLevel.toUpperCase()} · MRZ 严格校验${strictMrz ? "开启" : "关闭"}。`
                    : `Booklet settings archived: ${securityLevel.toUpperCase()} preset · Strict MRZ ${strictMrz ? "ON" : "OFF"}.`}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--psp-border)] pt-4">
                <span className="psp-mono flex items-center gap-1.5 text-[11px] text-[var(--psp-ink-muted)]">
                  <PspIcon icon={SlidersHorizontal} size="xs" />
                  {isZh ? "戳印落纸阻尼 · 260ms" : "STAMP STRIKE SETTLE · 260ms"}
                </span>
                <PspButton variant="teal" size="sm" onClick={() => setSaved(true)}>
                  <PspIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "保存防伪设定" : "Save Security Settings"}</span>
                </PspButton>
              </div>
            </div>
          </PspBookletFrame>
        </div>
      </div>
    </div>
  );
}
