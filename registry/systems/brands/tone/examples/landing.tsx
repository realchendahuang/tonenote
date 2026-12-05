"use client";

import {
  Activity,
  Check,
  Cpu,
  Globe,
  PanelRight,
  Rocket,
  Server,
  SlidersHorizontal,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import { ToneBarChart, ToneLineAreaChart } from "../extensions";
import {
  ToneApprovalCard,
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneCardContent,
  ToneCardHeader,
  ToneCardTitle,
  ToneCheckbox,
  ToneCommandDialog,
  type ToneCommandItem,
  ToneCopyButton,
  ToneDialog,
  ToneGlass,
  ToneIcon,
  ToneIconArrowRight,
  ToneIconBell,
  ToneIconLayers,
  ToneIconSearch,
  ToneIconTerminal,
  ToneKbd,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  ToneRollingNumber,
  ToneSceneReveal,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSheet,
  ToneSlider,
  ToneSwitch,
  ToneToaster,
  ToneToolTrace,
  type ToneToolTraceStep,
  ToneTooltipProvider,
  useToneToast,
} from "../primitives";

type PeriodKey = "week" | "month" | "quarter";
type HeroPreviewTab = "metrics" | "regions" | "deploys";
type BillingCycle = "monthly" | "yearly";

const PERIOD_SERIES: Record<
  PeriodKey,
  {
    total: number;
    delta: string;
    labels: readonly string[];
    values: readonly number[];
  }
> = {
  week: {
    total: 48920,
    delta: "+14.2%",
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [6200, 7450, 5890, 8920, 9640, 5420, 5400],
  },
  month: {
    total: 184650,
    delta: "+22.8%",
    labels: ["W1", "W2", "W3", "W4", "W5", "W6"],
    values: [24800, 29400, 27600, 34900, 31800, 36150],
  },
  quarter: {
    total: 562400,
    delta: "+31.5%",
    labels: ["M1", "M2", "M3", "M4", "M5", "M6"],
    values: [78200, 89500, 84300, 98400, 102600, 109400],
  },
};

const HERO_LATENCY_LABELS = ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"];
const HERO_LATENCY_P95 = [44, 39, 41, 36, 34, 31];
const HERO_LATENCY_BASELINE = [62, 58, 60, 55, 53, 50];

const CLI_INSTALL_CMD = "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json";

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable ||
    Boolean(target.closest("[contenteditable='true']"))
  );
}

