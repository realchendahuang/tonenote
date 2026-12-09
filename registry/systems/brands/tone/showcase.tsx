import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Archive,
  Bell,
  Bold,
  Bookmark,
  Check,
  Code,
  Compass,
  Copy,
  Download,
  Heading2,
  Heart,
  Home,
  Image as ImageIcon,
  Italic,
  Layers,
  LayoutDashboard,
  List as ListIcon,
  MessageSquare,
  MoreHorizontal,
  Pin,
  Plus,
  Quote,
  RotateCcw,
  Search,
  Server,
  Settings,
  Share,
  Share2,
  Shield,
  Shuffle,
  Sparkles,
  Trash2,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import {
  type ToneAgentGraphEdge,
  type ToneAgentGraphNode,
  type ToneAgentPlanStep,
  type ToneAgentTreeNode,
  type ToneAnnotationThreadItem,
  type ToneArtifactVersion,
  type ToneChatThreadMessage,
  type ToneCitationSource,
  type ToneContextItem,
  type ToneDateRange,
  type ToneDiffHunk,
  type ToneFilterFieldDef,
  type ToneFilterRule,
  type ToneHeatmapCell,
  type ToneKanbanCard,
  type ToneKanbanColumn,
  type ToneNotificationItem,
  type TonePropertySection,
  type ToneSavedView,
  type ToneSlashCommandItem,
  ToneActionSheet,
  ToneActionTile,
  ToneAgentGraph,
  ToneAgentPlanCard,
  ToneAgentTree,
  ToneAnnotationThread,
  ToneAppShell,
  ToneArtifactCanvas,
  ToneBarChart,
  ToneBookmarkCard,
  ToneBottomTabBar,
  ToneBreakdownBar,
  ToneChartCard,
  ToneChatThread,
  ToneCitationChip,
  ToneComboChart,
  ToneContextTray,
  ToneDateRangePicker,
  ToneDesktopTitlebar,
  ToneDiffViewer,
  ToneDirectoryBar,
  ToneDirectoryHeader,
  ToneDocumentHeader,
  ToneDonutChart,
  ToneDynamicPill,
  type ToneDynamicPillStatus,
  ToneEditorialHero,
  ToneEditorialSection,
  ToneFeatureStage,
  ToneField,
  ToneFilterBar,
  ToneFloatingDock,
  ToneFluidTray,
  ToneFunnelChart,
  ToneHeatmapGrid,
  ToneIndexedList,
  ToneKanbanBoard,
  ToneLineAreaChart,
  ToneMarquee,
  ToneMatrixHeatmap,
  ToneMobileHeader,
  ToneNotificationCenter,
  TonePageHeader,
  TonePropertyInspector,
  TonePullRefresh,
  ToneRadialGauge,
  ToneReasoningPanel,
  ToneSelectionToolbar,
  ToneSettingsSection,
  ToneShortcutRecorder,
  ToneShowcaseCard,
  ToneSlashMenu,
  ToneSourcesBar,
  ToneSparkline,
  ToneSplitPane,
  ToneStatusView,
  ToneSwipeRow,
  ToneTokenMeter,
  ToneToolCallCard,
} from "./extensions";
import { ToneInlineReview, ToneStreamMarkdown } from "./modules/ai-stream";
import {
  ToneAgentStudioBlock,
  ToneAiWorkspaceBlock,
  ToneAnalyticsDashboardBlock,
  ToneAuthGlassBlock,
  ToneBillingTeamBlock,
  ToneEditorialPortalBlock,
  ToneIssueWorkspaceBlock,
  ToneKnowledgeDocsBlock,
  ToneOnboardingWizardBlock,
  ToneSettingsWorkspaceBlock,
} from "./modules/blocks";
import { ToneVirtualDataGrid, type ToneVirtualGridColumn } from "./modules/data-grid";
import {
  TONE_ANIMATED_ICONS,
  TONE_EASE_OUT,
  TONE_GLASS_CLARITY_STOPS,
  TONE_ICON_SIZES,
  TONE_ICON_STROKE,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  type ToneCascaderOption,
  type ToneCommandItem,
  type ToneDataTableColumn,
  type ToneGlassClarity,
  type ToneIconSize,
  type ToneIconWeight,
  type ToneLightboxItem,
  type ToneMentionChip,
  type ToneMentionItem,
  type ToneModelOption,
  type ToneModelParams,
  type ToneSoundKind,
  type ToneStatefulButtonStatus,
  type ToneToastItem,
  type ToneTocItem,
  type ToneTreeSelectNode,
  type ToneUploadFile,
  formatToneNumber,
  resolveToneGlassOptics,
  ToneMark,
  ToneAccordion,
  ToneAlert,
  ToneAnimatedItem,
  ToneAnimatedList,
  ToneApprovalCard,
  ToneAspectRatio,
  ToneAvatar,
  ToneAvatarGroup,
  ToneBadge,
  ToneBanner,
  ToneBreadcrumb,
  ToneButton,
  ToneButtonGroup,
  ToneCalendar,
  ToneCallout,
  ToneCard,
  ToneCardAction,
  ToneCardContent,
  ToneCardDescription,
  ToneCardFooter,
  ToneCardHeader,
  ToneCardTitle,
  ToneCarousel,
  ToneCascader,
  ToneChatMessage,
  ToneCheckbox,
  ToneCheckboxGroup,
  ToneCodeBlock,
  ToneCollapsible,
  ToneColorPicker,
  ToneCombobox,
  ToneCommandDialog,
  ToneConfirmDialog,
  ToneContextMenu,
  ToneCopyButton,
  ToneDataTable,
  ToneDatePicker,
  ToneDateTimePicker,
  ToneDescriptions,
  ToneDialog,
  ToneDrawer,
  ToneDropdownMenu,
  ToneEmptyState,
  ToneFieldset,
  ToneFileDropzone,
  ToneFloatingBar,
  ToneForm,
  ToneGlass,
  ToneGlassPill,
  ToneHoverCard,
  ToneIcon,
  ToneIconSearch,
  ToneIconSettings,
  ToneImageCompare,
  ToneInlineEdit,
  ToneInput,
  ToneInputGroup,
  ToneInputGroupAddon,
  ToneInputGroupText,
  ToneKbd,
  ToneKpiCard,
  ToneLabel,
  ToneLightbox,
  ToneMentionInput,
  ToneMenubar,
  ToneMeter,
  ToneModelSwitcher,
  ToneMotionRoot,
  ToneNavigationMenu,
  ToneNumberField,
  ToneOtpInput,
  TonePagination,
  TonePopover,
  TonePortalProvider,
  ToneProgress,
  ToneProgressRing,
  ToneProgressiveBlur,
  TonePromptComposer,
  ToneProse,
  ToneRadioGroup,
  ToneRating,
  ToneRollingNumber,
  ToneScrollArea,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSelect,
  ToneSeparator,
  ToneSheet,
  ToneSidebarNav,
  ToneSkeleton,
  ToneSlider,
  ToneSoundProvider,
  ToneSpinner,
  ToneSplitButton,
  ToneStatefulButton,
  ToneStepper,
  ToneSwitch,
  ToneTabPanel,
  ToneTable,
  ToneTableBody,
  ToneTableCaption,
  ToneTableCell,
  ToneTableFooter,
  ToneTableHead,
  ToneTableHeader,
  ToneTableRow,
  ToneTabs,
  ToneTagInput,
  ToneTextarea,
  ToneTimePicker,
  ToneTimeline,
  ToneToaster,
  ToneToc,
  ToneToggle,
  ToneToggleGroup,
  ToneToolTrace,
  ToneToolbar,
  ToneToolbarButton,
  ToneToolbarGroup,
  ToneToolbarSeparator,
  ToneTooltip,
  ToneTooltipProvider,
  ToneTransitionPanel,
  ToneTreeSelect,
  ToneTreeView,
  toneToast,
  useToneSound,
  useToneToast,
  useReducedMotion,
} from "./primitives";

/* ==========================================================================
 * Tone UI — Curated Single-Standard Component Gallery (showcase.tsx)
 * 6 Minimal Sections · Pure Neutral Content Plane + Floating Liquid Glass
 * ========================================================================== */

type SectionId =
  | "foundations"
  | "forms"
  | "overlays"
  | "data"
  | "ai"
  | "omni"
  | "editorial"
  | "v12";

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
  { id: "editorial", labelZh: "门户", labelEn: "Editorial" },
  { id: "v12", labelZh: "精修", labelEn: "Craft" },
];

interface DeployRow {
  id: string;
  service: string;
  region: string;
  regionEn: string;
  status: "healthy" | "degraded";
  p95Ms: number;
}

const TABLE_ROWS: ReadonlyArray<DeployRow> = [
  {
    id: "HKG-01",
    service: "edge-router",
    region: "香港",
    regionEn: "Hong Kong",
    status: "healthy",
    p95Ms: 34,
  },
  {
    id: "SIN-02",
    service: "auth-gateway",
    region: "新加坡",
    regionEn: "Singapore",
    status: "healthy",
    p95Ms: 39,
  },
  {
    id: "NRT-03",
    service: "media-proxy",
    region: "东京",
    regionEn: "Tokyo",
    status: "degraded",
    p95Ms: 84,
  },
  {
    id: "SJC-04",
    service: "sync-worker",
    region: "圣何塞",
    regionEn: "San Jose",
    status: "healthy",
    p95Ms: 36,
  },
  {
    id: "FRA-05",
    service: "billing-api",
    region: "法兰克福",
    regionEn: "Frankfurt",
    status: "healthy",
    p95Ms: 41,
  },
];

const CHART_MONTHS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];

