import {
  Archive,
  Bell,
  Compass,
  Home,
  LayoutDashboard,
  MessageSquare,
  MoreHorizontal,
  Pin,
  Search,
  Share2,
  Trash2,
  User,
} from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import {
  type ToneAgentPlanStep,
  type ToneAgentTreeNode,
  type ToneCitationSource,
  type ToneDateRange,
  type ToneDiffHunk,
  type ToneFilterFieldDef,
  type ToneFilterRule,
  type ToneHeatmapCell,
  type ToneSavedView,
  ToneActionSheet,
  ToneAgentPlanCard,
  ToneAgentTree,
  ToneBottomTabBar,
  ToneCitationChip,
  ToneDateRangePicker,
  ToneDesktopTitlebar,
  ToneDiffViewer,
  ToneDonutChart,
  ToneFilterBar,
  ToneFloatingDock,
  ToneHeatmapGrid,
  ToneLineAreaChart,
  ToneMobileHeader,
  TonePullRefresh,
  ToneReasoningPanel,
  ToneSourcesBar,
  ToneSparkline,
  ToneSplitPane,
  ToneStatusView,
  ToneSwipeRow,
  ToneTokenMeter,
} from "./extensions";
import {
  TONE_ANIMATED_ICONS,
  TONE_EASE_OUT,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  type ToneCommandItem,
  type ToneDataTableColumn,
  type ToneMentionChip,
  type ToneStatefulButtonStatus,
  type ToneToastItem,
  type ToneUploadFile,
  ToneMark,
  ToneAccordion,
  ToneAlert,
  ToneApprovalCard,
  ToneAvatar,
  ToneAvatarGroup,
  ToneBadge,
  ToneBreadcrumb,
  ToneButton,
  ToneChatMessage,
  ToneCheckbox,
  ToneCodeBlock,
  ToneCombobox,
  ToneCommandDialog,
  ToneConfirmDialog,
  ToneContextMenu,
  ToneCopyButton,
  ToneDataTable,
  ToneDatePicker,
  ToneDialog,
  ToneDrawer,
  ToneDropdownMenu,
  ToneEmptyState,
  ToneFileDropzone,
  ToneFloatingBar,
  ToneGlass,
  ToneGlassPill,
  ToneHoverCard,
  ToneIconSearch,
  ToneIconSettings,
  ToneInput,
  ToneKbd,
  ToneKpiCard,
  ToneMotionRoot,
  ToneOtpInput,
  TonePagination,
  TonePopover,
  TonePortalProvider,
  ToneProgress,
  TonePromptComposer,
  ToneRadioGroup,
  ToneRollingNumber,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSelect,
  ToneSheet,
  ToneSkeleton,
  ToneSlider,
  ToneStatefulButton,
  ToneStepper,
  ToneSwitch,
  ToneTabs,
  ToneTagInput,
  ToneTextarea,
  ToneTimeline,
  ToneToaster,
  ToneToolTrace,
  ToneTooltip,
  ToneTooltipProvider,
  ToneTreeView,
  toneToast,
  useToneToast,
  useReducedMotion,
} from "./primitives";

/* ==========================================================================
 * Tone UI — Curated Single-Standard Component Gallery (showcase.tsx)
 * 6 Minimal Sections · Pure Neutral Content Plane + Floating Liquid Glass
 * ========================================================================== */

type SectionId = "foundations" | "forms" | "overlays" | "data" | "ai" | "omni";

interface SectionDef {
  id: SectionId;
  labelZh: string;
  labelEn: string;
}

const SECTIONS: ReadonlyArray<SectionDef> = [
  { id: "foundations", labelZh: "基础", labelEn: "Foundations" },
  { id: "forms", labelZh: "表单", labelEn: "Forms" },
  { id: "overlays", labelZh: "浮层", labelEn: "Overlays" },
  { id: "data", labelZh: "数据", labelEn: "Data" },
  { id: "ai", labelZh: "AI", labelEn: "AI" },
  { id: "omni", labelZh: "全端", labelEn: "Cross-Platform" },
];

interface DeployRow {
  id: string;
  service: string;
  region: string;
  status: "healthy" | "degraded";
  p95Ms: number;
}

const TABLE_ROWS: ReadonlyArray<DeployRow> = [
  { id: "HKG-01", service: "edge-router", region: "香港", status: "healthy", p95Ms: 34 },
  { id: "SIN-02", service: "auth-gateway", region: "新加坡", status: "healthy", p95Ms: 39 },
  { id: "NRT-03", service: "media-proxy", region: "东京", status: "degraded", p95Ms: 84 },
  { id: "SJC-04", service: "sync-worker", region: "圣何塞", status: "healthy", p95Ms: 36 },
  { id: "FRA-05", service: "billing-api", region: "法兰克福", status: "healthy", p95Ms: 41 },
];

const CHART_MONTHS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];

function buildHeatmapData(): ToneHeatmapCell[] {
  const cells: ToneHeatmapCell[] = [];
  const now = new Date();
  for (let i = 16 * 7 - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const v = Math.max(0, Math.round(Math.sin(i * 0.42) * 3.5 + 4 + ((i * 5) % 4)));
    cells.push({ date: iso, count: v % 9 === 0 ? 0 : v });
  }
  return cells;
}

const HEATMAP_DATA = buildHeatmapData();

const DIFF_HUNKS: ReadonlyArray<ToneDiffHunk> = [
  {
    id: "h1",
    header: "@@ -18,4 +18,7 @@ export function openPool(path: string)",
    lines: [
      { kind: "context", oldLine: 18, newLine: 18, content: "export function openPool(path: string) {" },
      { kind: "del", oldLine: 19, content: '  return createPool(path, { max: 16 });' },
      { kind: "add", newLine: 19, content: "  return createWalPool(path, {" },
      { kind: "add", newLine: 20, content: "    writer: 1," },
      { kind: "add", newLine: 21, content: "    readers: 8," },
      { kind: "add", newLine: 22, content: "    busyTimeoutMs: 5000," },
      { kind: "add", newLine: 23, content: "  });" },
      { kind: "context", oldLine: 20, newLine: 24, content: "}" },
    ],
  },
];

const AGENT_TREE: ReadonlyArray<ToneAgentTreeNode> = [
  {
    id: "root",
    name: "release-coordinator",
    role: "orchestrator",
    status: "done",
    startMs: 0,
    durationMs: 1420,
    tokens: 14280,
    input: { release: "v2.8.1", regions: 12 },
    output: { p95Ms: 34, checks: "30/30" },
    children: [
      {
        id: "trace",
        name: "edge-profiler",
        role: "subagent",
        status: "done",
        startMs: 80,
        durationMs: 620,
        tokens: 5120,
        input: { sampleSize: 1200 },
        output: { bottleneck: "eager-route-compile" },
      },
      {
        id: "verify",
        name: "regression-suite",
        role: "tool",
        status: "done",
        startMs: 740,
        durationMs: 580,
        tokens: 3400,
        input: { suites: ["core", "worker", "cli"] },
        output: { passed: 30, failed: 0 },
      },
    ],
  },
];

const CODE_SAMPLE = `import { ToneGlass, ToneButton } from "./primitives";

export function FloatingBar() {
  return (
    <ToneGlass rounded="pill" interactive className="flex items-center gap-2 px-3 py-1.5">
      <ToneButton variant="primary" size="sm">发布</ToneButton>
      <ToneButton variant="glass" size="sm">预览</ToneButton>
    </ToneGlass>
  );
}`;

function Exhibit({
  title,
  action,
  className = "",
  children,
}: {
  title: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <h2
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="font-medium tracking-[-0.01em] text-[var(--tone-ink-muted)]"
        >
          {title}
        </h2>
        {action}
      </div>
      <div className="tone-card p-5 sm:p-6">{children}</div>
    </section>
  );
}

