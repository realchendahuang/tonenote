import { ArrowRight, Bus, Calendar, FileText, Home, Search } from "lucide-react";
import * as React from "react";
import {
  UsaAlert,
  UsaButton,
  UsaGrantAllocationSvg,
  UsaHeader,
  UsaIdentifierFooter,
  UsaSummaryBox,
  UswIcon,
  type UswLocale,
} from "../primitives";

interface CivicProgram {
  id: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  code: string;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  timeline: { zh: string; en: string };
  steps: { title: { zh: string; en: string }; desc: { zh: string; en: string } }[];
}

const PROGRAMS: CivicProgram[] = [
  {
    id: "weatherization",
    icon: Home,
    code: "PRG-104",
    title: { zh: "家庭保温与节能改造补助", en: "Home Weatherization Assistance" },
    summary: {
      zh: "资助符合收入标准的家庭进行门窗密封、屋顶隔热及高效热泵改造，降低冬夏电费支出。",
      en: "Funds air sealing, attic insulation, and heat-pump upgrades to lower household energy costs.",
    },
    timeline: { zh: "约 10 个工作日核准", en: "Approx. 10 business days" },
    steps: [
      {
        title: { zh: "准备水电账单与居住证明", en: "Gather a recent utility bill" },
        desc: {
          zh: "仅需近 90 天电力或燃气账单首页与家庭常住人数说明，无需公证原件。",
          en: "Keep one electric or gas statement under 90 days old and household member count ready.",
        },
      },
      {
        title: { zh: "在线完成四步资格申报", en: "Complete the 4-step online filing" },
        desc: {
          zh: "每一步均可随时保存草稿，系统将即时校验邮编与收入配额区间。",
          en: "Save your draft at any point while instant validation confirms regional eligibility.",
        },
      },
      {
        title: { zh: "预约认证节能队上门评估", en: "Schedule a certified home energy audit" },
        desc: {
          zh: "核准后凭 CW-2026 回执号免费预约持证团队实施隔热与门窗密封升级。",
          en: "Use your CW-2026 receipt to book a vetted crew for no-cost insulation and air sealing.",
        },
      },
    ],
  },
  {
    id: "transit",
    icon: Bus,
    code: "PRG-208",
    title: { zh: "社区公共交通减免年卡", en: "Community Public Transit Pass" },
    summary: {
      zh: "为长者、全日制学生及低收入通勤居民提供区域公交与轻轨半价通行卡。",
      en: "Half-fare regional bus and light-rail passes for seniors, students, and qualifying commuters.",
    },
    timeline: { zh: "5 个工作日寄达", en: "5 business days by mail" },
    steps: [
      {
        title: { zh: "核验年龄、学籍或通勤资格", en: "Confirm age, student, or income status" },
        desc: {
          zh: "上传有效学生证、长者卡或公共福利核准信的任意一项清晰照片。",
          en: "Provide a clear photo of your student ID, senior card, or benefit award letter.",
        },
      },
      {
        title: { zh: "选择实体卡寄送或手机钱包", en: "Choose mailed smartcard or mobile pass" },
        desc: {
          zh: "支持免费挂号邮寄 PVC 智能卡或即时绑定至手机交通钱包。",
          en: "Select free postal delivery for a physical smartcard or instant mobile wallet activation.",
        },
      },
      {
        title: { zh: "首刷激活并自动年度续期", en: "Tap to activate with annual renewal" },
        desc: {
          zh: "首次在区域公交或轻轨闸机刷卡即自动享受 50% 票价减免。",
          en: "Your 50% commuter discount applies automatically on your first bus or rail tap.",
        },
      },
    ],
  },
  {
    id: "records",
    icon: FileText,
    code: "PRG-312",
    title: { zh: "公共档案与补助凭证查询", en: "Public Records & Benefit Statements" },
    summary: {
      zh: "免费下载带官方校验码的年度资助证明、住房税务减免信函与无障碍大字版文档。",
      en: "Download certified annual benefit statements, tax letters, and accessible large-print copies.",
    },
    timeline: { zh: "在线即时下载", en: "Instant digital download" },
    steps: [
      {
        title: {
          zh: "使用 CivicID 完成双重验证",
          en: "Sign in with CivicID two-factor verification",
        },
        desc: {
          zh: "通过安全密钥、动态口令或短信验证码保护您的个人财务与资助档案。",
          en: "Protect your personal benefit records using a security key, authenticator, or SMS code.",
        },
      },
      {
        title: { zh: "选择年度与无障碍文档格式", en: "Choose tax year and document format" },
        desc: {
          zh: "可选标准 PDF 盖章版、带标签的屏幕阅读器版或 18pt 邮寄大字纸质件。",
          en: "Download a sealed PDF, tagged screen-reader copy, or request free 18pt postal mail.",
        },
      },
      {
        title: { zh: "保存官方防伪校验码", en: "Keep your verification code for third parties" },
        desc: {
          zh: "每份证明均附唯一校验编号，便于房东、院校或税务机构在线核验真伪。",
          en: "Each letter carries a unique verification code for landlords, schools, or tax preparers.",
        },
      },
    ],
  },
];

