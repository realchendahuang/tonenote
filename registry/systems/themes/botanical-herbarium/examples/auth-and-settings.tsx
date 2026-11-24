import { CheckCircle2, KeyRound, ShieldCheck, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  HrbAccessionStamp,
  HrbBadge,
  HrbButton,
  HrbCrestMark,
  HrbFolioFrame,
  HrbIcon,
  HrbInput,
  HrbSwitch,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function BotanicalHerbariumAuthSettings({ locale = "zh" }: { locale?: AuthLocale }) {
  const isZh = locale === "zh";
  const [badgeCode, setBadgeCode] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<{
    badge?: string;
    email?: string;
    passphrase?: string;
  }>({});
  const [verified, setVerified] = React.useState(false);

  const [vellumGrid, setVellumGrid] = React.useState(true);
  const [linenMount, setLinenMount] = React.useState(true);
  const [italicBinomial, setItalicBinomial] = React.useState(true);
  const [humidityGuard, setHumidityGuard] = React.useState(true);
  const [cabinetZone, setCabinetZone] = React.useState<"temperate" | "alpine" | "conservatory">(
    "temperate"
  );

  const fillDemo = () => {
    setBadgeCode("ARH-1784-09");
    setEmail("e.lindqvist@alderney-herbarium.org");
    setPassphrase("Linnaeus-Vellum-1792");
    setErrors({});
    setVerified(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: { badge?: string; email?: string; passphrase?: string } = {};
    if (!/^ARH-\d{4}-\d{2}$/i.test(badgeCode.trim())) {
      next.badge = isZh
        ? "策展人编号须符合 ARH-1784-09 格式。"
        : "Curator badge must follow the ARH-1784-09 pattern.";
    }
    if (!email.includes("@") || !email.includes(".")) {
      next.email = isZh
        ? "请填写有效的植物标本馆机构邮箱。"
        : "Enter a valid herbarium institutional email address.";
    }
    if (passphrase.trim().length < 8) {
      next.passphrase = isZh
        ? "密库口令不少于 8 位字符。"
        : "Conservatory vault passphrase must be at least 8 characters.";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setVerified(true);
    }
  };

  return (
    <div
      className={`hrb-root min-h-full w-full overflow-x-hidden ${vellumGrid ? "hrb-vellum-grain" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Curator Pass Authentication */}
          <HrbFolioFrame
            accession="CURATOR ARCHIVAL PASS"
            family="VAULT VERIFICATION"
            title={isZh ? "奥尔德尼标本密库身份核验" : "Alderney Herbarium Vault Pass"}
            binomial="Conservatio & Taxonomia · ARH-1784"
            tone="elevated"
            scaleTicks
            className="lg:col-span-6"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hrb-border)] pb-4">
              <div className="flex items-center gap-3">
                <HrbCrestMark className="h-9 w-9 shrink-0" />
                <div className="min-w-0">
                  <div className="hrb-mono text-[10px] font-semibold text-[var(--hrb-moss-text)] uppercase">
                    READING ROOM ACCESS
                  </div>
                  <div className="text-xs text-[var(--hrb-ink-secondary)]">
                    {isZh
                      ? "仅限授权植物分类学者调阅 18 世纪模式标本原叶。"
                      : "Authorized taxonomists may inspect 18th-century holotype folios."}
                  </div>
                </div>
              </div>
              <HrbButton variant="vellum" size="sm" onClick={fillDemo}>
                <HrbIcon icon={KeyRound} size="xs" />
                <span>{isZh ? "填入示范凭证" : "Fill Demo Pass"}</span>
              </HrbButton>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <HrbInput
                label={isZh ? "策展人档案编号" : "Curator Accession Badge"}
                prefix="ID"
                placeholder="ARH-1784-09"
                value={badgeCode}
                onChange={(e) => {
                  setBadgeCode(e.target.value);
                  setVerified(false);
                }}
                error={errors.badge}
                hint={isZh ? "格式：ARH-年份-两位席号" : "Format: ARH-YYYY-NN"}
              />
              <HrbInput
                label={isZh ? "机构研究邮箱" : "Institutional Email"}
                type="email"
                prefix="MAIL"
                placeholder="curator@alderney-herbarium.org"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setVerified(false);
                }}
                error={errors.email}
              />
              <HrbInput
                label={isZh ? "标本柜密库口令" : "Cabinet Vault Passphrase"}
                type="password"
                prefix="KEY"
                placeholder="••••••••••••"
                value={passphrase}
                onChange={(e) => {
                  setPassphrase(e.target.value);
                  setVerified(false);
                }}
                error={errors.passphrase}
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <HrbButton type="submit" variant="moss">
                  <HrbIcon icon={ShieldCheck} size="sm" />
                  <span>{isZh ? "核验并开启阅览席" : "Verify & Enter Vault"}</span>
                </HrbButton>
                <HrbButton
                  variant="rosehip"
                  onClick={() => {
                    setBadgeCode("INVALID");
                    setEmail("bad-email");
                    setPassphrase("123");
                    setVerified(false);
                  }}
                >
                  {isZh ? "触发校验告警" : "Test Alert State"}
                </HrbButton>
              </div>

              {verified && (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--hrb-bg-moss)",
                    borderColor: "var(--hrb-moss)",
                  }}
                  className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[2px] border p-3.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <HrbIcon
                      icon={CheckCircle2}
                      size="md"
                      className="text-[var(--hrb-moss-text)]"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[var(--hrb-moss-text)]">
                        {isZh ? "策展人身份已核验通过" : "Curator Credentials Verified"}
                      </div>
                      <div className="hrb-mono text-[10.5px] text-[var(--hrb-ink-secondary)]">
                        {badgeCode.toUpperCase()} · {cabinetZone.toUpperCase()} WING
                      </div>
                    </div>
                  </div>
                  <HrbAccessionStamp code="GRANTED" serial="VAULT OK" tone="moss" />
                </div>
              )}
            </form>
          </HrbFolioFrame>

          {/* Conservatory Cabinet & Typography Preferences */}
          <HrbFolioFrame
            accession="CONSERVATORY PREFERENCES"
            family="ARCHIVE CALIBRATION"
            title={isZh ? "标本柜环境与排版偏好设定" : "Cabinet & Folio Typography Settings"}
            tone="surface"
            className="lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--hrb-ink)]">
                  <HrbIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "默认阅览展翼" : "Default Herbarium Wing"}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "temperate", zh: "温带林木馆", en: "Temperate Flora" },
                      { id: "alpine", zh: "高山苔藓馆", en: "Alpine Mosses" },
                      { id: "conservatory", zh: "暗房恒湿柜", en: "Dark Conservatory" },
                    ] as const
                  ).map((wing) => (
                    <HrbButton
                      key={wing.id}
                      size="sm"
                      variant={cabinetZone === wing.id ? "moss" : "vellum"}
                      onClick={() => setCabinetZone(wing.id)}
                    >
                      {isZh ? wing.zh : wing.en}
                    </HrbButton>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t border-[var(--hrb-border)] pt-4">
                <HrbSwitch
                  checked={vellumGrid}
                  onChange={setVellumGrid}
                  label={isZh ? "启用棉质羊皮纸经纬底格" : "Enable Laid Cotton Vellum Grid"}
                  description={
                    isZh
                      ? "在馆藏背景叠加 40px 低饱和制版细纹，增强纸本触感。"
                      : "Renders delicate 40px archival laid-paper guidelines across canvases."
                  }
                />
                <HrbSwitch
                  checked={linenMount}
                  onChange={setLinenMount}
                  label={isZh ? "默认显示亚麻装裱胶条" : "Show Gummed Linen Mounting Strips"}
                  description={
                    isZh
                      ? "在所有纯 SVG 植物铜版画茎干处保留经典博物馆固定胶带。"
                      : "Displays traditional herbarium linen mounting tape over specimen stems."
                  }
                />
                <HrbSwitch
                  checked={italicBinomial}
                  onChange={setItalicBinomial}
                  label={isZh ? "强制拉丁双名法斜体排印" : "Enforce Italic Latin Binomials"}
                  description={
                    isZh
                      ? "中文俗名保持端正，拉丁属种名自动采用 EB Garamond 斜体。"
                      : "Keeps CJK names upright while formatting Latin taxa in italic EB Garamond."
                  }
                />
                <HrbSwitch
                  checked={humidityGuard}
                  onChange={setHumidityGuard}
                  label={isZh ? "恒湿标本柜（45% RH）提醒" : "Cabinet Humidity Guard (45% RH)"}
                  description={
                    isZh
                      ? "当脆弱模式标本调阅超时，自动以干玫瑰果赭红提示归柜。"
                      : "Alerts curators in rosehip ochre when fragile holotype inspection exceeds limit."
                  }
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--hrb-bg-elevated)",
                  borderColor: "var(--hrb-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[2px] border p-3.5"
              >
                <div className="min-w-0">
                  <div className="hrb-mono text-[10px] font-semibold text-[var(--hrb-ink-muted)] uppercase">
                    LIVE TYPOGRAPHY PREVIEW
                  </div>
                  <div
                    className={`hrb-serif mt-0.5 text-base text-[var(--hrb-ink)] ${italicBinomial ? "italic" : ""}`}
                  >
                    Polypodium vulgare L. · {cabinetZone.toUpperCase()}
                  </div>
                </div>
                <HrbBadge tone={linenMount ? "moss" : "ochre"}>
                  {humidityGuard ? "45% RH · SAFE" : "OPEN DESK"}
                </HrbBadge>
              </div>
            </div>
          </HrbFolioFrame>
        </div>
      </div>
    </div>
  );
}
