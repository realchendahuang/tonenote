import { ArrowRight, CheckCircle2, Heart, Mail, ShieldCheck, Sparkles } from "lucide-react";
import * as React from "react";
import {
  CivicDispatchMark,
  GDN_PILLAR_ORDER,
  GDN_PILLARS,
  GdnButton,
  GdnIcon,
  GdnPillarBadge,
  GdnSwitch,
  GdnTextField,
  type GdnPillarId,
} from "../primitives";

type PledgeCadence = "monthly" | "annual" | "single";

const PLEDGE_TIERS: Record<PledgeCadence, number[]> = {
  monthly: [5, 10, 20, 35],
  annual: [55, 110, 200, 360],
  single: [25, 50, 100, 250],
};

interface BeatNewsletter {
  pillar: GdnPillarId;
  title: { zh: string; en: string };
  cadence: { zh: string; en: string };
  desc: { zh: string; en: string };
}

const BEAT_NEWSLETTERS: BeatNewsletter[] = [
  {
    pillar: "news",
    title: { zh: "晨间电传 · Morning Wire", en: "Morning Wire" },
    cadence: { zh: "每个工作日 07:00", en: "Weekdays · 07:00" },
    desc: {
      zh: "五分钟速览全球公共政策、气候与市政要闻。",
      en: "Five-minute briefing on public policy, climate, and world news.",
    },
  },
  {
    pillar: "opinion",
    title: { zh: "公民辩论 · The Civic Debate", en: "The Civic Debate" },
    cadence: { zh: "每周二、五", en: "Tue & Fri" },
    desc: {
      zh: "来自一线学者与专栏作者的独立视角与深度评论。",
      en: "Independent columns and reader letters on the week's sharpest debates.",
    },
  },
  {
    pillar: "sport",
    title: { zh: "绿茵与赛道 · Matchday Ledger", en: "Matchday Ledger" },
    cadence: { zh: "每周一、五", en: "Mon & Fri" },
    desc: {
      zh: "战术复盘、青训观察与周末焦点赛事数据前瞻。",
      en: "Tactical analysis, academy notebooks, and weekend fixture tables.",
    },
  },
  {
    pillar: "culture",
    title: { zh: "书页与舞台 · Arts & Books", en: "Arts & Books" },
    cadence: { zh: "每周四", en: "Thursdays" },
    desc: {
      zh: "新书长评、建筑改造特写、电影与音乐会五星榜单。",
      en: "Book reviews, architecture essays, and stage criticism from our critics.",
    },
  },
  {
    pillar: "lifestyle",
    title: { zh: "餐桌与街区 · Weekend Table", en: "Weekend Table" },
    cadence: { zh: "每周六清晨", en: "Saturdays" },
    desc: {
      zh: "应季市集食谱、步行城市指南与居家工艺笔记。",
      en: "Seasonal market recipes, neighborhood walks, and home design notes.",
    },
  },
];

