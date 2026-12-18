import { z } from "zod";
import type { ToneComponentCategory, ToneComponentMap } from "./catalog.ts";

const CODE_LANGUAGES = [
  "tsx",
  "ts",
  "jsx",
  "js",
  "css",
  "html",
  "yaml",
  "markdown",
  "md",
  "bash",
  "sh",
  "json",
  "python",
  "py",
  "sql",
  "go",
  "rust",
  "rs",
  "swift",
  "kotlin",
  "kt",
  "diff",
  "text",
] as const;

const CHART_CURVES = ["smooth", "linear", "step"] as const;

const TABLE_CELL_VALUE = z.union([z.string(), z.number(), z.boolean(), z.null()]);

const CHART_REFERENCE_LINE = z.object({
  value: z.number(),
  label: z.string().optional(),
  colorVar: z.string().optional(),
  dashed: z.boolean().optional(),
});

const CHART_THRESHOLD_BAND = z.object({
  from: z.number(),
  to: z.number(),
  label: z.string().optional(),
  colorVar: z.string().optional(),
});

const LINE_SERIES_ITEM = z.object({
  id: z.string().min(1),
  label: z.string(),
  data: z.array(z.number()),
  colorVar: z.string().optional(),
  area: z.boolean().optional(),
  dashed: z.boolean().optional(),
});

const BAR_SERIES_ITEM = z.object({
  id: z.string().min(1),
  label: z.string(),
  data: z.array(z.number()),
  colorVar: z.string().optional(),
});

const CITATION_SOURCE_ITEM = z.object({
  id: z.string().min(1),
  index: z.number().int().positive(),
  title: z.string(),
  domain: z.string(),
  url: z.string().optional(),
  excerpt: z.string(),
  confidence: z.number().optional(),
  publishedAt: z.string().optional(),
});

const DIFF_LINE_ITEM = z.object({
  kind: z.enum(["context", "add", "del"]),
  oldLine: z.number().int().optional(),
  newLine: z.number().int().optional(),
  content: z.string(),
});

const DIFF_HUNK_ITEM = z.object({
  id: z.string().min(1),
  header: z.string(),
  decision: z.enum(["pending", "accepted", "rejected"]).optional(),
  lines: z.array(DIFF_LINE_ITEM),
});

/**
 * Extended 33 Tone GenUI component definitions (completing the 59-component standard
 * Tone GenUI 2.0 catalog alongside the 26 core components in `catalog.ts`).
 *
 * All data, chart, and AI list components consume inline array props (`columns`,
 * `rows`, `data`, `series`, `segments`, `stages`, `cells`, `items`, `steps`, `sources`)
 * instead of fragmented child element nodes.
 */
