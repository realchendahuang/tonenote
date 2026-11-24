import { CheckCircle2, KeyRound, Printer, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  LtpBadge,
  LtpBroadsideRule,
  LtpButton,
  LtpChaseFrame,
  LtpFoundryMark,
  LtpIcon,
  LtpInput,
  LtpSwitch,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function LetterpressAuthAndSettings({ locale = "zh" }: { locale?: AuthLocale }) {
  const isZh = locale === "zh";
  const [passId, setPassId] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [passphrase, setPassphrase] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const [ragWeight, setRagWeight] = React.useState<"300" | "450" | "600">("450");
  const [twoPassCrimson, setTwoPassCrimson] = React.useState(true);
  const [dampenedStock, setDampenedStock] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const passValid = /^AWB-1884-[A-Z0-9]{2,6}$/i.test(passId.trim());
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const phraseValid = passphrase.trim().length >= 8;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (passValid && emailValid && phraseValid) {
      setVerified(true);
    } else {
      setVerified(false);
    }
  };

  const fillDemo = () => {
    setPassId("AWB-1884-09K");
    setEmail("compositor@aldwych-foundry.example");
    setPassphrase("pearwood-12-pica");
    setSubmitted(true);
    setVerified(true);
  };

  return (
    <div className="ltp-root ltp-rag-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="ltp-chase flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <LtpFoundryMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="ltp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ltp-crimson-text)] uppercase">
                PRESSROOM ACCESS · PLATEN CALIBRATION
              </div>
              <h1 className="ltp-display text-lg text-[var(--ltp-ink)] sm:text-xl">
                {isZh ? "印坊匠师凭证与压版参数校准" : "Journeyman Pass & Press Calibration"}
              </h1>
            </div>
          </div>
          <LtpBadge tone={verified ? "verdigris" : "crimson"}>
            {verified
              ? isZh
                ? "匠师已核验"
                : "PASS VERIFIED"
              : isZh
                ? "待登记锁版"
                : "AWAITING SEAL"}
          </LtpBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Journeyman Credential Verification */}
          <LtpChaseFrame
            folio="GUILD CREDENTIAL · AWB-1884"
            measure="TWO-FACTOR SEAL"
            title={isZh ? "拣字匠师工坊准入登记" : "Compositor Pressroom Sign-In"}
            className="lg:col-span-6"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <LtpInput
                label={isZh ? "印坊匠师编号" : "Journeyman Pass Code"}
                prefix="ID"
                placeholder="AWB-1884-09K"
                value={passId}
                onChange={(e) => {
                  setPassId(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !passValid
                    ? isZh
                      ? "格式须为 AWB-1884-XXXX（例如 AWB-1884-09K）。"
                      : "Must match AWB-1884-XXXX (e.g. AWB-1884-09K)."
                    : undefined
                }
              />

              <LtpInput
                label={isZh ? "工坊联络信箱" : "Foundry Dispatch Email"}
                type="email"
                placeholder="compositor@aldwych-foundry.example"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !emailValid
                    ? isZh
                      ? "请输入有效的工坊电子信箱。"
                      : "Enter a valid foundry email address."
                    : undefined
                }
              />

              <LtpInput
                label={isZh ? "活字库密钥口令" : "Type Vault Passphrase"}
                type="password"
                placeholder="••••••••••••"
                value={passphrase}
                onChange={(e) => {
                  setPassphrase(e.target.value);
                  setVerified(false);
                }}
                error={
                  submitted && !phraseValid
                    ? isZh
                      ? "密钥口令至少需 8 个字符。"
                      : "Passphrase must contain at least 8 characters."
                    : undefined
                }
              />

              {verified && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 border border-[var(--ltp-verdigris)] bg-[var(--ltp-verdigris-soft)] p-3 text-xs font-medium text-[var(--ltp-verdigris-text)]"
                >
                  <LtpIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                  <span>
                    {isZh
                      ? "匠师印鉴核验通过：3 号铸铁平压机与端切梨木活字柜已解锁。"
                      : "Journeyman seal verified: Platen Press No. 3 and End-Grain Pearwood vaults unlocked."}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                <LtpButton type="submit" variant="crimson">
                  <LtpIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "核验并签发通行印" : "Verify & Issue Pass"}</span>
                </LtpButton>
                <LtpButton variant="rag" onClick={fillDemo}>
                  <span>{isZh ? "填入示范匠师凭证" : "Fill Demo Credential"}</span>
                </LtpButton>
              </div>
            </form>
          </LtpChaseFrame>

          {/* Pressroom & Rag Calibration */}
          <LtpChaseFrame
            folio="PRESS CALIBRATION · PLATEN NO. 3"
            measure={`${ragWeight} GSM RAG`}
            band="surface"
            title={isZh ? "棉纸克重与压印机校准" : "Rag Stock & Platen Calibration"}
            className="lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <div className="ltp-mono mb-2 text-[11px] font-semibold tracking-[0.1em] text-[var(--ltp-ink-secondary)] uppercase">
                  {isZh ? "手工棉麻纸克重选择" : "Mould-Made Cotton Rag Weight"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["300", "450", "600"] as const).map((gsm) => (
                    <LtpButton
                      key={gsm}
                      variant={ragWeight === gsm ? "ink" : "rag"}
                      size="sm"
                      onClick={() => {
                        setRagWeight(gsm);
                        setSavedNotice(false);
                      }}
                    >
                      {gsm} GSM
                    </LtpButton>
                  ))}
                </div>
              </div>

              <LtpBroadsideRule crimson={twoPassCrimson} label="INK & BED RULES" />

              <div className="space-y-4">
                <LtpSwitch
                  checked={twoPassCrimson}
                  onChange={(v) => {
                    setTwoPassCrimson(v);
                    setSavedNotice(false);
                  }}
                  label={isZh ? "双版套红尾题线" : "Two-Pass Crimson Colophon Rules"}
                  description={
                    isZh
                      ? "在碳黑主版之外加印第二道朱红尾题线与菱形花饰。"
                      : "Strike a dedicated second crimson press pass for colophon rules and fleurons."
                  }
                />
                <LtpSwitch
                  checked={dampenedStock}
                  onChange={(v) => {
                    setDampenedStock(v);
                    setSavedNotice(false);
                  }}
                  label={isZh ? "印前湿润棉纸纤维" : "Pre-Dampen Cotton Rag Sheets"}
                  description={
                    isZh
                      ? "软化高克重棉纸纤维，使埃及粗衬线木活字呈现更均匀深压。"
                      : "Condition heavy rag fibres prior to lockup for uniform Egyptian slab debossing."
                  }
                />
              </div>

              {savedNotice && (
                <div
                  role="status"
                  className="border border-[var(--ltp-ochre)] bg-[var(--ltp-ochre-soft)] p-3 text-xs font-medium text-[var(--ltp-ochre-text)]"
                >
                  {isZh
                    ? `校准已归档：${ragWeight} GSM 棉纸 · ${twoPassCrimson ? "套红双版" : "单黑碳墨"}。`
                    : `Calibration logged: ${ragWeight} GSM rag · ${twoPassCrimson ? "Two-Pass Crimson" : "Carbon Monochrome"}.`}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ltp-border)] pt-4">
                <span className="ltp-mono flex items-center gap-1.5 text-[11px] text-[var(--ltp-ink-muted)]">
                  <LtpIcon icon={SlidersHorizontal} size="xs" />
                  {isZh ? "零弹性机械沉降 · 150ms" : "ZERO-BOUNCE PLATEN · 150ms"}
                </span>
                <LtpButton variant="crimson" size="sm" onClick={() => setSavedNotice(true)}>
                  <LtpIcon icon={Printer} size="xs" />
                  <span>{isZh ? "锁定压版设定" : "Lock Calibration"}</span>
                </LtpButton>
              </div>
            </div>
          </LtpChaseFrame>
        </div>
      </div>
    </div>
  );
}
