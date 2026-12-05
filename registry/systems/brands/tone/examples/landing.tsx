import {
  Activity,
  CreditCard,
  LayoutDashboard,
  PanelRight,
  SlidersHorizontal,
  Table2,
  Terminal,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  ToneBreakdownBar,
  ToneEditorialHero,
  ToneEditorialSection,
  ToneSparkline,
} from "../extensions";
import {
  ToneAnimatedBar,
  ToneApprovalCard,
  ToneAvatar,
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
  ToneDataTable,
  type ToneDataTableColumn,
  type ToneDataTableFacet,
  ToneDialog,
  ToneIcon,
  ToneIconArrowRight,
  ToneIconBell,
  ToneIconLayers,
  ToneIconSearch,
  ToneIconSparkles,
  ToneIconTerminal,
  ToneKbd,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  ToneRevealItem,
  ToneRollingNumber,
  ToneSceneReveal,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSheet,
  ToneSlider,
  ToneSwitch,
  ToneTabs,
  ToneToaster,
  ToneToolTrace,
  type ToneToolTraceStep,
  ToneTooltip,
  ToneTooltipProvider,
  ToneTransitionPanel,
  useToneToast,
} from "../primitives";

type PeriodKey = "week" | "month" | "quarter";
type SceneTab = "dashboard" | "ai" | "table";

interface MiniDeployRow {
  id: string;
  service: string;
  env: "prod" | "staging" | "edge";
  status: "ready" | "running" | "failed";
  latencyMs: number;
  version: string;
}

const PERIOD_METRICS: Record<
  PeriodKey,
  {
    revenue: number;
    delta: string;
    bars: ReadonlyArray<{ label: string; value: number; pct: number }>;
  }
> = {
  week: {
    revenue: 48920,
    delta: "+14.2%",
    bars: [
      { label: "Mon", value: 6200, pct: 52 },
      { label: "Tue", value: 7450, pct: 64 },
      { label: "Wed", value: 5890, pct: 48 },
      { label: "Thu", value: 8920, pct: 82 },
      { label: "Fri", value: 9640, pct: 94 },
      { label: "Sat", value: 5420, pct: 44 },
      { label: "Sun", value: 5400, pct: 46 },
    ],
  },
  month: {
    revenue: 184650,
    delta: "+22.8%",
    bars: [
      { label: "W1", value: 38200, pct: 58 },
      { label: "W2", value: 44600, pct: 68 },
      { label: "W3", value: 41950, pct: 63 },
      { label: "W4", value: 59900, pct: 92 },
      { label: "W5", value: 49100, pct: 76 },
      { label: "W6", value: 52800, pct: 82 },
      { label: "W7", value: 61400, pct: 96 },
    ],
  },
  quarter: {
    revenue: 562400,
    delta: "+31.5%",
    bars: [
      { label: "M1", value: 142000, pct: 64 },
      { label: "M2", value: 168500, pct: 76 },
      { label: "M3", value: 151900, pct: 69 },
      { label: "M4", value: 189400, pct: 86 },
      { label: "M5", value: 196200, pct: 90 },
      { label: "M6", value: 214800, pct: 98 },
      { label: "M7", value: 184600, pct: 84 },
    ],
  },
};

const MINI_DEPLOYS: readonly MiniDeployRow[] = [
  {
    id: "DEP-401",
    service: "api-gateway",
    env: "prod",
    status: "ready",
    latencyMs: 34,
    version: "v2.8.1",
  },
  {
    id: "DEP-402",
    service: "agent-router",
    env: "edge",
    status: "ready",
    latencyMs: 41,
    version: "v1.9.0",
  },
  {
    id: "DEP-403",
    service: "billing-sync",
    env: "staging",
    status: "running",
    latencyMs: 68,
    version: "v3.2.4",
  },
  {
    id: "DEP-404",
    service: "search-index",
    env: "prod",
    status: "ready",
    latencyMs: 27,
    version: "v1.4.2",
  },
  {
    id: "DEP-405",
    service: "webhook-relay",
    env: "edge",
    status: "failed",
    latencyMs: 112,
    version: "v0.9.8",
  },
];

const CLI_INSTALL_CMD = "npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/button.json";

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

