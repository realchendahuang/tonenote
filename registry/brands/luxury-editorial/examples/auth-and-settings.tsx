import * as React from "react";
import { Check, KeyRound, Mail, ShieldCheck } from "lucide-react";
import {
  LuxuryButton,
  LuxuryCrestMark,
  LuxuryDoubleRule,
  LuxuryIcon,
  LuxuryRuleToggle,
  LuxurySegmentedRail,
  LuxurySmallCapsTag,
} from "../primitives";

type AuthLocale = "zh" | "en";
type EditionTier = "collector" | "broadsheet" | "digital";

export default function LuxuryEditorialAuthSettings({
  locale = "zh",
}: {
  locale?: AuthLocale;
}) {
  const isZh = locale === "zh";

  // Private Patron Auth State
  const [memberEmail, setMemberEmail] = React.useState("clara.moretti@maisonfolio.org");
  const [folioCode, setFolioCode] = React.useState("MF-XLII-0108");
  const [signedIn, setSignedIn] = React.useState(false);

  // Print Edition Subscription Settings
  const [tier, setTier] = React.useState<EditionTier>("collector");
  const [linenSlipcase, setLinenSlipcase] = React.useState(true);
  const [numberedColophon, setNumberedColophon] = React.useState(true);
  const [bilingualInsert, setBilingualInsert] = React.useState(true);
  const [salonInvites, setSalonInvites] = React.useState(false);

  const TIERS: Record<
    EditionTier,
    {
      name: { zh: string; en: string };
      price: string;
      stock: { zh: string; en: string };
      desc: { zh: string; en: string };
    }
  > = {
    collector: {
      name: { zh: "典藏亚麻精装辑", en: "Collector Linen Hardcover" },
      price: "€160 / yr",
      stock: { zh: "220gsm 无酸纯棉纸 · 麻线锁装", en: "220gsm Acid-Free Cotton · Smyth-Sewn" },
      desc: {
        zh: "全年四辑手工编号精装本，附赠布面书盒与私人沙龙预展入场礼遇。",
        en: "Four numbered hardcover issues yearly with linen slipcase and private salon previews.",
      },
    },
    broadsheet: {
      name: { zh: "大开本纸质季刊", en: "Quarterly Print Broadsheet" },
      price: "€110 / yr",
      stock: { zh: "160gsm 暖象牙艺术纸 · 平摊装帧", en: "160gsm Warm Ivory Uncoated · Lay-Flat" },
      desc: {
        zh: "全年四辑无涂布纸质大开本直邮，保留完整原尺寸铜版图页与双语别册。",
        en: "Four seasonal print broadsheets dispatched worldwide with full-scale engraving spreads.",
      },
    },
    digital: {
      name: { zh: "档案馆数字通票", en: "Digital Reading Room Pass" },
      price: "€64 / yr",
      stock: { zh: "全 42 辑高分辨率图版与边注档案", en: "Full 42-Issue Digital Folio & Footnotes" },
      desc: {
        zh: "即时查阅创刊以来全部长篇特稿、双栏阅读模式与馆藏图版出处检索。",
        en: "Complete access to every monograph, two-column reading room, and provenance index.",
      },
    },
  };

  const activeTier = TIERS[tier];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignedIn(true);
  };

  return (
    <div className="lux-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8 sm:py-16">
        {/* Masthead */}
        <header className="mb-12">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="lux-smallcaps text-[var(--lux-gold-text)]">
              {isZh ? "MAISON FOLIO · 私人赞助人与印制室" : "MAISON FOLIO · PATRON SALON & PRINT DESK"}
            </span>
            <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
              EDITION XLII · DISPATCH REGISTRY
            </span>
          </div>
          <LuxuryDoubleRule variant="classic" className="mb-6" />
          <h1 className="lux-serif text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.08] font-normal text-[var(--lux-ink)]">
            {isZh ? "私人沙龙会员与纸质特刊订阅" : "Private Patron Access & Print Edition Settings"}
          </h1>
          <p className="lux-serif-italic mt-2 text-base text-[var(--lux-ink-muted)]">
            {isZh
              ? "验证您的会员编号，并定制每一辑限量纸质画册的纸张、装帧与寄送偏好。"
              : "Verify your patron folio pass and configure paper stock, binding, and seasonal dispatch preferences."}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT: Private Patron Salon Sign-In */}
          <section className="min-w-0 lg:col-span-5">
            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                backgroundColor: "var(--lux-bg-elevated)",
              }}
              className="border p-6 sm:p-8"
            >
              <LuxuryDoubleRule variant="gold" className="mb-6" />

              <div className="mb-6 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <LuxuryCrestMark className="h-6 w-6" />
                  <div>
                    <div className="lux-smallcaps text-[10px] text-[var(--lux-gold-text)]">
                      {isZh ? "私人会员验证" : "PATRON VERIFICATION"}
                    </div>
                    <h2 className="lux-serif text-xl font-normal text-[var(--lux-ink)]">
                      {isZh ? "步入阅览室" : "Enter the Salon"}
                    </h2>
                  </div>
                </div>
                <LuxurySmallCapsTag tone={signedIn ? "bordeaux" : "muted"}>
                  {signedIn ? (isZh ? "已核验" : "VERIFIED") : isZh ? "待验证" : "GUEST"}
                </LuxurySmallCapsTag>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="lux-patron-email"
                    className="lux-smallcaps mb-2 block text-[10px] text-[var(--lux-ink-muted)]"
                  >
                    {isZh ? "会员登记邮箱" : "REGISTERED EMAIL"}
                  </label>
                  <div
                    style={{ borderColor: "var(--lux-rule)" }}
                    className="flex items-center gap-2.5 border-b pb-2.5"
                  >
                    <LuxuryIcon icon={Mail} size="xs" className="text-[var(--lux-ink-muted)]" />
                    <input
                      id="lux-patron-email"
                      type="email"
                      value={memberEmail}
                      onChange={(e) => {
                        setMemberEmail(e.target.value);
                        setSignedIn(false);
                      }}
                      className="w-full min-w-0 bg-transparent text-sm text-[var(--lux-ink)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lux-folio-code"
                    className="lux-smallcaps mb-2 block text-[10px] text-[var(--lux-ink-muted)]"
                  >
                    {isZh ? "藏书票会员编号" : "EX-LIBRIS FOLIO NUMBER"}
                  </label>
                  <div
                    style={{ borderColor: "var(--lux-rule)" }}
                    className="flex items-center gap-2.5 border-b pb-2.5"
                  >
                    <LuxuryIcon icon={KeyRound} size="xs" className="text-[var(--lux-ink-muted)]" />
                    <input
                      id="lux-folio-code"
                      type="text"
                      value={folioCode}
                      onChange={(e) => {
                        setFolioCode(e.target.value);
                        setSignedIn(false);
                      }}
                      className="lux-mono w-full min-w-0 bg-transparent text-sm text-[var(--lux-ink)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <LuxuryButton type="submit" variant="obsidian" className="w-full">
                    <LuxuryIcon icon={signedIn ? Check : ShieldCheck} size="xs" />
                    <span>
                      {signedIn
                        ? isZh
                          ? "会员凭证已激活"
                          : "Patron Credentials Active"
                        : isZh
                          ? "核验会员通行证"
                          : "Verify Patron Pass"}
                    </span>
                  </LuxuryButton>
                </div>
              </form>

              {signedIn ? (
                <div
                  style={{
                    borderColor: "var(--lux-gold)",
                    backgroundColor: "var(--lux-bg-surface)",
                  }}
                  className="lux-velvet-fade mt-6 border-l-2 p-4"
                >
                  <div className="lux-smallcaps text-[10px] text-[var(--lux-bordeaux-text)]">
                    {isZh ? "欢迎归来" : "WELCOME BACK"}
                  </div>
                  <p className="lux-serif-italic mt-1 text-sm text-[var(--lux-ink)]">
                    {isZh
                      ? `编号 ${folioCode} 已关联至米兰与上海阅览室权限，可随时调阅全部 42 辑典藏版。`
                      : `Pass ${folioCode} unlocked for Milan & Shanghai reading rooms across all 42 archival volumes.`}
                  </p>
                </div>
              ) : (
                <p className="lux-serif-italic mt-6 text-xs leading-relaxed text-[var(--lux-ink-muted)]">
                  {isZh
                    ? "提示：点击上方按钮即可模拟私人赞助人通行证核验，无需真实账户。"
                    : "Note: Submit the form to preview verified patron status with clean-room demo credentials."}
                </p>
              )}
            </div>
          </section>

          {/* RIGHT: Print Edition Subscription & Live Colophon Certificate */}
          <section className="min-w-0 space-y-8 lg:col-span-7">
            {/* Edition Tier Selector */}
            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                backgroundColor: "var(--lux-bg-elevated)",
              }}
              className="border p-6 sm:p-7"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="lux-smallcaps text-[10px] text-[var(--lux-gold-text)]">
                    {isZh ? "纸质版本规格" : "PRINT EDITION TIER"}
                  </span>
                  <h2 className="lux-serif mt-0.5 text-2xl font-normal text-[var(--lux-ink)]">
                    {isZh ? activeTier.name.zh : activeTier.name.en}
                  </h2>
                </div>
                <span className="lux-mono text-sm text-[var(--lux-bordeaux-text)]">
                  {activeTier.price}
                </span>
              </div>

              <LuxurySegmentedRail
                value={tier}
                onChange={(v) => setTier(v)}
                options={[
                  { value: "collector", numeral: "I.", label: isZh ? "典藏精装" : "Collector" },
                  { value: "broadsheet", numeral: "II.", label: isZh ? "大开本季刊" : "Broadsheet" },
                  { value: "digital", numeral: "III.", label: isZh ? "数字阅览室" : "Digital" },
                ]}
              />

              <p className="mt-5 text-sm leading-[1.8] text-[var(--lux-ink-secondary)]">
                {isZh ? activeTier.desc.zh : activeTier.desc.en}
              </p>

              {/* Archival Packaging & Dispatch Toggles */}
              <div
                style={{ borderColor: "var(--lux-rule-faint)" }}
                className="mt-6 divide-y border-t"
              >
                {[
                  {
                    label: isZh ? "手工亚麻布面书盒" : "Archival Linen Slipcase",
                    sub: isZh ? "每辑配以定制保护套盒寄送" : "Protective woven slipcase for every issue",
                    checked: linenSlipcase,
                    set: setLinenSlipcase,
                  },
                  {
                    label: isZh ? "手写版次编号藏书票" : "Hand-Numbered Colophon Stamp",
                    sub: isZh ? "扉页加盖限量编号与个人姓名缩写" : "Numbered edition seal with patron initials",
                    checked: numberedColophon,
                    set: setNumberedColophon,
                  },
                  {
                    label: isZh ? "附赠中英双语注释别册" : "Bilingual Supplement Booklet",
                    sub: isZh ? "随刊夹附完整双语脚注与建筑测绘表" : "Sewn translation pamphlet with architectural tables",
                    checked: bilingualInsert,
                    set: setBilingualInsert,
                  },
                  {
                    label: isZh ? "接收季度私人沙龙纸质请柬" : "Printed Salon Invitation Cards",
                    sub: isZh ? "米兰、巴黎与上海线下预展邀请函" : "Letterpress RSVP cards for Milan, Paris & Shanghai",
                    checked: salonInvites,
                    set: setSalonInvites,
                  },
                ].map((pref) => (
                  <div
                    key={pref.label}
                    style={{ borderColor: "var(--lux-rule-faint)" }}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--lux-ink)]">{pref.label}</div>
                      <div className="lux-serif-italic text-xs text-[var(--lux-ink-muted)]">
                        {pref.sub}
                      </div>
                    </div>
                    <LuxuryRuleToggle
                      checked={pref.checked}
                      onChange={pref.set}
                      ariaLabel={pref.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Live Colophon Subscription Certificate */}
            <div
              style={{
                borderColor: "var(--lux-rule)",
                backgroundColor: "var(--lux-bg-surface)",
              }}
              className="border p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="lux-smallcaps text-[10px] text-[var(--lux-gold-text)]">
                  {isZh ? "实时藏书票与印制清单" : "LIVE COLOPHON SUBSCRIPTION CERTIFICATE"}
                </span>
                <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
                  {folioCode || "MF-UNASSIGNED"}
                </span>
              </div>

              <div
                style={{ borderColor: "var(--lux-rule-subtle)" }}
                className="grid grid-cols-1 gap-4 border-t border-b py-4 text-xs sm:grid-cols-2"
              >
                <div className="min-w-0">
                  <div className="lux-smallcaps text-[9px] text-[var(--lux-ink-muted)]">
                    {isZh ? "订阅版本" : "EDITION"}
                  </div>
                  <div className="lux-serif mt-0.5 text-base text-[var(--lux-ink)]">
                    {isZh ? activeTier.name.zh : activeTier.name.en}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="lux-smallcaps text-[9px] text-[var(--lux-ink-muted)]">
                    {isZh ? "纸张规格" : "PAPER STOCK"}
                  </div>
                  <div className="mt-1 text-[var(--lux-ink-secondary)]">
                    {isZh ? activeTier.stock.zh : activeTier.stock.en}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {linenSlipcase ? (
                    <LuxurySmallCapsTag tone="gold">
                      {isZh ? "亚麻书盒" : "SLIPCASE"}
                    </LuxurySmallCapsTag>
                  ) : null}
                  {numberedColophon ? (
                    <LuxurySmallCapsTag tone="bordeaux">
                      {isZh ? "编号藏书票" : "NUMBERED"}
                    </LuxurySmallCapsTag>
                  ) : null}
                  {bilingualInsert ? (
                    <LuxurySmallCapsTag tone="muted">
                      {isZh ? "双语别册" : "BILINGUAL"}
                    </LuxurySmallCapsTag>
                  ) : null}
                  {salonInvites ? (
                    <LuxurySmallCapsTag tone="obsidian">
                      {isZh ? "沙龙请柬" : "SALON RSVP"}
                    </LuxurySmallCapsTag>
                  ) : null}
                </div>
                <span className="lux-mono text-xs text-[var(--lux-ink)]">
                  {activeTier.price}
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
