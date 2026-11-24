import { CheckCircle2, KeyRound, Mail, Newspaper, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  ChronicleMasthead,
  NytAlert,
  NytBadge,
  NytButton,
  NytDoubleRule,
  NytIcon,
  NytInput,
  NytSectionHeader,
  NytSwitch,
} from "../primitives";

type ReadingDensity = "compact" | "standard" | "relaxed";

const TIER_ROWS = [
  {
    feature: { zh: "每日全站大报与归档检索", en: "Unlimited Digital Broadsheet & Archive" },
    basic: { zh: "含全部要闻", en: "Full Access" },
    allAccess: { zh: "含全部要闻 + 1851 年全库", en: "Full + 1851 Archive" },
    printPlus: { zh: "含周日纸媒直投", en: "Includes Sunday Print" },
  },
  {
    feature: { zh: "实时选举数据台与原始 CSV", en: "Live Election Data Desk & CSV" },
    basic: { zh: "实时网页追踪", en: "Live Web Tracker" },
    allAccess: { zh: "含分选区数据集下载", en: "Precinct Dataset Export" },
    printPlus: { zh: "含数据台编辑答疑", en: "Dataset Export + Briefing" },
  },
  {
    feature: { zh: "每月赠阅好友额度", en: "Monthly Gift-Article Passes" },
    basic: { zh: "5 篇 / 月", en: "5 / month" },
    allAccess: { zh: "15 篇 / 月", en: "15 / month" },
    printPlus: { zh: "25 篇 / 月", en: "25 / month" },
  },
];