function buildMiniDeployColumns(isZh: boolean): ReadonlyArray<ToneDataTableColumn<MiniDeployRow>> {
  return [
    {
      id: "service",
      header: isZh ? "服务" : "Service",
      sortable: true,
      sortValue: (r) => r.service,
      cell: (r) => (
        <div className="flex items-baseline gap-2">
          <span className="font-medium text-[var(--tone-ink)]">{r.service}</span>
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
            className="tone-tabular text-[var(--tone-ink-faint)]"
          >
            {r.id}
          </span>
        </div>
      ),
    },
    {
      id: "env",
      header: isZh ? "环境" : "Env",
      cell: (r) => <ToneBadge tone="secondary">{r.env}</ToneBadge>,
    },
    {
      id: "version",
      header: isZh ? "版本" : "Version",
      hideBelowMd: true,
      cell: (r) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
          className="tone-tabular text-[var(--tone-ink-secondary)]"
        >
          {r.version}
        </span>
      ),
    },
    {
      id: "status",
      header: isZh ? "状态" : "Status",
      sortable: true,
      sortValue: (r) => r.status,
      cell: (r) => (
        <ToneBadge
          variant="plain"
          dot
          tone={r.status === "ready" ? "success" : r.status === "running" ? "info" : "destructive"}
        >
          {r.status === "ready"
            ? isZh
              ? "正常"
              : "Ready"
            : r.status === "running"
              ? isZh
                ? "部署中"
                : "Running"
              : isZh
                ? "失败"
                : "Failed"}
        </ToneBadge>
      ),
    },
    {
      id: "latency",
      header: "P95",
      align: "right",
      sortable: true,
      sortValue: (r) => r.latencyMs,
      cell: (r) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
          className="tone-tabular text-[var(--tone-ink-secondary)]"
        >
          {r.latencyMs}ms
        </span>
      ),
    },
  ];
}