const PUBLIC_NOTICES = [
  {
    month: "DEC",
    day: "20",
    title: {
      zh: "2026 冬季家庭节能改造补助截止日期延长公告",
      en: "2026 Winter Weatherization Grant application window extended",
    },
    meta: { zh: "能源资助处 · 编号 NOT-2026-41", en: "Office of Energy Grants · NOT-2026-41" },
  },
  {
    month: "JAN",
    day: "15",
    title: {
      zh: "区域轨道交通半价通勤年卡新增 4 个社区办理网点",
      en: "Four new neighborhood pickup desks open for Community Transit Passes",
    },
    meta: { zh: "公共出行司 · 编号 NOT-2026-44", en: "Regional Mobility Desk · NOT-2026-44" },
  },
  {
    month: "FEB",
    day: "01",
    title: {
      zh: "2025 财年公共补助税务减免凭证 (1099-G) 开放下载",
      en: "FY 2025 certified benefit tax statements available online and in 18pt print",
    },
    meta: { zh: "档案签发中心 · 编号 NOT-2026-49", en: "Public Records Center · NOT-2026-49" },
  },
];

export default function UswdsCivicLandingExample({ locale = "zh" }: { locale?: UswLocale }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("weatherization");

  const visiblePrograms = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROGRAMS;
    return PROGRAMS.filter(
      (p) =>
        p.title.zh.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.summary.zh.toLowerCase().includes(q) ||
        p.summary.en.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q)
    );
  }, [query]);

  const activeProgram =
    visiblePrograms.find((p) => p.id === selectedId) ?? visiblePrograms[0] ?? PROGRAMS[0];

  return (
    <div
      style={{
        backgroundColor: "var(--usw-bg)",
        color: "var(--usw-ink)",
        fontFamily: "var(--usw-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <UsaHeader
        locale={locale}
        activeNav="benefits"
        section={isZh ? "公共福利与补助门户" : "Public Benefits Portal"}
      />

      {/* Authority Navy Hero Band with Merriweather Serif Headline */}
      <section
        style={{
          backgroundColor: "var(--usw-hero-bg)",
          color: "var(--usw-hero-ink)",
        }}
        className="w-full px-4 py-10 sm:px-6"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <span
              style={{
                backgroundColor: "var(--usw-hero-surface)",
                borderColor: "var(--usw-hero-border)",
                color: "var(--usw-hero-muted)",
              }}
              className="inline-block border px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.06em] uppercase"
            >
              CIVICWORKS.EXAMPLE · FY 2026 PUBLIC BENEFITS
            </span>
            <h1
              style={{ fontFamily: "var(--usw-font-serif)" }}
              className="text-2xl leading-[1.2] font-bold sm:text-4xl"
            >
              {isZh
                ? "清晰、公平、人人可及的公共福利申请服务"
                : "Clear, fair public benefits built for every household."}
            </h1>
            <p
              style={{ color: "var(--usw-hero-muted)" }}
              className="max-w-xl text-sm leading-relaxed"
            >
              {isZh
                ? "用通俗易懂的指引核对家庭资格、在线上传证明并实时追踪公共补助审批进度，全程免费且提供纸质大字版与多语种支持。"
                : "Check household eligibility in plain language, upload proof securely, and track your grant application online at zero cost."}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <UsaButton variant="primary">
                <span>{isZh ? "开始资格自查" : "Check Eligibility"}</span>
                <UswIcon icon={ArrowRight} size="xs" />
              </UsaButton>
              <UsaButton variant="base">{isZh ? "查询申请进度" : "Track Existing Case"}</UsaButton>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--usw-hero-surface)",
              borderColor: "var(--usw-hero-border)",
            }}
            className="min-w-0 space-y-3 border p-5 lg:col-span-5"
          >
            <div className="text-xs font-bold tracking-[0.06em] uppercase">
              {isZh ? "快速检索公共服务项目" : "Find a Public Program"}
            </div>
            <div className="relative">
              <span
                style={{ color: "var(--usw-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              >
                <UswIcon icon={Search} size="xs" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "搜索节能、交通卡或编号..." : "Search weatherization, transit, code..."
                }
                className="usw-input w-full py-2 pr-3 pl-9 text-sm"
              />
            </div>
            <p style={{ color: "var(--usw-hero-muted)" }} className="text-xs">
              {isZh
                ? `当前匹配 ${visiblePrograms.length} 项公开资助计划 · 免费在线提交`
                : `Showing ${visiblePrograms.length} open public programs · Zero filing fees`}
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6">
        <UsaAlert
          tone="info"
          title={
            isZh
              ? "2026 冬季家庭节能改造补助截止日期延长至 12 月 20 日"
              : "2026 Winter Weatherization Grant deadline extended to December 20"
          }
        >
          {isZh
            ? "已提交草稿的家庭无需重新填报；请确保在截止前补充近三个月水电账单。"
            : "Households with saved drafts do not need to restart; upload a recent utility bill before the deadline."}
        </UsaAlert>

        {/* Searchable Program Cards */}
        <section className="space-y-4">
          <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-xl font-bold">
            {isZh ? "正在开放申请的公共项目" : "Open Public Benefit Programs"}
          </h2>

          {visiblePrograms.length === 0 ? (
            <div
              style={{
                backgroundColor: "var(--usw-bg-alt)",
                borderColor: "var(--usw-border)",
              }}
              className="flex flex-col items-center gap-3 border p-6 text-center"
            >
              <p className="text-sm font-bold">
                {isZh ? "未找到匹配的公共项目" : "No public programs match your search"}
              </p>
              <UsaButton size="sm" variant="outline" onClick={() => setQuery("")}>
                {isZh ? "显示全部项目" : "Reset Search"}
              </UsaButton>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-3">
              {visiblePrograms.map((prog) => {
                const selected = activeProgram.id === prog.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => setSelectedId(prog.id)}
                    style={{
                      backgroundColor: selected ? "var(--usw-primary-soft)" : "var(--usw-surface)",
                      borderColor: selected ? "var(--usw-primary)" : "var(--usw-border)",
                      boxShadow: "var(--usw-shadow-card)",
                    }}
                    className="usw-focus flex min-w-0 cursor-pointer flex-col justify-between gap-4 border-2 p-5 text-left transition-colors"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{
                            backgroundColor: "var(--usw-bg-alt)",
                            color: "var(--usw-primary-ink)",
                          }}
                          className="flex h-10 w-10 items-center justify-center"
                        >
                          <UswIcon icon={prog.icon} size="md" />
                        </span>
                        <span
                          style={{ color: "var(--usw-ink-muted)" }}
                          className="font-mono text-xs font-bold"
                        >
                          {prog.code}
                        </span>
                      </div>
                      <h3
                        style={{ fontFamily: "var(--usw-font-serif)" }}
                        className="text-base font-bold"
                      >
                        {isZh ? prog.title.zh : prog.title.en}
                      </h3>
                      <p
                        style={{ color: "var(--usw-ink-secondary)" }}
                        className="text-xs leading-relaxed sm:text-sm"
                      >
                        {isZh ? prog.summary.zh : prog.summary.en}
                      </p>
                    </div>
                    <div
                      style={{ color: "var(--usw-primary-ink)" }}
                      className="text-xs font-bold underline underline-offset-2"
                    >
                      {isZh ? prog.timeline.zh : prog.timeline.en}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Authentic USWDS Vertical Process List + Summary Box & Fiscal Allocation Chart */}
        <section className="grid items-start gap-6 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--usw-surface)",
              borderColor: "var(--usw-border)",
            }}
            className="min-w-0 space-y-5 border p-6 lg:col-span-7"
          >
            <div className="space-y-1">
              <div
                style={{ color: "var(--usw-primary-ink)" }}
                className="font-mono text-xs font-bold uppercase"
              >
                {activeProgram.code} · {isZh ? "申办指南" : "APPLICATION PROCESS"}
              </div>
              <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-lg font-bold">
                {isZh
                  ? `如何申办「${activeProgram.title.zh}」`
                  : `How to apply for ${activeProgram.title.en}`}
              </h2>
            </div>

            {/* Signature Vertical-Rail USWDS Process List */}
            <ol className="relative space-y-6 pl-2">
              {activeProgram.steps.map((item, idx) => (
                <li key={item.title.en} className="relative flex items-start gap-4">
                  {idx < activeProgram.steps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: "var(--usw-primary-soft-ink)" }}
                      className="absolute top-9 bottom-[-24px] left-[17px] w-[3px] opacity-25"
                    />
                  ) : null}
                  <span
                    style={{
                      backgroundColor: "var(--usw-surface)",
                      borderColor: "var(--usw-ink)",
                      color: "var(--usw-ink)",
                    }}
                    className="usw-tabular relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[3px] font-mono text-sm font-extrabold"
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 space-y-1 pt-0.5">
                    <h3
                      style={{ fontFamily: "var(--usw-font-serif)" }}
                      className="text-sm font-bold sm:text-base"
                    >
                      {isZh ? item.title.zh : item.title.en}
                    </h3>
                    <p
                      style={{ color: "var(--usw-ink-secondary)" }}
                      className="text-xs leading-relaxed sm:text-sm"
                    >
                      {isZh ? item.desc.zh : item.desc.en}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-5">
            <UsaSummaryBox
              title={isZh ? "关键资格要点" : "Key eligibility facts"}
              items={
                isZh
                  ? [
                      "面向家庭年收入不高于本地区中位数 80% 的常住居民家庭。",
                      "租户在获得房东书面同意后同样具备门窗保温与热泵改造申请资格。",
                      "全程免收任何申报费或审批加急费，补助款项直接拨付或发放凭证。",
                    ]
                  : [
                      "Open to households earning at or below 80% of local area median income.",
                      "Renters qualify for weatherization upgrades with written landlord consent.",
                      "Zero filing fees — grants are issued directly with a certified receipt.",
                    ]
              }
            />
            <UsaGrantAllocationSvg locale={locale} />
          </div>
        </section>

        {/* USWDS Calendar Collection: Public Notices & Upcoming Deadlines */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <UswIcon icon={Calendar} size="md" className="text-[var(--usw-primary-ink)]" />
            <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-lg font-bold">
              {isZh ? "最新公共公告与截止日程" : "Recent Public Notices & Key Dates"}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PUBLIC_NOTICES.map((notice) => (
              <article
                key={notice.title.en}
                style={{
                  backgroundColor: "var(--usw-surface)",
                  borderColor: "var(--usw-border)",
                }}
                className="flex items-start gap-3.5 border p-4"
              >
                <div
                  style={{
                    borderColor: "var(--usw-hero-bg)",
                    borderRadius: "var(--usw-radius-sm)",
                  }}
                  className="w-12 shrink-0 overflow-hidden border text-center font-mono"
                >
                  <div
                    style={{
                      backgroundColor: "var(--usw-hero-bg)",
                      color: "var(--usw-hero-ink)",
                    }}
                    className="py-0.5 text-[10px] font-bold"
                  >
                    {notice.month}
                  </div>
                  <div
                    style={{ color: "var(--usw-ink)" }}
                    className="usw-tabular py-1 text-base font-extrabold"
                  >
                    {notice.day}
                  </div>
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-xs leading-snug font-bold sm:text-sm">
                    {isZh ? notice.title.zh : notice.title.en}
                  </h3>
                  <p style={{ color: "var(--usw-ink-muted)" }} className="font-mono text-[11px]">
                    {isZh ? notice.meta.zh : notice.meta.en}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <UsaIdentifierFooter locale={locale} />
    </div>
  );
}
