import * as React from "react";
import {
  Bell,
  BookOpen,
  Check,
  Mail,
  Newspaper,
  ShieldCheck,
  Sliders,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  VrgButton,
  VrgSectionHeader,
  VrgShell,
  VrgSlashBadge,
  VrgSlashBar,
  type VrgLocale,
} from "../primitives";

type BillingCycle = "annual" | "monthly";
type ReadingDensity = "comfortable" | "compact";

interface NewsletterSpec {
  id: string;
  name: string;
  cadenceZh: string;
  cadenceEn: string;
  editorZh: string;
  editorEn: string;
  pitchZh: string;
  pitchEn: string;
  accent: "mint" | "uv" | "yellow" | "magenta";
  subscribersOnly?: boolean;
}

const NEWSLETTERS: NewsletterSpec[] = [
  {
    id: "command-line",
    name: "COMMAND LINE",
    cadenceZh: "每周两期 · 周二/周四",
    cadenceEn: "TWICE WEEKLY · TUE / THU",
    editorZh: "主编 / 林澈",
    editorEn: "BY LIN CHEN",
    pitchZh:
      "直击硅谷权力版图、大模型基础设施投入与巨头内部备忘录的深度内参。",
    pitchEn:
      "Inside reporting on Silicon Valley power struggles, AI infrastructure bets, and executive memos.",
    accent: "uv",
    subscribersOnly: true,
  },
  {
    id: "installer",
    name: "INSTALLER",
    cadenceZh: "每周日早间",
    cadenceEn: "SUNDAYS",
    editorZh: "主编 / A. REYES",
    editorEn: "BY A. REYES",
    pitchZh:
      "每周精选最值得装进手机与电脑的新应用、独立小工具、播客与硬件好物。",
    pitchEn:
      "Your weekend guide to the best new apps, indie desktop tools, podcasts, and gadgets worth trying.",
    accent: "yellow",
  },
  {
    id: "notepad",
    name: "NOTEPAD",
    cadenceZh: "每周四下午",
    cadenceEn: "THURSDAYS",
    editorZh: "主编 / T. BROOKS",
    editorEn: "BY T. BROOKS",
    pitchZh:
      "紧盯操作系统生态、浏览器引擎之争、掌机固件更新与开发者平台风向。",
    pitchEn:
      "Sharp tracking of desktop OS shifts, browser wars, handheld firmware drops, and platform roadmaps.",
    accent: "mint",
    subscribersOnly: true,
  },
  {
    id: "lowpass",
    name: "LOWPASS",
    cadenceZh: "每周五晚间",
    cadenceEn: "FRIDAYS",
    editorZh: "主编 / M. PATEL",
    editorEn: "BY M. PATEL",
    pitchZh:
      "聚焦无线音频、OLED 显示技术、客厅影音标准与实验室实测曲线背后的门道。",
    pitchEn:
      "Deep cuts on wireless acoustics, tandem OLED panels, home theater standards, and lab measurements.",
    accent: "magenta",
  },
];

