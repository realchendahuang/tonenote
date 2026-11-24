import {
  ArrowRight,
  Baby,
  Building2,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Home,
  IdCard,
  RotateCcw,
  Search,
  ShieldCheck,
  Users,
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
type NavTab = "services" | "moments" | "agencies" | "support";
type LifeMomentId = "home" | "family" | "seniors" | "skills";

interface LifeMoment {
  id: LifeMomentId;
  cat: ServiceCategory;
  step: string;
  zh: string;
  en: string;
  agencyCount: number;
  summary: { zh: string; en: string };
}

const LIFE_MOMENTS: LifeMoment[] = [
  {
    id: "home",
    cat: "housing",
    step: "01",
    zh: "首次置业与组屋津贴",
    en: "Buying Your First Home",
    agencyCount: 3,
    summary: {
      zh: "联动住房局、公积金与税务资料，一次预填完成购屋资格与津贴评估。",
      en: "Bundle housing eligibility, CPF grant checks, and residency proof in one filing.",
    },
  },
  {
    id: "family",
    cat: "identity",
    step: "02",
    zh: "新生儿登记与家庭福利",
    en: "Welcoming a New Child",
    agencyCount: 4,
    summary: {
      zh: "在线办理出生电子证照、儿童储蓄账户开户与托育津贴申领。",
      en: "Register digital birth certificates, child development accounts, and preschool subsidies.",
    },
  },
  {
    id: "seniors",
    cat: "health",
    step: "03",
    zh: "乐龄医疗与居家康养",
    en: "Active Ageing & Care",
    agencyCount: 3,
    summary: {
      zh: "查询综合诊疗所补贴、社区无障碍改造补助与长者疫苗接种记录。",
      en: "Access polyclinic subsidies, home safety rebates, and preventive health screenings.",
    },
  },
  {
    id: "skills",
    cat: "learning",
    step: "04",
    zh: "职场进修与技能积分",
    en: "Mid-Career Upskilling",
    agencyCount: 2,
    summary: {
      zh: "即时查看年度学习补贴余额并直接抵扣认证课程学费。",
      en: "Redeem annual learning credits directly with accredited training providers.",
    },
  },
];

export default function GovSingaporeLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [lang, setLang] = React.useState<SgvLangCode>(isZh ? "zh" : "en");
  const [activeNav, setActiveNav] = React.useState<NavTab>("services");
  const [activeMoment, setActiveMoment] = React.useState<LifeMomentId>("home");
  const [category, setCategory] = React.useState<ServiceCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedService, setSelectedService] = React.useState<string | null>(null);
  const [qrVerified, setQrVerified] = React.useState(false);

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

  const navItems: { id: NavTab; zh: string; en: string }[] = [
    { id: "services", zh: "公共服务", en: "Services" },
    { id: "moments", zh: "人生阶段", en: "Life Moments" },
    { id: "agencies", zh: "政府机构", en: "Agencies" },
    { id: "support", zh: "帮助与支持", en: "Support" },
  ];

  const activeMomentObj = LIFE_MOMENTS.find((m) => m.id === activeMoment) ?? LIFE_MOMENTS[0];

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

      {/* Authentic SGDS Mainnav Header with Brand, Primary <nav>, & 4-Language Switcher */}
      <header
        style={{
          backgroundColor: "var(--sgv-bg-surface)",
          borderColor: "var(--sgv-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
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

          <nav
            aria-label={isZh ? "公共政务主导航" : "Main civic navigation"}
            className="flex flex-wrap items-center gap-1 sm:gap-2"
          >
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    if (item.id === "services") setCategory("all");
                    if (item.id === "moments") setCategory(activeMomentObj.cat);
                  }}
                  style={{
                    color: active ? "var(--sgv-primary-ink)" : "var(--sgv-ink-secondary)",
                    borderBottomColor: active ? "var(--sgv-primary)" : "transparent",
                  }}
                  className="sgv-ctrl sgv-focus cursor-pointer border-b-2 px-2.5 py-1.5 text-xs font-bold sm:text-[13px]"
                >
                  {isZh ? item.zh : item.en}
                </button>
              );
            })}
          </nav>

          <SgdsLanguageBar
            value={lang}
            onChange={setLang}
            ariaLabel={isZh ? "选择门户语种" : "Portal language"}
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-7 px-4 py-6 sm:px-6">
        {/* Deep Civic Navy Institutional Hero + Vector CivicPass QR Verification Card */}
        <SgdsCard variant="navy" className="relative overflow-hidden p-6 sm:p-8">
          <div
            style={{ backgroundColor: "var(--sgv-crimson-anchor)" }}
            className="absolute top-0 right-0 left-0 h-1"
            aria-hidden="true"
          />
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-7">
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
                  {isZh ? "统一公民数字政务入口" : "Unified Resident e-Services"}
                </span>
                <span
                  style={{ color: "var(--sgv-navy-muted)", fontFamily: "var(--sgv-font-mono)" }}
                  className="text-xs"
                >
                  EN · 中文 · Bahasa · தமிழ்
                </span>
              </div>

              <h1 className="text-2xl leading-[1.18] font-bold tracking-[-0.025em] sm:text-4xl">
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
                  onClick={() => {
                    setQrVerified(true);
                    setSelectedService(
                      isZh
                        ? "CivicPass 数字身份会话已就绪，可直接进入住房、医疗与学习积分在线办理。"
                        : "CivicPass session verified. You may proceed directly to MyData pre-filled e-services."
                    );
                  }}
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

            {/* Clean Vector SVG CivicPass QR Quick-Auth Visual */}
            <div
              style={{
                backgroundColor: "var(--sgv-navy-surface)",
                borderColor: "var(--sgv-navy-border)",
                borderRadius: "var(--sgv-radius-md)",
              }}
              className="min-w-0 border p-4 sm:p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-2 pb-3">
                <div>
                  <div className="text-xs font-bold tracking-wide uppercase">
                    {isZh ? "CivicPass 扫码极速预填" : "CivicPass Instant QR"}
                  </div>
                  <div style={{ color: "var(--sgv-navy-muted)" }} className="mt-0.5 text-[11px]">
                    {isZh
                      ? "免重复填写 · 260+ 项政府表单互通"
                      : "MyData pre-fill across 260+ forms"}
                  </div>
                </div>
                <span
                  style={{
                    backgroundColor: qrVerified ? "#0a6c32" : "var(--sgv-crimson-anchor)",
                    color: "#ffffff",
                    borderRadius: "var(--sgv-radius-xs)",
                  }}
                  className="shrink-0 px-2 py-0.5 font-mono text-[10px] font-bold"
                >
                  {qrVerified ? (isZh ? "已核验" : "VERIFIED") : "MYDATA"}
                </span>
              </div>

              <div className="flex items-center gap-4">
                {/* Crisp Geometric Vector CivicPass QR SVG with Centered Shield */}
                <button
                  type="button"
                  onClick={() => {
                    setQrVerified((v) => !v);
                    setSelectedService(
                      isZh
                        ? "已通过 CivicPass 扫码同步住址与家庭核验资料（会话 #CP-8410）。"
                        : "CivicPass QR synced verified residency and household profile (Session #CP-8410)."
                    );
                  }}
                  aria-label={isZh ? "点击模拟 CivicPass 二维码扫码" : "Verify CivicPass QR code"}
                  className="sgv-ctrl sgv-focus shrink-0 cursor-pointer rounded-[8px] bg-[#ffffff] p-2"
                >
                  <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
                    {/* Finder Squares */}
                    <rect
                      x="4"
                      y="4"
                      width="24"
                      height="24"
                      rx="2"
                      stroke="#1a2b49"
                      strokeWidth="4"
                    />
                    <rect x="11" y="11" width="10" height="10" fill="#1a2b49" />
                    <rect
                      x="68"
                      y="4"
                      width="24"
                      height="24"
                      rx="2"
                      stroke="#1a2b49"
                      strokeWidth="4"
                    />
                    <rect x="75" y="11" width="10" height="10" fill="#1a2b49" />
                    <rect
                      x="4"
                      y="68"
                      width="24"
                      height="24"
                      rx="2"
                      stroke="#1a2b49"
                      strokeWidth="4"
                    />
                    <rect x="11" y="75" width="10" height="10" fill="#1a2b49" />

                    {/* Data Modules */}
                    <rect x="36" y="6" width="6" height="6" fill="#1a2b49" />
                    <rect x="46" y="6" width="6" height="6" fill="#1a2b49" />
                    <rect x="56" y="12" width="6" height="6" fill="#1a2b49" />
                    <rect x="36" y="18" width="6" height="6" fill="#1a2b49" />
                    <rect x="46" y="22" width="6" height="6" fill="#1a2b49" />
                    <rect x="6" y="36" width="6" height="6" fill="#1a2b49" />
                    <rect x="16" y="42" width="6" height="6" fill="#1a2b49" />
                    <rect x="8" y="54" width="6" height="6" fill="#1a2b49" />
                    <rect x="22" y="54" width="6" height="6" fill="#1a2b49" />
                    <rect x="70" y="36" width="6" height="6" fill="#1a2b49" />
                    <rect x="82" y="42" width="6" height="6" fill="#1a2b49" />
                    <rect x="70" y="52" width="6" height="6" fill="#1a2b49" />
                    <rect x="84" y="56" width="6" height="6" fill="#1a2b49" />
                    <rect x="38" y="70" width="6" height="6" fill="#1a2b49" />
                    <rect x="50" y="74" width="6" height="6" fill="#1a2b49" />
                    <rect x="62" y="68" width="6" height="6" fill="#1a2b49" />
                    <rect x="74" y="74" width="6" height="6" fill="#1a2b49" />
                    <rect x="84" y="84" width="6" height="6" fill="#1a2b49" />
                    <rect x="42" y="84" width="6" height="6" fill="#1a2b49" />
                    <rect x="64" y="84" width="6" height="6" fill="#1a2b49" />

                    {/* Center Civic Crimson Shield Badge */}
                    <rect x="32" y="32" width="32" height="32" rx="7" fill="#ffffff" />
                    <path
                      d="M48 36L58 40.5V48.5C58 54.4 53.9 59.1 48 61C42.1 59.1 38 54.4 38 48.5V40.5L48 36Z"
                      fill="#c8102e"
                    />
                    <path
                      d="M44.5 48.5L47 51L52.2 45.5"
                      stroke="#ffffff"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <div className="min-w-0 flex-1 space-y-2.5 text-xs">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <div
                        style={{ fontFamily: "var(--sgv-font-mono)" }}
                        className="sgv-tabular text-base font-bold"
                      >
                        99.96%
                      </div>
                      <div style={{ color: "var(--sgv-navy-muted)" }} className="text-[11px]">
                        {isZh ? "在线可用率" : "Service Uptime"}
                      </div>
                    </div>
                    <div>
                      <div
                        style={{ fontFamily: "var(--sgv-font-mono)" }}
                        className="sgv-tabular text-base font-bold"
                      >
                        3.2 min
                      </div>
                      <div style={{ color: "var(--sgv-navy-muted)" }} className="text-[11px]">
                        {isZh ? "平均填报耗时" : "Median Filing"}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--sgv-navy-border)",
                      color: "var(--sgv-navy-muted)",
                    }}
                    className="flex items-center gap-1.5 border-t pt-2 text-[11px]"
                  >
                    <CheckCircle2 size={13} className="shrink-0 text-[#6ee7a0]" />
                    <span>
                      {qrVerified
                        ? isZh
                          ? "会话 #CP-8410 已认证"
                          : "Session #CP-8410 Active"
                        : isZh
                          ? "打开 CivicPass App 扫码即刻核验"
                          : "Scan with CivicPass App to pre-fill"}
                    </span>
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

        {/* SGDS Life-Moment Milestone Visual Journey SVG + Interactive Cards */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div
                style={{ color: "var(--sgv-primary-ink)" }}
                className="text-xs font-bold tracking-wide uppercase"
              >
                {isZh ? "按人生阶段聚合跨部门服务" : "SERVICES BY LIFE MOMENT"}
              </div>
              <h2 className="mt-0.5 text-lg font-bold tracking-tight sm:text-xl">
                {isZh
                  ? "无需逐一寻找机构，一站式办妥关键阶段事项"
                  : "One milestone checklist across multiple agencies"}
              </h2>
            </div>
            <SgdsBadge tone="navy" variant="soft">
              {activeMomentObj.agencyCount} {isZh ? "个协作机构已打通" : "Linked Agencies"}
            </SgdsBadge>
          </div>

          <SgdsCard variant="surface" className="space-y-4 p-5">
            {/* Vector Milestone Progress Track SVG */}
            <svg
              viewBox="0 0 760 66"
              role="img"
              aria-label={
                isZh
                  ? "人生阶段政务里程碑路线图：置业、家庭、乐龄、进修"
                  : "Civic life-moment milestone track across Housing, Family, Ageing, and Upskilling"
              }
              className="h-auto w-full"
            >
              <line
                x1="76"
                y1="26"
                x2="684"
                y2="26"
                stroke="var(--sgv-border)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="76"
                y1="26"
                x2={
                  activeMoment === "home"
                    ? 76
                    : activeMoment === "family"
                      ? 278
                      : activeMoment === "seniors"
                        ? 482
                        : 684
                }
                y2="26"
                stroke="var(--sgv-primary)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {LIFE_MOMENTS.map((m, idx) => {
                const cx = 76 + idx * 202.6;
                const active = m.id === activeMoment;
                const activeIdx = LIFE_MOMENTS.findIndex((item) => item.id === activeMoment);
                const passed = idx <= activeIdx;
                return (
                  <g
                    key={m.id}
                    onClick={() => {
                      setActiveMoment(m.id);
                      setCategory(m.cat);
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={cx}
                      cy="26"
                      r={active ? 15 : 12}
                      fill={passed ? "var(--sgv-primary)" : "var(--sgv-bg-surface)"}
                      stroke={passed ? "var(--sgv-primary)" : "var(--sgv-border-strong)"}
                      strokeWidth="2.2"
                    />
                    <text
                      x={cx}
                      y="30"
                      textAnchor="middle"
                      fill={passed ? "var(--sgv-ink-on-primary)" : "var(--sgv-ink-secondary)"}
                      fontSize="10"
                      fontFamily="var(--sgv-font-mono)"
                      fontWeight="700"
                    >
                      {m.step}
                    </text>
                    <text
                      x={cx}
                      y="56"
                      textAnchor="middle"
                      fill={active ? "var(--sgv-ink)" : "var(--sgv-ink-muted)"}
                      fontSize="11"
                      fontWeight={active ? "700" : "600"}
                    >
                      {isZh ? m.zh : m.en}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {LIFE_MOMENTS.map((moment) => {
                const active = moment.id === activeMoment;
                const Icon =
                  moment.id === "home"
                    ? Home
                    : moment.id === "family"
                      ? Baby
                      : moment.id === "seniors"
                        ? Users
                        : GraduationCap;
                return (
                  <button
                    key={moment.id}
                    type="button"
                    onClick={() => {
                      setActiveMoment(moment.id);
                      setCategory(moment.cat);
                    }}
                    style={{
                      backgroundColor: active ? "var(--sgv-primary-soft)" : "var(--sgv-bg-subtle)",
                      borderColor: active
                        ? "var(--sgv-primary-border-strong)"
                        : "var(--sgv-border)",
                      borderRadius: "var(--sgv-radius-md)",
                    }}
                    className="sgv-ctrl sgv-focus flex cursor-pointer flex-col gap-1.5 border p-3.5 text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Icon
                        size={16}
                        style={{
                          color: active ? "var(--sgv-primary-ink)" : "var(--sgv-navy-ink)",
                        }}
                      />
                      <span
                        style={{
                          color: "var(--sgv-ink-muted)",
                          fontFamily: "var(--sgv-font-mono)",
                        }}
                        className="text-[10px] font-bold"
                      >
                        {moment.agencyCount} {isZh ? "部门" : "AGENCIES"}
                      </span>
                    </div>
                    <div className="text-xs font-bold">{isZh ? moment.zh : moment.en}</div>
                    <p
                      style={{ color: "var(--sgv-ink-secondary)" }}
                      className="text-[11px] leading-relaxed"
                    >
                      {moment.summary[locale]}
                    </p>
                  </button>
                );
              })}
            </div>
          </SgdsCard>
        </section>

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
                      <h3 className="mt-0.5 text-base font-bold">
                        {isZh ? srv.title.zh : srv.title.en}
                      </h3>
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

      {/* Authentic Multi-Column Deep Navy (#1A2B49) SGDS Civic Footer */}
      <footer
        style={{
          backgroundColor: "var(--sgv-navy)",
          color: "var(--sgv-ink-on-navy)",
          borderColor: "var(--sgv-navy-border)",
        }}
        className="mt-8 border-t"
      >
        <div
          style={{ backgroundColor: "var(--sgv-crimson-anchor)" }}
          className="h-1 w-full"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <CivicShieldMark className="h-7 w-7" />
                <div className="text-sm font-bold tracking-tight">
                  {isZh ? "Meridian 公共数字政务" : "Meridian Civic Services"}
                </div>
              </div>
              <p style={{ color: "var(--sgv-navy-muted)" }} className="text-xs leading-relaxed">
                {isZh
                  ? "统一数字公共服务基础设施，服务全体居民与企业，全年 24 小时稳定运行。"
                  : "Unified resident digital infrastructure delivering accessible public e-services round the clock."}
              </p>
              <div
                style={{ color: "var(--sgv-navy-muted)" }}
                className="inline-flex items-center gap-1.5 font-mono text-[11px]"
              >
                <Building2 size={13} />
                <span>services.meridiancivic.example</span>
              </div>
            </div>

            {[
              {
                heading: { zh: "热门公共服务", en: "Popular Services" },
                links: isZh
                  ? [
                      "家庭购屋津贴评估",
                      "CivicPass 数字证照",
                      "综合诊疗所补贴查询",
                      "终身学习积分核销",
                    ]
                  : [
                      "Family Housing Grants",
                      "CivicPass Digital ID",
                      "Polyclinic Subsidy Check",
                      "Lifelong Learning Claims",
                    ],
              },
              {
                heading: { zh: "人生阶段导览", en: "Life Moments" },
                links: isZh
                  ? ["置业与社区居住", "育儿与基础教育", "乐龄医疗与居家康养", "职场转型与再培训"]
                  : [
                      "Home & Neighbourhood",
                      "Parenting & Education",
                      "Active Ageing & Care",
                      "Career & Upskilling",
                    ],
              },
              {
                heading: { zh: "机构与居民支持", en: "Agencies & Support" },
                links: isZh
                  ? ["法定机构名录", "开放数据与统计公报", "社区联络所网点", "多语种热线与反馈"]
                  : [
                      "Statutory Agency Directory",
                      "Open Data & Advisories",
                      "Community Service Centres",
                      "Contact & Feedback",
                    ],
              },
            ].map((col) => (
              <div key={col.heading.en} className="space-y-2.5">
                <h3 className="text-xs font-bold tracking-wide uppercase">{col.heading[locale]}</h3>
                <ul style={{ color: "var(--sgv-navy-muted)" }} className="space-y-2 text-xs">
                  {col.links.map((label) => (
                    <li key={label} className="hover:underline">
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              borderColor: "var(--sgv-navy-border)",
              color: "var(--sgv-navy-muted)",
            }}
            className="flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-[11px]"
          >
            <div className="flex flex-wrap items-center gap-4">
              <span>{isZh ? "安全漏洞报告" : "Report Vulnerability"}</span>
              <span>{isZh ? "隐私声明" : "Privacy Statement"}</span>
              <span>{isZh ? "使用条款" : "Terms of Use"}</span>
              <span>{isZh ? "网站地图" : "Sitemap"}</span>
            </div>
            <div>
              {isZh
                ? "© 2026 Meridian 公共数字政务 · 最后更新 2026 年 11 月"
                : "© 2026 Meridian Civic Digital Services · Last updated Nov 2026"}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
