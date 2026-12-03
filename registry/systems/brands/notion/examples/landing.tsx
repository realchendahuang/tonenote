import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  FolderKanban,
  Layers,
  Presentation,
  Search,
} from "lucide-react";
import * as React from "react";
import {
  NotionButton,
  NotionIcon,
  NotionInlineStatusPill,
  NotionSegmentedControl,
  NotionTag,
  TatamiMark,
} from "../primitives";

const TEMPLATE_ICONS: Record<
  "meeting" | "design" | "prd" | "deck",
  React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>
> = {
  meeting: FileText,
  design: Layers,
  prd: FolderKanban,
  deck: Presentation,
};

type TemplateId = keyof typeof TEMPLATE_ICONS;
type LandingLocale = "zh" | "en";

type TemplateTab = {
  id: TemplateId;
  title: string;
  desc: string;
  cta: string;
  docTitle: string;
  badge: string;
  bullets: string[];
};

const HERO_PILLS: Record<
  LandingLocale,
  { label: string; tone: "lavender" | "green" | "amber" }[]
> = {
  en: [
    { label: "plan", tone: "lavender" },
    { label: "ship", tone: "green" },
    { label: "build", tone: "amber" },
  ],
  zh: [
    { label: "规划", tone: "lavender" },
    { label: "交付", tone: "green" },
    { label: "协作", tone: "amber" },
  ],
};

