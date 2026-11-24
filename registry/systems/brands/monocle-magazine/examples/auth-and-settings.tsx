import { BookOpen, CheckCircle2, Globe, KeyRound, Mail, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  MeridianMasthead,
  MncAlert,
  MncBadge,
  MncButton,
  MncFolioRule,
  MncIcon,
  MncInput,
  MncSectionHeader,
  MncSwitch,
} from "../primitives";

type HomeBureau = "ZURICH" | "TOKYO" | "LISBON" | "SINGAPORE";
type FolioDensity = "compact" | "archival" | "spacious";

const MEMBERSHIP_ROWS = [
  {
    feature: {
      zh: "每月纸质印刷版（115g 瑞士档案纸）",
      en: "Monthly Print Edition (115gsm Archival Stock)",
    },
    digital: { zh: "仅数字档案版", en: "Digital Archive Only" },
    printPlus: { zh: "全球 10 期直邮（含特刊）", en: "10 Print Issues Worldwide" },
    patron: { zh: "航空优先直邮 + 精装年鉴", en: "Air Courier + Hardcover Annual" },
  },
  {
    feature: {
      zh: "Meridian Radio 24 无损广播与分章回放",
      en: "Meridian Radio 24 Lossless & Chapter Archive",
    },
    digital: { zh: "全频道实时收听", en: "Full 24/7 Live Access" },
    printPlus: { zh: "全频道 + 离线单集下载", en: "Live + Offline Episodes" },
    patron: { zh: "全频道 + 演播室圆桌直连", en: "Live + Studio Mailbag Priority" },
  },
  {
    feature: { zh: "驻外分社城市指南与沙龙入场券", en: "Bureau City Guides & Salon Passes" },
    digital: { zh: "电子版城市手册", en: "Digital City Guides" },
    printPlus: { zh: "每年 2 本实体口袋指南", en: "2 Pocket Print Guides / Yr" },
    patron: { zh: "四大分社沙龙与书店礼遇", en: "All 4 Bureau Salon Passes" },
  },
  {
    feature: { zh: "年度会费（透明定价）", en: "Annual Subscription" },
    digital: { zh: "CHF 95 / 年", en: "CHF 95 / yr" },
    printPlus: { zh: "CHF 175 / 年", en: "CHF 175 / yr" },
    patron: { zh: "CHF 290 / 年", en: "CHF 290 / yr" },
  },
];

