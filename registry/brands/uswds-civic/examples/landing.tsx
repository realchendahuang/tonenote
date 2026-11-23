import { ArrowRight, Bus, FileText, Home, Search, ShieldCheck } from "lucide-react";
import * as React from "react";
import { UsaAlert, UsaButton, UsaHeader, UswIcon, type UswLocale } from "../primitives";

interface CivicProgram {
  id: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  code: string;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  timeline: { zh: string; en: string };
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
      <UsaHeader locale={locale} section={isZh ? "公共福利与补助门户" : "Public Benefits Portal"} />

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
              CIVICWORKS.EXAMPLE · PLAIN LANGUAGE PORTAL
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
                ? "用通俗易懂的四步指引核对资格、上传证明并实时追踪您的公共补助申请，全程免费且支持屏幕阅读器。"
                : "Check eligibility in plain language, upload proof securely, and track your grant application online at zero cost."}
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
                ? `当前匹配 ${visiblePrograms.length} 项公开资助计划 · 支持大字版与键盘导航`
                : `Showing ${visiblePrograms.length} open public programs · Full keyboard & screen-reader support`}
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
                    className="usw-focus flex min-w-0 flex-col justify-between gap-4 border-2 p-5 text-left transition-colors"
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

        {/* Signature USWDS Numbered Process List */}
        <section
          style={{
            backgroundColor: "var(--usw-bg-alt)",
            borderColor: "var(--usw-border)",
          }}
          className="space-y-4 border p-6"
        >
          <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-lg font-bold">
            {isZh
              ? `如何申办「${activeProgram.title.zh}」（三步流程）`
              : `How to apply for ${activeProgram.title.en} (3 Steps)`}
          </h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {[
              {
                num: "1",
                title: isZh ? "准备基础证明" : "Gather simple documents",
                desc: isZh
                  ? "仅需近 3 个月水电账单与常住家庭人数说明，无需公证原件。"
                  : "Have a utility bill under 90 days old and household size ready.",
              },
              {
                num: "2",
                title: isZh ? "在线分步填报" : "Complete 4-step form",
                desc: isZh
                  ? "每一步均可保存草稿，并实时给出通俗清晰的字段校验提示。"
                  : "Save progress at any step with accessible inline validation.",
              },
              {
                num: "3",
                title: isZh ? "凭回执追踪进度" : "Track with your receipt",
                desc: isZh
                  ? "提交后立即签发 CW-2026 编码回执，随时在线查询核准状态。"
                  : "Receive an instant CW-2026 receipt number to check status anytime.",
              },
            ].map((item) => (
              <li
                key={item.num}
                style={{
                  backgroundColor: "var(--usw-surface)",
                  borderColor: "var(--usw-border)",
                }}
                className="flex items-start gap-3 border p-4"
              >
                <span
                  style={{
                    backgroundColor: "var(--usw-hero-bg)",
                    color: "var(--usw-hero-ink)",
                  }}
                  className="usw-tabular flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm font-extrabold"
                >
                  {item.num}
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="text-sm font-bold">{item.title}</div>
                  <p
                    style={{ color: "var(--usw-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Civic Identifier Footer Band */}
        <footer
          style={{
            backgroundColor: "var(--usw-hero-bg)",
            color: "var(--usw-hero-ink)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs"
        >
          <span className="inline-flex items-center gap-2 font-semibold">
            <UswIcon icon={ShieldCheck} size="sm" />
            <span>
              {isZh
                ? "CivicWorks 公共服务局（洁净室虚构机构）· 无障碍合规声明"
                : "CivicWorks Public Services (Clean-Room Demo) · Accessibility & FOIA Notice"}
            </span>
          </span>
          <span style={{ color: "var(--usw-hero-muted)" }} className="font-mono">
            civicworks.example
          </span>
        </footer>
      </main>
    </div>
  );
}
