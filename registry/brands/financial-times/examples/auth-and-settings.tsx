import * as React from "react";
import {
  Bell,
  Building2,
  Check,
  CheckCircle2,
  KeyRound,
  Mail,
  ShieldCheck,
} from "lucide-react";
import {
  FtoButton,
  FtoCard,
  FtoIcon,
  FtoKicker,
  FtoMastheadBar,
  FtoSwitch,
  FtoTextField,
  type FtoLocale,
} from "../primitives";

type PassTier = "standard" | "institutional";

export default function FinancialTimesAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: FtoLocale;
}) {
  const isZh = locale === "zh";
  const [tier, setTier] = React.useState<PassTier>("institutional");
  const [billing, setBilling] = React.useState<"annual" | "monthly">("annual");

  // Subscriber Sign-In / Pass Activation Validation State
  const [email, setEmail] = React.useState("lin.che@meridian-capital.co.uk");
  const [accessCode, setAccessCode] = React.useState("ML-DESK-2026");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [codeError, setCodeError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [verifiedNotice, setVerifiedNotice] = React.useState<string | null>(null);

  // Dispatch & Edition Delivery Preferences
  const [prefs, setPrefs] = React.useState({
    morningBrief: true,
    sovereignFlash: true,
    claretOpinion: true,
    latePdf: false,
    rateAlertSms: false,
  });

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError(
        isZh
          ? "请输入有效的机构或个人订阅邮箱（例如 name@firm.co.uk）。"
          : "Enter a valid subscriber email address (e.g. name@firm.co.uk)."
      );
      hasErr = true;
    } else {
      setEmailError(null);
    }

    if (tier === "institutional" && accessCode.trim().length < 6) {
      setCodeError(
        isZh
          ? "机构许可证编号至少需要 6 位字符（例如 ML-DESK-2026）。"
          : "Institutional seat code must be at least 6 characters (e.g. ML-DESK-2026)."
      );
      hasErr = true;
    } else {
      setCodeError(null);
    }

    if (hasErr) {
      setVerifiedNotice(null);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setVerifiedNotice(
        isZh
          ? `已核验 ${email.trim()} 的${tier === "institutional" ? "机构研究席位" : "标准数字通行证"}，早晚报推送配置已同步。`
          : `Verified ${tier === "institutional" ? "Institutional Desk Seat" : "Standard Digital Pass"} for ${email.trim()}. Delivery preferences synced.`
      );
    }, 650);
  };

  const triggerSampleErrors = () => {
    setEmail("invalid-desk-address");
    setAccessCode("ML");
    setTier("institutional");
    setEmailError(
      isZh
        ? "请输入有效的机构或个人订阅邮箱（例如 name@firm.co.uk）。"
        : "Enter a valid subscriber email address (e.g. name@firm.co.uk)."
    );
    setCodeError(
      isZh
        ? "机构许可证编号至少需要 6 位字符（例如 ML-DESK-2026）。"
        : "Institutional seat code must be at least 6 characters (e.g. ML-DESK-2026)."
    );
    setVerifiedNotice(null);
  };

  const tiers: {
    id: PassTier;
    title: { zh: string; en: string };
    badge: { zh: string; en: string };
    priceAnnual: string;
    priceMonthly: string;
    perks: { zh: string[]; en: string[] };
  }[] = [
    {
      id: "standard",
      title: { zh: "标准数字大报", en: "Standard Digital" },
      badge: { zh: "个人读者", en: "INDIVIDUAL" },
      priceAnnual: "£32 / mo",
      priceMonthly: "£39 / mo",
      perks: {
        zh: ["全站三文鱼大报深度文章与音频版", "每日 First Ledger 06:00 宏观早报", "每月 10 篇免费赠阅文章额度"],
        en: [
          "Full broadsheet journalism & audio editions",
          "Daily 06:00 GMT First Ledger briefing",
          "10 subscriber gift articles every month",
        ],
      },
    },
    {
      id: "institutional",
      title: { zh: "机构研究席位", en: "Institutional Desk" },
      badge: { zh: "推荐 · 含数据实验室", en: "RECOMMENDED · DATA LAB" },
      priceAnnual: "£58 / mo",
      priceMonthly: "£69 / mo",
      perks: {
        zh: [
          "含标准版全部权益及主权债收益率数据下载",
          "多终端机构席位 SSO 单点登录与合规定制存档",
          "无限次研报分享与伦敦/纽约/东京盘中快讯",
        ],
        en: [
          "All Standard benefits plus sovereign curve CSV exports",
          "Enterprise SSO seats & compliance archive feeds",
          "Unlimited briefing shares & live London/NY/Tokyo alerts",
        ],
      },
    },
  ];

  const deliveryRows: {
    key: keyof typeof prefs;
    title: { zh: string; en: string };
    desc: { zh: string; en: string };
    cadence: string;
  }[] = [
    {
      key: "morningBrief",
      title: { zh: "First Ledger 晨间全球宏观早报", en: "First Ledger Morning Briefing" },
      desc: {
        zh: "每日伦敦开盘前汇总隔夜亚美债市、央行表态与并购动态",
        en: "Pre-London digest covering overnight sovereigns, central banks, and M&A",
      },
      cadence: "06:00 GMT",
    },
    {
      key: "sovereignFlash",
      title: { zh: "主权债拍卖与利率异动快报", en: "Sovereign Auction & Rate Flash" },
      desc: {
        zh: "美债、英债、德债 10Y 收益率单日波动超 8 bps 时即时提醒",
        en: "Triggered when US, UK, or DE 10Y yields move more than 8 bps intraday",
      },
      cadence: "REAL-TIME",
    },
    {
      key: "claretOpinion",
      title: { zh: "酒红周报：编辑部深度评论精选", en: "Claret Weekly: Opinion & Lex Digest" },
      desc: {
        zh: "每周六早晨汇总本周社论委员会与首席评论员精选长文",
        en: "Saturday compilation of Editorial Board leaders and Lex notes",
      },
      cadence: "SAT 08:00",
    },
    {
      key: "latePdf",
      title: { zh: "晚报印刷版面高清晰 PDF 归档", en: "Late-Edition Print Replica PDF" },
      desc: {
        zh: "完整保留三文鱼纸多栏排版，支持离线平板批注",
        en: "Full multi-column salmon-paper layout archived for offline tablet reading",
      },
      cadence: "22:30 GMT",
    },
    {
      key: "rateAlertSms",
      title: { zh: "央行议息决议高优先级短信", en: "Central Bank Decision Priority SMS" },
      desc: {
        zh: "美联储、英格兰银行与欧洲央行利率决议发布 60 秒内送达",
        en: "Delivered within 60 seconds of Fed, BoE, and ECB policy statements",
      },
      cadence: "FOMC / BOE",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--fto-bg)",
        color: "var(--fto-ink)",
        fontFamily: "var(--fto-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-12"
    >
      <FtoMastheadBar
        locale={locale}
        editionLabel={isZh ? "订阅通行证与早晚报管理" : "SUBSCRIBER PASS & EDITION SETTINGS"}
        rightSlot={
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold">
            <FtoIcon icon={ShieldCheck} size="xs" />
            <span>SSO · WCAG AA</span>
          </span>
        }
      />

      <main className="mx-auto max-w-6xl space-y-7 px-4 pt-7 sm:px-6">
        {/* Tier Selector Section */}
        <section className="space-y-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <FtoKicker tone="claret">{isZh ? "订阅通行证" : "DIGITAL ACCESS TIERS"}</FtoKicker>
              <h1
                style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                className="mt-1 text-2xl font-bold tracking-[-0.02em] sm:text-3xl"
              >
                {isZh ? "选择您的《子午财经报》数字席位" : "Choose Your Meridian Ledger Access"}
              </h1>
            </div>

            <div
              style={{
                backgroundColor: "var(--fto-bg-tint)",
                borderColor: "var(--fto-border-strong)",
              }}
              className="inline-flex self-start border p-0.5"
            >
              {(["annual", "monthly"] as const).map((cycle) => {
                const active = billing === cycle;
                return (
                  <button
                    key={cycle}
                    type="button"
                    onClick={() => setBilling(cycle)}
                    style={{
                      backgroundColor: active ? "var(--fto-bg-slate)" : "transparent",
                      color: active ? "var(--fto-ink-on-slate)" : "var(--fto-ink-strong)",
                    }}
                    className="fto-press-motion cursor-pointer px-3 py-1.5 text-xs font-bold focus-visible:outline-none focus-visible:shadow-[var(--fto-shadow-focus)]"
                  >
                    {cycle === "annual"
                      ? isZh
                        ? "按年付（省 18%）"
                        : "Annual (Save 18%)"
                      : isZh
                        ? "按月付"
                        : "Monthly"}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {tiers.map((item) => {
              const selected = tier === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTier(item.id)}
                  style={{
                    backgroundColor: selected ? "var(--fto-bg-card)" : "var(--fto-bg-tint)",
                    borderColor: selected ? "var(--fto-teal)" : "var(--fto-border-strong)",
                    borderTopWidth: "3px",
                    borderTopColor: selected ? "var(--fto-teal)" : "var(--fto-border-ink)",
                  }}
                  className="fto-press-motion flex min-w-0 cursor-pointer flex-col justify-between border p-5 text-left focus-visible:outline-none focus-visible:shadow-[var(--fto-shadow-focus)]"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <FtoKicker tone={selected ? "teal" : "neutral"} solid={selected}>
                        {isZh ? item.badge.zh : item.badge.en}
                      </FtoKicker>
                      <span
                        style={{
                          color: "var(--fto-ink-strong)",
                          fontFamily: "var(--fto-font-mono)",
                        }}
                        className="fto-tabular text-lg font-bold"
                      >
                        {billing === "annual" ? item.priceAnnual : item.priceMonthly}
                      </span>
                    </div>

                    <div
                      style={{
                        fontFamily: "var(--fto-font-serif)",
                        color: "var(--fto-ink-strong)",
                      }}
                      className="text-xl font-bold"
                    >
                      {isZh ? item.title.zh : item.title.en}
                    </div>

                    <ul className="space-y-2 pt-1">
                      {(isZh ? item.perks.zh : item.perks.en).map((perk) => (
                        <li
                          key={perk}
                          style={{ color: "var(--fto-ink-secondary)" }}
                          className="flex items-start gap-2 text-xs leading-relaxed"
                        >
                          <FtoIcon
                            icon={Check}
                            size="xs"
                            className="mt-0.5 text-[var(--fto-teal)]"
                          />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom Grid: Validated Subscriber Sign-In (6 cols) + Briefing Switches (6 cols) */}
        <section className="grid gap-6 lg:grid-cols-12">
          <FtoCard surface="card" topRule="teal" className="space-y-5 p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                  className="inline-flex items-center gap-2 text-xl font-bold"
                >
                  <FtoIcon icon={KeyRound} size="md" />
                  <span>{isZh ? "订阅通行证核验登录" : "Subscriber Pass Sign-In"}</span>
                </h2>
                <p style={{ color: "var(--fto-ink-muted)" }} className="mt-0.5 text-xs">
                  {isZh
                    ? "支持企业域名 SSO 单点核验与实时表单校验。"
                    : "Supports institutional domain SSO with explicit inline validation."}
                </p>
              </div>
              <FtoButton variant="ghost" size="sm" onClick={triggerSampleErrors}>
                <span>{isZh ? "测试校验错误" : "Test Errors"}</span>
              </FtoButton>
            </div>

            <form onSubmit={handleVerifySubmit} noValidate className="space-y-4">
              <FtoTextField
                id="fto-sub-email"
                type="email"
                label={isZh ? "工作或订阅邮箱" : "Work or Subscriber Email"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
                placeholder="analyst@firm.co.uk"
                hint={
                  isZh
                    ? "机构席位邮箱将自动识别所属券商或资管团队"
                    : "Institutional email domains automatically match corporate seats"
                }
                error={emailError}
              />

              {tier === "institutional" ? (
                <FtoTextField
                  id="fto-sub-code"
                  type="text"
                  label={isZh ? "机构席位许可证号" : "Institutional Seat Code"}
                  value={accessCode}
                  onChange={(e) => {
                    setAccessCode(e.target.value);
                    if (codeError) setCodeError(null);
                  }}
                  placeholder="ML-DESK-2026"
                  hint={
                    isZh
                      ? "可在机构管理员欢迎函中查询（至少 6 位字符）"
                      : "Provided in your desk administrator welcome letter (min. 6 chars)"
                  }
                  error={codeError}
                />
              ) : null}

              {verifiedNotice ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--fto-jade-soft)",
                    borderColor: "var(--fto-jade)",
                    color: "var(--fto-jade)",
                  }}
                  className="flex items-start gap-2 border-l-3 p-3 text-xs font-semibold"
                >
                  <FtoIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                  <span>{verifiedNotice}</span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <FtoButton type="submit" variant="teal" loading={submitting}>
                  <FtoIcon icon={Mail} size="sm" />
                  <span>
                    {submitting
                      ? isZh
                        ? "核验席位中..."
                        : "Verifying Seat..."
                      : isZh
                        ? "验证并激活通行证"
                        : "Verify & Activate Pass"}
                  </span>
                </FtoButton>
                <FtoButton
                  variant="outline"
                  onClick={() => {
                    setEmail("lin.che@meridian-capital.co.uk");
                    setAccessCode("ML-DESK-2026");
                    setEmailError(null);
                    setCodeError(null);
                    setVerifiedNotice(null);
                  }}
                >
                  <FtoIcon icon={Building2} size="sm" />
                  <span>{isZh ? "恢复示例账号" : "Restore Sample"}</span>
                </FtoButton>
              </div>
            </form>
          </FtoCard>

          {/* Briefing & Edition Delivery Matrix */}
          <FtoCard surface="card" topRule="claret" className="space-y-4 p-5 sm:p-6 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                className="inline-flex items-center gap-2 text-xl font-bold"
              >
                <FtoIcon icon={Bell} size="md" />
                <span>{isZh ? "早晚报与行情提醒偏好" : "Briefing & Alert Dispatch"}</span>
              </h2>
              <span
                style={{ color: "var(--fto-claret)", fontFamily: "var(--fto-font-mono)" }}
                className="fto-tabular text-xs font-bold"
              >
                {Object.values(prefs).filter(Boolean).length} / {deliveryRows.length}{" "}
                {isZh ? "已启用" : "ACTIVE"}
              </span>
            </div>

            <div
              style={{ borderColor: "var(--fto-border)" }}
              className="divide-y divide-[var(--fto-border)]"
            >
              {deliveryRows.map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ color: "var(--fto-ink-strong)" }}
                        className="text-xs font-bold"
                      >
                        {isZh ? row.title.zh : row.title.en}
                      </span>
                      <span
                        style={{
                          backgroundColor: "var(--fto-bg-tint)",
                          color: "var(--fto-ink-muted)",
                          fontFamily: "var(--fto-font-mono)",
                        }}
                        className="px-1.5 py-0.5 text-[10px] font-semibold"
                      >
                        {row.cadence}
                      </span>
                    </div>
                    <p style={{ color: "var(--fto-ink-muted)" }} className="text-[11.5px]">
                      {isZh ? row.desc.zh : row.desc.en}
                    </p>
                  </div>
                  <FtoSwitch
                    checked={prefs[row.key]}
                    onChange={() => togglePref(row.key)}
                    ariaLabel={isZh ? row.title.zh : row.title.en}
                  />
                </div>
              ))}
            </div>
          </FtoCard>
        </section>
      </main>
    </div>
  );
}