function buildHeatmapData(): ToneHeatmapCell[] {
  const cells: ToneHeatmapCell[] = [];
  const baseUtcMs = Date.UTC(2026, 11, 9);
  for (let i = 16 * 7 - 1; i >= 0; i--) {
    const d = new Date(baseUtcMs - i * 86400000);
    const iso = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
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
      {
        kind: "context",
        oldLine: 18,
        newLine: 18,
        content: "export function openPool(path: string) {",
      },
      { kind: "del", oldLine: 19, content: "  return createPool(path, { max: 16 });" },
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

const CODE_SAMPLE_ZH = `import { ToneGlass, ToneButton } from "./primitives";

export function FloatingBar() {
  return (
    <ToneGlass rounded="pill" interactive className="flex items-center gap-2 px-3 py-1.5">
      <ToneButton variant="primary" size="sm">发布</ToneButton>
      <ToneButton variant="glass" size="sm">预览</ToneButton>
    </ToneGlass>
  );
}`;

const CODE_SAMPLE_EN = `import { ToneGlass, ToneButton } from "./primitives";

export function FloatingBar() {
  return (
    <ToneGlass rounded="pill" interactive className="flex items-center gap-2 px-3 py-1.5">
      <ToneButton variant="primary" size="sm">Publish</ToneButton>
      <ToneButton variant="glass" size="sm">Preview</ToneButton>
    </ToneGlass>
  );
}`;

function Exhibit({
  title,
  action,
  frameless = false,
  className = "",
  children,
}: {
  title: string;
  action?: React.ReactNode;
  frameless?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`space-y-3.5 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h2
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="font-medium tracking-[-0.01em] text-[var(--tone-ink-muted)]"
        >
          {title}
        </h2>
        {action}
      </div>
      {frameless ? children : <div className="tone-card p-5 sm:p-6">{children}</div>}
    </section>
  );
}

function ColorSwatchGrid({ locale }: { locale: "zh" | "en" }) {
  const isZh = locale === "zh";
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [isDark, setIsDark] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const copyTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof document === "undefined") return;
    const sync = () => {
      setIsDark(Boolean(el.closest('.dark, [data-theme="dark"], [data-tn-mode="dark"]')));
    };
    sync();
    if (typeof MutationObserver === "undefined") return;
    const observed: HTMLElement[] = [];
    let node: HTMLElement | null = el;
    while (node) {
      observed.push(node);
      if (node === document.documentElement) break;
      node = node.parentElement;
    }
    const observer = new MutationObserver(sync);
    for (const target of observed) {
      observer.observe(target, {
        attributes: true,
        attributeFilter: ["class", "data-theme", "data-tn-mode"],
      });
    }
    return () => observer.disconnect();
  }, []);

  const swatches = [
    {
      id: "canvas",
      name: isZh ? "画布" : "Canvas",
      bg: "var(--tone-bg)",
      hex: isDark ? "#111110" : "#FDFDFC",
      fg: "var(--tone-ink)",
      sub: "var(--tone-ink-muted)",
      ring: "var(--tone-border)",
    },
    {
      id: "ink",
      name: isZh ? "文字" : "Ink",
      bg: "var(--tone-ink)",
      hex: isDark ? "#F0F0EC" : "#1A1A17",
      fg: "var(--tone-bg)",
      sub: "color-mix(in srgb, var(--tone-bg) 66%, transparent)",
      ring: "color-mix(in srgb, var(--tone-bg) 12%, transparent)",
    },
    {
      id: "border",
      name: isZh ? "边框" : "Border",
      bg: "var(--tone-border)",
      hex: isDark ? "#2E2D2A" : "#E3E3E0",
      copyValue: isDark ? "#2E2D2A" : "#E3E3E0",
      fg: "var(--tone-ink)",
      sub: "var(--tone-ink-secondary)",
      ring: "var(--tone-border-strong)",
    },
    {
      id: "accent",
      name: isZh ? "强调" : "Accent",
      bg: "var(--tone-accent)",
      hex: "#E54D2E",
      fg: "var(--tone-ink-on-accent)",
      sub: "color-mix(in srgb, var(--tone-ink-on-accent) 78%, transparent)",
      ring: "var(--tone-border-subtle)",
    },
    {
      id: "success",
      name: isZh ? "成功" : "Success",
      bg: "var(--tone-success)",
      hex: "#29A383",
      fg: "var(--tone-ink-on-success)",
      sub: "color-mix(in srgb, var(--tone-ink-on-success) 78%, transparent)",
      ring: "var(--tone-border-subtle)",
    },
    {
      id: "danger",
      name: isZh ? "危险" : "Danger",
      bg: "var(--tone-danger-solid)",
      hex: "#E5484D",
      fg: "var(--tone-ink-on-danger)",
      sub: "color-mix(in srgb, var(--tone-ink-on-danger) 78%, transparent)",
      ring: "var(--tone-border-subtle)",
    },
  ];

  const handleCopy = (id: string, value: string) => {
    try {
      void navigator.clipboard?.writeText(value);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
    setCopiedId(id);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      copyTimerRef.current = null;
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1400);
  };

  return (
    <div ref={hostRef} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {swatches.map((s) => {
        const copied = copiedId === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => handleCopy(s.id, s.copyValue ?? s.hex)}
            style={{
              backgroundColor: s.bg,
              color: s.fg,
              boxShadow: `inset 0 0 0 1px ${s.ring}`,
            }}
            className="tone-focus tone-pressable group relative flex h-[88px] w-full cursor-pointer flex-col justify-between rounded-[var(--tone-radius-xl)] p-3.5 text-left transition-[transform,box-shadow] duration-[var(--tone-dur-micro)] hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="font-medium tracking-[-0.01em]"
              >
                {s.name}
              </span>
              <span
                aria-hidden="true"
                style={{ color: s.sub }}
                className={[
                  "inline-flex transition-opacity duration-[var(--tone-dur-micro)]",
                  copied ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                ].join(" ")}
              >
                {copied ? (
                  <Check size={12} strokeWidth={2} absoluteStrokeWidth />
                ) : (
                  <Copy size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                )}
              </span>
            </div>

            <span
              style={{
                fontFamily: "var(--tone-font-mono)",
                fontSize: "var(--tone-text-2xs)",
                color: s.sub,
              }}
              className="tone-tabular truncate tracking-[0.02em]"
            >
              {copied ? (isZh ? "已复制" : "Copied") : s.hex}
            </span>
          </button>
        );
      })}
    </div>
  );
}

type GlassBackdropId = "park" | "horizon" | "prism";

function GlassClarityIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="4.5"
        width="12.5"
        height="11"
        rx="3.2"
        fill={filled ? "currentColor" : "none"}
        fillOpacity={filled ? 0.38 : 0}
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="8"
        y="8.5"
        width="12.5"
        height="11"
        rx="3.2"
        fill={filled ? "currentColor" : "var(--tone-bg-surface)"}
        fillOpacity={filled ? 0.92 : 0.72}
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function GlassBackdropArtwork({ scene }: { scene: GlassBackdropId }) {
  if (scene === "horizon") {
    return (
      <svg
        viewBox="0 0 640 240"
        preserveAspectRatio="xMidYMid slice"
        className="block h-[178px] w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tg-hz-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="56%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#f0f9ff" />
          </linearGradient>
          <radialGradient id="tg-hz-sun" cx="72%" cy="32%" r="34%">
            <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#fde68a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tg-hz-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="tg-hz-deck" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fafafa" />
            <stop offset="100%" stopColor="#d4d4d8" />
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill="url(#tg-hz-sky)" />
        <rect width="640" height="240" fill="url(#tg-hz-sun)" />
        <circle cx="462" cy="76" r="24" fill="#fffef7" opacity="0.95" />
        <path
          d="M0 132 L195 112 L380 124 L525 106 L640 116 L640 162 L0 162 Z"
          fill="#334155"
          opacity="0.34"
        />
        <rect x="0" y="150" width="640" height="90" fill="url(#tg-hz-sea)" />
        <line
          x1="0"
          y1="150"
          x2="640"
          y2="150"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <polygon points="0,182 360,150 640,172 640,240 0,240" fill="url(#tg-hz-deck)" />
        <line x1="0" y1="182" x2="360" y2="150" stroke="#ffffff" strokeWidth="1.2" />
        <line
          x1="120"
          y1="240"
          x2="360"
          y2="150"
          stroke="#94a3b8"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <line
          x1="340"
          y1="240"
          x2="435"
          y2="156"
          stroke="#94a3b8"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <rect x="448" y="164" width="144" height="6" rx="3" fill="#0f172a" opacity="0.16" />
        <rect x="476" y="178" width="96" height="4" rx="2" fill="#0f172a" opacity="0.1" />
      </svg>
    );
  }

  if (scene === "prism") {
    return (
      <svg
        viewBox="0 0 640 240"
        preserveAspectRatio="xMidYMid slice"
        className="block h-[178px] w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tg-pr-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#09090b" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>
          <linearGradient id="tg-pr-beam" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
            <stop offset="52%" stopColor="#6366f1" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="tg-pr-facet-a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="tg-pr-facet-b" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill="url(#tg-pr-bg)" />
        <polygon points="-20,168 325,74 660,118 660,152 325,116 -20,188" fill="url(#tg-pr-beam)" />
        <polygon points="150,240 288,34 456,240" fill="url(#tg-pr-facet-a)" />
        <polygon points="288,34 432,78 456,240" fill="url(#tg-pr-facet-b)" />
        <path
          d="M150 240 L288 34 L456 240 M288 34 L432 78 L456 240"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <line
          x1="-20"
          y1="168"
          x2="660"
          y2="118"
          stroke="#e0f2fe"
          strokeOpacity="0.38"
          strokeWidth="1.2"
        />
        <line
          x1="20"
          y1="196"
          x2="640"
          y2="150"
          stroke="#93c5fd"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
      </svg>
    );
  }

  // Default: "park" — Minimalist architectural glass pavilion & reflecting courtyard
  return (
    <svg
      viewBox="0 0 640 240"
      preserveAspectRatio="xMidYMid slice"
      className="block h-[178px] w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tg-pk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.32" />
          <stop offset="48%" stopColor="#bae6fd" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
        <linearGradient id="tg-pk-ring" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="48%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="tg-pk-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="52%" stopColor="#1d4ed8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="tg-pk-lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f766e" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
        <linearGradient id="tg-pk-pool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
      </defs>
      <rect width="640" height="240" fill="#e2e8f0" />
      <rect width="640" height="240" fill="url(#tg-pk-sky)" />
      {/* Distant layered ridge */}
      <path
        d="M0 144 C115 118, 245 128, 365 110 C475 94, 560 108, 640 96 L640 180 L0 180 Z"
        fill="#64748b"
        opacity="0.22"
      />
      {/* Curved modern glass ring pavilion */}
      <path
        d="M312 36 C420 62, 535 76, 640 78 L640 160 C532 158, 420 144, 312 118 Z"
        fill="url(#tg-pk-glass)"
      />
      <path
        d="M296 24 C412 52, 530 68, 640 70 L640 84 C530 82, 412 66, 296 38 Z"
        fill="url(#tg-pk-ring)"
      />
      <path
        d="M308 72 C416 96, 532 108, 640 110 L640 120 C532 118, 416 106, 308 82 Z"
        fill="url(#tg-pk-ring)"
      />
      <path
        d="M316 116 C422 136, 536 146, 640 148 L640 158 C536 156, 422 146, 316 126 Z"
        fill="#f1f5f9"
      />
      <g stroke="#e0f2fe" strokeOpacity="0.35" strokeWidth="1.2">
        <line x1="368" y1="50" x2="368" y2="128" />
        <line x1="426" y1="62" x2="426" y2="138" />
        <line x1="488" y1="70" x2="488" y2="146" />
        <line x1="554" y1="75" x2="554" y2="152" />
      </g>
      {/* Sunlit courtyard ground & architectural reflecting pool */}
      <path d="M0 162 C180 146, 400 142, 640 162 L640 240 L0 240 Z" fill="url(#tg-pk-lawn)" />
      <polygon points="210,240 296,154 374,154 446,240" fill="url(#tg-pk-pool)" />
      <line
        x1="210"
        y1="240"
        x2="296"
        y2="154"
        stroke="#ffffff"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <line
        x1="446"
        y1="240"
        x2="374"
        y2="154"
        stroke="#ffffff"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      {/* Sculptural dark botanical dunes on left edge */}
      <path
        d="M0 126 C58 122, 118 142, 182 178 C132 198, 62 212, 0 218 Z"
        fill="#065f46"
        opacity="0.78"
      />
      <path
        d="M0 156 C46 154, 92 170, 138 198 C90 218, 40 228, 0 232 Z"
        fill="#022c22"
        opacity="0.82"
      />
    </svg>
  );
}

function LiquidGlassClarityStudio({
  locale,
  frost,
  onFrostChange,
  reduceTransparency,
  onReduceTransparencyChange,
  onOpenOverlay,
  onAction,
}: {
  locale: "zh" | "en";
  frost: number;
  onFrostChange: (next: number) => void;
  reduceTransparency: boolean;
  onReduceTransparencyChange: (next: boolean) => void;
  onOpenOverlay: () => void;
  onAction: (msg: string) => void;
}) {
  const isZh = locale === "zh";
  const [backdrop, setBackdrop] = React.useState<GlassBackdropId>("park");
  const [previewQuery, setPreviewQuery] = React.useState("");
  const [previewScrollTop, setPreviewScrollTop] = React.useState(0);
  const [sliderDragging, setSliderDragging] = React.useState(false);
  const [isHostDark, setIsHostDark] = React.useState(false);
  const viewportRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof document === "undefined") return;
    const sync = () => {
      setIsHostDark(Boolean(el.closest('.dark, [data-theme="dark"], [data-tn-mode="dark"]')));
    };
    sync();
    if (typeof MutationObserver === "undefined") return;
    const observed: HTMLElement[] = [];
    let node: HTMLElement | null = el;
    while (node) {
      observed.push(node);
      if (node === document.documentElement) break;
      node = node.parentElement;
    }
    const observer = new MutationObserver(sync);
    for (const target of observed) {
      observer.observe(target, {
        attributes: true,
        attributeFilter: ["class", "data-theme", "data-tn-mode"],
      });
    }
    return () => observer.disconnect();
  }, []);

  const optics = React.useMemo(() => resolveToneGlassOptics(frost), [frost]);
  const clarityLabels: Record<ToneGlassClarity, { zh: string; en: string }> = {
    clear: { zh: "清透", en: "Clear" },
    regular: { zh: "标准", en: "Regular" },
    frosted: { zh: "磨砂", en: "Frosted" },
    tinted: { zh: "柔雾", en: "Tinted" },
  };

  // Apple-style bidirectional adaptive foreground legibility:
  // - Light theme over dark scene / dark courtyard -> flip to dark glass + white ink
  // - Dark theme over bright daytime sky at low frost -> flip to light glass + dark ink
  const adaptiveDark =
    !reduceTransparency &&
    ((backdrop === "prism" && previewScrollTop < 148 && frost < 72) ||
      (backdrop === "park" && previewScrollTop >= 68 && previewScrollTop < 156 && frost < 46));
  const adaptiveLight =
    !reduceTransparency &&
    !adaptiveDark &&
    isHostDark &&
    (backdrop === "park" || backdrop === "horizon") &&
    previewScrollTop < 68 &&
    frost < 44;
  const toolbarTone: "auto" | "dark" | "light" = adaptiveDark
    ? "dark"
    : adaptiveLight
      ? "light"
      : "auto";

  const activeLabel = reduceTransparency
    ? isZh
      ? "实色"
      : "Reduced"
    : isZh
      ? clarityLabels[optics.clarity].zh
      : clarityLabels[optics.clarity].en;

  const snippet = reduceTransparency
    ? `<html data-tone-surface="solid">\n/* Reduced Transparency — Opaque Chrome */`
    : `<html data-tone-glass-clarity="${optics.clarity}">\n/* Continuous: <ToneGlass frost={${optics.frost}}${toolbarTone !== "auto" ? ` tone="${toolbarTone}"` : ""} /> · blur ${optics.blurPx}px · tint ${optics.tintPercent}% · Snell ${optics.refractionScale}px · RGB ±${optics.dispersionPx}px */`;

  const scrollPreview = () => {
    const el = viewportRef.current;
    if (!el) return;
    const nextTop = el.scrollTop < 90 ? 116 : 0;
    el.scrollTo({ top: nextTop, behavior: "smooth" });
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Left: Restrained Optical Controls (Fixed Geometry — Zero Layout Shift on Scroll) */}
      <div className="flex flex-col justify-between gap-5 lg:col-span-5">
        <div className="space-y-4">
          {/* 4 Apple Clarity Presets */}
          <div
            className="grid grid-cols-4 gap-1.5"
            role="group"
            aria-label={isZh ? "通透度预设" : "Clarity presets"}
          >
            {TONE_GLASS_CLARITY_STOPS.map((stop) => {
              const selected = !reduceTransparency && optics.clarity === stop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => {
                    if (reduceTransparency) onReduceTransparencyChange(false);
                    onFrostChange(stop.frost);
                  }}
                  aria-pressed={selected}
                  className={[
                    "tone-focus tone-pressable flex cursor-pointer flex-col items-center rounded-[var(--tone-radius-lg)] border px-2 py-2.5 text-center transition-colors duration-[var(--tone-dur-micro)]",
                    selected
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-strong)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <span
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="leading-tight font-medium"
                  >
                    {isZh ? clarityLabels[stop.id].zh : clarityLabels[stop.id].en}
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className={[
                      "tone-tabular mt-1 text-[10px]",
                      selected ? "opacity-75" : "text-[var(--tone-ink-faint)]",
                    ].join(" ")}
                  >
                    {stop.blurPx}px
                  </span>
                </button>
              );
            })}
          </div>

          {/* Single-Row Precision Optical Readout Strip */}
          <div className="grid grid-cols-4 divide-x divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] py-2.5">
            {[
              {
                k: isZh ? "模糊" : "Blur",
                v: reduceTransparency ? "0px" : `${optics.blurPx}px`,
              },
              {
                k: isZh ? "不透明" : "Tint",
                v: reduceTransparency ? "100%" : `${optics.tintPercent}%`,
              },
              {
                k: isZh ? "折射" : "Snell",
                v: reduceTransparency ? "—" : `${optics.refractionScale}px`,
              },
              {
                k: isZh ? "色散" : "Split",
                v:
                  reduceTransparency || optics.dispersionPx < 0.4 ? "—" : `±${optics.dispersionPx}`,
              },
            ].map((item) => (
              <div key={item.k} className="flex flex-col items-center gap-0.5 px-1.5 text-center">
                <span
                  style={{ fontSize: "var(--tone-text-2xs)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {item.k}
                </span>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
                  className="tone-tabular font-medium text-[var(--tone-ink)]"
                >
                  {item.v}
                </span>
              </div>
            ))}
          </div>

          {/* Backdrop Switcher */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="text-[var(--tone-ink-muted)]"
            >
              {isZh ? "场景" : "Scene"}
            </span>
            <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
              {(
                [
                  { id: "park", zh: "林荫", en: "Park" },
                  { id: "horizon", zh: "晴空", en: "Sky" },
                  { id: "prism", zh: "夜棱", en: "Prism" },
                ] as const
              ).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBackdrop(b.id)}
                  className={[
                    "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-3 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    backdrop === b.id
                      ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? b.zh : b.en}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Single-Row Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--tone-border-subtle)] pt-4">
          <ToneSwitch
            checked={reduceTransparency}
            onCheckedChange={onReduceTransparencyChange}
            label={isZh ? "降低透明度" : "Reduce transparency"}
          />
          <div className="flex items-center gap-1.5">
            <ToneButton
              variant="outline"
              size="sm"
              onClick={onOpenOverlay}
              aria-label={isZh ? "打开指令面板预览浮层联动" : "Test command overlay"}
            >
              <span>{isZh ? "浮层" : "Overlay"}</span>
              <ToneKbd>⌘K</ToneKbd>
            </ToneButton>
            <ToneCopyButton
              value={snippet}
              label={isZh ? "复制" : "Copy"}
              copiedLabel={isZh ? "已复制" : "Copied"}
              variant="outline"
              size="sm"
            />
          </div>
        </div>
      </div>

      {/* Right: Live Scrollable Preview Window + Stepped Continuous Slider */}
      <div className="space-y-3 lg:col-span-7">
        <div
          data-tone-surface={reduceTransparency ? "solid" : undefined}
          className="relative h-[252px] overflow-hidden rounded-[22px] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] shadow-[var(--tone-shadow-xs)]"
        >
          {/* Floating Liquid Glass Toolbar Cluster — Symmetrically Inset */}
          <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-20 flex items-center gap-2">
            <ToneGlass
              frost={frost}
              tone={toolbarTone}
              rounded="pill"
              interactive
              bezelWidth={13}
              className="pointer-events-auto inline-flex h-10 shrink-0 items-center gap-0.5 px-1.5 text-[var(--tone-ink)] transition-colors duration-200"
            >
              <button
                type="button"
                onClick={() => onAction(isZh ? "已触发分享" : "Share triggered")}
                aria-label={isZh ? "分享" : "Share"}
                className="tone-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
              >
                <Share size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <button
                type="button"
                onClick={scrollPreview}
                aria-label={isZh ? "滚动预览" : "Scroll preview"}
                className="tone-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
              >
                <MoreHorizontal size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </ToneGlass>

            <ToneGlass
              frost={frost}
              tone={toolbarTone}
              rounded="pill"
              interactive
              bezelWidth={12}
              className="pointer-events-auto inline-flex h-10 w-10 shrink-0 items-center justify-center text-[var(--tone-ink)] transition-colors duration-200"
            >
              <button
                type="button"
                onClick={() =>
                  onAction(
                    `${activeLabel} · ${optics.blurPx}px · ${optics.tintPercent}% · ±${optics.dispersionPx}px`
                  )
                }
                aria-label={isZh ? "光学参数" : "Inspect optics"}
                className="tone-focus inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full"
              >
                <Copy size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </ToneGlass>

            <ToneGlass
              frost={frost}
              tone={toolbarTone}
              rounded="pill"
              interactive
              bezelWidth={14}
              className="pointer-events-auto flex h-10 min-w-0 flex-1 items-center gap-2 px-3.5 text-[var(--tone-ink)] transition-colors duration-200"
            >
              <Search
                size={15}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="shrink-0 opacity-75"
              />
              <input
                type="text"
                value={previewQuery}
                onChange={(e) => setPreviewQuery(e.target.value)}
                placeholder={isZh ? "搜索" : "Search"}
                aria-label={isZh ? "液态玻璃搜索框预览" : "Liquid Glass search preview"}
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="w-full min-w-0 bg-transparent text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-muted)] focus:outline-none"
              />
            </ToneGlass>
          </div>

          {/* Scrollable Content Passing Directly Beneath the Floating Glass Toolbar */}
          <div
            ref={viewportRef}
            onScroll={(e) => setPreviewScrollTop(e.currentTarget.scrollTop)}
            className="tone-no-scrollbar tone-overscroll-contain h-full overflow-y-auto scroll-smooth"
          >
            <GlassBackdropArtwork scene={backdrop} />

            <div className="space-y-4 bg-[var(--tone-bg-surface)] px-5 pt-5 pb-6">
              <div className="flex items-baseline justify-between gap-3 pb-1">
                <div className="text-[17px] leading-snug font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
                  Tone Park
                </div>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                  className="tone-tabular text-[var(--tone-ink-faint)]"
                >
                  37.33° N · 122.01° W
                </span>
              </div>

              {/* High-contrast strips to inspect live refraction & contrast while scrolling */}
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-accent)] px-3 py-2.5 text-white">
                  <div className="text-[10px] opacity-75">IOR</div>
                  <div className="tone-tabular mt-0.5 text-sm font-semibold">1.52 nD</div>
                </div>
                <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-primary)] px-3 py-2.5 text-[var(--tone-ink-on-primary)]">
                  <div className="text-[10px] opacity-70">BLUR</div>
                  <div className="tone-tabular mt-0.5 text-sm font-semibold">
                    {reduceTransparency ? "0px" : `${optics.blurPx}px`}
                  </div>
                </div>
                <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2.5">
                  <div className="text-[10px] text-[var(--tone-ink-faint)]">TINT</div>
                  <div className="tone-tabular mt-0.5 text-sm font-semibold text-[var(--tone-ink)]">
                    {reduceTransparency ? "100%" : `${optics.tintPercent}%`}
                  </div>
                </div>
              </div>

              <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                {[
                  { k: isZh ? "表面层级" : "Chrome Layer", v: "Liquid Glass" },
                  { k: isZh ? "内容基底" : "Content Plane", v: "WCAG AAA" },
                ].map((row) => (
                  <div key={row.k} className="flex items-center justify-between px-3 py-2 text-xs">
                    <span className="text-[var(--tone-ink-muted)]">{row.k}</span>
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular text-[11px] font-medium text-[var(--tone-ink)]"
                    >
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Apple macOS 26/27 Stepped Continuous Liquid Glass Slider */}
        <div
          className={[
            "flex items-center gap-3 px-1 transition-opacity duration-[var(--tone-dur-micro)]",
            reduceTransparency ? "opacity-45" : "opacity-100",
          ].join(" ")}
        >
          <button
            type="button"
            disabled={reduceTransparency}
            onClick={() => onFrostChange(0)}
            aria-label={isZh ? "设为最清透 (Clear)" : "Set Clear (0%)"}
            title={isZh ? "清透 Clear" : "Clear"}
            className="tone-focus inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed"
          >
            <GlassClarityIcon filled={false} />
          </button>

          <div className="relative flex-1 pt-2.5 pb-5">
            {/* Track + Apple-blue fill */}
            <div className="relative h-[6px] w-full rounded-full bg-[var(--tone-bg-muted)]">
              <div
                style={{ width: `${frost}%` }}
                className="h-full rounded-full bg-[var(--tone-accent)]"
              />
              {/* Apple elongated capsule thumb — morphs into clear magnifying droplet lens on drag */}
              <div
                style={{
                  left: `calc(${frost}% - ${(frost / 100) * 30}px)`,
                  backgroundColor:
                    sliderDragging && !reduceTransparency
                      ? "color-mix(in srgb, var(--tone-control-thumb) 45%, transparent)"
                      : "var(--tone-control-thumb)",
                  borderColor:
                    sliderDragging && !reduceTransparency
                      ? "var(--tone-border-strong)"
                      : "var(--tone-control-thumb-border)",
                  boxShadow:
                    sliderDragging && !reduceTransparency
                      ? "var(--tone-shadow-md), var(--tone-specular-top)"
                      : "var(--tone-control-thumb-shadow)",
                }}
                data-dragging={sliderDragging && !reduceTransparency ? "true" : undefined}
                aria-hidden="true"
                className={[
                  "tone-slider-thumb pointer-events-none absolute top-1/2 h-[20px] w-[30px] -translate-y-1/2 rounded-full border",
                  sliderDragging && !reduceTransparency && "scale-[1.16]",
                ]
                  .filter(Boolean)
                  .join(" ")}
              />
            </div>

            {/* Accessible native range input overlay */}
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={frost}
              disabled={reduceTransparency}
              onPointerDown={() => {
                if (!reduceTransparency) setSliderDragging(true);
              }}
              onPointerUp={() => setSliderDragging(false)}
              onPointerCancel={() => setSliderDragging(false)}
              onBlur={() => setSliderDragging(false)}
              onChange={(e) => onFrostChange(Number(e.target.value))}
              aria-label={isZh ? "液态玻璃模糊与通透度调节" : "Liquid Glass frost and opacity"}
              aria-valuetext={`${activeLabel} ${frost}%`}
              className="absolute inset-x-0 top-0 h-8 w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />

            {/* 4 Apple Tick Marks under the track (0%, 33%, 67%, 100%) */}
            <div className="pointer-events-none absolute inset-x-[15px] bottom-0 flex items-center justify-between">
              {TONE_GLASS_CLARITY_STOPS.map((stop) => {
                const isActive = !reduceTransparency && Math.abs(frost - stop.frost) <= 6;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    disabled={reduceTransparency}
                    onClick={() => onFrostChange(stop.frost)}
                    aria-label={isZh ? clarityLabels[stop.id].zh : clarityLabels[stop.id].en}
                    className="pointer-events-auto flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full disabled:cursor-not-allowed"
                  >
                    <span
                      className={[
                        "block rounded-full transition-colors duration-[var(--tone-dur-micro)]",
                        isActive
                          ? "h-1.5 w-1.5 bg-[var(--tone-accent)]"
                          : "h-1 w-1 bg-[var(--tone-border-hover)]",
                      ].join(" ")}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={reduceTransparency}
            onClick={() => onFrostChange(100)}
            aria-label={isZh ? "设为最柔雾高对比 (Tinted)" : "Set Tinted (100%)"}
            title={isZh ? "柔雾 Tinted" : "Tinted"}
            className="tone-focus inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed"
          >
            <GlassClarityIcon filled />
          </button>
        </div>
      </div>
    </div>
  );
}

interface V12GridRow extends Record<string, unknown> {
  id: string;
  node: string;
  region: string;
  status: "healthy" | "degraded";
  p95Ms: number;
  rps: number;
  version: string;
}

const V12_STREAM_ZH = `### 流式文档渲染

支持未闭合的 \`**强调**\`、行内 \`code\` 与围栏代码块平滑输出。

\`\`\`ts
export const traySpring = {
  type: "spring",
  stiffness: 420,
  damping: 34,
} as const;
\`\`\``;

const V12_STREAM_EN = `### Streaming Markdown

Heals unfinished \`**bold**\`, inline \`code\`, and fenced code blocks without flicker.

\`\`\`ts
export const traySpring = {
  type: "spring",
  stiffness: 420,
  damping: 34,
} as const;
\`\`\``;

const V12_SOUND_KINDS: ReadonlyArray<ToneSoundKind> = [
  "tick",
  "toggle-on",
  "toggle-off",
  "confirm",
  "error",
  "pop",
];

function renderShowcaseNodeIdCell(r: DeployRow) {
  return (
    <span style={{ fontFamily: "var(--tone-font-mono)" }} className="text-[var(--tone-ink-muted)]">
      {r.id}
    </span>
  );
}

function renderShowcaseNodeServiceCell(r: DeployRow) {
  return <span className="font-medium text-[var(--tone-ink)]">{r.service}</span>;
}

function renderShowcaseNodeRegionCell(r: DeployRow, isZh: boolean) {
  return <span>{isZh ? r.region : r.regionEn}</span>;
}

function renderShowcaseNodeStatusCell(r: DeployRow, isZh: boolean) {
  return (
    <ToneBadge variant="plain" tone={r.status === "healthy" ? "success" : "warning"} dot>
      {r.status === "healthy" ? (isZh ? "正常" : "Healthy") : isZh ? "波动" : "Degraded"}
    </ToneBadge>
  );
}

function renderShowcaseNodeP95Cell(r: DeployRow) {
  return <span className="tone-tabular text-[var(--tone-ink)]">{r.p95Ms} ms</span>;
}

function renderShowcaseV12StatusCell(row: V12GridRow, isZh: boolean) {
  return (
    <ToneBadge variant="plain" tone={row.status === "healthy" ? "success" : "warning"} dot>
      {row.status === "healthy" ? (isZh ? "正常" : "Healthy") : isZh ? "降级" : "Degraded"}
    </ToneBadge>
  );
}

function buildV12VirtualRows(count: number): V12GridRow[] {
  const regions = ["HKG", "SIN", "NRT", "SJC", "FRA", "LHR"] as const;
  const nodes = ["edge-router", "auth-gw", "media-proxy", "sync-wal", "billing-api"] as const;
  const rows: V12GridRow[] = Array.from({ length: count });
  for (let i = 0; i < count; i++) {
    const region = regions[(i * 5 + 1) % regions.length];
    const degraded = i % 23 === 0;
    rows[i] = {
      id: `${region}-${String(i + 1).padStart(4, "0")}`,
      node: nodes[i % nodes.length],
      region,
      status: degraded ? "degraded" : "healthy",
      p95Ms: degraded ? 76 + (i % 38) : 22 + (i % 28),
      rps: 380 + ((i * 113) % 2400),
      version: `v12.0.${i % 4}`,
    };
  }
  return rows;
}

function V12CraftSection({
  locale,
  onToast,
}: {
  locale: "zh" | "en";
  onToast: (kind: "success" | "info" | "destructive", customTitle?: string) => void;
}) {
  const isZh = locale === "zh";
  const sound = useToneSound();

  // 1. Base UI & Precision Controls
  const [v12Select, setV12Select] = React.useState("hkg");
  const [v12Slider, setV12Slider] = React.useState(50);

  // 2. Optics, Concentric Radius & Sound
  const [blurIntensity, setBlurIntensity] = React.useState<"subtle" | "regular" | "strong">(
    "regular"
  );
  const [outerRadius, setOuterRadius] = React.useState(20);
  const [outerPad, setOuterPad] = React.useState(8);

  // 3. Fluid Single-Surface
  const [trayStep, setTrayStep] = React.useState<"overview" | "policy" | "confirm">("overview");
  const [floatingTrayOpen, setFloatingTrayOpen] = React.useState(false);
  const [pillStatus, setPillStatus] = React.useState<ToneDynamicPillStatus>("idle");
  const [pillExpanded, setPillExpanded] = React.useState(false);
  const [lastSelectionNote, setLastSelectionNote] = React.useState("");

  // 4. Upgraded Micro-Interactions
  const [snapSheetOpen, setSnapSheetOpen] = React.useState(false);
  const [v12Roll, setV12Roll] = React.useState(12840);
  const [v12RollDecimals, setV12RollDecimals] = React.useState(0);
  const [v12Otp, setV12Otp] = React.useState("529");

  // 5. Ecosystem Slices: Streamdown, InlineReview, 2,000-row VirtualDataGrid
  const fullStreamText = isZh ? V12_STREAM_ZH : V12_STREAM_EN;
  const [streamLen, setStreamLen] = React.useState(fullStreamText.length);
  const [isStreamingDemo, setIsStreamingDemo] = React.useState(false);
  const [reviewState, setReviewState] = React.useState<"pending" | "accepted" | "reverted">(
    "pending"
  );

  React.useEffect(() => {
    setStreamLen(fullStreamText.length);
  }, [fullStreamText]);

  React.useEffect(() => {
    if (!isStreamingDemo) return;
    const id = window.setInterval(() => {
      setStreamLen((prev) => {
        if (prev >= fullStreamText.length) {
          window.clearInterval(id);
          setIsStreamingDemo(false);
          return fullStreamText.length;
        }
        return Math.min(fullStreamText.length, prev + 16);
      });
    }, 32);
    return () => window.clearInterval(id);
  }, [isStreamingDemo, fullStreamText.length]);

  const virtualRows = React.useMemo(() => buildV12VirtualRows(2000), []);
  const virtualColumns = React.useMemo<ToneVirtualGridColumn<V12GridRow>[]>(
    () => [
      {
        id: "id",
        accessorKey: "id",
        header: isZh ? "节点 ID" : "Node ID",
        size: 118,
        numeric: true,
      },
      { id: "node", accessorKey: "node", header: isZh ? "服务" : "Service", size: 144 },
      { id: "region", accessorKey: "region", header: isZh ? "区域" : "Region", size: 92 },
      {
        id: "status",
        accessorKey: "status",
        header: isZh ? "状态" : "Status",
        size: 112,
        cell: (row) => renderShowcaseV12StatusCell(row, isZh),
      },
      {
        id: "p95Ms",
        accessorKey: "p95Ms",
        header: "P95 (ms)",
        size: 110,
        align: "right",
        numeric: true,
        cell: (row) => `${formatToneNumber(row.p95Ms, { locale })} ms`,
      },
      {
        id: "rps",
        accessorKey: "rps",
        header: "RPS",
        size: 108,
        align: "right",
        numeric: true,
        cell: (row) => formatToneNumber(row.rps, { locale }),
      },
      {
        id: "version",
        accessorKey: "version",
        header: isZh ? "版本" : "Build",
        size: 104,
        numeric: true,
      },
    ],
    [isZh, locale]
  );

  // 6. 10 Production Business Blocks Tab Previewer
  const [blockTab, setBlockTab] = React.useState<
    | "auth"
    | "settings"
    | "ai"
    | "analytics"
    | "portal"
    | "agent-studio"
    | "issues"
    | "billing"
    | "onboarding"
    | "docs"
  >("auth");

  return (
    <div className="space-y-12">
      {/* 1. Headless Primitives & Precision Slider */}
      <Exhibit title={isZh ? "交互原语" : "Primitives"}>
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <ToneDropdownMenu
              trigger={<ToneButton variant="outline">{isZh ? "级联菜单" : "Submenu"}</ToneButton>}
              items={[
                {
                  id: "v12-copy",
                  label: isZh ? "复制节点地址" : "Copy endpoint",
                  shortcut: "⌘C",
                  onSelect: () => onToast("info"),
                },
                {
                  id: "v12-export",
                  label: isZh ? "导出产物" : "Export bundle",
                  children: [
                    {
                      id: "v12-exp-swift",
                      label: "SwiftUI · ToneTokens.swift",
                      onSelect: () => onToast("success"),
                    },
                    {
                      id: "v12-exp-kt",
                      label: "Compose · ToneTheme.kt",
                      onSelect: () => onToast("success"),
                    },
                    {
                      id: "v12-exp-wxss",
                      label: "WeChat · tone.wxss",
                      onSelect: () => onToast("success"),
                    },
                  ],
                },
                { type: "separator" },
                {
                  id: "v12-rm",
                  label: isZh ? "重置缓存" : "Purge cache",
                  destructive: true,
                  onSelect: () => onToast("destructive"),
                },
              ]}
            />

            <TonePopover
              trigger={<ToneButton variant="outline">{isZh ? "浮窗" : "Popover"}</ToneButton>}
            >
              <div className="space-y-1.5">
                <div
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="font-semibold text-[var(--tone-ink)]"
                >
                  HKG-01
                </div>
                <p
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="text-[var(--tone-ink-muted)]"
                >
                  {isZh ? "自动避让视口边界。" : "Collision-aware placement."}
                </p>
              </div>
            </TonePopover>

            <div className="w-[176px]">
              <ToneSelect
                name="v12-region"
                value={v12Select}
                onValueChange={setV12Select}
                options={[
                  { value: "hkg", label: isZh ? "香港 · HKG" : "Hong Kong · HKG" },
                  { value: "sin", label: isZh ? "新加坡 · SIN" : "Singapore · SIN" },
                  { value: "nrt", label: isZh ? "东京 · NRT" : "Tokyo · NRT" },
                ]}
              />
            </div>

            <ToneContextMenu
              items={[
                {
                  id: "ctx-1",
                  label: isZh ? "检查节点" : "Inspect node",
                  onSelect: () => onToast("info"),
                },
                {
                  id: "ctx-2",
                  label: isZh ? "同步令牌" : "Sync tokens",
                  onSelect: () => onToast("success"),
                },
                { type: "separator" },
                {
                  id: "ctx-3",
                  label: isZh ? "下线实例" : "Drain instance",
                  destructive: true,
                  onSelect: () => onToast("destructive"),
                },
              ]}
            >
              <div className="rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] px-3 py-1.5 text-xs text-[var(--tone-ink-muted)]">
                {isZh ? "右键菜单" : "Right-click"}
              </div>
            </ToneContextMenu>

            {/* Instant-follow Tooltip group sharing ToneTooltipProvider */}
            <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1">
              <ToneTooltip content={isZh ? "复制令牌" : "Copy token"} shortcut="⌘C">
                <ToneButton
                  variant="ghost"
                  size="icon"
                  aria-label={isZh ? "复制令牌" : "Copy token"}
                >
                  <Copy size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </ToneButton>
              </ToneTooltip>
              <ToneTooltip content={isZh ? "导出配置" : "Export config"} shortcut="⌘E">
                <ToneButton
                  variant="ghost"
                  size="icon"
                  aria-label={isZh ? "导出配置" : "Export config"}
                >
                  <Download size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </ToneButton>
              </ToneTooltip>
              <ToneTooltip content={isZh ? "分享预览" : "Share preview"} shortcut="⌘S">
                <ToneButton
                  variant="ghost"
                  size="icon"
                  aria-label={isZh ? "分享预览" : "Share preview"}
                >
                  <Share size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </ToneButton>
              </ToneTooltip>
            </div>
          </div>

          <div className="border-t border-[var(--tone-border-subtle)] pt-4">
            <ToneSlider
              value={v12Slider}
              onValueChange={setV12Slider}
              min={0}
              max={100}
              step={5}
              marks={[0, 25, 50, 75, 100]}
              label={isZh ? "精密刻度" : "Precision Marks"}
              formatValue={(v) => `${v}%`}
              showValue
            />
          </div>
        </div>
      </Exhibit>

      {/* 2. Progressive Blur, Concentric Radius & Micro-Acoustics */}
      <Exhibit frameless title={isZh ? "空间与触感" : "Spatial & Tactile"}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Progressive Blur Scroll Viewport */}
          <div className="tone-card flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-4 py-2.5">
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="font-medium text-[var(--tone-ink)]"
              >
                {isZh ? "渐进模糊" : "Progressive Blur"}
              </span>
              <ToneSegmentedControl
                size="sm"
                value={blurIntensity}
                onChange={(v) => setBlurIntensity(v as "subtle" | "regular" | "strong")}
                options={[
                  { value: "subtle", label: isZh ? "轻" : "Subtle" },
                  { value: "regular", label: isZh ? "标准" : "Regular" },
                  { value: "strong", label: isZh ? "强" : "Strong" },
                ]}
              />
            </div>
            <div className="relative h-[200px] overflow-hidden bg-[var(--tone-bg)]">
              <ToneProgressiveBlur
                edge="top"
                height={42}
                intensity={blurIntensity}
                className="absolute inset-x-0 top-0 z-10"
              />
              <div className="tone-no-scrollbar h-full space-y-2 overflow-y-auto px-3.5 py-8">
                {Array.from({ length: 8 }, (_, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-[var(--tone-ink)]">edge-layer-{idx + 1}</span>
                    <span className="tone-tabular font-mono text-[var(--tone-ink-muted)]">
                      {24 + idx * 4} ms
                    </span>
                  </div>
                ))}
              </div>
              <ToneProgressiveBlur
                edge="bottom"
                height={42}
                intensity={blurIntensity}
                className="absolute inset-x-0 bottom-0 z-10"
              />
            </div>
          </div>

          {/* Concentric Radius + Swiss Grid + Micro-Acoustics */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="tone-precision-grid tone-crosshair-corners rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] p-4">
              <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
                <div
                  style={
                    {
                      "--tone-parent-radius": `${outerRadius}px`,
                      "--tone-parent-pad": `${outerPad}px`,
                    } as React.CSSProperties
                  }
                  className="tone-concentric-host border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]"
                >
                  <div className="tone-radius-concentric border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-3">
                    <div
                      style={{ fontSize: "var(--tone-text-xs)" }}
                      className="font-semibold text-[var(--tone-ink)]"
                    >
                      {isZh ? "同心圆角" : "Concentric Radius"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular mt-1 text-[11px] text-[var(--tone-ink-muted)]"
                    >
                      {outerRadius} − {outerPad} = {Math.max(outerRadius - outerPad, 2)}px
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <ToneSlider
                    value={outerRadius}
                    onValueChange={setOuterRadius}
                    min={10}
                    max={28}
                    step={2}
                    label={isZh ? "外圆角" : "Outer R"}
                    formatValue={(v) => `${v}px`}
                    showValue
                  />
                  <ToneSlider
                    value={outerPad}
                    onValueChange={setOuterPad}
                    min={4}
                    max={14}
                    step={2}
                    label={isZh ? "内边距" : "Pad"}
                    formatValue={(v) => `${v}px`}
                    showValue
                  />
                </div>
              </div>
            </div>

            <div className="tone-card flex flex-col gap-3 rounded-[var(--tone-radius-xl)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {sound.enabled ? (
                    <Volume2 size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  ) : (
                    <VolumeX size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  )}
                  <ToneSwitch
                    checked={sound.enabled}
                    onCheckedChange={(next) => {
                      sound.setEnabled(next);
                      if (next) sound.play("toggle-on", { force: true });
                    }}
                    label={isZh ? "声音反馈" : "Sound Feedback"}
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {V12_SOUND_KINDS.map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => sound.play(kind, { force: true })}
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-focus tone-tactile-bevel cursor-pointer rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--tone-ink)]"
                  >
                    {kind}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Exhibit>

      {/* 3. Fluid Single-Surface: ToneFluidTray, ToneDynamicPill, ToneSelectionToolbar */}
      <Exhibit frameless title={isZh ? "流体交互" : "Fluid Surfaces"}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* ToneFluidTray inline + floating launcher */}
          <div className="space-y-3 lg:col-span-6">
            <ToneFluidTray
              open
              placement="inline"
              surface="solid"
              viewKey={trayStep}
              title={
                trayStep === "overview"
                  ? isZh
                    ? "部署检查清单"
                    : "Deployment Checklist"
                  : trayStep === "policy"
                    ? isZh
                      ? "灰度回滚策略"
                      : "Canary Rollback Policy"
                    : isZh
                      ? "确认发布"
                      : "Confirm Release"
              }
              subtitle={
                trayStep === "overview"
                  ? "v12.0.0 · 3 steps"
                  : trayStep === "policy"
                    ? isZh
                      ? "错误率 > 0.5% 自动回滚"
                      : "Auto-rollback above 0.5% error rate"
                    : "HKG · SIN · NRT"
              }
              onBack={
                trayStep === "policy"
                  ? () => setTrayStep("overview")
                  : trayStep === "confirm"
                    ? () => setTrayStep("policy")
                    : undefined
              }
              locale={locale}
            >
              {trayStep === "overview" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-xs">
                    <span className="text-[var(--tone-ink-muted)]">
                      {isZh ? "目标集群" : "Regions"}
                    </span>
                    <span className="tone-tabular font-mono text-[var(--tone-ink)]">
                      HKG · SIN · NRT
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <ToneButton variant="primary" size="sm" onClick={() => setTrayStep("policy")}>
                      {isZh ? "配置回滚策略" : "Configure Policy"}
                    </ToneButton>
                    <ToneButton
                      variant="outline"
                      size="sm"
                      onClick={() => setFloatingTrayOpen(true)}
                    >
                      {isZh ? "浮空托盘" : "Floating Tray"}
                    </ToneButton>
                  </div>
                </div>
              )}

              {trayStep === "policy" && (
                <div className="space-y-3">
                  <div className="space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[var(--tone-ink-muted)]">
                        {isZh ? "初始灰度流量" : "Initial canary traffic"}
                      </span>
                      <span className="tone-tabular font-mono text-[var(--tone-ink)]">10%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--tone-ink-muted)]">
                        {isZh ? "观察窗口" : "Observation window"}
                      </span>
                      <span className="tone-tabular font-mono text-[var(--tone-ink)]">15 min</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--tone-ink-muted)]">
                        {isZh ? "熔断阈值" : "Abort threshold"}
                      </span>
                      <span className="tone-tabular font-mono text-[var(--tone-ink)]">0.5%</span>
                    </div>
                  </div>
                  <ToneButton
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => setTrayStep("confirm")}
                  >
                    {isZh ? "下一步" : "Continue"}
                  </ToneButton>
                </div>
              )}

              {trayStep === "confirm" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--tone-ink-muted)]">
                      {isZh ? "目标集群" : "Target cluster"}
                    </span>
                    <ToneBadge variant="plain" tone="success" dot>
                      6 regions ready
                    </ToneBadge>
                  </div>
                  <ToneButton
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setTrayStep("overview");
                      onToast("success");
                    }}
                  >
                    {isZh ? "确认发布" : "Ship Release"}
                  </ToneButton>
                </div>
              )}
            </ToneFluidTray>
          </div>

          {/* ToneDynamicPill + ToneSelectionToolbar */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <div className="tone-card space-y-3 rounded-[var(--tone-radius-xl)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="font-medium text-[var(--tone-ink-muted)]"
                >
                  {isZh ? "灵动胶囊" : "Dynamic Pill"}
                </span>
                <div className="flex flex-wrap gap-1">
                  {(["idle", "loading", "success", "error"] as const).map((st) => (
                    <ToneButton
                      key={st}
                      variant={pillStatus === st ? "primary" : "outline"}
                      size="sm"
                      onClick={() => setPillStatus(st)}
                    >
                      {st}
                    </ToneButton>
                  ))}
                </div>
              </div>

              <div className="flex min-h-[64px] items-center justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-3">
                <ToneDynamicPill
                  status={pillStatus}
                  label={
                    pillStatus === "loading"
                      ? isZh
                        ? "正在同步 211 套设计令牌"
                        : "Syncing 211 design packs"
                      : pillStatus === "success"
                        ? isZh
                          ? "构建产物已上线"
                          : "Build deployed live"
                        : pillStatus === "error"
                          ? isZh
                            ? "边缘节点健康检查超时"
                            : "Edge health probe timed out"
                          : isZh
                            ? "系统就绪"
                            : "System ready"
                  }
                  detail="HKG-01 · 34 ms"
                  expanded={pillExpanded}
                  onExpandedChange={setPillExpanded}
                  expandedContent={
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[var(--tone-ink-muted)]">
                        {isZh ? "快照" : "Snapshot"}
                      </span>
                      <span className="tone-tabular font-mono text-[var(--tone-ink)]">
                        v12.0 · d4ced36f
                      </span>
                    </div>
                  }
                  locale={locale}
                />
              </div>
            </div>

            <div className="tone-card rounded-[var(--tone-radius-xl)] p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="font-medium text-[var(--tone-ink-muted)]"
                >
                  {isZh ? "选区工具条" : "Selection Toolbar"}
                </span>
                {lastSelectionNote && (
                  <span
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="truncate text-[var(--tone-ink-faint)]"
                  >
                    {lastSelectionNote}
                  </span>
                )}
              </div>
              <ToneSelectionToolbar
                locale={locale}
                actions={[
                  {
                    id: "copy",
                    label: isZh ? "复制" : "Copy",
                    icon: <Copy size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                  },
                  {
                    id: "quote",
                    label: isZh ? "引用" : "Quote",
                    icon: <Quote size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                  },
                  {
                    id: "ask-ai",
                    label: isZh ? "问 AI" : "Ask AI",
                    dividerBefore: true,
                    icon: <Sparkles size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                  },
                ]}
                onAction={(actionId: string, text: string) => {
                  const snippet = text.length > 22 ? `${text.slice(0, 22)}…` : text;
                  setLastSelectionNote(`${actionId}: “${snippet}”`);
                  onToast("info");
                }}
              >
                <p
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-3 leading-[1.7] text-[var(--tone-ink-secondary)]"
                >
                  {isZh
                    ? "选中任意文本即可唤出快捷操作栏。"
                    : "Select any text to open the action toolbar."}
                </p>
              </ToneSelectionToolbar>
            </div>
          </div>
        </div>
      </Exhibit>

      {/* 4. Upgraded Micro-Interactions: Snap Sheet, Rolling Digit Columns, Single-Input OTP */}
      <Exhibit frameless title={isZh ? "微交互" : "Micro-Interactions"}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Snap Sheet with scaleBackground */}
          <div className="tone-card flex flex-col justify-between gap-4 rounded-[var(--tone-radius-xl)] p-4">
            <div className="space-y-1">
              <div
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="font-semibold text-[var(--tone-ink)]"
              >
                {isZh ? "停靠抽屉" : "Snap Sheet"}
              </div>
              <p
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                className="tone-tabular text-[var(--tone-ink-faint)]"
              >
                42% · 74% · 92%
              </p>
            </div>
            <ToneButton variant="primary" size="sm" onClick={() => setSnapSheetOpen(true)}>
              {isZh ? "打开抽屉" : "Open Sheet"}
            </ToneButton>
          </div>

          {/* Upgraded Per-Digit Rolling Number */}
          <div className="tone-card flex flex-col justify-between gap-3 rounded-[var(--tone-radius-xl)] p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="font-medium text-[var(--tone-ink-muted)]"
              >
                {isZh ? "滚筒数字" : "Rolling Digits"}
              </span>
              <span
                style={{ fontSize: "var(--tone-text-2xl)" }}
                className="tone-tabular font-semibold tracking-[-0.03em] text-[var(--tone-ink)]"
              >
                <ToneRollingNumber value={v12Roll} decimals={v12RollDecimals} />
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <ToneButton
                variant="outline"
                size="sm"
                onClick={() => {
                  const samples = [942, 12840, -3420, 148920, -68, 4096];
                  const next = samples[Math.floor(Math.random() * samples.length)];
                  setV12Roll(next === v12Roll ? next + 137 : next);
                }}
              >
                {isZh ? "随机" : "Random"}
              </ToneButton>
              <ToneButton variant="outline" size="sm" onClick={() => setV12Roll((v) => v + 1250)}>
                +1,250
              </ToneButton>
              <ToneButton variant="outline" size="sm" onClick={() => setV12Roll((v) => v - 840)}>
                −840
              </ToneButton>
              <ToneButton
                variant="outline"
                size="sm"
                onClick={() => setV12RollDecimals((d) => (d === 0 ? 2 : 0))}
              >
                {v12RollDecimals === 0 ? ".00" : "int"}
              </ToneButton>
            </div>
          </div>

          {/* Upgraded Single-Input OTP */}
          <div className="tone-card flex flex-col justify-between gap-3 rounded-[var(--tone-radius-xl)] p-4">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="font-medium text-[var(--tone-ink-muted)]"
              >
                {isZh ? "验证码" : "OTP"}
              </span>
              <button
                type="button"
                onClick={() => setV12Otp(v12Otp === "842916" ? "" : "842916")}
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="tone-focus cursor-pointer font-medium text-[var(--tone-accent)] hover:underline"
              >
                {v12Otp === "842916" ? (isZh ? "清空" : "Clear") : isZh ? "填充" : "Fill"}
              </button>
            </div>
            <ToneOtpInput
              length={6}
              value={v12Otp}
              onChange={setV12Otp}
              onComplete={() => onToast("success")}
            />
          </div>
        </div>
      </Exhibit>

      {/* 5. Ecosystem Independent Slices: Streamdown, Inline Review & 2,000-Row Virtual Data Grid */}
      <Exhibit frameless title={isZh ? "流式与大数据" : "Streaming & Virtual Grid"}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="tone-card flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
                <span
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="font-medium text-[var(--tone-ink-muted)]"
                >
                  {isZh ? "流式文档" : "Stream Markdown"}
                </span>
                <ToneButton
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setStreamLen(12);
                    setIsStreamingDemo(true);
                  }}
                >
                  <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "重播" : "Replay"}</span>
                </ToneButton>
              </div>
              <div className="p-4">
                <ToneStreamMarkdown
                  mode="streaming"
                  isAnimating={isStreamingDemo}
                  caret={isStreamingDemo ? "block" : undefined}
                >
                  {fullStreamText.slice(0, streamLen)}
                </ToneStreamMarkdown>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 lg:col-span-5">
              <ToneInlineReview
                original="maxRetries: 1, timeoutMs: 2000, keepAlive: false"
                proposed="maxRetries: 3, timeoutMs: 5000, keepAlive: true"
                confidence={0.96}
                source={{ label: "client-pool.ts:42" }}
                status={reviewState}
                onStatusChange={setReviewState}
                rationale={
                  isZh
                    ? "开启长连接与指数退避可消除 92% 瞬时建连抖动。"
                    : "Keep-alive with bounded retries removes 92% of connection spikes."
                }
                locale={locale}
              />
            </div>
          </div>

          <ToneVirtualDataGrid
            data={virtualRows}
            columns={virtualColumns}
            getRowId={(r) => r.id}
            height={360}
            initialPinning={{ left: ["id"] }}
            onRowClick={() => onToast("info")}
            locale={locale}
          />
        </div>
      </Exhibit>

      {/* 6. 10 Production Business Blocks Previewer */}
      <Exhibit
        frameless
        title={isZh ? "10 套生产级场景模板 (L4 Blocks)" : "10 Production Business Blocks (L4)"}
        action={
          <div className="tone-no-scrollbar max-w-full overflow-x-auto">
            <ToneSegmentedControl
              size="sm"
              value={blockTab}
              onChange={(v) =>
                setBlockTab(
                  v as
                    | "auth"
                    | "settings"
                    | "ai"
                    | "analytics"
                    | "portal"
                    | "agent-studio"
                    | "issues"
                    | "billing"
                    | "onboarding"
                    | "docs"
                )
              }
              options={[
                { value: "auth", label: isZh ? "登录" : "Auth" },
                { value: "settings", label: isZh ? "设置" : "Settings" },
                { value: "ai", label: isZh ? "AI 对话" : "AI Chat" },
                { value: "agent-studio", label: isZh ? "Agent 工作室" : "Agent Studio" },
                { value: "issues", label: isZh ? "议题看板" : "Issues" },
                { value: "analytics", label: isZh ? "数据看板" : "Analytics" },
                { value: "billing", label: isZh ? "计费与权限" : "Billing" },
                { value: "onboarding", label: isZh ? "引导向导" : "Onboarding" },
                { value: "docs", label: isZh ? "知识文档" : "Docs" },
                { value: "portal", label: isZh ? "品牌门户" : "Portal" },
              ]}
            />
          </div>
        }
      >
        {blockTab === "auth" && (
          <ToneAuthGlassBlock locale={locale} onComplete={() => onToast("success")} />
        )}
        {blockTab === "settings" && <ToneSettingsWorkspaceBlock locale={locale} />}
        {blockTab === "ai" && <ToneAiWorkspaceBlock locale={locale} />}
        {blockTab === "agent-studio" && <ToneAgentStudioBlock locale={locale} />}
        {blockTab === "issues" && <ToneIssueWorkspaceBlock locale={locale} />}
        {blockTab === "analytics" && <ToneAnalyticsDashboardBlock locale={locale} />}
        {blockTab === "billing" && (
          <ToneBillingTeamBlock
            locale={locale}
            onSavePolicy={() => onToast("success", isZh ? "权限策略已保存" : "Policy saved")}
            onSelectPlan={() => onToast("info", isZh ? "已切换订阅方案" : "Plan selected")}
          />
        )}
        {blockTab === "onboarding" && (
          <ToneOnboardingWizardBlock
            locale={locale}
            onComplete={() => onToast("success", isZh ? "工作区初始化完成" : "Workspace ready")}
          />
        )}
        {blockTab === "docs" && <ToneKnowledgeDocsBlock locale={locale} />}
        {blockTab === "portal" && <ToneEditorialPortalBlock locale={locale} />}
      </Exhibit>

      {/* Floating Family Tray Modal + Multi-Snap Bottom Sheet */}
      <ToneFluidTray
        open={floatingTrayOpen}
        onOpenChange={setFloatingTrayOpen}
        placement="bottom"
        surface="glass"
        viewKey={trayStep}
        title={isZh ? "浮空托盘" : "Floating Tray"}
        subtitle="v12.0 · HKG"
        onBack={trayStep !== "overview" ? () => setTrayStep("overview") : undefined}
        locale={locale}
      >
        <div className="space-y-3">
          <div className="flex gap-2">
            <ToneButton
              variant="outline"
              size="sm"
              onClick={() => setTrayStep((s) => (s === "overview" ? "policy" : "overview"))}
            >
              {isZh ? "切换步骤" : "Switch Step"}
            </ToneButton>
            <ToneButton
              variant="primary"
              size="sm"
              className="flex-1"
              onClick={() => setFloatingTrayOpen(false)}
            >
              {isZh ? "完成" : "Done"}
            </ToneButton>
          </div>
        </div>
      </ToneFluidTray>

      <ToneSheet
        open={snapSheetOpen}
        onClose={() => setSnapSheetOpen(false)}
        side="bottom"
        snapPoints={[0.42, 0.74, 0.92]}
        defaultSnapPoint={0.42}
        scaleBackground
        title={isZh ? "停靠抽屉" : "Snap Sheet"}
        subtitle="42% · 74% · 92%"
        footer={
          <ToneButton variant="primary" size="sm" onClick={() => setSnapSheetOpen(false)}>
            {isZh ? "关闭" : "Close"}
          </ToneButton>
        }
        locale={locale}
      >
        <div className="space-y-2">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-xs"
            >
              <span className="font-medium text-[var(--tone-ink)]">detent-slot-0{i + 1}</span>
              <span className="tone-tabular font-mono text-[var(--tone-ink-muted)]">
                {30 + i * 6} ms
              </span>
            </div>
          ))}
        </div>
      </ToneSheet>
    </div>
  );
}

