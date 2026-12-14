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
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSheet,
  ToneSlider,
  ToneSwitch,
  ToneToaster,
  ToneToolTrace,
  type ToneToolTraceStep,
  ToneTooltipProvider,
  ToneTransitionPanel,
  useToneMotionMode,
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

const HERO_FRAME_LABELS = ["00s", "10s", "20s", "30s", "40s", "50s"];
const HERO_FRAME_MS = [12.4, 11.8, 12.1, 11.4, 10.2, 9.9];
const HERO_FRAME_BUDGET = [16.7, 16.7, 16.7, 16.7, 16.7, 16.7];

const CLI_INSTALL_CMD = "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json";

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
  const toastTimersRef = React.useRef<number[]>([]);

  React.useEffect(() => {
    return () => {
      for (const id of toastTimersRef.current) {
        window.clearTimeout(id);
      }
      toastTimersRef.current = [];
    };
  }, []);

  const motionMode = useToneMotionMode();
  const scrollBehavior: ScrollBehavior = motionMode !== "normal" ? "auto" : "smooth";
  const prevHeroTabRef = React.useRef<HeroPreviewTab>(heroTab);
  const [heroTabDir, setHeroTabDir] = React.useState<1 | -1>(1);
  React.useEffect(() => {
    if (prevHeroTabRef.current !== heroTab) {
      const order: readonly HeroPreviewTab[] = ["metrics", "regions", "deploys"];
      setHeroTabDir(order.indexOf(heroTab) >= order.indexOf(prevHeroTabRef.current) ? 1 : -1);
      prevHeroTabRef.current = heroTab;
    }
  }, [heroTab]);

  const periodData = PERIOD_SERIES[period];

  const fireStackedToasts = React.useCallback(() => {
    const items = isZh
      ? [
          { title: "Token 编译完成 · tone@4.0", tone: "neutral" as const },
          { title: "对比度校验通过 · WCAG AA", tone: "info" as const },
          {
            title: "设计变量已同步至协作者",
            tone: "success" as const,
            action: {
              label: "撤回",
              onClick: () => toast({ title: "已恢复上一版本快照", tone: "warning" }),
            },
          },
        ]
      : [
          { title: "Token build finished · tone@4.0", tone: "neutral" as const },
          { title: "Contrast audit passed · WCAG AA", tone: "info" as const },
          {
            title: "Theme variables synced to collaborators",
            tone: "success" as const,
            action: {
              label: "Undo",
              onClick: () => toast({ title: "Restored prior snapshot", tone: "warning" }),
            },
          },
        ];
    items.forEach((item, idx) => {
      const id = window.setTimeout(() => {
        toastTimersRef.current = toastTimersRef.current.filter((t) => t !== id);
        toast(item);
        setToastCount((c) => c + 1);
      }, idx * 130);
      toastTimersRef.current.push(id);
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
      tool: "trace_tokens",
      label: isZh ? "定位重复导入的主题 Token 依赖" : "Isolated duplicate theme token imports",
      status: "done",
      durationMs: 14,
    },
    {
      id: "t2",
      tool: "patch_tokens",
      label: isZh ? "将语义变量收敛至单一派生层" : "Collapsed semantic vars onto one derived layer",
      status: "done",
      durationMs: 22,
      diff: [
        { kind: "del", line: "const theme = { ...light, ...dark, accent: rawHex };" },
        { kind: "add", line: "const theme = deriveToneOklchTheme({ accent, tint: 'subtle' });" },
      ],
    },
    {
      id: "t3",
      tool: "verify_a11y",
      label: isZh ? "P95 渲染延迟校验通过 (96ms)" : "P95 render latency verified (96ms)",
      status: "done",
      durationMs: 31,
    },
  ];

  const commandItems: ToneCommandItem[] = [
    {
      id: "cmd-bento",
      group: isZh ? "导航" : "Navigate",
      label: isZh ? "能力矩阵" : "Capabilities",
      shortcut: "1",
      onSelect: () =>
        bentoRef.current?.scrollIntoView({ behavior: scrollBehavior, block: "nearest" }),
    },
    {
      id: "cmd-pricing",
      group: isZh ? "导航" : "Navigate",
      label: isZh ? "定价方案" : "Pricing",
      shortcut: "2",
      onSelect: () =>
        pricingRef.current?.scrollIntoView({ behavior: scrollBehavior, block: "nearest" }),
    },
    {
      id: "cmd-cli",
      group: isZh ? "导航" : "Navigate",
      label: isZh ? "快速接入" : "Install",
      shortcut: "3",
      onSelect: () =>
        cliRef.current?.scrollIntoView({ behavior: scrollBehavior, block: "nearest" }),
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
        : [
            "All open-source primitives",
            "Light & dark semantic tokens",
            "shadcn CLI on-demand install",
            "MIT license",
          ],
    },
    {
      id: "pro",
      name: "Pro",
      price: billing === "yearly" ? 24 : 29,
      featured: true,
      cta: isZh ? "升级 Pro" : "Upgrade to Pro",
      features: isZh
        ? [
            "全部高级业务模板与 Blocks",
            "虚拟数据表与 AI 流式套件",
            "SwiftUI / Compose 原生导出",
            "团队多主题变量同步",
          ]
        : [
            "All production blocks & scenes",
            "Virtual grid & AI stream suite",
            "SwiftUI & Compose token sync",
            "Team multi-theme variables",
          ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: billing === "yearly" ? 96 : 120,
      featured: false,
      cta: isZh ? "联系团队" : "Contact sales",
      features: isZh
        ? [
            "专属私有 Registry 镜像",
            "定制品牌色阶与设计审校",
            "SSO / SAML 与审计日志",
            "SLA 99.99% 专属支持",
          ]
        : [
            "Private Registry mirror",
            "Custom brand tokens & audit",
            "SSO / SAML & audit logs",
            "99.99% SLA dedicated support",
          ],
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
      {/* Minimal Sticky Overlay Glass Top Navbar */}
      <ToneScrollHeader className="z-[var(--tone-z-header)]">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-5 @3xl:px-8">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <ToneMark className="h-6 w-6 shrink-0" />
              <span className="truncate text-[15px] font-semibold tracking-[-0.02em]">
                Tone Studio
              </span>
            </div>

            <nav
              aria-label={isZh ? "主导航" : "Main navigation"}
              className="hidden items-center gap-1 @3xl:flex"
            >
              {[
                { label: isZh ? "设计系统" : "Architecture", ref: bentoRef },
                { label: isZh ? "定价" : "Pricing", ref: pricingRef },
                { label: isZh ? "接入" : "Install", ref: cliRef },
              ].map((nav) => (
                <ToneButton
                  key={nav.label}
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    nav.ref.current?.scrollIntoView({ behavior: scrollBehavior, block: "nearest" })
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
              variant="outline"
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
                cliRef.current?.scrollIntoView({ behavior: scrollBehavior, block: "nearest" })
              }
            >
              {isZh ? "开始使用" : "Get Started"}
            </ToneButton>
          </div>
        </div>
      </ToneScrollHeader>

      <main className="flex flex-1 flex-col">
        {/* Flagship Architectural Hero + Product Interface Showcase */}
        <section className="relative border-b border-[var(--tone-border)] bg-[var(--tone-bg)] px-5 pt-10 pb-12 @3xl:px-8 @3xl:pt-14 @3xl:pb-16">
          <div className="relative mx-auto max-w-6xl space-y-8 @3xl:space-y-10">
            {/* Compact Centered Flagship Headline */}
            <div className="mx-auto max-w-2xl space-y-5 text-center">
              <h1 className="tone-display-heading text-3xl font-semibold tracking-[-0.03em] text-balance text-[var(--tone-ink)] @2xl:text-[44px] @2xl:leading-[1.12]">
                {isZh
                  ? "统一多产品的设计与交付工作台"
                  : "One workspace for design systems and delivery"}
              </h1>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <ToneButton
                  variant="primary"
                  size="md"
                  onClick={() =>
                    cliRef.current?.scrollIntoView({ behavior: scrollBehavior, block: "nearest" })
                  }
                >
                  <span>{isZh ? "启动工作台" : "Launch Studio"}</span>
                  <ToneIconArrowRight size={14} />
                </ToneButton>
                <ToneButton
                  variant="outline"
                  size="md"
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

            {/* Restrained Architectural Product Frame (Adapts Seamlessly to Light Sand & Dark Obsidian) */}
            <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-stage)] p-2 @3xl:p-2.5">
              <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)]">
                {/* Product Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <ToneMark className="h-4 w-4 shrink-0" />
                    <span className="truncate font-mono text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                      tone-design / main
                    </span>
                    <ToneBadge variant="plain" dot tone={canaryLive ? "success" : "neutral"}>
                      {canaryLive ? (isZh ? "实时同步" : "Live") : isZh ? "批量模式" : "Batch"}
                    </ToneBadge>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <ToneSegmentedControl<HeroPreviewTab>
                      size="sm"
                      surface="default"
                      rounded="default"
                      value={heroTab}
                      onChange={setHeroTab}
                      ariaLabel={isZh ? "切换预览视图" : "Switch preview tab"}
                      options={[
                        {
                          value: "metrics",
                          label: isZh ? "渲染延迟" : "Latency",
                          icon: <Activity size={12} />,
                        },
                        {
                          value: "regions",
                          label: isZh ? "主题变量" : "Tokens",
                          icon: <Globe size={12} />,
                        },
                        {
                          value: "deploys",
                          label: isZh ? "构建队列" : "Builds",
                          icon: <Rocket size={12} />,
                        },
                      ]}
                    />

                    <ToneButton
                      variant={canaryLive ? "secondary" : "outline"}
                      size="sm"
                      onClick={() => {
                        setCanaryLive((prev) => !prev);
                        toast({
                          title: !canaryLive
                            ? isZh
                              ? "已开启实时同步"
                              : "Realtime sync enabled"
                            : isZh
                              ? "已切换至手动发布"
                              : "Switched to manual publish",
                          tone: !canaryLive ? "success" : "neutral",
                        });
                      }}
                    >
                      <span
                        className={[
                          "h-1.5 w-1.5 rounded-full",
                          canaryLive ? "bg-[var(--tone-success)]" : "bg-[var(--tone-ink-faint)]",
                        ].join(" ")}
                      />
                      <span>
                        {canaryLive
                          ? isZh
                            ? "同步中"
                            : "Live ON"
                          : isZh
                            ? "开启同步"
                            : "Enable Sync"}
                      </span>
                    </ToneButton>
                  </div>
                </div>

                {/* Architectural 4-Col Telemetry Strip */}
                <div className="grid grid-cols-2 divide-y divide-[var(--tone-border-subtle)] border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] @2xl:grid-cols-4 @2xl:divide-x @2xl:divide-y-0">
                  {[
                    {
                      label: isZh ? "单帧渲染 P95" : "Frame P95",
                      value: canaryLive ? "9.9ms" : "11.4ms",
                      meta: isZh ? "60Hz 预算内" : "Within 16.7ms",
                      accent: true,
                    },
                    {
                      label: isZh ? "语义变量" : "Semantic Vars",
                      value: "312",
                      meta: "Radix Sand · OKLCH",
                      accent: false,
                    },
                    {
                      label: isZh ? "对比度门禁" : "WCAG Gate",
                      value: "100%",
                      meta: "AA / AAA Verified",
                      accent: false,
                    },
                    {
                      label: isZh ? "跨端同步延迟" : "Sync P95",
                      value: canaryLive ? "96ms" : "128ms",
                      meta: isZh ? "4 个工作区" : "4 workspaces",
                      accent: false,
                    },
                  ].map((stat) => (
                    <div key={stat.label} className="px-4 py-3.5">
                      <div className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                        {stat.label}
                      </div>
                      <div className="mt-1.5 flex items-baseline justify-between gap-2">
                        <span className="tone-tabular text-xl font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
                          <ToneRollingNumber value={stat.value} />
                        </span>
                        <span
                          className={[
                            "tone-tabular font-mono text-[length:var(--tone-text-sm)]",
                            stat.accent
                              ? "text-[var(--tone-accent-ink)]"
                              : "text-[var(--tone-ink-faint)]",
                          ].join(" ")}
                        >
                          {stat.meta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live Telemetry & Inspector Deck */}
                <div className="p-4 @3xl:p-5">
                  <ToneTransitionPanel activeKey={heroTab} direction={heroTabDir}>
                    {heroTab === "metrics" && (
                      <ToneLineAreaChart
                        labels={HERO_FRAME_LABELS}
                        series={[
                          {
                            id: "frame",
                            label: isZh ? "单次渲染耗时" : "Render ms",
                            data: HERO_FRAME_MS,
                            colorVar: "var(--tone-chart-4)",
                            area: true,
                          },
                          {
                            id: "budget",
                            label: isZh ? "60Hz 预算" : "60Hz Budget",
                            data: HERO_FRAME_BUDGET,
                            colorVar: "var(--tone-chart-3)",
                            dashed: true,
                          },
                        ]}
                        height={192}
                        valueFormatter={(v) => `${v}ms`}
                      />
                    )}

                    {heroTab === "regions" && (
                      <div className="grid grid-cols-2 gap-3 @2xl:grid-cols-3">
                        {[
                          { code: "Radix Sand", ms: "12 steps", rps: "Flexoki base" },
                          { code: "OKLCH ramp", ms: "Locked H", rps: "ΔC ≤ 0.02" },
                          { code: "APCA gate", ms: "75 / 90", rps: "AA+ · CI" },
                          { code: "Apple G²", ms: "0.6 smoothing", rps: "8 / 12 / 16" },
                          { code: "Token build", ms: "1.2s", rps: "312 vars" },
                          { code: "Theme sync", ms: "96ms", rps: "P95 · 4 teams" },
                        ].map((r) => (
                          <div
                            key={r.code}
                            className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-3"
                          >
                            <div>
                              <div className="font-mono text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                                {r.code}
                              </div>
                              <div className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                                {r.rps}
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
                          {
                            id: "JOB-904",
                            svc: "tone-theme.build",
                            ver: "312 vars",
                            status: "ready" as const,
                          },
                          {
                            id: "JOB-903",
                            svc: "registry/blocks.json",
                            ver: "v4.0",
                            status: "ready" as const,
                          },
                          {
                            id: "JOB-902",
                            svc: "apps/web · next build",
                            ver: "edge",
                            status: "running" as const,
                          },
                        ].map((d) => (
                          <div
                            key={d.id}
                            className="flex items-center justify-between gap-3 px-4 py-3 text-[length:var(--tone-text-caption)]"
                          >
                            <div className="flex items-center gap-2.5">
                              <Server size={13} className="text-[var(--tone-ink-faint)]" />
                              <span className="font-medium text-[var(--tone-ink)]">{d.svc}</span>
                              <span className="font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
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
                                  ? "已完成"
                                  : "Ready"
                                : isZh
                                  ? "构建中"
                                  : "Building"}
                            </ToneBadge>
                          </div>
                        ))}
                      </div>
                    )}
                  </ToneTransitionPanel>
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
                  <ToneCardTitle>{isZh ? "组件调用吞吐" : "Component Renders"}</ToneCardTitle>
                  <span className="tone-tabular text-lg font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                    <ToneRollingNumber value={periodData.total} />
                  </span>
                  <span className="tone-tabular text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-success-ink)]">
                    {periodData.delta}
                  </span>
                </div>
                <ToneSegmentedControl<PeriodKey>
                  size="sm"
                  surface="default"
                  rounded="default"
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
                      id: "frames",
                      label: isZh ? "组件渲染数" : "Renders",
                      data: periodData.values,
                      colorVar: "var(--tone-chart-1)",
                    },
                  ]}
                  height={208}
                  showLegend={false}
                  valueFormatter={(v) => `${v.toLocaleString("en-US")} r`}
                  locale={locale}
                />
              </ToneCardContent>
            </ToneCard>

            {/* Bento 2 (5 Cols): Precision Design Controls (Showcases Tactile Droplet Switch & Slider) */}
            <ToneCard className="flex flex-col justify-between @3xl:col-span-5">
              <ToneCardHeader className="items-center">
                <ToneCardTitle>{isZh ? "设计系统控制" : "Design Controls"}</ToneCardTitle>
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
                              ? "已开启实时同步"
                              : "Realtime sync enabled"
                            : isZh
                              ? "已切换为手动发布"
                              : "Manual publish active",
                          tone: "neutral",
                        });
                      }}
                      label={isZh ? "实时同步与多人预览" : "Live sync & multiplayer preview"}
                    />
                    <ToneBadge variant="plain" tone={autoDeploy ? "success" : "neutral"} dot>
                      {autoDeploy ? "ON" : "OFF"}
                    </ToneBadge>
                  </div>

                  <ToneCheckbox
                    checked={preCheck}
                    onCheckedChange={(v) => setPreCheck(v)}
                    label={isZh ? "导出前校验 WCAG 对比度门禁" : "Enforce WCAG contrast gate"}
                  />

                  <ToneSlider
                    value={rateLimit}
                    onValueChange={setRateLimit}
                    min={10}
                    max={100}
                    step={2}
                    label={isZh ? "Token 派生彩度上限" : "Token chroma cap"}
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
                title={isZh ? "3 步 Token 诊断完成 · 67ms" : "3 token checks · 67ms"}
                defaultOpen={false}
              />

              <ToneApprovalCard
                title={isZh ? "合并 Token 派生重构并同步 v4.0" : "Merge token refactor & sync v4.0"}
                scope={["core/theme-engine.ts", "core/squircle.ts", "a11y verified"]}
                status={approvalStatus}
                locale={locale}
                onApprove={() => {
                  setApprovalStatus("approved");
                  toast({
                    title: isZh ? "已批准合并 Token 重构" : "Token refactor approved",
                    tone: "success",
                  });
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
          className="border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-5 py-14 @3xl:px-8 @3xl:py-16"
        >
          <div className="mx-auto max-w-6xl space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="tone-display-heading text-2xl font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
                {isZh ? "透明定价" : "Simple pricing"}
              </h2>

              <ToneSegmentedControl<BillingCycle>
                size="sm"
                surface="default"
                rounded="default"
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
                    "relative flex flex-col justify-between gap-6 overflow-hidden rounded-[var(--tone-radius-xl)] border p-6",
                    tier.featured
                      ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-card)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-card)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]",
                  ].join(" ")}
                >
                  {tier.featured && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--tone-accent)]"
                    />
                  )}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{tier.name}</span>
                      {tier.featured && (
                        <ToneBadge tone="accent" dot>
                          {isZh ? "推荐" : "Popular"}
                        </ToneBadge>
                      )}
                    </div>

                    <div className="flex items-baseline gap-1">
                      <span className="tone-tabular text-4xl font-semibold tracking-[-0.03em]">
                        <ToneRollingNumber value={tier.price} prefix="$" />
                      </span>
                      <span className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                        /{isZh ? "席位·月" : "seat/mo"}
                      </span>
                    </div>

                    <ul className="space-y-2.5 border-t border-[var(--tone-border-subtle)] pt-4 text-[length:var(--tone-text-caption)]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check
                            size={13}
                            className={[
                              "shrink-0",
                              tier.featured
                                ? "text-[var(--tone-accent-ink)]"
                                : "text-[var(--tone-ink-faint)]",
                            ].join(" ")}
                          />
                          <span className="text-[var(--tone-ink-secondary)]">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ToneButton
                    variant={tier.featured ? "primary" : "outline"}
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
        <section ref={cliRef} className="border-t border-[var(--tone-border)] px-5 py-12 @3xl:px-8">
          <div className="mx-auto max-w-6xl">
            <ToneCard className="flex flex-col gap-3 p-5 @3xl:flex-row @3xl:items-center @3xl:justify-between">
              <div className="flex items-center gap-2.5">
                <ToneIconTerminal size={16} className="text-[var(--tone-ink-muted)]" />
                <span className="text-sm font-semibold">{isZh ? "一键接入" : "Quick Install"}</span>
              </div>

              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <code
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-no-scrollbar flex h-9 min-w-0 flex-1 items-center overflow-x-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 text-[length:var(--tone-text-sm)] whitespace-nowrap text-[var(--tone-ink)] @3xl:max-w-[520px] @3xl:flex-none"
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
      <footer className="border-t border-[var(--tone-rail)] bg-[var(--tone-bg-subtle)] px-5 py-10 @3xl:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 @3xl:grid-cols-5">
          <div className="col-span-2 @3xl:col-span-2">
            <div className="flex items-center gap-2">
              <ToneMark className="h-5 w-5" />
              <span className="text-sm font-semibold text-[var(--tone-ink)]">Tone Studio</span>
            </div>
          </div>

          {[
            {
              title: isZh ? "产品" : "Product",
              links: isZh
                ? ["组件库", "设计系统", "定价", "更新日志"]
                : ["Components", "Foundations", "Pricing", "Changelog"],
            },
            {
              title: isZh ? "开发者" : "Developers",
              links: ["Registry", "CLI", "MCP", "API"],
            },
            {
              title: isZh ? "关于" : "Company",
              links: isZh
                ? ["状态页", "安全", "隐私", "MIT 许可"]
                : ["Status", "Security", "Privacy", "MIT"],
            },
          ].map((col) => (
            <div key={col.title} className="space-y-2.5">
              <div className="text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                {col.title}
              </div>
              <ul className="space-y-1.5 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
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
              <div className="min-h-full">
                <LandingContent locale={locale} />
              </div>
            </ToneToaster>
          </ToneTooltipProvider>
        </ToneMotionRoot>
      </ToneLocaleProvider>
    </div>
  );
}
