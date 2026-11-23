import {
  Check,
  Flower2,
  KeyRound,
  Mail,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Stamp,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  NvuBadge,
  NvuBotanicalEmblem,
  NvuButton,
  NvuIcon,
  NvuInput,
  NvuTabs,
  NvuToggle,
  NvuWhiplashDivider,
  NvuWhiplashFrame,
  type NvuLocale,
} from "../primitives";

type PaperStockId = "ivory-300" | "cotton-250" | "conservatory-280";
type GildingStyleId = "burnished-leaf" | "brass-dust" | "pure-ink";

interface SalonFormErrors {
  email?: string;
  patronPass?: string;
  passphrase?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PATRON_PASS_RE = /^FLR-[A-Z0-9-]{4,}$/i;

export default function ArtNouveauAuthAndSettings({ locale = "zh" }: { locale?: NvuLocale }) {
  const isZh = locale === "zh";

  const [patronName, setPatronName] = React.useState(
    isZh ? "林疏影 · 花韵藏家" : "Colette Laurent · Salon Patron"
  );
  const [email, setEmail] = React.useState("colette@atelier-floreal.art");
  const [patronPass, setPatronPass] = React.useState("FLR-1898-058");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<SalonFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Atelier Paper Stock, Gilding & Exhibition Newsletter Preferences
  const [paperStock, setPaperStock] = React.useState<PaperStockId>("ivory-300");
  const [gildingStyle, setGildingStyle] = React.useState<GildingStyleId>("burnished-leaf");
  const [seasonalFolio, setSeasonalFolio] = React.useState(true);
  const [privateViewings, setPrivateViewings] = React.useState(true);
  const [trialProofAlerts, setTrialProofAlerts] = React.useState(false);
  const [prefsSaved, setPrefsSaved] = React.useState(false);

  React.useEffect(() => {
    setPatronName(isZh ? "林疏影 · 花韵藏家" : "Colette Laurent · Salon Patron");
  }, [isZh]);

  const validateSalonForm = (): SalonFormErrors => {
    const next: SalonFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的藏家电子邮箱（例如 colette@atelier-floreal.art）。"
        : "Enter a valid collector email address (e.g. colette@atelier-floreal.art).";
    }
    if (!PATRON_PASS_RE.test(patronPass.trim())) {
      next.patronPass = isZh
        ? "藏家通行证号须以 FLR- 开头并包含至少 4 位字符（如 FLR-1898-058）。"
        : "Patron pass ID must start with FLR- followed by at least 4 characters (e.g. FLR-1898-058).";
    }
    if (passphrase.trim().length < 6) {
      next.passphrase = isZh
        ? "请输入至少 6 位沙龙密语以启封私人档案。"
        : "Enter your salon passphrase (at least 6 characters) to unlock your folio.";
    }
    return next;
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateSalonForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSignedIn(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 360);
  };

  const fillDemoCredentials = () => {
    setEmail("colette@atelier-floreal.art");
    setPatronPass("FLR-1898-058");
    setPassphrase("floreal-iris-1898");
    setErrors({});
  };

  const savePreferences = () => {
    setPrefsSaved(true);
    window.setTimeout(() => setPrefsSaved(false), 1800);
  };

  const paperLabel =
    paperStock === "ivory-300"
      ? isZh
        ? "300g 暖象牙羊皮棉纸"
        : "300g Ivory Rag Vellum"
      : paperStock === "cotton-250"
        ? isZh
          ? "250g 温润莱茵纯棉纸"
          : "250g Rives Warm Cotton"
        : isZh
          ? "280g 午夜温室深墨纸"
          : "280g Nocturne Conservatory Rag";

  const gildingLabel =
    gildingStyle === "burnished-leaf"
      ? isZh
        ? "24K 手工磨光金箔"
        : "24K Burnished Gold Leaf"
      : gildingStyle === "brass-dust"
        ? isZh
          ? "古铜微尘扫金"
          : "Muted Antique Brass Dust"
        : isZh
          ? "纯矿石油墨不烫金"
          : "Pure Mineral Ink (Un-gilded)";