function EditorialShowcaseSection({
  locale,
  onToast,
}: {
  locale: "zh" | "en";
  onToast: (tone: ToneToastItem["tone"]) => void;
}) {
  const isZh = locale === "zh";
  const [stageId, setStageId] = React.useState("scale");
  const [chip, setChip] = React.useState("all");
  const [dirQuery, setDirQuery] = React.useState("");
  const [activeRow, setActiveRow] = React.useState("ed-01");
  const [docTitle, setDocTitle] = React.useState(
    isZh ? "Tone UI 空间工艺规范 · 边缘架构" : "Tone UI Spatial Craft Spec · Edge Architecture"
  );
  const [slashPicked, setSlashPicked] = React.useState<string>("");
  const [annotationThreads, setAnnotationThreads] = React.useState<ToneAnnotationThreadItem[]>([
    {
      id: "ann-1",
      quote: isZh
        ? "常规浮层默认走中性 CSS backdrop-filter + 45° 菲涅尔高光"
        : "Floating overlays default to neutral CSS backdrop-filter with a 45° Fresnel rim",
      status: "open",
      suggestion: isZh
        ? '常规浮层默认采用零 RGB 色散的中性液态玻璃，可选 optical="refraction" 渐进增强'
        : 'Floating overlays default to zero-dispersion neutral glass with opt-in optical="refraction"',
      comments: [
        {
          id: "c-1",
          author: isZh ? "林知夏" : "Maya Lin",
          body: isZh
            ? "建议把默认零色散与可选折射写清，方便移动端与 Safari 团队对齐。"
            : "Worth clarifying neutral default vs opt-in refraction for Safari alignment.",
          timestamp: "10:18",
        },
        {
          id: "c-2",
          author: "Tone Review",
          body: isZh
            ? "已同步 tokens.css Clarity 曲线与 glass.tsx 单一真源。"
            : "Synced tokens.css clarity stops with glass.tsx single source of truth.",
          timestamp: "10:21",
          isAi: true,
        },
      ],
    },
  ]);

  const slashItems = React.useMemo<ToneSlashCommandItem[]>(
    () => [
      {
        id: "h2",
        label: isZh ? "二级标题" : "Heading 2",
        description: isZh ? "章节主标题 · 自动纳入目录" : "Section title indexed by TOC",
        group: isZh ? "基础区块" : "Blocks",
        icon: <Heading2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
        shortcut: "##",
      },
      {
        id: "callout",
        label: isZh ? "语义提示块" : "Callout",
        description: isZh ? "插入 6 语义纸面标注块" : "Insert 6-variant paper callout",
        group: isZh ? "基础区块" : "Blocks",
        icon: <Quote size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
        badge: "L1",
      },
      {
        id: "code",
        label: isZh ? "代码块" : "Code Block",
        description: isZh ? "带词法高亮与 Diff 标注" : "Syntax highlighted snippet with diff",
        group: isZh ? "研发工具" : "Engineering",
        icon: <Code size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
        shortcut: "```",
      },
      {
        id: "list",
        label: isZh ? "检查清单" : "Checklist",
        description: isZh ? "带进度的发布前核验清单" : "Trackable release checklist",
        group: isZh ? "研发工具" : "Engineering",
        icon: <ListIcon size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
      },
    ],
    [isZh]
  );

  const directoryItems = React.useMemo(
    () => [
      {
        id: "ed-01",
        cat: "layout",
        title: isZh ? "英雄区与章节" : "Hero & Sections",
        desc: isZh ? "展示字阶与 1440px 容器。" : "Display scale and 1440px container.",
        meta: "ToneEditorialHero",
      },
      {
        id: "ed-02",
        cat: "nav",
        title: isZh ? "索引列表与舞台" : "Indexed List & Stage",
        desc: isZh ? "序号列表与键盘切换。" : "Numbered list and arrow-key nav.",
        meta: "ToneFeatureStage",
      },
      {
        id: "ed-03",
        cat: "portal",
        title: isZh ? "目录与筛选条" : "Directory & Filter Bar",
        desc: isZh ? "头像组、统计与搜索。" : "Avatars, metrics, and search.",
        meta: "ToneDirectoryBar",
      },
      {
        id: "ed-04",
        cat: "portal",
        title: isZh ? "占比条与磁贴" : "Breakdown & Tiles",
        desc: isZh ? "分段占比与动作磁贴。" : "Segmented breakdown and action tiles.",
        meta: "ToneBreakdownBar",
      },
    ],
    [isZh]
  );

  const visibleDirectory = React.useMemo(() => {
    const q = dirQuery.trim().toLowerCase();
    return directoryItems.filter((item) => {
      if (chip !== "all" && item.cat !== chip) return false;
      if (!q) return true;
      return `${item.title} ${item.desc} ${item.meta}`.toLowerCase().includes(q);
    });
  }, [directoryItems, chip, dirQuery]);

  const marqueeItems = React.useMemo(
    () =>
      [
        "editorial.json",
        "ToneEditorialHero",
        "ToneEditorialSection",
        "ToneFeatureStage",
        "ToneIndexedList",
        "ToneDirectoryBar",
        "ToneBreakdownBar",
        "ToneActionTile",
      ].map((name) => ({
        id: name,
        content: (
          <span
            style={{ fontSize: "var(--tone-text-xs)", fontFamily: "var(--tone-font-mono)" }}
            className="inline-flex h-8 items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-[var(--tone-ink-secondary)]"
          >
            {name}
          </span>
        ),
      })),
    []
  );

  return (
    <div className="space-y-12">
      <Exhibit frameless title={isZh ? "展示字阶与英雄区" : "Display Scale & Hero"}>
        <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)]">
          <ToneEditorialHero
            locale={locale}
            size="md"
            maxWidth="xl"
            bordered={false}
            title={isZh ? "门户原语" : "Portal Primitives"}
            actions={
              <>
                <ToneButton variant="primary" size="sm" onClick={() => onToast("success")}>
                  {isZh ? "安装" : "Install"}
                </ToneButton>
                <ToneButton variant="outline" size="sm" onClick={() => onToast("info")}>
                  {isZh ? "令牌" : "Tokens"}
                </ToneButton>
              </>
            }
          />
          <div className="border-t border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] px-5 py-4 sm:px-8">
            <ToneMarquee
              items={marqueeItems}
              ariaLabel={isZh ? "门户切片导出列表" : "Editorial slice exports"}
            />
          </div>
        </div>
      </Exhibit>

      <Exhibit frameless title={isZh ? "章节与舞台" : "Section & Stage"}>
        <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)]">
          <ToneEditorialSection
            locale={locale}
            maxWidth="xl"
            layout="stacked"
            bordered={false}
            spacing="compact"
            index={1}
            title={isZh ? "索引切换" : "Indexed Showcase"}
          >
            <ToneFeatureStage
              locale={locale}
              value={stageId}
              onValueChange={setStageId}
              items={[
                {
                  id: "scale",
                  label: isZh ? "展示字阶" : "Display Scale",
                  summary: "390px–1440px",
                  meta: "clamp()",
                  stage: (
                    <div className="space-y-4">
                      <div>
                        <span className="tone-eyebrow">DISPLAY-MD</span>
                        <div
                          style={{ fontSize: "var(--tone-text-display-md)" }}
                          className="tone-display-title mt-1.5"
                        >
                          {isZh ? "Aa 展示标题" : "Aa Display"}
                        </div>
                      </div>
                      <div>
                        <span className="tone-eyebrow">DISPLAY-SM</span>
                        <div
                          style={{ fontSize: "var(--tone-text-display-sm)" }}
                          className="tone-display-title mt-1"
                        >
                          {isZh ? "二级标题样本" : "Section Heading"}
                        </div>
                      </div>
                    </div>
                  ),
                },
                {
                  id: "breakdown",
                  label: isZh ? "分段占比" : "Breakdown",
                  summary: "--tone-chart-1..8",
                  meta: "Charts",
                  stage: (
                    <ToneBreakdownBar
                      locale={locale}
                      title={isZh ? "模块占比" : "Coverage"}
                      total={120}
                      segments={[
                        {
                          id: "b1",
                          label: isZh ? "基础" : "Core",
                          value: 48,
                          colorVar: "var(--tone-chart-1)",
                        },
                        {
                          id: "b2",
                          label: isZh ? "门户" : "Editorial",
                          value: 28,
                          colorVar: "var(--tone-chart-4)",
                        },
                        {
                          id: "b3",
                          label: isZh ? "原生" : "Native",
                          value: 24,
                          colorVar: "var(--tone-chart-2)",
                        },
                      ]}
                      onSelect={() => onToast("info")}
                    />
                  ),
                },
              ]}
            />
          </ToneEditorialSection>
        </div>
      </Exhibit>

      <Exhibit title={isZh ? "目录与索引列表" : "Directory & Indexed List"}>
        <div className="space-y-5">
          <ToneDirectoryHeader
            locale={locale}
            title={isZh ? "组件清单" : "Inventory"}
            avatars={
              isZh
                ? [
                    { name: "林知夏" },
                    { name: "周明远" },
                    { name: "苏清禾" },
                    { name: "Alex Chen" },
                  ]
                : [
                    { name: "Maya Lin" },
                    { name: "Daniel Zhou" },
                    { name: "Claire Su" },
                    { name: "Alex Chen" },
                  ]
            }
            avatarLabel={isZh ? "4 位维护者" : "4 maintainers"}
            stats={[
              { id: "st-exp", label: isZh ? "导出" : "Exports", value: 11 },
              { id: "st-aa", label: isZh ? "对比度" : "Contrast", value: "19.9:1" },
            ]}
          />

          <ToneDirectoryBar
            locale={locale}
            value={chip}
            onValueChange={setChip}
            query={dirQuery}
            onQueryChange={setDirQuery}
            resultCount={visibleDirectory.length}
            chips={[
              { value: "all", label: isZh ? "全部" : "All", count: directoryItems.length },
              { value: "layout", label: isZh ? "布局" : "Layout", count: 1 },
              { value: "nav", label: isZh ? "索引" : "Index", count: 1 },
              { value: "portal", label: isZh ? "门户" : "Portal", count: 2 },
            ]}
          />

          <ToneIndexedList
            locale={locale}
            items={visibleDirectory.map((item) => ({
              id: item.id,
              title: item.title,
              description: item.desc,
              meta: item.meta,
              active: activeRow === item.id,
              onClick: () => {
                setActiveRow(item.id);
                onToast("info");
              },
            }))}
          />
        </div>
      </Exhibit>

      <Exhibit frameless title={isZh ? "卡片与磁贴" : "Cards & Tiles"}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <ToneShowcaseCard
              locale={locale}
              index="01"
              title={isZh ? "边框高亮" : "Border Highlight"}
              meta="tokens.css"
              onClick={() => onToast("info")}
            />
            <ToneShowcaseCard
              locale={locale}
              index="02"
              title={isZh ? "减弱动态回退" : "Reduced Motion Fallback"}
              meta="WCAG AAA"
              onClick={() => onToast("info")}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <ToneActionTile
              locale={locale}
              tone="primary"
              title={isZh ? "安装切片" : "Install Slice"}
              icon={<ToneIcon icon={Layers} size="md" />}
              meta="/r/tone/editorial.json"
              onClick={() => onToast("success")}
            />
            <ToneActionTile
              locale={locale}
              tone="surface"
              title={isZh ? "原生导出" : "Native Exports"}
              icon={<ToneIcon icon={Compass} size="md" />}
              meta="3 Targets"
              onClick={() => onToast("info")}
            />
            <ToneActionTile
              locale={locale}
              tone="subtle"
              title={isZh ? "门户模板" : "Portal Block"}
              icon={<ToneIcon icon={Sparkles} size="md" />}
              meta="ToneEditorialPortalBlock"
              onClick={() => onToast("info")}
            />
          </div>
        </div>
      </Exhibit>

      <Exhibit
        title={
          isZh
            ? "文档头、斜杠菜单与批注协作 (L3)"
            : "Document Header, Slash Menu & Annotations (L3)"
        }
      >
        <div className="space-y-6">
          <ToneDocumentHeader
            title={docTitle}
            onTitleChange={setDocTitle}
            subtitle={
              isZh
                ? "面向多端一致排印与中性液态玻璃的架构备忘录，标题点击即可原地修订。"
                : "Architecture memo for cross-platform CJK typography and neutral glass; click title to edit."
            }
            eyebrow="SPEC · RFC-012"
            status="verified"
            collaborators={
              isZh
                ? [{ name: "林知夏" }, { name: "周明远" }, { name: "苏清禾" }]
                : [{ name: "Maya Lin" }, { name: "Daniel Zhou" }, { name: "Claire Su" }]
            }
            updatedAt={isZh ? "今天 10:24" : "Today 10:24"}
            readingMinutes={6}
            tags={["Spatial Craft", "CJK", "Tokens"]}
            actions={
              <ToneButton variant="outline" size="sm" onClick={() => onToast("success")}>
                {isZh ? "发布修订" : "Publish"}
              </ToneButton>
            }
            locale={locale}
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-6">
              <ToneSlashMenu
                items={slashItems}
                surface="glass"
                showPreview
                locale={locale}
                onSelect={(item) => {
                  setSlashPicked(item.label);
                  onToast("info");
                }}
              />
              {slashPicked && (
                <p className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                  {isZh ? `已插入命令：${slashPicked}` : `Inserted block: ${slashPicked}`}
                </p>
              )}
            </div>

            <div className="lg:col-span-6">
              <ToneAnnotationThread
                threads={annotationThreads}
                locale={locale}
                onReply={(threadId, text) => {
                  setAnnotationThreads((prev) =>
                    prev.map((t) =>
                      t.id === threadId
                        ? {
                            ...t,
                            comments: [
                              ...t.comments,
                              {
                                id: `c-${Date.now()}`,
                                author: isZh ? "当前成员" : "You",
                                body: text,
                                timestamp: isZh ? "刚刚" : "Just now",
                              },
                            ],
                          }
                        : t
                    )
                  );
                }}
                onToggleResolve={(threadId, nextStatus) => {
                  setAnnotationThreads((prev) =>
                    prev.map((t) => (t.id === threadId ? { ...t, status: nextStatus } : t))
                  );
                }}
                onApplySuggestion={() => onToast("success")}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <ToneBookmarkCard
              title={
                isZh
                  ? "Tone UI 空间工艺规范与原生 Token 桥接"
                  : "Tone UI Spatial Craft & Native Token Bridge"
              }
              url="https://tonenote.chendahuang.com/foundations"
              domain="tonenote.chendahuang.com"
              description={
                isZh
                  ? "完整 14 阶 Zinc 纸面梯队、Geist Variable 微排版与 iOS 26 / Compose / 小程序桥接说明。"
                  : "Full 14-step Zinc ladder, Geist Variable micro-typography, and native platform bridges."
              }
              meta="v12.0 · DTCG"
              onClick={() => onToast("info")}
            />
            <ToneBookmarkCard
              compact
              title={
                isZh
                  ? "单写者 SQLite WAL 边缘延迟基准报告"
                  : "Single-Writer SQLite WAL Edge Latency Benchmark"
              }
              url="https://tonenote.chendahuang.com/docs/wal-edge"
              domain="tonenote.chendahuang.com"
              description={
                isZh
                  ? "12 区域实测：P99 从 218 ms 降至 34 ms，冷启动内存下降 38.4%。"
                  : "12-region benchmark: P99 down from 218 ms to 34 ms, cold-start RAM down 38.4%."
              }
              meta="34 ms P99"
              onClick={() => onToast("info")}
            />
          </div>
        </div>
      </Exhibit>
    </div>
  );
}

