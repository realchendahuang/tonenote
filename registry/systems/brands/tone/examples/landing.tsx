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

const HERO_FRAME_LABELS = ["00s", "10s", "20s", "30s", "40s", "50s"];
const HERO_FRAME_MS = [7.4, 6.8, 7.1, 6.4, 6.2, 5.9];
const HERO_FRAME_BUDGET = [8.3, 8.3, 8.3, 8.3, 8.3, 8.3];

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

  const periodData = PERIOD_SERIES[period];

  const fireStackedToasts = React.useCallback(() => {
    const items = isZh
      ? [
          { title: "着色器管线已编译 · Metal 3.2", tone: "neutral" as const },
          { title: "Display P3 色彩校验通过 · 5.9ms", tone: "info" as const },
          {
            title: "空间场景已同步至协作者视口",
            tone: "success" as const,
            action: {
              label: "撤回",
              onClick: () => toast({ title: "已恢复上一版本快照", tone: "warning" }),
            },
          },
        ]
      : [
          { title: "Shader pipeline compiled · Metal 3.2", tone: "neutral" as const },
          { title: "Display P3 gamut verified · 5.9ms", tone: "info" as const },
          {
            title: "Spatial scene synced to collaborators",
            tone: "success" as const,
            action: {
              label: "Undo",
              onClick: () => toast({ title: "Restored prior snapshot", tone: "warning" }),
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
      tool: "profile_pass",
      label: isZh ? "定位玻璃折射通道冗余采样" : "Isolated redundant refraction samples",
      status: "done",
      durationMs: 14,
    },
    {
      id: "t2",
      tool: "patch_shader",
      label: isZh ? "将 Snell 位移前置至高斯柔化之前" : "Moved Snell displacement ahead of blur",
      status: "done",
      durationMs: 22,
      diff: [
        { kind: "del", line: "stageOrder = ['blur', 'displace', 'composite'];" },
        { kind: "add", line: "stageOrder = ['displace', 'disperse', 'softBlur'];" },
      ],
    },
    {
      id: "t3",
      tool: "verify_frame",
      label: isZh ? "120fps 帧预算校验通过 (5.9ms)" : "120fps frame budget verified (5.9ms)",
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
                Lumen Studio
              </span>
            </div>

            <nav
              aria-label={isZh ? "主导航" : "Main navigation"}
              className="hidden items-center gap-1 @3xl:flex"
            >
              {[
                { label: isZh ? "光学引擎" : "Engine", ref: bentoRef },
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
              {isZh ? "开始创作" : "Start Studio"}
            </ToneButton>
          </div>
        </div>
      </ToneScrollHeader>

      <main className="flex flex-1 flex-col">
        {/* Flagship Hero + Restrained Architectural Optics Stage (Fits Entirely Above the Fold) */}
        <section className="relative border-b border-[var(--tone-border)] px-5 pt-7 pb-10 @3xl:px-8 @3xl:pt-9 @3xl:pb-12">
          <div className="relative mx-auto max-w-6xl space-y-6">
            {/* Compact Centered Flagship Headline */}
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <div className="inline-flex items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-0.5 text-xs font-medium text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
                <span>{isZh ? "Lumen 4.0 · 空间光场渲染引擎" : "Lumen 4.0 · Spatial Light-Field Engine"}</span>
              </div>

              <h1 className="tone-display-heading text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--tone-ink)] @2xl:text-[42px] @2xl:leading-[1.12]">
                {isZh ? "空间光学与实时渲染工作台" : "Spatial optics, rendered in real time"}
              </h1>

              <p className="mx-auto max-w-xl text-balance text-sm leading-relaxed text-[var(--tone-ink-muted)]">
                {isZh
                  ? "物理级凸面折射、Display P3 广色域标定与 120fps 确定性视口，让创意工程所见即所得。"
                  : "Physically-based refraction, Display P3 grading, and deterministic 120fps viewports."}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-0.5">
                <ToneButton
                  variant="primary"
                  size="md"
                  onClick={() =>
                    cliRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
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

            {/* Layered Architectural Optics Stage: Pure Obsidian + Precision Grid + Single Accent Beam + ToneGlass Islands */}
            <div className="rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-1.5 shadow-[var(--tone-shadow-lg)] @3xl:p-2.5">
              <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)]">
                {/* Restrained Vercel/Linear Architectural Obsidian Light-Field Viewport (Zero Vaporwave Clip-Art) */}
                <div className="relative h-[206px] w-full overflow-hidden border-b border-[var(--tone-border)] bg-[#09090b] @3xl:h-[224px]">
                  <svg
                    viewBox="0 0 1120 260"
                    fill="none"
                    preserveAspectRatio="xMidYMid slice"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="tn-land-base" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#09090b" />
                        <stop offset="55%" stopColor="#111318" />
                        <stop offset="100%" stopColor="#0a0c10" />
                      </linearGradient>
                      <radialGradient id="tn-land-beam" cx="68%" cy="32%" r="52%">
                        <stop offset="0%" stopColor="#0b7fff" stopOpacity="0.34" />
                        <stop offset="52%" stopColor="#3b9eff" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="tn-land-sheen" x1="0" y1="0" x2="1" y2="0.6">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.02" />
                        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.11" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>
                    <rect width="1120" height="260" fill="url(#tn-land-base)" />
                    <rect width="1120" height="260" fill="url(#tn-land-beam)" />

                    {/* Swiss architectural hairline coordinate grid */}
                    <g stroke="#ffffff" strokeOpacity="0.065" strokeWidth="1">
                      <line x1="0" y1="65" x2="1120" y2="65" />
                      <line x1="0" y1="130" x2="1120" y2="130" />
                      <line x1="0" y1="195" x2="1120" y2="195" />
                      <line x1="160" y1="0" x2="160" y2="260" />
                      <line x1="320" y1="0" x2="320" y2="260" />
                      <line x1="480" y1="0" x2="480" y2="260" />
                      <line x1="640" y1="0" x2="640" y2="260" />
                      <line x1="800" y1="0" x2="800" y2="260" />
                      <line x1="960" y1="0" x2="960" y2="260" />
                    </g>

                    {/* Architectural glass refraction plane & calibrated concentric lens arcs */}
                    <polygon points="180,260 540,0 740,0 380,260" fill="url(#tn-land-sheen)" />
                    <g stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1">
                      <circle cx="760" cy="130" r="76" />
                      <circle cx="760" cy="130" r="136" strokeOpacity="0.09" />
                      <line x1="540" y1="0" x2="180" y2="260" strokeOpacity="0.22" />
                      <line x1="740" y1="0" x2="380" y2="260" strokeOpacity="0.14" />
                    </g>
                    {/* Single crisp functional blue optical horizon line */}
                    <line
                      x1="0"
                      y1="130"
                      x2="1120"
                      y2="130"
                      stroke="#3b9eff"
                      strokeOpacity="0.42"
                      strokeWidth="1.25"
                    />
                    <circle cx="760" cy="130" r="4" fill="#3b9eff" />
                  </svg>

                  {/* Top Floating Liquid Glass Navigation Island Directly Over Architectural Light Grid */}
                  <div className="relative z-10 flex h-full flex-col justify-between p-3.5 @3xl:p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <ToneGlass
                        interactive
                        frost={18}
                        tone="dark"
                        rounded="pill"
                        className="inline-flex items-center gap-1 p-1"
                      >
                        {(
                          [
                            { id: "metrics", label: isZh ? "帧时间" : "Frame Time", icon: Activity },
                            { id: "regions", label: isZh ? "色域节点" : "Color P3", icon: Globe },
                            { id: "deploys", label: isZh ? "渲染队列" : "Render Queue", icon: Rocket },
                          ] as const
                        ).map(({ id, label, icon: Icon }) => {
                          const active = heroTab === id;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => setHeroTab(id)}
                              className={[
                                "tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors",
                                active
                                  ? "bg-white text-[#09090b] shadow-xs"
                                  : "text-white/80 hover:bg-white/12 hover:text-white",
                              ].join(" ")}
                            >
                              <Icon size={12} />
                              <span>{label}</span>
                            </button>
                          );
                        })}
                      </ToneGlass>

                      <ToneGlass
                        interactive
                        frost={18}
                        tone="dark"
                        rounded="pill"
                        className="inline-flex items-center gap-2 px-3 py-1 text-xs text-white"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3b9eff]" />
                        <span className="tone-tabular font-mono text-[11px]">
                          {canaryLive ? "5.9ms · Raytrace ON" : "7.4ms · Raster"}
                        </span>
                      </ToneGlass>
                    </div>

                    {/* Bottom Floating Liquid Glass HUD Dock Refracting Precision Grid & Optical Horizon */}
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <ToneGlass
                        interactive
                        frost={18}
                        tone="dark"
                        rounded="xl"
                        className="flex flex-wrap items-center gap-4 px-4 py-2 text-white"
                      >
                        <div>
                          <div className="text-[10px] tracking-wider text-white/60 uppercase">
                            {isZh ? "光学渲染管线" : "Optics Pipeline"}
                          </div>
                          <div className="tone-tabular mt-0.5 text-sm font-semibold">
                            120fps · Display P3 · Snell 1.52
                          </div>
                        </div>
                        <span className="hidden h-7 w-px bg-white/16 @xl:inline-block" />
                        <ToneButton
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            setCanaryLive((prev) => !prev);
                            toast({
                              title: !canaryLive
                                ? isZh
                                  ? "已开启物理级光线追踪折射"
                                  : "Enabled physical raytraced refraction"
                                : isZh
                                  ? "已切换至快速光栅模式"
                                  : "Switched to fast raster mode",
                              tone: !canaryLive ? "success" : "neutral",
                            });
                          }}
                          className="h-7 px-3 text-xs"
                        >
                          {canaryLive
                            ? isZh
                              ? "光追已开启"
                              : "Raytrace ON"
                            : isZh
                              ? "开启光追"
                              : "Enable Raytrace"}
                        </ToneButton>
                      </ToneGlass>
                    </div>
                  </div>
                </div>

                {/* Live Telemetry & Inspector Deck Beneath the Optical Viewport */}
                <div className="p-3.5 @3xl:p-4">
                  {heroTab === "metrics" && (
                    <ToneLineAreaChart
                      labels={HERO_FRAME_LABELS}
                      series={[
                        {
                          id: "frame",
                          label: isZh ? "单帧耗时" : "Frame ms",
                          data: HERO_FRAME_MS,
                          colorVar: "var(--tone-chart-4)",
                          area: true,
                        },
                        {
                          id: "budget",
                          label: isZh ? "120Hz 预算" : "120Hz Budget",
                          data: HERO_FRAME_BUDGET,
                          colorVar: "var(--tone-chart-3)",
                          dashed: true,
                        },
                      ]}
                      height={156}
                      valueFormatter={(v) => `${v}ms`}
                    />
                  )}

                  {heroTab === "regions" && (
                    <div className="grid grid-cols-2 gap-2.5 @2xl:grid-cols-3">
                      {[
                        { code: "Display P3", ms: "99.8%", rps: "ΔE 0.42" },
                        { code: "Rec. 2020", ms: "94.2%", rps: "ΔE 0.68" },
                        { code: "sRGB Linear", ms: "100%", rps: "ΔE 0.19" },
                        { code: "ACEScg", ms: "16-bit", rps: "HDR10" },
                        { code: "OKLCH Lab", ms: "Perceptual", rps: "WCAG AA" },
                        { code: "Snell LUT", ms: "0.08ms", rps: "IOR 1.52" },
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
                        { id: "JOB-904", svc: "pavilion-daylight.usd", ver: "4K HDR", status: "ready" as const },
                        { id: "JOB-903", svc: "prism-refraction-lut.wgsl", ver: "Metal 3", status: "ready" as const },
                        { id: "JOB-902", svc: "omotesando-night.exr", ver: "16-bit", status: "running" as const },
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
                                ? "已完成"
                                : "Ready"
                              : isZh
                                ? "渲染中"
                                : "Rendering"}
                          </ToneBadge>
                        </div>
                      ))}
                    </div>
                  )}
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
                  <ToneCardTitle>{isZh ? "渲染帧吞吐" : "Rendered Frames"}</ToneCardTitle>
                  <span className="tone-tabular text-lg font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                    <ToneRollingNumber value={periodData.total} />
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
                      id: "frames",
                      label: isZh ? "渲染帧数" : "Frames",
                      data: periodData.values,
                      colorVar: "var(--tone-chart-1)",
                    },
                  ]}
                  height={208}
                  showLegend={false}
                  valueFormatter={(v) => `${v.toLocaleString("en-US")} f`}
                  locale={locale}
                />
              </ToneCardContent>
            </ToneCard>

            {/* Bento 2 (5 Cols): Precision Optics Controls (Showcases Tactile Droplet Switch & Slider) */}
            <ToneCard className="flex flex-col justify-between @3xl:col-span-5">
              <ToneCardHeader className="items-center">
                <ToneCardTitle>{isZh ? "光学管线控制" : "Optics Controls"}</ToneCardTitle>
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
                              ? "已开启实时折射预览"
                              : "Live refraction preview enabled"
                            : isZh
                              ? "已切换为静态材质预览"
                              : "Static material preview active",
                          tone: "neutral",
                        });
                      }}
                      label={isZh ? "实时折射与色散着色" : "Live refraction & dispersion"}
                    />
                    <ToneBadge variant="plain" tone={autoDeploy ? "success" : "neutral"} dot>
                      {autoDeploy ? "ON" : "OFF"}
                    </ToneBadge>
                  </div>

                  <ToneCheckbox
                    checked={preCheck}
                    onCheckedChange={(v) => setPreCheck(v === true)}
                    label={isZh ? "导出前校验 Display P3 对比度门禁" : "Enforce Display P3 contrast gate"}
                  />

                  <ToneSlider
                    value={rateLimit}
                    onValueChange={setRateLimit}
                    min={10}
                    max={100}
                    step={2}
                    label={isZh ? "镜面高光强度" : "Specular intensity"}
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
                title={isZh ? "3 步着色诊断完成 · 67ms" : "3 shader checks · 67ms"}
                defaultOpen={false}
              />

              <ToneApprovalCard
                title={isZh ? "合并折射管线优化并同步 v4.0" : "Merge optics pass & sync v4.0"}
                scope={["optics/snell.wgsl", "color/p3-lut.ts", "120fps verified"]}
                status={approvalStatus}
                locale={locale}
                onApprove={() => {
                  setApprovalStatus("approved");
                  toast({ title: isZh ? "已批准合并渲染管线" : "Pipeline update approved", tone: "success" });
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
              <span className="text-sm font-semibold text-[var(--tone-ink)]">Lumen Studio</span>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[var(--tone-ink-muted)]">
              {isZh
                ? "面向创意工程团队的空间光学与实时渲染工作台。"
                : "Spatial optics and real-time rendering engine for visual teams."}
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