  return (
    <div className="nvu-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <NvuBotanicalEmblem className="h-9 w-9 shrink-0 text-[var(--nvu-ink)]" />
            <div className="min-w-0">
              <div className="nvu-engraved text-[10px] font-semibold text-[var(--nvu-ochre-text)]">
                {isZh ? "ATELIER FLORÉAL · 藏家沙龙账户" : "ATELIER FLORÉAL · PATRON SALON"}
              </div>
              <h1 className="nvu-display mt-0.5 text-2xl font-semibold text-[var(--nvu-ink)] sm:text-3xl">
                {isZh
                  ? "藏家席位核验与印艺偏好设定"
                  : "Collector Salon Access & Atelier Preferences"}
              </h1>
            </div>
          </div>

          <NvuBadge tone={signedIn ? "sage" : "ochre"}>
            <NvuIcon icon={signedIn ? ShieldCheck : KeyRound} size="xs" />
            <span>
              {signedIn
                ? isZh
                  ? "沙龙席位已核验 · 尊享藏家"
                  : "VERIFIED PATRON · SALON IV"
                : isZh
                  ? "访客鉴赏态"
                  : "GUEST VIEWING"}
            </span>
          </NvuBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Patron Sign-In Card with Full Accessible Validation */}
          <div className="min-w-0 lg:col-span-5">
            <NvuWhiplashFrame
              variant="arch"
              accent="terracotta"
              eyebrow={isZh ? "藏家名册登入 · PATRON ENTRY" : "PATRON LEDGER SIGN-IN"}
              footerNote={
                isZh ? "支持示例凭证一键填入与无障碍校验" : "LIVE VALIDATION · DEMO PASS READY"
              }
            >
              {signedIn ? (
                <div className="space-y-4">
                  <div
                    style={{
                      backgroundColor: "var(--nvu-sage-soft)",
                      borderColor: "var(--nvu-sage)",
                    }}
                    className="rounded-[14px] border p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[var(--nvu-sage-text)]">
                      <NvuIcon icon={UserCheck} size="sm" />
                      <span>
                        {isZh ? "欢迎回到花韵版画馆沙龙" : "Welcome Back to Atelier Floréal"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--nvu-ink-secondary)]">
                      {isZh
                        ? `${patronName}（${patronPass}）已成功启封个人版次档案，当前有 2 幅限量石版画正在阴干签号。`
                        : `${patronName} (${patronPass}) is verified. Two numbered lithographs are currently curing for signature.`}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--nvu-ink-muted)]">
                        {isZh ? "登记邮箱" : "Registered Email"}
                      </span>
                      <span className="nvu-mono truncate text-[var(--nvu-ink)]">{email}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--nvu-ink-muted)]">
                        {isZh ? "藏家通行证" : "Patron Pass"}
                      </span>
                      <span className="nvu-mono text-[var(--nvu-ochre-text)]">{patronPass}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <NvuButton
                      variant="vellum"
                      size="sm"
                      onClick={() => {
                        setSignedIn(false);
                        setPassphrase("");
                      }}
                    >
                      <span>{isZh ? "切换藏家账号" : "Sign Out of Salon"}</span>
                    </NvuButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSignIn} noValidate className="space-y-4">
                  <p className="text-xs leading-relaxed text-[var(--nvu-ink-secondary)]">
                    {isZh
                      ? "输入您的花韵藏家邮箱、通行证编号与沙龙密语以检视已购限量版次与定制纸张档案。"
                      : "Sign in with your patron email, FLR pass code, and salon passphrase to manage reserved editions and custom rag stock."}
                  </p>

                  <NvuInput
                    type="email"
                    label={isZh ? "藏家电子邮箱" : "COLLECTOR EMAIL"}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    error={errors.email}
                    placeholder="colette@atelier-floreal.art"
                  />

                  <NvuInput
                    label={isZh ? "藏家通行证号 (FLR-*)" : "PATRON PASS ID (FLR-*)"}
                    mono
                    value={patronPass}
                    onChange={(e) => {
                      setPatronPass(e.target.value);
                      if (errors.patronPass) {
                        setErrors((prev) => ({ ...prev, patronPass: undefined }));
                      }
                    }}
                    error={errors.patronPass}
                    hint={isZh ? "格式示例：FLR-1898-058" : "Example format: FLR-1898-058"}
                  />

                  <NvuInput
                    type="password"
                    label={isZh ? "沙龙密语" : "SALON PASSPHRASE"}
                    value={passphrase}
                    onChange={(e) => {
                      setPassphrase(e.target.value);
                      if (errors.passphrase) {
                        setErrors((prev) => ({ ...prev, passphrase: undefined }));
                      }
                    }}
                    error={errors.passphrase}
                    placeholder={isZh ? "至少 6 位字符" : "At least 6 characters"}
                  />

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <NvuButton type="submit" variant="sage" loading={submitting}>
                      <NvuIcon icon={Stamp} size="xs" />
                      <span>
                        {submitting
                          ? isZh
                            ? "核验通行证中…"
                            : "Verifying Pass..."
                          : isZh
                            ? "启封藏家档案"
                            : "Enter Patron Salon"}
                      </span>
                    </NvuButton>
                    <NvuButton type="button" variant="vellum" onClick={fillDemoCredentials}>
                      <NvuIcon icon={Sparkles} size="xs" />
                      <span>{isZh ? "填入示例凭证" : "Fill Demo Pass"}</span>
                    </NvuButton>
                  </div>
                </form>
              )}
            </NvuWhiplashFrame>
          </div>

          {/* Right Column: Paper Stock, Gilding & Exhibition Newsletter Preferences */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <NvuWhiplashFrame
              variant="cartouche"
              accent="sage"
              eyebrow={isZh ? "手工纸张、金箔与展讯偏好" : "PAPER STOCK, GILDING & FOLIO DISPATCH"}
            >
              <div className="space-y-6">
                {/* Paper Stock Selector */}
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--nvu-ink)]">
                    <NvuIcon icon={ScrollText} size="xs" className="text-[var(--nvu-ochre-text)]" />
                    <span>{isZh ? "定制版画手工纸基" : "Preferred Lithograph Paper Stock"}</span>
                  </div>
                  <NvuTabs
                    ariaLabel={isZh ? "选择纸张克重" : "Select paper stock"}
                    value={paperStock}
                    onChange={setPaperStock}
                    options={[
                      { value: "ivory-300", label: isZh ? "300g 暖象牙羊皮" : "300g Ivory Rag" },
                      { value: "cotton-250", label: isZh ? "250g 莱茵棉纸" : "250g Warm Cotton" },
                      {
                        value: "conservatory-280",
                        label: isZh ? "280g 午夜温室纸" : "280g Nocturne Rag",
                      },
                    ]}
                  />
                </div>

                {/* Gilding Craft Selector */}
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--nvu-ink)]">
                    <NvuIcon icon={Sparkles} size="xs" className="text-[var(--nvu-ochre-text)]" />
                    <span>{isZh ? "拱框烫金修饰工艺" : "Arch Frame Gilding Finish"}</span>
                  </div>
                  <NvuTabs
                    ariaLabel={isZh ? "选择烫金工艺" : "Select gilding finish"}
                    value={gildingStyle}
                    onChange={setGildingStyle}
                    options={[
                      { value: "burnished-leaf", label: isZh ? "24K 磨光金箔" : "24K Gold Leaf" },
                      { value: "brass-dust", label: isZh ? "古铜扫金" : "Brass Dust" },
                      { value: "pure-ink", label: isZh ? "纯矿墨不烫金" : "Pure Ink" },
                    ]}
                  />
                </div>

                <NvuWhiplashDivider
                  label={isZh ? "展览函件与沙龙邀约" : "EXHIBITION FOLIO & DISPATCH"}
                />

                {/* Toggles */}
                <div className="space-y-4">
                  <NvuToggle
                    checked={seasonalFolio}
                    onChange={setSeasonalFolio}
                    label={isZh ? "四季植物版画季刊画册" : "Seasonal Exhibition Folio Newsletter"}
                    description={
                      isZh
                        ? "每季初寄送限量凸版折页展讯与新刻石版母版高清图录。"
                        : "Receive quarterly letterpress announcements and freshly pulled botanical catalogs."
                    }
                  />
                  <NvuToggle
                    checked={privateViewings}
                    onChange={setPrivateViewings}
                    label={
                      isZh
                        ? "巴黎奥德翁街私人沙龙预展邀约"
                        : "Private Rue de l’Odéon Salon Previews"
                    }
                    description={
                      isZh
                        ? "在新展揭幕前 48 小时享有藏家专场导览与优先选号权。"
                        : "Priority 48-hour collector preview invitations before public gallery opening."
                    }
                  />
                  <NvuToggle
                    checked={trialProofAlerts}
                    onChange={setTrialProofAlerts}
                    label={
                      isZh
                        ? "孤本试印校样（Trial Proof）释出提醒"
                        : "First-State Trial Proof Alerts"
                    }
                    description={
                      isZh
                        ? "当版画师签发极少数试印异色版（< 15 张）时第一时间通知。"
                        : "Immediate dispatch whenever a small-run artist trial proof (< 15 sheets) enters the vault."
                    }
                  />
                </div>

                {/* Live Ex Libris Collector Card Preview */}
                <div
                  style={{
                    backgroundColor: "var(--nvu-bg-surface)",
                    borderColor: "var(--nvu-rule-strong)",
                  }}
                  className="rounded-[14px] border p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--nvu-ochre-text)]">
                      <NvuIcon icon={Flower2} size="xs" />
                      <span className="nvu-engraved">EX LIBRIS · COLLECTOR SPEC</span>
                    </span>
                    <NvuBadge tone={seasonalFolio ? "sage" : "vellum"}>
                      <NvuIcon icon={Mail} size="xs" />
                      <span>
                        {seasonalFolio
                          ? isZh
                            ? "季刊已订阅"
                            : "FOLIO ACTIVE"
                          : isZh
                            ? "季刊已暂停"
                            : "FOLIO PAUSED"}
                      </span>
                    </NvuBadge>
                  </div>
                  <div className="nvu-display mt-2 text-xl font-semibold text-[var(--nvu-ink)]">
                    {patronName}
                  </div>
                  <div className="nvu-mono mt-1 text-[11px] text-[var(--nvu-ink-secondary)]">
                    {paperLabel} · {gildingLabel}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[var(--nvu-ink-muted)]">
                    {prefsSaved
                      ? isZh
                        ? "✓ 已将您的纸张与展讯设定写入花韵名册。"
                        : "✓ Preferences sealed into the Atelier Floréal patron ledger."
                      : isZh
                        ? "设定变更将同步应用于后续版画装裱与季刊寄送。"
                        : "Applies to future framed lithograph editions and quarterly dispatches."}
                  </span>
                  <NvuButton variant="ochre" onClick={savePreferences}>
                    <NvuIcon icon={prefsSaved ? Check : Stamp} size="xs" />
                    <span>
                      {prefsSaved
                        ? isZh
                          ? "已签章保存"
                          : "Sealed & Saved"
                        : isZh
                          ? "保存工坊设定"
                          : "Seal Preferences"}
                    </span>
                  </NvuButton>
                </div>
              </div>
            </NvuWhiplashFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