export default function NytEditorialAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("claire.reader@chronicle.example");
  const [giftPass, setGiftPass] = React.useState("MC-2026-48K9");
  const [submitted, setSubmitted] = React.useState(false);
  const [verifying, setVerifying] = React.useState(false);
  const [verifiedBanner, setVerifiedBanner] = React.useState(false);

  const [morningBrief, setMorningBrief] = React.useState(true);
  const [breakingDesk, setBreakingDesk] = React.useState(true);
  const [dataDeskDigest, setDataDeskDigest] = React.useState(true);
  const [sundayReview, setSundayReview] = React.useState(false);
  const [density, setDensity] = React.useState<ReadingDensity>("standard");

  const emailError =
    submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? isZh
        ? "请输入有效的订户电子邮箱地址。"
        : "Enter a valid subscriber email address."
      : null;

  const passError =
    giftPass.trim().length > 0 && !/^MC-\d{4}-[A-Z0-9]{4}$/.test(giftPass.trim())
      ? isZh
        ? "赠阅凭证码需匹配 MC-2026-48K9（12 位大写字母与数字）。"
        : "Gift-pass code must follow MC-2026-48K9 (12 uppercase characters)."
      : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setVerifiedBanner(false);
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const validPass =
      giftPass.trim().length === 0 || /^MC-\d{4}-[A-Z0-9]{4}$/.test(giftPass.trim());
    if (!validEmail || !validPass) return;

    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setVerifiedBanner(true);
    }, 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nyt-bg)",
        color: "var(--nyt-ink)",
        fontFamily: "var(--nyt-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Compact Broadsheet Masthead */}
        <header
          style={{ borderBottomColor: "var(--nyt-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <ChronicleMasthead compact />
            <div className="min-w-0">
              <div
                style={{ color: "var(--nyt-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.09em] uppercase"
              >
                {isZh ? "订户账户与简报分发" : "SUBSCRIBER ACCOUNT & BRIEFINGS"}
              </div>
              <h1 className="nyt-headline text-[22px] font-bold sm:text-[26px]">
                {isZh
                  ? "数字通行证核验与每日阅读偏好"
                  : "Digital Pass Verification & Reading Preferences"}
              </h1>
            </div>
          </div>
          <NytBadge tone="slate">{isZh ? "全库订户 · 活跃" : "ALL-ACCESS · ACTIVE"}</NytBadge>
        </header>

        {/* Two-Column Split: Validated Sign-In / Pass Form vs Briefing Toggles */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            style={{
              backgroundColor: "var(--nyt-surface)",
              borderColor: "var(--nyt-border)",
            }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ color: "var(--nyt-primary-ink)" }}
                className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.09em] uppercase"
              >
                <NytIcon icon={ShieldCheck} size="sm" />
                <span>{isZh ? "订户身份与赠阅核验" : "SUBSCRIBER & GIFT-PASS ACCESS"}</span>
              </span>
              <span
                style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
                className="nyt-tabular text-[11px]"
              >
                TLS 1.3
              </span>
            </div>

            <NytInput
              id="nyt-sub-email"
              type="email"
              label={isZh ? "订户电子邮箱" : "Subscriber Email"}
              value={email}
              onChange={(val) => {
                setEmail(val);
                setVerifiedBanner(false);
              }}
              placeholder="reader@chronicle.example"
              leftIcon={<NytIcon icon={Mail} size="sm" />}
              hint={
                isZh
                  ? "用于同步每日早报邮件、书签与纸媒版关联。"
                  : "Used to sync Morning briefings, saved articles, and print linking."
              }
              error={emailError}
            />

            <NytInput
              id="nyt-sub-pass"
              label={isZh ? "纸媒关联 / 赠阅码（可选）" : "Print-Link / Gift-Pass Code (Optional)"}
              value={giftPass}
              onChange={(val) => {
                setGiftPass(val);
                setVerifiedBanner(false);
              }}
              placeholder="MC-2026-48K9"
              leftIcon={<NytIcon icon={KeyRound} size="sm" />}
              hint={
                isZh
                  ? "格式为 MC-2026-48K9；清空此项可仅以邮箱验证。"
                  : "Format MC-2026-48K9; leave blank to verify by email alone."
              }
              error={passError}
            />

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <NytButton
                type="submit"
                variant="primary"
                size="lg"
                loading={verifying}
                leftIcon={<NytIcon icon={CheckCircle2} size="sm" />}
              >
                {isZh ? "验证并保存通行证" : "Verify & Sync Pass"}
              </NytButton>
              <NytButton
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSubmitted(true);
                  setEmail("bad-address");
                  setGiftPass("MC-00");
                  setVerifiedBanner(false);
                }}
              >
                {isZh ? "测试无效凭证" : "Try Invalid Code"}
              </NytButton>
            </div>

            {verifiedBanner ? (
              <NytAlert
                tone="verified"
                title={isZh ? "订户通行证已核验" : "Subscriber Pass Verified"}
              >
                {isZh
                  ? `已同步 ${email} 的全库权限与书签队列，当前排版密度为“${density}”。`
                  : `Synced All-Access credentials and saved reading list for ${email} (${density} density).`}
              </NytAlert>
            ) : null}
          </form>

          {/* Right Column: Briefings & Typography Density Controls */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--nyt-surface-card)",
                borderColor: "var(--nyt-border)",
              }}
              className="space-y-4 border p-5"
            >
              <div className="flex items-center gap-2">
                <NytIcon icon={Newspaper} size="sm" />
                <h2 className="text-[12.5px] font-bold tracking-[0.08em] uppercase">
                  {isZh ? "每日大报邮件与推送开关" : "NEWSLETTER & BRIEFING DISPATCHES"}
                </h2>
              </div>

              <div className="space-y-3.5">
                <NytSwitch
                  label={isZh ? "《晨间简报》每日 06:30" : "The Morning Briefing (6:30 a.m.)"}
                  description={
                    isZh
                      ? "编辑部精选当日五条核心新闻与背景脉络。"
                      : "Daily five-minute overview of the stories shaping the front page."
                  }
                  checked={morningBrief}
                  onChange={setMorningBrief}
                />
                <NytSwitch
                  label={isZh ? "选举与突发事件即时快讯" : "Breaking & Election Desk Alerts"}
                  description={
                    isZh
                      ? "仅在重要政策表决、突发事件或选区胜负落定时触发。"
                      : "Sent strictly for major breaking bulletins and called election races."
                  }
                  checked={breakingDesk}
                  onChange={setBreakingDesk}
                />
                <NytSwitch
                  label={isZh ? "《数据新闻台周报》每周四" : "Data Desk Weekly (Thursdays)"}
                  description={
                    isZh
                      ? "拆解图表背后的民调模型、人口普查与市政开源数据。"
                      : "Behind the charts: polling models, census analysis, and civic datasets."
                  }
                  checked={dataDeskDigest}
                  onChange={setDataDeskDigest}
                />
                <NytSwitch
                  label={isZh ? "《周日书评与长篇特稿》" : "Sunday Review & Long-Form Essays"}
                  description={
                    isZh
                      ? "周末深度评论、书评与城市文化专题合辑。"
                      : "Weekend commentary, book reviews, and narrative feature dispatches."
                  }
                  checked={sundayReview}
                  onChange={setSundayReview}
                />
              </div>
            </div>

            {/* Serif Reading Density Selector */}
            <div
              style={{
                backgroundColor: "var(--nyt-surface)",
                borderColor: "var(--nyt-border)",
              }}
              className="space-y-2.5 border p-4"
            >
              <div className="text-[12px] font-bold tracking-[0.07em] uppercase">
                {isZh ? "长文衬线排版行距偏好" : "LONG-FORM SERIF READING DENSITY"}
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "compact", zh: "紧凑报版 (15px)", en: "Compact (15px)" },
                    { id: "standard", zh: "标准大报 (16px)", en: "Standard (16px)" },
                    { id: "relaxed", zh: "舒朗夜间 (18px)", en: "Relaxed (18px)" },
                  ] as const
                ).map((opt) => (
                  <NytButton
                    key={opt.id}
                    variant={density === opt.id ? "ink" : "default"}
                    size="sm"
                    onClick={() => setDensity(opt.id)}
                  >
                    {isZh ? opt.zh : opt.en}
                  </NytButton>
                ))}
              </div>
              <p
                style={{
                  color: "var(--nyt-ink-secondary)",
                  fontFamily: "var(--nyt-font-serif)",
                  fontSize:
                    density === "compact" ? "14.5px" : density === "relaxed" ? "17.5px" : "16px",
                  lineHeight: density === "compact" ? 1.58 : density === "relaxed" ? 1.82 : 1.7,
                }}
                className="pt-1"
              >
                {isZh
                  ? "版面预览：“当清晨第一班跨港列车驶出哈德逊隧道，车站报摊上油墨未干的早报仍是这座城市校准公共议程的起点。”"
                  : "Reading preview: “As the first commuter trains emerge from the Hudson tunnel at dawn, fresh ink on the morning front page still anchors the civic conversation.”"}
              </p>
            </div>
          </div>
        </div>

        <NytDoubleRule />

        {/* Subscriber Tier Comparison Table (overflow-x-auto) */}
        <section className="space-y-3">
          <NytSectionHeader
            withDoubleRule={false}
            kicker={isZh ? "订阅权益矩阵" : "SUBSCRIPTION ENTITLEMENTS"}
            title={
              isZh
                ? "数字版、全库版与周日纸媒权益对照"
                : "Digital, All-Access & Print-Plus Comparison"
            }
          />
          <div style={{ borderColor: "var(--nyt-border)" }} className="overflow-x-auto border">
            <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--nyt-surface-elevated)",
                    borderBottomColor: "var(--nyt-border)",
                    color: "var(--nyt-ink-muted)",
                  }}
                  className="border-b text-[11px] font-bold tracking-[0.06em] uppercase"
                >
                  <th className="px-3 py-2.5">{isZh ? "订户权益" : "Benefit"}</th>
                  <th className="px-3 py-2.5">{isZh ? "基础数字版" : "Basic Digital"}</th>
                  <th className="px-3 py-2.5">
                    {isZh ? "全库订阅（当前）" : "All-Access (Active)"}
                  </th>
                  <th className="px-3 py-2.5">{isZh ? "纸电联订" : "Print + Digital"}</th>
                </tr>
              </thead>
              <tbody>
                {TIER_ROWS.map((row) => (
                  <tr
                    key={row.feature.en}
                    style={{ borderBottomColor: "var(--nyt-border)" }}
                    className="border-b last:border-b-0"
                  >
                    <td className="px-3 py-2.5 font-semibold">
                      {isZh ? row.feature.zh : row.feature.en}
                    </td>
                    <td style={{ color: "var(--nyt-ink-secondary)" }} className="px-3 py-2.5">
                      {isZh ? row.basic.zh : row.basic.en}
                    </td>
                    <td
                      style={{ color: "var(--nyt-primary-ink)" }}
                      className="px-3 py-2.5 font-semibold"
                    >
                      {isZh ? row.allAccess.zh : row.allAccess.en}
                    </td>
                    <td style={{ color: "var(--nyt-ink-secondary)" }} className="px-3 py-2.5">
                      {isZh ? row.printPlus.zh : row.printPlus.en}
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