function LandingContent({ locale }: { locale: "zh" | "en" }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();

  const [period, setPeriod] = React.useState<PeriodKey>("month");
  const [autoMerge, setAutoMerge] = React.useState(true);
  const [preCheck, setPreCheck] = React.useState(true);
  const [rateLimit, setRateLimit] = React.useState(72);
  const [sceneTab, setSceneTab] = React.useState<SceneTab>("dashboard");
  const [approvalStatus, setApprovalStatus] = React.useState<"pending" | "approved" | "rejected">(
    "pending"
  );

  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [cmdSource, setCmdSource] = React.useState<"keyboard" | "pointer">("pointer");
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [toastCount, setToastCount] = React.useState(0);

  const labRef = React.useRef<HTMLElement | null>(null);
  const scenesRef = React.useRef<HTMLElement | null>(null);
  const cliRef = React.useRef<HTMLElement | null>(null);

  const periodData = PERIOD_METRICS[period];

  const fireStackedToasts = React.useCallback(() => {
    const items = isZh
      ? [
          { title: "边缘节点已同步至 v2.8.1", tone: "neutral" as const },
          { title: "索引重建完成 · 38ms", tone: "info" as const },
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
          { title: "Index rebuilt · 38ms", tone: "info" as const },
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
      }, idx * 140);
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
      label: isZh ? "检查连接池锁竞争" : "Inspect connection pool locks",
      status: "done",
      durationMs: 18,
    },
    {
      id: "t2",
      tool: "apply_patch",
      label: isZh ? "启用预编译查询与限流" : "Enable prepared statements & cap",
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

  const miniColumns = React.useMemo(() => buildMiniDeployColumns(isZh), [isZh]);

  const miniFacets: ReadonlyArray<ToneDataTableFacet<MiniDeployRow>> = [
    {
      id: "status",
      label: isZh ? "状态" : "Status",
      getValue: (r) => r.status,
      options: [
        { value: "ready", label: isZh ? "正常" : "Ready" },
        { value: "running", label: isZh ? "部署中" : "Running" },
        { value: "failed", label: isZh ? "失败" : "Failed" },
      ],
    },
    {
      id: "env",
      label: isZh ? "环境" : "Env",
      getValue: (r) => r.env,
      options: [
        { value: "prod", label: "prod" },
        { value: "edge", label: "edge" },
        { value: "staging", label: "staging" },
      ],
    },
  ];

  const commandItems: ToneCommandItem[] = [
    {
      id: "cmd-lab",
      group: isZh ? "跳转" : "Navigate",
      label: isZh ? "核心交互" : "Interactions",
      shortcut: "1",
      onSelect: () => labRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    },
    {
      id: "cmd-scenes",
      group: isZh ? "跳转" : "Navigate",
      label: isZh ? "产品切片" : "Scenes",
      shortcut: "2",
      onSelect: () => scenesRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    },
    {
      id: "cmd-cli",
      group: isZh ? "跳转" : "Navigate",
      label: isZh ? "接入" : "Install",
      shortcut: "3",
      onSelect: () => cliRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    },
    {
      id: "cmd-toast",
      group: isZh ? "操作" : "Actions",
      label: isZh ? "发送通知" : "Send Toast",
      shortcut: "T",
      onSelect: fireStackedToasts,
    },
    {
      id: "cmd-dialog",
      group: isZh ? "操作" : "Actions",
      label: isZh ? "弹窗" : "Dialog",
      shortcut: "D",
      onSelect: () => setDialogOpen(true),
    },
    {
      id: "cmd-sheet",
      group: isZh ? "操作" : "Actions",
      label: isZh ? "抽屉" : "Sheet",
      shortcut: "S",
      onSelect: () => setSheetOpen(true),
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-dvh w-full flex-col overflow-x-clip antialiased"
    >
      {/* Minimal Sticky Liquid Glass Top Navbar */}
      <ToneScrollHeader className="z-[var(--tone-z-header)]">
        <div
          style={{ maxWidth: "var(--tone-container-editorial)" }}
          className="mx-auto flex h-14 w-full items-center justify-between gap-4 px-5 sm:px-8"
        >
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <ToneMark className="h-6 w-6 shrink-0" />
              <span
                style={{ fontSize: "var(--tone-text-base)" }}
                className="truncate font-semibold tracking-[-0.02em]"
              >
                Tone UI
              </span>
            </div>

            <nav
              aria-label={isZh ? "主导航" : "Main navigation"}
              className="hidden items-center gap-5 md:flex"
            >
              {[
                { label: isZh ? "交互" : "Interactions", ref: labRef },
                { label: isZh ? "场景" : "Scenes", ref: scenesRef },
                { label: isZh ? "接入" : "Install", ref: cliRef },
              ].map((nav) => (
                <ToneButton
                  key={nav.label}
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    nav.ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
                  }
                  className="h-7 px-2 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                >
                  {nav.label}
                </ToneButton>
              ))}
            </nav>
          </div>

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
            <span className="hidden sm:inline">{isZh ? "搜索" : "Search"}</span>
            <ToneKbd>⌘K</ToneKbd>
          </ToneButton>
        </div>
      </ToneScrollHeader>

      {/* Flagship Editorial Hero */}
      <ToneEditorialHero
        locale={locale}
        layout="split"
        size="lg"
        title={isZh ? "一套标准，贯通全端界面。" : "One standard for every interface."}
        lead={
          isZh
            ? "纯白与深黑高对比内容平面，搭配零配置液态玻璃浮层。"
            : "Opaque monochrome content planes paired with floating Liquid Glass chrome."
        }
        actions={
          <>
            <ToneButton
              variant="primary"
              size="md"
              onClick={() =>
                cliRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
              }
            >
              <span>{isZh ? "接入" : "Get Started"}</span>
              <ToneIconArrowRight size={14} />
            </ToneButton>
            <ToneButton
              variant="glass"
              size="md"
              onClick={() => {
                setCmdSource("pointer");
                setCmdOpen(true);
              }}
            >
              <span>{isZh ? "指令" : "Command"}</span>
              <ToneKbd>⌘K</ToneKbd>
            </ToneButton>
          </>
        }
        media={
          <div className="tone-card space-y-5 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] pb-3.5">
              <div className="flex items-center gap-2.5">
                <ToneMark className="h-5 w-5 shrink-0" />
                <span
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="font-semibold tracking-[-0.015em] text-[var(--tone-ink)]"
                >
                  Tone UI
                </span>
              </div>
              <ToneBadge variant="plain" tone="success" dot>
                AAA
              </ToneBadge>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[var(--tone-border-subtle)]">
              {[
                { label: isZh ? "对比度" : "Contrast", value: "19.9:1" },
                { label: isZh ? "线宽" : "Stroke", value: "1.5px" },
                { label: "⌘K", value: "0ms" },
              ].map((item, idx) => (
                <div
                  key={item.label}
                  className={idx === 0 ? "pr-3" : idx === 1 ? "px-3" : "pl-3"}
                >
                  <div
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="text-[var(--tone-ink-faint)]"
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--tone-font-sans)",
                      fontSize: "var(--tone-text-xl)",
                    }}
                    className="tone-tabular mt-1 font-semibold tracking-[-0.025em] text-[var(--tone-ink)]"
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <ToneBreakdownBar
              locale={locale}
              title={isZh ? "组件构成" : "Components"}
              segments={[
                {
                  id: "h-prim",
                  label: isZh ? "原语" : "Primitives",
                  value: 118,
                  colorVar: "var(--tone-chart-1)",
                },
                {
                  id: "h-ext",
                  label: isZh ? "扩展" : "Extensions",
                  value: 44,
                  colorVar: "var(--tone-chart-4)",
                },
                {
                  id: "h-edit",
                  label: isZh ? "门户" : "Editorial",
                  value: 11,
                  colorVar: "var(--tone-chart-2)",
                },
                {
                  id: "h-blk",
                  label: "Blocks",
                  value: 5,
                  colorVar: "var(--tone-chart-5)",
                },
              ]}
            />
          </div>
        }
      />

      <main className="flex w-full flex-1 flex-col pb-12">
        {/* 01 · Core Interactions */}
        <ToneEditorialSection
          ref={labRef}
          locale={locale}
          index={1}
          bordered={false}
          title={isZh ? "核心交互" : "Interactions"}
          aside={
            <div className="flex items-center gap-1.5 pt-1">
              <ToneKbd>T</ToneKbd>
              <ToneKbd>D</ToneKbd>
              <ToneKbd>S</ToneKbd>
              <ToneKbd>⌘K</ToneKbd>
            </div>
          }
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Card A */}
            <ToneRevealItem delay={0.08} className="flex flex-col">
              <ToneCard className="flex flex-1 flex-col">
                <ToneCardHeader className="items-center pb-3">
                  <ToneCardTitle>{isZh ? "营收趋势" : "Revenue"}</ToneCardTitle>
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

                <ToneCardContent className="flex flex-1 flex-col justify-between space-y-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      style={{
                        fontFamily: "var(--tone-font-sans)",
                        fontSize: "var(--tone-text-2xl)",
                      }}
                      className="tone-tabular font-bold tracking-[-0.03em] text-[var(--tone-ink)]"
                    >
                      <ToneRollingNumber value={periodData.revenue} prefix="¥" />
                    </span>
                    <span
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="tone-tabular font-medium text-[var(--tone-success-ink)]"
                    >
                      {periodData.delta}
                    </span>
                  </div>

                  <div className="grid grid-cols-7 gap-2 pt-2">
                    {periodData.bars.map((bar, barIdx) => {
                      const barPx = Math.max(6, Math.round((bar.pct / 100) * 80));
                      return (
                        <div
                          key={bar.label}
                          className="flex min-w-0 flex-col items-center gap-1.5 [&>span]:w-full"
                        >
                          <ToneTooltip
                            content={`${bar.label} · ¥${bar.value.toLocaleString("en-US")}`}
                          >
                            <div className="flex h-[80px] w-full cursor-pointer items-end">
                              <ToneAnimatedBar heightPx={barPx} delay={0.14 + barIdx * 0.04} />
                            </div>
                          </ToneTooltip>
                          <span
                            style={{ fontSize: "var(--tone-text-xs)" }}
                            className="tone-tabular font-medium text-[var(--tone-ink-faint)]"
                          >
                            {bar.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </ToneCardContent>
              </ToneCard>
            </ToneRevealItem>

            {/* Card B */}
            <ToneRevealItem delay={0.14} className="flex flex-col">
              <ToneCard className="flex flex-1 flex-col">
                <ToneCardHeader className="items-center pb-3">
                  <ToneCardTitle>{isZh ? "运行配置" : "Controls"}</ToneCardTitle>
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
                        checked={autoMerge}
                        onCheckedChange={(v) => {
                          setAutoMerge(v);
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
                        label={isZh ? "自动部署" : "Auto deploy"}
                      />
                      <ToneBadge variant="plain" tone={autoMerge ? "success" : "neutral"} dot>
                        {autoMerge ? "ON" : "OFF"}
                      </ToneBadge>
                    </div>

                    <ToneCheckbox
                      checked={preCheck}
                      onCheckedChange={(v) => setPreCheck(v === true)}
                      label={isZh ? "发布前校验" : "Pre-deploy checks"}
                    />

                    <ToneSlider
                      value={rateLimit}
                      onValueChange={setRateLimit}
                      min={10}
                      max={100}
                      step={2}
                      label={isZh ? "并发上限" : "Concurrency"}
                      formatValue={(v) => `${v}%`}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
                    <ToneCopyButton
                      value={CLI_INSTALL_CMD}
                      label={isZh ? "复制命令" : "Copy CLI"}
                      copiedLabel={isZh ? "已复制" : "Copied"}
                      variant="outline"
                      size="sm"
                      onCopied={() =>
                        toast({
                          title: isZh ? "已复制安装命令" : "Command copied",
                          tone: "success",
                        })
                      }
                    />
                    <span
                      style={{ fontSize: "var(--tone-text-xs)" }}
                      className="tone-tabular text-[var(--tone-ink-faint)]"
                    >
                      HKG · SIN
                    </span>
                  </div>
                </ToneCardContent>
              </ToneCard>
            </ToneRevealItem>

            {/* Card C */}
            <ToneRevealItem delay={0.2} className="flex flex-col">
              <ToneCard className="flex flex-1 flex-col">
                <ToneCardHeader className="items-center pb-3">
                  <ToneCardTitle>{isZh ? "浮层与通知" : "Overlays"}</ToneCardTitle>
                  {toastCount > 0 && (
                    <ToneBadge tone="secondary" className="tone-tabular">
                      {toastCount}
                    </ToneBadge>
                  )}
                </ToneCardHeader>

                <ToneCardContent className="flex flex-1 flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <ToneButton
                      variant="primary"
                      size="md"
                      className="w-full justify-between"
                      onClick={fireStackedToasts}
                    >
                      <span className="inline-flex items-center gap-2">
                        <ToneIconBell size={14} />
                        <span>{isZh ? "发送通知" : "Send Toasts"}</span>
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
                        <span>{isZh ? "弹窗" : "Dialog"}</span>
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
                        <span>{isZh ? "抽屉" : "Sheet"}</span>
                      </span>
                      <ToneKbd>S</ToneKbd>
                    </ToneButton>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
                    <span
                      style={{ fontSize: "var(--tone-text-xs)" }}
                      className="text-[var(--tone-ink-muted)]"
                    >
                      {isZh ? "快捷键" : "Shortcuts"}
                    </span>
                    <div className="flex items-center gap-1">
                      <ToneKbd>T</ToneKbd>
                      <ToneKbd>D</ToneKbd>
                      <ToneKbd>S</ToneKbd>
                    </div>
                  </div>
                </ToneCardContent>
              </ToneCard>
            </ToneRevealItem>
          </div>
        </ToneEditorialSection>

        {/* 02 · Focused Product Scenes */}
        <ToneEditorialSection
          ref={scenesRef}
          locale={locale}
          index={2}
          title={isZh ? "产品切片" : "Scenes"}
          headerAction={
            <ToneTabs<SceneTab>
              variant="segmented"
              size="sm"
              value={sceneTab}
              onChange={setSceneTab}
              ariaLabel={isZh ? "产品场景切换" : "Product scenes"}
              items={[
                {
                  value: "dashboard",
                  label: isZh ? "仪表盘" : "Dashboard",
                  icon: <ToneIcon icon={LayoutDashboard} size="xs" />,
                },
                {
                  value: "ai",
                  label: isZh ? "AI 协作" : "AI",
                  icon: <ToneIconSparkles size={13} />,
                },
                {
                  value: "table",
                  label: isZh ? "表格" : "Table",
                  icon: <ToneIcon icon={Table2} size="xs" />,
                },
              ]}
            />
          }
        >
          <ToneTransitionPanel activeKey={sceneTab}>
            {/* Scene Slice 1: Admin Dashboard */}
            {sceneTab === "dashboard" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {[
                    {
                      id: "rev",
                      label: isZh ? "月度收入" : "Monthly Revenue",
                      value: 184650,
                      prefix: "¥",
                      delta: "+22.8%",
                      icon: <ToneIcon icon={CreditCard} size="sm" />,
                      spark: [118, 129, 124, 146, 152, 168, 174, 185],
                      colorVar: "var(--tone-chart-1)",
                    },
                    {
                      id: "ws",
                      label: isZh ? "活跃工作区" : "Active Workspaces",
                      value: 1284,
                      delta: "+12.6%",
                      icon: <ToneIcon icon={Users} size="sm" />,
                      spark: [920, 960, 1015, 1040, 1110, 1175, 1220, 1284],
                      colorVar: "var(--tone-chart-4)",
                    },
                    {
                      id: "p95",
                      label: isZh ? "接口 P95" : "API P95",
                      value: 38,
                      suffix: "ms",
                      delta: "−11ms",
                      icon: <ToneIcon icon={Activity} size="sm" />,
                      spark: [64, 58, 55, 49, 46, 44, 41, 38],
                      colorVar: "var(--tone-chart-2)",
                    },
                  ].map((item) => (
                    <ToneCard key={item.id} style={{ padding: "var(--tone-card-p)" }}>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="truncate font-medium text-[var(--tone-ink-muted)]"
                        >
                          {item.label}
                        </span>
                        <span className="shrink-0 text-[var(--tone-ink-faint)]">{item.icon}</span>
                      </div>
                      <div className="mt-2.5 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <div
                            style={{
                              fontFamily: "var(--tone-font-sans)",
                              fontSize: "var(--tone-text-2xl)",
                            }}
                            className="tone-tabular leading-tight font-bold tracking-[-0.025em] text-[var(--tone-ink)]"
                          >
                            <ToneRollingNumber
                              value={item.value}
                              prefix={item.prefix}
                              suffix={item.suffix}
                            />
                          </div>
                          <span
                            style={{ fontSize: "var(--tone-text-xs)" }}
                            className="tone-tabular mt-1 inline-block font-medium text-[var(--tone-success-ink)]"
                          >
                            {item.delta}
                          </span>
                        </div>
                        <ToneSparkline
                          data={item.spark}
                          width={78}
                          height={28}
                          colorVar={item.colorVar}
                          variant="area"
                          ariaLabel={item.label}
                          className="shrink-0"
                        />
                      </div>
                    </ToneCard>
                  ))}
                </div>

                <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                  {[
                    { name: "林知夏", role: "Enterprise", time: "2m", amount: "+¥24,800" },
                    { name: "周明远", role: "Team Pro", time: "18m", amount: "+¥12,400" },
                    { name: "苏清禾", role: "Cloud Edge", time: "44m", amount: "+¥8,900" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      style={{
                        paddingBlock: "var(--tone-row-py)",
                        paddingInline: "var(--tone-card-p)",
                      }}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <ToneAvatar name={item.name} size="sm" status="online" />
                        <div className="min-w-0">
                          <div
                            style={{ fontSize: "var(--tone-text-base)" }}
                            className="truncate font-medium text-[var(--tone-ink)]"
                          >
                            {item.name}
                          </div>
                          <div
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular text-[var(--tone-ink-muted)]"
                          >
                            {item.role} · {item.time}
                          </div>
                        </div>
                      </div>
                      <span
                        style={{ fontSize: "var(--tone-text-base)" }}
                        className="tone-tabular shrink-0 font-semibold text-[var(--tone-ink)]"
                      >
                        {item.amount}
                      </span>
                    </div>
                  ))}
                </ToneCard>
              </div>
            )}

            {/* Scene Slice 2: AI Workbench */}
            {sceneTab === "ai" && (
              <ToneCard style={{ padding: "var(--tone-card-p)" }} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ToneIcon
                      icon={Terminal}
                      size="sm"
                      className="text-[var(--tone-ink-muted)]"
                    />
                    <span style={{ fontSize: "var(--tone-text-base)" }} className="font-semibold">
                      {isZh ? "边缘冷启动排查会话" : "Edge Cold-Start Investigation"}
                    </span>
                  </div>
                  <ToneBadge tone="ai" dot>
                    Claude 3.7
                  </ToneBadge>
                </div>

                <ToneToolTrace
                  steps={traceSteps}
                  title={isZh ? "已完成 3 步诊断 · 85ms" : "3 diagnostic steps · 85ms"}
                  defaultOpen
                />

                <ToneApprovalCard
                  title={isZh ? "合并连接池补丁并发布 v2.8.1" : "Merge pool patch & ship v2.8.1"}
                  scope={["worker/pool.ts", "db/wal.sql", "26/26 tests"]}
                  status={approvalStatus}
                  locale={locale}
                  onApprove={() => {
                    setApprovalStatus("approved");
                    toast({
                      title: isZh ? "已批准合并发布" : "Release approved",
                      tone: "success",
                    });
                  }}
                  onReject={() => {
                    setApprovalStatus("rejected");
                    toast({
                      title: isZh ? "已退回修改" : "Changes requested",
                      tone: "warning",
                    });
                  }}
                />
              </ToneCard>
            )}

            {/* Scene Slice 3: Data Table */}
            {sceneTab === "table" && (
              <ToneDataTable<MiniDeployRow>
                data={MINI_DEPLOYS}
                columns={miniColumns}
                getRowId={(r) => r.id}
                searchKeys={["id", "service", "version"]}
                searchPlaceholder={isZh ? "搜索服务..." : "Filter services..."}
                facets={miniFacets}
                mobileView="cards"
                pageSize={5}
                locale={locale}
                onRowClick={(row) =>
                  toast({
                    title: `${row.id} · ${row.service} · ${row.latencyMs}ms`,
                    tone: row.status === "failed" ? "destructive" : "neutral",
                  })
                }
              />
            )}
          </ToneTransitionPanel>
        </ToneEditorialSection>

        {/* 03 · Canonical Install */}
        <ToneEditorialSection
          ref={cliRef}
          locale={locale}
          index={3}
          title={isZh ? "接入" : "Install"}
        >
          <ToneCard
            style={{ padding: "var(--tone-card-p)" }}
            className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex items-center gap-2">
              <ToneIconTerminal size={15} className="text-[var(--tone-ink-muted)]" />
              <span style={{ fontSize: "var(--tone-text-base)" }} className="font-medium">
                shadcn CLI
              </span>
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <code
                style={{
                  fontFamily: "var(--tone-font-mono)",
                  fontSize: "var(--tone-text-sm)",
                  height: "var(--tone-control-h)",
                }}
                className="tone-no-scrollbar flex min-w-0 flex-1 items-center overflow-x-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 font-mono whitespace-nowrap text-[var(--tone-ink)] lg:max-w-[520px] lg:flex-none"
              >
                {CLI_INSTALL_CMD}
              </code>
              <ToneCopyButton
                value={CLI_INSTALL_CMD}
                label={isZh ? "复制" : "Copy"}
                copiedLabel={isZh ? "已复制" : "Copied"}
                variant="primary"
                size="sm"
                onCopied={() =>
                  toast({
                    title: isZh ? "已复制" : "Copied",
                    tone: "success",
                  })
                }
              />
            </div>
          </ToneCard>
        </ToneEditorialSection>
      </main>

      {/* Minimal Architectural Footer */}
      <footer className="border-t border-[var(--tone-border)] bg-[var(--tone-bg)]">
        <div
          style={{
            maxWidth: "var(--tone-container-editorial)",
            fontSize: "var(--tone-text-sm)",
          }}
          className="mx-auto flex w-full flex-wrap items-center justify-between gap-2 px-5 py-6 text-[var(--tone-ink-faint)] sm:px-8"
        >
          <span>Tone UI</span>
          <span style={{ fontFamily: "var(--tone-font-mono)" }}>MIT</span>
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
        <div
          style={{ fontSize: "var(--tone-text-base)" }}
          className="space-y-2 text-[var(--tone-ink-secondary)]"
        >
          <div className="flex items-center justify-between">
            <span>{isZh ? "单元测试" : "Unit tests"}</span>
            <ToneBadge tone="success" dot>
              26 / 26
            </ToneBadge>
          </div>
          <div className="flex items-center justify-between">
            <span>{isZh ? "对比度校验" : "Contrast check"}</span>
            <ToneBadge tone="success" dot>
              AAA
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
    <div className="min-h-dvh w-full">
      <ToneLocaleProvider locale={locale}>
        <ToneMotionRoot>
          <ToneTooltipProvider>
            <ToneToaster position="bottom-right">
              <ToneSceneReveal className="min-h-dvh">
                <LandingContent locale={locale} />
              </ToneSceneReveal>
            </ToneToaster>
          </ToneTooltipProvider>
        </ToneMotionRoot>
      </ToneLocaleProvider>
    </div>
  );
}