export const toneExtendedComponents = {
  // ── Status & Feedback (+1 -> 10 total) ───────────────────────────────────
  StatusView: {
    category: "feedback" as ToneComponentCategory,
    props: z.object({
      status: z
        .enum(["empty", "404", "403", "500", "offline", "rate-limited"])
        .describe("Canonical operational or empty state kind"),
      title: z.string().optional().describe("Custom heading overriding the default status title"),
      description: z.string().optional().describe("Supporting recovery guidance"),
      code: z.string().optional().describe("Optional error/status code badge override"),
      traceId: z.string().optional().describe("Copyable trace identifier for incident triage"),
      illustration: z
        .union([
          z.enum([
            "empty",
            "search",
            "error",
            "inbox",
            "offline",
            "forbidden",
            "not-found",
            "rate-limited",
          ]),
          z.literal(false),
        ])
        .optional()
        .describe("Optional architectural SVG illustration override or false for compact icon"),
      primaryActionLabel: z.string().optional().describe("Primary CTA button label"),
      secondaryActionLabel: z.string().optional().describe("Secondary CTA button label"),
      compact: z.boolean().optional().describe("Compact spacing mode for embedded cards/panels"),
    }),
    events: ["primaryAction", "secondaryAction"] as const,
    description:
      "Full empty, permission, offline, rate-limited, or error state view backed by real ToneStatusView.",
    whenToUse:
      "Display empty collections, 404/403/500 errors, offline notices, or rate-limit recovery states.",
    avoidWhen:
      "Avoid using StatusView for inline form warnings or non-blocking banners; use Alert or Banner instead.",
  },

  // ── Inputs & Controls (+2 -> 10 total) ───────────────────────────────────
  Form: {
    category: "input" as ToneComponentCategory,
    props: z.object({
      formId: z.string().min(1).optional().describe("Logical form identifier"),
      title: z.string().optional().describe("Optional form header title"),
      description: z.string().optional().describe("Optional form description"),
      submitLabel: z.string().optional().describe("Built-in submit button label"),
      resetLabel: z.string().optional().describe("Optional built-in reset button label"),
      showActions: z
        .boolean()
        .optional()
        .describe("Render built-in submit/reset footer controls when true"),
      disabled: z.boolean().optional().describe("Disables form actions while busy"),
      gap: z.enum(["xs", "sm", "md", "lg"]).optional().describe("Vertical rhythm between fields"),
    }),
    slots: ["default"] as const,
    events: ["submit", "reset"] as const,
    description:
      "Validated form container wired to the runtime validateForm() submit gate and field-level errors.",
    whenToUse:
      "Wrap editable inputs with declarative `validate` rules so invalid submissions are blocked cleanly.",
    avoidWhen:
      "Avoid wrapping read-only metrics or display-only cards in Form; use Card or Stack instead.",
  },
  ColorPicker: {
    category: "input" as ToneComponentCategory,
    props: z.object({
      label: z.string().optional().describe("Field label rendered above the color picker"),
      value: z.string().optional().describe("Controlled color value in HEX, RGB/RGBA, or OKLCH"),
      defaultValue: z.string().optional().describe("Uncontrolled initial color value"),
      format: z
        .enum(["hex", "rgb", "oklch"])
        .optional()
        .describe("Controlled active color format tab"),
      defaultFormat: z
        .enum(["hex", "rgb", "oklch"])
        .optional()
        .describe("Initial color format tab (hex, rgb, or oklch)"),
      formats: z
        .array(z.enum(["hex", "rgb", "oklch"]))
        .optional()
        .describe("Restrict available color format tabs (single item hides switcher)"),
      showAlpha: z.boolean().optional().describe("Enable opacity rail and alpha channel output"),
      showCopy: z.boolean().optional().describe("Show copy button inside popover"),
      swatches: z
        .array(
          z.union([
            z.string(),
            z.object({
              value: z.string(),
              label: z.string().optional(),
            }),
          ])
        )
        .optional()
        .describe("Preset swatch palette (pass empty array to hide)"),
      size: z.enum(["sm", "md", "lg"]).optional().describe("Trigger height tier"),
      disabled: z.boolean().optional().describe("Disables color picking"),
      name: z.string().optional().describe("Hidden form field name"),
      ariaLabel: z.string().optional().describe("Accessible trigger label"),
    }),
    events: ["change", "formatChange"] as const,
    description:
      "Wide-gamut HEX / RGB / OKLCH color picker with 2D HSV canvas, hue & opacity rails, EyeDropper, and preset swatches.",
    whenToUse:
      "Let users pick or inspect brand accent colors, chart series tints, or theme tokens in HEX, RGB, or OKLCH.",
    avoidWhen:
      "Avoid for choosing between a small fixed set of named presets; use SegmentedControl or Select instead.",
  },

  // ── Data & Content (6 total) ─────────────────────────────────────────────
  KpiCard: {
    category: "data" as ToneComponentCategory,
    props: z.object({
      label: z.string().min(1).describe("Metric label"),
      value: z.union([z.number(), z.string()]).describe("Primary KPI scalar readout"),
      prefix: z.string().optional().describe("Optional currency or unit prefix"),
      suffix: z.string().optional().describe("Optional unit suffix"),
      decimals: z.number().int().min(0).max(6).optional().describe("Fixed decimal precision"),
      delta: z.string().optional().describe("Formatted period delta (e.g. +14.2%)"),
      deltaTone: z
        .enum(["success", "danger", "neutral"])
        .optional()
        .describe("Directional delta polarity"),
      comparison: z.string().optional().describe('Comparison window (e.g. "vs last 30d")'),
      sparkline: z.array(z.number()).optional().describe("Inline numeric trend series"),
      target: z
        .object({
          current: z.number(),
          goal: z.number().positive(),
          label: z.string().optional(),
          showPercent: z.boolean().optional(),
        })
        .optional()
        .describe("Optional goal progress bar"),
      secondaryMetric: z
        .object({
          label: z.string(),
          value: z.union([z.string(), z.number()]),
        })
        .optional()
        .describe("Secondary supporting metric row"),
      footer: z.string().optional().describe("Optional footer note"),
      href: z.string().optional().describe("Optional safe drill-down link"),
      appearance: z.enum(["default", "hero"]).optional().describe("Typography scale preset"),
      variant: z.enum(["default", "subtle"]).optional().describe("Card surface hierarchy"),
      loading: z.boolean().optional().describe("Renders KPI skeleton placeholders"),
    }),
    events: ["press"] as const,
    description:
      "Telemetry KPI readout card with rolling number, delta, target bar, and mini sparkline backed by ToneKpiCard.",
    whenToUse:
      "Surface headline metrics, conversion rates, latency p95, or quota utilization summaries.",
    avoidWhen:
      "Avoid using KpiCard for multi-series trend comparisons or tabular records; use LineAreaChart or DataTable instead.",
  },
  DataTable: {
    category: "data" as ToneComponentCategory,
    props: z.object({
      columns: z
        .array(
          z.object({
            id: z.string().min(1),
            header: z.string().min(1),
            accessorKey: z.string().optional(),
            align: z.enum(["left", "right"]).optional(),
            sortable: z.boolean().optional(),
            hideBelowMd: z.boolean().optional(),
          })
        )
        .min(1)
        .describe("Inline column definitions"),
      rows: z
        .array(z.record(z.string(), TABLE_CELL_VALUE))
        .describe("Inline row objects keyed by column id/accessorKey"),
      rowIdKey: z.string().optional().describe('Row field used as stable ID (default "id")'),
      searchPlaceholder: z.string().optional().describe("Global filter placeholder"),
      searchValue: z.string().optional().describe("Controlled search query ($bindState)"),
      selectable: z.boolean().optional().describe("Enable row checkboxes"),
      selectedIds: z.array(z.string()).optional().describe("Controlled selected row IDs"),
      pageSize: z.number().int().min(1).max(100).optional().describe("Rows per page"),
      emptyTitle: z.string().optional().describe("Empty state heading"),
      mobileView: z.enum(["cards", "scroll"]).optional().describe("Responsive mobile presentation"),
      loading: z.boolean().optional().describe("Renders table skeleton rows"),
      enableColumnVisibility: z.boolean().optional().describe("Show column visibility toggle"),
    }),
    bindableProps: ["searchValue", "selectedIds"] as const,
    events: ["rowClick", "selectionChange", "searchChange"] as const,
    description:
      "Sortable, searchable, paginated table backed by real TanStack-powered ToneDataTable with inline columns and rows.",
    whenToUse:
      "Present structured tabular records (< 500 rows) with search, pagination, and optional row selection.",
    avoidWhen:
      "Avoid using DataTable for 1,000+ high-density rows (use VirtualDataGrid) or single-value metrics (use KpiCard).",
  },
  VirtualDataGrid: {
    category: "data" as ToneComponentCategory,
    props: z.object({
      columns: z
        .array(
          z.object({
            id: z.string().min(1),
            header: z.string().min(1),
            accessorKey: z.string().optional(),
            size: z.number().positive().optional(),
            align: z.enum(["left", "right", "center"]).optional(),
            sortable: z.boolean().optional(),
            resizable: z.boolean().optional(),
            pinnable: z.boolean().optional(),
            numeric: z.boolean().optional(),
            hideOnMobile: z.boolean().optional(),
          })
        )
        .min(1)
        .describe("Inline virtual grid column schema"),
      rows: z
        .array(z.record(z.string(), TABLE_CELL_VALUE))
        .describe("Inline dataset rows for virtualized scrolling"),
      rowIdKey: z.string().optional().describe('Row field used as stable ID (default "id")'),
      height: z.number().positive().optional().describe("Scroll viewport height in px"),
      rowHeight: z.number().positive().optional().describe("Estimated row height in px"),
      enableFiltering: z.boolean().optional().describe("Enable global search input"),
      enableSorting: z.boolean().optional().describe("Enable column sorting"),
      enableResizing: z.boolean().optional().describe("Enable column drag resizing"),
      enablePinning: z.boolean().optional().describe("Enable sticky column pinning"),
      enableColumnVisibility: z.boolean().optional().describe("Show column visibility popover"),
      selectable: z.boolean().optional().describe("Enable multi-row checkbox selection"),
      selectedRowIds: z.array(z.string()).optional().describe("Controlled selected row IDs"),
      searchPlaceholder: z.string().optional().describe("Filter input placeholder"),
      loading: z.boolean().optional().describe("Renders skeleton rows"),
      emptyTitle: z.string().optional().describe("Empty state heading"),
      emptyDescription: z.string().optional().describe("Empty state detail"),
    }),
    bindableProps: ["selectedRowIds"] as const,
    events: ["rowClick", "selectionChange"] as const,
    description:
      "High-density virtualized data grid backed by real ToneVirtualDataGrid with resizing, pinning, and inline rows.",
    whenToUse:
      "Display large datasets, logs, or analytics tables requiring smooth virtualized scrolling and sticky columns.",
    avoidWhen:
      "Avoid using VirtualDataGrid for tiny 3-5 row summaries where a lightweight DataTable is cleaner.",
  },
  CodeBlock: {
    category: "data" as ToneComponentCategory,
    props: z.object({
      code: z.string().optional().describe("Source code snippet (single-tab mode)"),
      title: z.string().optional().describe("Optional filename or snippet header"),
      language: z.enum(CODE_LANGUAGES).optional().describe("Syntax highlighting language"),
      tabs: z
        .array(
          z.object({
            id: z.string().min(1),
            label: z.string().min(1),
            code: z.string(),
            language: z.enum(CODE_LANGUAGES).optional(),
            highlightLines: z.array(z.number().int().positive()).optional(),
            addedLines: z.array(z.number().int().positive()).optional(),
            removedLines: z.array(z.number().int().positive()).optional(),
          })
        )
        .optional()
        .describe("Optional multi-tab code snippets"),
      highlightLines: z.array(z.number().int().positive()).optional().describe("Highlighted lines"),
      addedLines: z.array(z.number().int().positive()).optional().describe("Inline + lines"),
      removedLines: z.array(z.number().int().positive()).optional().describe("Inline - lines"),
      showLineNumbers: z.boolean().optional().describe("Show line number gutter"),
      defaultWrap: z.boolean().optional().describe("Wrap long lines by default"),
      showWrapToggle: z.boolean().optional().describe("Display wrap toggle control"),
      collapsible: z.boolean().optional().describe("Collapse long code blocks"),
      maxVisibleLines: z.number().int().positive().optional().describe("Visible line cap"),
      highlight: z.boolean().optional().describe("Enable Shiki syntax highlighting"),
    }),
    description:
      "Syntax-highlighted code block with copy button, line highlights, and multi-tab support backed by ToneCodeBlock.",
    whenToUse:
      "Show CLI commands, configuration snippets, API examples, or multi-language code tabs.",
    avoidWhen:
      "Avoid using CodeBlock for interactive hunk-by-hunk code review diffs; use DiffViewer instead.",
  },
  Markdown: {
    category: "data" as ToneComponentCategory,
    props: z.object({
      content: z.string().describe("Markdown prose content"),
      size: z.enum(["sm", "base"]).optional().describe("Typography scale"),
      mode: z.enum(["streaming", "static"]).optional().describe("Markdown rendering mode"),
      isAnimating: z.boolean().optional().describe("Indicates live streaming caret state"),
      controls: z.boolean().optional().describe("Show code/table utility controls"),
      lineNumbers: z.boolean().optional().describe("Show line numbers in fenced code blocks"),
      citations: z
        .array(CITATION_SOURCE_ITEM)
        .optional()
        .describe("Optional inline citation sources matching [1] markers"),
    }),
    events: ["selectCitation"] as const,
    description:
      "Zero-flicker streaming Markdown renderer with inline citation chips backed by real ToneStreamMarkdown.",
    whenToUse:
      "Render formatted rich prose, lists, inline code, tables, or cited summaries inside structured UI.",
    avoidWhen: "Avoid using Markdown for single short labels or badges; use Text or Badge instead.",
  },
  Timeline: {
    category: "data" as ToneComponentCategory,
    props: z.object({
      items: z
        .array(
          z.object({
            id: z.string().min(1),
            title: z.string().min(1),
            time: z.string(),
            detail: z.string().optional(),
            badge: z.string().optional(),
            meta: z.string().optional(),
            tone: z.enum(["neutral", "success", "info", "warning", "danger"]).optional(),
          })
        )
        .min(1)
        .describe("Chronological timeline events"),
      animateOnMount: z.boolean().optional().describe("Optional bounded mount stagger"),
    }),
    description:
      "Chronological vertical event stream backed by real ToneTimeline with optical status icons.",
    whenToUse:
      "Display deployment history, audit trails, incident chronologies, or order milestones.",
    avoidWhen:
      "Avoid using Timeline for interactive agent execution plans with checkboxes; use AgentPlanCard instead.",
  },

  // ── Charts & Analytics (11 total, backed by charts.tsx) ──────────────────
  ChartCard: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      title: z.string().min(1).describe("Analytical chart title"),
      subtitle: z.string().optional().describe("Supporting time range or scope subtitle"),
      metric: z.union([z.string(), z.number()]).optional().describe("Headline summary readout"),
      delta: z.string().optional().describe("Formatted delta string"),
      deltaTone: z
        .enum(["success", "danger", "destructive", "neutral"])
        .optional()
        .describe("Delta polarity"),
      loading: z.boolean().optional().describe("Renders chart skeleton state"),
      empty: z.boolean().optional().describe("Renders empty chart placeholder"),
      emptyTitle: z.string().optional().describe("Empty state heading"),
      emptyDescription: z.string().optional().describe("Empty state detail"),
      tableData: z
        .object({
          headers: z.array(z.string()),
          rows: z.array(z.array(z.union([z.string(), z.number()]))),
        })
        .optional()
        .describe("Optional tabular dataset enabling Chart/Table toggle"),
      defaultView: z.enum(["chart", "table"]).optional().describe("Initial Chart/Table view"),
      showExportCsv: z.boolean().optional().describe("Show CSV export trigger"),
      footer: z.string().optional().describe("Optional analytical footnote"),
    }),
    slots: ["default"] as const,
    events: ["exportCsv"] as const,
    description:
      "Standardized analytical chart container with headline metric, Chart/Table toggle, and CSV export backed by ToneChartCard.",
    whenToUse:
      "Wrap one chart (BarChart, LineAreaChart, DonutChart, etc.) with title, KPI readout, and table toggle.",
    avoidWhen:
      "Avoid using ChartCard for general form layouts or non-analytical content; use Card instead.",
  },
  BarChart: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      labels: z.array(z.string()).describe("Category axis labels"),
      series: z.array(BAR_SERIES_ITEM).min(1).describe("Inline bar data series"),
      height: z.number().positive().optional().describe("Chart height in px"),
      orientation: z
        .enum(["vertical", "horizontal"])
        .optional()
        .describe("Vertical column or horizontal bar orientation"),
      showGrid: z.boolean().optional().describe("Show horizontal/vertical gridlines"),
      showLegend: z.boolean().optional().describe("Show interactive series legend"),
      barRadius: z.number().min(0).optional().describe("Bar corner radius in px"),
      stacked: z.boolean().optional().describe("Stack series cumulatively"),
      normalized: z.boolean().optional().describe("Render 100% normalized stacked bars"),
      showValues: z.boolean().optional().describe("Render direct tabular values on bars"),
      referenceLines: z
        .array(CHART_REFERENCE_LINE)
        .optional()
        .describe("Threshold reference lines"),
      thresholdBands: z.array(CHART_THRESHOLD_BAND).optional().describe("Shaded target bands"),
      ariaLabel: z.string().optional().describe("Accessible chart label"),
      emptyLabel: z.string().optional().describe("Empty chart copy"),
    }),
    events: ["pointClick"] as const,
    description:
      "Vertical, horizontal, stacked, or normalized bar chart backed by real ToneBarChart.",
    whenToUse:
      "Compare categorical totals, rankings, or period breakdowns across discrete buckets.",
    avoidWhen:
      "Avoid using BarChart for continuous high-frequency time trends (use LineAreaChart) or single-row share bars (use BreakdownBar).",
  },
  LineAreaChart: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      labels: z.array(z.string()).describe("X-axis time or ordered step labels"),
      series: z.array(LINE_SERIES_ITEM).min(1).describe("Inline line/area series"),
      height: z.number().positive().optional().describe("Chart height in px"),
      showGrid: z.boolean().optional().describe("Show reference gridlines"),
      showLegend: z.boolean().optional().describe("Show series legend"),
      smooth: z.boolean().optional().describe("Smooth monotone interpolation"),
      curve: z.enum(CHART_CURVES).optional().describe("Curve interpolation mode"),
      stacked: z.boolean().optional().describe("Stack series cumulatively"),
      referenceLines: z
        .array(CHART_REFERENCE_LINE)
        .optional()
        .describe("Reference threshold lines"),
      thresholdBands: z.array(CHART_THRESHOLD_BAND).optional().describe("Shaded tolerance bands"),
      ariaLabel: z.string().optional().describe("Accessible chart label"),
      emptyLabel: z.string().optional().describe("Empty chart copy"),
    }),
    events: ["pointClick"] as const,
    description:
      "Interactive multi-series line and area chart with crosshair tooltip backed by real ToneLineAreaChart.",
    whenToUse:
      "Visualize continuous time-series trends, latency trajectories, or cumulative growth curves.",
    avoidWhen:
      "Avoid using LineAreaChart for unordered categories (use BarChart) or inline micro-trends (use Sparkline).",
  },
  DonutChart: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      segments: z
        .array(
          z.object({
            id: z.string().min(1),
            label: z.string(),
            value: z.number(),
            colorVar: z.string().optional(),
          })
        )
        .min(1)
        .describe("Proportional ring segments"),
      size: z.number().positive().optional().describe("Outer ring diameter in px"),
      thickness: z.number().positive().optional().describe("Ring stroke width in px"),
      centerLabel: z.string().optional().describe("Subtitle rendered inside ring center"),
      centerValue: z
        .union([z.string(), z.number()])
        .optional()
        .describe("Primary readout rendered inside ring center"),
      showLegend: z.boolean().optional().describe("Show interactive percentage legend"),
      emptyLabel: z.string().optional().describe("Empty state copy"),
    }),
    description:
      "Proportional donut ring chart with interactive hover legend backed by real ToneDonutChart.",
    whenToUse:
      "Show part-to-whole composition across 2–6 clear categories with a central total readout.",
    avoidWhen:
      "Avoid using DonutChart with more than 6–7 slices or for time-series trends; use BreakdownBar or BarChart instead.",
  },
  Sparkline: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      data: z.array(z.number()).min(2).describe("Numeric trend points"),
      width: z.number().positive().optional().describe("SVG width in px"),
      height: z.number().positive().optional().describe("SVG height in px"),
      colorVar: z.string().optional().describe("Semantic --tone-chart-* token variable"),
      variant: z.enum(["line", "area", "bars"]).optional().describe("Micro-chart geometry"),
      showEndDot: z.boolean().optional().describe("Highlight final data point"),
      interactive: z.boolean().optional().describe("Enable hover crosshair readout"),
      labels: z.array(z.string()).optional().describe("Optional x-axis labels for hover"),
      referenceValue: z.number().optional().describe("Optional baseline reference value"),
      animate: z.boolean().optional().describe("Enable entrance draw motion"),
      responsive: z
        .boolean()
        .optional()
        .describe("Expand sparkline to fill parent container width"),
      ariaLabel: z.string().optional().describe("Accessible label"),
    }),
    description:
      "Compact inline micro-trend sparkline (line/area/bars) backed by real ToneSparkline.",
    whenToUse:
      "Embed lightweight trend indicators inside summary rows, compact cards, or table cells.",
    avoidWhen:
      "Avoid using Sparkline when labeled axes, multi-series legends, or exact tick scales are required; use LineAreaChart instead.",
  },
  BreakdownBar: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      segments: z
        .array(
          z.object({
            id: z.string().min(1),
            label: z.string(),
            value: z.number(),
            colorVar: z.string().optional(),
            detail: z.string().optional(),
          })
        )
        .min(1)
        .describe("Horizontal proportional segments"),
      total: z.number().positive().optional().describe("Optional milestone total denominator"),
      title: z.string().optional().describe("Header title above segmented bar"),
      showTotal: z.boolean().optional().describe("Show formatted total at top-right"),
      height: z.number().positive().optional().describe("Track height in px"),
      showLegend: z.boolean().optional().describe("Show interactive segment legend"),
      showPercent: z.boolean().optional().describe("Show percentage next to legend items"),
      activeId: z
        .string()
        .nullable()
        .optional()
        .describe("Controlled active segment ID ($bindState)"),
      ariaLabel: z.string().optional().describe("Accessible label"),
      emptyLabel: z.string().optional().describe("Empty state copy"),
    }),
    bindableProps: ["activeId"] as const,
    events: ["select", "change"] as const,
    description:
      "Horizontal proportional breakdown bar with interactive legend backed by real ToneBreakdownBar.",
    whenToUse:
      "Show storage allocation, token/cost splits, or pipeline status shares in a single compact row.",
    avoidWhen:
      "Avoid using BreakdownBar for multi-period trends or dual-axis comparisons; use BarChart or ComboChart instead.",
  },
  ComboChart: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      labels: z.array(z.string()).describe("Shared X-axis category/time labels"),
      barSeries: z.array(BAR_SERIES_ITEM).min(1).describe("Left Y-axis bar series"),
      lineSeries: z.array(LINE_SERIES_ITEM).min(1).describe("Right Y-axis line series"),
      height: z.number().positive().optional().describe("Chart height in px"),
      leftAxisLabel: z.string().optional().describe("Left Y-axis unit label"),
      rightAxisLabel: z.string().optional().describe("Right Y-axis unit label"),
      stackedBars: z.boolean().optional().describe("Stack bar series"),
      curve: z.enum(CHART_CURVES).optional().describe("Line curve interpolation"),
      barRadius: z.number().min(0).optional().describe("Bar corner radius"),
      showGrid: z.boolean().optional().describe("Show gridlines"),
      showLegend: z.boolean().optional().describe("Show legend"),
      referenceLines: z
        .array(
          CHART_REFERENCE_LINE.extend({
            axis: z.enum(["left", "right"]).optional(),
          })
        )
        .optional()
        .describe("Axis-scoped reference lines"),
      ariaLabel: z.string().optional().describe("Accessible chart label"),
      emptyLabel: z.string().optional().describe("Empty state copy"),
    }),
    events: ["pointClick"] as const,
    description: "Dual Y-axis Bar + Line combination chart backed by real ToneComboChart.",
    whenToUse:
      "Correlate volume bars (e.g. requests/revenue) against a secondary rate line (e.g. error %/margin).",
    avoidWhen:
      "Avoid using ComboChart when all series share one unit and scale; use BarChart or LineAreaChart instead.",
  },
  HeatmapGrid: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      data: z
        .array(
          z.object({
            date: z.string(),
            count: z.number(),
            label: z.string().optional(),
          })
        )
        .describe("Daily activity cells (YYYY-MM-DD + count)"),
      unitLabel: z.string().optional().describe('Unit label (e.g. "commits", "deploys")'),
      emptyLabel: z.string().optional().describe("Empty state copy"),
    }),
    description:
      "Calendar-style activity contribution heatmap grid backed by real ToneHeatmapGrid.",
    whenToUse:
      "Visualize daily commit cadence, release frequency, or recurring activity streaks over weeks.",
    avoidWhen:
      "Avoid using HeatmapGrid for arbitrary 2D X × Y correlation matrices; use MatrixHeatmap instead.",
  },
  MatrixHeatmap: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      xLabels: z.array(z.string()).min(1).describe("Column dimension labels"),
      yLabels: z.array(z.string()).min(1).describe("Row dimension labels"),
      cells: z
        .array(
          z.object({
            x: z.number().int().min(0),
            y: z.number().int().min(0),
            value: z.number(),
            label: z.string().optional(),
          })
        )
        .describe("2D matrix cell values indexed by (x, y)"),
      colorVar: z.string().optional().describe("Optional single-hue --tone-* color variable"),
      showValues: z.boolean().optional().describe("Show numeric value inside cells"),
      unitLabel: z.string().optional().describe("Unit suffix shown in live readout"),
      minValue: z.number().optional().describe("Explicit lower color scale bound"),
      maxValue: z.number().optional().describe("Explicit upper color scale bound"),
      ariaLabel: z.string().optional().describe("Accessible grid label"),
      emptyLabel: z.string().optional().describe("Empty state copy"),
    }),
    events: ["cellClick"] as const,
    description:
      "2D X × Y matrix heatmap with crosshair highlighting backed by real ToneMatrixHeatmap.",
    whenToUse:
      "Visualize cohort retention tables, region × latency grids, or feature correlation matrices.",
    avoidWhen:
      "Avoid using MatrixHeatmap for calendar-day activity streaks (use HeatmapGrid) or simple records (use DataTable).",
  },
  FunnelChart: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      stages: z
        .array(
          z.object({
            id: z.string().min(1),
            label: z.string(),
            value: z.number(),
            compareValue: z.number().optional(),
            colorVar: z.string().optional(),
            detail: z.string().optional(),
          })
        )
        .min(1)
        .describe("Ordered funnel stages with values and optional baseline comparison"),
      primaryLabel: z.string().optional().describe("Primary period legend label"),
      compareLabel: z.string().optional().describe("Comparison baseline legend label"),
      showStepRates: z.boolean().optional().describe("Show step-to-step retention arrows"),
      showOverallRates: z.boolean().optional().describe("Show cumulative conversion badges"),
      ariaLabel: z.string().optional().describe("Accessible chart label"),
      emptyLabel: z.string().optional().describe("Empty state copy"),
    }),
    events: ["stageClick"] as const,
    description:
      "Sequential conversion funnel chart with step retention and baseline comparison backed by real ToneFunnelChart.",
    whenToUse:
      "Analyze sequential drop-off across onboarding, checkout, sales pipeline, or query stages.",
    avoidWhen:
      "Avoid using FunnelChart for non-sequential independent categories; use BarChart instead.",
  },
  RadialGauge: {
    category: "charts" as ToneComponentCategory,
    props: z.object({
      value: z.number().describe("Current scalar gauge value"),
      min: z.number().optional().describe("Lower bound (default 0)"),
      max: z.number().optional().describe("Upper bound (default 100)"),
      variant: z
        .enum(["semi", "full"])
        .optional()
        .describe("180-degree semi or 360-degree full ring"),
      size: z.number().positive().optional().describe("Outer diameter in px"),
      thickness: z.number().positive().optional().describe("Arc stroke thickness in px"),
      label: z.string().optional().describe("Primary center label"),
      sublabel: z.string().optional().describe("Secondary center sublabel"),
      colorVar: z.string().optional().describe("Semantic --tone-* arc color variable"),
      thresholds: z
        .array(
          z.object({
            value: z.number(),
            colorVar: z.string(),
          })
        )
        .optional()
        .describe("Threshold color breakpoints"),
      showBounds: z.boolean().optional().describe("Display min/max numeric labels"),
      ariaLabel: z.string().optional().describe("Accessible meter label"),
    }),
    description: "Semi-circular or circular radial gauge meter backed by real ToneRadialGauge.",
    whenToUse:
      "Highlight a single bounded health score, SLA attainment, or capacity percentage prominently.",
    avoidWhen:
      "Avoid stacking many RadialGauges inside tight rows where linear Meter or KpiCard is more legible.",
  },

  // ── Overlays & Modals (4 total) ──────────────────────────────────────────
  Dialog: {
    category: "overlay" as ToneComponentCategory,
    props: z.object({
      open: z.boolean().describe("Controlled modal open state ($bindState)"),
      title: z.string().optional().describe("Dialog title"),
      description: z.string().optional().describe("Dialog supporting description"),
      maxWidth: z
        .enum(["sm", "md", "lg", "xl", "2xl", "full"])
        .optional()
        .describe("Maximum dialog width token"),
      role: z.enum(["dialog", "alertdialog"]).optional().describe("ARIA dialog role"),
      closeOnBackdropClick: z.boolean().optional().describe("Dismiss on backdrop click"),
      closeOnEscape: z.boolean().optional().describe("Dismiss on Escape key"),
      closeDisabled: z.boolean().optional().describe("Prevent manual dismissal while busy"),
    }),
    slots: ["default"] as const,
    bindableProps: ["open"] as const,
    events: ["close", "change"] as const,
    description: "Centered modal dialog backed by real Base UI ToneDialog.",
    whenToUse:
      "Present focused detail forms, previews, or multi-step modals triggered by user state.",
    avoidWhen:
      "Avoid using Dialog for simple binary destructive confirmation (use ConfirmDialog) or edge drawers (use Sheet/Drawer).",
  },
  Sheet: {
    category: "overlay" as ToneComponentCategory,
    props: z.object({
      open: z.boolean().describe("Controlled sheet open state ($bindState)"),
      title: z.string().optional().describe("Sheet title"),
      subtitle: z.string().optional().describe("Sheet subtitle"),
      description: z.string().optional().describe("Sheet description"),
      side: z.enum(["right", "left", "bottom"]).optional().describe("Slide-in viewport edge"),
      closeOnBackdropClick: z.boolean().optional().describe("Dismiss on backdrop click"),
      closeOnEscape: z.boolean().optional().describe("Dismiss on Escape key"),
      contained: z.boolean().optional().describe("Render contained within parent portal scope"),
    }),
    slots: ["default"] as const,
    bindableProps: ["open"] as const,
    events: ["close", "change"] as const,
    description: "Edge-docked sliding inspector or settings panel backed by real ToneSheet.",
    whenToUse:
      "Reveal record inspectors, filter panels, or secondary detail workflows without losing page context.",
    avoidWhen:
      "Avoid using Sheet for urgent centered blocking confirmations; use ConfirmDialog or Dialog instead.",
  },
  Drawer: {
    category: "overlay" as ToneComponentCategory,
    props: z.object({
      open: z.boolean().describe("Controlled bottom drawer open state ($bindState)"),
      title: z.string().optional().describe("Drawer title"),
      description: z.string().optional().describe("Drawer description"),
      snapPoints: z.array(z.number().positive()).optional().describe("Optional snap point heights"),
      closeOnBackdropClick: z.boolean().optional().describe("Dismiss on backdrop click"),
      closeOnEscape: z.boolean().optional().describe("Dismiss on Escape key"),
      contained: z.boolean().optional().describe("Render contained within parent portal scope"),
    }),
    slots: ["default"] as const,
    bindableProps: ["open"] as const,
    events: ["close", "change"] as const,
    description: "Bottom drag-to-dismiss drawer backed by real ToneDrawer.",
    whenToUse:
      "Present compact mobile-friendly bottom trays, quick selectors, or contextual action sheets.",
    avoidWhen: "Avoid using Drawer for wide desktop side inspectors; use Sheet or Dialog instead.",
  },
  ConfirmDialog: {
    category: "overlay" as ToneComponentCategory,
    props: z.object({
      open: z.boolean().describe("Controlled confirmation open state ($bindState)"),
      title: z.string().min(1).describe("Confirmation prompt heading"),
      message: z.string().optional().describe("Consequence explanation message"),
      confirmLabel: z.string().optional().describe("Confirm button label"),
      cancelLabel: z.string().optional().describe("Cancel button label"),
      destructive: z
        .boolean()
        .optional()
        .describe("Style confirm action as destructive for irreversible operations"),
      loading: z.boolean().optional().describe("Show loading state while confirming"),
    }),
    bindableProps: ["open"] as const,
    events: ["confirm", "cancel", "change"] as const,
    description: "Focused alertdialog confirmation modal backed by real ToneConfirmDialog.",
    whenToUse:
      "Gate high-impact or irreversible user actions with explicit Confirm and Cancel buttons.",
    avoidWhen:
      "Avoid using ConfirmDialog for complex multi-field forms (use Dialog) or agent tool approvals (use ApprovalCard).",
  },

  // ── AI-Native Components (9 total) ───────────────────────────────────────
  ReasoningPanel: {
    category: "ai" as ToneComponentCategory,
    props: z.object({
      status: z.enum(["thinking", "done"]).describe("Active thinking or settled reasoning state"),
      title: z.string().optional().describe("Optional header summary"),
      durationSec: z.number().min(0).optional().describe("Elapsed reasoning duration in seconds"),
      steps: z.array(z.string()).optional().describe("Inline reasoning step lines"),
      content: z.string().optional().describe("Optional plain reasoning prose"),
      open: z.boolean().optional().describe("Controlled expanded state ($bindState)"),
      defaultOpen: z.boolean().optional().describe("Initial expanded state when uncontrolled"),
    }),
    bindableProps: ["open"] as const,
    events: ["change"] as const,
    description:
      "Collapsible AI chain-of-thought reasoning disclosure backed by real ToneReasoningPanel.",
    whenToUse:
      "Display model thinking duration and structured reasoning steps without crowding the final answer.",
    avoidWhen:
      "Avoid using ReasoningPanel for live tool execution traces (use ToolTrace) or editable plans (use AgentPlanCard).",
  },
  SourcesBar: {
    category: "ai" as ToneComponentCategory,
    props: z.object({
      sources: z.array(CITATION_SOURCE_ITEM).min(1).describe("Inline cited evidence sources"),
      defaultExpanded: z.boolean().optional().describe("Expand source cards by default"),
    }),
    events: ["selectSource"] as const,
    description: "Expandable evidence & citation sources tray backed by real ToneSourcesBar.",
    whenToUse: "Summarize RAG documents, web citations, or reference links backing an AI answer.",
    avoidWhen:
      "Avoid using SourcesBar for navigation trails (use Breadcrumb) or active context tokens (use ContextTray).",
  },
  DiffViewer: {
    category: "ai" as ToneComponentCategory,
    props: z.object({
      filename: z.string().optional().describe("Single-file diff filename"),
      language: z.string().optional().describe("Syntax language hint"),
      oldCode: z.string().optional().describe("Raw original text for automatic Myers diff"),
      newCode: z.string().optional().describe("Raw updated text for automatic Myers diff"),
      hunks: z.array(DIFF_HUNK_ITEM).optional().describe("Structured single-file diff hunks"),
      files: z
        .array(
          z.object({
            id: z.string().min(1),
            filename: z.string(),
            language: z.string().optional(),
            hunks: z.array(DIFF_HUNK_ITEM),
          })
        )
        .optional()
        .describe("Multi-file diff tabs"),
      activeFileId: z.string().optional().describe("Controlled active file tab ID ($bindState)"),
      viewMode: z.enum(["unified", "split"]).optional().describe("Controlled diff view mode"),
      defaultViewMode: z.enum(["unified", "split"]).optional().describe("Initial diff layout"),
      collapseThreshold: z.number().int().min(0).optional().describe("Context folding threshold"),
    }),
    bindableProps: ["viewMode", "activeFileId"] as const,
    events: ["decision", "applyAll", "viewModeChange", "activeFileChange"] as const,
    description:
      "Unified/split code & spec diff reviewer with hunk accept/reject actions backed by real ToneDiffViewer.",
    whenToUse:
      "Review proposed file edits, config patches, or version comparisons with hunk-level decisions.",
    avoidWhen: "Avoid using DiffViewer for static read-only code snippets; use CodeBlock instead.",
  },
  ToolTrace: {
    category: "ai" as ToneComponentCategory,
    props: z.object({
      title: z.string().optional().describe("Collapsed trace summary title"),
      defaultOpen: z.boolean().optional().describe("Expand step list by default"),
      steps: z
        .array(
          z.object({
            id: z.string().min(1),
            tool: z.string().min(1),
            label: z.string(),
            status: z.enum(["running", "done", "error"]),
            durationMs: z.number().min(0).optional(),
            diff: z
              .array(
                z.object({
                  kind: z.enum(["add", "del", "ctx"]),
                  line: z.string(),
                })
              )
              .optional(),
          })
        )
        .min(1)
        .describe("Ordered tool invocation steps"),
    }),
    description:
      "Compact collapsible multi-step agent tool execution trace backed by real ToneToolTrace.",
    whenToUse: "Show a concise sequence of tool executions with timings and optional inline diffs.",
    avoidWhen:
      "Avoid using ToolTrace when rich SQL/terminal/search results or approval controls are needed; use ToolCallCard instead.",
  },
  ToolCallCard: {
    category: "ai" as ToneComponentCategory,
    props: z.object({
      kind: z
        .enum(["terminal", "sql", "search", "screenshot", "generic"])
        .optional()
        .describe("Specialized tool output presentation"),
      toolName: z.string().min(1).describe("Tool identifier"),
      title: z.string().optional().describe("Human-readable tool call summary"),
      status: z
        .enum(["queued", "running", "awaiting_approval", "success", "error", "cancelled"])
        .describe("Current tool execution status"),
      durationMs: z.number().min(0).optional().describe("Execution duration in ms"),
      command: z.string().optional().describe("Executed shell command (terminal kind)"),
      logs: z
        .union([z.string(), z.array(z.string())])
        .optional()
        .describe("Terminal log lines"),
      exitCode: z.number().int().optional().describe("Process exit code"),
      query: z.string().optional().describe("Executed SQL query (sql kind)"),
      sqlResult: z
        .object({
          columns: z.array(z.string()),
          rows: z.array(z.array(TABLE_CELL_VALUE)),
          rowCount: z.number().int().optional(),
        })
        .optional()
        .describe("Tabular SQL query result"),
      searchQuery: z.string().optional().describe("Search query string (search kind)"),
      searchResults: z
        .array(
          z.object({
            title: z.string(),
            url: z.string().optional(),
            domain: z.string().optional(),
            snippet: z.string().optional(),
          })
        )
        .optional()
        .describe("Search result snippets"),
      url: z.string().optional().describe("Safe target URL"),
      src: z.string().optional().describe("Safe screenshot image URL (screenshot kind)"),
      imageAlt: z.string().optional().describe("Screenshot accessible alt text"),
      viewportLabel: z.string().optional().describe("Screenshot viewport label"),
      input: z.unknown().optional().describe("Generic structured tool input"),
      output: z.unknown().optional().describe("Generic structured tool output"),
      error: z.string().optional().describe("Error output string"),
      approvalReason: z.string().optional().describe("Reason shown when awaiting_approval"),
      defaultExpanded: z.boolean().optional().describe("Initial expanded state"),
      expanded: z.boolean().optional().describe("Controlled expanded state ($bindState)"),
    }),
    bindableProps: ["expanded"] as const,
    events: ["approve", "reject", "cancel", "retry", "change"] as const,
    description:
      "Rich inspectable tool call card supporting terminal, SQL, search, screenshot, and approval states backed by ToneToolCallCard.",
    whenToUse:
      "Inspect a single tool invocation's structured input, terminal/SQL/search output, or retry/cancel actions.",
    avoidWhen:
      "Avoid using ToolCallCard to summarize 5+ lightweight sequential steps; use ToolTrace instead.",
  },
  AgentPlanCard: {
    category: "ai" as ToneComponentCategory,
    props: z.object({
      title: z.string().optional().describe("Plan card title"),
      steps: z
        .array(
          z.object({
            id: z.string().min(1),
            title: z.string().min(1),
            detail: z.string().optional(),
            status: z.enum(["pending", "in_progress", "done", "skipped"]),
          })
        )
        .min(1)
        .describe("Ordered execution checklist steps"),
      editable: z.boolean().optional().describe("Allow adding/removing/toggling steps"),
    }),
    events: ["toggleStep", "addStep", "removeStep"] as const,
    description: "Live agent checklist and progress plan card backed by real ToneAgentPlanCard.",
    whenToUse:
      "Track multi-step agent execution plans with live completion percentages and step toggling.",
    avoidWhen:
      "Avoid using AgentPlanCard for historical completed audit logs; use Timeline instead.",
  },
  TokenMeter: {
    category: "ai" as ToneComponentCategory,
    props: z.object({
      usedTokens: z.number().min(0).describe("Consumed context window tokens"),
      maxTokens: z.number().positive().describe("Maximum model context window"),
      breakdown: z
        .object({
          system: z.number().min(0),
          history: z.number().min(0),
          files: z.number().min(0),
          output: z.number().min(0),
        })
        .optional()
        .describe("Token distribution across system, history, files, and output"),
      cacheHitRate: z.number().min(0).max(100).optional().describe("Prompt cache hit rate %"),
      estimatedCostUsd: z.number().min(0).optional().describe("Estimated USD cost"),
      tokensPerSec: z.number().min(0).optional().describe("Streaming throughput in tok/s"),
      model: z.string().optional().describe("Active model label"),
      align: z.enum(["start", "center", "end"]).optional().describe("Popover alignment"),
    }),
    events: ["openTray"] as const,
    description:
      "Compact context-window token gauge with breakdown popover backed by real ToneTokenMeter.",
    whenToUse:
      "Display live LLM context window consumption, cache hit rate, throughput, and estimated cost.",
    avoidWhen: "Avoid using TokenMeter for generic non-AI storage quotas; use Meter instead.",
  },
  ApprovalCard: {
    category: "ai" as ToneComponentCategory,
    props: z.object({
      title: z.string().min(1).describe("Action or permission request title"),
      scope: z.array(z.string()).optional().describe("Affected resources or command scope lines"),
      riskLevel: z
        .enum(["low", "medium", "high", "critical"])
        .optional()
        .describe("Risk severity indicator"),
      parameters: z
        .array(
          z.object({
            key: z.string().min(1),
            value: z.string(),
            editable: z.boolean().optional(),
            description: z.string().optional(),
          })
        )
        .optional()
        .describe("Inspectable or editable action parameters"),
      status: z
        .enum(["pending", "approved", "rejected"])
        .optional()
        .describe("Approval decision status ($bindState)"),
      allowSessionToggle: z.boolean().optional().describe("Show session-wide always-allow toggle"),
      alwaysApproveLabel: z.string().optional().describe("Custom always-allow checkbox copy"),
      requireRejectReason: z.boolean().optional().describe("Prompt for decline rationale"),
      rejectReasonPlaceholder: z.string().optional().describe("Decline input placeholder"),
      approveLabel: z.string().optional().describe("Custom approve button label"),
      rejectLabel: z.string().optional().describe("Custom reject button label"),
    }),
    bindableProps: ["status"] as const,
    events: ["approve", "approveAlways", "reject", "parameterChange"] as const,
    description:
      "Human-in-the-loop agent action approval card with risk badge and editable parameters backed by real ToneApprovalCard.",
    whenToUse:
      "Pause sensitive agent tool calls or mutations for explicit human review, parameter edits, and approval.",
    avoidWhen:
      "Avoid using ApprovalCard for general informational alerts; use Alert or Callout instead.",
  },
  ContextTray: {
    category: "ai" as ToneComponentCategory,
    props: z.object({
      title: z.string().optional().describe("Context tray heading"),
      maxTokens: z.number().positive().describe("Total context token budget"),
      compacting: z.boolean().optional().describe("Shows compacting progress indicator"),
      items: z
        .array(
          z.object({
            id: z.string().min(1),
            category: z.enum(["system", "file", "history", "tool"]),
            label: z.string().min(1),
            detail: z.string().optional(),
            tokens: z.number().min(0),
            enabled: z.boolean().optional(),
            pinned: z.boolean().optional(),
            priority: z.enum(["high", "normal", "low"]).optional(),
          })
        )
        .describe("Active context window items"),
    }),
    events: ["toggleItem", "removeItem", "compact", "prune"] as const,
    description:
      "Interactive AI context-window manager for inspecting, toggling, pruning, and compacting context items backed by ToneContextTray.",
    whenToUse:
      "Let users audit and manage attached files, tools, system prompts, and history consuming context tokens.",
    avoidWhen: "Avoid using ContextTray for static document citations; use SourcesBar instead.",
  },
} satisfies ToneComponentMap;

