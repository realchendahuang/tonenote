import {
  BookOpen,
  Check,
  Lock,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  NrdBadge,
  NrdButton,
  NrdDivider,
  NrdEmblem,
  NrdIcon,
  NrdInput,
  NrdToggle,
  type NrdLocale,
} from "../primitives";

export default function NordicKinfolkAuthAndSettings({ locale = "zh" }: { locale?: NrdLocale }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("clara@fjordlinen.dk");
  const [folioCode, setFolioCode] = React.useState("FL-1408");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<{
    email?: string;
    folioCode?: string;
    passphrase?: string;
  }>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const [paperStock, setPaperStock] = React.useState<"oat" | "birch">("oat");
  const [cadence, setCadence] = React.useState<"seasonal" | "solstice">("seasonal");
  const [quietDigest, setQuietDigest] = React.useState(true);
  const [cottonWrap, setCottonWrap] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; folioCode?: string; passphrase?: string } = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = isZh
        ? "请输入有效的订阅邮箱地址。"
        : "Enter a valid subscriber email address.";
    }
    if (folioCode.trim() && !/^FL-\d{4}$/i.test(folioCode.trim())) {
      nextErrors.folioCode = isZh
        ? "藏书票编号格式需为 FL-1408。"
        : "Bookplate ID must follow the FL-1408 format.";
    }
    if (passphrase.length < 8) {
      nextErrors.passphrase = isZh
        ? "访问密语至少需要 8 位字符。"
        : "Passphrase must be at least 8 characters long.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 650);
  };

  const handleSavePrefs = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="nrd-root nrd-linen-weave min-h-full w-full overflow-x-hidden px-5 py-10 sm:px-10 sm:py-14">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Header */}
        <header
          style={{ borderColor: "var(--nrd-rule)" }}
          className="flex flex-col gap-4 border-b pb-7 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2.5">
              <NrdEmblem className="h-6 w-6 text-[var(--nrd-ink)]" />
              <span className="nrd-mono text-[11px] tracking-[0.18em] text-[var(--nrd-clay-text)] uppercase">
                {isZh ? "峡湾素舍 · 订阅档案与阅读设定" : "FJORD & LINEN · SUBSCRIBER FOLIO"}
              </span>
            </div>
            <h1 className="nrd-serif text-3xl leading-tight font-normal text-[var(--nrd-ink)] sm:text-4xl">
              {isZh ? "会员验证与纸本工艺偏好" : "Member Access & Print Craft Preferences"}
            </h1>
          </div>
          <NrdBadge tone={signedIn ? "sage" : "slate"}>
            <NrdIcon icon={signedIn ? ShieldCheck : Lock} size="xs" />
            <span>
              {signedIn
                ? isZh
                  ? "已验证订阅者"
                  : "VERIFIED READER"
                : isZh
                  ? "待核验藏书票"
                  : "AWAITING SIGN-IN"}
            </span>
          </NrdBadge>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Validated Subscriber Sign-In */}
          <section
            style={{
              backgroundColor: "var(--nrd-bg-elevated)",
              borderColor: "var(--nrd-rule)",
              borderRadius: "var(--nrd-radius-sm)",
            }}
            className="min-w-0 space-y-6 border p-6 sm:p-7 lg:col-span-6"
          >
            <div className="space-y-1">
              <div className="nrd-mono flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-[var(--nrd-slate-text)] uppercase">
                <NrdIcon icon={Mail} size="xs" />
                <span>{isZh ? "藏书票登录校验" : "BOOKPLATE SIGN-IN"}</span>
              </div>
              <h2 className="nrd-serif text-2xl font-normal text-[var(--nrd-ink)]">
                {isZh ? "开启数字归档与四季寄送管理" : "Access Your Archival Reading Room"}
              </h2>
            </div>

            {signedIn ? (
              <div
                style={{
                  backgroundColor: "var(--nrd-sage-soft)",
                  borderColor: "var(--nrd-sage)",
                  borderRadius: "var(--nrd-radius-sm)",
                }}
                className="space-y-4 border p-5"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--nrd-sage-text)]">
                  <NrdIcon icon={Check} size="sm" />
                  <span>
                    {isZh
                      ? "欢迎回到峡湾素舍阅读室。"
                      : "Welcome back to the Fjord & Linen reading room."}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--nrd-ink-secondary)]">
                  {isZh
                    ? `当前登录账号：${email} · 藏书票编号 ${folioCode.toUpperCase() || "FL-1408"}。第 14 期高清图版已解锁。`
                    : `Signed in as ${email} · Bookplate ${folioCode.toUpperCase() || "FL-1408"}. Issue 14 archival plates are unlocked.`}
                </p>
                <NrdButton
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSignedIn(false);
                    setPassphrase("");
                  }}
                >
                  {isZh ? "切换其他订阅账号" : "Switch Subscriber Account"}
                </NrdButton>
              </div>
            ) : (
              <form onSubmit={handleSignIn} noValidate className="space-y-4">
                <NrdInput
                  label={isZh ? "订阅邮箱" : "Subscriber Email"}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  error={errors.email}
                  placeholder="reader@fjordlinen.dk"
                />

                <NrdInput
                  label={isZh ? "纸本藏书票编号" : "Print Bookplate Code"}
                  value={folioCode}
                  onChange={(e) => {
                    setFolioCode(e.target.value);
                    if (errors.folioCode) setErrors((prev) => ({ ...prev, folioCode: undefined }));
                  }}
                  error={errors.folioCode}
                  hint={
                    isZh
                      ? "印于每册扉页左下角（如 FL-1408）"
                      : "Printed on the inside cover (e.g. FL-1408)"
                  }
                />

                <NrdInput
                  label={isZh ? "访问密语" : "Passphrase"}
                  type="password"
                  value={passphrase}
                  onChange={(e) => {
                    setPassphrase(e.target.value);
                    if (errors.passphrase)
                      setErrors((prev) => ({ ...prev, passphrase: undefined }));
                  }}
                  error={errors.passphrase}
                  placeholder={isZh ? "至少输入 8 位字符" : "Minimum 8 characters"}
                />

                <NrdButton type="submit" variant="primary" loading={submitting} className="w-full">
                  <span>
                    {submitting
                      ? isZh
                        ? "正在核验藏书票..."
                        : "Verifying Bookplate..."
                      : isZh
                        ? "进入阅读室"
                        : "Enter Reading Room"}
                  </span>
                </NrdButton>
              </form>
            )}

            <NrdDivider label={isZh ? "电子藏书票" : "EX LIBRIS"} />

            {/* Live Digital Bookplate Preview */}
            <div
              style={{
                backgroundColor: "var(--nrd-bg-surface)",
                borderColor: "var(--nrd-rule)",
                borderRadius: "var(--nrd-radius-sm)",
              }}
              className="space-y-3 border p-5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="nrd-mono tracking-[0.18em] text-[var(--nrd-clay-text)] uppercase">
                  EX LIBRIS · FJORD &amp; LINEN
                </span>
                <span className="nrd-mono text-[11px] text-[var(--nrd-ink-muted)]">
                  {folioCode.trim().toUpperCase() || "FL-1408"}
                </span>
              </div>
              <div className="nrd-serif text-2xl text-[var(--nrd-ink)]">
                {email.trim() || "reader@fjordlinen.dk"}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--nrd-ink-muted)]">
                <NrdBadge tone="neutral">
                  {paperStock === "oat"
                    ? isZh
                      ? "115g 燕麦原浆纸"
                      : "115gsm Oat Pulp"
                    : isZh
                      ? "130g 桦木棉纸"
                      : "130gsm Birch Rag"}
                </NrdBadge>
                <NrdBadge tone="sage">
                  {cadence === "seasonal"
                    ? isZh
                      ? "四季四册"
                      : "Quarterly 4×"
                    : isZh
                      ? "二至合集"
                      : "Solstice 2×"}
                </NrdBadge>
              </div>
            </div>
          </section>

          {/* Right: Print & Reading Preferences */}
          <section
            style={{
              backgroundColor: "var(--nrd-bg-elevated)",
              borderColor: "var(--nrd-rule)",
              borderRadius: "var(--nrd-radius-sm)",
            }}
            className="min-w-0 space-y-6 border p-6 sm:p-7 lg:col-span-6"
          >
            <div className="space-y-1">
              <div className="nrd-mono flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-[var(--nrd-clay-text)] uppercase">
                <NrdIcon icon={SlidersHorizontal} size="xs" />
                <span>{isZh ? "印制与寄送设定" : "EDITION & DISPATCH PREFS"}</span>
              </div>
              <h2 className="nrd-serif text-2xl font-normal text-[var(--nrd-ink)]">
                {isZh ? "定制您的纸本触感与阅读节律" : "Tailor Your Paper Stock & Quiet Rhythm"}
              </h2>
            </div>

            <div className="space-y-3">
              <div className="nrd-mono text-[11px] tracking-[0.14em] text-[var(--nrd-ink-secondary)] uppercase">
                {isZh ? "内页纸张工艺" : "PAPER STOCK"}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(
                  [
                    {
                      id: "oat",
                      title: isZh ? "暖燕麦无涂布纸" : "Warm Oat Uncoated",
                      desc: isZh
                        ? "115g 轻盈柔哑，适合晨光翻阅"
                        : "115gsm tactile matte for soft light",
                    },
                    {
                      id: "birch",
                      title: isZh ? "加厚桦木棉纸" : "Heavy Birch Cotton",
                      desc: isZh
                        ? "130g 挺括微纹，适合馆藏保存"
                        : "130gsm archival grain for shelf keeping",
                    },
                  ] as const
                ).map((opt) => {
                  const selected = paperStock === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaperStock(opt.id)}
                      style={{
                        backgroundColor: selected ? "var(--nrd-bg-surface)" : "transparent",
                        borderColor: selected ? "var(--nrd-clay)" : "var(--nrd-rule)",
                        borderRadius: "var(--nrd-radius-sm)",
                      }}
                      className="nrd-transition min-w-0 border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[var(--nrd-ink)]">
                          {opt.title}
                        </span>
                        {selected ? (
                          <NrdIcon icon={Check} size="xs" className="text-[var(--nrd-clay-text)]" />
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs text-[var(--nrd-ink-muted)]">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div className="nrd-mono text-[11px] tracking-[0.14em] text-[var(--nrd-ink-secondary)] uppercase">
                {isZh ? "寄送周期" : "DISPATCH CADENCE"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {(
                  [
                    {
                      id: "seasonal",
                      label: isZh ? "四季准时寄送（一年四册）" : "Four Seasons (Quarterly)",
                    },
                    {
                      id: "solstice",
                      label: isZh ? "冬夏二至典藏合集" : "Solstice Anthology (2×/yr)",
                    },
                  ] as const
                ).map((item) => {
                  const active = cadence === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCadence(item.id)}
                      style={{
                        backgroundColor: active ? "var(--nrd-slate)" : "transparent",
                        color: active ? "var(--nrd-on-slate)" : "var(--nrd-ink-secondary)",
                        borderColor: active ? "var(--nrd-slate)" : "var(--nrd-rule)",
                        borderRadius: "var(--nrd-radius-sm)",
                      }}
                      className="nrd-transition border px-3.5 py-2 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)]"
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ borderColor: "var(--nrd-rule-faint)" }} className="divide-y border-y">
              <NrdToggle
                checked={quietDigest}
                onChange={setQuietDigest}
                label={isZh ? "仅发节气书信" : "Equinox Letters Only"}
                description={
                  isZh
                    ? "关闭一切促销通知，仅在每季新刊付印前寄出一封编辑手记。"
                    : "Silence marketing alerts; receive only one editor's note per seasonal pressing."
                }
              />
              <NrdToggle
                checked={cottonWrap}
                onChange={setCottonWrap}
                label={isZh ? "无塑原棉纸封装" : "Plastic-Free Cotton Wrap"}
                description={
                  isZh
                    ? "以再生麻绳与牛皮纸封套寄出，附赠一枚植物压花书签。"
                    : "Wrapped in unbleached kraft paper and linen twine with a pressed botanical bookmark."
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2 text-xs text-[var(--nrd-sage-text)]">
                {savedNotice ? (
                  <>
                    <NrdIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "偏好已轻柔保存。" : "Preferences saved quietly."}</span>
                  </>
                ) : (
                  <span className="nrd-mono flex items-center gap-1.5 text-[11px] text-[var(--nrd-ink-muted)]">
                    <NrdIcon icon={BookOpen} size="xs" />
                    <span>
                      {isZh ? "随时可调整下期印制方案" : "Applies to next seasonal pressing"}
                    </span>
                  </span>
                )}
              </div>
              <NrdButton variant="clay" onClick={handleSavePrefs}>
                {isZh ? "保存阅读偏好" : "Save Preferences"}
              </NrdButton>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