export default function VergeAuthSettingsExample({
  locale = "zh",
}: {
  locale?: VrgLocale;
}) {
  const isZh = locale === "zh";

  // Reader Subscription Pass state
  const [billing, setBilling] = React.useState<BillingCycle>("annual");
  const [email, setEmail] = React.useState("reader@signalwire.press");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [isActivating, setIsActivating] = React.useState(false);
  const [passActive, setPassActive] = React.useState(false);

  // Curated Newsletter Subscriptions
  const [subscribedNewsletters, setSubscribedNewsletters] = React.useState<
    Record<string, boolean>
  >({
    "command-line": true,
    installer: true,
    notepad: false,
    lowpass: true,
  });

  // Reader Experience Preferences
  const [editorialSerif, setEditorialSerif] = React.useState(true);
  const [density, setDensity] = React.useState<ReadingDensity>("comfortable");
  const [scorecardAlerts, setScorecardAlerts] = React.useState(true);
  const [breakingWireAlerts, setBreakingWireAlerts] = React.useState(false);

  const activeNewsletterCount = Object.values(subscribedNewsletters).filter(Boolean).length;

  const handleActivatePass = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError(
        isZh
          ? "请输入有效的电子邮箱地址（例如 reader@domain.com）。"
          : "Enter a valid email address (e.g. reader@domain.com)."
      );
      return;
    }
    setEmailError(null);
    setIsActivating(true);
    window.setTimeout(() => {
      setIsActivating(false);
      setPassActive(true);
    }, 450);
  };

  const toggleNewsletter = (id: string) => {
    setSubscribedNewsletters((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <VrgShell>
      <VrgSlashBar height={5} />

      <div className="mx-auto max-w-[1280px] space-y-8 px-4 py-6 sm:px-6 sm:py-8">
        {/* Page Header */}
        <VrgSectionHeader
          title={isZh ? "读者订阅、Newsletter 与阅读中心" : "SUBSCRIPTIONS, NEWSLETTERS & READING"}
          deck={
            isZh
              ? "支持独立科技新闻室，订阅记者直发专栏并按你的习惯定制阅读版面"
              : "Back independent tech journalism, pick reporter-written newsletters, and tune your reading desk"
          }
          accent="uv"
          rightSlot={
            <VrgSlashBadge tone={passActive ? "mint" : "yellow"}>
              <ShieldCheck size={12} strokeWidth={2} />
              <span>
                {passActive
                  ? isZh
                    ? "全站订阅已激活"
                    : "ALL-ACCESS ACTIVE"
                  : isZh
                    ? "年付立省 40%"
                    : "SAVE 40% ANNUALLY"}
              </span>
            </VrgSlashBadge>
          }
        />

        {/* 1. Full-Width Solid Color-Block Reader Subscription Pass */}
        <section
          style={{
            backgroundColor: "var(--vrg-surface)",
            borderColor: "var(--vrg-uv)",
            borderRadius: "var(--vrg-radius-md)",
          }}
          className="grid grid-cols-1 gap-6 border-2 p-5 lg:grid-cols-12 lg:items-center sm:p-7"
        >
          {/* Left: Editorial Value Prop + Billing Toggle */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <VrgSlashBadge tone="uv">
                <Zap size={12} strokeWidth={2} />
                <span>{isZh ? "ALL-ACCESS 读者通行证" : "ALL-ACCESS READER PASS"}</span>
              </VrgSlashBadge>
              <VrgSlashBadge tone="yellow">
                <span>{isZh ? "零展示广告 · 解锁全部专栏" : "AD-FREE · ALL NEWSLETTERS"}</span>
              </VrgSlashBadge>
            </div>

            <h1 className="vrg-display text-3xl font-bold uppercase leading-[1.02] text-[var(--vrg-ink)] sm:text-5xl">
              {isZh
                ? "无广告深度阅读、全套硬件评分库与记者内参"
                : "UNLIMITED REPORTING, FULL SCORECARDS & REPORTER NEWSLETTERS"}
            </h1>

            <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-3">
              {[
                {
                  title: isZh ? "零广告沉浸版面" : "Zero Banner Ads",
                  sub: isZh ? "头版与长文纯净加载" : "Clean frontpage & features",
                },
                {
                  title: isZh ? "完整评测与原始数据" : "Full Lab Archive",
                  sub: isZh ? "解锁全部 10 分制实测" : "Every 10-pt scorecard & CSV",
                },
                {
                  title: isZh ? "会员专属内参" : "Subscriber Letters",
                  sub: isZh ? "Command Line + Notepad" : "Command Line + Notepad",
                },
              ].map((perk) => (
                <div
                  key={perk.title}
                  style={{
                    backgroundColor: "var(--vrg-bg)",
                    borderColor: "var(--vrg-border)",
                  }}
                  className="rounded-[2px] border p-3"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--vrg-ink)]">
                    <Check
                      size={13}
                      strokeWidth={2.5}
                      style={{ color: "var(--vrg-mint-text)" }}
                    />
                    <span>{perk.title}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--vrg-ink-muted)]">
                    {perk.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Billing Switcher + Validated Email Checkout / Sign-In */}
          <div
            style={{
              backgroundColor: "var(--vrg-bg)",
              borderColor: "var(--vrg-border-strong)",
              borderRadius: "var(--vrg-radius-md)",
            }}
            className="min-w-0 space-y-4 border-2 p-5 lg:col-span-5"
          >
            {/* Annual vs Monthly Switcher */}
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  {
                    id: "annual",
                    title: isZh ? "年付方案" : "ANNUAL PASS",
                    price: "$50 / YR",
                    note: isZh ? "折合 $4.16/月" : "$4.16/mo · Save 40%",
                  },
                  {
                    id: "monthly",
                    title: isZh ? "月付方案" : "MONTHLY PASS",
                    price: "$7 / MO",
                    note: isZh ? "随时一键退订" : "Cancel anytime",
                  },
                ] as const
              ).map((plan) => {
                const active = billing === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setBilling(plan.id)}
                    style={{
                      backgroundColor: active
                        ? "var(--vrg-yellow)"
                        : "var(--vrg-surface)",
                      color: active ? "var(--vrg-yellow-ink)" : "var(--vrg-ink)",
                      borderColor: active ? "var(--vrg-block-border)" : "var(--vrg-border)",
                    }}
                    className="cursor-pointer rounded-[4px] border-2 p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
                  >
                    <div className="vrg-mono text-[10px] font-bold uppercase opacity-80">
                      {plan.title}
                    </div>
                    <div className="vrg-display mt-1 text-2xl font-bold leading-none">
                      {plan.price}
                    </div>
                    <div className="vrg-mono mt-1 text-[10px] font-semibold opacity-80">
                      {plan.note}
                    </div>
                  </button>
                );
              })}
            </div>

            {passActive ? (
              <div className="vrg-cut-in space-y-3">
                <div
                  style={{
                    backgroundColor: "var(--vrg-mint-soft)",
                    borderColor: "var(--vrg-mint-text)",
                  }}
                  className="space-y-1.5 rounded-[4px] border p-3.5"
                >
                  <div
                    style={{ color: "var(--vrg-mint-text)" }}
                    className="vrg-mono inline-flex items-center gap-1.5 text-xs font-bold uppercase"
                  >
                    <Check size={14} strokeWidth={2.5} />
                    <span>
                      {isZh ? "订阅通行证已生效" : "SUBSCRIBER PASS ACTIVATED"}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--vrg-ink-secondary)]">
                    {isZh
                      ? `已绑定邮箱 ${email}（${billing === "annual" ? "$50 / 年" : "$7 / 月"}），下方所有会员专栏均可一键直订。`
                      : `Active on ${email} (${billing === "annual" ? "$50/yr" : "$7/mo"}). All subscriber-only newsletters below are now unlocked.`}
                  </p>
                </div>
                <VrgButton
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setPassActive(false)}
                >
                  {isZh ? "切换账号或修改方案" : "SWITCH ACCOUNT OR PLAN"}
                </VrgButton>
              </div>
            ) : (
              <form noValidate onSubmit={handleActivatePass} className="space-y-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="vrg-reader-email"
                    className="vrg-mono block text-[11px] font-bold uppercase text-[var(--vrg-ink-muted)]"
                  >
                    {isZh ? "读者邮箱（接收登录与专栏简报）" : "READER EMAIL (SIGN-IN & NEWSLETTERS)"}
                  </label>
                  <input
                    id="vrg-reader-email"
                    type="email"
                    value={email}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? "vrg-reader-email-err" : undefined}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    style={{
                      backgroundColor: "var(--vrg-surface)",
                      borderColor: emailError
                        ? "var(--vrg-magenta-solid)"
                        : "var(--vrg-border-strong)",
                      color: "var(--vrg-ink)",
                    }}
                    className="vrg-mono w-full rounded-[2px] border px-3 py-2 text-xs outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--vrg-mint)]"
                  />
                  {emailError ? (
                    <div
                      id="vrg-reader-email-err"
                      role="alert"
                      style={{
                        backgroundColor: "var(--vrg-magenta-soft)",
                        borderColor: "var(--vrg-magenta-solid)",
                        color: "var(--vrg-magenta-text)",
                      }}
                      className="vrg-mono rounded-[2px] border px-2.5 py-1.5 text-[11px] font-bold"
                    >
                      {emailError}
                    </div>
                  ) : null}
                </div>

                <VrgButton
                  type="submit"
                  variant="mint"
                  loading={isActivating}
                  className="w-full py-2.5"
                >
                  {!isActivating ? <Mail size={13} strokeWidth={2} /> : null}
                  <span>
                    {isActivating
                      ? isZh
                        ? "正在激活通行证…"
                        : "ACTIVATING PASS..."
                      : billing === "annual"
                        ? isZh
                          ? "以 $50 / 年开启全站订阅"
                          : "START ANNUAL PASS — $50/YR"
                        : isZh
                          ? "以 $7 / 月开启全站订阅"
                          : "START MONTHLY PASS — $7/MO"}
                  </span>
                </VrgButton>
              </form>
            )}
          </div>
        </section>

        {/* 2. Curated Newsroom Newsletters Matrix */}
        <section className="space-y-4">
          <VrgSectionHeader
            title={isZh ? "记者精选 NEWSLETTER 专栏" : "CURATED NEWSROOM NEWSLETTERS"}
            deck={
              isZh
                ? "直接由一线记者撰写并发送至你的收件箱，无算法稀释"
                : "Written directly by our beat reporters — delivered straight to your inbox"
            }
            accent="mint"
            rightSlot={
              <VrgSlashBadge tone="mint">
                <Newspaper size={12} strokeWidth={2} />
                <span>
                  {activeNewsletterCount} / {NEWSLETTERS.length}{" "}
                  {isZh ? "档已订阅" : "SUBSCRIBED"}
                </span>
              </VrgSlashBadge>
            }
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {NEWSLETTERS.map((nl) => {
              const isSub = Boolean(subscribedNewsletters[nl.id]);
              return (
                <article
                  key={nl.id}
                  style={{
                    backgroundColor: "var(--vrg-surface)",
                    borderColor: isSub
                      ? "var(--vrg-border-strong)"
                      : "var(--vrg-border)",
                  }}
                  className="flex min-w-0 flex-col justify-between gap-4 rounded-[2px] border-2 p-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <VrgSlashBadge tone={nl.accent}>{nl.name}</VrgSlashBadge>
                        {nl.subscribersOnly ? (
                          <VrgSlashBadge tone="neutral">
                            {isZh ? "会员专享" : "SUBSCRIBERS"}
                          </VrgSlashBadge>
                        ) : (
                          <VrgSlashBadge tone="neutral">
                            {isZh ? "免费开放" : "FREE"}
                          </VrgSlashBadge>
                        )}
                      </div>
                      <span className="vrg-mono text-[10px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                        {isZh ? nl.cadenceZh : nl.cadenceEn}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--vrg-ink-secondary)]">
                      {isZh ? nl.pitchZh : nl.pitchEn}
                    </p>
                  </div>

                  <div
                    style={{ borderColor: "var(--vrg-border)" }}
                    className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                  >
                    <span className="vrg-mono text-[11px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                      {isZh ? nl.editorZh : nl.editorEn}
                    </span>
                    <VrgButton
                      size="sm"
                      variant={isSub ? "mint" : "outline"}
                      onClick={() => toggleNewsletter(nl.id)}
                    >
                      {isSub ? <Check size={12} strokeWidth={2.5} /> : <Mail size={12} strokeWidth={2} />}
                      <span>
                        {isSub
                          ? isZh
                            ? "已订阅"
                            : "SUBSCRIBED"
                          : isZh
                            ? "订阅专栏"
                            : "SUBSCRIBE"}
                      </span>
                    </VrgButton>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Reading Preferences & Live Edition Preview */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--vrg-surface)",
              borderColor: "var(--vrg-border)",
            }}
            className="min-w-0 space-y-4 rounded-[2px] border p-5 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="vrg-display inline-flex items-center gap-2 text-2xl font-bold uppercase text-[var(--vrg-ink)]">
                <Sliders size={18} strokeWidth={2} />
                <span>{isZh ? "阅读版面与推送偏好" : "READING & ALERT PREFERENCES"}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setEditorialSerif((v) => !v)}
                style={{
                  backgroundColor: "var(--vrg-bg)",
                  borderColor: editorialSerif
                    ? "var(--vrg-uv)"
                    : "var(--vrg-border)",
                }}
                className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[2px] border p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
              >
                <div className="min-w-0">
                  <div className="vrg-mono flex items-center gap-1.5 text-xs font-bold uppercase text-[var(--vrg-ink)]">
                    <BookOpen size={13} strokeWidth={2} />
                    <span>{isZh ? "杂志衬线长文体" : "MAGAZINE SERIF MODE"}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--vrg-ink-muted)]">
                    {isZh
                      ? "深度报道与评测正文采用经典杂志排版韵律"
                      : "Classic editorial serif pacing on deep reviews"}
                  </p>
                </div>
                <VrgSlashBadge tone={editorialSerif ? "uv" : "neutral"}>
                  {editorialSerif ? "ON" : "OFF"}
                </VrgSlashBadge>
              </button>

              <button
                type="button"
                onClick={() =>
                  setDensity((d) =>
                    d === "comfortable" ? "compact" : "comfortable"
                  )
                }
                style={{
                  backgroundColor: "var(--vrg-bg)",
                  borderColor:
                    density === "compact"
                      ? "var(--vrg-mint)"
                      : "var(--vrg-border)",
                }}
                className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[2px] border p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
              >
                <div className="min-w-0">
                  <div className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-ink)]">
                    {isZh ? "高密度快讯流" : "COMPACT WIRE DENSITY"}
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--vrg-ink-muted)]">
                    {isZh
                      ? "压缩摘要行距，单屏扫览双倍实时资讯"
                      : "Tighter Story Stream spacing for rapid scanning"}
                  </p>
                </div>
                <VrgSlashBadge tone={density === "compact" ? "mint" : "neutral"}>
                  {density === "compact" ? "COMPACT" : "STANDARD"}
                </VrgSlashBadge>
              </button>

              <button
                type="button"
                onClick={() => setScorecardAlerts((v) => !v)}
                style={{
                  backgroundColor: "var(--vrg-bg)",
                  borderColor: scorecardAlerts
                    ? "var(--vrg-yellow)"
                    : "var(--vrg-border)",
                }}
                className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[2px] border p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
              >
                <div className="min-w-0">
                  <div className="vrg-mono flex items-center gap-1.5 text-xs font-bold uppercase text-[var(--vrg-ink)]">
                    <Bell size={13} strokeWidth={2} />
                    <span>{isZh ? "新计分卡上线提醒" : "NEW SCORECARD ALERTS"}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--vrg-ink-muted)]">
                    {isZh
                      ? "旗舰新机实测解禁第一时间收到邮件摘要"
                      : "Get notified the moment major hardware reviews drop"}
                  </p>
                </div>
                <VrgSlashBadge tone={scorecardAlerts ? "yellow" : "neutral"}>
                  {scorecardAlerts ? "ON" : "OFF"}
                </VrgSlashBadge>
              </button>

              <button
                type="button"
                onClick={() => setBreakingWireAlerts((v) => !v)}
                style={{
                  backgroundColor: "var(--vrg-bg)",
                  borderColor: breakingWireAlerts
                    ? "var(--vrg-magenta-solid)"
                    : "var(--vrg-border)",
                }}
                className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[2px] border p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
              >
                <div className="min-w-0">
                  <div className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-ink)]">
                    {isZh ? "突发新闻桌面快报" : "BREAKING DESK ALERTS"}
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--vrg-ink-muted)]">
                    {isZh
                      ? "仅重大收购、政策裁决与发布会直播触发"
                      : "Strictly reserved for major rulings and live keynotes"}
                  </p>
                </div>
                <VrgSlashBadge tone={breakingWireAlerts ? "magenta" : "neutral"}>
                  {breakingWireAlerts ? "ON" : "OFF"}
                </VrgSlashBadge>
              </button>
            </div>
          </div>

          {/* Live Reader Edition Preview Card */}
          <aside
            style={{
              backgroundColor: "var(--vrg-surface)",
              borderColor: "var(--vrg-border-strong)",
            }}
            className="vrg-accent-rule flex min-w-0 flex-col justify-between gap-4 rounded-[2px] border-2 p-5 lg:col-span-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="vrg-mono inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--vrg-mint-text)]">
                  <Sparkles size={12} strokeWidth={2} />
                  <span>{isZh ? "我的阅读版面预览" : "LIVE READER EDITION PREVIEW"}</span>
                </span>
                <span className="vrg-mono text-[10px] font-bold uppercase text-[var(--vrg-uv-text)]">
                  {passActive ? "ALL-ACCESS" : billing.toUpperCase()}
                </span>
              </div>

              <h3 className="vrg-display text-2xl font-bold uppercase text-[var(--vrg-ink)]">
                {isZh
                  ? "本周你的收件箱将准时送达以下深度内容"
                  : "YOUR CUSTOM WEEKLY EDITION IS READY"}
              </h3>

              <p
                className={`${editorialSerif ? "vrg-editorial" : ""} ${
                  density === "compact"
                    ? "text-xs leading-snug"
                    : "text-sm leading-relaxed"
                } text-[var(--vrg-ink-secondary)]`}
              >
                {isZh
                  ? `你已订阅 ${activeNewsletterCount} 档编辑部专栏（发送至 ${email}）。评测正文将按「${editorialSerif ? "杂志衬线" : "现代无衬线"}」与「${density === "compact" ? "高密度" : "舒适标准"}」模式为你呈现。`
                  : `You're subscribed to ${activeNewsletterCount} newsroom newsletters delivered to ${email}. Deep reviews will render in ${editorialSerif ? "magazine serif" : "clean sans"} at ${density} spacing.`}
              </p>
            </div>

            <div
              style={{ borderColor: "var(--vrg-border)" }}
              className="flex flex-wrap items-center gap-1.5 border-t pt-3"
            >
              {NEWSLETTERS.filter((n) => subscribedNewsletters[n.id]).map((n) => (
                <VrgSlashBadge key={n.id} tone={n.accent}>
                  {n.name}
                </VrgSlashBadge>
              ))}
              {activeNewsletterCount === 0 ? (
                <span className="vrg-mono text-[11px] uppercase text-[var(--vrg-ink-muted)]">
                  {isZh ? "尚未勾选任何专栏" : "NO NEWSLETTERS SELECTED"}
                </span>
              ) : null}
            </div>
          </aside>
        </section>
      </div>
    </VrgShell>
  );
}