export default function GuardianAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [cadence, setCadence] = React.useState<PledgeCadence>("monthly");
  const [amount, setAmount] = React.useState<number>(10);
  const [email, setEmail] = React.useState("");
  const [fullName, setFullName] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [nameError, setNameError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [receiptCode, setReceiptCode] = React.useState<string | null>(null);

  const [beats, setBeats] = React.useState<Record<GdnPillarId, boolean>>({
    news: true,
    opinion: true,
    sport: false,
    culture: true,
    lifestyle: false,
  });

  const activeBeatCount = GDN_PILLAR_ORDER.filter((id) => beats[id]).length;

  const handleCadenceChange = (next: PledgeCadence) => {
    setCadence(next);
    setAmount(PLEDGE_TIERS[next][1]);
    setReceiptCode(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setEmailError(
        isZh
          ? "请输入有效的读者电子邮箱（如 supporter@civicdispatch.org）以接收资助收据与简报。"
          : "Enter a valid email address (e.g. supporter@civicdispatch.org) for your receipt and sign-in."
      );
      hasErr = true;
    } else {
      setEmailError(null);
    }

    const cleanName = fullName.trim();
    if (cleanName.length < 2) {
      setNameError(
        isZh
          ? "请输入至少 2 个字符的读者署名或昵称。"
          : "Enter your supporter name (at least 2 characters)."
      );
      hasErr = true;
    } else {
      setNameError(null);
    }

    if (hasErr) {
      setReceiptCode(null);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setReceiptCode(`CD-${cadence.slice(0, 2).toUpperCase()}-${amount}084`);
    }, 420);
  };

  const handleSampleFill = () => {
    setEmail("claire.bennett@civicdispatch.org");
    setFullName(isZh ? "林清语 · Claire Bennett" : "Claire Bennett");
    setEmailError(null);
    setNameError(null);
  };

  const cadenceLabel = (c: PledgeCadence) => {
    if (c === "monthly") return isZh ? "按月资助" : "Monthly";
    if (c === "annual") return isZh ? "按年资助" : "Annual";
    return isZh ? "单次资助" : "Single";
  };

  const cadenceUnit =
    cadence === "monthly"
      ? isZh
        ? "/月"
        : "/mo"
      : cadence === "annual"
        ? isZh
          ? "/年"
          : "/yr"
        : "";

  return (
    <div
      style={{
        backgroundColor: "var(--gdn-bg-canvas)",
        color: "var(--gdn-ink)",
        fontFamily: "var(--gdn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Signature Guardian Navy Supporter Header */}
      <header className="gdn-masthead border-b border-[var(--gdn-border-on-navy)] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <CivicDispatchMark className="h-10 w-10" inverted />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <GdnPillarBadge tone="yellow">
                  <GdnIcon icon={Heart} size="xs" />
                  <span>{isZh ? "读者独立资助" : "READER-FUNDED"}</span>
                </GdnPillarBadge>
                <span
                  style={{ color: "var(--gdn-ink-on-navy-muted)" }}
                  className="text-xs font-semibold"
                >
                  {isZh ? "免付费墙 · 随时可退订" : "Open access · Cancel anytime"}
                </span>
              </div>
              <h1
                style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink-on-navy)" }}
                className="mt-1.5 text-2xl font-bold tracking-[-0.02em] sm:text-3xl"
              >
                {isZh
                  ? "支持《公民邮报》独立调查与读者账号管理"
                  : "Support The Civic Dispatch & Manage Reader Account"}
              </h1>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 7 Columns: Yellow Supporter Pledge Selector + Validated Account Form */}
          <section className="min-w-0 space-y-5 lg:col-span-7">
            {/* Iconic Support Yellow Pledge Header Card */}
            <div
              style={{
                backgroundColor: "var(--gdn-bg-card)",
                borderColor: "var(--gdn-border)",
                borderTopColor: "var(--gdn-yellow)",
              }}
              className="space-y-5 border border-t-4 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2
                    style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                    className="text-xl font-bold"
                  >
                    {isZh ? "1. 选择你的支持方式与金额" : "1. Choose your contribution"}
                  </h2>
                  <p style={{ color: "var(--gdn-ink-secondary)" }} className="text-xs">
                    {isZh
                      ? "100% 用于公共调查报道、数据新闻与全球驻地记者。"
                      : "Directly funds investigative desks, data journalism, and open public reporting."}
                  </p>
                </div>
                <span
                  style={{
                    backgroundColor: "var(--gdn-yellow)",
                    color: "var(--gdn-ink-on-yellow)",
                    fontFamily: "var(--gdn-font-mono)",
                  }}
                  className="gdn-tabular px-2.5 py-1 text-xs font-extrabold"
                >
                  £{amount}
                  {cadenceUnit}
                </span>
              </div>

              {/* Monthly / Annual / Single Cadence Switcher */}
              <div
                style={{ borderColor: "var(--gdn-border-strong)" }}
                className="grid grid-cols-3 border"
              >
                {(["monthly", "annual", "single"] as const).map((c) => {
                  const active = cadence === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleCadenceChange(c)}
                      style={{
                        backgroundColor: active ? "var(--gdn-navy)" : "var(--gdn-bg-subtle)",
                        color: active ? "var(--gdn-ink-on-navy)" : "var(--gdn-ink)",
                      }}
                      className="gdn-control-motion cursor-pointer border-r border-[var(--gdn-border)] py-2.5 text-xs font-bold last:border-r-0 sm:text-sm"
                    >
                      {cadenceLabel(c)}
                    </button>
                  );
                })}
              </div>

              {/* Amount Tier Selector */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PLEDGE_TIERS[cadence].map((tier) => {
                  const active = amount === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => {
                        setAmount(tier);
                        setReceiptCode(null);
                      }}
                      style={{
                        backgroundColor: active ? "var(--gdn-yellow)" : "var(--gdn-bg-subtle)",
                        color: active ? "var(--gdn-ink-on-yellow)" : "var(--gdn-ink)",
                        borderColor: active ? "var(--gdn-navy)" : "var(--gdn-border-strong)",
                      }}
                      className="gdn-control-motion gdn-tabular cursor-pointer border-2 py-3 text-center text-sm font-extrabold"
                    >
                      £{tier}
                      <span className="block text-[10px] font-bold opacity-85">
                        {cadence === "monthly"
                          ? isZh
                            ? "每月"
                            : "per month"
                          : cadence === "annual"
                            ? isZh
                              ? "每年 · 省 15%"
                              : "per year · -15%"
                            : isZh
                              ? "单次支持"
                              : "one-off"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Impact Strip */}
              <div
                style={{
                  backgroundColor: "var(--gdn-yellow-soft)",
                  borderColor: "var(--gdn-border)",
                  color: "var(--gdn-ink)",
                }}
                className="flex items-start gap-2.5 border px-3.5 py-2.5 text-xs"
              >
                <GdnIcon icon={Sparkles} size="sm" className="mt-0.5 text-[var(--gdn-navy-ink)]" />
                <span>
                  {isZh
                    ? `你的 £${amount}${cadenceUnit} 资助可帮助编辑部保持全站文章免付费墙开放，并支持 ${activeBeatCount} 份已选支柱邮件简报的无广告投递。`
                    : `Your £${amount}${cadenceUnit} pledge keeps all reporting open without paywalls and sustains ad-free delivery for your ${activeBeatCount} selected pillar briefings.`}
                </span>
              </div>
            </div>

            {/* Validated Reader Sign-In & Supporter Receipt Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              style={{
                backgroundColor: "var(--gdn-bg-card)",
                borderColor: "var(--gdn-border)",
              }}
              className="space-y-4 border p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                  className="text-xl font-bold"
                >
                  {isZh ? "2. 读者登录与资助收据邮箱" : "2. Reader Sign-In & Supporter Receipt"}
                </h2>
                <button
                  type="button"
                  onClick={handleSampleFill}
                  style={{ color: "var(--gdn-navy-ink)" }}
                  className="cursor-pointer text-xs font-bold underline underline-offset-2"
                >
                  {isZh ? "填入示例读者信息" : "Use sample reader"}
                </button>
              </div>

              <GdnTextField
                id="gdn-supporter-email"
                label={isZh ? "读者电子邮箱（必填）" : "Reader email address (required)"}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
                placeholder="reader@civicdispatch.org"
                error={emailError}
                hint={
                  isZh
                    ? "用于登录阅读队列同步、接收捐助电子收据及所选简报"
                    : "Used for reading-queue sync, contribution receipts, and beat newsletters"
                }
              />

              <GdnTextField
                id="gdn-supporter-name"
                label={isZh ? "支持者署名（必填）" : "Supporter display name (required)"}
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (nameError) setNameError(null);
                }}
                placeholder={isZh ? "例如：林清语 / Claire Bennett" : "e.g. Claire Bennett"}
                error={nameError}
              />

              {receiptCode ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--gdn-positive-soft)",
                    borderColor: "var(--gdn-positive)",
                    color: "var(--gdn-positive-ink)",
                  }}
                  className="flex items-start gap-2.5 border p-3.5 text-xs font-bold"
                >
                  <GdnIcon icon={CheckCircle2} size="md" className="mt-0.5" />
                  <div className="min-w-0 space-y-0.5">
                    <div>
                      {isZh
                        ? `资助方案已确认：£${amount}${cadenceUnit}（回执编号 ${receiptCode}）`
                        : `Supporter pledge confirmed: £${amount}${cadenceUnit} (Ref ${receiptCode})`}
                    </div>
                    <div className="font-medium opacity-90">
                      {isZh
                        ? `已向 ${email} 发送登录链接与 ${activeBeatCount} 份支柱简报订阅确认。`
                        : `Sign-in link and ${activeBeatCount} newsletter confirmations dispatched to ${email}.`}
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span
                  style={{ color: "var(--gdn-ink-muted)" }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold"
                >
                  <GdnIcon icon={ShieldCheck} size="sm" />
                  <span>
                    {isZh
                      ? "独立公共信托托管 · 零第三方追踪"
                      : "Independent public trust · Zero ad trackers"}
                  </span>
                </span>

                <GdnButton type="submit" variant="yellow" size="lg" loading={submitting}>
                  <span>
                    {submitting
                      ? isZh
                        ? "正在验证并确认…"
                        : "Confirming pledge…"
                      : isZh
                        ? `确认 £${amount}${cadenceUnit} 支持并登录`
                        : `Support £${amount}${cadenceUnit} & Continue`}
                  </span>
                  {!submitting ? <GdnIcon icon={ArrowRight} size="sm" /> : null}
                </GdnButton>
              </div>
            </form>
          </section>

          {/* Right 5 Columns: 5-Pillar Newsletter Beat Toggles */}
          <aside className="min-w-0 lg:col-span-5">
            <section
              style={{
                backgroundColor: "var(--gdn-bg-card)",
                borderColor: "var(--gdn-border)",
              }}
              className="gdn-rule-double space-y-4 border p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2
                    style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                    className="inline-flex items-center gap-1.5 text-lg font-bold"
                  >
                    <GdnIcon icon={Mail} size="sm" />
                    <span>{isZh ? "五支柱邮件简报" : "5-Pillar Newsletters"}</span>
                  </h2>
                  <p style={{ color: "var(--gdn-ink-muted)" }} className="text-xs">
                    {isZh
                      ? `已开启 ${activeBeatCount} / 5 个编辑部精选栏目`
                      : `${activeBeatCount} of 5 editorial briefings active`}
                  </p>
                </div>
                <GdnPillarBadge tone="navy">{activeBeatCount}/5</GdnPillarBadge>
              </div>

              <div className="space-y-2.5">
                {BEAT_NEWSLETTERS.map((nl) => {
                  const pm = GDN_PILLARS[nl.pillar];
                  const isOn = beats[nl.pillar];
                  return (
                    <div
                      key={nl.pillar}
                      style={{
                        backgroundColor: isOn ? pm.softVar : "var(--gdn-bg-subtle)",
                        borderColor: "var(--gdn-border)",
                        borderLeftColor: pm.barVar,
                      }}
                      className="gdn-control-motion flex min-w-0 items-start justify-between gap-3 border border-l-4 p-3.5"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            style={{ color: pm.inkVar }}
                            className="text-[10px] font-extrabold tracking-[0.05em] uppercase"
                          >
                            {pm.label[locale]}
                          </span>
                          <span
                            style={{ color: "var(--gdn-ink-muted)" }}
                            className="text-[10px] font-semibold"
                          >
                            · {nl.cadence[locale]}
                          </span>
                        </div>
                        <div
                          style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                          className="text-sm font-bold"
                        >
                          {nl.title[locale]}
                        </div>
                        <p
                          style={{ color: "var(--gdn-ink-secondary)" }}
                          className="text-[11px] leading-snug"
                        >
                          {nl.desc[locale]}
                        </p>
                      </div>
                      <GdnSwitch
                        checked={isOn}
                        pillar={nl.pillar}
                        onChange={(next) =>
                          setBeats((prev) => ({
                            ...prev,
                            [nl.pillar]: next,
                          }))
                        }
                        ariaLabel={
                          isZh ? `切换订阅 ${nl.title.zh}` : `Toggle ${nl.title.en} newsletter`
                        }
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