export type ToneExtendedComponentMap = typeof toneExtendedComponents;

/**
 * Canonical 8-category grouping of all 58 standard Tone GenUI 2.0 components.
 */
export const TONE_STANDARD_COMPONENT_GROUPS: Readonly<
  Record<ToneComponentCategory, readonly string[]>
> = Object.freeze({
  layout: ["Card", "Stack", "Text", "Label", "Separator", "Collapsible"],
  feedback: [
    "Alert",
    "Callout",
    "Banner",
    "Badge",
    "Progress",
    "Meter",
    "Skeleton",
    "Kbd",
    "Avatar",
    "StatusView",
  ],
  input: [
    "Form",
    "Button",
    "Input",
    "Textarea",
    "Switch",
    "Checkbox",
    "Slider",
    "ColorPicker",
    "Select",
    "SegmentedControl",
  ],
  navigation: ["Tabs", "Accordion", "Breadcrumb"],
  data: ["KpiCard", "DataTable", "VirtualDataGrid", "CodeBlock", "Markdown", "Timeline"],
  charts: [
    "ChartCard",
    "BarChart",
    "LineAreaChart",
    "DonutChart",
    "Sparkline",
    "BreakdownBar",
    "ComboChart",
    "HeatmapGrid",
    "MatrixHeatmap",
    "FunnelChart",
    "RadialGauge",
  ],
  overlay: ["Dialog", "Sheet", "Drawer", "ConfirmDialog"],
  ai: [
    "ReasoningPanel",
    "SourcesBar",
    "DiffViewer",
    "ToolTrace",
    "ToolCallCard",
    "AgentPlanCard",
    "TokenMeter",
    "ApprovalCard",
    "ContextTray",
  ],
});
