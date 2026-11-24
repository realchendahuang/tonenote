import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Download,
  Plus,
  RotateCcw,
} from "lucide-react";
import * as React from "react";
import {
  ClaudeAnnouncementToast,
  ClaudeButton,
  ClaudeSegmentedPill,
  OrganicScribbleArt,
  TierGrowthMark,
  WarmRayMark,
} from "../primitives";

type Locale = "zh" | "en";

interface WorkflowRole {
  id: "engineering" | "research" | "operations";
  label: string;
  time: string;
  heading: string;
  description: string;
  prompt: string;
  model: string;
  effort: string;
  cardBg: string;
  backBg1: string;
  backBg2: string;
  artifactTitle: string;
  artifactKind: string;
  artifactLines: string[];
}

interface DispatchCard {
  tag: string;
  date: string;
  title: string;
  summary: string;
  metaLabel: string;
  metaLinks: string[];
  cardLabel: string;
  palette: [string, string, string];
}

interface PlanTier {
  name: string;
  subtitle: string;
  stage: 1 | 2 | 3 | 4;
  prices: { individual: string; team: string; api: string };
  notes: { individual: string; team: string; api: string };
  highlighted?: boolean;
  features: string[];
}

const COPY: Record<
  Locale,
  {
    nav: string[];
    login: string;
    contactSales: string;
    tryCta: string;
    breadcrumb: string;
    exploreHere: string;
    heroEyebrow: string;
    heroTitle: string;
    heroLead: string;
    downloadMac: string;
    workflowTitle: string;
    workflowLead: string;
    replay: string;
    roles: WorkflowRole[];
    dispatchesTitle: string;
    dispatchesSub: string;
    viewLabel: string;
    readAnnouncement: string;
    dispatches: DispatchCard[];
    pricingTitle: string;
    billingOptions: Array<{ value: "individual" | "team" | "api"; label: string }>;
    currentSelection: string;
    plans: PlanTier[];
    toastEyebrow: string;
    toastTitle: string;
    toastDesc: string;
    toastCta: string;
    footerColophon: string;
    missionTitle: string;
    missionBody: string;
    footerGroups: Array<{ title: string; links: string[] }>;
  }