function LandingContent({ locale }: { locale: "zh" | "en" }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();

  const [heroTab, setHeroTab] = React.useState<HeroPreviewTab>("metrics");
  const [canaryLive, setCanaryLive] = React.useState(false);
  const [period, setPeriod] = React.useState<PeriodKey>("month");
  const [billing, setBilling] = React.useState<BillingCycle>("yearly");
  const [autoDeploy, setAutoDeploy] = React.useState(true);
  const [preCheck, setPreCheck] = React.useState(true);
  const [rateLimit, setRateLimit] = React.useState(76);
  const [approvalStatus, setApprovalStatus] = React.useState<"pending" | "approved" | "rejected">(
    "pending"
  );

  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [cmdSource, setCmdSource] = React.useState<"keyboard" | "pointer">("pointer");
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [toastCount, setToastCount] = React.useState(0);

  const bentoRef = React.useRef<HTMLElement | null>(null);
  const pricingRef = React.useRef<HTMLElement | null>(null);
  const cliRef = React.useRef<HTMLElement | null>(null);

  const periodData = PERIOD_SERIES[period];

  const fireStackedToasts = React.useCallback(() => {
    const items = isZh
      ? [
          { title: "边缘节点已同步至 v2.8.1", tone: "neutral" as const },
          { title: "索引重建完成 · 31ms", tone: "info" as const },
          {
            title: "发布已推送至生产环境",
            tone: "success" as const,
            action: {
              label: "回滚",
              onClick: () => toast({ title: "已撤回本次推送", tone: "warning" }),
            },
          },
        ]
      : [
          { title: "Edge nodes synced to v2.8.1", tone: "neutral" as const },
          { title: "Index rebuilt · 31ms", tone: "info" as const },
          {
            title: "Release deployed to production",
            tone: "success" as const,
            action: {
              label: "Undo",
              onClick: () => toast({ title: "Deployment rolled back", tone: "warning" }),
            },
          },
        ];
    items.forEach((item, idx) => {
      window.setTimeout(() => {
        toast(item);
        setToastCount((c) => c + 1);
      }, idx * 130);
    });
  }, [isZh, toast]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      const key = e.key.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && key === "k") {
        e.preventDefault();
        setCmdSource("keyboard");
        setCmdOpen((prev) => !prev);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (isEditableTarget(e.target)) return;
      if (cmdOpen || dialogOpen || sheetOpen) return;

      if (key === "t") {
        e.preventDefault();
        fireStackedToasts();
      } else if (key === "d") {
        e.preventDefault();
        setDialogOpen(true);
      } else if (key === "s") {
        e.preventDefault();
        setSheetOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cmdOpen, dialogOpen, sheetOpen, fireStackedToasts]);

  const traceSteps: readonly ToneToolTraceStep[] = [
    {
      id: "t1",
      tool: "inspect_pool",
      label: isZh ? "定位冷启动连接池锁竞争" : "Isolated cold-start pool lock contention",
      status: "done",
      durationMs: 18,
    },
    {
      id: "t2",
      tool: "apply_patch",
      label: isZh ? "切换单写者租约与 8 路只读池" : "Switched to single-writer lease + 8 readers",
      status: "done",
      durationMs: 26,
      diff: [
        { kind: "del", line: "pool.maxConnections = 4;" },
        { kind: "add", line: "pool.maxConnections = 16; // WAL concurrent reads" },
      ],
    },
    {
      id: "t3",
      tool: "run_tests",
      label: isZh ? "回归测试 26/26 通过" : "26/26 regression checks passed",
      status: "done",
      durationMs: 41,
    },
  ];

  const commandItems: ToneCommandItem[] = [
    {
      id: "cmd-bento",
      group: isZh ? "导航" : "Navigate",
      label: isZh ? "能力矩阵" : "Capabilities",
      shortcut: "1",
      onSelect: () => bentoRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    },
    {
      id: "cmd-pricing",
      group: isZh ? "导航" : "Navigate",
      label: isZh ? "定价方案" : "Pricing",
      shortcut: "2",
      onSelect: () => pricingRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    },
    {
      id: "cmd-cli",
      group: isZh ? "导航" : "Navigate",
      label: isZh ? "快速接入" : "Install",
      shortcut: "3",
      onSelect: () => cliRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    },
    {
      id: "cmd-toast",
      group: isZh ? "交互" : "Actions",
      label: isZh ? "发送叠层通知" : "Send Toasts",
      shortcut: "T",
      onSelect: fireStackedToasts,
    },
    {
      id: "cmd-dialog",
      group: isZh ? "交互" : "Actions",
      label: isZh ? "打开弹窗" : "Open Dialog",
      shortcut: "D",
      onSelect: () => setDialogOpen(true),
    },
    {
      id: "cmd-sheet",
      group: isZh ? "交互" : "Actions",
      label: isZh ? "打开抽屉" : "Open Sheet",
      shortcut: "S",
      onSelect: () => setSheetOpen(true),
    },
  ];

  const pricingTiers = [
    {
      id: "starter",
      name: "Starter",
      price: 0,
      featured: false,
      cta: isZh ? "免费开始" : "Start free",
      features: isZh
        ? ["全部开源基础组件", "亮/暗色语义 Token", "shadcn CLI 按需安装", "MIT 开源许可"]
        : ["All open-source primitives", "Light & dark semantic tokens", "shadcn CLI on-demand install", "MIT license"],
    },
    {
      id: "pro",
      name: "Pro",
      price: billing === "yearly" ? 24 : 29,
      featured: true,
      cta: isZh ? "升级 Pro" : "Upgrade to Pro",
      features: isZh
        ? ["全部高级业务模板与 Blocks", "虚拟数据表与 AI 流式套件", "SwiftUI / Compose 原生导出", "团队多主题变量同步"]
        : ["All production blocks & scenes", "Virtual grid & AI stream suite", "SwiftUI & Compose token sync", "Team multi-theme variables"],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: billing === "yearly" ? 96 : 120,
      featured: false,
      cta: isZh ? "联系团队" : "Contact sales",
      features: isZh
        ? ["专属私有 Registry 镜像", "定制品牌色阶与设计审校", "SSO / SAML 与审计日志", "SLA 99.99% 专属支持"]
        : ["Private Registry mirror", "Custom brand tokens & audit", "SSO / SAML & audit logs", "99.99% SLA dedicated support"],
    },
  ] as const;

  return (
    <div
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-full w-full flex-col overflow-x-clip antialiased"
    >
      {/* Minimal Sticky Liquid Glass Top Navbar */}
      <ToneScrollHeader className="z-[var(--tone-z-header)]">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-5 @3xl:px-8">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <ToneMark className="h-6 w-6 shrink-0" />
              <span className="truncate text-[15px] font-semibold tracking-[-0.02em]">
                Tone Cloud
              </span>
            </div>

            <nav
              aria-label={isZh ? "主导航" : "Main navigation"}
              className="hidden items-center gap-1 @3xl:flex"
            >
              {[
                { label: isZh ? "能力" : "Features", ref: bentoRef },
                { label: isZh ? "定价" : "Pricing", ref: pricingRef },
                { label: isZh ? "接入" : "Install", ref: cliRef },
              ].map((nav) => (
                <ToneButton
                  key={nav.label}
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    nav.ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
                  }
                  className="text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                >
                  {nav.label}
                </ToneButton>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <ToneButton
              variant="glass"
              size="sm"
              onClick={() => {
                setCmdSource("pointer");
                setCmdOpen(true);
              }}
              aria-label={isZh ? "打开指令面板" : "Open command dialog"}
            >
              <ToneIconSearch size={13} />
              <span className="hidden @xl:inline">{isZh ? "搜索" : "Search"}</span>
              <ToneKbd>⌘K</ToneKbd>
            </ToneButton>
            <ToneButton
              variant="primary"
              size="sm"
              onClick={() =>
                cliRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
              }
            >
              {isZh ? "开始使用" : "Get Started"}
            </ToneButton>
          </div>
        </div>
      </ToneScrollHeader>

      <main className="flex flex-1 flex-col">
        {/* Flagship Hero + Layered Interactive Product Stage */}
        <section className="relative border-b border-[var(--tone-border)] px-5 pt-12 pb-14 @3xl:px-8 @3xl:pt-16 @3xl:pb-20">
          {/* Subtle Ambient Radial Glow */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(60% 45% at 50% 0%, color-mix(in srgb, var(--tone-accent) 10%, transparent) 0%, transparent 100%)",
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-72"
          />

          <div className="relative mx-auto max-w-6xl space-y-10">
            {/* Centered Flagship Headline */}
            <div className="mx-auto max-w-2xl space-y-5 text-center">
              <div className="inline-flex items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1 text-xs font-medium text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
                <span>{isZh ? "Tone Runtime v2.8 正式发布" : "Tone Runtime v2.8 is live"}</span>
              </div>

              <h1 className="tone-display-heading text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--tone-ink)] @2xl:text-5xl">
                {isZh ? "面向工程团队的边缘工作台" : "The edge workbench built for speed"}
              </h1>

              <p className="mx-auto max-w-xl text-balance text-sm leading-relaxed text-[var(--tone-ink-muted)] @2xl:text-base">
                {isZh
                  ? "统一部署、可观测性与 AI 诊断，让每次灰度发布保持 31ms 级确定性体验。"
                  : "Unify deployments, telemetry, and AI triage with deterministic 31ms edge latency."}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <ToneButton
                  variant="primary"
                  size="lg"
                  onClick={() =>
                    cliRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
                  }
                >
                  <span>{isZh ? "免费部署" : "Deploy now"}</span>
                  <ToneIconArrowRight size={14} />
                </ToneButton>
                <ToneButton
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    setCmdSource("pointer");
                    setCmdOpen(true);
                  }}
                >
                  <span>{isZh ? "命令面板" : "Command Menu"}</span>
                  <ToneKbd>⌘K</ToneKbd>
                </ToneButton>
              </div>
            </div>

            {/* Layered Interactive Product Miniature Stage */}
            <div className="rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-2 shadow-[var(--tone-shadow-lg)] @3xl:p-3">
              <div className="relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)]">
                <div className="grid grid-cols-1 @3xl:grid-cols-[200px_minmax(0,1fr)]">
                  {/* Miniature Sidebar */}
                  <aside className="flex flex-row items-center gap-1 border-b border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-2.5 @3xl:flex-col @3xl:items-stretch @3xl:border-r @3xl:border-b-0 @3xl:p-3">
                    <div className="hidden items-center justify-between px-2 pb-2 text-xs font-semibold text-[var(--tone-ink)] @3xl:flex">
                      <span className="inline-flex items-center gap-2">
                        <ToneMark className="h-4 w-4" />
                        <span>edge-prod</span>
                      </span>
                      <ToneBadge variant="plain" dot tone="success">
                        99.98%
                      </ToneBadge>
                    </div>
                    {(
                      [
                        { id: "metrics", label: isZh ? "运行延迟" : "Latency", icon: Activity },
                        { id: "regions", label: isZh ? "边缘节点" : "Regions", icon: Globe },
                        { id: "deploys", label: isZh ? "发布队列" : "Deploys", icon: Rocket },
                      ] as const
                    ).map(({ id, label, icon: Icon }) => {
                      const active = heroTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setHeroTab(id)}
                          className={[
                            "tone-focus flex flex-1 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors @3xl:flex-none",
                            active
                              ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                              : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          <Icon size={13} />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </aside>

                  {/* Miniature Interactive Canvas */}
                  <div className="relative flex min-w-0 flex-col gap-4 p-4 @3xl:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-baseline gap-3">
                        <span className="text-sm font-semibold text-[var(--tone-ink)]">
                          {heroTab === "metrics"
                            ? isZh
                              ? "全球边缘 P95 延迟"
                              : "Global Edge P95 Latency"
                            : heroTab === "regions"
                              ? isZh
                                ? "12 边缘区域实时状态"
                                : "12 Active Edge Regions"
                              : isZh
                                ? "最新生产发布"
                                : "Recent Production Deploys"}
                        </span>
                        <span className="tone-tabular font-mono text-xs text-[var(--tone-success-ink)]">
                          {canaryLive ? "31ms · 100%" : "34ms · canary"}
                        </span>
                      </div>

                      {/* Floating Liquid Glass Quick Action Capsule */}
                      <ToneGlass
                        rounded="pill"
                        className="inline-flex items-center gap-2 px-2.5 py-1"
                      >
                        <span className="text-[11px] font-medium text-[var(--tone-ink-secondary)]">
                          v2.8.1
                        </span>
                        <ToneButton
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            setCanaryLive((prev) => !prev);
                            toast({
                              title: !canaryLive
                                ? isZh
                                  ? "已切流至 100% 生产流量"
                                  : "Promoted to 100% traffic"
                                : isZh
                                  ? "已切回 10% 灰度流量"
                                  : "Switched back to 10% canary",
                              tone: !canaryLive ? "success" : "neutral",
                            });
                          }}
                          className="h-6 px-2.5 text-[11px]"
                        >
                          {canaryLive
                            ? isZh
                              ? "已全量"
                              : "Live 100%"
                            : isZh
                              ? "全量放量"
                              : "Promote"}
                        </ToneButton>
                      </ToneGlass>
                    </div>

                    {heroTab === "metrics" && (
                      <ToneLineAreaChart
                        labels={HERO_LATENCY_LABELS}
                        series={[
                          {
                            id: "p95",
                            label: "P95",
                            data: HERO_LATENCY_P95,
                            colorVar: "var(--tone-chart-4)",
                            area: true,
                          },
                          {
                            id: "baseline",
                            label: isZh ? "基线" : "Baseline",
                            data: HERO_LATENCY_BASELINE,
                            colorVar: "var(--tone-chart-3)",
                            dashed: true,
                          },
                        ]}
                        height={188}
                        valueFormatter={(v) => `${v}ms`}
                      />
                    )}

                    {heroTab === "regions" && (
                      <div className="grid grid-cols-2 gap-2.5 @2xl:grid-cols-3">
                        {[
                          { code: "HKG", ms: "31ms", rps: "14.2k", ok: true },
                          { code: "SIN", ms: "35ms", rps: "11.8k", ok: true },
                          { code: "IAD", ms: "29ms", rps: "18.4k", ok: true },
                          { code: "FRA", ms: "38ms", rps: "10.5k", ok: true },
                          { code: "SJC", ms: "33ms", rps: "12.9k", ok: true },
                          { code: "NRT", ms: "41ms", rps: "9.6k", ok: true },
                        ].map((r) => (
                          <div
                            key={r.code}
                            className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2.5"
                          >
                            <div>
                              <div className="font-mono text-xs font-semibold text-[var(--tone-ink)]">
                                {r.code}
                              </div>
                              <div className="tone-tabular text-[11px] text-[var(--tone-ink-faint)]">
                                {r.rps} rps
                              </div>
                            </div>
                            <ToneBadge variant="plain" dot tone="success">
                              {r.ms}
                            </ToneBadge>
                          </div>
                        ))}
                      </div>
                    )}

                    {heroTab === "deploys" && (
                      <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                        {[
                          { id: "DEP-408", svc: "api-gateway", ver: "v2.8.1", status: "ready" as const },
                          { id: "DEP-407", svc: "agent-router", ver: "v1.9.0", status: "ready" as const },
                          { id: "DEP-406", svc: "search-index", ver: "v1.4.2", status: "running" as const },
                        ].map((d) => (
                          <div
                            key={d.id}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <Server size={13} className="text-[var(--tone-ink-faint)]" />
                              <span className="font-medium text-[var(--tone-ink)]">{d.svc}</span>
                              <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">
                                {d.ver}
                              </span>
                            </div>
                            <ToneBadge
                              variant="plain"
                              dot
                              tone={d.status === "ready" ? "success" : "info"}
                            >
                              {d.status === "ready"
                                ? isZh
                                  ? "已生效"
                                  : "Ready"
                                : isZh
                                  ? "构建中"
                                  : "Building"}
                            </ToneBadge>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Asymmetric 12-Col Bento Capability Gallery (7:5 + 5:7) */}
        <section
          ref={bentoRef}
          className="mx-auto w-full max-w-6xl space-y-6 px-5 py-14 @3xl:px-8 @3xl:py-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="tone-display-heading text-2xl font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
              {isZh ? "交互与能力矩阵" : "Built for real workflows"}
            </h2>
            <div className="flex items-center gap-1.5">
              <ToneKbd>T</ToneKbd>
              <ToneKbd>D</ToneKbd>
              <ToneKbd>S</ToneKbd>
              <ToneKbd>⌘K</ToneKbd>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 @3xl:grid-cols-12">
            {/* Bento 1 (7 Cols): Real ToneBarChart */}
            <ToneCard className="flex flex-col justify-between @3xl:col-span-7">
              <ToneCardHeader className="items-center">
                <div className="flex items-baseline gap-2.5">
                  <ToneCardTitle>{isZh ? "吞吐与营收" : "Throughput"}</ToneCardTitle>
                  <span className="tone-tabular text-lg font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                    <ToneRollingNumber value={periodData.total} prefix="¥" />
                  </span>
                  <span className="tone-tabular text-xs font-medium text-[var(--tone-success-ink)]">
                    {periodData.delta}
                  </span>
                </div>
                <ToneSegmentedControl<PeriodKey>
                  size="sm"
                  value={period}
                  onChange={setPeriod}
                  ariaLabel={isZh ? "周期切换" : "Select period"}
                  options={[
                    { value: "week", label: isZh ? "周" : "W" },
                    { value: "month", label: isZh ? "月" : "M" },
                    { value: "quarter", label: isZh ? "季" : "Q" },
                  ]}
                />
              </ToneCardHeader>
              <ToneCardContent>
                <ToneBarChart
                  labels={periodData.labels}
                  series={[
                    {
                      id: "rev",
                      label: isZh ? "收入" : "Revenue",
                      data: periodData.values,
                      colorVar: "var(--tone-chart-1)",
                    },
                  ]}
                  height={208}
                  showLegend={false}
                  valueFormatter={(v) => `¥${v.toLocaleString("en-US")}`}
                  locale={locale}
                />
              </ToneCardContent>
            </ToneCard>

            {/* Bento 2 (5 Cols): Precision Controls */}
            <ToneCard className="flex flex-col justify-between @3xl:col-span-5">
              <ToneCardHeader className="items-center">
                <ToneCardTitle>{isZh ? "运行控制" : "Runtime Controls"}</ToneCardTitle>
                <ToneIcon
                  icon={SlidersHorizontal}
                  size="sm"
                  className="text-[var(--tone-ink-faint)]"
                />
              </ToneCardHeader>
              <ToneCardContent className="flex flex-1 flex-col justify-between gap-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <ToneSwitch
                      checked={autoDeploy}
                      onCheckedChange={(v) => {
                        setAutoDeploy(v);
                        toast({
                          title: v
                            ? isZh
                              ? "已开启自动部署"
                              : "Auto-deploy enabled"
                            : isZh
                              ? "已暂停自动部署"
                              : "Auto-deploy paused",
                          tone: "neutral",
                        });
                      }}
                      label={isZh ? "合并后自动部署" : "Auto-deploy on merge"}
                    />
                    <ToneBadge variant="plain" tone={autoDeploy ? "success" : "neutral"} dot>
                      {autoDeploy ? "ON" : "OFF"}
                    </ToneBadge>
                  </div>

                  <ToneCheckbox
                    checked={preCheck}
                    onCheckedChange={(v) => setPreCheck(v === true)}
                    label={isZh ? "发布前执行类型与对比度门禁" : "Enforce type & contrast checks"}
                  />

                  <ToneSlider
                    value={rateLimit}
                    onValueChange={setRateLimit}
                    min={10}
                    max={100}
                    step={2}
                    label={isZh ? "并发配额上限" : "Concurrency cap"}
                    formatValue={(v) => `${v}%`}
                  />
                </div>

                <div className="border-t border-[var(--tone-border-subtle)] pt-3">
                  <ToneCopyButton
                    value={CLI_INSTALL_CMD}
                    label={isZh ? "复制 CLI 命令" : "Copy CLI"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    variant="outline"
                    size="sm"
                    className="w-full justify-between"
                    onCopied={() =>
                      toast({ title: isZh ? "已复制安装命令" : "Command copied", tone: "success" })
                    }
                  />
                </div>
              </ToneCardContent>
            </ToneCard>

            {/* Bento 3 (5 Cols): Overlays & Command Triggers */}
            <ToneCard className="flex flex-col justify-between @3xl:col-span-5">
              <ToneCardHeader className="items-center">
                <ToneCardTitle>{isZh ? "浮层与通知" : "Overlays & Alerts"}</ToneCardTitle>
                {toastCount > 0 ? (
                  <ToneBadge tone="secondary" className="tone-tabular">
                    {toastCount}
                  </ToneBadge>
                ) : (
                  <Cpu size={14} className="text-[var(--tone-ink-faint)]" />
                )}
              </ToneCardHeader>
              <ToneCardContent className="space-y-2.5">
                <ToneButton
                  variant="primary"
                  size="md"
                  className="w-full justify-between"
                  onClick={fireStackedToasts}
                >
                  <span className="inline-flex items-center gap-2">
                    <ToneIconBell size={14} />
                    <span>{isZh ? "发送叠层通知" : "Trigger Toasts"}</span>
                  </span>
                  <ToneKbd inverted>T</ToneKbd>
                </ToneButton>

                <ToneButton
                  variant="outline"
                  size="md"
                  className="w-full justify-between"
                  onClick={() => setDialogOpen(true)}
                >
                  <span className="inline-flex items-center gap-2">
                    <ToneIconLayers size={14} />
                    <span>{isZh ? "发布检查弹窗" : "Release Dialog"}</span>
                  </span>
                  <ToneKbd>D</ToneKbd>
                </ToneButton>

                <ToneButton
                  variant="outline"
                  size="md"
                  className="w-full justify-between"
                  onClick={() => setSheetOpen(true)}
                >
                  <span className="inline-flex items-center gap-2">
                    <ToneIcon icon={PanelRight} size="sm" />
                    <span>{isZh ? "侧边构建抽屉" : "Build Sheet"}</span>
                  </span>
                  <ToneKbd>S</ToneKbd>
                </ToneButton>
              </ToneCardContent>
            </ToneCard>

            {/* Bento 4 (7 Cols): AI Diagnostic Trace & Approval */}
            <ToneCard className="space-y-4 p-5 @3xl:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-[var(--tone-ink-muted)]" />
                  <span className="text-sm font-semibold text-[var(--tone-ink)]">
                    {isZh ? "AI 自动诊断与审批" : "AI Triage & Approval"}
                  </span>
                </div>
                <ToneBadge tone="ai" dot>
                  Agent
                </ToneBadge>
              </div>

              <ToneToolTrace
                steps={traceSteps}
                title={isZh ? "3 步诊断完成 · 85ms" : "3 diagnostic steps · 85ms"}
                defaultOpen={false}
              />

              <ToneApprovalCard
                title={isZh ? "合并连接池补丁并发布 v2.8.1" : "Merge pool patch & ship v2.8.1"}
                scope={["worker/pool.ts", "db/wal.sql", "26/26 tests"]}
                status={approvalStatus}
                locale={locale}
                onApprove={() => {
                  setApprovalStatus("approved");
                  toast({ title: isZh ? "已批准合并发布" : "Release approved", tone: "success" });
                }}
                onReject={() => {
                  setApprovalStatus("rejected");
                  toast({ title: isZh ? "已退回修改" : "Changes requested", tone: "warning" });
                }}
              />
            </ToneCard>
          </div>
        </section>

        {/* Interactive 3-Tier Pricing Section */}
        <section
          ref={pricingRef}
          className="border-t border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] px-5 py-14 @3xl:px-8 @3xl:py-16"
        >
          <div className="mx-auto max-w-6xl space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <h2 className="tone-display-heading text-2xl font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
                  {isZh ? "透明定价" : "Simple pricing"}
                </h2>
                <p className="text-sm text-[var(--tone-ink-muted)]">
                  {isZh ? "随时切换方案，按年计费立省 20%。" : "Switch anytime. Save 20% on annual plans."}
                </p>
              </div>

              <ToneSegmentedControl<BillingCycle>
                size="sm"
                value={billing}
                onChange={setBilling}
                ariaLabel={isZh ? "计费周期" : "Billing cycle"}
                options={[
                  { value: "monthly", label: isZh ? "按月" : "Monthly" },
                  { value: "yearly", label: isZh ? "按年 −20%" : "Yearly −20%" },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 @3xl:grid-cols-3">
              {pricingTiers.map((tier) => (
                <div
                  key={tier.id}
                  className={[
                    "flex flex-col justify-between gap-6 rounded-[var(--tone-radius-xl)] border p-6",
                    tier.featured
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-lg)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-card)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]",
                  ].join(" ")}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{tier.name}</span>
                      {tier.featured && (
                        <span className="inline-flex items-center gap-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-on-primary)]/15 px-2.5 py-0.5 text-[11px] font-medium">
                          <Sparkles size={11} />
                          <span>{isZh ? "推荐" : "Popular"}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-1">
                      <span className="tone-tabular text-4xl font-semibold tracking-[-0.03em]">
                        <ToneRollingNumber value={tier.price} prefix="$" />
                      </span>
                      <span className={tier.featured ? "text-xs opacity-70" : "text-xs text-[var(--tone-ink-faint)]"}>
                        /{isZh ? "席位·月" : "seat/mo"}
                      </span>
                    </div>

                    <ul className="space-y-2.5 border-t border-current/12 pt-4 text-xs">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check size={13} className="shrink-0 opacity-80" />
                          <span className={tier.featured ? "opacity-90" : "text-[var(--tone-ink-secondary)]"}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ToneButton
                    variant={tier.featured ? "secondary" : "outline"}
                    size="md"
                    className="w-full"
                    onClick={() =>
                      toast({
                        title: isZh ? `已选择 ${tier.name} 方案` : `Selected ${tier.name} plan`,
                        tone: "success",
                      })
                    }
                  >
                    {tier.cta}
                  </ToneButton>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Canonical CLI Install Strip */}
        <section
          ref={cliRef}
          className="border-t border-[var(--tone-border)] px-5 py-12 @3xl:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <ToneCard className="flex flex-col gap-3 p-5 @3xl:flex-row @3xl:items-center @3xl:justify-between">
              <div className="flex items-center gap-2.5">
                <ToneIconTerminal size={16} className="text-[var(--tone-ink-muted)]" />
                <span className="text-sm font-semibold">{isZh ? "一键接入" : "Quick Install"}</span>
              </div>

              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <code
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-no-scrollbar flex h-9 min-w-0 flex-1 items-center overflow-x-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 text-xs whitespace-nowrap text-[var(--tone-ink)] @3xl:max-w-[520px] @3xl:flex-none"
                >
                  {CLI_INSTALL_CMD}
                </code>
                <ToneCopyButton
                  value={CLI_INSTALL_CMD}
                  label={isZh ? "复制" : "Copy"}
                  copiedLabel={isZh ? "已复制" : "Copied"}
                  variant="primary"
                  size="sm"
                  onCopied={() => toast({ title: isZh ? "已复制" : "Copied", tone: "success" })}
                />
              </div>
            </ToneCard>
          </div>
        </section>
      </main>

      {/* Structured Multi-Column Footer */}
      <footer className="border-t border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] px-5 py-10 @3xl:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 @3xl:grid-cols-5">
          <div className="col-span-2 space-y-2.5 @3xl:col-span-2">
            <div className="flex items-center gap-2">
              <ToneMark className="h-5 w-5" />
              <span className="text-sm font-semibold text-[var(--tone-ink)]">Tone Cloud</span>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[var(--tone-ink-muted)]">
              {isZh
                ? "面向生产级产品的组件体系与边缘开发平台。"
                : "Design system primitives and edge runtime infrastructure."}
            </p>
          </div>

          {[
            {
              title: isZh ? "产品" : "Product",
              links: isZh ? ["组件库", "设计系统", "定价", "更新日志"] : ["Components", "Foundations", "Pricing", "Changelog"],
            },
            {
              title: isZh ? "开发者" : "Developers",
              links: ["Registry", "CLI", "MCP", "API"],
            },
            {
              title: isZh ? "关于" : "Company",
              links: isZh ? ["状态页", "安全", "隐私", "MIT 许可"] : ["Status", "Security", "Privacy", "MIT"],
            },
          ].map((col) => (
            <div key={col.title} className="space-y-2.5">
              <div className="text-xs font-semibold text-[var(--tone-ink)]">{col.title}</div>
              <ul className="space-y-1.5 text-xs text-[var(--tone-ink-muted)]">
                {col.links.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>

      {/* Overlays */}
      <ToneCommandDialog
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        items={commandItems}
        locale={locale}
        triggerSource={cmdSource}
      />

      <ToneDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title={isZh ? "发布检查清单" : "Release Checklist"}
        footer={
          <>
            <ToneButton variant="outline" size="sm" onClick={() => setDialogOpen(false)}>
              {isZh ? "取消" : "Cancel"}
            </ToneButton>
            <ToneButton
              variant="primary"
              size="sm"
              onClick={() => {
                setDialogOpen(false);
                toast({ title: isZh ? "检查通过，已开始构建" : "Build started", tone: "success" });
              }}
            >
              {isZh ? "确认发布" : "Ship Release"}
            </ToneButton>
          </>
        }
      >
        <div className="space-y-2.5 text-sm text-[var(--tone-ink-secondary)]">
          <div className="flex items-center justify-between">
            <span>{isZh ? "单元测试" : "Unit tests"}</span>
            <ToneBadge tone="success" dot>
              26 / 26
            </ToneBadge>
          </div>
          <div className="flex items-center justify-between">
            <span>{isZh ? "对比度校验" : "Contrast check"}</span>
            <ToneBadge tone="success" dot>
              AA / AAA
            </ToneBadge>
          </div>
        </div>
      </ToneDialog>

      <ToneSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={isZh ? "实时构建详情" : "Build Inspector"}
        subtitle="REL-2408 · main"
        footer={
          <ToneButton variant="primary" size="sm" onClick={() => setSheetOpen(false)}>
            {isZh ? "完成" : "Done"}
          </ToneButton>
        }
      >
        <div className="space-y-4">
          <ToneToolTrace steps={traceSteps} defaultOpen />
          <ToneCopyButton
            value="git checkout -b rel/v2.8.1"
            label="git checkout -b rel/v2.8.1"
            copiedLabel={isZh ? "已复制" : "Copied"}
            variant="outline"
            size="sm"
          />
        </div>
      </ToneSheet>
    </div>
  );
}

export default function ToneLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  return (
    <div className="min-h-full w-full">
      <ToneLocaleProvider locale={locale}>
        <ToneMotionRoot>
          <ToneTooltipProvider>
            <ToneToaster position="bottom-right">
              <ToneSceneReveal className="min-h-full">
                <LandingContent locale={locale} />
              </ToneSceneReveal>
            </ToneToaster>
          </ToneTooltipProvider>
        </ToneMotionRoot>
      </ToneLocaleProvider>
    </div>
  );
}