function buildShowcaseSvgUri(svgMarkup: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
}

const SHOWCASE_BLUEPRINT_LIGHT = buildShowcaseSvgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="hsl(0 0% 98%)"/><g stroke="hsl(240 5% 88%)" stroke-width="1"><path d="M0 100H800M0 200H800M0 300H800M0 400H800M160 0V500M320 0V500M480 0V500M640 0V500"/></g><rect x="96" y="88" width="608" height="324" rx="20" fill="hsl(0 0% 100%)" stroke="hsl(240 6% 84%)" stroke-width="1.5"/><rect x="132" y="128" width="220" height="16" rx="8" fill="hsl(240 10% 12%)"/><rect x="132" y="160" width="320" height="10" rx="5" fill="hsl(240 5% 68%)"/><rect x="132" y="204" width="248" height="164" rx="12" fill="hsl(240 5% 96%)" stroke="hsl(240 6% 86%)"/><rect x="404" y="204" width="264" height="164" rx="12" fill="hsl(212 100% 97%)" stroke="hsl(212 96% 84%)"/><circle cx="536" cy="286" r="44" fill="none" stroke="hsl(212 100% 48%)" stroke-width="2.5"/><path d="M518 286l13 13 24-26" fill="none" stroke="hsl(212 100% 44%)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
);

const SHOWCASE_BLUEPRINT_DARK = buildShowcaseSvgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="hsl(240 10% 4%)"/><g stroke="hsl(240 5% 15%)" stroke-width="1"><path d="M0 100H800M0 200H800M0 300H800M0 400H800M160 0V500M320 0V500M480 0V500M640 0V500"/></g><rect x="96" y="88" width="608" height="324" rx="20" fill="hsl(240 8% 8%)" stroke="hsl(240 5% 22%)" stroke-width="1.5"/><rect x="132" y="128" width="220" height="16" rx="8" fill="hsl(0 0% 96%)"/><rect x="132" y="160" width="320" height="10" rx="5" fill="hsl(240 5% 46%)"/><rect x="132" y="204" width="248" height="164" rx="12" fill="hsl(240 7% 12%)" stroke="hsl(240 5% 22%)"/><rect x="404" y="204" width="264" height="164" rx="12" fill="hsl(215 45% 14%)" stroke="hsl(212 72% 36%)"/><circle cx="536" cy="286" r="44" fill="none" stroke="hsl(212 100% 62%)" stroke-width="2.5"/><path d="M518 286l13 13 24-26" fill="none" stroke="hsl(212 100% 64%)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
);

