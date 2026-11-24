import {
  ArrowRight,
  Building2,
  Bus,
  CheckCircle2,
  FileText,
  GraduationCap,
  HeartPulse,
  Home,
  PhoneCall,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CivicTricolorMark,
  DfrAlert,
  DfrBadge,
  DfrButton,
  DfrCallout,
  DfrIcon,
  type DfrLocale,
} from "../primitives";

type ServiceCategory = "all" | "civil" | "housing" | "mobility";

interface CivicServiceTile {
  id: string;
  category: Exclude<ServiceCategory, "all">;
  code: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  delay: { zh: string; en: string };
  badge: { zh: string; en: string };
  requirements: { zh: string[]; en: string[] };
}

const CIVIC_SERVICES: CivicServiceTile[] = [
  {
    id: "residence-cert",
    category: "civil",
    code: "SVC-101",
    icon: FileText,
    title: {
      zh: "电子居住与户籍证明",
      en: "Digital Residence & Civil Status Certificate",
    },
    summary: {
      zh: "在线申领带法定电子签章的居住与出生证明，支持即时核验与 PDF 归档。",
      en: "Request electronically sealed residence and civil status extracts with instant PDF verification.",
    },
    delay: { zh: "即时签发 · 免费", en: "Instant issue · Free" },
    badge: { zh: "高频服务", en: "Essential" },
    requirements: {
      zh: ["统一政务通行编号 (CIV)", "近 3 个月水电或市政账单"],
      en: ["Civic Access identifier (CIV)", "Utility or municipal bill under 3 months old"],
    },
  },
  {
    id: "housing-energy",
    category: "housing",
    code: "SVC-204",
    icon: Home,
    title: {
      zh: "住房补贴与节能改造资助",
      en: "Housing Allowance & Energy Renovation Grant",
    },
    summary: {
      zh: "测算家庭年度住房与供暖节能补助额度，在线提交租约与能效评估单。",
      en: "Estimate household housing and thermal renovation aid and upload lease or energy audit forms.",
    },
    delay: { zh: "约 5 个工作日", en: "Approx. 5 business days" },
    badge: { zh: "2026 新政", en: "2026 Window" },
    requirements: {
      zh: ["最新纳税核定通知书", "房屋租赁合同或产权证明"],
      en: ["Latest tax assessment notice", "Active lease contract or property deed"],
    },
  },
  {
    id: "civic-mobility",
    category: "mobility",
    code: "SVC-308",
    icon: Bus,
    title: {
      zh: "公共交通优惠年卡申领",
      en: "Regional Public Transit & Solidarity Pass",
    },
    summary: {
      zh: "学生、长者与低收入家庭一键办理跨区轨道与公交减免通行证。",
      en: "Apply for regional rail and municipal bus fare reductions for students, seniors, and households.",
    },
    delay: { zh: "3 个工作日邮寄", en: "3 business days by post" },
    badge: { zh: "在线办理", en: "Online" },
    requirements: {
      zh: ["证件照电子文件", "学籍或家庭系数核验码"],
      en: ["Digital portrait photograph", "Student enrollment or household quotient code"],
    },
  },
  {
    id: "tax-archive",
    category: "civil",
    code: "SVC-412",
    icon: Building2,
    title: {
      zh: "年度税务声明与档案查询",
      en: "Annual Tax Statement & Public Archive",
    },
    summary: {
      zh: "查阅近五年完税证明、市政财产税明细并下载双语官方核验清单。",
      en: "Inspect five-year tax clearances, municipal levy notices, and bilingual certified statements.",
    },
    delay: { zh: "即时查阅", en: "Immediate access" },
    badge: { zh: "电子归档", en: "Archive" },
    requirements: {
      zh: ["实名二级验证会话", "纳税人年度参考编号"],
      en: ["Verified two-factor session", "Annual taxpayer reference number"],
    },
  },
  {
    id: "education-grant",
    category: "housing",
    code: "SVC-519",
    icon: GraduationCap,
    title: {
      zh: "校园助学金与托育登记",
      en: "Education Bursary & Childcare Enrollment",
    },
    summary: {
      zh: "办理公立中小学餐饮减免、高校助学金续期及社区托育名额预登记。",
      en: "Manage school canteen subsidies, university bursary renewals, and municipal childcare intake.",
    },
    delay: { zh: "7 个工作日审核", en: "7 business days review" },
    badge: { zh: "家庭服务", en: "Family" },
    requirements: {
      zh: ["家庭成员登记薄编号", "在读学校机构代码"],
      en: ["Household registry number", "Public school or university institution code"],
    },
  },
  {
    id: "health-coverage",
    category: "mobility",
    code: "SVC-625",
    icon: HeartPulse,
    title: {
      zh: "公共医疗保障与跨境证明",
      en: "Public Health Coverage & Cross-Border Card",
    },
    summary: {
      zh: "补办公共医保卡、下载医疗保障权利证明并更新家庭医生备案。",
      en: "Order replacement health cards, download entitlement certificates, and update practitioner records.",
    },
    delay: { zh: "4 个工作日签发", en: "4 business days issue" },
    badge: { zh: "RGAA 优先", en: "Accessible" },
    requirements: {
      zh: ["个人社保识别号", "有效常住地址确认"],
      en: ["National health identifier", "Confirmed primary residence address"],
    },
  },
];