const COPY = {
  en: {
    nav: ["Product", "Teams", "Individuals", "Pricing"],
    productMenuTitle: "Workspace Suite",
    productMenuItems: [
      { title: "Docs & Wikis", desc: "Structured pages with calm typography" },
      { title: "Databases", desc: "Table, Board & List views in one source" },
      { title: "Workspace AI", desc: "Shared context for humans and agents" },
    ],
    login: "Log in",
    tryFree: "Get Notion free",
    heroLine1: "The AI workspace",
    heroLine2Prefix: "where teams",
    heroLine2Suffix: "together.",
    heroBody:
      "Write, plan, and organize your company’s docs, projects, and knowledge in one connected workspace.",
    heroCtaPrimary: "Get Notion free",
    heroCtaSecondary: "Request a demo",
    trustedBy: "Trusted by teams at",
    share: "Share",
    updated: "Updated 2m ago · 4 contributors",
    openInWorkspace: "Open in workspace",
    tabs: [
      {
        id: "meeting" as TemplateId,
        title: "Meeting Notes",
        desc: "Connect people & projects with structured action items.",
        cta: "Duplicate Template",
        docTitle: "Q4 Architecture Review — Sync",
        badge: "In Review",
        bullets: [
          "Lock API schema freeze date with backend and mobile leads",
          "Confirm regional failover runbook ahead of holiday traffic",
          "Assign owner & due date inside inline sprint database",
        ],
      },
      {
        id: "design" as TemplateId,
        title: "Team Wiki",
        desc: "Keep handbooks, onboarding guides, and policies in one hub.",
        cta: "Explore Wiki",
        docTitle: "Engineering Handbook · v4.2",
        badge: "Shipped",
        bullets: [
          "New-hire Day 1 setup checklist across laptops and cloud access",
          "On-call escalation matrix with clear response targets",
          "Searchable architecture decision records linked to releases",
        ],
      },
      {
        id: "prd" as TemplateId,
        title: "Project Specs",
        desc: "A customizable PRD built for engineering and design clarity.",
        cta: "Open PRD",
        docTitle: "Workspace Search & Indexing v2",
        badge: "Draft",
        bullets: [
          "Instant keyboard command lookup across docs and databases",
          "Granular teamspace permissions with real-time link previews",
          "Contextual inline AI summaries grounded in cited team pages",
        ],
      },
      {
        id: "deck" as TemplateId,
        title: "Launch Brief",
        desc: "Tell your team’s story in a clean, scannable outline.",
        cta: "Preview Outline",
        docTitle: "Series B Narrative & Metrics",
        badge: "Ready",
        bullets: [
          "92% weekly active retention across engineering workspaces",
          "Unified docs, tasks, and AI agents inside one tree",
          "Single-click export to clean structured presentation",
        ],
      },
    ] as TemplateTab[],
    quoteText:
      "“We replaced four separate wikis and trackers with a single connected workspace. Onboarding now takes an afternoon instead of two weeks.”",
    quoteAuthor: "Linnea Lindqvist",
    quoteRole: "VP of Engineering, Northstar",
    pricingTitle: "One tool to run your company.",
    payMonthly: "Pay monthly",
    payYearly: "Pay yearly",
    saveYearly: "Save up to 20% with yearly",
    priceCurrency: "Price in USD",
    cluster1Title: "Essentials for staying organized.",
    cluster2Title: "The AI workspace for work that matters.",
    recommended: "Recommended",
    perMember: "per member / month",
    customPricing: "Custom pricing",
    plans: {
      free: {
        name: "Free",
        priceMonthly: "$0",
        priceYearly: "$0",
        desc: "For individuals to organize personal projects and life.",
        cta: "Sign up",
        items: ["Collaborative docs & wikis", "Basic page analytics", "Trial of Workspace AI"],
      },
      plus: {
        name: "Plus",
        priceMonthly: "$12",
        priceYearly: "$10",
        desc: "For small teams and professionals to work together.",
        cta: "Get started",
        items: ["Unlimited blocks for teams", "Unlimited file uploads", "Custom sites & forms"],
      },
      business: {
        name: "Business",
        priceMonthly: "$24",
        priceYearly: "$20",
        desc: "For growing businesses to streamline teamwork.",
        cta: "Get started",
        items: ["Workspace Agent & AI search", "Private teamspaces", "SAML single sign-on (SSO)"],
      },
      enterprise: {
        name: "Enterprise",
        priceMonthly: "Custom",
        priceYearly: "Custom",
        desc: "For organizations to operate with scalability and security.",
        cta: "Contact Sales",
        items: [
          "Zero data retention with AI",
          "Audit log & SCIM provisioning",
          "Dedicated success manager",
        ],
      },
    },
  },
  zh: {
    nav: ["产品", "团队", "个人", "定价"],
    productMenuTitle: "工作区套件",
    productMenuItems: [
      { title: "文档与知识库", desc: "结构化页面与克制耐读的排版" },
      { title: "多视图数据库", desc: "表格、看板与列表共享单一数据源" },
      { title: "工作区 AI", desc: "人与智能体共同读取的结构化上下文" },
    ],
    login: "登录",
    tryFree: "免费获取 Notion",
    heroLine1: "团队与智能体一起",
    heroLine2Prefix: "高效",
    heroLine2Suffix: "的工作区。",
    heroBody:
      "把公司的文档、项目进度与团队知识收进同一张安静的纸面，让每个人都能顺畅写作、规划与推进。",
    heroCtaPrimary: "免费获取 Notion",
    heroCtaSecondary: "预约演示",
    trustedBy: "受以下团队信赖",
    share: "共享",
    updated: "2 分钟前更新 · 4 位贡献者",
    openInWorkspace: "在工作区打开",
    tabs: [
      {
        id: "meeting" as TemplateId,
        title: "会议纪要",
        desc: "用结构化的行动项，把人和项目串起来。",
        cta: "复制模板",
        docTitle: "Q4 架构评审 · 同步会",
        badge: "评审中",
        bullets: [
          "与后端及移动端负责人锁定接口冻结节点",
          "在节日流量高峰前核对跨区域容灾手册",
          "在行内冲刺数据库里指派负责人与截止日期",
        ],
      },
      {
        id: "design" as TemplateId,
        title: "团队百科",
        desc: "把入职手册、工程规范与制度收在同一处。",
        cta: "浏览知识库",
        docTitle: "工程协作手册 · v4.2",
        badge: "已发布",
        bullets: [
          "新成员首日环境配置与云端权限申请清单",
          "值班响应升级矩阵与关键故障联系人",
          "按版本关联的可检索架构决策记录（ADR）",
        ],
      },
      {
        id: "prd" as TemplateId,
        title: "项目需求",
        desc: "为工程与设计清晰度而生的可定制 PRD。",
        cta: "打开 PRD",
        docTitle: "工作区搜索与索引 v2",
        badge: "草稿",
        bullets: [
          "跨文档与数据库的键盘优先快速检索体验",
          "细粒度团队空间权限与实时链接摘要预览",
          "基于团队文档引用的行内 AI 摘要与改写",
        ],
      },
      {
        id: "deck" as TemplateId,
        title: "发布大纲",
        desc: "用干净、可扫读的大纲讲清团队故事。",
        cta: "预览大纲",
        docTitle: "B 轮叙事与核心指标",
        badge: "就绪",
        bullets: [
          "工程团队工作区周活跃留存 92%",
          "文档、任务与 AI 智能体收在同一棵树里",
          "一键导出结构清晰的演示大纲",
        ],
      },
    ] as TemplateTab[],
    quoteText:
      "「我们用同一个工作区替代了四套分散的知识库和任务工具。新工程师现在一个下午就能摸清全部上下文，而不是花上两周。」",
    quoteAuthor: "Linnea Lindqvist",
    quoteRole: "工程副总裁 · Northstar",
    pricingTitle: "一款工具，驱动整家公司运转。",
    payMonthly: "按月付费",
    payYearly: "按年付费",
    saveYearly: "年付最高立省 20%",
    priceCurrency: "美元计价 (USD)",
    cluster1Title: "井然有序的基础套件。",
    cluster2Title: "面向核心业务的 AI 工作区。",
    recommended: "推荐",
    perMember: "每成员 / 月",
    customPricing: "定制报价",
    plans: {
      free: {
        name: "Free",
        priceMonthly: "$0",
        priceYearly: "$0",
        desc: "适合个人整理项目、笔记与日常规划。",
        cta: "免费注册",
        items: ["协作文档与知识库", "基础页面访问统计", "Workspace AI 试用额度"],
      },
      plus: {
        name: "Plus",
        priceMonthly: "$12",
        priceYearly: "$10",
        desc: "适合小型团队与专业协作者共同推进项目。",
        cta: "开始使用",
        items: ["团队无限区块容量", "无限文件上传体积", "自定义站点与收集表单"],
      },
      business: {
        name: "Business",
        priceMonthly: "$24",
        priceYearly: "$20",
        desc: "适合成长型企业统一知识与自动化流程。",
        cta: "开始使用",
        items: ["Workspace Agent 与 AI 检索", "私有团队空间", "SAML 单点登录 (SSO)"],
      },
      enterprise: {
        name: "Enterprise",
        priceMonthly: "定制",
        priceYearly: "定制",
        desc: "面向大型组织的可扩展治理与企业级合规。",
        cta: "联系销售",
        items: ["AI 零数据留存协议", "审计日志与 SCIM 同步", "专属客户成功顾问"],
      },
    },
  },
} as const;

