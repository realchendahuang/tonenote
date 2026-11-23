import {
  ArrowRight,
  GraduationCap,
  HeartPulse,
  Home,
  IdCard,
  RotateCcw,
  Search,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import {
  CivicShieldMark,
  SgdsBadge,
  SgdsButton,
  SgdsCallout,
  SgdsCard,
  SgdsLanguageBar,
  SgdsMasthead,
  type SgvLangCode,
} from "../primitives";

type ServiceCategory = "all" | "housing" | "identity" | "health" | "learning";

export default function GovSingaporeLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [lang, setLang] = React.useState<SgvLangCode>(isZh ? "zh" : "en");
  const [category, setCategory] = React.useState<ServiceCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedService, setSelectedService] = React.useState<string | null>(null);

  const heroSubtitleByLang: Record<SgvLangCode, string> = {
    en: "One trusted digital front door for housing grants, healthcare subsidies, CivicPass identity, and lifelong learning credits.",
    zh: "一站式可信赖公共数字政务门户：便捷办理住房津贴、医疗补贴、CivicPass 数字身份与终身学习积分。",
    ms: "Satu gerbang digital dipercayai untuk geran perumahan, subsidi kesihatan, CivicPass dan kredit pembelajaran.",
    ta: "வீட்டு உதவித்தொகை, சுகாதார மானியம், CivicPass மற்றும் வாழ்நாள் கற்றலுக்கான நம்பகமான பொது இணையதளம்.",
  };

  const services = [
    {
      id: "srv-housing",
      cat: "housing" as const,
      agency: "Housing & Urban Board",
      eta: { zh: "约 5 分钟 · 支持预填", en: "~5 mins · MyData Ready" },
      title: { zh: "家庭购屋津贴与租赁资格评估", en: "Family Housing Grant & Eligibility" },
      desc: {
        zh: "通过 CivicPass 自动核验家庭收入与居住年限，在线提交首次购屋津贴或社区组屋更新申请。",
        en: "Verify household income via CivicPass MyData pre-fill to apply for first-time housing grants online.",
      },
      icon: <Home size={18} />,
    },
    {
      id: "srv-civicpass",
      cat: "identity" as const,
      agency: "Digital Identity Office",
      eta: { zh: "即时生效 · 二维码", en: "Instant · QR Verified" },
      title: { zh: "CivicPass 数字身份与电子证照", en: "CivicPass Digital ID & e-Cards" },
      desc: {
        zh: "管理手机生物识别绑定、授权第三方数据核填记录，并随时查询近 90 天安全登录审计日志。",
        en: "Manage mobile biometric sign-in, review MyData sharing consents, and audit 90-day access logs.",
      },
      icon: <IdCard size={18} />,
    },
    {
      id: "srv-health",
      cat: "health" as const,
      agency: "Public Health Services",
      eta: { zh: "3 个工作日批复", en: "3 working days" },
      title: { zh: "社区医疗补贴与家庭诊所登记", en: "Community Health Subsidy & Clinic" },
      desc: {
        zh: "为长者与家庭成员查询综合诊疗所补贴等级、预约免费健康筛查并同步电子疫苗证明。",
        en: "Check polyclinic subsidy tiers for seniors and families, book screenings, and sync health records.",
      },
      icon: <HeartPulse size={18} />,
    },
    {
      id: "srv-skills",
      cat: "learning" as const,
      agency: "Lifelong Skills Council",
      eta: { zh: "即时抵扣 · 学分", en: "Instant Claim · Credits" },
      title: { zh: "公民终身学习积分申领与课程查询", en: "Lifelong Learning Credit Claims" },
      desc: {
        zh: "查询个人年度技能提升补贴余额，在线核销认证数字工程、护理与多语种进修课程费用。",
        en: "Check available learning credit balances and submit fee claims for accredited upskilling courses.",
      },
      icon: <GraduationCap size={18} />,
    },
  ];

  const visibleServices = services.filter((s) => {
    if (category !== "all" && s.cat !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      s.title.zh.toLowerCase().includes(q) ||
      s.title.en.toLowerCase().includes(q) ||
      s.desc.zh.toLowerCase().includes(q) ||
      s.desc.en.toLowerCase().includes(q) ||
      s.agency.toLowerCase().includes(q)
    );
  });

  return (
    <div
      style={{
        backgroundColor: "var(--sgv-bg-canvas)",
        color: "var(--sgv-ink)",
        fontFamily: "var(--sgv-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Signature Expandable SGDS Official Masthead */}
      <SgdsMasthead locale={locale} />

      {/* Agency Header & Four-Language Bar */}
      <header
        style={{
          backgroundColor: "var(--sgv-bg-surface)",
          borderColor: "var(--sgv-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <CivicShieldMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold tracking-tight">
                {isZh ? "Meridian 公共数字政务" : "Meridian Civic Digital Services"}
              </div>
              <div
                style={{ color: "var(--sgv-ink-muted)", fontFamily: "var(--sgv-font-mono)" }}
                className="truncate text-[11px]"
              >
                services.meridiancivic.example
              </div>
            </div>
          </div>

          <SgdsLanguageBar
            value={lang}
            onChange={setLang}
            ariaLabel={isZh ? "选择门户语种" : "Portal language"}
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Deep Civic Navy Institutional Hero */}
        <SgdsCard variant="navy" className="space-y-5 p-6 sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-3.5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{
                    backgroundColor: "var(--sgv-navy-surface)",
                    borderColor: "var(--sgv-navy-border)",
                    color: "var(--sgv-ink-on-navy)",
                    borderRadius: "var(--sgv-radius-xs)",
                  }}
                  className="inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-semibold"
                >
                  <ShieldCheck size={13} />
                  {isZh ? "SGDS 无障碍公共门户" : "SGDS Accessible Civic Portal"}
                </span>
                <span
                  style={{ color: "var(--sgv-navy-muted)", fontFamily: "var(--sgv-font-mono)" }}
                  className="text-xs"
                >
                  WCAG 2.1 AA · 4 Languages
                </span>
              </div>

              <h1 className="text-2xl leading-[1.2] font-bold tracking-[-0.025em] sm:text-3xl">
                {isZh
                  ? "明晰、可信、面向每一位居民的数字公共服务"
                  : "Clear, trustworthy digital public services for every resident."}
              </h1>

              <p
                style={{ color: "var(--sgv-navy-muted)" }}
                className="max-w-2xl text-sm leading-relaxed"
              >
                {heroSubtitleByLang[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <SgdsButton
                  variant="primary"
                  size="md"
                  onClick={() =>
                    setSelectedService(
                      isZh
                        ? "已启动 CivicPass 身份核验通道（演示模式）。"
                        : "CivicPass authentication gateway ready (clean-room preview)."
                    )
                  }
                >
                  <span>{isZh ? "使用 CivicPass 登录办理" : "Log in with CivicPass"}</span>
                  <ArrowRight size={15} />
                </SgdsButton>
                <button
                  type="button"
                  onClick={() => setCategory("housing")}
                  style={{
                    backgroundColor: "var(--sgv-navy-surface)",
                    borderColor: "var(--sgv-navy-border)",
                    color: "var(--sgv-ink-on-navy)",
                    borderRadius: "var(--sgv-radius-sm)",
                  }}
                  className="sgv-ctrl sgv-focus h-9 cursor-pointer border px-4 text-sm font-semibold"
                >
                  {isZh ? "浏览津贴资格" : "Check Grant Eligibility"}
                </button>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--sgv-navy-surface)",
                borderColor: "var(--sgv-navy-border)",
                borderRadius: "var(--sgv-radius-md)",
              }}
              className="min-w-0 space-y-2.5 border p-4 lg:col-span-4"
            >
              <div className="text-xs font-bold tracking-wide uppercase">
                {isZh ? "今日公共服务运行指标" : "Live Public Service Metrics"}
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div
                    style={{ fontFamily: "var(--sgv-font-mono)" }}
                    className="sgv-tabular text-lg font-bold"
                  >
                    99.96%
                  </div>
                  <div style={{ color: "var(--sgv-navy-muted)" }}>
                    {isZh ? "e-Service 可用率" : "e-Service Uptime"}
                  </div>
                </div>
                <div>
                  <div
                    style={{ fontFamily: "var(--sgv-font-mono)" }}
                    className="sgv-tabular text-lg font-bold"
                  >
                    3.2 min
                  </div>
                  <div style={{ color: "var(--sgv-navy-muted)" }}>
                    {isZh ? "平均预填耗时" : "Median Filing"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SgdsCard>

        {selectedService ? (
          <SgdsCallout
            tone="crimson"
            title={isZh ? "快捷办事引导" : "Quick e-Service Action"}
            description={selectedService}
          />
        ) : (
          <SgdsCallout
            tone="info"
            title={
              isZh
                ? "2026 年度社区生活与节能补助开放申领"
                : "2026 Community & Household Rebate Open"
            }
            description={
              isZh
                ? "符合条件的家庭即日起可通过 CivicPass 在线确认账户信息，补贴将于核准后 5 个工作日内发放。"
                : "Eligible households may confirm payout details via CivicPass; disbursements settle within 5 working days."
            }
          />
        )}

        {/* Searchable e-Service Directory */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", zh: "全部服务", en: "All Services" },
                  { id: "housing", zh: "住房津贴", en: "Housing" },
                  { id: "identity", zh: "数字身份", en: "Identity" },
                  { id: "health", zh: "医疗健康", en: "Healthcare" },
                  { id: "learning", zh: "终身学习", en: "Learning" },
                ] as const
              ).map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategory(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--sgv-primary)" : "var(--sgv-bg-surface)",
                      color: active ? "var(--sgv-ink-on-primary)" : "var(--sgv-ink-secondary)",
                      borderColor: active ? "var(--sgv-primary)" : "var(--sgv-border)",
                      borderRadius: "var(--sgv-radius-sm)",
                    }}
                    className="sgv-ctrl sgv-focus cursor-pointer border px-3 py-1.5 text-xs font-semibold"
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                size={14}
                style={{ color: "var(--sgv-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={isZh ? "搜索公共服务" : "Search public services"}
                placeholder={
                  isZh ? "搜索住房、医疗、学习积分..." : "Search housing, health, credits..."
                }
                style={{
                  backgroundColor: "var(--sgv-bg-surface)",
                  color: "var(--sgv-ink)",
                  borderColor: "var(--sgv-border-strong)",
                  borderRadius: "var(--sgv-radius-sm)",
                }}
                className="sgv-ctrl sgv-focus h-9 w-full border pr-3 pl-8 text-xs sm:text-[13px]"
              />
            </div>
          </div>

          {visibleServices.length === 0 ? (
            <SgdsCard variant="surface" className="space-y-3 p-8 text-center">
              <p style={{ color: "var(--sgv-ink-muted)" }} className="text-sm">
                {isZh ? "没有匹配的公共 e-Service 条目。" : "No matching public e-services found."}
              </p>
              <SgdsButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                }}
              >
                <RotateCcw size={13} />
                {isZh ? "查看全部服务" : "Reset search"}
              </SgdsButton>
            </SgdsCard>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {visibleServices.map((srv) => (
                <SgdsCard
                  key={srv.id}
                  variant="surface"
                  className="flex flex-col justify-between gap-4 p-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        style={{
                          backgroundColor: "var(--sgv-navy-soft)",
                          color: "var(--sgv-navy-ink)",
                          borderColor: "var(--sgv-navy-border)",
                          borderRadius: "var(--sgv-radius-sm)",
                        }}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center border"
                      >
                        {srv.icon}
                      </span>
                      <SgdsBadge tone="navy" variant="soft">
                        {isZh ? srv.eta.zh : srv.eta.en}
                      </SgdsBadge>
                    </div>
                    <div>
                      <div
                        style={{ color: "var(--sgv-ink-muted)" }}
                        className="text-[11px] font-semibold"
                      >
                        {srv.agency}
                      </div>
                      <h2 className="mt-0.5 text-base font-bold">
                        {isZh ? srv.title.zh : srv.title.en}
                      </h2>
                    </div>
                    <p
                      style={{ color: "var(--sgv-ink-secondary)" }}
                      className="text-xs leading-relaxed sm:text-[13px]"
                    >
                      {isZh ? srv.desc.zh : srv.desc.en}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedService(
                          isZh
                            ? `已选择「${srv.title.zh}」，可通过下方多语种步骤表单或 CivicPass 直接进入办理。`
                            : `Selected "${srv.title.en}". Proceed via the multilingual civic stepper or CivicPass.`
                        )
                      }
                      style={{ color: "var(--sgv-link)", borderRadius: "var(--sgv-radius-xs)" }}
                      className="sgv-ctrl sgv-focus inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold underline underline-offset-2 sm:text-[13px]"
                    >
                      <span>{isZh ? "在线办理此项服务" : "Start e-Service"}</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </SgdsCard>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