> = {
  en: {
    nav: ["Product", "Developers", "Enterprise", "Resources", "Pricing"],
    login: "Login",
    contactSales: "Contact sales",
    tryCta: "Try Solstice",
    breadcrumb: "Product / Overview",
    exploreHere: "Explore here",
    heroEyebrow: "Solstice for Work",
    heroTitle: "Give your best work room to breathe",
    heroLead:
      "Hand Solstice a task, not just a question. Tackle routines, tangled architectures, and long research projects with calm oversight.",
    downloadMac: "Download for macOS",
    workflowTitle: "Put Solstice to work",
    workflowLead:
      "Delegate tasks on a schedule or mid-sprint, steer from anywhere, and review every output before it ships.",
    replay: "Replay workflow",
    roles: [
      {
        id: "operations",
        label: "Operations",
        time: "8 AM",
        heading: "Keep up with reviews all day",
        description:
          "Solstice reads each meeting transcript, extracts open commitments and owners into one shared summary, and prepares follow-ups before the next session begins.",
        prompt: "After each weekly sync, draft the owner checklist and flag overdue items",
        model: "Opus",
        effort: "High",
        cardBg: "var(--claude-peach)",
        backBg1: "var(--claude-heather)",
        backBg2: "var(--claude-cactus)",
        artifactTitle: "weekly-commitments.md",
        artifactKind: "Artifact · Checklist",
        artifactLines: [
          "✓ Sync Q4 vendor renewal terms — Maya (Due Tue)",
          "! Escalate EU invoice sign-off — 2 days overdue",
          "○ Draft launch readiness note — Alex (Thu 10:00)",
        ],
      },
      {
        id: "engineering",
        label: "Engineering",
        time: "12 PM",
        heading: "Hand off multi-file migrations",
        description:
          "Delegate a bug fix, schema refactor, or test suite upgrade across your repository. You set permissions, inspect the diff, and approve every change before merge.",
        prompt: "Trace duplicate checkout charges and add idempotency key tests",
        model: "Opus",
        effort: "Extended",
        cardBg: "var(--claude-heather)",
        backBg1: "var(--claude-cactus)",
        backBg2: "var(--claude-peach)",
        artifactTitle: "checkout-retry.diff",
        artifactKind: "Artifact · Patch",
        artifactLines: [
          "+ const key = hashOrder(orderId, attemptWindow);",
          "+ await ledger.lockIdempotency(key, { ttl: 300 });",
          "✓ 14/14 integration & retry assertions passing",
        ],
      },
      {
        id: "research",
        label: "Research",
        time: "4 PM",
        heading: "Synthesize papers into clear briefs",
        description:
          "Compare methodologies across lengthy PDFs and datasets without losing exact citations, surfacing contradictions and open questions in calm prose.",
        prompt: "Compare evaluation benchmarks across the three attached safety reports",
        model: "Sonnet",
        effort: "Standard",
        cardBg: "var(--claude-cactus)",
        backBg1: "var(--claude-peach)",
        backBg2: "var(--claude-heather)",
        artifactTitle: "eval-synthesis.md",
        artifactKind: "Artifact · Brief",
        artifactLines: [
          "Report A (p.14): 94.2% refusal accuracy · n=1,200",
          "Report B (p.29): 91.8% multi-turn consistency",
          "Gap flagged: unaligned rubrics on tool-use audits",
        ],
      },
    ],
    dispatchesTitle: "Latest research and announcements",
    dispatchesSub: "Public papers and system cards",
    viewLabel: "View",
    readAnnouncement: "Read announcement",
    dispatches: [
      {
        tag: "Announcements",
        date: "Nov 14, 2026",
        title: "Introducing Solstice 4.6 for sustained engineering and research",
        summary:
          "Designed for multi-file software architecture, careful editorial judgment, and long-horizon reasoning with clear human checkpoints.",
        metaLabel: "Model details",
        metaLinks: ["Opus", "Sonnet"],
        cardLabel: "System card",
        palette: ["var(--claude-oat)", "var(--claude-gray-300)", "var(--claude-clay)"],
      },
      {
        tag: "Research",
        date: "Oct 28, 2026",
        title: "Measuring cognitive load across long-horizon reasoning workflows",
        summary:
          "Studies across 1,400 code and document reviews show structured reasoning checkpoints and concise summaries reduce oversight errors.",
        metaLabel: "Paper scope",
        metaLinks: ["Methodology"],
        cardLabel: "Dataset appendix",
        palette: ["var(--claude-cactus)", "var(--claude-mineral)", "var(--claude-gray-750)"],
      },
      {
        tag: "Policy",
        date: "Oct 4, 2026",
        title: "Transparency standards for autonomous workspace agents",
        summary:
          "Auditable permission trails and deterministic diff reviews that keep teams in direct control of every external action.",
        metaLabel: "Framework",
        metaLinks: ["Spec v2.4"],
        cardLabel: "Public brief",
        palette: ["var(--claude-heather)", "var(--claude-sky)", "var(--claude-plum)"],
      },
    ],
    pricingTitle: "Pricing",
    billingOptions: [
      { value: "individual", label: "Individual" },
      { value: "team", label: "Team & Enterprise" },
      { value: "api", label: "API" },
    ],
    currentSelection: "Current selection",
    plans: [
      {
        name: "Free",
        subtitle: "Try Solstice",
        stage: 1,
        prices: { individual: "$0", team: "$0", api: "Pay as you go" },
        notes: {
          individual: "Free for everyone",
          team: "Sandbox evaluation workspace",
          api: "$5 starter credit included",
        },
        features: [
          "Daily writing, synthesis, and web research",
          "Code and document review in clean sandboxes",
          "Access to standard editorial models",
        ],
      },
      {
        name: "Pro",
        subtitle: "For everyday work",
        stage: 2,
        prices: { individual: "$17", team: "$25", api: "$3 / MTok" },
        notes: {
          individual: "Per month billed annually ($20 monthly)",
          team: "Per seat / month billed annually",
          api: "Sonnet input token rate",
        },
        features: [
          "Extended usage across long project threads",
          "Unlimited Knowledge Projects and Artifacts",
          "Priority access to Extended Thinking",
        ],
      },
      {
        name: "Max",
        subtitle: "For all-day work",
        stage: 3,
        prices: { individual: "$100", team: "$125", api: "$15 / MTok" },
        notes: {
          individual: "Per month",
          team: "Per seat / month with SSO",
          api: "Opus input token rate",
        },
        features: [
          "5x sustained throughput compared to Pro",
          "Desktop coding agent with scheduled checks",
          "Shared team project libraries and style guides",
        ],
      },
      {
        name: "Ultra",
        subtitle: "For your longest tasks",
        stage: 4,
        prices: { individual: "$200", team: "Custom", api: "Dedicated" },
        notes: {
          individual: "Per month",
          team: "Enterprise governance & audit trails",
          api: "Provisioned throughput clusters",
        },
        highlighted: true,
        features: [
          "Uninterrupted autonomous session windows",
          "High-context repository and document memory",
          "Dedicated compliance and zero-retention controls",
        ],
      },
    ],
    toastEyebrow: "Latest release",
    toastTitle: "Introducing Solstice Duet",
    toastDesc:
      "A calm proactive companion for scheduled workspace reviews, now in research preview.",
    toastCta: "Join the waitlist",
    footerColophon: "© 2026 Solstice Research · Public Benefit Corporation",
    missionTitle: "Our mission",
    missionBody:
      "Building calm, legible interfaces and dependable software tools where human judgment stays clearly in the lead.",
    footerGroups: [
      {
        title: "Products",
        links: ["Solstice Overview", "Solstice Code", "Artifacts", "Pricing"],
      },
      {
        title: "Research",
        links: ["Alignment", "Interpretability", "Economic Index", "System Cards"],
      },
      {
        title: "Developers",
        links: ["Platform Documentation", "API Reference", "Model Status", "Cookbook"],
      },
      {
        title: "Company",
        links: ["Mission", "Careers", "Security & Trust", "Privacy Policy"],
      },
    ],
  },
  zh: {
    nav: ["产品", "开发者", "企业方案", "资源", "定价"],
    login: "登录",
    contactSales: "联系销售",
    tryCta: "体验 Solstice",
    breadcrumb: "产品 / 概览",
    exploreHere: "页面导航",
    heroEyebrow: "Solstice 办公协作",
    heroTitle: "让真正重要的思考，拥有呼吸的留白",
    heroLead:
      "把整件任务交给 Solstice，而不仅是一句提问。从日常梳理、跨文件架构到长周期研究，每一步都清晰可控。",
    downloadMac: "下载 macOS 客户端",
    workflowTitle: "把繁杂事务交给 Solstice",
    workflowLead: "按计划或随时委派工作，在任何设备上介入引导，并在交付前审阅每一处改动。",
    replay: "重放流程",
    roles: [
      {
        id: "operations",
        label: "运营协作",
        time: "08:00",
        heading: "全天跟进会议与行动项",
        description:
          "Solstice 自动通读每场会议纪要，将待办事项与负责人整理成统一清单，并在下一场同步开始前准备好跟进摘要。",
        prompt: "每次周会结束后，整理负责人行动清单并标出逾期事项",
        model: "Opus",
        effort: "高推理",
        cardBg: "var(--claude-peach)",
        backBg1: "var(--claude-heather)",
        backBg2: "var(--claude-cactus)",
        artifactTitle: "weekly-commitments.md",
        artifactKind: "Artifact · 行动清单",
        artifactLines: [
          "✓ 核对 Q4 供应商续约条款 — 林岚（周二截止）",
          "! 提醒欧洲区发票复核 — 已逾期 2 天",
          "○ 起草发布准备纪要 — 陈澈（周四 10:00）",
        ],
      },
      {
        id: "engineering",
        label: "软件工程",
        time: "12:00",
        heading: "托管跨文件代码迁移",
        description:
          "将线上缺陷排查、数据结构重构或测试补全委派给桌面代理。权限由你设定，每一份 Diff 都经由你审阅后合并。",
        prompt: "排查结账重复扣款根因，并补全幂等键测试用例",
        model: "Opus",
        effort: "深度思考",
        cardBg: "var(--claude-heather)",
        backBg1: "var(--claude-cactus)",
        backBg2: "var(--claude-peach)",
        artifactTitle: "checkout-retry.diff",
        artifactKind: "Artifact · 改动补丁",
        artifactLines: [
          "+ const key = hashOrder(orderId, attemptWindow);",
          "+ await ledger.lockIdempotency(key, { ttl: 300 });",
          "✓ 14/14 集成与重复请求断言全部通过",
        ],
      },
      {
        id: "research",
        label: "深度研究",
        time: "16:00",
        heading: "将长篇论文提炼为清晰简报",
        description:
          "跨多份 PDF 论文与数据集比对实验方法，完整保留原始出处引用，用平实克制的文字呈现分歧与待解问题。",
        prompt: "对比三份安全评估报告中的基准测试方法与核心结论",
        model: "Sonnet",
        effort: "标准",
        cardBg: "var(--claude-cactus)",
        backBg1: "var(--claude-peach)",
        backBg2: "var(--claude-heather)",
        artifactTitle: "eval-synthesis.md",
        artifactKind: "Artifact · 研究简报",
        artifactLines: [
          "报告 A (p.14)：拒答准确率 94.2% · 样本 1,200",
          "报告 B (p.29)：多轮一致性 91.8% · 人工复核",
          "标注分歧：工具调用审计口径尚未统一",
        ],
      },
    ],
    dispatchesTitle: "最新研究与发布动态",
    dispatchesSub: "公开论文与系统卡档案",
    viewLabel: "查看",
    readAnnouncement: "阅读公告",
    dispatches: [
      {
        tag: "发布公告",
        date: "2026 年 11 月 14 日",
        title: "推出面向长周期工程与研究的 Solstice 4.6",
        summary:
          "专为跨文件软件架构、审慎文案判断与长视野推理而打造，在关键节点始终保留清晰的人工审校机制。",
        metaLabel: "模型详情",
        metaLinks: ["Opus", "Sonnet"],
        cardLabel: "系统卡",
        palette: ["var(--claude-oat)", "var(--claude-gray-300)", "var(--claude-clay)"],
      },
      {
        tag: "研究报告",
        date: "2026 年 10 月 28 日",
        title: "长周期推理流程中的认知负担评估",
        summary:
          "基于 1,400 次代码与文档评审的对照实验显示，清晰的推理检查点与简洁摘要能显著减少人工审校时的遗漏误差。",
        metaLabel: "研究范围",
        metaLinks: ["实验方法"],
        cardLabel: "数据集附录",
        palette: ["var(--claude-cactus)", "var(--claude-mineral)", "var(--claude-gray-750)"],
      },
      {
        tag: "政策标准",
        date: "2026 年 10 月 4 日",
        title: "面向自主工作台代理的透明度规范",
        summary:
          "通过可审计的权限轨迹与确定性 Diff 审阅机制，确保团队始终直接掌控代理的每一次外部操作。",
        metaLabel: "规范框架",
        metaLinks: ["v2.4 规范"],
        cardLabel: "公开简报",
        palette: ["var(--claude-heather)", "var(--claude-sky)", "var(--claude-plum)"],
      },
    ],
    pricingTitle: "方案与定价",
    billingOptions: [
      { value: "individual", label: "个人版" },
      { value: "team", label: "团队与企业" },
      { value: "api", label: "API 接口" },
    ],
    currentSelection: "当前已选方案",
    plans: [
      {
        name: "Free",
        subtitle: "初次体验 Solstice",
        stage: 1,
        prices: { individual: "$0", team: "$0", api: "按量计费" },
        notes: {
          individual: "向所有人免费开放",
          team: "沙盒试用工作区",
          api: "包含 $5 新手体验额度",
        },
        features: [
          "日常写作、资料整理与联网检索",
          "在干净沙盒中审阅代码与文档",
          "使用标准编辑与推理模型",
        ],
      },
      {
        name: "Pro",
        subtitle: "适合日常深度工作",
        stage: 2,
        prices: { individual: "$17", team: "$25", api: "$3 / MTok" },
        notes: {
          individual: "按年付折合每月（按月付 $20）",
          team: "每席位 / 月，按年结算",
          api: "Sonnet 输入 Token 费率",
        },
        features: [
          "更充裕的长会话项目额度",
          "无限量知识库项目与实时 Artifact",
          "优先使用深度思考模式",
        ],
      },
      {
        name: "Max",
        subtitle: "面向全天候高强度产出",
        stage: 3,
        prices: { individual: "$100", team: "$125", api: "$15 / MTok" },
        notes: {
          individual: "每月",
          team: "每席位 / 月，支持 SSO 单点登录",
          api: "Opus 输入 Token 费率",
        },
        features: [
          "相比 Pro 提升 5 倍持续吞吐额度",
          "桌面编程代理与定时巡检任务",
          "团队共享项目知识库与协作规范",
        ],
      },
      {
        name: "Ultra",
        subtitle: "专为超长周期任务而设",
        stage: 4,
        prices: { individual: "$200", team: "定制报价", api: "专属集群" },
        notes: {
          individual: "每月",
          team: "企业级治理与全链路审计日志",
          api: "预留吞吐算力集群",
        },
        highlighted: true,
        features: [
          "不中断的长时自主运行会话窗口",
          "超大上下文仓库与文档持久记忆",
          "专属合规保障与零数据留存策略",
        ],
      },
    ],
    toastEyebrow: "最新发布",
    toastTitle: "认识 Solstice Duet",
    toastDesc: "温和主动的工作区协同伙伴，定时跟进评审与待办，现已开放研究预览。",
    toastCta: "加入候补名单",
    footerColophon: "© 2026 Solstice Research · 公益研究机构",
    missionTitle: "我们的使命",
    missionBody: "打造沉静、易读的界面与可信赖的软件工具，让人的判断力始终清晰地处于主导位置。",
    footerGroups: [
      {
        title: "产品",
        links: ["Solstice 概览", "Solstice Code", "Artifacts", "方案定价"],
      },
      {
        title: "研究",
        links: ["对齐研究", "可解释性", "经济指数", "系统卡档案"],
      },
      {
        title: "开发者",
        links: ["平台文档", "API 参考", "模型状态", "示例手册"],
      },
      {
        title: "公司",
        links: ["使命愿景", "加入我们", "安全与信任", "隐私政策"],
      },
    ],
  },
};