function ToneShowcaseInner({
  locale = "zh",
  showHeader = true,
}: {
  locale?: "zh" | "en";
  showHeader?: boolean;
}) {
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const { toast } = useToneToast();
  const navId = React.useId();

  const [section, setSection] = React.useState<SectionId>("foundations");

  // Foundations state
  const [btnStatus, setBtnStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const [segVal, setSegVal] = React.useState("overview");
  const [glassSegVal, setGlassSegVal] = React.useState("all");
  const [sw1, setSw1] = React.useState(true);
  const [sw2, setSw2] = React.useState(false);
  const [chk1, setChk1] = React.useState(true);
  const [radioVal, setRadioVal] = React.useState("pro");
  const [sliderVal, setSliderVal] = React.useState(64);
  const [rollVal, setRollVal] = React.useState(12840);

  // Forms state
  const [textVal, setTextVal] = React.useState("edge-gateway");
  const [pwVal, setPwVal] = React.useState("dh_live_98241");
  const [areaVal, setAreaVal] = React.useState(
    isZh ? "香港与新加坡节点已切换至单写者 WAL 连接池。" : "HKG and SIN nodes switched to single-writer WAL pools."
  );
  const [selectVal, setSelectVal] = React.useState("hkg");
  const [comboVal, setComboVal] = React.useState<string[]>(["hkg", "sin"]);
  const [dateVal, setDateVal] = React.useState("2026-12-03");
  const [dateRange, setDateRange] = React.useState<ToneDateRange>({
    from: "2026-12-01",
    to: "2026-12-07",
  });
  const [otpVal, setOtpVal] = React.useState("4829");
  const [tags, setTags] = React.useState<string[]>(["edge", "prod", "wal"]);
  const [files, setFiles] = React.useState<ToneUploadFile[]>([
    { id: "f1", name: "release-v2.8.1.tar.gz", size: "4.8 MB", progress: 100 },
  ]);

  // Overlays state
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [cmdSource, setCmdSource] = React.useState<"keyboard" | "pointer">("pointer");
  const [floatBarOpen, setFloatBarOpen] = React.useState(true);
  const [tabVal, setTabVal] = React.useState("general");
  const [stepIdx, setStepIdx] = React.useState(1);
  const [pageIdx, setPageIdx] = React.useState(1);

  // Data state
  const [filterRules, setFilterRules] = React.useState<ToneFilterRule[]>([
    { id: "r1", fieldId: "status", operator: "is", value: "healthy" },
  ]);
  const [savedViews] = React.useState<ToneSavedView[]>([
    { id: "v1", label: isZh ? "核心节点" : "Core", rules: [{ id: "r1", fieldId: "status", operator: "is", value: "healthy" }] },
  ]);

  // AI state
  const [promptVal, setPromptVal] = React.useState("");
  const [promptModel, setPromptModel] = React.useState("tone-r2");
  const [mentions, setMentions] = React.useState<ToneMentionChip[]>([
    { id: "m1", label: "@sqlite-wal.ts", kind: "file" },
    { id: "m2", label: "/deploy", kind: "command" },
  ]);
  const [approvalStatus, setApprovalStatus] = React.useState<"pending" | "approved" | "rejected">("pending");
  const [diffHunks, setDiffHunks] = React.useState<ToneDiffHunk[]>(() => DIFF_HUNKS.map((h) => ({ ...h })));
  const [planSteps, setPlanSteps] = React.useState<ToneAgentPlanStep[]>([
    { id: "p1", title: isZh ? "校验边缘路由配置" : "Validate edge routes", status: "done" },
    { id: "p2", title: isZh ? "执行连接池回归测试" : "Run pool regression tests", status: "in_progress", detail: "26/30" },
    { id: "p3", title: isZh ? "灰度切流至 100%" : "Promote canary to 100%", status: "pending" },
  ]);

  // Omni / Cross-Platform state
  const glassStageRef = React.useRef<HTMLDivElement | null>(null);
  const [dockTab, setDockTab] = React.useState("home");
  const [dockSearch, setDockSearch] = React.useState("");
  const [phoneTab, setPhoneTab] = React.useState("home");
  const [actionSheetOpen, setActionSheetOpen] = React.useState(false);
  const [swipeItems, setSwipeItems] = React.useState([
    { id: "s1", title: isZh ? "HKG 边缘节点发布完成" : "HKG edge deploy finished", time: "09:42", pinned: true },
    { id: "s2", title: isZh ? "TLS 证书自动续期成功" : "TLS certificate renewed", time: "08:15", pinned: false },
    { id: "s3", title: isZh ? "NRT 延迟恢复至 38ms" : "NRT latency recovered to 38ms", time: "昨天", pinned: false },
  ]);

  // Global ⌘K shortcut
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdSource("keyboard");
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const commandItems: ToneCommandItem[] = React.useMemo(
    () => [
      ...SECTIONS.map((s) => ({
        id: `sec-${s.id}`,
        group: isZh ? "板块" : "Sections",
        label: isZh ? s.labelZh : s.labelEn,
        onSelect: () => setSection(s.id),
      })),
      {
        id: "act-dialog",
        group: isZh ? "操作" : "Actions",
        label: isZh ? "弹窗" : "Dialog",
        onSelect: () => setDialogOpen(true),
      },
      {
        id: "act-sheet",
        group: isZh ? "操作" : "Actions",
        label: isZh ? "抽屉" : "Sheet",
        onSelect: () => setSheetOpen(true),
      },
      {
        id: "act-toast",
        group: isZh ? "操作" : "Actions",
        label: isZh ? "发送通知" : "Show Toast",
        onSelect: () => toast({ title: isZh ? "配置已保存" : "Saved", tone: "success" }),
      },
    ],
    [isZh, toast]
  );

  const tableColumns: ReadonlyArray<ToneDataTableColumn<DeployRow>> = React.useMemo(
    () => [
      {
        id: "id",
        header: "ID",
        sortable: true,
        sortValue: (r) => r.id,
        cell: (r) => (
          <span style={{ fontFamily: "var(--tone-font-mono)" }} className="text-[var(--tone-ink-muted)]">
            {r.id}
          </span>
        ),
      },
      {
        id: "service",
        header: isZh ? "服务" : "Service",
        sortable: true,
        sortValue: (r) => r.service,
        cell: (r) => <span className="font-medium text-[var(--tone-ink)]">{r.service}</span>,
      },
      {
        id: "region",
        header: isZh ? "区域" : "Region",
        cell: (r) => <span>{r.region}</span>,
      },
      {
        id: "status",
        header: isZh ? "状态" : "Status",
        cell: (r) => (
          <ToneBadge variant="plain" tone={r.status === "healthy" ? "success" : "warning"} dot>
            {r.status === "healthy" ? (isZh ? "正常" : "Healthy") : isZh ? "波动" : "Degraded"}
          </ToneBadge>
        ),
      },
      {
        id: "p95",
        header: "P95",
        sortable: true,
        sortValue: (r) => r.p95Ms,
        align: "right",
        cell: (r) => <span className="tone-tabular text-[var(--tone-ink)]">{r.p95Ms} ms</span>,
      },
    ],
    [isZh]
  );

  const filterFields: ReadonlyArray<ToneFilterFieldDef> = React.useMemo(
    () => [
      {
        id: "status",
        label: isZh ? "状态" : "Status",
        type: "select",
        options: [
          { value: "healthy", label: isZh ? "正常" : "Healthy" },
          { value: "degraded", label: isZh ? "波动" : "Degraded" },
        ],
      },
      {
        id: "region",
        label: isZh ? "区域" : "Region",
        type: "select",
        options: [
          { value: "香港", label: isZh ? "香港" : "HKG" },
          { value: "新加坡", label: isZh ? "新加坡" : "SIN" },
          { value: "东京", label: isZh ? "东京" : "NRT" },
        ],
      },
    ],
    [isZh]
  );

  const citationSources: ReadonlyArray<ToneCitationSource> = React.useMemo(
    () => [
      {
        id: "c1",
        index: 1,
        title: "src/pool/sqlite-wal.ts",
        domain: "edge-worker",
        excerpt: isZh
          ? "单写者租约与 8 路只读连接池配置，消除高并发写锁冲突。"
          : "Single-writer lease with 8-reader pool eliminates write contention.",
        confidence: 0.98,
        publishedAt: "v2.8",
      },
      {
        id: "c2",
        index: 2,
        title: "bench/coldstart.md",
        domain: "metrics",
        excerpt: isZh
          ? "12 区域冷启动 P99 由 218ms 降至 34ms。"
          : "12-region cold-start P99 reduced from 218ms to 34ms.",
        confidence: 0.96,
        publishedAt: "2026-12",
      },
    ],
    [isZh]
  );

  const fireToast = (tone: ToneToastItem["tone"]) => {
    if (tone === "success") {
      toast({ title: isZh ? "已保存更改" : "Changes saved", tone: "success" });
    } else if (tone === "destructive") {
      toast({
        title: isZh ? "已移除记录" : "Record removed",
        tone: "destructive",
        action: { label: isZh ? "撤销" : "Undo", onClick: () => {} },
      });
    } else {
      toast({ title: isZh ? "节点同步完成" : "Nodes synced", tone: "info" });
    }
  };

  const triggerStateful = () => {
    if (btnStatus !== "idle") return;
    setBtnStatus("loading");
    window.setTimeout(() => {
      setBtnStatus("success");
      window.setTimeout(() => setBtnStatus("idle"), 1200);
    }, 650);
  };

  const renderSection = () => {
    if (section === "foundations") {
      const swatches = [
        { name: isZh ? "画布" : "Canvas", token: "var(--tone-bg)", hex: "#FFFFFF / #09090B" },
        { name: isZh ? "文字" : "Ink", token: "var(--tone-ink)", hex: "#09090B / #FAFAFA" },
        { name: isZh ? "边框" : "Border", token: "var(--tone-border)", hex: "#E4E4E7 / 10%" },
        { name: isZh ? "强调" : "Accent", token: "var(--tone-accent)", hex: "#0B7FFF / #4099FF" },
        { name: isZh ? "成功" : "Success", token: "var(--tone-success)", hex: "#16A34A / #34D399" },
        { name: isZh ? "危险" : "Danger", token: "var(--tone-danger-solid)", hex: "#DC2626" },
      ];

      return (
        <div className="space-y-10">
          <Exhibit title={isZh ? "色彩" : "Color"}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {swatches.map((s) => (
                <div key={s.name} className="space-y-2">
                  <div
                    style={{ backgroundColor: s.token }}
                    className="h-12 w-full rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]"
                  />
                  <div className="space-y-0.5">
                    <div style={{ fontSize: "var(--tone-text-sm)" }} className="font-medium text-[var(--tone-ink)]">
                      {s.name}
                    </div>
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                      className="text-[var(--tone-ink-faint)]"
                    >
                      {s.hex}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "按钮" : "Buttons"}>
            <div className="flex flex-wrap items-center gap-2.5">
              <ToneButton variant="primary" onClick={() => fireToast("success")}>
                {isZh ? "主按钮" : "Primary"}
              </ToneButton>
              <ToneButton variant="glass" onClick={() => fireToast("info")}>
                {isZh ? "液态玻璃" : "Glass"}
              </ToneButton>
              <ToneButton variant="outline">{isZh ? "描边" : "Outline"}</ToneButton>
              <ToneButton variant="secondary">{isZh ? "次要" : "Secondary"}</ToneButton>
              <ToneButton variant="ghost">{isZh ? "幽灵" : "Ghost"}</ToneButton>
              <ToneButton variant="destructive" onClick={() => setConfirmOpen(true)}>
                {isZh ? "删除" : "Delete"}
              </ToneButton>
              <ToneStatefulButton
                status={btnStatus}
                onClick={triggerStateful}
                idleLabel={isZh ? "发布" : "Deploy"}
                loadingLabel={isZh ? "发布中" : "Deploying"}
                successLabel={isZh ? "已完成" : "Done"}
              />
              <ToneCopyButton
                value="npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/all.json"
                label={isZh ? "复制" : "Copy"}
                copiedLabel={isZh ? "已复制" : "Copied"}
                variant="outline"
                size="md"
              />
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "分段与开关" : "Controls"}>
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <ToneSegmentedControl
                  size="sm"
                  value={segVal}
                  onChange={setSegVal}
                  options={[
                    { value: "overview", label: isZh ? "概览" : "Overview" },
                    { value: "nodes", label: isZh ? "节点" : "Nodes" },
                    { value: "logs", label: isZh ? "日志" : "Logs" },
                  ]}
                />
                <ToneSegmentedControl
                  surface="glass"
                  size="sm"
                  value={glassSegVal}
                  onChange={setGlassSegVal}
                  options={[
                    { value: "all", label: isZh ? "全部" : "All" },
                    { value: "active", label: isZh ? "运行中" : "Active" },
                    { value: "archived", label: isZh ? "归档" : "Archived" },
                  ]}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex flex-col items-start gap-3.5">
                  <ToneSwitch checked={sw1} onCheckedChange={setSw1} label={isZh ? "自动部署" : "Auto deploy"} />
                  <ToneSwitch checked={sw2} onCheckedChange={setSw2} label={isZh ? "仅内网访问" : "Private only"} />
                  <ToneCheckbox checked={chk1} onCheckedChange={(v) => setChk1(v === true)} label={isZh ? "发布前执行校验" : "Pre-deploy check"} />
                  <div className="w-full pt-1">
                    <ToneSlider
                      value={sliderVal}
                      onValueChange={setSliderVal}
                      min={0}
                      max={100}
                      label={isZh ? "流量权重" : "Weight"}
                      formatValue={(v) => `${v}%`}
                    />
                  </div>
                </div>
                <ToneRadioGroup
                  variant="cards"
                  value={radioVal}
                  onValueChange={setRadioVal}
                  options={[
                    { value: "starter", label: isZh ? "标准版" : "Standard" },
                    { value: "pro", label: isZh ? "专业版" : "Pro" },
                    { value: "enterprise", label: isZh ? "企业版" : "Enterprise" },
                  ]}
                />
              </div>
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "头像" : "Avatars"}>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-3.5">
                <ToneAvatar name="沈清音" size="xl" status="online" />
                <ToneAvatar name="林知夏" size="lg" status="away" />
                <ToneAvatar name="陆沉" size="md" status="busy" />
                <ToneAvatar name="周明远" size="sm" />
                <ToneAvatar name="Alex Chen" size="xs" />
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-2">
                  <ToneAvatar name="沈清音" size="md" showInitials={false} />
                  <ToneAvatar name="陆沉" size="md" showInitials={false} />
                  <ToneAvatar name="许清" size="md" showInitials={false} />
                  <ToneAvatar name="Tone UI" size="md" showInitials={false} />
                </div>
                <ToneAvatarGroup
                  size="md"
                  max={4}
                  items={[
                    { name: "沈清音" },
                    { name: "林知夏" },
                    { name: "周明远" },
                    { name: "陆沉" },
                    { name: "许清" },
                    { name: "Alex Chen" },
                    { name: "Tone UI" },
                  ]}
                />
              </div>
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "状态与数字" : "Status & Figures"}>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <ToneBadge variant="plain" tone="success" dot>{isZh ? "正常" : "Healthy"}</ToneBadge>
                <ToneBadge variant="plain" tone="warning" dot>{isZh ? "告警" : "Warning"}</ToneBadge>
                <ToneBadge variant="plain" tone="destructive" dot>{isZh ? "中断" : "Down"}</ToneBadge>
                <ToneBadge variant="plain" tone="info" dot>{isZh ? "同步中" : "Syncing"}</ToneBadge>
                <ToneBadge variant="plain" tone="ai" dot>Agent</ToneBadge>
              </div>
              <div className="flex items-center gap-2">
                <span
                  style={{ fontSize: "var(--tone-text-2xl)" }}
                  className="tone-tabular font-semibold tracking-[-0.03em] text-[var(--tone-ink)]"
                >
                  <ToneRollingNumber value={rollVal} />
                </span>
                <ToneButton variant="outline" size="sm" onClick={() => setRollVal((n) => n + 1420)}>
                  +1,420
                </ToneButton>
              </div>
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "动态图标" : "Animated Icons"}>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
              {TONE_ANIMATED_ICONS.map(({ name, component: IconComp }) => (
                <div
                  key={name}
                  className="tone-hover-card flex flex-col items-center justify-center gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] py-3.5 text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                >
                  <IconComp size={18} />
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                    className="max-w-full truncate px-1 text-[var(--tone-ink-faint)]"
                  >
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </Exhibit>
        </div>
      );
    }

    if (section === "forms") {
      return (
        <div className="space-y-10">
          <Exhibit title={isZh ? "输入" : "Inputs"}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ToneInput
                value={textVal}
                onChange={(e) => setTextVal(e.target.value)}
                leadingIcon={<ToneIconSearch size={14} active={textVal.length > 0} />}
                clearable
                onClear={() => setTextVal("")}
                placeholder={isZh ? "服务名称" : "Service name"}
              />
              <ToneInput
                type="password"
                value={pwVal}
                onChange={(e) => setPwVal(e.target.value)}
                togglePassword
                placeholder="API Key"
              />
              <div className="sm:col-span-2">
                <ToneTextarea
                  value={areaVal}
                  onChange={(e) => setAreaVal(e.target.value)}
                  rows={3}
                  placeholder={isZh ? "备注" : "Notes"}
                />
              </div>
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "选择与日期" : "Select & Date"}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ToneSelect
                value={selectVal}
                onValueChange={setSelectVal}
                mobileTitle={isZh ? "节点区域" : "Region"}
                options={[
                  { value: "hkg", label: isZh ? "香港 · HKG" : "Hong Kong · HKG" },
                  { value: "sin", label: isZh ? "新加坡 · SIN" : "Singapore · SIN" },
                  { value: "nrt", label: isZh ? "东京 · NRT" : "Tokyo · NRT" },
                  { value: "sjc", label: isZh ? "圣何塞 · SJC" : "San Jose · SJC" },
                ]}
              />
              <ToneCombobox
                multiple
                value={comboVal}
                onChange={(v) => setComboVal(Array.isArray(v) ? v : [v])}
                placeholder={isZh ? "多选区域" : "Select regions"}
                options={[
                  { value: "hkg", label: "HKG" },
                  { value: "sin", label: "SIN" },
                  { value: "nrt", label: "NRT" },
                  { value: "sjc", label: "SJC" },
                  { value: "fra", label: "FRA" },
                ]}
              />
              <ToneDatePicker value={dateVal} onChange={setDateVal} locale={locale} />
              <ToneDateRangePicker value={dateRange} onChange={setDateRange} locale={locale} className="w-full" />
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "标签与验证码" : "Tags & OTP"}>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <ToneTagInput value={tags} onChange={setTags} locale={locale} />
              <div className="flex items-center">
                <ToneOtpInput length={6} value={otpVal} onChange={setOtpVal} />
              </div>
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "文件上传" : "File Upload"}>
            <ToneFileDropzone
              files={files}
              onFilesSelected={(incoming) => {
                const next: ToneUploadFile[] = incoming.map((f, i) => ({
                  id: `u-${Date.now()}-${i}`,
                  name: f.name,
                  size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
                  progress: 100,
                }));
                setFiles((prev) => [...prev, ...next]);
              }}
              onRemoveFile={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))}
              locale={locale}
            />
          </Exhibit>
        </div>
      );
    }

    if (section === "overlays") {
      return (
        <div className="space-y-10">
          <Exhibit title={isZh ? "弹窗与抽屉" : "Dialogs & Drawers"}>
            <div className="flex flex-wrap items-center gap-2.5">
              <ToneButton variant="primary" onClick={() => setDialogOpen(true)}>
                {isZh ? "弹窗" : "Dialog"}
              </ToneButton>
              <ToneButton variant="outline" onClick={() => setConfirmOpen(true)}>
                {isZh ? "二次确认" : "Confirm"}
              </ToneButton>
              <ToneButton variant="outline" onClick={() => setSheetOpen(true)}>
                {isZh ? "侧栏抽屉" : "Sheet"}
              </ToneButton>
              <ToneButton variant="outline" onClick={() => setDrawerOpen(true)}>
                {isZh ? "底部抽屉" : "Drawer"}
              </ToneButton>
              <ToneButton
                variant="glass"
                onClick={() => {
                  setCmdSource("pointer");
                  setCmdOpen(true);
                }}
              >
                <span>{isZh ? "指令" : "Command"}</span>
                <ToneKbd>⌘K</ToneKbd>
              </ToneButton>
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "菜单与浮窗" : "Menus & Popovers"}>
            <div className="flex flex-wrap items-center gap-2.5">
              <ToneDropdownMenu
                trigger={<ToneButton variant="outline">{isZh ? "下拉菜单" : "Dropdown"}</ToneButton>}
                items={[
                  { id: "d1", label: isZh ? "复制链接" : "Copy link", shortcut: "⌘C", onSelect: () => fireToast("info") },
                  { id: "d2", label: isZh ? "导出配置" : "Export", shortcut: "⌘E", onSelect: () => fireToast("success") },
                  { type: "separator" },
                  { id: "d3", label: isZh ? "删除" : "Delete", destructive: true, onSelect: () => fireToast("destructive") },
                ]}
              />

              <TonePopover
                trigger={<ToneButton variant="outline">{isZh ? "浮窗" : "Popover"}</ToneButton>}
              >
                <div className="space-y-2.5">
                  <div style={{ fontSize: "var(--tone-text-sm)" }} className="font-semibold text-[var(--tone-ink)]">
                    HKG-EDGE-01
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--tone-ink-muted)]">
                    <span>P95</span>
                    <span className="tone-tabular font-mono text-[var(--tone-ink)]">34 ms</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--tone-ink-muted)]">
                    <span>Uptime</span>
                    <span className="tone-tabular font-mono text-[var(--tone-success-ink)]">99.98%</span>
                  </div>
                </div>
              </TonePopover>

              <ToneHoverCard
                trigger={
                  <ToneButton variant="ghost">{isZh ? "悬停预览" : "Hover Card"}</ToneButton>
                }
              >
                <div className="flex items-center gap-3">
                  <ToneAvatar name="沈清音" size="md" status="online" />
                  <div className="min-w-0">
                    <div style={{ fontSize: "var(--tone-text-sm)" }} className="font-semibold text-[var(--tone-ink)]">
                      {isZh ? "沈清音" : "Tone UI"}
                    </div>
                    <div style={{ fontSize: "var(--tone-text-xs)" }} className="text-[var(--tone-ink-muted)]">
                      ToneNote · Maintainer
                    </div>
                  </div>
                </div>
              </ToneHoverCard>

              <ToneTooltip content={isZh ? "快速检索" : "Quick jump"} shortcut="⌘K">
                <ToneButton variant="ghost">{isZh ? "文字提示" : "Tooltip"}</ToneButton>
              </ToneTooltip>

              <ToneContextMenu
                items={[
                  { id: "c1", label: isZh ? "刷新" : "Refresh", onSelect: () => fireToast("info") },
                  { id: "c2", label: isZh ? "复制 ID" : "Copy ID", onSelect: () => fireToast("success") },
                  { type: "separator" },
                  { id: "c3", label: isZh ? "移除" : "Remove", destructive: true, onSelect: () => fireToast("destructive") },
                ]}
              >
                <div className="rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] px-3.5 py-2 text-xs text-[var(--tone-ink-muted)]">
                  {isZh ? "右键区域" : "Right-click area"}
                </div>
              </ToneContextMenu>
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "通知与悬浮条" : "Toasts & Floating Bar"}>
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <ToneButton variant="outline" size="sm" onClick={() => fireToast("success")}>
                  {isZh ? "成功" : "Success"}
                </ToneButton>
                <ToneButton variant="outline" size="sm" onClick={() => fireToast("info")}>
                  {isZh ? "提示" : "Info"}
                </ToneButton>
                <ToneButton variant="outline" size="sm" onClick={() => fireToast("destructive")}>
                  {isZh ? "撤销" : "Undo"}
                </ToneButton>
                <ToneButton
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    toneToast.promise(
                      new Promise<void>((res) => window.setTimeout(res, 900)),
                      {
                        loading: isZh ? "部署中..." : "Deploying...",
                        success: isZh ? "部署完成" : "Deployed",
                        error: isZh ? "部署失败" : "Failed",
                      }
                    );
                  }}
                >
                  Promise
                </ToneButton>
              </div>

              <ToneAlert tone="info" title={isZh ? "证书将于 14 天后自动续期" : "TLS certificate renews in 14 days"} />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <ToneFloatingBar
                  open={floatBarOpen}
                  count={3}
                  label={isZh ? "已选" : "selected"}
                  onClear={() => setFloatBarOpen(false)}
                >
                  <ToneButton variant="primary" size="sm" onClick={() => fireToast("success")}>
                    {isZh ? "发布" : "Ship"}
                  </ToneButton>
                  <ToneButton variant="ghost" size="sm" onClick={() => fireToast("info")}>
                    {isZh ? "归档" : "Archive"}
                  </ToneButton>
                </ToneFloatingBar>
                {!floatBarOpen && (
                  <ToneButton variant="outline" size="sm" onClick={() => setFloatBarOpen(true)}>
                    {isZh ? "显示悬浮条" : "Show bar"}
                  </ToneButton>
                )}
              </div>
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "导航与步骤" : "Navigation & Steps"}>
            <div className="space-y-6">
              <ToneTabs
                variant="underline"
                value={tabVal}
                onChange={setTabVal}
                items={[
                  { value: "general", label: isZh ? "常规" : "General" },
                  { value: "security", label: isZh ? "安全" : "Security" },
                  { value: "members", label: isZh ? "成员" : "Members" },
                ]}
              />
              <ToneStepper
                currentIndex={stepIdx}
                onStepClick={setStepIdx}
                steps={[
                  { id: "s1", label: isZh ? "构建" : "Build" },
                  { id: "s2", label: isZh ? "校验" : "Verify" },
                  { id: "s3", label: isZh ? "发布" : "Release" },
                ]}
              />
              <ToneAccordion
                items={[
                  {
                    id: "a1",
                    title: isZh ? "边缘缓存策略" : "Edge Cache Policy",
                    content: isZh
                      ? "静态资源默认 s-maxage=86400，动态配置走 ETag 304 协商。"
                      : "Static assets cache for 86400s; dynamic config uses ETag 304.",
                  },
                  {
                    id: "a2",
                    title: isZh ? "安全区与触控" : "Safe Area & Touch",
                    content: isZh
                      ? "所有移动端图标热区不小于 44×44px，底部悬浮栏自动避让安全区。"
                      : "Touch hit areas enforce 44x44px minimum with safe-area padding.",
                  },
                ]}
              />
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <ToneBreadcrumb
                  items={[
                    { label: "ToneNote" },
                    { label: "tone" },
                    { label: "v10" },
                  ]}
                />
                <TonePagination page={pageIdx} pageCount={6} onPageChange={setPageIdx} />
              </div>
            </div>
          </Exhibit>
        </div>
      );
    }

    if (section === "data") {
      return (
        <div className="space-y-10">
          <Exhibit title={isZh ? "指标" : "Metrics"}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <ToneKpiCard
                label={isZh ? "月度收入" : "Revenue"}
                value="¥184,650"
                delta="+22.8%"
                deltaTone="success"
                icon={
                  <ToneSparkline
                    data={[112, 128, 121, 146, 158, 172, 185]}
                    width={64}
                    height={22}
                    colorVar="var(--tone-chart-1)"
                    variant="area"
                  />
                }
              />
              <ToneKpiCard
                label={isZh ? "活跃工作区" : "Workspaces"}
                value="1,284"
                delta="+12.6%"
                deltaTone="success"
                icon={
                  <ToneSparkline
                    data={[920, 960, 1020, 1080, 1150, 1210, 1284]}
                    width={64}
                    height={22}
                    colorVar="var(--tone-chart-4)"
                    variant="area"
                  />
                }
              />
              <ToneKpiCard
                label={isZh ? "接口 P95" : "API P95"}
                value="34 ms"
                delta="-11 ms"
                deltaTone="success"
                icon={
                  <ToneSparkline
                    data={[58, 52, 48, 44, 40, 36, 34]}
                    width={64}
                    height={22}
                    colorVar="var(--tone-chart-2)"
                    variant="area"
                  />
                }
              />
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "图表" : "Charts"}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ToneLineAreaChart
                  labels={CHART_MONTHS}
                  height={220}
                  series={[
                    {
                      id: "req",
                      label: isZh ? "请求量" : "Requests",
                      data: [42, 48, 51, 58, 63, 72, 69, 81, 88, 94, 102, 118],
                      colorVar: "var(--tone-chart-1)",
                      area: true,
                    },
                    {
                      id: "hit",
                      label: isZh ? "缓存命中" : "Cache Hit",
                      data: [31, 36, 39, 45, 50, 58, 57, 67, 74, 80, 88, 101],
                      colorVar: "var(--tone-chart-4)",
                    },
                  ]}
                />
              </div>
              <div className="flex items-center justify-center lg:col-span-4">
                <ToneDonutChart
                  size={168}
                  centerValue="99.97%"
                  centerLabel="SLA"
                  segments={[
                    { id: "hkg", label: "HKG", value: 44, colorVar: "var(--tone-chart-1)" },
                    { id: "sin", label: "SIN", value: 28, colorVar: "var(--tone-chart-4)" },
                    { id: "sjc", label: "SJC", value: 18, colorVar: "var(--tone-chart-2)" },
                    { id: "fra", label: "FRA", value: 10, colorVar: "var(--tone-chart-3)" },
                  ]}
                />
              </div>
            </div>
            <div className="mt-8 border-t border-[var(--tone-border-subtle)] pt-6">
              <ToneHeatmapGrid data={HEATMAP_DATA} locale={locale} />
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "表格与筛选" : "Table & Filters"}>
            <div className="space-y-4">
              <ToneFilterBar
                fields={filterFields}
                rules={filterRules}
                onChange={setFilterRules}
                savedViews={savedViews}
                locale={locale}
              />
              <ToneDataTable
                data={TABLE_ROWS}
                columns={tableColumns}
                getRowId={(r) => r.id}
                selectable
                searchKeys={["id", "service", "region"]}
                mobileView="cards"
                locale={locale}
                bulkActions={(ids, clear) => (
                  <ToneButton
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      toast({ title: isZh ? `已重启 ${ids.length} 个节点` : `Restarted ${ids.length}`, tone: "success" });
                      clear();
                    }}
                  >
                    {isZh ? "重启" : "Restart"}
                  </ToneButton>
                )}
              />
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "空状态" : "Empty States"}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <ToneEmptyState illustration="empty" title={isZh ? "暂无项目" : "No items"} />
              <ToneEmptyState illustration="search" title={isZh ? "无匹配结果" : "No matches"} />
              <ToneEmptyState illustration="inbox" title={isZh ? "已全部处理" : "All caught up"} />
              <ToneEmptyState illustration="error" title={isZh ? "连接中断" : "Offline"} />
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "状态与时间线" : "Progress & Timeline"}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-5">
                <ToneProgress value={78} label={isZh ? "构建进度" : "Build"} showValue />
                <div className="space-y-2">
                  <ToneSkeleton className="h-3.5 w-2/3" />
                  <ToneSkeleton className="h-3.5 w-1/2" />
                </div>
                <ToneStatusView status="empty" compact locale={locale} />
              </div>
              <ToneTimeline
                items={[
                  { id: "t1", title: isZh ? "HKG 流量切分 100%" : "HKG 100% traffic", time: "09:42", tone: "success" },
                  { id: "t2", title: isZh ? "回归测试 30/30 通过" : "30/30 tests passed", time: "09:38", tone: "neutral" },
                  { id: "t3", title: isZh ? "触发 v2.8.1 构建" : "Triggered v2.8.1 build", time: "09:31", tone: "info" },
                ]}
              />
            </div>
          </Exhibit>
        </div>
      );
    }

    if (section === "ai") {
      return (
        <div className="space-y-10">
          <Exhibit title={isZh ? "对话与输入" : "Chat & Composer"}>
            <div className="space-y-5">
              <ToneChatMessage
                role="assistant"
                timestamp="09:42"
                content={
                  <div className="space-y-3">
                    <ToneReasoningPanel
                      durationSec={2.4}
                      status="done"
                      locale={locale}
                      steps={[
                        isZh ? "定位 12 区域冷启动路由预编译瓶颈" : "Isolated eager route compile bottleneck",
                        isZh ? "验证单写者 WAL 池与 8 路读通道" : "Verified single-writer WAL + 8 readers",
                      ]}
                    />
                    <p style={{ fontSize: "var(--tone-text-base)" }} className="leading-relaxed text-[var(--tone-ink)]">
                      {isZh
                        ? "已切换至单写者 WAL 连接池并开启路由惰性编译，12 区域冷启动 P99 从 218ms 降至 34ms"
                        : "Switched to single-writer WAL pool with lazy route compile; 12-region P99 dropped from 218ms to 34ms"}
                      <ToneCitationChip source={citationSources[0]!} />
                      <ToneCitationChip source={citationSources[1]!} />
                    </p>
                    <ToneSourcesBar sources={citationSources} locale={locale} />
                    <ToneToolTrace
                      title={isZh ? "3 项工具调用 · 396ms" : "3 tool calls · 396ms"}
                      steps={[
                        { id: "tt1", tool: "trace_coldstart", label: "1,240 samples", status: "done", durationMs: 148 },
                        { id: "tt2", tool: "edit_file", label: "src/pool/sqlite-wal.ts", status: "done", durationMs: 116 },
                        { id: "tt3", tool: "run_tests", label: "30/30 passed", status: "done", durationMs: 132 },
                      ]}
                    />
                  </div>
                }
              />

              <TonePromptComposer
                value={promptVal}
                onChange={setPromptVal}
                onSubmit={() => {
                  if (!promptVal.trim()) return;
                  toast({ title: promptVal.trim(), tone: "info" });
                  setPromptVal("");
                }}
                mentions={mentions}
                onRemoveMention={(id) => setMentions((prev) => prev.filter((m) => m.id !== id))}
                models={[
                  { value: "tone-r2", label: "Tone-R2" },
                  { value: "claude-sonnet", label: "Claude Sonnet" },
                ]}
                model={promptModel}
                onModelChange={setPromptModel}
                contextPercent={34}
                locale={locale}
              />
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "代码与审批" : "Diff & Approval"}>
            <div className="space-y-4">
              <ToneDiffViewer
                filename="src/pool/sqlite-wal.ts"
                hunks={diffHunks}
                onDecision={(hunkId, decision) =>
                  setDiffHunks((prev) => prev.map((h) => (h.id === hunkId ? { ...h, decision } : h)))
                }
                locale={locale}
              />
              <ToneApprovalCard
                title={isZh ? "合并补丁并发布 v2.8.1" : "Merge patch & ship v2.8.1"}
                scope={["src/pool/sqlite-wal.ts", "30/30 tests"]}
                status={approvalStatus}
                locale={locale}
                onApprove={() => setApprovalStatus("approved")}
                onReject={() => setApprovalStatus("rejected")}
              />
              <ToneCodeBlock
                tabs={[{ id: "floating", label: "floating-bar.tsx", code: CODE_SAMPLE }]}
                locale={locale}
              />
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "执行树与用量" : "Agent Tree & Meter"}>
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <ToneTokenMeter
                  usedTokens={42800}
                  maxTokens={128000}
                  cacheHitRate={0.86}
                  estimatedCostUsd={0.042}
                  model="Tone-R2"
                  locale={locale}
                />
              </div>
              <ToneAgentTree nodes={AGENT_TREE} totalDurationMs={1420} locale={locale} />
              <ToneAgentPlanCard
                title={isZh ? "发布执行计划" : "Release Plan"}
                steps={planSteps}
                onToggleStep={(id) =>
                  setPlanSteps((prev) =>
                    prev.map((s) =>
                      s.id === id ? { ...s, status: s.status === "done" ? "pending" : "done" } : s
                    )
                  )
                }
                locale={locale}
              />
            </div>
          </Exhibit>
        </div>
      );
    }

    // omni: Cross-Platform & Liquid Glass
    const bars = [44, 72, 58, 92, 68, 100, 82, 94, 62, 96, 76, 88, 64, 90];
    return (
      <div className="space-y-10">
        <Exhibit title={isZh ? "液态玻璃" : "Liquid Glass"}>
          <div
            ref={glassStageRef}
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--tone-border) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-border) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
            className="relative h-[400px] overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)]"
          >
            {/* Top floating 3-tier Liquid Glass comparison directly over live optical geometry */}
            <div className="pointer-events-none absolute inset-x-4 top-4 z-20 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <ToneGlass variant="regular" rounded="xl" interactive className="pointer-events-auto px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <span style={{ fontSize: "var(--tone-text-sm)" }} className="font-semibold text-[var(--tone-ink)]">
                    Regular
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular text-[10px] text-[var(--tone-ink-muted)]"
                  >
                    1.52 nD
                  </span>
                </div>
              </ToneGlass>
              <ToneGlass variant="clear" rounded="xl" interactive className="pointer-events-auto px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <span style={{ fontSize: "var(--tone-text-sm)" }} className="font-semibold text-[var(--tone-ink)]">
                    Clear
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular text-[10px] text-[var(--tone-ink-muted)]"
                  >
                    1.52 nD
                  </span>
                </div>
              </ToneGlass>
              <ToneGlass variant="elevated" rounded="xl" interactive className="pointer-events-auto px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <span style={{ fontSize: "var(--tone-text-sm)" }} className="font-semibold text-[var(--tone-ink)]">
                    Elevated
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular text-[10px] text-[var(--tone-ink-muted)]"
                  >
                    1.52 nD
                  </span>
                </div>
              </ToneGlass>
            </div>

            {/* Draggable optical lens pill straddling dark + accent boundary */}
            <motion.div
              drag
              dragConstraints={glassStageRef}
              dragElastic={0.08}
              dragMomentum={false}
              className="absolute top-[154px] left-[38%] z-30 -translate-x-1/2 cursor-grab active:cursor-grabbing"
            >
              <ToneGlass
                variant="clear"
                rounded="pill"
                interactive
                refractionStrength={32}
                bezelWidth={26}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 select-none"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
                <span
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="font-semibold tracking-[-0.01em] text-[var(--tone-ink)]"
                >
                  {isZh ? "拖动透镜" : "Drag Lens"}
                </span>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular text-[10px] font-medium text-[var(--tone-ink)] opacity-75"
                >
                  1.52 nD
                </span>
              </ToneGlass>
            </motion.div>

            {/* Scrollable high-contrast content passing directly behind top panels, draggable lens & bottom dock */}
            <div className="tone-overscroll-contain h-full overflow-y-auto px-5 pt-4 pb-24">
              <div className="space-y-4">
                <div className="grid grid-cols-1 items-end gap-4 border-b border-[var(--tone-border)] pb-4 sm:grid-cols-3">
                  <div className="space-y-1">
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="text-[11px] font-medium tracking-[0.06em] text-[var(--tone-ink-muted)]"
                    >
                      EDGE CLUSTER · LIVE
                    </div>
                    <div className="tone-tabular text-[34px] leading-none font-semibold tracking-[-0.035em] text-[var(--tone-ink)]">
                      148,920
                    </div>
                  </div>
                  <div className="flex items-end justify-center gap-1.5">
                    {bars.slice(0, 10).map((pct, i) => (
                      <span
                        key={i}
                        style={{
                          height: `${Math.round(pct * 0.62)}px`,
                          backgroundColor:
                            i === 3 || i === 7
                              ? "var(--tone-accent)"
                              : i % 2 === 0
                                ? "var(--tone-primary)"
                                : "var(--tone-border-strong)",
                        }}
                        className="w-3 rounded-t-[4px]"
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-full rounded-[var(--tone-radius-xl)] bg-[var(--tone-primary)] px-3.5 py-2.5 text-[var(--tone-ink-on-primary)]">
                      <div className="flex items-center justify-between text-[10px] opacity-75">
                        <span>GLOBAL SLA</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
                      </div>
                      <div className="tone-tabular mt-0.5 text-lg font-semibold">99.99%</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-[var(--tone-radius-xl)] bg-[var(--tone-primary)] p-4 text-[var(--tone-ink-on-primary)]">
                    <div className="flex items-center justify-between text-xs opacity-75">
                      <span>HKG-01</span>
                      <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
                    </div>
                    <div className="tone-tabular mt-2 text-2xl font-semibold">34 ms</div>
                  </div>
                  <div className="rounded-[var(--tone-radius-xl)] bg-[var(--tone-accent)] p-4 text-[var(--tone-ink-on-danger)]">
                    <div className="text-xs opacity-85">NRT-04</div>
                    <div className="tone-tabular mt-2 text-2xl font-semibold">99.98%</div>
                  </div>
                  <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-card)] p-4">
                    <div className="text-xs text-[var(--tone-ink-muted)]">SIN-02</div>
                    <div className="tone-tabular mt-2 text-2xl font-semibold text-[var(--tone-ink)]">39 ms</div>
                  </div>
                </div>

                <div className="space-y-2">
                  {TABLE_ROWS.map((r, idx) => (
                    <div
                      key={r.id}
                      className="flex items-center justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] px-3.5 py-3 text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          style={{
                            backgroundColor:
                              idx % 2 === 0 ? "var(--tone-primary)" : "var(--tone-accent)",
                          }}
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                        />
                        <span className="font-medium text-[var(--tone-ink)]">{r.service}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-[var(--tone-bg-muted)] sm:block">
                          <div
                            style={{
                              width: `${Math.min(96, 48 + idx * 12)}%`,
                              backgroundColor:
                                idx === 1 ? "var(--tone-accent)" : "var(--tone-primary)",
                            }}
                            className="h-full rounded-full"
                          />
                        </div>
                        <span className="tone-tabular font-mono text-xs text-[var(--tone-ink-muted)]">
                          {r.p95Ms} ms
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom floating Liquid Glass dock & status pill hovering directly over scrolling content */}
            <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex flex-wrap items-center justify-between gap-3">
              <div className="pointer-events-auto">
                <ToneFloatingDock
                  activeId={dockTab}
                  onChange={setDockTab}
                  locale={locale}
                  searchable
                  searchValue={dockSearch}
                  onSearchChange={setDockSearch}
                  searchPlaceholder={isZh ? "搜索..." : "Search..."}
                  items={[
                    { id: "home", label: isZh ? "概览" : "Home", icon: <Home size={15} /> },
                    { id: "explore", label: isZh ? "发现" : "Explore", icon: <Compass size={15} /> },
                    { id: "inbox", label: isZh ? "消息" : "Inbox", icon: <MessageSquare size={15} />, badge: 4 },
                    { id: "me", label: isZh ? "我的" : "Me", icon: <User size={15} /> },
                  ]}
                />
              </div>
              <ToneGlassPill
                className="pointer-events-auto"
                icon={<span className="h-2 w-2 rounded-full bg-[var(--tone-success)]" />}
                badge={<ToneKbd>⌘K</ToneKbd>}
              >
                {isZh ? "运行正常" : "Healthy"}
              </ToneGlassPill>
            </div>
          </div>
        </Exhibit>

        <Exhibit title={isZh ? "移动端" : "Mobile"}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mx-auto flex h-[410px] w-full max-w-[356px] flex-col overflow-hidden rounded-[26px] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-md)]">
                <ToneMobileHeader
                  locale={locale}
                  title={
                    phoneTab === "home"
                      ? isZh ? "概览" : "Home"
                      : phoneTab === "nodes"
                        ? isZh ? "节点" : "Nodes"
                        : phoneTab === "ai"
                          ? "AI"
                          : isZh ? "我的" : "Me"
                  }
                  align="left"
                  right={
                    <ToneButton variant="glass" size="icon" aria-label="Alerts" onClick={() => fireToast("info")}>
                      <Bell size={14} />
                    </ToneButton>
                  }
                />
                <TonePullRefresh
                  onRefresh={() => new Promise((r) => window.setTimeout(r, 700))}
                  locale={locale}
                  className="flex-1 px-3.5 py-3"
                >
                  <div className="space-y-2.5 pb-2">
                    {TABLE_ROWS.map((item, idx) => (
                      <div
                        key={item.id}
                        className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-3"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[var(--tone-ink)]">{item.service}</span>
                          <span className="tone-tabular font-mono text-[var(--tone-ink-muted)]">{item.p95Ms} ms</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
                          <div
                            style={{
                              width: `${Math.min(96, 52 + idx * 10)}%`,
                              backgroundColor: idx === 1 ? "var(--tone-accent)" : "var(--tone-primary)",
                            }}
                            className="h-full rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </TonePullRefresh>
                <ToneBottomTabBar
                  variant="floating"
                  position="sticky"
                  locale={locale}
                  activeId={phoneTab}
                  onChange={setPhoneTab}
                  items={[
                    { id: "home", label: isZh ? "概览" : "Home", icon: <Home size={17} /> },
                    { id: "nodes", label: isZh ? "节点" : "Nodes", icon: <LayoutDashboard size={17} /> },
                    { id: "ai", label: "AI", icon: <MessageSquare size={17} />, badge: 2 },
                    { id: "me", label: isZh ? "我的" : "Me", icon: <User size={17} /> },
                  ]}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <div className="space-y-2.5">
                {swipeItems.map((item) => (
                  <ToneSwipeRow
                    key={item.id}
                    actions={[
                      {
                        id: "pin",
                        label: isZh ? "置顶" : "Pin",
                        icon: <Pin size={14} />,
                        tone: "accent",
                        onClick: () =>
                          setSwipeItems((prev) =>
                            prev.map((r) => (r.id === item.id ? { ...r, pinned: !r.pinned } : r))
                          ),
                      },
                      {
                        id: "del",
                        label: isZh ? "删除" : "Delete",
                        icon: <Trash2 size={14} />,
                        tone: "destructive",
                        onClick: () => setSwipeItems((prev) => prev.filter((r) => r.id !== item.id)),
                      },
                    ]}
                  >
                    <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                      <div className="flex min-w-0 items-center gap-2">
                        {item.pinned && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-accent)]" />}
                        <span style={{ fontSize: "var(--tone-text-sm)" }} className="truncate font-medium text-[var(--tone-ink)]">
                          {item.title}
                        </span>
                      </div>
                      <span className="tone-tabular shrink-0 font-mono text-xs text-[var(--tone-ink-faint)]">
                        {item.time}
                      </span>
                    </div>
                  </ToneSwipeRow>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <ToneButton variant="outline" size="sm" onClick={() => setActionSheetOpen(true)}>
                  <MoreHorizontal size={14} />
                  <span>{isZh ? "操作表" : "Action Sheet"}</span>
                </ToneButton>
                {swipeItems.length < 3 && (
                  <ToneButton
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setSwipeItems([
                        { id: "s1", title: isZh ? "HKG 边缘节点发布完成" : "HKG edge deploy finished", time: "09:42", pinned: true },
                        { id: "s2", title: isZh ? "TLS 证书自动续期成功" : "TLS certificate renewed", time: "08:15", pinned: false },
                        { id: "s3", title: isZh ? "NRT 延迟恢复至 38ms" : "NRT latency recovered to 38ms", time: "昨天", pinned: false },
                      ])
                    }
                  >
                    {isZh ? "恢复列表" : "Restore"}
                  </ToneButton>
                )}
              </div>

              <ToneActionSheet
                open={actionSheetOpen}
                onClose={() => setActionSheetOpen(false)}
                title={isZh ? "节点操作" : "Node Actions"}
                locale={locale}
                actions={[
                  { id: "share", label: isZh ? "分享链接" : "Share", icon: <Share2 size={15} />, onSelect: () => fireToast("info") },
                  { id: "archive", label: isZh ? "归档日志" : "Archive", icon: <Archive size={15} />, onSelect: () => fireToast("success") },
                  { id: "rm", label: isZh ? "停止实例" : "Stop instance", icon: <Trash2 size={15} />, destructive: true, onSelect: () => fireToast("destructive") },
                ]}
              />
            </div>
          </div>
        </Exhibit>

        <Exhibit title={isZh ? "桌面端" : "Desktop"}>
          <div className="overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)]">
            <ToneDesktopTitlebar
              platform="macos"
              nativeTrafficLights={false}
              locale={locale}
              title="ToneNote Studio"
              subtitle="main"
              searchPlaceholder={isZh ? "搜索..." : "Search..."}
              searchShortcut="⌘K"
              onSearchClick={() => {
                setCmdSource("pointer");
                setCmdOpen(true);
              }}
              right={
                <ToneButton variant="ghost" size="icon" aria-label="Settings" onClick={() => setSheetOpen(true)}>
                  <ToneIconSettings size={13} />
                </ToneButton>
              }
            />
            <ToneSplitPane
              defaultRatio={0.3}
              minFirstPx={150}
              minSecondPx={240}
              className="h-[220px]"
              first={
                <div className="h-full overflow-y-auto bg-[var(--tone-bg-sidebar)] p-3">
                  <ToneTreeView
                    nodes={[
                      {
                        id: "tone",
                        label: "tone",
                        kind: "folder",
                        children: [
                          { id: "tokens", label: "tokens.css", kind: "file" },
                          { id: "primitives", label: "primitives.tsx", kind: "file" },
                          { id: "extensions", label: "extensions.tsx", kind: "file" },
                        ],
                      },
                    ]}
                    defaultExpanded={["tone"]}
                  />
                </div>
              }
              second={
                <div className="flex h-full flex-col justify-between p-5">
                  <ToneCodeBlock
                    tabs={[
                      {
                        id: "tokens",
                        label: "tokens.css",
                        code: `--tone-bg: #ffffff;\n--tone-primary: #09090b;\n--tone-accent: #0b7fff;\n--tone-glass-blur: 18px;`,
                      },
                    ]}
                    locale={locale}
                  />
                </div>
              }
            />
          </div>
        </Exhibit>
      </div>
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="min-h-dvh w-full overflow-x-clip antialiased"
    >
      {/* Scroll-Aware Header — Flush at Rest, Floats into Liquid Glass on Scroll */}
      {showHeader ? (
        <ToneScrollHeader>
          <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <ToneMark className="h-6 w-6 shrink-0" />
              <span
                style={{ fontSize: "var(--tone-text-base)" }}
                className="truncate font-semibold tracking-[-0.02em] text-[var(--tone-ink)]"
              >
                Tone UI
              </span>
            </div>

            <ToneButton
              variant="glass"
              size="sm"
              onClick={() => {
                setCmdSource("pointer");
                setCmdOpen(true);
              }}
              aria-label={isZh ? "快速指令" : "Command Palette"}
            >
              <Search size={13} />
              <span className="hidden sm:inline">{isZh ? "搜索" : "Search"}</span>
              <ToneKbd>⌘K</ToneKbd>
            </ToneButton>
          </div>

          {/* Mobile Single-Row 6-Section Rail (< lg) */}
          <div className="border-t border-[var(--tone-border-subtle)] lg:hidden">
            <div className="tone-no-scrollbar mx-auto flex max-w-[1120px] items-center gap-1 overflow-x-auto px-4 py-2">
              {SECTIONS.map((s) => {
                const active = s.id === section;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSection(s.id)}
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className={`tone-focus tone-tap-highlight-none shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-medium transition-colors ${
                      active
                        ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                    }`}
                  >
                    {isZh ? s.labelZh : s.labelEn}
                  </button>
                );
              })}
            </div>
          </div>
        </ToneScrollHeader>
      ) : (
        <div className="border-b border-[var(--tone-border)] bg-[var(--tone-bg)] lg:hidden">
          <div className="tone-no-scrollbar mx-auto flex max-w-[1120px] items-center gap-1 overflow-x-auto px-4 py-2.5">
            {SECTIONS.map((s) => {
              const active = s.id === section;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSection(s.id)}
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className={`tone-focus tone-tap-highlight-none shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-medium transition-colors ${
                    active
                      ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  {isZh ? s.labelZh : s.labelEn}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Gallery Shell: Minimal Left Index (6 items) + Generous Exhibit Canvas */}
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-10 px-5 pt-8 pb-32 sm:px-8 lg:grid-cols-[152px_minmax(0,1fr)] lg:gap-14 lg:pt-12">
        <aside className="hidden lg:block">
          <LayoutGroup id={navId}>
            <nav aria-label={isZh ? "组件分类" : "Component sections"} className="sticky top-24 space-y-1">
              {SECTIONS.map((s) => {
                const active = s.id === section;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSection(s.id)}
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className={`tone-focus relative flex w-full cursor-pointer items-center rounded-[var(--tone-radius-md)] px-3 py-2 text-left transition-colors ${
                      active
                        ? "font-semibold text-[var(--tone-ink)]"
                        : "font-medium text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${navId}-active`}
                        transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)]"
                      />
                    )}
                    <span className="relative z-10">{isZh ? s.labelZh : s.labelEn}</span>
                  </button>
                );
              })}
            </nav>
          </LayoutGroup>
        </aside>

        <main className="min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={section}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4, transition: { duration: 0.12, ease: TONE_EASE_OUT } }}
              transition={reduced ? { duration: 0.1 } : TONE_SPRING_GENTLE}
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Live Overlays */}
      <ToneDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title={isZh ? "新建节点" : "New Node"}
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
                fireToast("success");
              }}
            >
              {isZh ? "创建" : "Create"}
            </ToneButton>
          </>
        }
      >
        <div className="space-y-3">
          <ToneInput value={textVal} onChange={(e) => setTextVal(e.target.value)} placeholder="edge-node" />
          <ToneSwitch checked={sw1} onCheckedChange={setSw1} label={isZh ? "启用自动扩缩容" : "Auto scaling"} />
        </div>
      </ToneDialog>

      <ToneConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          fireToast("destructive");
        }}
        destructive
        title={isZh ? "确认删除该节点？" : "Delete node?"}
        message={isZh ? "删除后流量将自动切换至备用节点。" : "Traffic will fail over to standby nodes."}
        confirmLabel={isZh ? "删除" : "Delete"}
        locale={locale}
      />

      <ToneSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={isZh ? "节点详情" : "Node Inspector"}
        subtitle="HKG-01 · prod"
        footer={
          <ToneButton variant="primary" size="sm" onClick={() => setSheetOpen(false)}>
            {isZh ? "完成" : "Done"}
          </ToneButton>
        }
      >
        <div className="space-y-4">
          <ToneInput value={textVal} onChange={(e) => setTextVal(e.target.value)} />
          <ToneSwitch checked={sw1} onCheckedChange={setSw1} label={isZh ? "自动部署" : "Auto deploy"} />
        </div>
      </ToneSheet>

      <ToneDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={isZh ? "标签管理" : "Tags"}
        footer={
          <ToneButton variant="primary" size="sm" onClick={() => setDrawerOpen(false)}>
            {isZh ? "保存" : "Save"}
          </ToneButton>
        }
      >
        <ToneTagInput value={tags} onChange={setTags} locale={locale} />
      </ToneDrawer>

      <ToneCommandDialog
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        items={commandItems}
        triggerSource={cmdSource}
        locale={locale}
      />
    </div>
  );
}

export default function ToneShowcase({
  locale = "zh",
  showHeader = true,
}: {
  locale?: "zh" | "en";
  showHeader?: boolean;
}) {
  return (
    <div className="min-h-dvh w-full">
      <TonePortalProvider>
        <ToneMotionRoot>
          <ToneTooltipProvider>
            <ToneToaster>
              <ToneShowcaseInner locale={locale} showHeader={showHeader} />
            </ToneToaster>
          </ToneTooltipProvider>
        </ToneMotionRoot>
      </TonePortalProvider>
    </div>
  );
}