export default function MonocleMagazineAuthAndSettings({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("clara.vogel@meridian-dispatch.example");
  const [voucher, setVoucher] = React.useState("MD-188-ZRH9");
  const [submitted, setSubmitted] = React.useState(false);
  const [verifying, setVerifying] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const [globalBriefAlert, setGlobalBriefAlert] = React.useState(true);
  const [urbanismDigest, setUrbanismDigest] = React.useState(true);
  const [bureauWire, setBureauWire] = React.useState(true);
  const [weekendPreview, setWeekendPreview] = React.useState(false);
  const [homeBureau, setHomeBureau] = React.useState<HomeBureau>("ZURICH");
  const [density, setDensity] = React.useState<FolioDensity>("archival");

  const emailError =
    submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? isZh
        ? "请输入有效的订户电子邮箱地址。"
        : "Enter a valid subscriber email address."
      : null;

  const voucherError =
    voucher.trim().length > 0 && !/^MD-\d{3}-[A-Z0-9]{4}$/.test(voucher.trim())
      ? isZh
        ? "纸刊凭证号须匹配 MD-188-ZRH9（MD + 3 位刊号 + 4 位分社码）。"
        : "Print voucher must follow MD-188-ZRH9 (MD + 3-digit issue + 4-char code)."
      : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setVerified(false);
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const validVoucher =
      voucher.trim().length === 0 || /^MD-\d{3}-[A-Z0-9]{4}$/.test(voucher.trim());
    if (!validEmail || !validVoucher) return;

    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 500);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--mnc-bg)",
        color: "var(--mnc-ink)",
        fontFamily: "var(--mnc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Compact Print Subscriber Header */}
        <header
          style={{ borderBottomColor: "var(--mnc-rule-heavy)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b-2 pb-4"
        >
          <div className="flex items-center gap-3">
            <MeridianMasthead compact />
            <div className="min-w-0">
              <div
                style={{ color: "var(--mnc-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.1em] uppercase"
              >
                {isZh
                  ? "MERIDIAN DISPATCH · 订户通行证与简报设置"
                  : "MERIDIAN DISPATCH · SUBSCRIBER PASS & BRIEFINGS"}
              </div>
              <h1 className="mnc-headline text-[22px] font-bold sm:text-[26px]">
                {isZh
                  ? "纸刊编号核验与全球分社推送偏好"
                  : "Print Edition Voucher & Bureau Delivery Preferences"}
              </h1>
            </div>
          </div>

          <MncBadge tone="ochre" solid>
            {isZh ? "纸刊 + 电台 24 · 有效" : "PRINT + RADIO 24 · ACTIVE"}
          </MncBadge>
        </header>

        {/* Two-Column Split: Validated Voucher Form vs Briefing & Bureau Controls */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            style={{
              backgroundColor: "var(--mnc-surface-card)",
              borderColor: "var(--mnc-border)",
              boxShadow: "var(--mnc-shadow-plate)",
            }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-6"
          >
            <MncSectionHeader
              withFolioRule={false}
              kicker={isZh ? "订户通行证验证" : "SUBSCRIBER VERIFICATION"}
              title={isZh ? "关联纸质刊号与数字账号" : "Link Print Colophon & Digital Account"}
            />

            <MncInput
              id="mnc-sub-email"
              type="email"
              label={isZh ? "订户电子邮箱" : "Subscriber Email"}
              value={email}
              onChange={setEmail}
              placeholder="reader@meridian-dispatch.example"
              leftIcon={<MncIcon icon={Mail} size="sm" />}
              hint={
                isZh
                  ? "用于接收每日电台节选与第 188 期数字备份链接。"
                  : "Receives daily broadcast transcripts and Issue 188 digital backup links."
              }
              error={emailError}
            />

            <MncInput
              id="mnc-sub-voucher"
              label={isZh ? "纸刊封底核验凭证号" : "Print Back-Cover Voucher"}
              value={voucher}
              onChange={setVoucher}
              placeholder="MD-188-ZRH9"
              leftIcon={<MncIcon icon={KeyRound} size="sm" />}
              hint={
                isZh
                  ? "印于纸质月刊版权页左下角，示例：MD-188-ZRH9。"
                  : "Printed on your issue colophon page, e.g. MD-188-ZRH9."
              }
              error={voucherError}
            />

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <MncButton
                type="submit"
                variant="primary"
                size="lg"
                loading={verifying}
                leftIcon={<MncIcon icon={ShieldCheck} size="sm" />}
              >
                {isZh ? "核验并激活通行证" : "Verify Subscriber Pass"}
              </MncButton>
              <MncButton
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setEmail("invalid-address");
                  setVoucher("ERR-00");
                  setSubmitted(true);
                  setVerified(false);
                }}
              >
                {isZh ? "校验无效示例" : "Try Invalid Code"}
              </MncButton>
            </div>

            {verified ? (
              <MncAlert
                tone="forest"
                title={isZh ? "ISSUE 188 订户通行证已验证" : "Issue 188 Pass Verified"}
              >
                {isZh
                  ? `账号 ${email} 已关联 ${homeBureau} 分社邮路，并解锁全部 24/7 电台归档章节。`
                  : `Account ${email} is bound to the ${homeBureau} dispatch route with full Radio 24 archive access.`}
              </MncAlert>
            ) : null}
          </form>

          {/* Right Column: Broadcast Briefings + Home Bureau & Folio Density */}
          <div
            style={{
              backgroundColor: "var(--mnc-surface-card)",
              borderColor: "var(--mnc-border)",
              boxShadow: "var(--mnc-shadow-plate)",
            }}
            className="min-w-0 space-y-5 border p-5 lg:col-span-6"
          >
            <MncSectionHeader
              withFolioRule={false}
              kicker={isZh ? "每日简报与分社时区" : "BRIEFINGS & HOME BUREAU"}
              title={isZh ? "定制你的印刷与广播节奏" : "Tailor Your Print & Broadcast Cadence"}
            />

            <div style={{ borderColor: "var(--mnc-border)" }} className="divide-y">
              <div className="pb-2">
                <MncSwitch
                  label={isZh ? "《全球子午线早报》每日开播提醒" : "The Global Brief Morning Alert"}
                  description={
                    isZh
                      ? "每天 08:00 按所选主场分社时区推送头条音频与文字纪要。"
                      : "Delivered at 08:00 in your selected bureau timezone with audio & transcript."
                  }
                  checked={globalBriefAlert}
                  onChange={setGlobalBriefAlert}
                />
              </div>
              <div className="py-2">
                <MncSwitch
                  label={isZh ? "城市主义与建筑设计周报" : "Urbanism & Architecture Weekly"}
                  description={
                    isZh
                      ? "精选东京、苏黎世与新加坡街区改造、公共木构与慢交通观察。"
                      : "Weekly dossier from Tokyo, Zurich, and Singapore on civic craft and transit."
                  }
                  checked={urbanismDigest}
                  onChange={setUrbanismDigest}
                />
              </div>
              <div className="py-2">
                <MncSwitch
                  label={
                    isZh ? "驻外分社突发专递（限量推送）" : "Priority Bureau Wire (Restrained)"
                  }
                  description={
                    isZh
                      ? "仅在重大跨国协定、航运或文化政策发布时发送，拒绝高频打扰。"
                      : "Sent strictly for major diplomatic, maritime, or civic milestones."
                  }
                  checked={bureauWire}
                  onChange={setBureauWire}
                />
              </div>
              <div className="pt-2">
                <MncSwitch
                  label={isZh ? "纸刊付印前周末目录抢先看" : "Weekend Print Colophon Preview"}
                  description={
                    isZh
                      ? "每月杂志出厂前 72 小时送达封面故事与全册页码目录。"
                      : "Receive the upcoming issue cover story and full folio index 72h before press."
                  }
                  checked={weekendPreview}
                  onChange={setWeekendPreview}
                />
              </div>
            </div>

            {/* Preferred Bureau Timezone Selector */}
            <div
              style={{ borderTopColor: "var(--mnc-border)" }}
              className="space-y-2 border-t pt-4"
            >
              <div
                style={{ color: "var(--mnc-ink)" }}
                className="text-[12px] font-bold tracking-[0.04em] uppercase"
              >
                {isZh ? "首选主场分社与当地时间" : "Preferred Home Bureau Clock"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["ZURICH", "TOKYO", "LISBON", "SINGAPORE"] as const).map((city) => (
                  <MncButton
                    key={city}
                    variant={homeBureau === city ? "ink" : "default"}
                    size="sm"
                    onClick={() => setHomeBureau(city)}
                  >
                    {city}
                  </MncButton>
                ))}
              </div>
            </div>

            {/* Archival Reading Density */}
            <div className="space-y-2">
              <div
                style={{ color: "var(--mnc-ink)" }}
                className="text-[12px] font-bold tracking-[0.04em] uppercase"
              >
                {isZh ? "印版正文阅读留白密度" : "Print Folio Reading Density"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "compact", zh: "紧凑采编", en: "Compact" },
                    { id: "archival", zh: "标准画报", en: "Archival" },
                    { id: "spacious", zh: "舒朗长文", en: "Spacious" },
                  ] as const
                ).map((opt) => (
                  <MncButton
                    key={opt.id}
                    variant={density === opt.id ? "primary" : "default"}
                    size="sm"
                    onClick={() => setDensity(opt.id)}
                  >
                    {isZh ? opt.zh : opt.en}
                  </MncButton>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Subscription Tier Comparison Table (overflow-x-auto) */}
        <section className="space-y-3">
          <MncSectionHeader
            kicker={isZh ? "订户权益对照表" : "SUBSCRIPTION TIERS"}
            title={
              isZh
                ? "纸质月刊与 Meridian Radio 24 会员方案"
                : "Print Edition & Radio 24 Membership Matrix"
            }
          />

          <div
            style={{
              backgroundColor: "var(--mnc-surface-card)",
              borderColor: "var(--mnc-border)",
            }}
            className="overflow-x-auto border"
          >
            <table className="w-full min-w-[580px] border-collapse text-left text-[12.5px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--mnc-surface-elevated)",
                    borderBottomColor: "var(--mnc-border)",
                    color: "var(--mnc-ink-secondary)",
                  }}
                  className="border-b text-[11px] font-bold tracking-[0.07em] uppercase"
                >
                  <th className="px-3.5 py-2.5">{isZh ? "订户权益项" : "Benefit"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "数字 + 电台 24" : "Digital + Radio"}</th>
                  <th style={{ color: "var(--mnc-primary-ink)" }} className="px-3.5 py-2.5">
                    {isZh ? "纸刊 + 全站（推荐）" : "Print + Digital"}
                  </th>
                  <th className="px-3.5 py-2.5">{isZh ? "分社赞助人" : "Patron Edition"}</th>
                </tr>
              </thead>
              <tbody style={{ borderColor: "var(--mnc-border)" }} className="divide-y">
                {MEMBERSHIP_ROWS.map((row, idx) => (
                  <tr key={idx} style={{ borderColor: "var(--mnc-border)" }}>
                    <td className="px-3.5 py-3 font-semibold">
                      {isZh ? row.feature.zh : row.feature.en}
                    </td>
                    <td style={{ color: "var(--mnc-ink-secondary)" }} className="px-3.5 py-3">
                      {isZh ? row.digital.zh : row.digital.en}
                    </td>
                    <td
                      style={{
                        backgroundColor: "var(--mnc-primary-soft)",
                        color: "var(--mnc-primary-ink)",
                      }}
                      className="mnc-tabular px-3.5 py-3 font-semibold"
                    >
                      {isZh ? row.printPlus.zh : row.printPlus.en}
                    </td>
                    <td style={{ color: "var(--mnc-ink-secondary)" }} className="px-3.5 py-3">
                      {isZh ? row.patron.zh : row.patron.en}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <MncFolioRule label="MERIDIAN DISPATCH · SUBSCRIBER SERVICES · ZURICH & TOKYO" />

        <footer
          style={{ color: "var(--mnc-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
        >
          <div className="flex items-center gap-2">
            <MncIcon icon={BookOpen} size="xs" />
            <MncIcon icon={Globe} size="xs" />
            <span>
              {isZh
                ? `当前主场分社：${homeBureau} · 版式密度：${density.toUpperCase()}`
                : `Active Bureau: ${homeBureau} · Density: ${density.toUpperCase()}`}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <MncIcon icon={CheckCircle2} size="xs" />
            <span style={{ fontFamily: "var(--mnc-font-mono)" }} className="mnc-tabular">
              PASS: {verified ? "VERIFIED" : "PENDING"}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