const SHOWCASE_BLUEPRINT_OPTICS = buildShowcaseSvgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="hsl(220 20% 96%)"/><circle cx="260" cy="250" r="140" fill="hsl(212 96% 60% / 0.22)"/><circle cx="540" cy="250" r="140" fill="hsl(262 84% 62% / 0.2)"/><rect x="180" y="140" width="440" height="220" rx="28" fill="hsl(0 0% 100% / 0.58)" stroke="hsl(0 0% 100% / 0.85)" stroke-width="2"/><line x1="224" y1="214" x2="576" y2="214" stroke="hsl(240 8% 12% / 0.16)" stroke-width="1.5"/><rect x="224" y="242" width="160" height="14" rx="7" fill="hsl(240 10% 12%)"/><rect x="224" y="270" width="260" height="10" rx="5" fill="hsl(240 5% 44%)"/></svg>`
);

function FoundationsExtendedExhibits({
  locale,
  onToast,
}: {
  locale: "zh" | "en";
  onToast: (tone: ToneToastItem["tone"]) => void;
}) {
  const isZh = locale === "zh";
  const [togglePin, setTogglePin] = React.useState(true);
  const [formatMarks, setFormatMarks] = React.useState<string[]>(["bold", "code"]);
  const [alignVal, setAlignVal] = React.useState<string[]>(["left"]);
  const [rangeSlider, setRangeSlider] = React.useState<[number, number]>([20, 76]);
  const [checkGroupVal, setCheckGroupVal] = React.useState<string[]>(["wal", "tls"]);
  const [ratingVal, setRatingVal] = React.useState(4.5);
  const [circleRating, setCircleRating] = React.useState(4);
  const [ringPct, setRingPct] = React.useState(76);
  const [queueItems, setQueueItems] = React.useState([
    { id: "q1", name: "hkg-edge-01", meta: "34 ms" },
    { id: "q2", name: "sin-edge-02", meta: "39 ms" },
    { id: "q3", name: "nrt-edge-03", meta: "46 ms" },
  ]);
  const [panelStep, setPanelStep] = React.useState(0);
  const [panelDir, setPanelDir] = React.useState(1);
  const [tocVariant, setTocVariant] = React.useState<"rail" | "floating">("rail");
  const [tocActiveId, setTocActiveId] = React.useState("toc-optics");
  const [inlineTitle, setInlineTitle] = React.useState(
    isZh ? "边缘路由 v2.8 发布说明" : "Edge Router v2.8 Release Notes"
  );
  const [inlineNote, setInlineNote] = React.useState(
    isZh
      ? "点击即可原地编辑多行说明，支持中文输入法组合守卫与 ⌘/Ctrl+Enter 提交。"
      : "Click to edit multiline notes inline with CJK IME guards and Cmd/Ctrl+Enter commit."
  );

  const tocItems = React.useMemo<ToneTocItem[]>(
    () => [
      { id: "toc-overview", title: isZh ? "架构概览" : "Architecture Overview", depth: 0 },
      {
        id: "toc-optics",
        title: isZh ? "中性液态玻璃光学" : "Neutral Liquid Glass",
        depth: 1,
        badge: "v12",
      },
      { id: "toc-cjk", title: isZh ? "CJK 排印微调" : "CJK Micro-Typography", depth: 1 },
      { id: "toc-native", title: isZh ? "原生平台桥接" : "Native Bridges", depth: 0 },
    ],
    [isZh]
  );

  const panelSlides = React.useMemo(
    () => [
      {
        title: isZh ? "01 · 纸面内容承载" : "01 · Paper Content Plane",
        body: isZh
          ? "纯白与深黑中性纸面承载高密度阅读、表单与表格，确保 19.9:1 文字对比度。"
          : "Pure light and obsidian paper planes carry dense reading, forms, and tables at 19.9:1 contrast.",
      },
      {
        title: isZh ? "02 · 液态玻璃浮控" : "02 · Floating Liquid Glass",
        body: isZh
          ? "浮层、菜单与胶囊控件自动叠加中性模糊与 45° 菲涅尔高光，嵌套玻璃自动降级实色。"
          : "Popovers, menus, and pills layer neutral blur + 45° Fresnel rim; nested glass degrades cleanly.",
      },
      {
        title: isZh ? "03 · 移动端自适应降级" : "03 · Adaptive Mobile Fallback",
        body: isZh
          ? "小屏视口下菜单与选择器自动切入底部 ToneSheet 抽屉与 44px 触控热区。"
          : "Menus and pickers adapt automatically to bottom ToneSheet drawers with 44px touch targets.",
      },
    ],
    [isZh]
  );

  return (
    <>
      <Exhibit
        title={isZh ? "按钮变体矩阵、分裂按钮与工具栏" : "Button Matrix, Split Button & Toolbar"}
      >
        <div className="space-y-5">
          {/* Soft variants & sizes + disabled/loading */}
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton variant="soft" size="sm">
              {isZh ? "柔和 Soft" : "Soft"}
            </ToneButton>
            <ToneButton variant="soft-accent" size="sm">
              {isZh ? "强调柔底" : "Soft Accent"}
            </ToneButton>
            <ToneButton variant="soft-danger" size="sm">
              {isZh ? "危险柔底" : "Soft Danger"}
            </ToneButton>
            <ToneButton variant="link" size="sm">
              {isZh ? "文本链接" : "Link"}
            </ToneButton>
            <span aria-hidden="true" className="mx-1 h-4 w-px bg-[var(--tone-border)]" />
            <ToneButton variant="outline" size="xs">
              XS
            </ToneButton>
            <ToneButton variant="outline" size="sm">
              SM
            </ToneButton>
            <ToneButton variant="outline" size="md">
              MD
            </ToneButton>
            <ToneButton variant="outline" size="lg">
              LG
            </ToneButton>
            <ToneButton variant="primary" size="sm" loading>
              {isZh ? "同步中" : "Syncing"}
            </ToneButton>
            <ToneButton variant="outline" size="sm" disabled>
              {isZh ? "已禁用" : "Disabled"}
            </ToneButton>
          </div>

          <ToneSeparator />

          {/* ButtonGroup + SplitButton */}
          <div className="flex flex-wrap items-center gap-3">
            <ToneButtonGroup>
              <ToneButton variant="primary" size="sm" onClick={() => onToast("success")}>
                {isZh ? "立即发布" : "Publish"}
              </ToneButton>
              <ToneButton variant="primary" size="sm" onClick={() => onToast("info")}>
                {isZh ? "灰度" : "Canary"}
              </ToneButton>
              <ToneButton variant="primary" size="sm" onClick={() => onToast("info")}>
                {isZh ? "回滚" : "Rollback"}
              </ToneButton>
            </ToneButtonGroup>

            <ToneButtonGroup>
              <ToneButton variant="outline" size="sm">
                {isZh ? "日" : "Day"}
              </ToneButton>
              <ToneButton variant="outline" size="sm">
                {isZh ? "周" : "Week"}
              </ToneButton>
              <ToneButton variant="outline" size="sm">
                {isZh ? "月" : "Month"}
              </ToneButton>
            </ToneButtonGroup>

            <ToneSplitButton
              variant="primary"
              size="sm"
              locale={locale}
              onPrimaryClick={() => onToast("success")}
              items={[
                {
                  id: "sb-draft",
                  label: isZh ? "存为草稿" : "Save as draft",
                  shortcut: "⌘S",
                  onSelect: () => onToast("info"),
                },
                {
                  id: "sb-sched",
                  label: isZh ? "定时发布…" : "Schedule release…",
                  description: isZh ? "指定 UTC 发布窗口" : "Pick UTC rollout window",
                  onSelect: () => onToast("info"),
                },
                { type: "separator" },
                {
                  id: "sb-archive",
                  label: isZh ? "撤销并归档" : "Revert & archive",
                  destructive: true,
                  onSelect: () => onToast("destructive"),
                },
              ]}
            >
              {isZh ? "合并并发布" : "Merge & Ship"}
            </ToneSplitButton>

            <ToneSplitButton
              variant="outline"
              size="sm"
              locale={locale}
              onPrimaryClick={() => onToast("info")}
              items={[
                { id: "exp-json", label: "DTCG JSON", onSelect: () => onToast("info") },
                { id: "exp-swift", label: "SwiftUI Tokens", onSelect: () => onToast("info") },
                { id: "exp-kt", label: "Compose Theme", onSelect: () => onToast("info") },
              ]}
            >
              {isZh ? "导出 Token" : "Export"}
            </ToneSplitButton>
          </div>

          <ToneSeparator />

          {/* Toggle, ToggleGroup & Toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            <ToneToggle
              pressed={togglePin}
              onPressedChange={setTogglePin}
              size="sm"
              ariaLabel={isZh ? "固定顶栏" : "Pin header"}
            >
              <Pin size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{togglePin ? (isZh ? "已固定" : "Pinned") : isZh ? "固定" : "Pin"}</span>
            </ToneToggle>

            <ToneToggleGroup
              multiple
              size="sm"
              value={formatMarks}
              onValueChange={setFormatMarks}
              ariaLabel={isZh ? "文本样式" : "Text formatting"}
              items={[
                {
                  value: "bold",
                  ariaLabel: "Bold",
                  icon: <Bold size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                },
                {
                  value: "italic",
                  ariaLabel: "Italic",
                  icon: <Italic size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                },
                {
                  value: "code",
                  ariaLabel: "Code",
                  icon: <Code size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                },
              ]}
            />

            <ToneToolbar surface="glass" ariaLabel={isZh ? "编辑器工具栏" : "Editor toolbar"}>
              <ToneToolbarGroup>
                <ToneToggleGroup
                  size="sm"
                  value={alignVal}
                  onValueChange={(v) => {
                    if (v.length > 0) setAlignVal(v);
                  }}
                  ariaLabel={isZh ? "对齐方式" : "Alignment"}
                  items={[
                    {
                      value: "left",
                      ariaLabel: "Left",
                      icon: (
                        <AlignLeft size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      ),
                    },
                    {
                      value: "center",
                      ariaLabel: "Center",
                      icon: (
                        <AlignCenter size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      ),
                    },
                    {
                      value: "right",
                      ariaLabel: "Right",
                      icon: (
                        <AlignRight size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      ),
                    },
                  ]}
                />
              </ToneToolbarGroup>
              <ToneToolbarSeparator />
              <ToneToolbarButton onClick={() => onToast("info")}>
                <Share2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{isZh ? "分享" : "Share"}</span>
              </ToneToolbarButton>
            </ToneToolbar>
          </div>
        </div>
      </Exhibit>

      <Exhibit title={isZh ? "区间滑块、多选组与评分" : "Range Slider, Checkbox Group & Rating"}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <ToneSlider<[number, number]>
              value={rangeSlider}
              onValueChange={setRangeSlider}
              min={0}
              max={100}
              step={2}
              tone="accent"
              marks={[
                { value: 0, label: "0%" },
                { value: 50, label: "50%" },
                { value: 100, label: "100%" },
              ]}
              label={isZh ? "灰度带宽区间 (双滑块)" : "Canary Bandwidth Range"}
              formatValue={(v) => `${v}%`}
            />

            <div className="space-y-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                  {isZh ? "单色光学评分 (支持半星)" : "Monochrome Rating (Half-Step)"}
                </span>
                <ToneRating
                  value={ratingVal}
                  onChange={setRatingVal}
                  allowHalf
                  showValue
                  labels={
                    isZh
                      ? ["较差", "一般", "可用", "推荐", "极佳"]
                      : ["Poor", "Fair", "Good", "Great", "Superb"]
                  }
                  locale={locale}
                />
              </div>
              <ToneSeparator />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                  {isZh ? "几何圆点刻度 & 只读态" : "Circle Scale & Read-only"}
                </span>
                <div className="flex items-center gap-4">
                  <ToneRating
                    value={circleRating}
                    onChange={setCircleRating}
                    shape="circle"
                    size="sm"
                    locale={locale}
                  />
                  <ToneRating value={4.5} allowHalf readOnly size="sm" showValue locale={locale} />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ToneCheckboxGroup
              variant="cards"
              label={isZh ? "节点安全基线 (CheckboxGroup)" : "Node Security Baseline"}
              value={checkGroupVal}
              onValueChange={setCheckGroupVal}
              options={[
                {
                  value: "wal",
                  label: isZh ? "单写者 WAL 池" : "Single-Writer WAL",
                  description: isZh
                    ? "隔离读通道，避免写事务阻塞"
                    : "Isolates reader pools from writes",
                  meta: "P99 34ms",
                },
                {
                  value: "tls",
                  label: isZh ? "强制 TLS 1.3 双向认证" : "Strict mTLS 1.3",
                  description: isZh ? "自动续期与边缘证书钉扎" : "Auto-renewal with edge pinning",
                  meta: "Required",
                },
                {
                  value: "audit",
                  label: isZh ? "全链路结构化审计日志" : "Structured Audit Trail",
                  description: isZh ? "保留 90 天防篡改事件流" : "90-day tamper-evident event log",
                  meta: "Optional",
                },
              ]}
            />
          </div>
        </div>
      </Exhibit>

      <Exhibit
        title={isZh ? "光学圆环、刻槽量表与加载指示" : "Progress Ring, Segmented Meter & Spinner"}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="space-y-4 md:col-span-6">
            <div className="flex flex-wrap items-center gap-4">
              <ToneProgressRing value={ringPct} size="xs" tone="default" />
              <ToneProgressRing value={ringPct} size="sm" tone="accent" />
              <ToneProgressRing value={ringPct} size="md" tone="auto" showValue />
              <ToneProgressRing value={ringPct} size="lg" tone="auto" showValue />
              <ToneProgressRing indeterminate size="md" tone="default" />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {[24, 58, 76, 94].map((v) => (
                <ToneButton
                  key={v}
                  variant={ringPct === v ? "primary" : "outline"}
                  size="xs"
                  onClick={() => setRingPct(v)}
                >
                  {v}%
                </ToneButton>
              ))}
              <ToneSeparator orientation="vertical" className="mx-1 h-4" />
              <ToneSpinner size="xs" />
              <ToneSpinner size="sm" />
              <ToneSpinner size="md" label={isZh ? "校验中" : "Verifying"} locale={locale} />
            </div>
          </div>

          <div className="space-y-4 md:col-span-6">
            <ToneMeter
              value={82}
              min={0}
              max={100}
              segments={12}
              tone="auto"
              thresholds={[
                { value: 70, tone: "warning", label: "70%" },
                { value: 90, tone: "danger", label: "90%" },
              ]}
              label={isZh ? "存储配额 (12 段刻槽 + 阈值线)" : "Storage Quota (12 Segments)"}
              showValue
            />
            <ToneProgress
              indeterminate
              tone="accent"
              size="sm"
              label={isZh ? "后台索引重建 (Indeterminate)" : "Background Index Rebuild"}
            />
          </div>
        </div>
      </Exhibit>

      <Exhibit
        title={isZh ? "容器、滚动区、比例框与微动效" : "Cards, Scroll Area, Aspect Ratio & Motion"}
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <ToneCard variant="subtle">
              <ToneCardHeader>
                <ToneCardTitle>
                  {isZh ? "组合式卡片 (ToneCard)" : "Compound ToneCard"}
                </ToneCardTitle>
                <ToneCardDescription>
                  {isZh
                    ? "同心圆角容器，支持头部动作槽与底部对齐。"
                    : "Concentric radius card with action & footer slots."}
                </ToneCardDescription>
                <ToneCardAction>
                  <ToneBadge tone="accent">v12</ToneBadge>
                </ToneCardAction>
              </ToneCardHeader>
              <ToneCardContent>
                <ToneScrollArea className="h-28 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
                  <div className="space-y-1.5 font-mono text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]">
                    <div>09:41:02 [HKG] WAL checkpoint completed in 3.2ms</div>
                    <div>09:41:05 [SIN] Route cache warm · hit=98.4%</div>
                    <div>09:41:08 [NRT] TLS session ticket rotated</div>
                    <div>09:41:11 [SJC] Replica lag 0.4ms · healthy</div>
                    <div>09:41:14 [FRA] Edge bundle verified sha256:9f2a</div>
                    <div>09:41:17 [LHR] Heartbeat ok · 1,284 active sockets</div>
                  </div>
                </ToneScrollArea>
              </ToneCardContent>
              <ToneCardFooter className="justify-between">
                <span className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                  ToneScrollArea · fadeEdges
                </span>
                <ToneButton variant="outline" size="xs" onClick={() => onToast("info")}>
                  {isZh ? "导出日志" : "Export"}
                </ToneButton>
              </ToneCardFooter>
            </ToneCard>

            <div className="grid grid-cols-2 gap-3">
              <ToneAspectRatio
                ratio={16 / 9}
                className="flex items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
              >
                <span className="tone-tabular font-mono text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                  16 : 9
                </span>
              </ToneAspectRatio>
              <ToneAspectRatio
                ratio={4 / 3}
                className="flex items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
              >
                <span className="tone-tabular font-mono text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                  4 : 3
                </span>
              </ToneAspectRatio>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "弹性重排列表 (ToneAnimatedList)" : "Spring Reflow List"}
                </span>
                <div className="flex items-center gap-1.5">
                  <ToneButton
                    variant="outline"
                    size="xs"
                    onClick={() =>
                      setQueueItems((prev) => [
                        {
                          id: `q-${Date.now()}`,
                          name: `edge-node-${String(prev.length + 1).padStart(2, "0")}`,
                          meta: `${28 + ((prev.length * 7) % 24)} ms`,
                        },
                        ...prev,
                      ])
                    }
                  >
                    <Plus size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{isZh ? "追加" : "Add"}</span>
                  </ToneButton>
                  <ToneButton
                    variant="ghost"
                    size="xs"
                    onClick={() => setQueueItems((prev) => [...prev].reverse())}
                  >
                    <Shuffle size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </ToneButton>
                </div>
              </div>
              <ToneAnimatedList className="space-y-1.5">
                {queueItems.slice(0, 4).map((item) => (
                  <ToneAnimatedItem key={item.id}>
                    <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-[length:var(--tone-text-xs)]">
                      <span className="font-mono text-[var(--tone-ink)]">{item.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="tone-tabular text-[var(--tone-ink-faint)]">
                          {item.meta}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setQueueItems((prev) => prev.filter((x) => x.id !== item.id))
                          }
                          className="tone-focus cursor-pointer text-[var(--tone-ink-faint)] hover:text-[var(--tone-danger-ink)]"
                          aria-label={isZh ? "移除" : "Remove"}
                        >
                          <Trash2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        </button>
                      </div>
                    </div>
                  </ToneAnimatedItem>
                ))}
              </ToneAnimatedList>
            </div>

            <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "方向滑移面板 (ToneTransitionPanel)" : "Directional Transition Panel"}
                </span>
                <div className="flex items-center gap-1">
                  {panelSlides.map((_, idx) => (
                    <ToneButton
                      key={idx}
                      variant={panelStep === idx ? "primary" : "outline"}
                      size="xs"
                      onClick={() => {
                        setPanelDir(idx >= panelStep ? 1 : -1);
                        setPanelStep(idx);
                      }}
                    >
                      0{idx + 1}
                    </ToneButton>
                  ))}
                </div>
              </div>
              <ToneTransitionPanel activeKey={panelStep} direction={panelDir}>
                <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
                  <div className="text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                    {panelSlides[panelStep]!.title}
                  </div>
                  <p className="mt-1 text-[length:var(--tone-text-xs)] leading-relaxed text-[var(--tone-ink-muted)]">
                    {panelSlides[panelStep]!.body}
                  </p>
                </div>
              </ToneTransitionPanel>
            </div>
          </div>
        </div>
      </Exhibit>

      <Exhibit
        title={
          isZh ? "语义标注、页内目录与原地编辑 (L1)" : "Callouts, ScrollSpy TOC & Inline Edit (L1)"
        }
        action={
          <ToneSegmentedControl<"rail" | "floating">
            size="sm"
            value={tocVariant}
            onChange={setTocVariant}
            options={[
              { value: "rail", label: "Rail" },
              { value: "floating", label: "Floating Glass" },
            ]}
          />
        }
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            <div className="space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5">
              <div className="text-[length:var(--tone-text-2xs)] font-medium tracking-[var(--tone-tracking-wide)] text-[var(--tone-ink-faint)] uppercase">
                {isZh
                  ? "点击即改 · 零基线抖动 (ToneInlineEdit)"
                  : "Click-to-edit · Zero baseline shift"}
              </div>
              <ToneInlineEdit
                value={inlineTitle}
                onSave={(next) => {
                  setInlineTitle(next);
                  onToast("success");
                }}
                size="lg"
                allowEmpty={false}
                locale={locale}
              />
              <ToneInlineEdit
                value={inlineNote}
                onSave={(next) => {
                  setInlineNote(next);
                  onToast("info");
                }}
                multiline
                locale={locale}
              />
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <ToneCallout variant="note" locale={locale}>
                {isZh
                  ? "中性纸面承载正文与表单，液态玻璃仅用于浮空操控。"
                  : "Paper carries content; glass floats on controls."}
              </ToneCallout>
              <ToneCallout variant="tip" locale={locale}>
                {isZh
                  ? "等宽数字自动启用 tabular-nums 与 Geist Mono ss09 斜杠零。"
                  : "Monospace digits enable tabular-nums & ss09 slashed zero."}
              </ToneCallout>
              <ToneCallout variant="important" collapsible defaultOpen locale={locale}>
                {isZh
                  ? "所有交互组件均内置 useReducedMotion() 与中文 IME 守卫。"
                  : "Every interactive primitive enforces reduced-motion & IME guards."}
              </ToneCallout>
              <ToneCallout variant="warning" locale={locale}>
                {isZh
                  ? "浅色背景上的强调文字请使用 --tone-accent-ink 以满足 AA 对比度。"
                  : "Use --tone-accent-ink for accent text on light paper."}
              </ToneCallout>
              <ToneCallout variant="caution" locale={locale}>
                {isZh
                  ? "删除主写者节点前请先将租约切换至备用区域。"
                  : "Fail over the primary writer lease before removing nodes."}
              </ToneCallout>
              <ToneCallout
                variant="quote"
                cite={isZh ? "Tone UI 空间工艺守则 §1" : "Tone UI Spatial Craft §1"}
                locale={locale}
              >
                {isZh
                  ? "克制不是删减功能，而是让每一像素的层次都有物理依据。"
                  : "Restraint is giving every pixel of elevation a physical reason."}
              </ToneCallout>
            </div>
          </div>

          <div className="lg:col-span-4">
            <ToneToc
              items={tocItems}
              variant={tocVariant}
              activeId={tocActiveId}
              onActiveChange={setTocActiveId}
              mobileTrigger={false}
              locale={locale}
            />
          </div>
        </div>
      </Exhibit>
    </>
  );
}

function FormsExtendedExhibits({
  locale,
  onToast,
}: {
  locale: "zh" | "en";
  onToast: (tone: ToneToastItem["tone"]) => void;
}) {
  const isZh = locale === "zh";
  const [domainHost, setDomainHost] = React.useState("api-hkg");
  const [quotaVal, setQuotaVal] = React.useState<number | null>(128);
  const [concurrencyVal, setConcurrencyVal] = React.useState<number | null>(16);
  const [formEmail, setFormEmail] = React.useState("ops@tonenote.dev");
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});

  const [comboOptions, setComboOptions] = React.useState([
    { value: "hkg", label: "HKG · Hong Kong", group: "APAC", count: 14 },
    { value: "sin", label: "SIN · Singapore", group: "APAC", count: 11 },
    { value: "nrt", label: "NRT · Tokyo", group: "APAC", count: 9 },
    { value: "sjc", label: "SJC · San Jose", group: "Americas", count: 16 },
    { value: "fra", label: "FRA · Frankfurt", group: "Europe", count: 8 },
  ]);
  const [comboV2Val, setComboV2Val] = React.useState<string[]>(["hkg", "sin", "sjc"]);

  const [calMode, setCalMode] = React.useState<"single" | "range">("single");
  const [calDate, setCalDate] = React.useState("2026-12-06");
  const [calRange, setCalRange] = React.useState<{ from?: string; to?: string }>({
    from: "2026-12-04",
    to: "2026-12-10",
  });
  const [timeVal, setTimeVal] = React.useState("14:30");
  const [use12h, setUse12h] = React.useState(false);
  const [dateTimeVal, setDateTimeVal] = React.useState("2026-12-06T14:30");

  const [treeVal, setTreeVal] = React.useState<string[]>(["edge-wal", "auth-mtls"]);
  const [cascaderVal, setCascaderVal] = React.useState<string[]>(["apac", "hkg", "hkg-01"]);

  const [pinCode, setPinCode] = React.useState("A94K20");
  const [mentionText, setMentionText] = React.useState(
    isZh
      ? "请 @林知夏 复核 #edge-wal 并执行 /verify "
      : "Ask @Alex to review #edge-wal and run /verify "
  );
  const [lastMention, setLastMention] = React.useState("");
  const [pickedColor, setPickedColor] = React.useState("oklch(0.606 0.214 256.4)");
  const [shortcutVal, setShortcutVal] = React.useState("mod+shift+k");

  const treeNodes = React.useMemo<ToneTreeSelectNode[]>(
    () => [
      {
        value: "infra",
        label: isZh ? "基础设施层" : "Infrastructure",
        selectable: false,
        children: [
          { value: "edge-wal", label: "edge-sqlite-wal", badge: "v2.8" },
          { value: "edge-dns", label: "anycast-dns", badge: "12 POP" },
        ],
      },
      {
        value: "security",
        label: isZh ? "安全与认证" : "Security & Auth",
        selectable: false,
        children: [
          { value: "auth-mtls", label: "mtls-gateway" },
          { value: "auth-kms", label: "kms-envelope" },
        ],
      },
    ],
    [isZh]
  );

  const cascaderOptions = React.useMemo<ToneCascaderOption[]>(
    () => [
      {
        value: "apac",
        label: isZh ? "亚太区 APAC" : "APAC",
        children: [
          {
            value: "hkg",
            label: isZh ? "香港 HKG" : "Hong Kong",
            children: [
              { value: "hkg-01", label: "hkg-zone-a" },
              { value: "hkg-02", label: "hkg-zone-b" },
            ],
          },
          {
            value: "sin",
            label: isZh ? "新加坡 SIN" : "Singapore",
            children: [{ value: "sin-01", label: "sin-zone-a" }],
          },
        ],
      },
      {
        value: "eu",
        label: isZh ? "欧洲区 EU" : "Europe",
        children: [
          {
            value: "fra",
            label: isZh ? "法兰克福 FRA" : "Frankfurt",
            children: [{ value: "fra-01", label: "fra-zone-a" }],
          },
        ],
      },
    ],
    [isZh]
  );

  const mentionItems = React.useMemo<ToneMentionItem[]>(
    () => [
      {
        id: "u1",
        trigger: "@",
        label: isZh ? "林知夏" : "Lin Zhixia",
        description: "Design Systems",
        group: isZh ? "成员" : "People",
      },
      {
        id: "u2",
        trigger: "@",
        label: isZh ? "周明远" : "Zhou Mingyuan",
        description: "Edge Runtime",
        group: isZh ? "成员" : "People",
      },
      {
        id: "t1",
        trigger: "#",
        label: "edge-wal",
        description: isZh ? "单写者连接池" : "Single-writer WAL",
        group: isZh ? "话题" : "Topics",
      },
      {
        id: "t2",
        trigger: "#",
        label: "liquid-glass",
        description: isZh ? "中性玻璃光学" : "Neutral glass optics",
        group: isZh ? "话题" : "Topics",
      },
      {
        id: "c1",
        trigger: "/",
        label: "verify",
        description: isZh ? "运行回归校验套件" : "Run regression suite",
        group: isZh ? "指令" : "Commands",
      },
      {
        id: "c2",
        trigger: "/",
        label: "deploy",
        description: isZh ? "推送灰度发布" : "Trigger canary deploy",
        group: isZh ? "指令" : "Commands",
      },
    ],
    [isZh]
  );

  return (
    <>
      <Exhibit title={isZh ? "输入组合、数字步进与表单校验" : "Input Group, Number Field & Form"}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="space-y-1.5">
              <ToneLabel htmlFor="showcase-domain-input" required>
                {isZh ? "边缘域名 (ToneInputGroup)" : "Edge Domain (InputGroup)"}
              </ToneLabel>
              <ToneInputGroup>
                <ToneInputGroupAddon align="inline-start">
                  <ToneInputGroupText>https://</ToneInputGroupText>
                </ToneInputGroupAddon>
                <ToneInput
                  id="showcase-domain-input"
                  value={domainHost}
                  onChange={(e) => setDomainHost(e.target.value)}
                />
                <ToneInputGroupAddon align="inline-end">
                  <ToneInputGroupText>.tonenote.dev</ToneInputGroupText>
                </ToneInputGroupAddon>
              </ToneInputGroup>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ToneNumberField
                value={quotaVal}
                onValueChange={setQuotaVal}
                min={8}
                max={1024}
                step={8}
                layout="split"
                suffix="GB"
                label={isZh ? "存储配额 (左右拖拽标签)" : "Storage (Scrub Label)"}
                locale={locale}
              />
              <ToneNumberField
                value={concurrencyVal}
                onValueChange={setConcurrencyVal}
                min={1}
                max={128}
                step={1}
                layout="stacked"
                suffix="pool"
                label={isZh ? "只读通道 (Stacked)" : "Reader Pool (Stacked)"}
                locale={locale}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <ToneInput size="sm" surface="subtle" defaultValue="SM · Subtle" />
              <ToneInput
                size="sm"
                defaultValue="invalid_port"
                error={isZh ? "端口需为 1–65535" : "Port must be 1–65535"}
              />
              <ToneInput size="sm" defaultValue={isZh ? "只读锁定" : "Locked"} disabled />
            </div>
          </div>

          <div className="lg:col-span-6">
            <ToneForm
              errors={formErrors}
              onSubmit={(e) => {
                e.preventDefault();
                if (!formEmail.includes("@")) {
                  setFormErrors({
                    contactEmail: isZh ? "请输入有效的告警邮箱地址" : "Enter a valid alert email",
                  });
                  onToast("destructive");
                  return;
                }
                setFormErrors({});
                onToast("success");
              }}
            >
              <ToneFieldset
                variant="card"
                legend={
                  isZh ? "告警联系人 (ToneForm + ToneFieldset)" : "Alert Contact (Form & Fieldset)"
                }
                description={
                  isZh
                    ? "提交时自动同步 ToneField 错误上下文。"
                    : "Syncs validation errors through ToneField context."
                }
              >
                <div className="space-y-3">
                  <ToneField
                    name="contactEmail"
                    label={isZh ? "值班邮箱" : "On-call Email"}
                    required
                    description={
                      isZh
                        ? "清空 @ 符号提交可验证错误态"
                        : "Remove @ and submit to test error state"
                    }
                  >
                    <ToneInput
                      name="contactEmail"
                      value={formEmail}
                      onChange={(e) => {
                        setFormEmail(e.target.value);
                        if (formErrors.contactEmail) setFormErrors({});
                      }}
                    />
                  </ToneField>
                  <div className="flex justify-end gap-2">
                    <ToneButton
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setFormEmail("invalid-email");
                        setFormErrors({
                          contactEmail: isZh ? "邮箱格式无效，缺少 @" : "Missing @ symbol",
                        });
                      }}
                    >
                      {isZh ? "触发校验错误" : "Trigger Error"}
                    </ToneButton>
                    <ToneButton type="submit" variant="primary" size="sm">
                      {isZh ? "保存配置" : "Save"}
                    </ToneButton>
                  </div>
                </div>
              </ToneFieldset>
            </ToneForm>
          </div>
        </div>
      </Exhibit>

      <Exhibit
        title={
          isZh
            ? "独立日历、时间/日期时间与层级选择 (L1 + v2)"
            : "Calendar, Time/DateTime & Hierarchy Pickers (L1 + v2)"
        }
        action={
          <ToneSegmentedControl<"single" | "range">
            size="sm"
            value={calMode}
            onChange={setCalMode}
            options={[
              { value: "single", label: isZh ? "单日" : "Single" },
              { value: "range", label: isZh ? "区间" : "Range" },
            ]}
          />
        }
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            {calMode === "single" ? (
              <ToneCalendar value={calDate} onChange={setCalDate} locale={locale} />
            ) : (
              <ToneCalendar
                mode="range"
                rangeValue={calRange}
                onRangeChange={setCalRange}
                locale={locale}
              />
            )}
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <ToneLabel>{isZh ? "时间选择 (ToneTimePicker)" : "Time Picker"}</ToneLabel>
                  <button
                    type="button"
                    onClick={() => setUse12h((v) => !v)}
                    className="tone-focus cursor-pointer text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-accent-ink)] hover:underline"
                  >
                    {use12h ? "12h" : "24h"}
                  </button>
                </div>
                <ToneTimePicker
                  value={timeVal}
                  onChange={setTimeVal}
                  use12Hour={use12h}
                  minuteStep={5}
                  clearable
                  locale={locale}
                />
              </div>

              <div className="space-y-1.5">
                <ToneLabel>
                  {isZh ? "日期时间 (ToneDateTimePicker)" : "Date & Time Picker"}
                </ToneLabel>
                <ToneDateTimePicker
                  value={dateTimeVal}
                  onChange={setDateTimeVal}
                  minuteStep={5}
                  clearable
                  locale={locale}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <ToneLabel>{isZh ? "树选择 (ToneTreeSelect)" : "Tree Select"}</ToneLabel>
                <ToneTreeSelect
                  nodes={treeNodes}
                  value={treeVal}
                  onChange={(v) => setTreeVal(Array.isArray(v) ? v : v ? [v] : [])}
                  multiple
                  defaultExpandAll
                  locale={locale}
                />
              </div>

              <div className="space-y-1.5">
                <ToneLabel>{isZh ? "Finder 级联 (ToneCascader)" : "Finder Cascader"}</ToneLabel>
                <ToneCascader
                  options={cascaderOptions}
                  value={cascaderVal}
                  onChange={(path) => setCascaderVal(path)}
                  locale={locale}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <ToneLabel>
                {isZh ? "分组 + 可创建组合框 (Combobox v2)" : "Grouped & Creatable Combobox v2"}
              </ToneLabel>
              <ToneCombobox
                multiple
                creatable
                maxVisibleTags={2}
                options={comboOptions}
                value={comboV2Val}
                onChange={(v) => setComboV2Val(Array.isArray(v) ? v : [v])}
                onCreate={(label) => {
                  const slug = label.toLowerCase().replace(/\s+/g, "-");
                  setComboOptions((prev) => [
                    ...prev,
                    { value: slug, label, group: "Custom", count: 1 },
                  ]);
                  setComboV2Val((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
                  onToast("success");
                }}
                placeholder={isZh ? "搜索或输入新区域回车创建..." : "Search or type to create..."}
                locale={locale}
              />
            </div>
          </div>
        </div>
      </Exhibit>

      <Exhibit
        title={
          isZh
            ? "提及输入、广色域取色、掩码 PIN 与录键 (L1 + L3)"
            : "Mentions, OKLCH Color, Masked PIN & Shortcut Recorder"
        }
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-6">
            <ToneLabel>
              {isZh ? "实时提及输入 (键入 @ / # / /)" : "Mention Input (Type @, #, or /)"}
            </ToneLabel>
            <ToneMentionInput
              value={mentionText}
              onChange={setMentionText}
              items={mentionItems}
              rows={3}
              onSelectMention={(sel) => setLastMention(`${sel.trigger}${sel.item.label}`)}
              locale={locale}
            />
            {lastMention && (
              <p className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                {isZh ? `最近插入：${lastMention}` : `Last inserted: ${lastMention}`}
              </p>
            )}
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <ToneLabel>
                  {isZh ? "广色域取色器 (OKLCH / HEX)" : "Wide-Gamut Color Picker"}
                </ToneLabel>
                <ToneColorPicker
                  value={pickedColor}
                  onChange={setPickedColor}
                  defaultFormat="oklch"
                  locale={locale}
                />
              </div>

              <div className="space-y-1.5">
                <ToneLabel>
                  {isZh ? "快捷键录制器 (ToneShortcutRecorder)" : "Shortcut Recorder"}
                </ToneLabel>
                <ToneShortcutRecorder
                  value={shortcutVal}
                  onChange={setShortcutVal}
                  conflictKeys={["mod+k"]}
                  onConflict={() => onToast("destructive")}
                  locale={locale}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <ToneLabel>
                {isZh
                  ? "掩码字母数字 PIN (ToneOtpInput mask + separator)"
                  : "Masked Alphanumeric PIN"}
              </ToneLabel>
              <ToneOtpInput
                length={6}
                type="alphanumeric"
                mask
                separator
                value={pinCode}
                onChange={setPinCode}
              />
            </div>
          </div>
        </div>
      </Exhibit>
    </>
  );
}

function OverlaysExtendedExhibits({
  locale,
  onToast,
}: {
  locale: "zh" | "en";
  onToast: (tone: ToneToastItem["tone"]) => void;
}) {
  const isZh = locale === "zh";
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [lightboxIndex, setLightboxIndex] = React.useState(0);
  const [bannerVisible, setBannerVisible] = React.useState(true);
  const [verticalTab, setVerticalTab] = React.useState("tokens");
  const [stepperOrient, setStepperOrient] = React.useState<"horizontal" | "vertical">("horizontal");
  const [stepperPos, setStepperPos] = React.useState(1);
  const [quietHours, setQuietHours] = React.useState(false);
  const [notifications, setNotifications] = React.useState<ToneNotificationItem[]>([
    {
      id: "n1",
      title: isZh ? "林知夏在 RFC-012 提及了你" : "Maya Lin mentioned you in RFC-012",
      body: isZh
        ? "确认中性液态玻璃默认关闭 RGB 色散。"
        : "Confirmed zero-dispersion neutral glass default.",
      category: "mention",
      timestamp: isZh ? "2 分钟前" : "2m ago",
      read: false,
      actor: isZh ? "林知夏" : "Maya Lin",
      actionLabel: isZh ? "查看" : "View",
      onAction: () => onToast("info"),
    },
    {
      id: "n2",
      title: isZh ? "v2.8.1 边缘构建待审批" : "v2.8.1 edge build awaiting approval",
      body: "HKG · SIN · NRT · 30/30 checks passed",
      category: "approval",
      timestamp: isZh ? "14 分钟前" : "14m ago",
      read: false,
      actionLabel: isZh ? "批准" : "Approve",
      onAction: () => onToast("success"),
    },
    {
      id: "n3",
      title: isZh ? "TLS 证书已完成自动轮换" : "TLS certificates rotated automatically",
      category: "system",
      timestamp: isZh ? "1 小时前" : "1h ago",
      read: true,
    },
  ]);

  const lightboxItems = React.useMemo<ToneLightboxItem[]>(
    () => [
      {
        src: SHOWCASE_BLUEPRINT_LIGHT,
        title: isZh ? "浅色纸面架构图" : "Light Paper Blueprint",
        caption: "Radix Sand #FDFDFC · 14-step warm-neutral ladder",
      },
      {
        src: SHOWCASE_BLUEPRINT_DARK,
        title: isZh ? "深黑曜石架构图" : "Obsidian Dark Blueprint",
        caption: "Radix Sand Dark #111110 · 5-step elevation",
      },
      {
        src: SHOWCASE_BLUEPRINT_OPTICS,
        title: isZh ? "浮空液态玻璃光学层" : "Floating Liquid Glass Optics",
        caption: "Neutral backdrop-filter · 45° Fresnel rim",
      },
    ],
    [isZh]
  );

  return (
    <>
      <Exhibit
        title={
          isZh ? "应用菜单栏、导航菜单与通知中心" : "Menubar, Navigation Menu & Notification Center"
        }
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ToneMenubar
              menus={[
                {
                  id: "file",
                  label: isZh ? "文件" : "File",
                  items: [
                    {
                      id: "f-new",
                      label: isZh ? "新建规范" : "New Spec",
                      shortcut: "⌘N",
                      onSelect: () => onToast("info"),
                    },
                    {
                      id: "f-exp",
                      label: isZh ? "导出原生 Token" : "Export Native Tokens",
                      shortcut: "⌘E",
                      onSelect: () => onToast("success"),
                    },
                  ],
                },
                {
                  id: "view",
                  label: isZh ? "视图" : "View",
                  items: [
                    {
                      id: "v-grid",
                      label: isZh ? "显示精密网格" : "Show Precision Grid",
                      shortcut: "⌘'",
                      onSelect: () => onToast("info"),
                    },
                    {
                      id: "v-solid",
                      label: isZh ? "减弱透明度模式" : "Solid Paper Mode",
                      onSelect: () => onToast("info"),
                    },
                  ],
                },
              ]}
            />

            <ToneNavigationMenu
              items={[
                {
                  id: "nav-arch",
                  label: isZh ? "五层架构" : "Architecture",
                  columns: 2,
                  links: [
                    {
                      title: isZh ? "L0 令牌层" : "L0 Foundations",
                      description: isZh
                        ? "14 阶中性色与 Geist 排版"
                        : "14-step Zinc & Geist typography",
                      onSelect: () => onToast("info"),
                    },
                    {
                      title: isZh ? "L1 原子原语" : "L1 Primitives",
                      description: isZh ? "79 个独立可安装 UI 原子" : "79 standalone UI primitives",
                      onSelect: () => onToast("info"),
                    },
                    {
                      title: isZh ? "L3 垂直套件" : "L3 Vertical Suites",
                      description: isZh
                        ? "AI Studio · 图表 · SaaS · 门户"
                        : "AI Studio · Charts · SaaS · Editorial",
                      onSelect: () => onToast("info"),
                    },
                    {
                      title: isZh ? "L4 业务区块" : "L4 Blocks",
                      description: isZh
                        ? "10 套数据驱动生产级模板"
                        : "10 production interactive templates",
                      onSelect: () => onToast("info"),
                    },
                  ],
                },
                {
                  id: "nav-native",
                  label: isZh ? "原生桥接" : "Native Bridges",
                  links: [
                    {
                      title: "SwiftUI · iOS 26",
                      description: "ToneTokens.swift · .glassEffect()",
                      onSelect: () => onToast("info"),
                    },
                    {
                      title: "Compose · Android",
                      description: "ToneTheme.kt · RenderEffect",
                      onSelect: () => onToast("info"),
                    },
                    {
                      title: isZh ? "微信小程序" : "WeChat MiniProgram",
                      description: "tone.wxss · Design Tokens",
                      onSelect: () => onToast("info"),
                    },
                  ],
                },
              ]}
            />

            <ToneNotificationCenter
              items={notifications}
              quietHours={quietHours}
              onQuietHoursChange={setQuietHours}
              onMarkRead={(id) =>
                setNotifications((prev) =>
                  prev.map((n) => (n.id === id ? { ...n, read: true } : n))
                )
              }
              onMarkAllRead={() =>
                setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
              }
              locale={locale}
            />
          </div>
        </div>
      </Exhibit>

      <Exhibit title={isZh ? "页面横幅与语义告警全矩阵" : "Banner & Full Alert Semantic Matrix"}>
        <div className="space-y-3">
          {bannerVisible ? (
            <ToneBanner
              tone="info"
              title={
                isZh
                  ? "Tone UI v12.0 空间工艺规范已就绪"
                  : "Tone UI v12.0 Spatial Craft Standard is live"
              }
              dismissible
              onDismiss={() => setBannerVisible(false)}
              action={
                <ToneButton variant="outline" size="xs" onClick={() => onToast("success")}>
                  {isZh ? "查看更新" : "Changelog"}
                </ToneButton>
              }
              locale={locale}
            >
              {isZh
                ? "默认中性液态玻璃 + 79 个原子 UI + 10 套生产级 Blocks。"
                : "Neutral Liquid Glass + 79 atomic UIs + 10 production Blocks."}
            </ToneBanner>
          ) : (
            <ToneButton variant="outline" size="xs" onClick={() => setBannerVisible(true)}>
              {isZh ? "恢复页面横幅" : "Restore Banner"}
            </ToneButton>
          )}

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            <ToneAlert tone="neutral" title={isZh ? "中性状态" : "Neutral"}>
              {isZh ? "只读节点已同步至最新快照。" : "Read replica synced to latest snapshot."}
            </ToneAlert>
            <ToneAlert tone="success" title={isZh ? "校验通过" : "Verified"}>
              {isZh ? "30 项回归断言全部通过。" : "All 30 regression assertions passed."}
            </ToneAlert>
            <ToneAlert tone="warning" title={isZh ? "接近配额" : "Near Quota"}>
              {isZh ? "本月边缘带宽已使用 82%。" : "Monthly edge bandwidth at 82%."}
            </ToneAlert>
            <ToneAlert
              tone="destructive"
              title={isZh ? "连接超时" : "Timeout"}
              dismissible
              locale={locale}
            >
              {isZh ? "NRT-03 回源延迟超过 5,000 ms。" : "NRT-03 origin timeout exceeded 5,000 ms."}
            </ToneAlert>
            <ToneAlert tone="ai" title="Agent Digest">
              {isZh
                ? "已自动汇总 4 份 PR 变更与风险等级。"
                : "Summarized 4 PR diffs with risk scores."}
            </ToneAlert>
            <ToneAlert
              tone="info"
              title={isZh ? "可交互提示" : "Actionable"}
              action={
                <ToneButton variant="outline" size="xs" onClick={() => onToast("info")}>
                  {isZh ? "详情" : "Inspect"}
                </ToneButton>
              }
            >
              {isZh ? "支持尾部按钮与关闭动作。" : "Supports trailing action & dismiss."}
            </ToneAlert>
          </div>
        </div>
      </Exhibit>

      <Exhibit
        title={
          isZh ? "垂直选项卡、多态步骤条与折叠原语" : "Vertical Tabs, Stepper Matrix & Collapsible"
        }
        action={
          <ToneSegmentedControl<"horizontal" | "vertical">
            size="sm"
            value={stepperOrient}
            onChange={setStepperOrient}
            options={[
              { value: "horizontal", label: isZh ? "水平" : "Horizontal" },
              { value: "vertical", label: isZh ? "垂直" : "Vertical" },
            ]}
          />
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ToneTabs
                orientation="vertical"
                variant="pill"
                value={verticalTab}
                onChange={setVerticalTab}
                items={[
                  { value: "tokens", label: isZh ? "令牌系统" : "Tokens", badge: "L0" },
                  { value: "glass", label: isZh ? "液态玻璃" : "Liquid Glass", badge: "v12" },
                  { value: "a11y", label: isZh ? "无障碍" : "A11y" },
                ]}
              >
                <ToneTabPanel
                  value="tokens"
                  className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
                >
                  {isZh
                    ? "14 阶 Zinc 中性梯队，亮暗双态通过 WCAG AA/AAA 对比度校准。"
                    : "14-step Zinc neutral ladder verified for WCAG AA/AAA across light & dark."}
                </ToneTabPanel>
                <ToneTabPanel
                  value="glass"
                  className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
                >
                  {isZh
                    ? "默认零 RGB 色散的中性玻璃，支持 prefers-reduced-transparency 一键退回实色。"
                    : "Zero-dispersion neutral glass with solid fallback under reduced transparency."}
                </ToneTabPanel>
                <ToneTabPanel
                  value="a11y"
                  className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
                >
                  {isZh
                    ? "全套基于 @base-ui/react 键盘导航、焦点陷阱与模态栈顶层 Esc 仲裁。"
                    : "Built on @base-ui/react keyboard navigation, focus traps, and modal stack Escape arbitration."}
                </ToneTabPanel>
              </ToneTabs>
            </div>

            <div className="space-y-3 lg:col-span-6">
              <ToneCollapsible
                defaultOpen
                trigger={
                  isZh
                    ? "独立折叠原语 (ToneCollapsible) · 边缘缓存说明"
                    : "Standalone Collapsible · Edge Cache Notes"
                }
                className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
              >
                <p className="text-[length:var(--tone-text-xs)] leading-relaxed text-[var(--tone-ink-muted)]">
                  {isZh
                    ? "适合单段补充参数或诊断明细展开，支持受控与非受控状态。"
                    : "Ideal for single-section technical notes with controlled or uncontrolled open state."}
                </p>
              </ToneCollapsible>

              <ToneAccordion
                type="multiple"
                variant="cards"
                defaultValue={["acc-1"]}
                items={[
                  {
                    id: "acc-1",
                    title: isZh ? "多开卡片手风琴 (multiple)" : "Multi-expand Card Accordion",
                    meta: "Active",
                    content: isZh
                      ? "支持同时展开多个面板，并保留禁用态键盘跳过语义。"
                      : "Supports multiple open panels simultaneously with keyboard skip for disabled rows.",
                  },
                  {
                    id: "acc-2",
                    title: isZh ? "归档策略 (已禁用项)" : "Archive Policy (Disabled)",
                    disabled: true,
                    content: "Locked by workspace policy.",
                  },
                ]}
              />
            </div>
          </div>

          <ToneSeparator />

          <ToneStepper
            orientation={stepperOrient}
            currentIndex={stepperPos}
            onStepClick={setStepperPos}
            steps={[
              {
                id: "st-1",
                label: isZh ? "令牌编译" : "Compile Tokens",
                description: isZh ? "生成 CSS / SwiftUI / Compose" : "Emit CSS, SwiftUI & Compose",
                meta: "0.4s",
              },
              {
                id: "st-2",
                label: isZh ? "对比度校验" : "Contrast Audit",
                description: isZh ? "核验亮暗双态 AA/AAA 指标" : "Verify AA/AAA ratios",
                meta: "Running",
              },
              {
                id: "st-3",
                label: isZh ? "边缘发布" : "Edge Deploy",
                description: isZh ? "推送至 12 区域节点" : "Roll out to 12 regions",
              },
            ]}
          />
        </div>
      </Exhibit>

      <Exhibit
        title={
          isZh
            ? "看图灯箱、对比滑块与原生轮播 (L1)"
            : "Lightbox, Image Compare & Scroll-Snap Carousel (L1)"
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-6">
              <div className="flex items-center justify-between">
                <span className="text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "发丝中轴对比滑块 (ToneImageCompare)" : "Hairline Image Compare"}
                </span>
                <span className="text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]">
                  ← / →
                </span>
              </div>
              <ToneImageCompare
                beforeSrc={SHOWCASE_BLUEPRINT_LIGHT}
                afterSrc={SHOWCASE_BLUEPRINT_DARK}
                beforeLabel={isZh ? "亮色纸面" : "Light Paper"}
                afterLabel={isZh ? "深黑曜石" : "Obsidian Dark"}
                defaultValue={52}
                locale={locale}
              />
            </div>

            <div className="space-y-2.5 lg:col-span-6">
              <div className="flex items-center justify-between">
                <span className="text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "全屏液态玻璃灯箱 (ToneLightbox)" : "Liquid Glass Lightbox"}
                </span>
                <ToneButton
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    setLightboxIndex(0);
                    setLightboxOpen(true);
                  }}
                >
                  <ImageIcon size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "打开看图" : "Open Viewer"}</span>
                </ToneButton>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {lightboxItems.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => {
                      setLightboxIndex(idx);
                      setLightboxOpen(true);
                    }}
                    className="tone-focus tone-hover-card group cursor-pointer overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-left"
                  >
                    <img
                      src={item.src}
                      alt={item.title ?? ""}
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="truncate px-2.5 py-1.5 text-[length:var(--tone-text-2xs)] font-medium text-[var(--tone-ink-secondary)] group-hover:text-[var(--tone-ink)]">
                      {item.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ToneSeparator />

          <div className="space-y-2.5">
            <div className="text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink)]">
              {isZh ? "原生 Scroll Snap 轮播 (ToneCarousel)" : "Native Scroll-Snap Carousel"}
            </div>
            <ToneCarousel slidesPerView={2} gap={14} loop locale={locale}>
              {[
                {
                  tag: "01 · SURFACE",
                  title: isZh ? "纸面与液态玻璃二元律" : "Paper × Liquid Glass Duality",
                  desc: isZh
                    ? "内容留在高对比实色纸面，控制浮于中性玻璃层。"
                    : "Content stays on crisp paper; controls float on neutral glass.",
                },
                {
                  tag: "02 · TYPOGRAPHY",
                  title: isZh ? "Geist Variable + Tone CJK Sans" : "Geist Variable + Tone CJK Sans",
                  desc: isZh
                    ? "96% 视高缩放对齐与 ss09 斜杠零等宽数字。"
                    : "96% CJK metric alignment with ss09 slashed-zero tabular numerals.",
                },
                {
                  tag: "03 · ADAPTIVE",
                  title: isZh ? "跨端原生 Token 与触控降级" : "Native Tokens & Touch Fallback",
                  desc: isZh
                    ? "一套真源覆盖 Web、iOS 26 SwiftUI、Compose 与小程序。"
                    : "One source of truth spanning Web, SwiftUI, Compose, and MiniProgram.",
                },
              ].map((slide) => (
                <div
                  key={slide.tag}
                  className="flex h-36 flex-col justify-between rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-4"
                >
                  <span className="font-mono text-[length:var(--tone-text-2xs)] font-semibold text-[var(--tone-ink-faint)]">
                    {slide.tag}
                  </span>
                  <div className="space-y-1">
                    <div className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]">
                      {slide.title}
                    </div>
                    <p className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                      {slide.desc}
                    </p>
                  </div>
                </div>
              ))}
            </ToneCarousel>
          </div>
        </div>

        <ToneLightbox
          open={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          items={lightboxItems}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          locale={locale}
        />
      </Exhibit>
    </>
  );
}

function DataExtendedExhibits({
  locale,
  onToast,
}: {
  locale: "zh" | "en";
  onToast: (tone: ToneToastItem["tone"]) => void;
}) {
  const isZh = locale === "zh";
  const [tableSort, setTableSort] = React.useState<"asc" | "desc">("asc");
  const [kanbanCards, setKanbanCards] = React.useState<ToneKanbanCard[]>([
    {
      id: "k1",
      columnId: "todo",
      code: "TN-408",
      title: isZh ? "接入 SwiftUI 4 档 Clarity 映射" : "Wire SwiftUI 4-stop clarity map",
      priority: "high",
      assignee: isZh ? "林知夏" : "Maya Lin",
      tags: ["iOS 26"],
    },
    {
      id: "k2",
      columnId: "in_progress",
      code: "TN-412",
      title: isZh ? "WAL 单写者压力基准回归" : "Single-writer WAL load regression",
      priority: "urgent",
      assignee: isZh ? "周明远" : "Daniel Zhou",
      tags: ["Edge", "SQLite"],
    },
    {
      id: "k3",
      columnId: "done",
      code: "TN-401",
      title: isZh ? "Geist Mono ss09 斜杠零校准" : "Calibrate Geist Mono ss09 slashed zero",
      priority: "medium",
      assignee: isZh ? "苏清禾" : "Claire Su",
      tags: ["Typography"],
    },
  ]);

  const [inspectorState, setInspectorState] = React.useState<Record<string, unknown>>({
    serviceName: "edge-router-hkg",
    maxReaders: 8,
    region: "hkg",
    strictTls: true,
  });
  const [inspectorDirty, setInspectorDirty] = React.useState(false);

  const kanbanCols = React.useMemo<ToneKanbanColumn[]>(
    () => [
      { id: "todo", title: isZh ? "待处理" : "Backlog", wipLimit: 4 },
      { id: "in_progress", title: isZh ? "进行中" : "In Progress", wipLimit: 3 },
      { id: "done", title: isZh ? "已完成" : "Done" },
    ],
    [isZh]
  );

  const inspectorSections = React.useMemo<TonePropertySection[]>(
    () => [
      {
        id: "sec-runtime",
        title: isZh ? "运行参数" : "Runtime",
        defaultOpen: true,
        fields: [
          {
            id: "serviceName",
            label: isZh ? "节点名" : "Node",
            kind: "text",
            value: inspectorState.serviceName,
            mono: true,
          },
          {
            id: "maxReaders",
            label: isZh ? "只读池" : "Readers",
            kind: "number",
            value: inspectorState.maxReaders,
            unit: "conn",
          },
          {
            id: "region",
            label: isZh ? "区域" : "Region",
            kind: "select",
            value: inspectorState.region,
            options: [
              { value: "hkg", label: "HKG" },
              { value: "sin", label: "SIN" },
              { value: "nrt", label: "NRT" },
            ],
          },
          {
            id: "strictTls",
            label: "mTLS 1.3",
            kind: "boolean",
            value: inspectorState.strictTls,
          },
        ],
      },
    ],
    [isZh, inspectorState]
  );

  const sortedStaticRows = React.useMemo(() => {
    return [...TABLE_ROWS].sort((a, b) =>
      tableSort === "asc" ? a.p95Ms - b.p95Ms : b.p95Ms - a.p95Ms
    );
  }, [tableSort]);

  const matrixCells = React.useMemo(() => {
    const raw = [
      [28, 32, 41, 36, 30, 26],
      [34, 39, 52, 48, 37, 31],
      [42, 68, 84, 72, 49, 38],
      [29, 35, 44, 41, 34, 28],
    ];
    const out: Array<{ x: number; y: number; value: number }> = [];
    raw.forEach((row, y) => {
      row.forEach((value, x) => out.push({ x, y, value }));
    });
    return out;
  }, []);

  return (
    <>
      <Exhibit
        title={isZh ? "高阶分析图表与图卡容器 (L3 Charts)" : "Advanced Analytics & Chart Card (L3)"}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ToneKpiCard
              label={
                isZh ? "年度续费率 (v2 目标进度 + 钻取)" : "Net Retention (Target + Drill-down)"
              }
              value="118.4%"
              delta="+4.2%"
              deltaTone="success"
              status={
                <ToneBadge tone="success" variant="soft">
                  {isZh ? "达标" : "On Track"}
                </ToneBadge>
              }
              target={{
                current: 118.4,
                goal: 120,
                label: isZh ? "年度目标 120%" : "Annual target 120%",
                showPercent: true,
              }}
              secondaryMetric={{ label: isZh ? "上季度" : "Prev Qtr", value: "114.2%" }}
              onClick={() => onToast("info")}
            />
            <ToneKpiCard
              label={isZh ? "月度推理成本" : "Monthly Inference Spend"}
              value="¥42,180"
              delta="−14.6%"
              deltaTone="success"
              status={
                <ToneBadge tone="accent" variant="soft">
                  WAL Cache
                </ToneBadge>
              }
              target={{
                current: 42180,
                goal: 60000,
                label: isZh ? "月度预算 ¥60k" : "Budget ¥60k",
                showPercent: true,
              }}
              secondaryMetric={{ label: isZh ? "缓存命中" : "Cache Hit", value: "86.4%" }}
              onClick={() => onToast("info")}
            />
          </div>

          <ToneChartCard
            title={
              isZh
                ? "吞吐量与缓存命中率 (ToneComboChart)"
                : "Throughput vs Cache Hit Rate (ComboChart)"
            }
            subtitle={
              isZh
                ? "支持一键切换图表与底层明细表、导出 CSV"
                : "Toggle Chart ↔ Table view or export CSV"
            }
            metric="118.4k"
            delta="+18.2%"
            deltaTone="success"
            onExportCsv={() => onToast("success")}
            tableData={{
              headers: [
                isZh ? "月份" : "Month",
                isZh ? "请求 (k)" : "Req (k)",
                isZh ? "命中率" : "Hit %",
              ],
              rows: [
                ["Q1", "48.2k", "82.1%"],
                ["Q2", "72.4k", "85.6%"],
                ["Q3", "94.0k", "88.4%"],
                ["Q4", "118.4k", "91.2%"],
              ],
            }}
            locale={locale}
          >
            <ToneComboChart
              labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
              height={220}
              barSeries={[
                {
                  id: "req",
                  label: isZh ? "边缘请求 (k)" : "Edge Req (k)",
                  data: [42, 54, 68, 79, 96, 118],
                  colorVar: "var(--tone-chart-1)",
                },
              ]}
              lineSeries={[
                {
                  id: "hit",
                  label: isZh ? "命中率 (%)" : "Hit Rate (%)",
                  data: [76, 80, 83, 86, 89, 91],
                  colorVar: "var(--tone-chart-4)",
                },
              ]}
              leftValueFormatter={(v) => `${v}k`}
              rightValueFormatter={(v) => `${v}%`}
              locale={locale}
            />
          </ToneChartCard>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 lg:col-span-7">
              <div className="mb-3 text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink)]">
                {isZh ? "漏斗转化分析 (ToneFunnelChart)" : "Conversion Funnel (ToneFunnelChart)"}
              </div>
              <ToneFunnelChart
                stages={[
                  {
                    id: "f1",
                    label: isZh ? "访问文档" : "Docs Visit",
                    value: 18400,
                    compareValue: 15200,
                  },
                  {
                    id: "f2",
                    label: isZh ? "安装 CLI" : "CLI Install",
                    value: 6420,
                    compareValue: 5100,
                  },
                  {
                    id: "f3",
                    label: isZh ? "接入生产" : "Production Ship",
                    value: 2180,
                    compareValue: 1640,
                  },
                ]}
                onStageClick={() => onToast("info")}
                locale={locale}
              />
            </div>

            <div className="flex flex-col items-center justify-center gap-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-center gap-6">
                <ToneRadialGauge
                  variant="semi"
                  value={86}
                  min={0}
                  max={100}
                  size={156}
                  label={isZh ? "缓存命中" : "Cache Hit"}
                  sublabel="SLA >= 80%"
                  valueFormatter={(v) => `${v}%`}
                  thresholds={[
                    { value: 60, colorVar: "var(--tone-danger)" },
                    { value: 80, colorVar: "var(--tone-warning)" },
                    { value: 100, colorVar: "var(--tone-success)" },
                  ]}
                />
                <ToneRadialGauge
                  variant="full"
                  value={34}
                  min={0}
                  max={100}
                  size={116}
                  label="P95"
                  valueFormatter={(v) => `${v}ms`}
                />
              </div>
            </div>
          </div>

          <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
            <div className="mb-3 text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink)]">
              {isZh
                ? "区域 × 时段延迟矩阵热力图 (ToneMatrixHeatmap)"
                : "Region × Hour Latency Matrix (ToneMatrixHeatmap)"}
            </div>
            <ToneMatrixHeatmap
              xLabels={["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"]}
              yLabels={["HKG", "SIN", "NRT", "SJC"]}
              cells={matrixCells}
              showValues
              unitLabel="ms"
              valueFormatter={(v) => `${v} ms`}
              onCellClick={() => onToast("info")}
              locale={locale}
            />
          </div>
        </div>
      </Exhibit>

      <Exhibit
        title={
          isZh
            ? "语义表格、键值元数据与 SaaS 工作台 (ToneTable / Descriptions / Kanban / Inspector)"
            : "Semantic Table, Descriptions, Kanban & Inspector"
        }
      >
        <div className="space-y-6">
          <ToneDescriptions
            title={isZh ? "集群摘要 (ToneDescriptions)" : "Cluster Summary"}
            columns={3}
            bordered
            items={[
              { label: isZh ? "集群标识" : "Cluster ID", value: "tone-edge-prod-12", mono: true },
              { label: isZh ? "主写区域" : "Primary Writer", value: "HKG-01" },
              { label: isZh ? "只读副本" : "Read Replicas", value: "11 Regions", mono: true },
              {
                label: isZh ? "当前版本" : "Release",
                value: "v2.8.1 (sha256:9f2a)",
                mono: true,
                span: 2,
              },
              { label: "SLA", value: "99.98%", mono: true },
            ]}
          />

          <ToneTable bordered striped>
            <ToneTableCaption>
              {isZh
                ? "轻量语义 HTML 表格家族 (ToneTable) · 点击 P95 表头排序"
                : "Lightweight Semantic HTML Table · Click P95 to sort"}
            </ToneTableCaption>
            <ToneTableHeader>
              <ToneTableRow>
                <ToneTableHead>ID</ToneTableHead>
                <ToneTableHead>{isZh ? "服务" : "Service"}</ToneTableHead>
                <ToneTableHead>{isZh ? "区域" : "Region"}</ToneTableHead>
                <ToneTableHead
                  sortable
                  sortDirection={tableSort}
                  onSort={() => setTableSort((s) => (s === "asc" ? "desc" : "asc"))}
                >
                  P95 (ms)
                </ToneTableHead>
              </ToneTableRow>
            </ToneTableHeader>
            <ToneTableBody>
              {sortedStaticRows.map((row) => (
                <ToneTableRow key={row.id}>
                  <ToneTableCell className="font-mono">{row.id}</ToneTableCell>
                  <ToneTableCell>{row.service}</ToneTableCell>
                  <ToneTableCell>{isZh ? row.region : row.regionEn}</ToneTableCell>
                  <ToneTableCell className="tone-tabular font-mono">{row.p95Ms} ms</ToneTableCell>
                </ToneTableRow>
              ))}
            </ToneTableBody>
            <ToneTableFooter>
              <ToneTableRow>
                <ToneTableCell colSpan={3}>
                  {isZh ? "平均 P95 延迟" : "Mean P95 Latency"}
                </ToneTableCell>
                <ToneTableCell className="tone-tabular font-mono">46.8 ms</ToneTableCell>
              </ToneTableRow>
            </ToneTableFooter>
          </ToneTable>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ToneKanbanBoard
                columns={kanbanCols}
                cards={kanbanCards}
                onMoveCard={(cardId, toCol) => {
                  setKanbanCards((prev) =>
                    prev.map((c) => (c.id === cardId ? { ...c, columnId: toCol } : c))
                  );
                }}
                onAddCard={(colId, title) => {
                  setKanbanCards((prev) => [
                    ...prev,
                    {
                      id: `k-${Date.now()}`,
                      columnId: colId,
                      code: `TN-${415 + prev.length}`,
                      title,
                      priority: "medium",
                    },
                  ]);
                  onToast("success");
                }}
                locale={locale}
              />
            </div>

            <div className="lg:col-span-4">
              <TonePropertyInspector
                title={isZh ? "属性检查器" : "Property Inspector"}
                subtitle="HKG-01"
                sections={inspectorSections}
                dirty={inspectorDirty}
                onChange={(fieldId, nextValue) => {
                  setInspectorState((prev) => ({ ...prev, [fieldId]: nextValue }));
                  setInspectorDirty(true);
                }}
                onSave={() => {
                  setInspectorDirty(false);
                  onToast("success");
                }}
                onReset={() => {
                  setInspectorState({
                    serviceName: "edge-router-hkg",
                    maxReaders: 8,
                    region: "hkg",
                    strictTls: true,
                  });
                  setInspectorDirty(false);
                }}
                locale={locale}
              />
            </div>
          </div>
        </div>
      </Exhibit>
    </>
  );
}

function AiExtendedExhibits({
  locale,
  onToast,
}: {
  locale: "zh" | "en";
  onToast: (tone: ToneToastItem["tone"]) => void;
}) {
  const isZh = locale === "zh";
  const [selectedModel, setSelectedModel] = React.useState("tone-r2-pro");
  const [modelParams, setModelParams] = React.useState<ToneModelParams>({
    temperature: 0.3,
    reasoning: true,
  });
  const [branchIdx, setBranchIdx] = React.useState(2);
  const [contextItems, setContextItems] = React.useState<ToneContextItem[]>([
    {
      id: "ctx-1",
      category: "system",
      label: "TONE_SPEC.md",
      detail: "System prompt",
      tokens: 6400,
      enabled: true,
      pinned: true,
      priority: "high",
    },
    {
      id: "ctx-2",
      category: "file",
      label: "src/pool/sqlite-wal.ts",
      detail: "184 lines",
      tokens: 12800,
      enabled: true,
      priority: "high",
    },
    {
      id: "ctx-3",
      category: "tool",
      label: "trace_coldstart.json",
      detail: "1,240 samples",
      tokens: 18400,
      enabled: true,
      priority: "normal",
    },
    {
      id: "ctx-4",
      category: "history",
      label: isZh ? "较早对话历史 (14 轮)" : "Earlier chat history (14 turns)",
      tokens: 9600,
      enabled: true,
      priority: "low",
    },
  ]);

  const modelOptions = React.useMemo<ToneModelOption[]>(
    () => [
      {
        value: "tone-r2-pro",
        label: "Tone-R2 Pro",
        group: "Reasoning",
        provider: "Tone",
        contextWindow: "256K",
        badge: isZh ? "推荐" : "Default",
        description: isZh
          ? "代码架构与长上下文深度推理"
          : "Deep architecture & long-context reasoning",
      },
      {
        value: "claude-sonnet",
        label: "Claude Sonnet",
        group: "General",
        provider: "Anthropic",
        contextWindow: "200K",
        description: isZh ? "均衡响应速度与代码精准度" : "Balanced latency & code precision",
      },
      {
        value: "deepseek-flash",
        label: "DeepSeek Flash",
        group: "Fast",
        provider: "DeepSeek",
        contextWindow: "128K",
        description: isZh ? "批处理与低延迟初筛" : "High-throughput batch triage",
      },
    ],
    [isZh]
  );

  const threadMessages = React.useMemo<ToneChatThreadMessage[]>(
    () => [
      {
        id: "m1",
        role: "user",
        author: isZh ? "工程师" : "Engineer",
        timestamp: "09:40",
        content: isZh
          ? "帮我把 12 区域冷启动 P99 压到 50 ms 以内，并给出可回滚补丁。"
          : "Get 12-region cold-start P99 under 50 ms with a reversible patch.",
      },
      {
        id: "m2",
        role: "assistant",
        author: "Tone-R2 Pro",
        timestamp: "09:41",
        content:
          branchIdx === 2
            ? isZh
              ? "分支 2/3：切换至单写者 SQLite WAL 连接池 + 8 路只读池，并启用路由惰性编译，实测 P99 降至 34 ms。"
              : "Branch 2/3: Switched to single-writer SQLite WAL + 8-reader pool with lazy route compile; P99 dropped to 34 ms."
            : isZh
              ? `分支 ${branchIdx}/3：采用分级边缘缓存预热方案，冷启动 P99 为 42 ms。`
              : `Branch ${branchIdx}/3: Staged edge cache pre-warm lowers cold-start P99 to 42 ms.`,
        branch: {
          current: branchIdx,
          total: 3,
          onPrev: () => setBranchIdx((b) => Math.max(1, b - 1)),
          onNext: () => setBranchIdx((b) => Math.min(3, b + 1)),
        },
      },
    ],
    [isZh, branchIdx]
  );

  const artifactVersions = React.useMemo<ToneArtifactVersion[]>(
    () => [
      {
        id: "v2",
        label: "v2 · WAL Pool",
        timestamp: "09:42",
        summary: isZh ? "8 路只读池 + 5s busyTimeout" : "8 readers + 5s busyTimeout",
        code: isZh ? CODE_SAMPLE_ZH : CODE_SAMPLE_EN,
        language: "tsx",
        filename: "floating-bar.tsx",
        hunks: DIFF_HUNKS,
        preview: (
          <div className="flex flex-col items-center justify-center gap-3 py-8">
            <ToneGlass rounded="pill" interactive className="flex items-center gap-2 px-3.5 py-2">
              <ToneButton variant="primary" size="sm" onClick={() => onToast("success")}>
                {isZh ? "发布" : "Publish"}
              </ToneButton>
              <ToneButton variant="glass" size="sm" onClick={() => onToast("info")}>
                {isZh ? "预览" : "Preview"}
              </ToneButton>
            </ToneGlass>
            <span className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
              Live Artifact Preview · v2
            </span>
          </div>
        ),
        outline: [
          { id: "o1", label: "FloatingBar()", level: 1 },
          { id: "o2", label: "ToneGlass (pill)", level: 2 },
          { id: "o3", label: "Primary & Glass Actions", level: 2 },
        ],
      },
      {
        id: "v1",
        label: "v1 · Initial",
        timestamp: "09:36",
        summary: isZh ? "初版结构" : "Initial draft",
        code: `export function FloatingBar() {\n  return <div className="tone-card p-3">Draft v1</div>;\n}`,
        language: "tsx",
        filename: "floating-bar.tsx",
        preview: (
          <div className="flex items-center justify-center py-8 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            Draft v1 · Static Surface
          </div>
        ),
      },
    ],
    [isZh, onToast]
  );

  const dagNodes = React.useMemo<ToneAgentGraphNode[]>(
    () => [
      {
        id: "plan",
        name: "planner",
        role: "orchestrator",
        status: "done",
        layer: 0,
        durationMs: 240,
        tokens: 1820,
        output: { tasks: 2 },
      },
      {
        id: "prof",
        name: "edge-profiler",
        role: "analyzer",
        status: "done",
        layer: 1,
        durationMs: 620,
        tokens: 5120,
        output: { bottleneck: "route-compile" },
      },
      {
        id: "sec",
        name: "policy-auditor",
        role: "security",
        status: "done",
        layer: 1,
        durationMs: 410,
        tokens: 2940,
        output: { mtls: "pass" },
      },
      {
        id: "ship",
        name: "patch-verifier",
        role: "runner",
        status: "done",
        layer: 2,
        durationMs: 580,
        tokens: 3400,
        output: { passed: "30/30" },
      },
    ],
    []
  );

  const dagEdges = React.useMemo<ToneAgentGraphEdge[]>(
    () => [
      { from: "plan", to: "prof", critical: true },
      { from: "plan", to: "sec" },
      { from: "prof", to: "ship", critical: true },
      { from: "sec", to: "ship" },
    ],
    []
  );

  return (
    <>
      <Exhibit
        title={
          isZh
            ? "模型选择器、对话流分支与工具调用卡 (L3 AI Studio)"
            : "Model Switcher, Chat Thread & Tool Call Cards (L3)"
        }
        action={
          <ToneModelSwitcher
            models={modelOptions}
            value={selectedModel}
            onValueChange={setSelectedModel}
            params={modelParams}
            onParamsChange={setModelParams}
            showParams
            locale={locale}
          />
        }
      >
        <div className="space-y-5">
          <ToneChatThread
            messages={threadMessages}
            onFeedback={() => onToast("info")}
            onRegenerate={() => {
              setBranchIdx((b) => (b >= 3 ? 1 : b + 1));
              onToast("info");
            }}
            scrollClassName="max-h-[260px]"
            locale={locale}
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ToneToolCallCard
              kind="terminal"
              toolName="run_regression"
              title={isZh ? "执行边缘回归测试" : "Run edge regression suite"}
              status="success"
              durationMs={412}
              command="pnpm vitest run core"
              exitCode={0}
              logs={[
                "✓ registry contrast AA/AAA assertions (14 tests)",
                "✓ WAL reader isolation under 14k QPS (10 tests)",
                "✓ SwiftUI / Compose native token parity (6 tests)",
              ]}
              defaultExpanded
              locale={locale}
            />
            <ToneToolCallCard
              kind="sql"
              toolName="query_edge_metrics"
              title={isZh ? "查询区域 P95 延迟" : "Query regional P95 latency"}
              status="success"
              durationMs={38}
              query="SELECT region, p95_ms, hit_rate FROM edge_stats ORDER BY p95_ms ASC LIMIT 3;"
              sqlResult={{
                columns: ["region", "p95_ms", "hit_rate"],
                rows: [
                  ["HKG", 34, "98.4%"],
                  ["SJC", 36, "97.1%"],
                  ["SIN", 39, "96.8%"],
                ],
                rowCount: 3,
              }}
              defaultExpanded
              locale={locale}
            />
          </div>
        </div>
      </Exhibit>

      <Exhibit
        title={
          isZh
            ? "Artifact 分屏画布、上下文预算与多 Agent DAG 拓扑"
            : "Artifact Canvas, Context Tray & Agent DAG Graph"
        }
      >
        <div className="space-y-6">
          <ToneArtifactCanvas
            title={isZh ? "浮空液态玻璃操作栏" : "Floating Liquid Glass Bar"}
            typeLabel="TSX"
            subtitle="floating-bar.tsx"
            versions={artifactVersions}
            defaultViewMode="preview"
            onDownload={() => onToast("success")}
            locale={locale}
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ToneContextTray
                items={contextItems}
                maxTokens={128000}
                onToggleItem={(id) =>
                  setContextItems((prev) =>
                    prev.map((item) =>
                      item.id === id ? { ...item, enabled: item.enabled === false } : item
                    )
                  )
                }
                onRemoveItem={(id) =>
                  setContextItems((prev) => prev.filter((item) => item.id !== id))
                }
                onPrune={() => {
                  setContextItems((prev) => prev.filter((item) => item.priority !== "low"));
                  onToast("info");
                }}
                onCompact={() => {
                  setContextItems((prev) =>
                    prev.map((item) =>
                      item.pinned ? item : { ...item, tokens: Math.round(item.tokens * 0.65) }
                    )
                  );
                  onToast("success");
                }}
                locale={locale}
              />
            </div>

            <div className="lg:col-span-7">
              <ToneAgentGraph
                title={isZh ? "多 Agent 并行执行拓扑 (DAG)" : "Multi-Agent Parallel DAG"}
                nodes={dagNodes}
                edges={dagEdges}
                locale={locale}
              />
            </div>
          </div>
        </div>
      </Exhibit>
    </>
  );
}

function ToneShowcaseInner({
  locale = "zh",
  showHeader = true,
  glassFrost,
  setGlassFrost,
  glassReduceTransparency,
  setGlassReduceTransparency,
}: {
  locale?: "zh" | "en";
  showHeader?: boolean;
  glassFrost: number;
  setGlassFrost: React.Dispatch<React.SetStateAction<number>>;
  glassReduceTransparency: boolean;
  setGlassReduceTransparency: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const { toast } = useToneToast();
  const navId = React.useId();

  const [section, setSection] = React.useState<SectionId>("foundations");

  // Foundations state
  const [btnStatus, setBtnStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const statefulTimerRef = React.useRef<number | null>(null);
  const statefulResetTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (statefulTimerRef.current !== null) window.clearTimeout(statefulTimerRef.current);
      if (statefulResetTimerRef.current !== null)
        window.clearTimeout(statefulResetTimerRef.current);
    };
  }, []);
  const [segVal, setSegVal] = React.useState("overview");
  const [glassSegVal, setGlassSegVal] = React.useState("all");
  const [sw1, setSw1] = React.useState(true);
  const [sw2, setSw2] = React.useState(false);
  const [chk1, setChk1] = React.useState(true);
  const [radioVal, setRadioVal] = React.useState("pro");
  const [sliderVal, setSliderVal] = React.useState(64);
  const [rollVal, setRollVal] = React.useState(12840);
  const [iconWeight, setIconWeight] = React.useState<ToneIconWeight>("duotone");
  const [activeAnimIcons, setActiveAnimIcons] = React.useState<Record<string, boolean>>({
    bookmark: true,
    heart: true,
    shield: true,
  });
  const [shellNav, setShellNav] = React.useState("routing");
  const [shellDomain, setShellDomain] = React.useState("edge.tonenote.dev");
  const [shellTlsStrict, setShellTlsStrict] = React.useState(true);

  // Forms state
  const [textVal, setTextVal] = React.useState("edge-gateway");
  const [pwVal, setPwVal] = React.useState("dh_live_98241");
  const [areaVal, setAreaVal] = React.useState(
    isZh
      ? "香港与新加坡节点已切换至单写者 WAL 连接池。"
      : "HKG and SIN nodes switched to single-writer WAL pools."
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
    {
      id: "v1",
      label: isZh ? "核心节点" : "Core",
      rules: [{ id: "r1", fieldId: "status", operator: "is", value: "healthy" }],
    },
  ]);

  // AI state
  const [promptVal, setPromptVal] = React.useState("");
  const [promptModel, setPromptModel] = React.useState("tone-r2");
  const [mentions, setMentions] = React.useState<ToneMentionChip[]>([
    { id: "m1", label: "@sqlite-wal.ts", kind: "file" },
    { id: "m2", label: "/deploy", kind: "command" },
  ]);
  const [approvalStatus, setApprovalStatus] = React.useState<"pending" | "approved" | "rejected">(
    "pending"
  );
  const [diffHunks, setDiffHunks] = React.useState<ToneDiffHunk[]>(() =>
    DIFF_HUNKS.map((h) => ({ ...h }))
  );
  const [planSteps, setPlanSteps] = React.useState<ToneAgentPlanStep[]>([
    { id: "p1", title: isZh ? "校验边缘路由配置" : "Validate edge routes", status: "done" },
    {
      id: "p2",
      title: isZh ? "执行连接池回归测试" : "Run pool regression tests",
      status: "in_progress",
      detail: "26/30",
    },
    { id: "p3", title: isZh ? "灰度切流至 100%" : "Promote canary to 100%", status: "pending" },
  ]);

  // Omni / Cross-Platform state
  const glassStageRef = React.useRef<HTMLDivElement | null>(null);
  const [dockTab, setDockTab] = React.useState("home");
  const [dockSearch, setDockSearch] = React.useState("");
  const [phoneTab, setPhoneTab] = React.useState("home");
  const [actionSheetOpen, setActionSheetOpen] = React.useState(false);
  const [swipeItems, setSwipeItems] = React.useState([
    {
      id: "s1",
      title: isZh ? "HKG 边缘节点发布完成" : "HKG edge deploy finished",
      time: "09:42",
      pinned: true,
    },
    {
      id: "s2",
      title: isZh ? "TLS 证书自动续期成功" : "TLS certificate renewed",
      time: "08:15",
      pinned: false,
    },
    {
      id: "s3",
      title: isZh ? "NRT 延迟恢复至 38ms" : "NRT latency recovered to 38ms",
      time: isZh ? "昨天" : "Yesterday",
      pinned: false,
    },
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
        cell: renderShowcaseNodeIdCell,
      },
      {
        id: "service",
        header: isZh ? "服务" : "Service",
        sortable: true,
        sortValue: (r) => r.service,
        cell: renderShowcaseNodeServiceCell,
      },
      {
        id: "region",
        header: isZh ? "区域" : "Region",
        cell: (r) => renderShowcaseNodeRegionCell(r, isZh),
      },
      {
        id: "status",
        header: isZh ? "状态" : "Status",
        cell: (r) => renderShowcaseNodeStatusCell(r, isZh),
      },
      {
        id: "p95",
        header: "P95",
        sortable: true,
        sortValue: (r) => r.p95Ms,
        align: "right",
        cell: renderShowcaseNodeP95Cell,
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
          { value: isZh ? "香港" : "Hong Kong", label: isZh ? "香港" : "Hong Kong" },
          { value: isZh ? "新加坡" : "Singapore", label: isZh ? "新加坡" : "Singapore" },
          { value: isZh ? "东京" : "Tokyo", label: isZh ? "东京" : "Tokyo" },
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
    if (statefulTimerRef.current !== null) window.clearTimeout(statefulTimerRef.current);
    if (statefulResetTimerRef.current !== null) window.clearTimeout(statefulResetTimerRef.current);
    setBtnStatus("loading");
    statefulTimerRef.current = window.setTimeout(() => {
      statefulTimerRef.current = null;
      setBtnStatus("success");
      statefulResetTimerRef.current = window.setTimeout(() => {
        statefulResetTimerRef.current = null;
        setBtnStatus("idle");
      }, 1200);
    }, 650);
  };

  const renderSection = () => {
    if (section === "foundations") {
      return (
        <div className="space-y-12">
          <Exhibit frameless title={isZh ? "色彩" : "Color"}>
            <ColorSwatchGrid locale={locale} />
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
              <span
                aria-hidden="true"
                className="mx-1 hidden h-5 w-px bg-[var(--tone-border)] sm:inline-block"
              />
              <ToneStatefulButton
                status={btnStatus}
                onClick={triggerStateful}
                idleLabel={isZh ? "发布" : "Deploy"}
                loadingLabel={isZh ? "发布中" : "Deploying"}
                successLabel={isZh ? "已完成" : "Done"}
              />
              <ToneCopyButton
                value="npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/all.json"
                label={isZh ? "复制" : "Copy"}
                copiedLabel={isZh ? "已复制" : "Copied"}
                variant="outline"
                size="md"
              />
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "液态玻璃" : "Liquid Glass"}>
            <LiquidGlassClarityStudio
              locale={locale}
              frost={glassFrost}
              onFrostChange={setGlassFrost}
              reduceTransparency={glassReduceTransparency}
              onReduceTransparencyChange={setGlassReduceTransparency}
              onOpenOverlay={() => {
                setCmdSource("pointer");
                setCmdOpen(true);
              }}
              onAction={(msg) => toast({ title: msg, tone: "info" })}
            />
          </Exhibit>

          <Exhibit title={isZh ? "控件" : "Controls"}>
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
                  <ToneSwitch
                    checked={sw1}
                    onCheckedChange={setSw1}
                    label={isZh ? "自动部署" : "Auto deploy"}
                  />
                  <ToneSwitch
                    checked={sw2}
                    onCheckedChange={setSw2}
                    label={isZh ? "仅内网访问" : "Private only"}
                  />
                  <ToneCheckbox
                    checked={chk1}
                    onCheckedChange={(v) => setChk1(v)}
                    label={isZh ? "发布前执行校验" : "Pre-deploy check"}
                  />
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
            <div className="grid grid-cols-1 gap-6 divide-y divide-[var(--tone-border-subtle)] md:grid-cols-12 md:items-center md:gap-0 md:divide-x md:divide-y-0">
              <div className="flex flex-wrap items-center gap-3.5 md:col-span-5 md:pr-6">
                <ToneAvatar name={isZh ? "沈清音" : "Alex Chen"} size="xl" status="online" />
                <ToneAvatar name={isZh ? "林知夏" : "Maya Lin"} size="lg" status="away" />
                <ToneAvatar name={isZh ? "陆沉" : "Ethan Lu"} size="md" status="busy" />
                <ToneAvatar name={isZh ? "周明远" : "Daniel Zhou"} size="sm" />
                <ToneAvatar name="Alex Chen" size="xs" />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-5 md:col-span-4 md:px-6 md:pt-0">
                <ToneAvatar name={isZh ? "沈清音" : "Alex Chen"} size="md" showInitials={false} />
                <ToneAvatar name={isZh ? "陆沉" : "Ethan Lu"} size="md" showInitials={false} />
                <ToneAvatar name={isZh ? "许清" : "Chloe Xu"} size="md" showInitials={false} />
                <ToneAvatar name="Tone UI" size="md" showInitials={false} />
              </div>

              <div className="flex items-center pt-5 md:col-span-3 md:justify-end md:pt-0 md:pl-6">
                <ToneAvatarGroup
                  size="md"
                  max={4}
                  items={
                    isZh
                      ? [
                          { name: "沈清音" },
                          { name: "林知夏" },
                          { name: "周明远" },
                          { name: "陆沉" },
                          { name: "许清" },
                          { name: "Alex Chen" },
                          { name: "Tone UI" },
                        ]
                      : [
                          { name: "Alex Chen" },
                          { name: "Maya Lin" },
                          { name: "Daniel Zhou" },
                          { name: "Ethan Lu" },
                          { name: "Chloe Xu" },
                          { name: "Hannah Park" },
                          { name: "Tone UI" },
                        ]
                  }
                />
              </div>
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "状态与数字" : "Status & Figures"}>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <ToneBadge variant="plain" tone="success" dot>
                  {isZh ? "正常" : "Healthy"}
                </ToneBadge>
                <ToneBadge variant="plain" tone="warning" dot>
                  {isZh ? "告警" : "Warning"}
                </ToneBadge>
                <ToneBadge variant="plain" tone="destructive" dot>
                  {isZh ? "中断" : "Down"}
                </ToneBadge>
                <ToneBadge variant="plain" tone="info" dot>
                  {isZh ? "同步中" : "Syncing"}
                </ToneBadge>
                <ToneBadge variant="plain" tone="ai" dot>
                  Agent
                </ToneBadge>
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

          <Exhibit
            title={isZh ? "图标" : "Icons"}
            action={
              <ToneSegmentedControl<ToneIconWeight>
                size="sm"
                ariaLabel={isZh ? "图标状态" : "Icon weight"}
                value={iconWeight}
                onChange={setIconWeight}
                options={[
                  { value: "outline", label: "Outline" },
                  { value: "duotone", label: "Duotone" },
                  { value: "filled", label: "Filled" },
                ]}
              />
            }
          >
            <div className="space-y-5">
              {/* Optical Scale & Dual-State Active Icons */}
              <div className="flex flex-wrap items-center justify-between gap-5 border-b border-[var(--tone-border-subtle)] pb-5">
                <div className="flex flex-wrap items-end gap-3.5">
                  {(["xs", "sm", "md", "lg", "xl"] as ToneIconSize[]).map((sz) => (
                    <div key={sz} className="flex flex-col items-center gap-1.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                        <ToneIcon icon={Bell} size={sz} weight={iconWeight} />
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-2xs)",
                        }}
                        className="tone-tabular text-[var(--tone-ink-faint)]"
                      >
                        {TONE_ICON_SIZES[sz]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: "bookmark", icon: Bookmark, label: isZh ? "收藏" : "Bookmark" },
                      { id: "heart", icon: Heart, label: isZh ? "赞" : "Like" },
                      { id: "shield", icon: Shield, label: isZh ? "防护" : "Guard" },
                      { id: "bell", icon: Bell, label: isZh ? "通知" : "Alerts" },
                      { id: "layers", icon: Layers, label: isZh ? "层级" : "Layers" },
                    ] as const
                  ).map((item) => {
                    const on = activeAnimIcons[item.id] ?? false;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() =>
                          setActiveAnimIcons((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        className={[
                          "tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] border px-3 text-[length:var(--tone-text-xs)] font-medium transition-colors",
                          on
                            ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                            : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                        ].join(" ")}
                      >
                        <ToneIcon icon={item.icon} size="md" weight={on ? iconWeight : "outline"} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 24 Spring Animated Icons */}
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
                {TONE_ANIMATED_ICONS.map(({ name, component: IconComp }) => {
                  const isOn = activeAnimIcons[name] ?? false;
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={isOn}
                      onClick={() =>
                        setActiveAnimIcons((prev) => ({ ...prev, [name]: !prev[name] }))
                      }
                      className={[
                        "tone-focus tone-hover-card flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[var(--tone-radius-lg)] border py-3.5 transition-colors",
                        isOn
                          ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      <IconComp size={18} active={isOn} />
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-2xs)",
                        }}
                        className="max-w-full truncate px-1 text-[var(--tone-ink-faint)]"
                      >
                        {name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Exhibit>

          <Exhibit title={isZh ? "长文排版" : "Prose"}>
            <ToneProse size="sm" lang={isZh ? "zh" : "en"}>
              {isZh ? (
                <>
                  <h3>边缘 SQLite WAL 单写者架构</h3>
                  <p>
                    在 12
                    个边缘区域部署高并发读节点时，默认回滚日志模式会在写事务期间阻塞只读请求。切换至{" "}
                    <code>PRAGMA journal_mode = WAL</code> 并设置单写者租约与 8 路只读连接池后，跨区
                    P99 延迟由 <code>218 ms</code> 稳定降至 <code>34 ms</code>。
                  </p>
                  <ul>
                    <li>
                      写通道保持 <code>busy_timeout = 5000</code>，避免瞬时锁竞争直接抛出{" "}
                      <code>SQLITE_BUSY</code>。
                    </li>
                    <li>
                      静态路由表改用惰性编译，冷启动内存峰值下降 <code>−38.4%</code>。
                    </li>
                  </ul>
                  <blockquote>
                    单节点峰值 QPS 达到 14,800 时，检查点截断耗时仍保持在 4 ms 以内。
                  </blockquote>
                </>
              ) : (
                <>
                  <h3>Single-Writer SQLite WAL at the Edge</h3>
                  <p>
                    Across 12 edge regions, default rollback journals serialize reads behind active
                    writes. Switching to <code>PRAGMA journal_mode = WAL</code> with a single-writer
                    lease and an 8-reader pool reduced global P99 latency from <code>218 ms</code>{" "}
                    to <code>34 ms</code>.
                  </p>
                  <ul>
                    <li>
                      Writers enforce <code>busy_timeout = 5000</code> to absorb short lock bursts
                      without <code>SQLITE_BUSY</code>.
                    </li>
                    <li>
                      Lazy route compilation reduced cold-start memory overhead by{" "}
                      <code>−38.4%</code>.
                    </li>
                  </ul>
                  <blockquote>
                    Checkpoint truncation stays below 4 ms even under sustained 14,800 QPS per node.
                  </blockquote>
                </>
              )}
            </ToneProse>
          </Exhibit>

          <FoundationsExtendedExhibits locale={locale} onToast={fireToast} />
        </div>
      );
    }

    if (section === "forms") {
      return (
        <div className="space-y-12">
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
              <ToneDateRangePicker
                value={dateRange}
                onChange={setDateRange}
                locale={locale}
                className="w-full"
              />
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

          <FormsExtendedExhibits locale={locale} onToast={fireToast} />
        </div>
      );
    }

    if (section === "overlays") {
      return (
        <div className="space-y-12">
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
                trigger={
                  <ToneButton variant="outline">{isZh ? "下拉菜单" : "Dropdown"}</ToneButton>
                }
                items={[
                  {
                    id: "d1",
                    label: isZh ? "复制链接" : "Copy link",
                    shortcut: "⌘C",
                    onSelect: () => fireToast("info"),
                  },
                  {
                    id: "d2",
                    label: isZh ? "导出配置" : "Export",
                    shortcut: "⌘E",
                    children: [
                      {
                        id: "d2-json",
                        label: "JSON · DTCG",
                        onSelect: () => fireToast("success"),
                      },
                      {
                        id: "d2-swift",
                        label: "SwiftUI · ToneTokens.swift",
                        onSelect: () => fireToast("success"),
                      },
                    ],
                  },
                  { type: "separator" },
                  {
                    id: "d3",
                    label: isZh ? "删除" : "Delete",
                    destructive: true,
                    onSelect: () => fireToast("destructive"),
                  },
                ]}
              />

              <TonePopover
                trigger={<ToneButton variant="outline">{isZh ? "浮窗" : "Popover"}</ToneButton>}
              >
                <div className="space-y-2.5">
                  <div
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="font-semibold text-[var(--tone-ink)]"
                  >
                    HKG-EDGE-01
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--tone-ink-muted)]">
                    <span>P95</span>
                    <span className="tone-tabular font-mono text-[var(--tone-ink)]">34 ms</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--tone-ink-muted)]">
                    <span>Uptime</span>
                    <span className="tone-tabular font-mono text-[var(--tone-success-ink)]">
                      99.98%
                    </span>
                  </div>
                </div>
              </TonePopover>

              <ToneHoverCard
                trigger={
                  <ToneButton variant="ghost">{isZh ? "悬停预览" : "Hover Card"}</ToneButton>
                }
              >
                <div className="flex items-center gap-3">
                  <ToneAvatar name={isZh ? "沈清音" : "Alex Chen"} size="md" status="online" />
                  <div className="min-w-0">
                    <div
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="font-semibold text-[var(--tone-ink)]"
                    >
                      {isZh ? "沈清音" : "Alex Chen"}
                    </div>
                    <div
                      style={{ fontSize: "var(--tone-text-xs)" }}
                      className="text-[var(--tone-ink-muted)]"
                    >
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
                  {
                    id: "c2",
                    label: isZh ? "复制 ID" : "Copy ID",
                    onSelect: () => fireToast("success"),
                  },
                  { type: "separator" },
                  {
                    id: "c3",
                    label: isZh ? "移除" : "Remove",
                    destructive: true,
                    onSelect: () => fireToast("destructive"),
                  },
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
                    void toneToast.promise(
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

              <ToneAlert
                tone="info"
                title={isZh ? "证书将于 14 天后自动续期" : "TLS certificate renews in 14 days"}
              />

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
                  items={[{ label: "ToneNote" }, { label: "tone" }, { label: "v12" }]}
                />
                <TonePagination page={pageIdx} pageCount={6} onPageChange={setPageIdx} />
              </div>
            </div>
          </Exhibit>

          <OverlaysExtendedExhibits locale={locale} onToast={fireToast} />
        </div>
      );
    }

    if (section === "data") {
      return (
        <div className="space-y-12">
          <Exhibit frameless title={isZh ? "指标" : "Metrics"}>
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
                delta={`${formatToneNumber(-11, { locale })} ms`}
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
            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[var(--tone-border-subtle)] pt-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ToneBarChart
                  labels={["HKG", "SIN", "NRT", "SJC", "FRA", "LHR"]}
                  height={216}
                  locale={locale}
                  ariaLabel={isZh ? "区域吞吐对比柱状图" : "Regional throughput bar chart"}
                  series={[
                    {
                      id: "edge",
                      label: isZh ? "边缘命中" : "Edge Hit",
                      data: [1240, 980, 860, 1120, 740, 690],
                      colorVar: "var(--tone-chart-1)",
                    },
                    {
                      id: "origin",
                      label: isZh ? "回源请求" : "Origin",
                      data: [310, 260, 290, 240, 210, 195],
                      colorVar: "var(--tone-chart-4)",
                    },
                    {
                      id: "queue",
                      label: isZh ? "重试队列" : "Retries",
                      data: [95, 72, 140, 64, 58, 52],
                      colorVar: "var(--tone-chart-6)",
                    },
                  ]}
                />
              </div>
              <div className="lg:col-span-5">
                <ToneBarChart
                  orientation="horizontal"
                  labels={["HKG-01", "SIN-02", "NRT-03", "SJC-04"]}
                  height={216}
                  locale={locale}
                  valueFormatter={(v) => `${formatToneNumber(v, { locale })} ms`}
                  ariaLabel={isZh ? "延迟变化水平柱状图" : "Latency delta horizontal bar chart"}
                  series={[
                    {
                      id: "delta",
                      label: isZh ? "P95 变化 (ms)" : "P95 Delta (ms)",
                      data: [-18, -11, 14, -9],
                      colorVar: "var(--tone-chart-7)",
                    },
                  ]}
                />
              </div>
            </div>
            <div className="mt-8 border-t border-[var(--tone-border-subtle)] pt-6">
              <ToneBreakdownBar
                locale={locale}
                title={isZh ? "区域流量占比" : "Regional Traffic Share"}
                segments={[
                  { id: "br-hkg", label: "HKG", value: 44200, colorVar: "var(--tone-chart-1)" },
                  { id: "br-sin", label: "SIN", value: 28600, colorVar: "var(--tone-chart-4)" },
                  { id: "br-sjc", label: "SJC", value: 18400, colorVar: "var(--tone-chart-2)" },
                  { id: "br-fra", label: "FRA", value: 10800, colorVar: "var(--tone-chart-3)" },
                ]}
              />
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
                searchKeys={["id", "service", "region", "regionEn"]}
                mobileView="cards"
                locale={locale}
                bulkActions={(ids, clear) => (
                  <ToneButton
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      toast({
                        title: isZh ? `已重启 ${ids.length} 个节点` : `Restarted ${ids.length}`,
                        tone: "success",
                      });
                      clear();
                    }}
                  >
                    {isZh ? "重启" : "Restart"}
                  </ToneButton>
                )}
              />
            </div>
          </Exhibit>

          <Exhibit frameless title={isZh ? "空状态" : "Empty States"}>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              <ToneEmptyState
                illustration="empty"
                title={isZh ? "暂无项目" : "No items"}
                className="border border-[var(--tone-border)]"
              />
              <ToneEmptyState
                illustration="search"
                title={isZh ? "无匹配结果" : "No matches"}
                className="border border-[var(--tone-border)]"
              />
              <ToneEmptyState
                illustration="inbox"
                title={isZh ? "已全部处理" : "All caught up"}
                className="border border-[var(--tone-border)]"
              />
              <ToneEmptyState
                illustration="offline"
                title={isZh ? "网络已断开" : "Offline"}
                className="border border-[var(--tone-border)]"
              />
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
                  {
                    id: "t1",
                    title: isZh ? "HKG 流量切分 100%" : "HKG 100% traffic",
                    time: "09:42",
                    tone: "success",
                  },
                  {
                    id: "t2",
                    title: isZh ? "回归测试 30/30 通过" : "30/30 tests passed",
                    time: "09:38",
                    tone: "neutral",
                  },
                  {
                    id: "t3",
                    title: isZh ? "触发 v2.8.1 构建" : "Triggered v2.8.1 build",
                    time: "09:31",
                    tone: "info",
                  },
                ]}
              />
            </div>
          </Exhibit>

          <DataExtendedExhibits locale={locale} onToast={fireToast} />
        </div>
      );
    }

    if (section === "ai") {
      return (
        <div className="space-y-12">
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
                        isZh
                          ? "定位 12 区域冷启动路由预编译瓶颈"
                          : "Isolated eager route compile bottleneck",
                        isZh
                          ? "验证单写者 WAL 池与 8 路读通道"
                          : "Verified single-writer WAL + 8 readers",
                      ]}
                    />
                    <p
                      style={{ fontSize: "var(--tone-text-base)" }}
                      className="leading-relaxed text-[var(--tone-ink)]"
                    >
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
                        {
                          id: "tt1",
                          tool: "trace_coldstart",
                          label: "1,240 samples",
                          status: "done",
                          durationMs: 148,
                        },
                        {
                          id: "tt2",
                          tool: "edit_file",
                          label: "src/pool/sqlite-wal.ts",
                          status: "done",
                          durationMs: 116,
                        },
                        {
                          id: "tt3",
                          tool: "run_tests",
                          label: "30/30 passed",
                          status: "done",
                          durationMs: 132,
                        },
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
                  setDiffHunks((prev) =>
                    prev.map((h) => (h.id === hunkId ? { ...h, decision } : h))
                  )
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
                tabs={[
                  {
                    id: "floating",
                    label: "floating-bar.tsx",
                    code: isZh ? CODE_SAMPLE_ZH : CODE_SAMPLE_EN,
                  },
                ]}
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

          <AiExtendedExhibits locale={locale} onToast={fireToast} />
        </div>
      );
    }

    if (section === "editorial") {
      return <EditorialShowcaseSection locale={locale} onToast={fireToast} />;
    }

    if (section === "v12") {
      return <V12CraftSection locale={locale} onToast={fireToast} />;
    }

    // omni: Cross-Platform & Liquid Glass
    const bars = [44, 72, 58, 92, 68, 100, 82, 94, 62, 96, 76, 88, 64, 90];
    const omniOptics = resolveToneGlassOptics(glassFrost);
    return (
      <div className="space-y-12">
        <Exhibit
          frameless
          title={isZh ? "液态玻璃" : "Liquid Glass"}
          action={
            <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
              {TONE_GLASS_CLARITY_STOPS.map((stop) => {
                const active = !glassReduceTransparency && omniOptics.clarity === stop.id;
                const labelMap: Record<ToneGlassClarity, string> = isZh
                  ? { clear: "清透", regular: "标准", frosted: "磨砂", tinted: "柔雾" }
                  : { clear: "Clear", regular: "Regular", frosted: "Frosted", tinted: "Tinted" };
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => {
                      if (glassReduceTransparency) setGlassReduceTransparency(false);
                      setGlassFrost(stop.frost);
                    }}
                    className={[
                      "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-2.5 py-0.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {labelMap[stop.id]}
                  </button>
                );
              })}
            </div>
          }
        >
          <div
            ref={glassStageRef}
            data-tone-surface={glassReduceTransparency ? "solid" : undefined}
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--tone-border) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-border) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
            className="relative h-[400px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)]"
          >
            {/* Top floating 3-tier Liquid Glass comparison directly over live optical geometry */}
            <div className="pointer-events-none absolute inset-x-4 top-4 z-20 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <ToneGlass
                variant="clear"
                frost={0}
                rounded="xl"
                interactive
                className="pointer-events-auto px-4 py-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="font-semibold text-[var(--tone-ink)]"
                  >
                    {isZh ? "清透 Clear" : "Clear"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular text-[10px] text-[var(--tone-ink-muted)]"
                  >
                    6px · 24%
                  </span>
                </div>
              </ToneGlass>
              <ToneGlass
                variant="regular"
                frost={33}
                rounded="xl"
                interactive
                className="pointer-events-auto px-4 py-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="font-semibold text-[var(--tone-ink)]"
                  >
                    {isZh ? "标准 Regular" : "Regular"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular text-[10px] text-[var(--tone-ink-muted)]"
                  >
                    16px · 58%
                  </span>
                </div>
              </ToneGlass>
              <ToneGlass
                variant="elevated"
                frost={100}
                rounded="xl"
                interactive
                className="pointer-events-auto px-4 py-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="font-semibold text-[var(--tone-ink)]"
                  >
                    {isZh ? "柔雾 Tinted" : "Tinted"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular text-[10px] text-[var(--tone-ink-muted)]"
                  >
                    36px · 88%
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
                frost={glassFrost}
                rounded="pill"
                interactive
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
                  {omniOptics.blurPx}px · 1.52 nD
                </span>
              </ToneGlass>
            </motion.div>

            {/* Scrollable high-contrast content passing directly behind top panels, draggable lens & bottom dock */}
            <div className="tone-no-scrollbar tone-overscroll-contain h-full overflow-y-auto px-5 pt-4 pb-24">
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
                  <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] p-4 text-[var(--tone-accent-ink)]">
                    <div className="text-xs opacity-85">NRT-04</div>
                    <div className="tone-tabular mt-2 text-2xl font-semibold">99.98%</div>
                  </div>
                  <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-card)] p-4">
                    <div className="text-xs text-[var(--tone-ink-muted)]">SIN-02</div>
                    <div className="tone-tabular mt-2 text-2xl font-semibold text-[var(--tone-ink)]">
                      39 ms
                    </div>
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
                    {
                      id: "home",
                      label: isZh ? "概览" : "Home",
                      icon: (
                        <ToneIcon
                          icon={Home}
                          size={15}
                          weight={dockTab === "home" ? "duotone" : "outline"}
                        />
                      ),
                    },
                    {
                      id: "explore",
                      label: isZh ? "发现" : "Explore",
                      icon: (
                        <ToneIcon
                          icon={Compass}
                          size={15}
                          weight={dockTab === "explore" ? "duotone" : "outline"}
                        />
                      ),
                    },
                    {
                      id: "inbox",
                      label: isZh ? "消息" : "Inbox",
                      icon: (
                        <ToneIcon
                          icon={MessageSquare}
                          size={15}
                          weight={dockTab === "inbox" ? "duotone" : "outline"}
                        />
                      ),
                      badge: 4,
                    },
                    {
                      id: "me",
                      label: isZh ? "我的" : "Me",
                      icon: (
                        <ToneIcon
                          icon={User}
                          size={15}
                          weight={dockTab === "me" ? "duotone" : "outline"}
                        />
                      ),
                    },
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
                      ? isZh
                        ? "概览"
                        : "Home"
                      : phoneTab === "nodes"
                        ? isZh
                          ? "节点"
                          : "Nodes"
                        : phoneTab === "ai"
                          ? "AI"
                          : isZh
                            ? "我的"
                            : "Me"
                  }
                  align="left"
                  right={
                    <ToneButton
                      variant="outline"
                      size="icon"
                      aria-label={isZh ? "通知" : "Alerts"}
                      onClick={() => fireToast("info")}
                    >
                      <Bell size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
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
                          <span className="font-semibold text-[var(--tone-ink)]">
                            {item.service}
                          </span>
                          <span className="tone-tabular font-mono text-[var(--tone-ink-muted)]">
                            {item.p95Ms} ms
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
                          <div
                            style={{
                              width: `${Math.min(96, 52 + idx * 10)}%`,
                              backgroundColor:
                                idx === 1 ? "var(--tone-accent)" : "var(--tone-primary)",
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
                    {
                      id: "home",
                      label: isZh ? "概览" : "Home",
                      icon: (
                        <ToneIcon
                          icon={Home}
                          size={17}
                          weight={phoneTab === "home" ? "duotone" : "outline"}
                        />
                      ),
                    },
                    {
                      id: "nodes",
                      label: isZh ? "节点" : "Nodes",
                      icon: (
                        <ToneIcon
                          icon={LayoutDashboard}
                          size={17}
                          weight={phoneTab === "nodes" ? "duotone" : "outline"}
                        />
                      ),
                    },
                    {
                      id: "ai",
                      label: "AI",
                      icon: (
                        <ToneIcon
                          icon={MessageSquare}
                          size={17}
                          weight={phoneTab === "ai" ? "duotone" : "outline"}
                        />
                      ),
                      badge: 2,
                    },
                    {
                      id: "me",
                      label: isZh ? "我的" : "Me",
                      icon: (
                        <ToneIcon
                          icon={User}
                          size={17}
                          weight={phoneTab === "me" ? "duotone" : "outline"}
                        />
                      ),
                    },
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
                        icon: <Pin size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                        tone: "accent",
                        onClick: () =>
                          setSwipeItems((prev) =>
                            prev.map((r) => (r.id === item.id ? { ...r, pinned: !r.pinned } : r))
                          ),
                      },
                      {
                        id: "del",
                        label: isZh ? "删除" : "Delete",
                        icon: (
                          <Trash2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        ),
                        tone: "destructive",
                        onClick: () =>
                          setSwipeItems((prev) => prev.filter((r) => r.id !== item.id)),
                      },
                    ]}
                  >
                    <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                      <div className="flex min-w-0 items-center gap-2">
                        {item.pinned && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-accent)]" />
                        )}
                        <span
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="truncate font-medium text-[var(--tone-ink)]"
                        >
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
                  <MoreHorizontal size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "操作表" : "Action Sheet"}</span>
                </ToneButton>
                {swipeItems.length < 3 && (
                  <ToneButton
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setSwipeItems([
                        {
                          id: "s1",
                          title: isZh ? "HKG 边缘节点发布完成" : "HKG edge deploy finished",
                          time: "09:42",
                          pinned: true,
                        },
                        {
                          id: "s2",
                          title: isZh ? "TLS 证书自动续期成功" : "TLS certificate renewed",
                          time: "08:15",
                          pinned: false,
                        },
                        {
                          id: "s3",
                          title: isZh ? "NRT 延迟恢复至 38ms" : "NRT latency recovered to 38ms",
                          time: isZh ? "昨天" : "Yesterday",
                          pinned: false,
                        },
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
                  {
                    id: "share",
                    label: isZh ? "分享链接" : "Share",
                    icon: <Share2 size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                    onSelect: () => fireToast("info"),
                  },
                  {
                    id: "archive",
                    label: isZh ? "归档日志" : "Archive",
                    icon: <Archive size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                    onSelect: () => fireToast("success"),
                  },
                  {
                    id: "rm",
                    label: isZh ? "停止实例" : "Stop instance",
                    icon: <Trash2 size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                    destructive: true,
                    onSelect: () => fireToast("destructive"),
                  },
                ]}
              />
            </div>
          </div>
        </Exhibit>

        <Exhibit frameless title={isZh ? "桌面端" : "Desktop"}>
          <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-xs)]">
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
                <ToneButton
                  variant="ghost"
                  size="icon"
                  aria-label="Settings"
                  onClick={() => setSheetOpen(true)}
                >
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
                        code: `--tone-bg: #fdfdfc;\n--tone-primary: #1a1a17;\n--tone-accent: #e54d2e;\n--tone-glass-blur: 18px;`,
                      },
                    ]}
                    locale={locale}
                  />
                </div>
              }
            />
          </div>
        </Exhibit>

        <Exhibit frameless title={isZh ? "应用壳层" : "App Shell"}>
          <div className="h-[420px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-xs)]">
            <ToneAppShell
              contained
              sidebarWidth={184}
              locale={locale}
              mobileTitle={isZh ? "边缘路由" : "Edge Routing"}
              mobileSubtitle="HKG-01 · prod"
              sidebarHeader={
                <div className="flex items-center gap-2 px-1">
                  <ToneMark className="h-5 w-5 shrink-0" />
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="truncate font-semibold text-[var(--tone-ink)]"
                  >
                    Edge Console
                  </span>
                </div>
              }
              sidebar={
                <ToneSidebarNav
                  activeId={shellNav}
                  onSelect={setShellNav}
                  groups={[
                    {
                      label: isZh ? "集群" : "Cluster",
                      items: [
                        {
                          id: "routing",
                          label: isZh ? "路由配置" : "Routing",
                          icon: (
                            <ToneIcon
                              icon={Server}
                              size="sm"
                              weight={shellNav === "routing" ? "duotone" : "outline"}
                            />
                          ),
                          badge: 12,
                        },
                        {
                          id: "security",
                          label: isZh ? "证书与安全" : "Security",
                          icon: (
                            <ToneIcon
                              icon={Shield}
                              size="sm"
                              weight={shellNav === "security" ? "duotone" : "outline"}
                            />
                          ),
                        },
                        {
                          id: "prefs",
                          label: isZh ? "常规设置" : "Settings",
                          icon: (
                            <ToneIcon
                              icon={Settings}
                              size="sm"
                              weight={shellNav === "prefs" ? "duotone" : "outline"}
                            />
                          ),
                        },
                      ],
                    },
                  ]}
                />
              }
              header={
                <div className="flex h-12 items-center justify-between gap-3 px-5">
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
                    className="truncate text-[var(--tone-ink-muted)]"
                  >
                    prod / hkg-01
                  </span>
                  <ToneBadge variant="plain" tone="success" dot>
                    99.98%
                  </ToneBadge>
                </div>
              }
              mobileTabs={[
                {
                  id: "routing",
                  label: isZh ? "路由" : "Routing",
                  icon: (
                    <ToneIcon
                      icon={Server}
                      size={16}
                      weight={shellNav === "routing" ? "duotone" : "outline"}
                    />
                  ),
                },
                {
                  id: "security",
                  label: isZh ? "安全" : "Security",
                  icon: (
                    <ToneIcon
                      icon={Shield}
                      size={16}
                      weight={shellNav === "security" ? "duotone" : "outline"}
                    />
                  ),
                },
                {
                  id: "prefs",
                  label: isZh ? "设置" : "Settings",
                  icon: (
                    <ToneIcon
                      icon={Settings}
                      size={16}
                      weight={shellNav === "prefs" ? "duotone" : "outline"}
                    />
                  ),
                },
              ]}
              activeMobileTabId={shellNav}
              onMobileTabChange={setShellNav}
              mobileTabVariant="floating"
            >
              <div className="space-y-6">
                <TonePageHeader
                  breadcrumb={
                    <ToneBreadcrumb
                      items={[
                        { label: isZh ? "集群" : "Cluster" },
                        { label: "HKG-01" },
                        { label: isZh ? "路由配置" : "Routing" },
                      ]}
                    />
                  }
                  title={isZh ? "边缘节点配置" : "Edge Node Settings"}
                  status={
                    <ToneBadge variant="plain" tone="success" dot>
                      {isZh ? "运行中" : "Active"}
                    </ToneBadge>
                  }
                  meta={
                    <>
                      <span>v2.8.1</span>
                      <span>12 {isZh ? "区域" : "regions"}</span>
                      <span>P95 34 ms</span>
                    </>
                  }
                  actions={
                    <ToneButton variant="primary" size="sm" onClick={() => fireToast("success")}>
                      {isZh ? "发布变更" : "Deploy"}
                    </ToneButton>
                  }
                />

                <ToneSettingsSection
                  title={isZh ? "入口域名" : "Ingress Domain"}
                  hint={isZh ? "TLS 1.3 · 自动续期" : "TLS 1.3 · Auto-renew"}
                  footer={
                    <>
                      <span
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="tone-tabular text-[var(--tone-ink-faint)]"
                      >
                        {isZh ? "上次同步 09:42" : "Synced 09:42"}
                      </span>
                      <ToneButton variant="outline" size="sm" onClick={() => fireToast("success")}>
                        {isZh ? "保存" : "Save"}
                      </ToneButton>
                    </>
                  }
                >
                  <div className="space-y-4">
                    <ToneField label={isZh ? "主域名" : "Primary Host"}>
                      <ToneInput
                        value={shellDomain}
                        onChange={(e) => setShellDomain(e.target.value)}
                      />
                    </ToneField>
                    <ToneSwitch
                      checked={shellTlsStrict}
                      onCheckedChange={setShellTlsStrict}
                      label={isZh ? "强制 HTTPS 与 HSTS" : "Enforce HTTPS & HSTS"}
                    />
                  </div>
                </ToneSettingsSection>
              </div>
            </ToneAppShell>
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
              <Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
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
            <nav
              aria-label={isZh ? "组件分类" : "Component sections"}
              className="sticky top-24 space-y-1"
            >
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
              exit={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: -4, transition: { duration: 0.12, ease: TONE_EASE_OUT } }
              }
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
          <ToneInput
            value={textVal}
            onChange={(e) => setTextVal(e.target.value)}
            placeholder="edge-node"
          />
          <ToneSwitch
            checked={sw1}
            onCheckedChange={setSw1}
            label={isZh ? "启用自动扩缩容" : "Auto scaling"}
          />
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
        message={
          isZh ? "删除后流量将自动切换至备用节点。" : "Traffic will fail over to standby nodes."
        }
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
          <ToneSwitch
            checked={sw1}
            onCheckedChange={setSw1}
            label={isZh ? "自动部署" : "Auto deploy"}
          />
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
  const [glassFrost, setGlassFrost] = React.useState(33);
  const [glassReduceTransparency, setGlassReduceTransparency] = React.useState(false);
  const rootOptics = React.useMemo(() => resolveToneGlassOptics(glassFrost), [glassFrost]);

  const systemGlassVars = React.useMemo<React.CSSProperties | undefined>(() => {
    if (glassReduceTransparency) return undefined;
    const regularTint = `color-mix(in srgb, var(--tone-bg-popover) ${rootOptics.tintPercent}%, transparent)`;
    const clearTint = `color-mix(in srgb, var(--tone-bg-popover) ${Math.max(14, Math.round(rootOptics.tintPercent * 0.62))}%, transparent)`;
    const elevatedTint = `color-mix(in srgb, var(--tone-bg-popover) ${Math.min(95, rootOptics.tintPercent + 16)}%, transparent)`;
    const barTint = `color-mix(in srgb, var(--tone-bg-surface) ${rootOptics.barTintPercent}%, transparent)`;
    const sheenTop = `color-mix(in srgb, var(--tone-glass-sheen, rgba(255, 255, 255, 0.18)) ${rootOptics.sheenPercent}%, transparent)`;
    const sheenMid = `color-mix(in srgb, var(--tone-glass-sheen, rgba(255, 255, 255, 0.18)) ${Math.round(rootOptics.sheenPercent * 0.24)}%, transparent)`;
    const sheenGrad = `linear-gradient(180deg, ${sheenTop} 0%, ${sheenMid} 44%, transparent 100%)`;
    return {
      "--tone-glass-bg": regularTint,
      "--tone-glass-bg-clear": clearTint,
      "--tone-glass-bg-elevated": elevatedTint,
      "--tone-glass-bar-bg": barTint,
      "--tone-glass-bar-blur": `${rootOptics.barBlurPx}px`,
      "--tone-glass-blur": `${rootOptics.blurPx}px`,
      "--tone-glass-blur-clear": `${Math.max(4, Math.round(rootOptics.blurPx * 0.65))}px`,
      "--tone-glass-saturate": `${Math.round(rootOptics.saturate * 100)}%`,
      "--tone-glass-fill": sheenGrad,
      "--tone-glass-fill-clear": sheenGrad,
      "--tone-glass-fill-elevated": sheenGrad,
    } as React.CSSProperties;
  }, [glassReduceTransparency, rootOptics]);

  return (
    <div
      data-tone-glass-clarity={glassReduceTransparency ? undefined : rootOptics.clarity}
      data-tone-surface={glassReduceTransparency ? "solid" : undefined}
      style={systemGlassVars}
      className="min-h-dvh w-full"
    >
      <TonePortalProvider>
        <ToneMotionRoot>
          <ToneSoundProvider>
            <ToneTooltipProvider>
              <ToneToaster>
                <ToneShowcaseInner
                  locale={locale}
                  showHeader={showHeader}
                  glassFrost={glassFrost}
                  setGlassFrost={setGlassFrost}
                  glassReduceTransparency={glassReduceTransparency}
                  setGlassReduceTransparency={setGlassReduceTransparency}
                />
              </ToneToaster>
            </ToneTooltipProvider>
          </ToneSoundProvider>
        </ToneMotionRoot>
      </TonePortalProvider>
    </div>
  );
}