export function NotionLandingExample({ locale = "en" }: { locale?: LandingLocale } = {}) {
  const copy = COPY[locale];
  const pills = HERO_PILLS[locale];
  const [pillIdx, setPillIdx] = React.useState(0);
  const [productMenuOpen, setProductMenuOpen] = React.useState(false);
  const [activeTabId, setActiveTabId] = React.useState<TemplateId>("meeting");
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("yearly");

  const activeTab = copy.tabs.find((t) => t.id === activeTabId) ?? copy.tabs[0];
  const activePill = pills[pillIdx % pills.length];

  return (
    <div
      style={{
        backgroundColor: "var(--notion-bg)",
        color: "var(--notion-ink-marketing)",
        fontFamily: "var(--notion-font-sans)",
      }}
      className="min-h-full"
    >
      {/* Official notion.com 64px Sticky Header (3-Column Grid: Logo | Centered Nav | Actions) */}
      <header
        style={{
          backgroundColor: "var(--notion-bg)",
          boxShadow: "var(--notion-shadow-nav)",
        }}
        className="sticky top-0 z-20 flex min-h-[64px] items-center px-4 sm:px-6"
      >
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center gap-2 text-[var(--notion-ink-strong)]">
            <TatamiMark className="h-6 w-6" />
            <span className="text-[16px] font-semibold tracking-tight">Workspace</span>
          </div>

          <nav className="relative hidden items-center justify-center gap-1 md:flex">
            {copy.nav.map((item, idx) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  if (idx === 0) setProductMenuOpen((v) => !v);
                  else setProductMenuOpen(false);
                }}
                className="notion-btn-ghost inline-flex h-[30px] cursor-pointer items-center gap-1 rounded-[4px] px-2.5 text-[14px] font-medium"
              >
                <span>{item}</span>
                {idx === 0 ? (
                  <ChevronDown
                    size={13}
                    strokeWidth={1.85}
                    className={`opacity-65 transition-transform duration-150 ${
                      productMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                ) : null}
              </button>
            ))}

            {productMenuOpen ? (
              <div
                style={{
                  backgroundColor: "var(--notion-bg-popover)",
                  boxShadow: "var(--notion-shadow-popover)",
                }}
                className="notion-popover-enter absolute top-full left-0 z-30 mt-2 w-72 rounded-[12px] p-1.5 text-left"
              >
                <div className="px-2.5 py-1 text-[11px] font-medium text-[var(--notion-ink-muted)]">
                  {copy.productMenuTitle}
                </div>
                {copy.productMenuItems.map((m) => (
                  <button
                    key={m.title}
                    type="button"
                    onClick={() => setProductMenuOpen(false)}
                    className="notion-whisper flex w-full cursor-pointer flex-col rounded-[6px] px-2.5 py-2 text-left hover:bg-[var(--notion-bg-hover)]"
                  >
                    <span className="text-[13.5px] font-medium text-[var(--notion-ink-strong)]">
                      {m.title}
                    </span>
                    <span className="text-[12px] text-[var(--notion-ink-muted)]">{m.desc}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </nav>

          <div className="flex items-center justify-end gap-2">
            <NotionButton variant="ghost" size="sm" className="hidden sm:inline-flex">
              {copy.login}
            </NotionButton>
            <NotionButton variant="blue" size="sm">
              {copy.tryFree}
            </NotionButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-24 px-4 py-16 sm:px-6 sm:py-24">
        {/* ====================================================================
         * 1. Official notion.com Hero: Tight 600-Weight Display + Inline Pill
         * ==================================================================== */}
        <section className="mx-auto flex max-w-4xl flex-col items-center space-y-5 text-center">
          <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.045em] text-[var(--notion-ink-strong)] sm:text-6xl sm:leading-[1.04] lg:text-[84px]">
            <span className="block">{copy.heroLine1}</span>
            <span className="mt-1 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <span>{copy.heroLine2Prefix}</span>
              <NotionInlineStatusPill
                label={activePill.label}
                tone={activePill.tone}
                onClick={() => setPillIdx((i) => i + 1)}
              />
              <span>{copy.heroLine2Suffix}</span>
            </span>
          </h1>

          <p className="max-w-[46ch] text-[18px] leading-[1.4] tracking-[-0.006em] text-[var(--notion-ink-secondary)] sm:text-[20px]">
            {copy.heroBody}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <NotionButton variant="blue">{copy.heroCtaPrimary}</NotionButton>
            <NotionButton variant="soft-blue">{copy.heroCtaSecondary}</NotionButton>
          </div>

          {/* Quiet Monochrome Customer Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 pt-5 text-[13px] text-[var(--notion-ink-muted)]">
            <span>{copy.trustedBy}</span>
            {["OpenAI", "Figma", "Ramp", "Vercel", "Toyota"].map((co) => (
              <span
                key={co}
                className="font-semibold tracking-tight text-[var(--notion-ink-strong)] opacity-70"
              >
                {co}
              </span>
            ))}
          </div>
        </section>

        {/* ====================================================================
         * 2. Tight 8px-Gap Link/Template Cards (12px radius, 1px #0000001A)
         * ==================================================================== */}
        <section className="space-y-6">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {copy.tabs.map((tab) => {
              const isActive = tab.id === activeTabId;
              const Icon = TEMPLATE_ICONS[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  style={{
                    backgroundColor: isActive
                      ? "var(--notion-bg-card)"
                      : "var(--notion-bg-recessed)",
                    borderColor: isActive ? "var(--notion-border-hairline)" : "transparent",
                    boxShadow: isActive ? "var(--notion-shadow-200)" : "none",
                  }}
                  className="flex min-w-0 cursor-pointer flex-col justify-between rounded-[12px] border p-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--notion-blue-600)]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[16px] font-bold tracking-[-0.01em] text-[var(--notion-ink-strong)]">
                        {tab.title}
                      </span>
                      <NotionIcon
                        icon={Icon}
                        size="md"
                        className={
                          isActive
                            ? "text-[var(--notion-blue-500)]"
                            : "text-[var(--notion-ink-faint)]"
                        }
                      />
                    </div>
                    <p className="text-[14px] leading-[1.45] text-[var(--notion-ink-secondary)]">
                      {tab.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      color: isActive ? "var(--notion-blue-500)" : "var(--notion-ink-muted)",
                    }}
                    className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-medium"
                  >
                    <span>{tab.cta}</span>
                    <NotionIcon icon={ArrowRight} size="xs" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Warm Stone Stage (#F6F5F4) + Deep 6-Layer --notion-shadow-300 App Frame */}
          <div
            style={{
              backgroundColor: "var(--notion-bg-stage)",
              borderColor: "var(--notion-border)",
            }}
            className="overflow-hidden rounded-[12px] border p-4 pb-0 sm:p-8 sm:pb-0"
          >
            <div
              key={activeTab.id}
              style={{
                backgroundColor: "var(--notion-bg-card)",
                boxShadow: "var(--notion-shadow-300)",
              }}
              className="notion-row-enter mx-auto max-w-4xl overflow-hidden rounded-t-[12px]"
            >
              {/* Mock App Top Window Chrome */}
              <div
                style={{
                  backgroundColor: "var(--notion-bg-sidebar)",
                  borderColor: "var(--notion-border)",
                }}
                className="flex items-center justify-between gap-3 border-b px-4 py-2.5 text-xs"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--notion-ink-faint)]/40" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--notion-ink-faint)]/40" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--notion-ink-faint)]/40" />
                  <span className="ml-1 truncate font-medium text-[var(--notion-ink)]">
                    {activeTab.title} / {activeTab.docTitle}
                  </span>
                </div>
                <div className="hidden shrink-0 items-center gap-2 text-[var(--notion-ink-muted)] sm:flex">
                  <NotionIcon icon={Search} size="xs" />
                  <span>{copy.share}</span>
                </div>
              </div>

              {/* Document Preview Body */}
              <div className="space-y-5 p-5 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--notion-ink-strong)] sm:text-3xl">
                    {activeTab.docTitle}
                  </h3>
                  <NotionTag tone={activeTabId === "design" ? "green" : "blue"} dot>
                    {activeTab.badge}
                  </NotionTag>
                </div>

                <div className="space-y-1.5">
                  {activeTab.bullets.map((line) => (
                    <div
                      key={line}
                      className="notion-whisper flex items-start gap-2.5 rounded-[4px] px-2 py-1.5 text-[15px] hover:bg-[var(--notion-bg-hover)]"
                    >
                      <NotionIcon
                        icon={CheckCircle2}
                        size="sm"
                        className="mt-0.5 text-[var(--notion-app-blue)]"
                      />
                      <span className="text-[var(--notion-ink)]">{line}</span>
                    </div>
                  ))}
                </div>

                <div
                  style={{ borderColor: "var(--notion-border)" }}
                  className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs text-[var(--notion-ink-muted)]"
                >
                  <span>{copy.updated}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[var(--notion-blue-500)]">
                    {copy.openInWorkspace} <NotionIcon icon={ArrowRight} size="xs" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 3. Official Lyon Text (Source Serif 4) Editorial Testimonial Band
         * ==================================================================== */}
        <section
          style={{
            backgroundColor: "var(--notion-bg-recessed)",
          }}
          className="rounded-[12px] px-6 py-10 text-center sm:px-14 sm:py-14"
        >
          <figure className="mx-auto max-w-2xl space-y-5">
            <blockquote
              style={{ fontFamily: "var(--notion-font-serif)" }}
              className="text-[20px] leading-[1.55] font-normal text-[var(--notion-ink-strong)] sm:text-[24px]"
            >
              {copy.quoteText}
            </blockquote>
            <figcaption className="text-[14px] text-[var(--notion-ink-secondary)]">
              <span className="font-semibold text-[var(--notion-ink-strong)]">
                {copy.quoteAuthor}
              </span>
              <span className="mx-2 opacity-40">·</span>
              <span>{copy.quoteRole}</span>
            </figcaption>
          </figure>
        </section>

        {/* ====================================================================
         * 4. Dual-Cluster Pricing Section (Measured from notion.com/pricing)
         * ==================================================================== */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-[var(--notion-ink-strong)] sm:text-[48px]">
            {copy.pricingTitle}
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <NotionSegmentedControl
                value={billing}
                onChange={setBilling}
                shape="pill"
                size="md"
                options={[
                  { value: "monthly", label: copy.payMonthly },
                  { value: "yearly", label: copy.payYearly },
                ]}
              />
              <span className="text-[13px] font-medium text-[var(--notion-blue-500)]">
                {copy.saveYearly}
              </span>
            </div>
            <span className="text-[13px] text-[var(--notion-ink-muted)]">{copy.priceCurrency}</span>
          </div>

          {/* Two Grouped Super-Cards: White Bordered (Essentials) vs Blue-100 Wash (AI Workspace) */}
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Cluster 1: Essentials (Free + Plus) */}
            <div
              style={{
                backgroundColor: "var(--notion-bg-card)",
                borderColor: "var(--notion-border-hairline)",
              }}
              className="min-w-0 space-y-6 rounded-[12px] border p-6 sm:p-7"
            >
              <h3 className="max-w-[18ch] text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[var(--notion-ink-strong)]">
                {copy.cluster1Title}
              </h3>

              <div className="grid gap-6 sm:grid-cols-2">
                {(["free", "plus"] as const).map((key) => {
                  const plan = copy.plans[key];
                  const price = billing === "yearly" ? plan.priceYearly : plan.priceMonthly;
                  return (
                    <div key={key} className="flex min-w-0 flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="text-[16px] font-bold text-[var(--notion-ink-strong)]">
                          {plan.name}
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-bold tabular-nums text-[var(--notion-ink-strong)]">
                            {price}
                          </span>
                          <span className="text-xs text-[var(--notion-ink-muted)]">
                            {copy.perMember}
                          </span>
                        </div>
                        <p className="text-[13.5px] leading-[1.45] text-[var(--notion-ink-secondary)]">
                          {plan.desc}
                        </p>
                        <NotionButton variant="soft-blue" size="sm" className="w-full">
                          {plan.cta}
                        </NotionButton>
                      </div>

                      <ul className="space-y-2 text-[13px] text-[var(--notion-ink-secondary)]">
                        {plan.items.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <NotionIcon
                              icon={Check}
                              size="xs"
                              className="mt-0.5 text-[var(--notion-ink-strong)]"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cluster 2: AI Workspace (Business + Enterprise) */}
            <div
              style={{
                backgroundColor: "var(--notion-blue-100)",
                borderColor: "var(--notion-border)",
              }}
              className="min-w-0 space-y-6 rounded-[12px] border p-6 sm:p-7"
            >
              <h3 className="max-w-[22ch] text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[var(--notion-ink-strong)]">
                {copy.cluster2Title}
              </h3>

              <div className="grid gap-6 sm:grid-cols-2">
                {(["business", "enterprise"] as const).map((key) => {
                  const plan = copy.plans[key];
                  const isBusiness = key === "business";
                  const price = billing === "yearly" ? plan.priceYearly : plan.priceMonthly;
                  return (
                    <div key={key} className="flex min-w-0 flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[16px] font-bold text-[var(--notion-ink-strong)]">
                            {plan.name}
                          </span>
                          {isBusiness ? (
                            <NotionTag tone="blue">{copy.recommended}</NotionTag>
                          ) : null}
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-bold tabular-nums text-[var(--notion-ink-strong)]">
                            {isBusiness ? price : copy.customPricing}
                          </span>
                          {isBusiness ? (
                            <span className="text-xs text-[var(--notion-ink-muted)]">
                              {copy.perMember}
                            </span>
                          ) : null}
                        </div>
                        <p className="text-[13.5px] leading-[1.45] text-[var(--notion-ink-secondary)]">
                          {plan.desc}
                        </p>
                        <NotionButton
                          variant={isBusiness ? "blue" : "surface"}
                          size="sm"
                          className="w-full"
                        >
                          {plan.cta}
                        </NotionButton>
                      </div>

                      <ul className="space-y-2 text-[13px] text-[var(--notion-ink-secondary)]">
                        {plan.items.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <NotionIcon
                              icon={Check}
                              size="xs"
                              className="mt-0.5 text-[var(--notion-blue-600)]"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default NotionLandingExample;