export default function FranceDsfrLandingExample({ locale = "zh" }: { locale?: DfrLocale }) {
  const isZh = locale === "zh";
  const [searchQuery, setSearchQuery] = React.useState("");
  const [category, setCategory] = React.useState<ServiceCategory>("all");
  const [selectedServiceId, setSelectedServiceId] = React.useState<string>("residence-cert");
  const [startedCode, setStartedCode] = React.useState<string | null>(null);

  const filteredServices = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CIVIC_SERVICES.filter((svc) => {
      if (category !== "all" && svc.category !== category) return false;
      if (!q) return true;
      return (
        svc.title.zh.toLowerCase().includes(q) ||
        svc.title.en.toLowerCase().includes(q) ||
        svc.summary.zh.toLowerCase().includes(q) ||
        svc.summary.en.toLowerCase().includes(q) ||
        svc.code.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, category]);

  const selectedService =
    filteredServices.find((s) => s.id === selectedServiceId) ??
    filteredServices[0] ??
    CIVIC_SERVICES[0];

  const categories: { id: ServiceCategory; label: string }[] = [
    { id: "all", label: isZh ? "全部公共服务" : "All Services" },
    { id: "civil", label: isZh ? "户籍与税务" : "Civil & Tax" },
    { id: "housing", label: isZh ? "住房与教育" : "Housing & Family" },
    { id: "mobility", label: isZh ? "交通与医疗" : "Mobility & Health" },
  ];

  const navLinks = isZh
    ? ["首页", "个人办事", "法规公告", "无障碍声明"]
    : ["Home", "Citizen Services", "Official Notices", "Accessibility"];

  return (
    <div
      style={{
        backgroundColor: "var(--dfr-bg)",
        color: "var(--dfr-ink)",
        fontFamily: "var(--dfr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* 1. Institutional Tricolor Top-Bar Discipline + Bleu France Header & Search */}
      <header
        style={{
          backgroundColor: "var(--dfr-bg)",
          borderBottom: "1px solid var(--dfr-border)",
          boxShadow: "var(--dfr-shadow-header)",
        }}
        className="w-full"
      >
        <span className="dfr-tricolor-rule" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex min-w-0 items-center gap-4">
              <CivicTricolorMark />
              <div style={{ borderColor: "var(--dfr-border)" }} className="min-w-0 border-l pl-4">
                <p className="truncate text-base font-extrabold tracking-[-0.015em] sm:text-lg">
                  {isZh ? "公共政务门户 · Portail Civique" : "Portail Civique Public"}
                </p>
                <p style={{ color: "var(--dfr-ink-muted)" }} className="truncate text-xs">
                  {isZh
                    ? "一站式公共服务指引、在线办件与官方证明门户"
                    : "Official public service directory, digital procedures, and citizen notices"}
                </p>
              </div>
            </div>

            {/* Integrated Bleu France Institutional Search Bar */}
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full min-w-0 items-stretch lg:max-w-sm"
            >
              <label htmlFor="dfr-portal-search" className="sr-only">
                {isZh ? "搜索公共服务或编号" : "Search public services or codes"}
              </label>
              <input
                id="dfr-portal-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "搜索服务（如 居住证明、住房、SVC-204）"
                    : "Search service (residence, tax, SVC-204)"
                }
                className="dfr-input min-w-0 flex-1 px-3.5 py-2 text-sm"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={isZh ? "清空搜索" : "Clear search"}
                  style={{
                    backgroundColor: "var(--dfr-bg-contrast)",
                    color: "var(--dfr-ink-muted)",
                    borderBottom: "2px solid var(--dfr-border-strong)",
                  }}
                  className="dfr-focus inline-flex shrink-0 cursor-pointer items-center justify-center px-2.5 hover:text-[var(--dfr-ink)]"
                >
                  <DfrIcon icon={X} size="xs" />
                </button>
              ) : null}
              <button
                type="submit"
                aria-label={isZh ? "检索服务" : "Search"}
                className="dfr-btn dfr-btn-primary inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 px-4 text-sm font-semibold"
              >
                <DfrIcon icon={Search} size="sm" />
                <span className="hidden sm:inline">{isZh ? "搜索" : "Search"}</span>
              </button>
            </form>
          </div>

          {/* Sharp 0px Institutional Navigation Bar */}
          <nav
            aria-label={isZh ? "门户主导航" : "Main navigation"}
            style={{ borderColor: "var(--dfr-border-subtle)" }}
            className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-3"
          >
            {navLinks.map((label, idx) => (
              <span
                key={label}
                style={{
                  color: idx === 0 ? "var(--dfr-blue-ink)" : "var(--dfr-ink-body)",
                  borderBottom: idx === 0 ? "2px solid var(--dfr-blue)" : "2px solid transparent",
                }}
                className="pb-1 text-sm font-semibold"
              >
                {label}
              </span>
            ))}
          </nav>
        </div>
      </header>

      {/* 2. Hero Civic Announcement + Mise en avant Callout */}
      <section
        style={{
          backgroundColor: "var(--dfr-bg-alt)",
          borderBottom: "1px solid var(--dfr-border)",
        }}
        className="w-full"
      >
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:items-start lg:py-10">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <DfrBadge tone="blue">
                {isZh ? "2026 年度窗口已开放" : "2026 Service Window Open"}
              </DfrBadge>
              <DfrBadge tone="neutral">{isZh ? "免费公共门户" : "SERVICE PUBLIC"}</DfrBadge>
            </div>
            <h1 className="text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] sm:text-4xl">
              {isZh
                ? "清晰、公平、零障碍的数字公共服务入口"
                : "Clear, Universal Digital Public Services for Every Citizen"}
            </h1>
            <p
              style={{ color: "var(--dfr-ink-body)" }}
              className="max-w-2xl text-sm leading-relaxed sm:text-base"
            >
              {isZh
                ? "在 Portail Civique Public 在线查询法定指南、提交电子居住与补贴申请，并实时追踪每一份公民办件的受理进度。全站免费提供，支持键盘与读屏无障碍访问。"
                : "Access verified administrative guidance, submit paperless residence or housing applications, and track every civic dossier in real time—free of charge and engineered for full keyboard and screen-reader access."}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <DfrButton
                variant="primary"
                size="lg"
                onClick={() => {
                  setSelectedServiceId("residence-cert");
                  setStartedCode("SVC-101");
                }}
              >
                <span>{isZh ? "立即办理电子居住证明" : "Start Residence Certificate"}</span>
                <DfrIcon icon={ArrowRight} size="sm" />
              </DfrButton>
              <DfrButton
                variant="secondary"
                size="lg"
                onClick={() => {
                  setCategory("housing");
                  setSearchQuery("");
                }}
              >
                <span>{isZh ? "查看 2026 补贴目录" : "Browse 2026 Grants"}</span>
              </DfrButton>
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <DfrCallout
              accent="blue"
              title={
                isZh
                  ? "春季住房与能源补贴集中申报提示"
                  : "Spring Housing & Energy Grant Filing Notice"
              }
              action={
                <DfrButton
                  variant="tertiary"
                  size="sm"
                  onClick={() => {
                    setSelectedServiceId("housing-energy");
                    setCategory("all");
                    setSearchQuery("");
                  }}
                >
                  <span>{isZh ? "查看所需材料清单" : "Inspect required documents"}</span>
                  <DfrIcon icon={ArrowRight} size="xs" />
                </DfrButton>
              }
            >
              <div className="flex items-start gap-3.5">
                {/* Two-tone DSFR civic document seal pictogram SVG */}
                <svg
                  viewBox="0 0 48 48"
                  className="mt-0.5 h-11 w-11 shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="7"
                    y="5"
                    width="28"
                    height="36"
                    fill="var(--dfr-bg)"
                    stroke="var(--dfr-blue)"
                    strokeWidth="2"
                  />
                  <line x1="13" y1="14" x2="29" y2="14" stroke="var(--dfr-blue)" strokeWidth="2" />
                  <line
                    x1="13"
                    y1="21"
                    x2="26"
                    y2="21"
                    stroke="var(--dfr-border-strong)"
                    strokeWidth="1.6"
                  />
                  <line
                    x1="13"
                    y1="27"
                    x2="22"
                    y2="27"
                    stroke="var(--dfr-border-strong)"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="33"
                    cy="33"
                    r="9"
                    fill="var(--dfr-bg-blue-soft)"
                    stroke="var(--dfr-red)"
                    strokeWidth="2"
                  />
                  <path d="M29.5 33L32 35.5L37 30.5" stroke="var(--dfr-blue)" strokeWidth="2.2" />
                </svg>
                <span>
                  {isZh
                    ? "2026 年第二季度节能改造资助窗口将于 6 月 30 日 23:59 截止。已绑定 Accès Civique 的家庭可直接调用税务核定数据，无需重复扫描纸质单据。"
                    : "The Q2 2026 thermal renovation grant window closes 30 June at 23:59 CET. Households verified with Accès Civique automatically sync tax assessments without uploading paper scans."}
                </span>
              </div>
            </DfrCallout>
          </div>
        </div>
      </section>

      {/* 3. 3-Column 0px Sharp Service Tuiles (Tiles) */}
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
        {startedCode ? (
          <DfrAlert
            tone="success"
            title={
              isZh
                ? `已为您预建服务受理通道 (${startedCode})`
                : `Civic Intake Channel Prepared (${startedCode})`
            }
            onDismiss={() => setStartedCode(null)}
            dismissLabel={isZh ? "关闭提示" : "Dismiss"}
          >
            {isZh
              ? "您可前往「分步申办与指南」完成 4 步表单提交，或继续浏览下方服务瓦片。"
              : "Proceed to the 4-step procedure workflow or continue reviewing service requirements below."}
          </DfrAlert>
        ) : null}

        <section className="space-y-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="min-w-0 space-y-1">
              <p
                style={{ color: "var(--dfr-blue-ink)", fontFamily: "var(--dfr-font-mono)" }}
                className="text-xs font-bold tracking-[0.06em] uppercase"
              >
                {isZh ? "SERVICES PUBLICS · 公共服务瓦片" : "SERVICES PUBLICS · SERVICE TUILES"}
              </p>
              <h2 className="text-xl font-extrabold tracking-[-0.015em] sm:text-2xl">
                {isZh ? "常用在线公共服务" : "Core Citizen Services"}
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label={isZh ? "服务分类" : "Service categories"}
            >
              {categories.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.id)}
                    style={{
                      backgroundColor: active ? "var(--dfr-blue)" : "var(--dfr-bg-contrast)",
                      color: active ? "var(--dfr-ink-on-blue)" : "var(--dfr-ink)",
                      borderRadius: "var(--dfr-radius)",
                    }}
                    className="dfr-focus cursor-pointer px-3 py-1.5 text-xs font-semibold transition-colors duration-100"
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div
              style={{
                backgroundColor: "var(--dfr-bg-alt)",
                borderColor: "var(--dfr-border)",
              }}
              className="space-y-3 border p-6 text-center"
            >
              <p className="text-sm font-bold">
                {isZh ? "未找到匹配的公共服务条目" : "No public services match your search"}
              </p>
              <p style={{ color: "var(--dfr-ink-muted)" }} className="text-xs">
                {isZh
                  ? "请尝试更换关键词，或重置当前分类筛选条件。"
                  : "Try a broader civic keyword or clear active category filters."}
              </p>
              <DfrButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setCategory("all");
                }}
              >
                {isZh ? "重置全部筛选" : "Reset filters"}
              </DfrButton>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((svc) => {
                const isSelected = selectedService.id === svc.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedServiceId(svc.id)}
                    style={{
                      borderColor: isSelected ? "var(--dfr-blue)" : undefined,
                      backgroundColor: isSelected ? "var(--dfr-bg-blue-soft)" : undefined,
                    }}
                    className="dfr-tile dfr-focus group flex min-w-0 cursor-pointer flex-col justify-between p-5 text-left"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{
                            backgroundColor: "var(--dfr-bg-contrast)",
                            color: "var(--dfr-blue-ink)",
                          }}
                          className="inline-flex h-10 w-10 items-center justify-center"
                        >
                          <DfrIcon icon={svc.icon} size="md" />
                        </span>
                        <DfrBadge tone={isSelected ? "blue" : "neutral"}>
                          {isZh ? svc.badge.zh : svc.badge.en}
                        </DfrBadge>
                      </div>

                      <div className="space-y-1.5">
                        <p
                          style={{
                            color: "var(--dfr-ink-muted)",
                            fontFamily: "var(--dfr-font-mono)",
                          }}
                          className="dfr-tabular text-[11px] font-semibold"
                        >
                          {svc.code}
                        </p>
                        <h3
                          style={{ color: "var(--dfr-blue-ink)" }}
                          className="text-base font-bold leading-snug group-hover:underline"
                        >
                          {isZh ? svc.title.zh : svc.title.en}
                        </h3>
                        <p
                          style={{ color: "var(--dfr-ink-body)" }}
                          className="text-xs leading-relaxed"
                        >
                          {isZh ? svc.summary.zh : svc.summary.en}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{ borderColor: "var(--dfr-border)" }}
                      className="mt-4 flex items-center justify-between gap-2 border-t pt-3 text-xs font-semibold"
                    >
                      <span style={{ color: "var(--dfr-ink-muted)" }}>
                        {isZh ? svc.delay.zh : svc.delay.en}
                      </span>
                      <span
                        style={{ color: "var(--dfr-blue-ink)" }}
                        className="inline-flex items-center gap-1"
                      >
                        <span>{isZh ? "详情" : "Inspect"}</span>
                        <DfrIcon icon={ArrowRight} size="xs" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Selected Service Requirement Brief */}
          <div
            style={{
              backgroundColor: "var(--dfr-bg-alt)",
              borderColor: "var(--dfr-border)",
              borderLeft: "4px solid var(--dfr-blue)",
            }}
            className="flex flex-col justify-between gap-5 border p-5 sm:flex-row sm:items-center"
          >
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ color: "var(--dfr-blue-ink)", fontFamily: "var(--dfr-font-mono)" }}
                  className="text-xs font-bold"
                >
                  {selectedService.code}
                </span>
                <h3 className="text-base font-bold">
                  {isZh ? selectedService.title.zh : selectedService.title.en}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
                {(isZh ? selectedService.requirements.zh : selectedService.requirements.en).map(
                  (req) => (
                    <li
                      key={req}
                      style={{ color: "var(--dfr-ink-body)" }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <DfrIcon
                        icon={CheckCircle2}
                        size="xs"
                        className="text-[var(--dfr-success)]"
                      />
                      <span>{req}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <DfrButton
              variant="primary"
              className="shrink-0"
              onClick={() => setStartedCode(selectedService.code)}
            >
              <span>{isZh ? "开始在线申办" : "Begin online filing"}</span>
              <DfrIcon icon={ArrowRight} size="xs" />
            </DfrButton>
          </div>
        </section>
      </main>

      {/* 4. Official Public Notice & RGAA Conformance Band */}
      <footer
        style={{
          backgroundColor: "var(--dfr-bg-alt)",
          borderTop: "2px solid var(--dfr-blue)",
        }}
        className="mt-4 w-full"
      >
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
          <DfrAlert
            tone="info"
            title={
              isZh
                ? "市政无障碍专线与人工协助窗口（免费）"
                : "Toll-Free Civic Accessibility Helpline & Assisted Filing"
            }
          >
            <span className="inline-flex flex-wrap items-center gap-2">
              <DfrIcon icon={PhoneCall} size="xs" />
              <span className="dfr-tabular font-mono font-semibold">39 39</span>
              <span>
                {isZh
                  ? "周一至周五 08:30–18:00 · 提供手语视频口译与通俗易读语音导航。"
                  : "Mon–Fri 08:30–18:00 CET · Sign-language video relay and plain-language voice guidance available."}
              </span>
            </span>
          </DfrAlert>

          <div style={{ borderColor: "var(--dfr-border)" }} className="space-y-4 border-t pt-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <CivicTricolorMark compact />
                <span style={{ color: "var(--dfr-ink-muted)" }} className="text-xs">
                  {isZh
                    ? "Portail Civique Public · 公共行政在线服务中心 · 无障碍符合度：完全符合 RGAA 4.1"
                    : "Portail Civique Public · Digital Civic Services · Accessibility: Fully Conformant (RGAA 4.1)"}
                </span>
              </div>
              <span
                style={{ color: "var(--dfr-ink-muted)" }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold"
              >
                <DfrIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "数据主权与隐私保护" : "Public Data & Privacy Charter"}</span>
              </span>
            </div>

            <div
              style={{ color: "var(--dfr-ink-muted)", borderColor: "var(--dfr-border-subtle)" }}
              className="flex flex-wrap gap-x-5 gap-y-1.5 border-t pt-3 text-[11px]"
            >
              <span>{isZh ? "网站地图" : "Plan du site"}</span>
              <span>{isZh ? "法律声明" : "Mentions légales"}</span>
              <span>{isZh ? "个人数据保护" : "Données personnelles"}</span>
              <span>{isZh ? "开放许可 Etalab 2.0" : "Licence Ouverte 2.0"}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
