import { CheckCircle2, Globe, Lock, Mail, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  EcnAlert,
  EcnBadge,
  EcnButton,
  EcnIcon,
  EcnInput,
  EcnSectionRule,
  EcnSwitch,
  WeeklyLedgerMark,
} from "../primitives";

type EditionRegion = "uk" | "americas" | "apac" | "europe";

const EDITIONS: Array<{
  id: EditionRegion;
  label: { zh: string; en: string };
  dispatch: string;
  currency: string;
}> = [
  {
    id: "uk",
    label: { zh: "英国印刷版", en: "United Kingdom" },
    dispatch: "Thu 21:00 GMT",
    currency: "GBP",
  },
  {
    id: "americas",
    label: { zh: "北美印刷版", en: "North America" },
    dispatch: "Thu 17:00 EST",
    currency: "USD",
  },
  {
    id: "apac",
    label: { zh: "亚太印刷版", en: "Asia-Pacific" },
    dispatch: "Fri 05:00 SGT",
    currency: "SGD",
  },
  {
    id: "europe",
    label: { zh: "欧洲大陆版", en: "Continental Europe" },
    dispatch: "Thu 22:00 CET",
    currency: "EUR",
  },
];

export default function EconomistPrintAuthSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("claire.houghton@weeklyledger.press");
  const [printCode, setPrintCode] = React.useState("WL-2026-84K2");
  const [region, setRegion] = React.useState<EditionRegion>("apac");
  const [audioAuto, setAudioAuto] = React.useState(true);
  const [graphicDigest, setGraphicDigest] = React.useState(true);
  const [weekendPrint, setWeekendPrint] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [verifying, setVerifying] = React.useState(false);
  const [verifiedBanner, setVerifiedBanner] = React.useState(false);

  const emailError =
    submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? isZh
        ? "请输入有效的订户电子邮箱地址。"
        : "Enter a valid subscriber email address."
      : null;

  const codeError =
    submitted && !/^WL-\d{4}-[A-Z0-9]{4}$/.test(printCode.trim())
      ? isZh
        ? "核验码格式应为 WL-2026-84K2（可查阅纸质版封底标签）。"
        : "Print key must match WL-2026-84K2 (found on your print cover label)."
      : null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setVerifiedBanner(false);
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const validCode = /^WL-\d{4}-[A-Z0-9]{4}$/.test(printCode.trim());
    if (!validEmail || !validCode) return;

    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setVerifiedBanner(true);
    }, 500);
  };

  const activeEdition = EDITIONS.find((ed) => ed.id === region) ?? EDITIONS[0];

  return (
    <div
      style={{
        backgroundColor: "var(--ecn-bg)",
        color: "var(--ecn-ink)",
        fontFamily: "var(--ecn-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <header
          style={{ borderBottomColor: "var(--ecn-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <WeeklyLedgerMark />
            <div className="min-w-0">
              <div
                style={{ color: "var(--ecn-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.08em] uppercase"
              >
                {isZh ? "订户账户与发行设置" : "SUBSCRIBER ACCESS & EDITION SETTINGS"}
              </div>
              <h1 className="ecn-serif-heading text-[22px] font-bold sm:text-[26px]">
                {isZh
                  ? "印刷版绑定、区域印次与周报推送"
                  : "Print-Key Verification & Regional Dispatch"}
              </h1>
            </div>
          </div>

          <EcnBadge tone="teal">
            {isZh ? `当前印次：${activeEdition.label.zh}` : `EDITION: ${activeEdition.label.en}`}
          </EcnBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 6 Cols: Subscriber Verification Form */}
          <section className="min-w-0 space-y-4 lg:col-span-6">
            <EcnSectionRule
              bookmark
              kicker={isZh ? "订户身份校验" : "SUBSCRIBER CREDENTIALS"}
              title={isZh ? "数字版与纸质刊号关联" : "Link Print & Digital Subscription"}
            />

            <form
              onSubmit={handleSubmit}
              noValidate
              style={{
                backgroundColor: "var(--ecn-surface)",
                borderColor: "var(--ecn-border)",
              }}
              className="space-y-4 border p-4 sm:p-5"
            >
              <EcnInput
                id="ecn-sub-email"
                label={isZh ? "订户邮箱" : "Subscriber Email"}
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="name@organization.org"
                error={emailError}
                leftIcon={<EcnIcon icon={Mail} size="sm" />}
              />

              <EcnInput
                id="ecn-sub-code"
                label={isZh ? "纸质版核验码（12 位）" : "Print Edition Key (12-char)"}
                value={printCode}
                onChange={setPrintCode}
                placeholder="WL-2026-84K2"
                error={codeError}
                helperText={
                  isZh
                    ? "绑定后可免费解锁全部 Graphic Detail 原始数据表下载与历史年鉴。"
                    : "Unlocks full Graphic Detail CSV tables and complete weekly archive access."
                }
                leftIcon={<EcnIcon icon={Lock} size="sm" />}
              />

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <EcnButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={verifying}
                  leftIcon={<EcnIcon icon={ShieldCheck} size="sm" />}
                >
                  {verifying
                    ? isZh
                      ? "核验订阅中…"
                      : "Verifying…"
                    : isZh
                      ? "保存并核验凭证"
                      : "Verify & Save Access"}
                </EcnButton>
                <EcnButton
                  variant="default"
                  size="lg"
                  onClick={() => {
                    setEmail("invalid-email");
                    setPrintCode("BAD-KEY");
                    setSubmitted(true);
                    setVerifiedBanner(false);
                  }}
                >
                  {isZh ? "校验无效示例" : "Try Invalid Code"}
                </EcnButton>
              </div>

              {verifiedBanner ? (
                <EcnAlert
                  tone="success"
                  title={isZh ? "订户权益已激活" : "Subscriber Access Verified"}
                >
                  {isZh
                    ? `已绑定 ${email} 至 ${activeEdition.label.zh}（${activeEdition.dispatch} 推送）。`
                    : `Linked ${email} to the ${activeEdition.label.en} edition (${activeEdition.dispatch}).`}
                </EcnAlert>
              ) : null}
            </form>
          </section>

          {/* Right 6 Cols: Regional Edition Picker & Digest Preferences */}
          <section className="min-w-0 space-y-4 lg:col-span-6">
            <EcnSectionRule
              kicker={isZh ? "发行版本与简报" : "REGIONAL EDITION & DIGESTS"}
              title={isZh ? "选择全球印次与投递节奏" : "Choose Print Region & Newsletter Cadence"}
            />

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {EDITIONS.map((ed) => {
                const selected = ed.id === region;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setRegion(ed.id)}
                    style={{
                      backgroundColor: selected ? "var(--ecn-surface)" : "var(--ecn-surface-card)",
                      borderColor: selected ? "var(--ecn-rule-accent)" : "var(--ecn-border)",
                      borderTopWidth: selected ? "2px" : "1px",
                      borderRadius: "var(--ecn-radius-none)",
                    }}
                    className="ecn-ctrl ecn-focus cursor-pointer border p-3 text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span style={{ color: "var(--ecn-ink)" }} className="text-[13px] font-bold">
                        {isZh ? ed.label.zh : ed.label.en}
                      </span>
                      {selected ? (
                        <span style={{ color: "var(--ecn-primary-ink)" }}>
                          <EcnIcon icon={CheckCircle2} size="sm" />
                        </span>
                      ) : (
                        <span style={{ color: "var(--ecn-ink-muted)" }}>
                          <EcnIcon icon={Globe} size="sm" />
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        color: "var(--ecn-ink-muted)",
                        fontFamily: "var(--ecn-font-mono)",
                      }}
                      className="ecn-tabular mt-1 text-[11px]"
                    >
                      {ed.dispatch} · {ed.currency}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: "var(--ecn-surface)",
                borderColor: "var(--ecn-border)",
              }}
              className="divide-y border px-4 py-2"
            >
              <div style={{ borderColor: "var(--ecn-rule-hairline)" }}>
                <EcnSwitch
                  label={isZh ? "全刊有声版自动下载" : "Automatic Weekly Audio Download"}
                  description={
                    isZh
                      ? "在 Wi-Fi 下自动缓存 6 小时完整周刊专业朗读音频。"
                      : "Pre-cache the 6-hour narrated weekly issue over Wi-Fi."
                  }
                  checked={audioAuto}
                  onChange={setAudioAuto}
                />
              </div>
              <div style={{ borderColor: "var(--ecn-rule-hairline)" }}>
                <EcnSwitch
                  label={isZh ? "Graphic Detail 数据周报" : "Graphic Detail Data Newsletter"}
                  description={
                    isZh
                      ? "每周五送达精选统计图表解析与可复现数据来源索引。"
                      : "Friday dispatch featuring curated statistical essays and dataset notes."
                  }
                  checked={graphicDigest}
                  onChange={setGraphicDigest}
                />
              </div>
              <div style={{ borderColor: "var(--ecn-rule-hairline)" }}>
                <EcnSwitch
                  label={isZh ? "暂停纸质周刊邮寄（出行保留）" : "Pause Physical Print Delivery"}
                  description={
                    isZh
                      ? "外出期间仅保留数字端阅读与历史归档权限。"
                      : "Keep full digital & archive privileges while pausing postal copies."
                  }
                  checked={weekendPrint}
                  onChange={setWeekendPrint}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Subscription Delivery Matrix Table (overflow-x-auto) */}
        <section className="space-y-3">
          <EcnSectionRule
            kicker={isZh ? "周刊交付清单" : "DELIVERY SCHEDULE"}
            title={isZh ? "数字与纸质版交付节奏对照" : "Digital & Print Dispatch Matrix"}
          />
          <div style={{ borderColor: "var(--ecn-border)" }} className="overflow-x-auto border">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--ecn-surface-elevated)",
                    borderBottomColor: "var(--ecn-border)",
                    color: "var(--ecn-ink-muted)",
                  }}
                  className="border-b text-[11px] font-bold tracking-[0.06em] uppercase"
                >
                  <th className="px-3.5 py-2.5">{isZh ? "产品栏目" : "Publication"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "发刊频次" : "Cadence"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "推送时刻" : "Dispatch Window"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "当前状态" : "Status"}</th>
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {[
                  {
                    name: isZh ? "每周评论周刊数字全本" : "The Weekly Ledger Digital Edition",
                    cadence: isZh ? "每周一期" : "Weekly",
                    window: activeEdition.dispatch,
                    enabled: true,
                  },
                  {
                    name: isZh ? "全刊专业主播有声版" : "Narrated Full-Issue Audio",
                    cadence: isZh ? "每周一期" : "Weekly",
                    window: "Fri 06:00 Local",
                    enabled: audioAuto,
                  },
                  {
                    name: isZh ? "Graphic Detail 统计通讯" : "Graphic Detail Chart Digest",
                    cadence: isZh ? "每周五" : "Fridays",
                    window: "Fri 13:00 UTC",
                    enabled: graphicDigest,
                  },
                  {
                    name: isZh ? "纸质印刷平邮投递" : "Physical Print Postal Copy",
                    cadence: isZh ? "每周六送达" : "Saturdays",
                    window: isZh ? "本地邮局派送" : "Local Courier",
                    enabled: !weekendPrint,
                  },
                ].map((row) => (
                  <tr
                    key={row.name}
                    style={{ borderBottomColor: "var(--ecn-rule-hairline)" }}
                    className="border-b"
                  >
                    <td className="px-3.5 py-2.5 font-semibold">{row.name}</td>
                    <td style={{ color: "var(--ecn-ink-secondary)" }} className="px-3.5 py-2.5">
                      {row.cadence}
                    </td>
                    <td
                      style={{
                        color: "var(--ecn-ink-muted)",
                        fontFamily: "var(--ecn-font-mono)",
                      }}
                      className="ecn-tabular px-3.5 py-2.5 text-[12px]"
                    >
                      {row.window}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <EcnBadge tone={row.enabled ? "success" : "neutral"}>
                        {row.enabled ? (isZh ? "已开启" : "Active") : isZh ? "已暂停" : "Paused"}
                      </EcnBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