export function ClaudeLandingExample({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [roleId, setRoleId] = React.useState<WorkflowRole["id"]>("operations");
  const [billingScope, setBillingScope] = React.useState<"individual" | "team" | "api">(
    "individual"
  );
  const [selectedPlan, setSelectedPlan] = React.useState<string>("Pro");
  const [showToast, setShowToast] = React.useState(true);
  const [openFooterGroup, setOpenFooterGroup] = React.useState<string | null>(
    t.footerGroups[0].title
  );
  const [replayed, setReplayed] = React.useState(false);
  const [stageView, setStageView] = React.useState<"split" | "prompt">("split");

  React.useEffect(() => {
    setOpenFooterGroup(t.footerGroups[0].title);
  }, [locale, t.footerGroups]);

  const activeRole = t.roles.find((r) => r.id === roleId) ?? t.roles[0];

  const handleReplay = () => {
    setReplayed(true);
    window.setTimeout(() => setReplayed(false), 900);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--claude-bg)",
        color: "var(--claude-ink)",
        fontFamily: "var(--claude-font-sans)",
      }}
      className="relative min-h-full"
    >
      {/* Two-Tier Product Navigation (Measured from claude.com/product/* & /pricing) */}
      <header
        style={{
          backgroundColor: "var(--claude-bg)",
          borderColor: "var(--claude-border)",
        }}
        className="sticky top-0 z-20 border-b"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span style={{ color: "var(--claude-clay)" }}>
              <WarmRayMark className="h-5 w-5" />
            </span>
            <span
              style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
              className="text-[20px] tracking-[-0.01em]"
            >
              Solstice
            </span>
          </div>

          <nav
            className="hidden items-center gap-5 text-[14px] md:flex"
            aria-label="Primary Navigation"
          >
            {t.nav.map((item, idx) => (
              <button
                key={item}
                type="button"
                style={{ color: "var(--claude-ink-secondary)" }}
                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--claude-ink)]"
              >
                <span>{item}</span>
                {idx < 4 ? (
                  <ChevronDown className="h-3.5 w-3.5 opacity-60" strokeWidth={1.65} />
                ) : null}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              style={{ color: "var(--claude-ink-secondary)" }}
              className="hidden px-2 text-[14px] transition-colors hover:text-[var(--claude-ink)] md:inline-block"
            >
              {t.login}
            </button>
            <span className="hidden sm:inline-flex">
              <ClaudeButton variant="outline" size="sm">
                {t.contactSales}
              </ClaudeButton>
            </span>
            <ClaudeButton variant="primary" size="sm">
              {t.tryCta}
            </ClaudeButton>
          </div>
        </div>

        {/* Secondary Product Breadcrumb Strip */}
        <div
          style={{ borderColor: "var(--claude-border-hairline)" }}
          className="border-t px-4 py-2 sm:px-6"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between text-xs">
            <span style={{ color: "var(--claude-ink-muted)" }}>{t.breadcrumb}</span>
            <span
              style={{ color: "var(--claude-ink-muted)" }}
              className="inline-flex items-center gap-1"
            >
              <span>{t.exploreHere}</span>
              <ChevronDown className="h-3 w-3 opacity-70" strokeWidth={1.65} />
            </span>
          </div>
        </div>
      </header>

      {/* Band 1: Centered Authoritative Hero (500-weight upright serif, zero italic emphasis) */}
      <section className="mx-auto max-w-4xl px-6 pt-16 pb-20 text-center sm:pt-24 sm:pb-24">
        <p style={{ color: "var(--claude-ink-muted)" }} className="text-[15px]">
          {t.heroEyebrow}
        </p>

        <h1
          style={{
            fontFamily: "var(--claude-font-serif)",
            fontWeight: 500,
            fontSize: "var(--claude-display-1)",
            lineHeight: isZh ? 1.2 : 1.08,
            letterSpacing: "normal",
          }}
          className="mx-auto mt-3 max-w-[16ch]"
        >
          {t.heroTitle}
        </h1>

        <p
          style={{ color: "var(--claude-ink-secondary)" }}
          className="mx-auto mt-5 max-w-[46ch] text-[16px] leading-[1.68] sm:text-[17px]"
        >
          {t.heroLead}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ClaudeButton variant="primary" size="lg">
            {t.tryCta}
          </ClaudeButton>
          <ClaudeButton variant="stone" size="lg">
            <Download className="h-4 w-4" strokeWidth={1.5} />
            <span>{t.downloadMac}</span>
          </ClaudeButton>
        </div>
      </section>

      {/* Band 2: Full-Bleed Alternating Band — Stacked Solid Pastel Workflow Stage */}
      <section
        style={{
          backgroundColor: "var(--claude-bg-band)",
          borderColor: "var(--claude-border-hairline)",
        }}
        className="border-y px-6 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              style={{
                fontFamily: "var(--claude-font-serif)",
                fontWeight: 500,
                fontSize: "var(--claude-headline-1)",
                lineHeight: isZh ? 1.25 : 1.15,
              }}
            >
              {t.workflowTitle}
            </h2>
            <p
              style={{ color: "var(--claude-ink-secondary)" }}
              className="mt-3 text-[15px] leading-relaxed"
            >
              {t.workflowLead}
            </p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            {/* Left Timeline + Role Switcher */}
            <div className="min-w-0 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                {t.roles.map((role) => {
                  const active = role.id === activeRole.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setRoleId(role.id)}
                      style={{
                        backgroundColor: active ? "var(--claude-bg-elevated)" : "transparent",
                        borderColor: active
                          ? "var(--claude-border-strong)"
                          : "var(--claude-border)",
                        color: active ? "var(--claude-ink)" : "var(--claude-ink-muted)",
                      }}
                      className="claude-spring-press rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors"
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-5">
                {/* Quiet vertical schedule markers */}
                <div
                  style={{ color: "var(--claude-ink-faint)" }}
                  className="hidden shrink-0 flex-col justify-between py-1 text-[11px] sm:flex"
                >
                  {t.roles.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRoleId(r.id)}
                      style={{
                        color: r.id === activeRole.id ? "var(--claude-ink)" : undefined,
                        fontVariantNumeric: "tabular-nums",
                      }}
                      className="inline-flex items-center gap-2 whitespace-nowrap text-left font-medium transition-colors hover:text-[var(--claude-ink)]"
                    >
                      <span
                        style={{
                          backgroundColor:
                            r.id === activeRole.id
                              ? "var(--claude-clay)"
                              : "var(--claude-border-strong)",
                        }}
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                      />
                      <span>{r.time}</span>
                    </button>
                  ))}
                </div>

                <div className="min-w-0 space-y-3">
                  <h3
                    style={{
                      fontFamily: "var(--claude-font-serif)",
                      fontWeight: 500,
                      lineHeight: isZh ? 1.3 : 1.18,
                    }}
                    className="text-2xl sm:text-3xl"
                  >
                    {activeRole.heading}
                  </h3>
                  <p
                    style={{ color: "var(--claude-ink-secondary)" }}
                    className="max-w-[44ch] text-[15px] leading-[1.7]"
                  >
                    {activeRole.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Solid-Pastel Stacked Deck + Crisp 0.5px Floating Prompt Stage */}
            <div className="min-w-0 space-y-3">
              <div className="relative pt-5">
                <div
                  style={{ backgroundColor: activeRole.backBg2 }}
                  className="mx-auto h-3 w-[84%] rounded-t-[10px] transition-colors duration-300"
                />
                <div
                  style={{ backgroundColor: activeRole.backBg1 }}
                  className="mx-auto h-3 w-[92%] rounded-t-[10px] transition-colors duration-300"
                />
                <div
                  style={{
                    backgroundColor: activeRole.cardBg,
                    color: "var(--claude-gray-950)",
                  }}
                  className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-[12px] p-4 transition-colors duration-300 sm:min-h-[340px] sm:p-6"
                >
                  <OrganicScribbleArt className="pointer-events-none absolute inset-0 h-full w-full" />

                  <div
                    className={`relative z-10 grid w-full gap-3 transition-opacity duration-200 ${
                      stageView === "split" ? "sm:grid-cols-12" : "max-w-md grid-cols-1"
                    } ${replayed ? "opacity-55" : "opacity-100"}`}
                  >
                    {/* Prompt Composer Card */}
                    <div
                      style={{
                        backgroundColor: "var(--claude-bg-elevated)",
                        color: "var(--claude-ink)",
                        border: "1px solid var(--claude-border)",
                        boxShadow: "var(--claude-shadow-md)",
                      }}
                      className={`flex flex-col justify-between rounded-[12px] p-4 ${
                        stageView === "split" ? "sm:col-span-6" : ""
                      }`}
                    >
                      <p
                        style={{ color: "var(--claude-ink)" }}
                        className="min-h-[42px] text-[13.5px] leading-relaxed"
                      >
                        {activeRole.prompt}
                      </p>
                      <div className="mt-4 flex items-center justify-between pt-1">
                        <span
                          style={{ color: "var(--claude-ink-muted)" }}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-[7px] hover:bg-[var(--claude-bg-subtle)]"
                        >
                          <Plus className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            style={{ color: "var(--claude-ink-secondary)" }}
                            className="inline-flex items-center gap-1 text-xs font-medium"
                          >
                            <span>{activeRole.model}</span>
                            <span
                              style={{ color: "var(--claude-ink-faint)" }}
                              className="font-normal"
                            >
                              {activeRole.effort}
                            </span>
                            <ChevronDown
                              style={{ color: "var(--claude-ink-faint)" }}
                              className="h-3 w-3"
                              strokeWidth={1.65}
                            />
                          </span>
                          <span
                            style={{
                              backgroundColor: "var(--claude-btn-clay-bg)",
                              color: "var(--claude-btn-clay-fg)",
                            }}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-[8px]"
                          >
                            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Companion Live Artifact Preview Card */}
                    {stageView === "split" ? (
                      <div
                        style={{
                          backgroundColor: "var(--claude-bg)",
                          color: "var(--claude-ink)",
                          border: "1px solid var(--claude-border)",
                          boxShadow: "var(--claude-shadow-md)",
                        }}
                        className="flex flex-col justify-between rounded-[12px] p-4 sm:col-span-6"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2 border-b border-[var(--claude-border)] pb-2">
                            <div className="flex min-w-0 items-center gap-1.5">
                              <span
                                style={{ backgroundColor: "var(--claude-mineral)" }}
                                className="h-2 w-2 shrink-0 rounded-full"
                              />
                              <span
                                style={{ fontFamily: "var(--claude-font-mono)" }}
                                className="truncate text-[11px] font-medium text-[var(--claude-ink)]"
                              >
                                {activeRole.artifactTitle}
                              </span>
                            </div>
                            <span
                              style={{
                                backgroundColor: "var(--claude-bg-subtle)",
                                color: "var(--claude-ink-muted)",
                              }}
                              className="shrink-0 rounded-[5px] px-1.5 py-0.5 text-[10px] font-medium"
                            >
                              {activeRole.artifactKind}
                            </span>
                          </div>
                          <ul
                            style={{ fontFamily: "var(--claude-font-mono)" }}
                            className="space-y-1.5 text-[11px] leading-snug text-[var(--claude-ink-secondary)]"
                          >
                            {activeRole.artifactLines.map((line) => (
                              <li
                                key={line}
                                style={{ backgroundColor: "var(--claude-bg-subtle)" }}
                                className="truncate rounded-[6px] px-2 py-1"
                              >
                                {line}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="mt-3 flex items-center justify-between text-[10.5px] text-[var(--claude-ink-muted)]">
                          <span>{isZh ? "审阅后应用" : "Ready for review"}</span>
                          <span style={{ color: "var(--claude-clay-ink)" }} className="font-medium">
                            {isZh ? "打开 Artifact →" : "Open Artifact →"}
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <ClaudeButton variant="outline" size="sm" onClick={handleReplay}>
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.65} />
                  <span>{t.replay}</span>
                </ClaudeButton>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setStageView("split")}
                    style={{
                      backgroundColor:
                        stageView === "split" ? "var(--claude-bg-elevated)" : "transparent",
                      borderColor:
                        stageView === "split"
                          ? "var(--claude-border-strong)"
                          : "var(--claude-border)",
                      color:
                        stageView === "split" ? "var(--claude-ink)" : "var(--claude-ink-muted)",
                    }}
                    className="cursor-pointer rounded-[7px] border px-2.5 py-1 text-[11px] font-medium"
                  >
                    {isZh ? "Prompt + Artifact 分栏" : "Split Artifact"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStageView("prompt")}
                    style={{
                      backgroundColor:
                        stageView === "prompt" ? "var(--claude-bg-elevated)" : "transparent",
                      borderColor:
                        stageView === "prompt"
                          ? "var(--claude-border-strong)"
                          : "var(--claude-border)",
                      color:
                        stageView === "prompt" ? "var(--claude-ink)" : "var(--claude-ink-muted)",
                    }}
                    className="cursor-pointer rounded-[7px] border px-2.5 py-1 text-[11px] font-medium"
                  >
                    {isZh ? "仅输入舱" : "Composer Only"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Editorial Research & Dispatches */}
      <section
        style={{ backgroundColor: "var(--claude-bg-recessed)" }}
        className="px-6 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              style={{
                fontFamily: "var(--claude-font-serif)",
                fontWeight: 500,
                fontSize: "var(--claude-headline-2)",
                lineHeight: isZh ? 1.25 : 1.18,
              }}
            >
              {t.dispatchesTitle}
            </h2>
            <span style={{ color: "var(--claude-ink-muted)" }} className="text-sm">
              {t.dispatchesSub}
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {t.dispatches.map((card) => (
              <article
                key={card.title}
                style={{
                  backgroundColor: "var(--claude-bg)",
                  borderColor: "var(--claude-border)",
                }}
                className="flex min-w-0 flex-col justify-between rounded-[14px] border p-5 sm:p-6"
              >
                <div className="space-y-4">
                  <div
                    style={{ borderRadius: "var(--claude-radius-media)" }}
                    className="grid h-20 grid-cols-12 overflow-hidden"
                    aria-hidden="true"
                  >
                    <div style={{ backgroundColor: card.palette[0] }} className="col-span-6" />
                    <div style={{ backgroundColor: card.palette[1] }} className="col-span-4" />
                    <div style={{ backgroundColor: card.palette[2] }} className="col-span-2" />
                  </div>

                  <div className="flex items-center gap-2.5 text-xs">
                    <span
                      style={{
                        backgroundColor: "var(--claude-bg-subtle)",
                        color: "var(--claude-ink-muted)",
                      }}
                      className="rounded-full px-2 py-0.5 text-[10px]"
                    >
                      •••
                    </span>
                    <span style={{ color: "var(--claude-ink-muted)" }}>{card.tag}</span>
                    <span style={{ color: "var(--claude-ink-faint)" }}>{card.date}</span>
                  </div>

                  <h3 className="text-[18px] font-medium leading-[1.38] tracking-[-0.01em]">
                    {card.title}
                  </h3>
                  <p
                    style={{ color: "var(--claude-ink-secondary)" }}
                    className="text-[14px] leading-[1.68]"
                  >
                    {card.summary}
                  </p>
                </div>

                <div className="mt-7 space-y-2.5 text-xs">
                  <div
                    style={{ borderColor: "var(--claude-border)" }}
                    className="flex items-center justify-between border-t pt-3"
                  >
                    <span className="font-medium">{card.metaLabel}</span>
                    <div className="flex items-center gap-3 text-[var(--claude-ink-muted)]">
                      {card.metaLinks.map((m) => (
                        <span
                          key={m}
                          className="inline-flex items-center gap-1 hover:text-[var(--claude-ink)]"
                        >
                          {m}
                          <ArrowRight className="h-3 w-3" strokeWidth={1.65} />
                        </span>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{ borderColor: "var(--claude-border)" }}
                    className="flex items-center justify-between border-t pt-3"
                  >
                    <span className="font-medium">{card.cardLabel}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--claude-ink-muted)]">
                      {t.viewLabel}
                      <ArrowDown className="h-3 w-3" strokeWidth={1.65} />
                    </span>
                  </div>

                  <div className="pt-2">
                    <ClaudeButton variant="stone" className="w-full">
                      {t.readAnnouncement}
                    </ClaudeButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Band 4: 4-Tier Pricing Matrix */}
      <section className="mx-auto max-w-6xl space-y-10 px-6 py-16 sm:py-24">
        <div className="flex flex-col items-center space-y-5 text-center">
          <h2
            style={{
              fontFamily: "var(--claude-font-serif)",
              fontWeight: 500,
              fontSize: "var(--claude-display-2)",
              lineHeight: isZh ? 1.2 : 1.1,
            }}
          >
            {t.pricingTitle}
          </h2>
          <ClaudeSegmentedPill
            value={billingScope}
            onChange={setBillingScope}
            options={t.billingOptions}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {t.plans.map((plan) => {
            const isSelected = selectedPlan === plan.name;
            const price = plan.prices[billingScope];
            const note = plan.notes[billingScope];

            return (
              <div
                key={plan.name}
                style={{
                  backgroundColor: "var(--claude-bg-card)",
                  borderColor:
                    !plan.highlighted && isSelected
                      ? "var(--claude-border-primary)"
                      : "var(--claude-border)",
                }}
                className={`flex flex-col justify-between rounded-[16px] border p-6 transition-colors ${
                  plan.highlighted ? "claude-ultra-card" : ""
                }`}
              >
                <div>
                  <div style={{ color: "var(--claude-ink-secondary)" }} className="mb-5">
                    <TierGrowthMark stage={plan.stage} className="h-11 w-11" />
                  </div>

                  <h3
                    style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
                    className="text-[28px] leading-tight"
                  >
                    {plan.name}
                  </h3>
                  <p style={{ color: "var(--claude-ink-muted)" }} className="mt-1 text-[13px]">
                    {plan.subtitle}
                  </p>

                  <div className="mt-6">
                    <div
                      style={{ fontVariantNumeric: "tabular-nums" }}
                      className="text-[24px] font-semibold tracking-tight"
                    >
                      {price}
                    </div>
                    <div
                      style={{ color: "var(--claude-ink-muted)" }}
                      className="mt-1 min-h-[32px] text-[12px] leading-snug"
                    >
                      {note}
                    </div>
                  </div>

                  <div className="mt-5">
                    <ClaudeButton
                      variant="primary"
                      className="w-full"
                      onClick={() => setSelectedPlan(plan.name)}
                    >
                      {isSelected ? t.currentSelection : t.tryCta}
                    </ClaudeButton>
                  </div>
                </div>

                <ul
                  style={{ borderColor: "var(--claude-border)" }}
                  className="mt-6 space-y-2.5 border-t pt-5 text-[13px] leading-relaxed text-[var(--claude-ink-secondary)]"
                >
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--claude-ink-muted)]"
                        strokeWidth={1.65}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {showToast ? (
          <div className="mx-auto max-w-md pt-2">
            <ClaudeAnnouncementToast
              eyebrow={t.toastEyebrow}
              title={t.toastTitle}
              description={t.toastDesc}
              ctaLabel={t.toastCta}
              onDismiss={() => setShowToast(false)}
            />
          </div>
        ) : null}
      </section>

      {/* Band 5: Signature Full-Bleed Charcoal Accordion Footer */}
      <footer
        style={{
          backgroundColor: "var(--claude-gray-950)",
          color: "var(--claude-gray-050)",
          borderColor: "var(--claude-gray-750)",
        }}
        className="border-t px-6 py-16"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.4fr_0.9fr]">
          <div className="flex flex-col justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <span style={{ color: "var(--claude-clay)" }}>
                <WarmRayMark className="h-5 w-5" />
              </span>
              <span
                style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
                className="text-lg"
              >
                Solstice
              </span>
            </div>
            <p style={{ color: "var(--claude-gray-500)" }} className="text-xs">
              {t.footerColophon}
            </p>
          </div>

          <div
            style={{ borderColor: "var(--claude-gray-750)" }}
            className="divide-y divide-[var(--claude-gray-750)] border-y"
          >
            {t.footerGroups.map((group) => {
              const isOpen = openFooterGroup === group.title;
              return (
                <div key={group.title}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFooterGroup(isOpen ? null : group.title)}
                    className="flex w-full items-center justify-between py-3.5 text-left text-[13px] text-[var(--claude-gray-350)] transition-colors hover:text-[var(--claude-gray-050)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--claude-focus)]"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      strokeWidth={1.5}
                      className={`h-4 w-4 text-[var(--claude-gray-500)] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div className="claude-accordion-panel" data-open={isOpen}>
                    <div className="overflow-hidden">
                      <ul className="grid grid-cols-2 gap-2 pb-4 text-xs text-[var(--claude-gray-450)]">
                        {group.links.map((link) => (
                          <li key={link} className="hover:text-[var(--claude-gray-050)]">
                            {link}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-4 text-xs leading-relaxed text-[var(--claude-gray-450)]">
            <div className="font-medium text-[var(--claude-gray-050)]">{t.missionTitle}</div>
            <p>{t.missionBody}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ClaudeLandingExample;
