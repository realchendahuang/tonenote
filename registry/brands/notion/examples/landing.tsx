import * as React from "react";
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
import {
  NotionButton,
  NotionEditorialSticker,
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
  { label: string; tone: "green" | "blue" | "orange" }[]
> = {
  en: [
    { label: "Ship", tone: "green" },
    { label: "Plan", tone: "blue" },
    { label: "Sync", tone: "orange" },
  ],
  zh: [
    { label: "高效交付", tone: "green" },
    { label: "协同规划", tone: "blue" },
    { label: "同步知识", tone: "orange" },
  ],
};

const COPY = {
  en: {
    nav: ["Product", "Docs", "Enterprise", "Pricing"],
    productMenuTitle: "Tatami Suite",
    productMenuItems: [
      { title: "Docs & Wikis", desc: "3-font pages with 708px reading rhythm" },
      { title: "Databases", desc: "Table, Board & List views in one source" },
      { title: "Workspace Agents", desc: "Structured context humans & AI share" },
    ],
    requestDemo: "Request a demo",
    tryFree: "Get Workspace free",
    heroPrefix: "Where teams and agents",
    heroSuffix: "together.",
    heroHint: "Click the status pill to cycle states",
    heroBody:
      "Capture context, find answers, and organize specs, roadmaps, and meeting docs in one calm workspace built for humans and AI.",
    heroCtaPrimary: "Get Workspace free",
    heroCtaSecondary: "Request a demo",
    trustedBy: "Trusted by product teams at",
    share: "Share",
    updated: "Updated 2m ago · 4 contributors",
    openInWorkspace: "Open in workspace",
    tabs: [
      {
        id: "meeting" as TemplateId,
        title: "Meeting Notes",
        desc: "Connect people & projects with structured action items.",
        cta: "Duplicate Template →",
        docTitle: "Q4 Architecture Review — Sync",
        badge: "In Review",
        bullets: [
          "Align marketing display hierarchy at tight 600 weight (1.04 leading)",
          "Replace heavy card shadows with 1px Tatami stone borders (#dfdcd9)",
          "Assign owner & due date inside inline sprint database",
        ],
      },
      {
        id: "design" as TemplateId,
        title: "Design System",
        desc: "All your company’s design tokens and assets in one place.",
        cta: "Explore Spec →",
        docTitle: "Tatami Token Spec · v4.2",
        badge: "Shipped",
        bullets: [
          "Warm canvas #ffffff paired with #f9f9f8 sidebar tree",
          "10-hue pastel status spectrum with calibrated ink (incl. Brown)",
          "Zero-bounce 75ms whisper hover & 150ms Expo Out popovers",
        ],
      },
      {
        id: "prd" as TemplateId,
        title: "Project requirements",
        desc: "A customizable PRD built for engineering and design clarity.",
        cta: "Open PRD →",
        docTitle: "Workspace Slash Menu v2",
        badge: "Draft",
        bullets: [
          "Keyboard-first block insertion via / command trigger",
          "Zero layout shift via 0fr → 1fr toggle disclosure",
          "Contextual inline AI rewrite with 1400ms shimmer sweep",
        ],
      },
      {
        id: "deck" as TemplateId,
        title: "Pitch deck",
        desc: "Tell your team’s story in a clean, scannable outline.",
        cta: "Preview Outline →",
        docTitle: "Series B Narrative & Metrics",
        badge: "Ready",
        bullets: [
          "92% weekly active retention across engineering workspaces",
          "Unified docs, tasks, and AI agents inside one tree",
          "Single-click export to clean structured presentation",
        ],
      },
    ] as TemplateTab[],
    pricingEyebrow: "2026 Dual-Cluster Pricing",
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
        items: ["Zero data retention with AI", "Audit log & SCIM provisioning", "Dedicated success manager"],
      },
    },
  },
  zh: {
    nav: ["产品", "文档", "企业版", "定价"],
    productMenuTitle: "Tatami 套件",
    productMenuItems: [
      { title: "文档与知识库", desc: "三字体切换与 708px 舒适行宽" },
      { title: "多视图数据库", desc: "表格、看板与列表共享单一数据源" },
      { title: "工作区智能体", desc: "人与 AI 共同读取的结构化上下文" },
    ],
    requestDemo: "预约演示",
    tryFree: "免费获取 Workspace",
    heroPrefix: "让团队与智能体一起",
    heroSuffix: "。",
    heroHint: "点击行内状态胶囊切换状态",
    heroBody:
      "把散落的团队规范、路线图与会议文档沉淀为统一上下文，让人和智能体在安静的结构中顺畅协作。",
    heroCtaPrimary: "免费获取 Workspace",
    heroCtaSecondary: "预约演示",
    trustedBy: "受以下产品团队信赖",
    share: "共享",
    updated: "2 分钟前更新 · 4 位贡献者",
    openInWorkspace: "在工作区打开",
    tabs: [
      {
        id: "meeting" as TemplateId,
        title: "会议纪要",
        desc: "用结构化的行动项，把人和项目串起来。",
        cta: "复制模板 →",
        docTitle: "Q4 架构评审 · 同步会",
        badge: "评审中",
        bullets: [
          "营销页主标题锁定紧致 600 字重（1.04 行高）",
          "用 1px Tatami 石色描边（#dfdcd9）取代厚重阴影",
          "在行内冲刺数据库里指派负责人与截止日期",
        ],
      },
      {
        id: "design" as TemplateId,
        title: "设计系统",
        desc: "公司全部设计 Token 与规范收在同一处。",
        cta: "查看规范 →",
        docTitle: "Tatami Token 规范 · v4.2",
        badge: "已发布",
        bullets: [
          "暖白画布 #ffffff 搭配 #f9f9f8 侧边栏页树",
          "完整 10 色粉彩状态谱系（含 Brown）配深墨字",
          "零回弹 75ms 低语悬停与 150ms Expo Out 浮层弹出",
        ],
      },
      {
        id: "prd" as TemplateId,
        title: "项目需求",
        desc: "为工程与设计清晰度而生的可定制 PRD。",
        cta: "打开 PRD →",
        docTitle: "工作区斜杠菜单 v2",
        badge: "草稿",
        bullets: [
          "键盘优先，用 / 触发浮层插入基础区块",
          "用 0fr → 1fr 网格折叠实现零布局跳动",
          "行内 AI 改写支持 1400ms Shimmer 扫光反馈",
        ],
      },
      {
        id: "deck" as TemplateId,
        title: "路演材料",
        desc: "用干净、可扫读的大纲讲清团队故事。",
        cta: "预览大纲 →",
        docTitle: "B 轮叙事与核心指标",
        badge: "就绪",
        bullets: [
          "工程团队工作区周活跃留存 92%",
          "文档、任务与 AI 智能体收在同一棵树里",
          "一键导出结构清晰的演示大纲",
        ],
      },
    ] as TemplateTab[],
    pricingEyebrow: "2026 双簇定价矩阵",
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
        color: "var(--notion-ink)",
        fontFamily: "var(--notion-font-sans)",
      }}
      className="min-h-full"
    >
      {/* Sticky Crisp White Nav with subtle 1px bottom shadow */}
      <header
        style={{
          backgroundColor: "var(--notion-bg)",
          boxShadow: "var(--notion-shadow-nav)",
        }}
        className="sticky top-0 z-20 px-4 py-2.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex shrink-0 items-center gap-2 text-[var(--notion-ink-strong)]">
              <TatamiMark className="h-6 w-6" />
              <span className="text-[15px] font-semibold tracking-tight">Workspace</span>
            </div>

            <nav className="relative hidden items-center gap-1 text-[14px] font-medium md:flex">
              {copy.nav.map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    if (idx === 0) setProductMenuOpen((v) => !v);
                    else setProductMenuOpen(false);
                  }}
                  className="notion-whisper inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-[var(--notion-ink)] hover:bg-[var(--notion-bg-hover)]"
                >
                  <span>{item}</span>
                  {idx === 0 ? (
                    <ChevronDown
                      size={14}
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
                    backgroundColor: "var(--notion-bg-card)",
                    boxShadow: "var(--notion-shadow-popover)",
                  }}
                  className="notion-popover-enter absolute top-full left-0 z-30 mt-2 w-72 rounded-[10px] p-1.5 text-left"
                >
                  <div className="px-2.5 py-1 text-[11px] font-medium text-[var(--notion-ink-muted)]">
                    {copy.productMenuTitle}
                  </div>
                  {copy.productMenuItems.map((m) => (
                    <button
                      key={m.title}
                      type="button"
                      onClick={() => setProductMenuOpen(false)}
                      className="notion-whisper flex w-full flex-col rounded-[6px] px-2.5 py-2 text-left hover:bg-[var(--notion-bg-hover)]"
                    >
                      <span className="text-[13px] font-medium text-[var(--notion-ink-strong)]">
                        {m.title}
                      </span>
                      <span className="text-[11.5px] text-[var(--notion-ink-muted)]">{m.desc}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <NotionButton variant="ghost" size="sm" className="hidden sm:inline-flex">
              {copy.requestDemo}
            </NotionButton>
            <NotionButton variant="blue" size="sm">
              {copy.tryFree}
            </NotionButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        {/* ====================================================================
         * 1. Hero: 2026 notion.com Tight 600-Weight Display + Inline Status Pill
         * ==================================================================== */}
        <section className="mx-auto flex max-w-3xl flex-col items-center space-y-5 text-center">
          <h1 className="text-4xl font-semibold leading-[1.18] tracking-[-0.035em] text-[var(--notion-ink-strong)] sm:text-6xl sm:leading-[1.12] lg:text-[72px]">
            {copy.heroPrefix}{" "}
            <NotionInlineStatusPill
              label={activePill.label}
              tone={activePill.tone}
              onClick={() => setPillIdx((i) => i + 1)}
            />{" "}
            {copy.heroSuffix}
          </h1>

          <p className="max-w-[48ch] text-[16px] leading-[1.5] text-[var(--notion-ink-secondary)] sm:text-[18px]">
            {copy.heroBody}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <NotionButton variant="blue">{copy.heroCtaPrimary}</NotionButton>
            <NotionButton variant="soft-blue">{copy.heroCtaSecondary}</NotionButton>
          </div>

          <span className="text-[11.5px] text-[var(--notion-ink-muted)]">{copy.heroHint}</span>

          {/* Quiet Monochrome Customer Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3 text-xs text-[var(--notion-ink-muted)]">
            <span>{copy.trustedBy}</span>
            {["Linearity", "Northstar", "Kestrel", "Beacon", "Quarry"].map((co) => (
              <span
                key={co}
                className="font-semibold tracking-tight text-[var(--notion-ink-secondary)] opacity-80"
              >
                {co}
              </span>
            ))}
          </div>
        </section>

        {/* ====================================================================
         * 2. Active (#fff + 1px #dfdcd9) vs Recessed (#f6f5f4) 4-Card Switcher
         * ==================================================================== */}
        <section className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {copy.tabs.map((tab) => {
              const isActive = tab.id === activeTabId;
              const Icon = TEMPLATE_ICONS[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  style={{
                    backgroundColor: isActive ? "var(--notion-bg-card)" : "var(--notion-bg-recessed)",
                    borderColor: isActive ? "var(--notion-border-strong)" : "transparent",
                    boxShadow: isActive ? "var(--notion-shadow-100)" : "none",
                  }}
                  className="notion-btn-motion flex min-w-0 flex-col justify-between rounded-[12px] border p-4 text-left"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[15px] font-semibold text-[var(--notion-ink-strong)]">
                        {tab.title}
                      </span>
                      <NotionIcon
                        icon={Icon}
                        size="sm"
                        className={
                          isActive
                            ? "text-[var(--notion-blue-600)]"
                            : "text-[var(--notion-ink-faint)]"
                        }
                      />
                    </div>
                    <p className="text-[13px] leading-snug text-[var(--notion-ink-secondary)]">
                      {tab.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      color: isActive ? "var(--notion-blue-600)" : "var(--notion-ink-muted)",
                    }}
                    className="mt-3 text-xs font-medium"
                  >
                    {tab.cta}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Token-Calibrated Warm Stone Stage + 6-Layer --notion-shadow-300 App Frame */}
          <div
            style={{
              backgroundColor: "var(--notion-bg-stage)",
              borderColor: "var(--notion-border)",
            }}
            className="overflow-hidden rounded-[16px] border p-4 pb-0 sm:p-8 sm:pb-0"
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
                  <h3 className="text-xl font-semibold tracking-tight text-[var(--notion-ink-strong)] sm:text-3xl">
                    {activeTab.docTitle}
                  </h3>
                  <NotionTag tone={activeTabId === "design" ? "green" : "blue"} dot>
                    {activeTab.badge}
                  </NotionTag>
                </div>

                <div className="space-y-2">
                  {activeTab.bullets.map((line) => (
                    <div
                      key={line}
                      className="notion-whisper flex items-start gap-2.5 rounded-[6px] px-2 py-1.5 text-[14.5px] hover:bg-[var(--notion-bg-hover)]"
                    >
                      <NotionIcon
                        icon={CheckCircle2}
                        size="sm"
                        className="mt-0.5 text-[var(--notion-app-blue)]"
                      />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>

                <div
                  style={{ borderColor: "var(--notion-border)" }}
                  className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs text-[var(--notion-ink-muted)]"
                >
                  <span>{copy.updated}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[var(--notion-blue-600)]">
                    {copy.openInWorkspace} <NotionIcon icon={ArrowRight} size="xs" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 3. 2026 Dual-Cluster Pricing Section (Measured from notion.com/pricing)
         * ==================================================================== */}
        <section
          style={{ borderColor: "var(--notion-border)" }}
          className="space-y-6 border-t pt-12"
        >
          <div className="space-y-2">
            <span
              style={{ color: "var(--notion-ink-muted)", fontFamily: "var(--notion-font-mono)" }}
              className="text-[11px] uppercase tracking-wider"
            >
              {copy.pricingEyebrow}
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--notion-ink-strong)] sm:text-4xl">
              {copy.pricingTitle}
            </h2>
          </div>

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
              <span className="text-xs font-medium text-[var(--notion-blue-600)]">
                {copy.saveYearly}
              </span>
            </div>
            <span className="text-xs text-[var(--notion-ink-muted)]">{copy.priceCurrency}</span>
          </div>

          {/* Two Grouped Super-Cards: White Bordered (Essentials) vs Blue-100 Wash (AI Workspace) */}
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Cluster 1: Essentials (Free + Plus) */}
            <div
              style={{
                backgroundColor: "var(--notion-bg-card)",
                borderColor: "var(--notion-border-strong)",
              }}
              className="min-w-0 space-y-6 rounded-[16px] border p-5 sm:p-7"
            >
              <h3 className="max-w-[18ch] text-2xl font-semibold leading-tight tracking-[-0.025em] text-[var(--notion-ink-strong)]">
                {copy.cluster1Title}
              </h3>

              <div className="grid gap-6 sm:grid-cols-2">
                {(["free", "plus"] as const).map((key) => {
                  const plan = copy.plans[key];
                  const price = billing === "yearly" ? plan.priceYearly : plan.priceMonthly;
                  return (
                    <div key={key} className="flex min-w-0 flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="text-base font-semibold text-[var(--notion-ink-strong)]">
                          {plan.name}
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-semibold tabular-nums text-[var(--notion-ink-strong)]">
                            {price}
                          </span>
                          <span className="text-xs text-[var(--notion-ink-muted)]">
                            {copy.perMember}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--notion-ink-secondary)]">
                          {plan.desc}
                        </p>
                        <NotionButton variant="soft-blue" size="sm" className="w-full">
                          {plan.cta}
                        </NotionButton>
                      </div>

                      <ul className="space-y-2 text-xs text-[var(--notion-ink-secondary)]">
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

            {/* Cluster 2: AI Workspace (Business + Enterprise) with Clean-Room Sticker Trio */}
            <div
              style={{
                backgroundColor: "var(--notion-blue-100)",
                borderColor: "var(--notion-border)",
              }}
              className="relative min-w-0 space-y-6 rounded-[16px] border p-5 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="max-w-[22ch] text-2xl font-semibold leading-tight tracking-[-0.025em] text-[var(--notion-ink-strong)]">
                  {copy.cluster2Title}
                </h3>
                <div className="hidden shrink-0 items-center -space-x-2 text-[var(--notion-ink-strong)] sm:flex">
                  <NotionEditorialSticker kind="page-stack" className="h-11 w-11 -rotate-6" />
                  <NotionEditorialSticker kind="database-grid" className="h-11 w-11 rotate-3" />
                  <NotionEditorialSticker kind="slash-command" className="h-11 w-11 -rotate-3" />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {(["business", "enterprise"] as const).map((key) => {
                  const plan = copy.plans[key];
                  const isBusiness = key === "business";
                  const price = billing === "yearly" ? plan.priceYearly : plan.priceMonthly;
                  return (
                    <div key={key} className="flex min-w-0 flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-semibold text-[var(--notion-ink-strong)]">
                            {plan.name}
                          </span>
                          {isBusiness ? (
                            <NotionTag tone="blue">{copy.recommended}</NotionTag>
                          ) : null}
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-semibold tabular-nums text-[var(--notion-ink-strong)]">
                            {isBusiness ? price : copy.customPricing}
                          </span>
                          {isBusiness ? (
                            <span className="text-xs text-[var(--notion-ink-muted)]">
                              {copy.perMember}
                            </span>
                          ) : null}
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--notion-ink-secondary)]">
                          {plan.desc}
                        </p>
                        <NotionButton
                          variant={isBusiness ? "blue" : "outline"}
                          size="sm"
                          className="w-full"
                        >
                          {plan.cta}
                        </NotionButton>
                      </div>

                      <ul className="space-y-2 text-xs text-[var(--notion-ink-secondary)]">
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
