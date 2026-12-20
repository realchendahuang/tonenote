"use strict";

const {
  isPlainObject,
  isSafeCatalogUrl,
  isForbiddenObjectKey,
  sanitizePlainValue,
} = require("./engine.js");

/**
 * Tone UI GenUI 2.0 Standard 59-Component Catalog & MiniProgram Props Normalization Adapters.
 * Exact 8-category alignment with tone-genui-blueprint.md (6 + 10 + 10 + 3 + 6 + 11 + 4 + 9 = 59).
 */

const TONE_COMPONENT_CATEGORIES = Object.freeze([
  { id: "layout", label: "Layout & Surfaces", labelZh: "布局与容器", count: 6 },
  { id: "feedback", label: "Status & Feedback", labelZh: "状态与反馈", count: 10 },
  { id: "input", label: "Inputs & Forms", labelZh: "表单与交互输入", count: 10 },
  { id: "navigation", label: "Navigation & Disclosure", labelZh: "导航与折叠", count: 3 },
  { id: "data", label: "Data Display", labelZh: "数据展示", count: 6 },
  { id: "charts", label: "Data Visualization", labelZh: "数据可视化图表", count: 11 },
  { id: "overlay", label: "Overlays & Modals", labelZh: "浮层与弹窗", count: 4 },
  { id: "ai", label: "AI & Agent Native", labelZh: "AI 原生组件", count: 9 },
]);

const TONE_COMPONENT_GROUPS = Object.freeze({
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

const STANDARD_COMPONENTS = Object.freeze({
  // ── 1. layout (6) ────────────────────────────────────────────────────────
  Card: {
    category: "layout",
    description: "Primary structured opaque surface container (ToneCard).",
    slots: ["default"],
    events: ["press"],
    bindableProps: [],
    props: ["title", "description", "variant", "radius", "interactive"],
  },
  Stack: {
    category: "layout",
    description: "Flex layout container for vertical or horizontal rhythm.",
    slots: ["default"],
    events: [],
    bindableProps: [],
    props: ["direction", "gap", "align", "justify", "wrap"],
  },
  Text: {
    category: "layout",
    description: "Read-only semantic typography element styled with --tone-* tokens.",
    slots: [],
    events: [],
    bindableProps: [],
    props: ["content", "variant", "as", "tabular"],
  },
  Label: {
    category: "layout",
    description: "Standalone accessible form label.",
    slots: [],
    events: [],
    bindableProps: [],
    props: ["text", "htmlFor", "required", "optionalLabel", "disabled"],
  },
  Separator: {
    category: "layout",
    description: "Hairline divider with optional centered label.",
    slots: [],
    events: [],
    bindableProps: [],
    props: ["orientation", "label", "decorative"],
  },
  Collapsible: {
    category: "layout",
    description: "Single expandable disclosure panel.",
    slots: ["default"],
    events: ["change"],
    bindableProps: ["open"],
    props: ["trigger", "open", "defaultOpen"],
  },

  // ── 2. feedback (10) ─────────────────────────────────────────────────────
  Alert: {
    category: "feedback",
    description: "Inline semantic feedback alert.",
    slots: ["default"],
    events: ["dismiss"],
    bindableProps: [],
    props: ["tone", "title", "message", "dismissible"],
  },
  Callout: {
    category: "feedback",
    description: "Editorial notice callout block with optional citation and collapse.",
    slots: ["default"],
    events: ["change"],
    bindableProps: ["open"],
    props: ["tone", "title", "message", "cite", "collapsible", "open", "defaultOpen"],
  },
  Banner: {
    category: "feedback",
    description: "Full-width announcement strip.",
    slots: ["default"],
    events: ["dismiss"],
    bindableProps: [],
    props: ["tone", "title", "message", "dismissible", "sticky"],
  },
  Badge: {
    category: "feedback",
    description: "Chromeless 1.5px iconic inline status indicator or neutral metadata chip.",
    slots: [],
    events: [],
    bindableProps: [],
    props: ["label", "tone", "icon"],
  },
  Progress: {
    category: "feedback",
    description: "Determinate or indeterminate task progress bar.",
    slots: [],
    events: [],
    bindableProps: [],
    props: ["value", "max", "indeterminate", "tone", "size", "label", "showValue", "ariaLabel"],
  },
  Meter: {
    category: "feedback",
    description: "Scalar quota & capacity gauge with optional segments and thresholds.",
    slots: [],
    events: [],
    bindableProps: [],
    props: [
      "value",
      "min",
      "max",
      "label",
      "showValue",
      "tone",
      "size",
      "segments",
      "thresholds",
      "ariaLabel",
    ],
  },
  Skeleton: {
    category: "feedback",
    description: "Loading placeholder shimmer.",
    slots: [],
    events: [],
    bindableProps: [],
    props: ["variant", "rounded", "lines", "width", "height"],
  },
  Kbd: {
    category: "feedback",
    description: "Keyboard shortcut keycap.",
    slots: [],
    events: [],
    bindableProps: [],
    props: ["keys", "inverted"],
  },
  Avatar: {
    category: "feedback",
    description: "Identity & presence avatar with safe URL and deterministic initials fallback.",
    slots: [],
    events: [],
    bindableProps: [],
    props: ["name", "src", "seed", "size", "shape", "status", "statusLabel", "showInitials"],
  },
  StatusView: {
    category: "feedback",
    description: "Empty, error, offline, forbidden, or success full-block status view.",
    slots: ["default"],
    events: ["primaryAction", "secondaryAction"],
    bindableProps: [],
    props: [
      "status",
      "title",
      "description",
      "code",
      "traceId",
      "primaryActionLabel",
      "secondaryActionLabel",
      "compact",
    ],
  },

  // ── 3. input (9) ─────────────────────────────────────────────────────────
  Form: {
    category: "input",
    description: "Declarative form container with validation submit gate.",
    slots: ["default"],
    events: ["submit", "reset"],
    bindableProps: [],
    props: ["formId", "title", "description", "submitLabel", "resetLabel", "validationMode"],
  },
  Button: {
    category: "input",
    description: "Interactive tactile button with 6 semantic variants.",
    slots: [],
    events: ["press"],
    bindableProps: [],
    props: ["label", "variant", "size", "disabled", "loading", "type", "fullWidth"],
  },
  Input: {
    category: "input",
    description: "Single-line text input with optional label, clear button, and validation error.",
    slots: [],
    events: ["change", "clear"],
    bindableProps: ["value"],
    props: [
      "label",
      "value",
      "placeholder",
      "type",
      "size",
      "surface",
      "disabled",
      "clearable",
      "error",
      "name",
      "ariaLabel",
    ],
  },
  Textarea: {
    category: "input",
    description: "Multi-line text area with optional character counter and validation error.",
    slots: [],
    events: ["change"],
    bindableProps: ["value"],
    props: [
      "label",
      "value",
      "placeholder",
      "rows",
      "maxLength",
      "showCount",
      "size",
      "surface",
      "disabled",
      "error",
      "name",
      "ariaLabel",
    ],
  },
  Switch: {
    category: "input",
    description: "Immediate boolean toggle switch.",
    slots: [],
    events: ["change"],
    bindableProps: ["checked"],
    props: ["checked", "label", "description", "tone", "disabled", "ariaLabel", "name"],
  },
  Checkbox: {
    category: "input",
    description: "Boolean or tri-state checkbox.",
    slots: [],
    events: ["change"],
    bindableProps: ["checked"],
    props: [
      "checked",
      "label",
      "description",
      "size",
      "disabled",
      "required",
      "error",
      "ariaLabel",
      "name",
      "value",
    ],
  },
  Slider: {
    category: "input",
    description: "Continuous or stepped bounded numeric slider.",
    slots: [],
    events: ["change"],
    bindableProps: ["value"],
    props: [
      "value",
      "min",
      "max",
      "step",
      "label",
      "tone",
      "showValue",
      "marks",
      "disabled",
      "name",
      "ariaLabel",
    ],
  },
  ColorPicker: {
    category: "input",
    description: "Wide-gamut HEX / RGB / OKLCH color picker with swatches and format switcher.",
    slots: [],
    events: ["change", "formatChange"],
    bindableProps: ["value", "format"],
    props: [
      "label",
      "value",
      "defaultValue",
      "format",
      "defaultFormat",
      "formats",
      "showAlpha",
      "showCopy",
      "swatches",
      "size",
      "disabled",
      "name",
      "ariaLabel",
    ],
  },
  Select: {
    category: "input",
    description: "Single-choice picker backed by native MiniProgram <picker>.",
    slots: [],
    events: ["change"],
    bindableProps: ["value"],
    props: [
      "label",
      "value",
      "options",
      "placeholder",
      "size",
      "disabled",
      "error",
      "ariaLabel",
      "name",
    ],
  },
  SegmentedControl: {
    category: "input",
    description: "Compact mutually exclusive sibling mode switcher.",
    slots: [],
    events: ["change"],
    bindableProps: ["value"],
    props: ["options", "value", "defaultValue", "size", "fullWidth", "ariaLabel"],
  },

  // ── 4. navigation (3) ────────────────────────────────────────────────────
  Tabs: {
    category: "navigation",
    description: "Tabbed navigation supporting inline content and declarative `slot` child panels.",
    slots: ["default"],
    events: ["change"],
    bindableProps: ["value"],
    props: ["items", "value", "defaultValue", "orientation", "size", "ariaLabel"],
  },
  Accordion: {
    category: "navigation",
    description: "Multi-section progressive disclosure accordion.",
    slots: [],
    events: ["change"],
    bindableProps: ["value"],
    props: ["items", "type", "value", "defaultValue"],
  },
  Breadcrumb: {
    category: "navigation",
    description: "Hierarchical ancestor location trail.",
    slots: [],
    events: ["navigate"],
    bindableProps: [],
    props: ["items", "maxItems", "ariaLabel"],
  },

  // ── 5. data (6) ──────────────────────────────────────────────────────────
  KpiCard: {
    category: "data",
    description:
      "Executive metric card with delta, comparison, target progress, and optional sparkline.",
    slots: [],
    events: ["press"],
    bindableProps: [],
    props: [
      "label",
      "value",
      "prefix",
      "suffix",
      "decimals",
      "delta",
      "deltaTone",
      "comparison",
      "sparkline",
      "statusLabel",
      "statusTone",
      "target",
      "secondaryMetric",
      "footer",
    ],
  },
  DataTable: {
    category: "data",
    description: "Structured table with search, sorting, pagination, and mobile card/scroll views.",
    slots: [],
    events: ["rowPress", "pageChange", "sortChange"],
    bindableProps: ["searchValue", "page"],
    props: [
      "columns",
      "rows",
      "data",
      "searchPlaceholder",
      "searchValue",
      "pageSize",
      "page",
      "sort",
      "emptyTitle",
      "mobileView",
      "selectable",
    ],
  },
  VirtualDataGrid: {
    category: "data",
    description: "Windowed high-row-count data grid sliced for smooth MiniProgram scroll-view.",
    slots: [],
    events: ["rowPress", "sortChange"],
    bindableProps: ["searchValue"],
    props: [
      "columns",
      "rows",
      "data",
      "height",
      "rowHeight",
      "overscan",
      "enableFiltering",
      "enableSorting",
      "searchValue",
      "sort",
      "emptyTitle",
    ],
  },
  CodeBlock: {
    category: "data",
    description:
      "Monospace code viewer with line numbers, highlights, diff markers, tabs, and copy.",
    slots: [],
    events: ["copy"],
    bindableProps: [],
    props: [
      "code",
      "title",
      "language",
      "tabs",
      "highlightLines",
      "addedLines",
      "removedLines",
      "showLineNumbers",
      "collapsible",
      "maxVisibleLines",
    ],
  },
  Markdown: {
    category: "data",
    description: "Safe pure-JSON tokenized Markdown prose block (zero raw HTML).",
    slots: [],
    events: ["linkPress"],
    bindableProps: [],
    props: ["content", "compact"],
  },
  Timeline: {
    category: "data",
    description: "Chronological event feed with semantic status markers.",
    slots: [],
    events: ["itemPress"],
    bindableProps: [],
    props: ["items"],
  },

  // ── 6. charts (11) ───────────────────────────────────────────────────────
  ChartCard: {
    category: "charts",
    description:
      "Chart presentation frame with title, KPI delta, Chart/Table toggle, and children.",
    slots: ["default"],
    events: ["export", "viewChange"],
    bindableProps: [],
    props: [
      "title",
      "subtitle",
      "metric",
      "delta",
      "deltaTone",
      "loading",
      "empty",
      "emptyTitle",
      "emptyDescription",
      "tableData",
      "defaultView",
      "footer",
    ],
  },
  BarChart: {
    category: "charts",
    description: "Vertical or horizontal grouped/stacked/normalized Canvas 2D bar chart.",
    slots: [],
    events: ["pointPress"],
    bindableProps: [],
    props: [
      "labels",
      "series",
      "height",
      "orientation",
      "showGrid",
      "showLegend",
      "barRadius",
      "stacked",
      "normalized",
      "showValues",
      "referenceLines",
      "emptyLabel",
    ],
  },
  LineAreaChart: {
    category: "charts",
    description: "Multi-series smooth, linear, or step Canvas 2D line/area chart.",
    slots: [],
    events: ["pointPress"],
    bindableProps: [],
    props: [
      "labels",
      "series",
      "height",
      "showGrid",
      "showLegend",
      "smooth",
      "curve",
      "stacked",
      "area",
      "referenceLines",
      "emptyLabel",
    ],
  },
  DonutChart: {
    category: "charts",
    description: "Ring proportion chart with center readout and tabular legend.",
    slots: [],
    events: ["segmentPress"],
    bindableProps: [],
    props: [
      "segments",
      "size",
      "thickness",
      "centerLabel",
      "centerValue",
      "showLegend",
      "emptyLabel",
    ],
  },
  Sparkline: {
    category: "charts",
    description: "Compact inline trend visualization (line, area, or mini bars).",
    slots: [],
    events: [],
    bindableProps: [],
    props: [
      "data",
      "labels",
      "width",
      "height",
      "colorVar",
      "variant",
      "showEndDot",
      "referenceValue",
    ],
  },
  BreakdownBar: {
    category: "charts",
    description: "Single-track segmented share bar with milestone total and percentage legend.",
    slots: [],
    events: ["select"],
    bindableProps: [],
    props: [
      "segments",
      "total",
      "title",
      "showTotal",
      "height",
      "showLegend",
      "showPercent",
      "emptyLabel",
    ],
  },
  ComboChart: {
    category: "charts",
    description: "Dual-axis Canvas 2D bar + line overlay chart.",
    slots: [],
    events: ["pointPress"],
    bindableProps: [],
    props: [
      "labels",
      "barSeries",
      "lineSeries",
      "height",
      "leftAxisLabel",
      "rightAxisLabel",
      "stacked",
      "showGrid",
      "showLegend",
      "emptyLabel",
    ],
  },
  HeatmapGrid: {
    category: "charts",
    description: "Calendar or dense activity heatmap matrix on Tone sequential scale.",
    slots: [],
    events: ["cellPress"],
    bindableProps: [],
    props: ["data", "unitLabel", "height", "columns", "emptyLabel"],
  },
  MatrixHeatmap: {
    category: "charts",
    description: "Labeled 2D correlation/intensity heatmap (xLabels × yLabels).",
    slots: [],
    events: ["cellPress"],
    bindableProps: [],
    props: [
      "xLabels",
      "yLabels",
      "cells",
      "showValues",
      "unitLabel",
      "minValue",
      "maxValue",
      "height",
      "emptyLabel",
    ],
  },
  FunnelChart: {
    category: "charts",
    description: "Multi-stage conversion funnel with step and overall conversion rates.",
    slots: [],
    events: ["stagePress"],
    bindableProps: [],
    props: [
      "stages",
      "primaryLabel",
      "compareLabel",
      "showStepRates",
      "showOverallRates",
      "height",
      "emptyLabel",
    ],
  },
  RadialGauge: {
    category: "charts",
    description: "Semi-circle or full-circle scalar KPI gauge with threshold bands.",
    slots: [],
    events: [],
    bindableProps: [],
    props: [
      "value",
      "min",
      "max",
      "variant",
      "size",
      "thickness",
      "label",
      "sublabel",
      "colorVar",
      "thresholds",
      "showBounds",
    ],
  },

  // ── 7. overlay (4) ───────────────────────────────────────────────────────
  Dialog: {
    category: "overlay",
    description: "Centered floating modal overlay (uses overlay glass token).",
    slots: ["default"],
    events: ["close", "openChange"],
    bindableProps: ["open"],
    props: ["open", "title", "description", "maxWidth", "closeOnBackdropClick", "closeDisabled"],
  },
  Sheet: {
    category: "overlay",
    description: "Bottom or side slide-over panel overlay.",
    slots: ["default"],
    events: ["close", "openChange"],
    bindableProps: ["open"],
    props: ["open", "title", "description", "side", "closeOnBackdropClick"],
  },
  Drawer: {
    category: "overlay",
    description: "Snap-point mobile drawer sheet.",
    slots: ["default"],
    events: ["close", "openChange"],
    bindableProps: ["open"],
    props: ["open", "title", "description", "snapPoints", "closeOnBackdropClick"],
  },
  ConfirmDialog: {
    category: "overlay",
    description: "Explicit confirmation alert dialog for destructive or critical actions.",
    slots: [],
    events: ["confirm", "cancel", "close"],
    bindableProps: ["open"],
    props: ["open", "title", "message", "confirmLabel", "cancelLabel", "destructive", "loading"],
  },

  // ── 8. ai (9) ────────────────────────────────────────────────────────────
  ReasoningPanel: {
    category: "ai",
    description: "Collapsible chain-of-thought / reasoning trace panel.",
    slots: [],
    events: ["change"],
    bindableProps: ["open"],
    props: ["status", "title", "durationSec", "steps", "content", "defaultOpen", "open"],
  },
  SourcesBar: {
    category: "ai",
    description: "Expandable grounded citation sources chip bar with safe URL validation.",
    slots: [],
    events: ["selectSource"],
    bindableProps: [],
    props: ["sources", "defaultExpanded", "title"],
  },
  DiffViewer: {
    category: "ai",
    description: "Unified code diff viewer supporting multi-file tabs, hunks, and hunk decisions.",
    slots: [],
    events: ["acceptHunk", "rejectHunk", "applyAll"],
    bindableProps: [],
    props: ["filename", "language", "hunks", "files", "activeFileId", "oldCode", "newCode"],
  },
  ToolTrace: {
    category: "ai",
    description: "Collapsible sequence of agent tool invocations with statuses and durations.",
    slots: [],
    events: ["stepPress"],
    bindableProps: [],
    props: ["title", "steps", "defaultOpen"],
  },
  ToolCallCard: {
    category: "ai",
    description: "Rich structured card for bash, SQL, search, HTTP, or browser tool executions.",
    slots: [],
    events: ["approve", "reject", "cancel", "retry"],
    bindableProps: [],
    props: [
      "kind",
      "toolName",
      "title",
      "status",
      "durationMs",
      "command",
      "logs",
      "exitCode",
      "query",
      "sqlResult",
      "searchQuery",
      "searchResults",
      "url",
      "imageSrc",
      "imageAlt",
      "input",
      "output",
      "error",
      "approvalReason",
      "defaultExpanded",
    ],
  },
  AgentPlanCard: {
    category: "ai",
    description: "Interactive agent execution plan checklist with live progress bar.",
    slots: [],
    events: ["toggleStep"],
    bindableProps: [],
    props: ["title", "steps", "editable"],
  },
  TokenMeter: {
    category: "ai",
    description: "LLM context window usage meter with breakdown, cache rate, and estimated cost.",
    slots: [],
    events: ["openTray"],
    bindableProps: [],
    props: [
      "usedTokens",
      "maxTokens",
      "breakdown",
      "cacheHitRate",
      "estimatedCostUsd",
      "tokensPerSec",
      "model",
    ],
  },
  ApprovalCard: {
    category: "ai",
    description: "Human-in-the-loop tool/action approval card with risk badge and editable params.",
    slots: [],
    events: ["approve", "reject", "parameterChange"],
    bindableProps: [],
    props: [
      "title",
      "scope",
      "riskLevel",
      "parameters",
      "status",
      "approveLabel",
      "rejectLabel",
      "requireRejectReason",
    ],
  },
  ContextTray: {
    category: "ai",
    description:
      "Active AI context window attachment tray with toggle, prune, and compact actions.",
    slots: [],
    events: ["toggleItem", "removeItem", "compact", "prune"],
    bindableProps: [],
    props: ["title", "items", "maxTokens", "compacting"],
  },
});

const STANDARD_ACTIONS = Object.freeze({
  setState: {
    risk: "write",
    description: "Updates a shared state value at the given JSON Pointer path.",
  },
  toggleState: {
    risk: "write",
    description: "Inverts a boolean state value at the given JSON Pointer path.",
  },
  resetState: {
    risk: "write",
    description: "Resets a specific state path or restores the initial state snapshot.",
  },
  submitForm: {
    risk: "write",
    description: "Validates form rules and dispatches a structured form submission.",
  },
  notify: {
    risk: "read",
    description: "Emits a host application notification event.",
  },
  trackChange: {
    risk: "read",
    description: "Reports reactive state transitions from watch listeners.",
  },
  navigate: {
    risk: "read",
    description: "Requests non-destructive navigation to another MiniProgram page or view.",
  },
  openOverlay: {
    risk: "write",
    description: "Opens a Dialog, Sheet, Drawer, or ConfirmDialog bound to state.",
  },
  closeOverlay: {
    risk: "write",
    description: "Closes a Dialog, Sheet, Drawer, or ConfirmDialog bound to state.",
  },
  deleteResource: {
    risk: "destructive",
    description: "Permanently deletes a resource. Fail-closed: always gated by human approval.",
  },
});

/* ==========================================================================
 * Props Normalization Helpers (All 58 Components)
 * ========================================================================== */

function clampNum(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function asString(val, fallback = "") {
  if (val === null || val === undefined) return fallback;
  return String(val);
}

function asArray(val) {
  return Array.isArray(val) ? val : [];
}

function safeHref(url) {
  if (typeof url !== "string") return "";
  return isSafeCatalogUrl(url) ? url.trim() : "";
}

function extractDomain(url) {
  const clean = safeHref(url);
  if (!clean) return "";
  const match = clean.match(/^https?:\/\/([^/?#]+)/i);
  return match ? match[1] : clean;
}

function computeInitials(name) {
  const str = asString(name, "?").trim();
  if (!str) return "?";
  const parts = str.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return str.slice(0, 2).toUpperCase();
}

function hashSeedIndex(seed, mod) {
  const str = asString(seed, "tone");
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % mod;
}

function normalizeTableData(props, localUi, isVirtual) {
  const rawColumns = asArray(props.columns).map((col, idx) => {
    if (typeof col === "string") {
      return { key: col, label: col, align: "left", sortable: true };
    }
    const key = asString(col.key || col.accessorKey || col.id || `col_${idx}`);
    return {
      key,
      label: asString(col.label || col.header || key),
      align: col.align === "right" || col.align === "center" ? col.align : "left",
      sortable: col.sortable !== false,
      width: typeof col.width === "number" ? col.width : 0,
    };
  });

  const rawRows = asArray(props.rows && props.rows.length > 0 ? props.rows : props.data);
  const searchQuery = asString(
    localUi.searchValue !== undefined ? localUi.searchValue : props.searchValue,
    ""
  )
    .trim()
    .toLowerCase();

  let filtered = rawRows;
  if (searchQuery) {
    filtered = rawRows.filter((row) => {
      if (!isPlainObject(row)) return String(row).toLowerCase().includes(searchQuery);
      return rawColumns.some((c) => {
        if (isForbiddenObjectKey(c.key) || !Object.prototype.hasOwnProperty.call(row, c.key)) {
          return false;
        }
        return String(row[c.key] ?? "")
          .toLowerCase()
          .includes(searchQuery);
      });
    });
  }

  const activeSort = localUi.sort !== undefined ? localUi.sort : props.sort || null;
  let sorted = filtered;
  if (
    isPlainObject(activeSort) &&
    typeof activeSort.key === "string" &&
    !isForbiddenObjectKey(activeSort.key)
  ) {
    const dir = activeSort.direction === "desc" ? -1 : 1;
    const sk = activeSort.key;
    sorted = [...filtered].sort((a, b) => {
      const va = isPlainObject(a) && Object.prototype.hasOwnProperty.call(a, sk) ? a[sk] : "";
      const vb = isPlainObject(b) && Object.prototype.hasOwnProperty.call(b, sk) ? b[sk] : "";
      if (typeof va === "number" && typeof vb === "number") return (va - vb) * dir;
      const sa = String(va ?? "");
      const sb = String(vb ?? "");
      return sa < sb ? -1 * dir : sa > sb ? 1 * dir : 0;
    });
  }

  const mapRowCells = (row, rowIndex) => ({
    rowKey: isPlainObject(row) && row.id !== undefined ? String(row.id) : `row_${rowIndex}`,
    index: rowIndex,
    cells: rawColumns.map((col) => {
      const val =
        isPlainObject(row) &&
        !isForbiddenObjectKey(col.key) &&
        Object.prototype.hasOwnProperty.call(row, col.key)
          ? row[col.key]
          : "";
      return {
        key: col.key,
        align: col.align,
        text: val === null || val === undefined ? "" : String(val),
      };
    }),
  });

  if (isVirtual) {
    const height = clampNum(props.height, 160, 900, 360);
    const rowHeight = clampNum(props.rowHeight, 28, 120, 42);
    const overscan = clampNum(props.overscan, 2, 20, 6);
    const scrollTop = clampNum(localUi.scrollTop, 0, Math.max(0, sorted.length * rowHeight), 0);
    const visibleCount = Math.ceil(height / rowHeight);
    const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
    const endIndex = Math.min(sorted.length, startIndex + visibleCount + overscan * 2);
    const totalHeightPx = sorted.length * rowHeight;
    const topSpacerPx = startIndex * rowHeight;
    const bottomSpacerPx = Math.max(0, totalHeightPx - endIndex * rowHeight);
    const visibleRows = sorted
      .slice(startIndex, endIndex)
      .map((r, offset) => mapRowCells(r, startIndex + offset));

    return {
      columns: rawColumns,
      totalCount: sorted.length,
      height,
      rowHeight,
      startIndex,
      endIndex,
      topSpacerPx,
      bottomSpacerPx,
      totalHeightPx,
      visibleRows,
      sort: activeSort,
      searchValue: searchQuery,
      enableFiltering: props.enableFiltering !== false,
      enableSorting: props.enableSorting !== false,
      emptyTitle: asString(props.emptyTitle, "暂无数据"),
    };
  }

  const pageSize = clampNum(props.pageSize, 1, 100, 10);
  const totalCount = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const rawPage = localUi.page !== undefined ? localUi.page : props.page;
  const page = clampNum(rawPage, 1, totalPages, 1);
  const start = (page - 1) * pageSize;
  const pagedRows = sorted.slice(start, start + pageSize).map((r, i) => mapRowCells(r, start + i));

  return {
    columns: rawColumns,
    rows: pagedRows,
    totalCount,
    page,
    pageSize,
    totalPages,
    hasPrev: page > 1,
    hasNext: page < totalPages,
    sort: activeSort,
    searchValue: searchQuery,
    searchPlaceholder: asString(props.searchPlaceholder, "搜索..."),
    mobileView: props.mobileView === "cards" ? "cards" : "scroll",
    emptyTitle: asString(props.emptyTitle, "暂无数据"),
  };
}

function parseSafeMarkdownBlocks(markdownText) {
  const lines = asString(markdownText, "").replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();
    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim() || "text";
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push({ kind: "code", language: lang, text: codeLines.join("\n") });
      continue;
    }

    if (/^[-*_]{3,}$/.test(trimmed)) {
      blocks.push({ kind: "hr" });
      i += 1;
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({ kind: "heading", level: headingMatch[1].length, text: headingMatch[2].trim() });
      i += 1;
      continue;
    }

    if (trimmed.startsWith("> ")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push({ kind: "blockquote", text: quoteLines.join("\n") });
      continue;
    }

    if (/^[-*+]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ""));
        i += 1;
      }
      blocks.push({ kind: "list", ordered: false, items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push({ kind: "list", ordered: true, items });
      continue;
    }

    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !/^#{1,4}\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith("> ") &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ kind: "paragraph", text: paraLines.join(" ") });
  }

  return blocks;
}

function buildSimpleLineDiff(oldCode, newCode) {
  const oldLines = asString(oldCode, "").replace(/\r\n/g, "\n").split("\n");
  const newLines = asString(newCode, "").replace(/\r\n/g, "\n").split("\n");
  const lines = [];
  let oi = 0;
  let ni = 0;
  while (oi < oldLines.length || ni < newLines.length) {
    if (oi < oldLines.length && ni < newLines.length && oldLines[oi] === newLines[ni]) {
      lines.push({ kind: "ctx", oldLine: oi + 1, newLine: ni + 1, text: oldLines[oi] });
      oi += 1;
      ni += 1;
    } else if (
      oi < oldLines.length &&
      (ni >= newLines.length || !newLines.slice(ni, ni + 4).includes(oldLines[oi]))
    ) {
      lines.push({ kind: "del", oldLine: oi + 1, newLine: "", text: oldLines[oi] });
      oi += 1;
    } else {
      lines.push({ kind: "add", oldLine: "", newLine: ni + 1, text: newLines[ni] });
      ni += 1;
    }
  }
  return [{ id: "hunk-1", header: `@@ -1,${oldLines.length} +1,${newLines.length} @@`, lines }];
}

function normalizeChartProps(type, props, localUi) {
  switch (type) {
    case "ChartCard": {
      const activeView = localUi.view || (props.defaultView === "table" ? "table" : "chart");
      const rawCols = isPlainObject(props.tableData)
        ? asArray(props.tableData.columns).map((c) =>
            typeof c === "string"
              ? { key: c, label: c }
              : { key: asString(c.key), label: asString(c.label || c.key) }
          )
        : [];
      const tableData =
        rawCols.length > 0
          ? {
              columns: rawCols,
              rows: asArray(props.tableData.rows).map((r, rIdx) => ({
                rowKey: isPlainObject(r) && r.id !== undefined ? String(r.id) : `trow_${rIdx}`,
                cells: rawCols.map((col) => {
                  const val =
                    isPlainObject(r) &&
                    !isForbiddenObjectKey(col.key) &&
                    Object.prototype.hasOwnProperty.call(r, col.key)
                      ? r[col.key]
                      : "";
                  return {
                    key: col.key,
                    text: val === null || val === undefined ? "" : String(val),
                  };
                }),
              })),
            }
          : null;
      return {
        title: asString(props.title, ""),
        subtitle: asString(props.subtitle, ""),
        metric: props.metric !== undefined && props.metric !== null ? String(props.metric) : "",
        delta: asString(props.delta, ""),
        deltaTone: asString(props.deltaTone, "neutral"),
        loading: Boolean(props.loading),
        empty: Boolean(props.empty),
        emptyTitle: asString(props.emptyTitle, "暂无图表数据"),
        emptyDescription: asString(props.emptyDescription, ""),
        hasTableData: Boolean(tableData && tableData.columns.length > 0),
        tableData,
        activeView,
        footer: asString(props.footer, ""),
      };
    }
    case "BarChart": {
      const labels = asArray(props.labels).map((l) => asString(l));
      const series = asArray(props.series).map((s, idx) => ({
        name: asString(s.name || s.label || `Series ${idx + 1}`),
        data: asArray(s.data).map((v) => (Number.isFinite(Number(v)) ? Number(v) : 0)),
        colorVar: asString(s.colorVar || s.color, ""),
      }));
      return {
        labels,
        series,
        height: clampNum(props.height, 120, 480, 220),
        orientation: props.orientation === "horizontal" ? "horizontal" : "vertical",
        showGrid: props.showGrid !== false,
        showLegend: props.showLegend !== false && series.length > 1,
        barRadius: clampNum(props.barRadius, 0, 12, 4),
        stacked: Boolean(props.stacked || props.normalized),
        normalized: Boolean(props.normalized),
        showValues: Boolean(props.showValues),
        referenceLines: asArray(props.referenceLines),
        emptyLabel: asString(props.emptyLabel, "暂无数据"),
        isEmpty: labels.length === 0 || series.length === 0,
      };
    }
    case "LineAreaChart": {
      const labels = asArray(props.labels).map((l) => asString(l));
      const series = asArray(props.series).map((s, idx) => ({
        name: asString(s.name || s.label || `Series ${idx + 1}`),
        data: asArray(s.data).map((v) => (Number.isFinite(Number(v)) ? Number(v) : 0)),
        colorVar: asString(s.colorVar || s.color, ""),
        area: s.area !== undefined ? Boolean(s.area) : Boolean(props.area),
      }));
      const curve =
        props.curve === "linear" || props.curve === "step" || props.curve === "smooth"
          ? props.curve
          : props.smooth === false
            ? "linear"
            : "smooth";
      return {
        labels,
        series,
        height: clampNum(props.height, 120, 480, 220),
        showGrid: props.showGrid !== false,
        showLegend: props.showLegend !== false && series.length > 1,
        curve,
        stacked: Boolean(props.stacked),
        referenceLines: asArray(props.referenceLines),
        emptyLabel: asString(props.emptyLabel, "暂无数据"),
        isEmpty: labels.length === 0 || series.length === 0,
      };
    }
    case "DonutChart": {
      const rawSegs = asArray(props.segments);
      let total = 0;
      const segments = rawSegs.map((s, idx) => {
        const value = Math.max(0, Number.isFinite(Number(s.value)) ? Number(s.value) : 0);
        total += value;
        return {
          id: asString(s.id || `seg_${idx}`),
          label: asString(s.label || s.name || `Item ${idx + 1}`),
          value,
          colorVar: asString(s.colorVar || s.color, ""),
        };
      });
      const enriched = segments.map((s) => ({
        ...s,
        percent: total > 0 ? Math.round((s.value / total) * 1000) / 10 : 0,
      }));
      return {
        segments: enriched,
        total,
        size: clampNum(props.size, 120, 320, 180),
        thickness: clampNum(props.thickness, 10, 48, 22),
        centerLabel: asString(props.centerLabel, ""),
        centerValue:
          props.centerValue !== undefined && props.centerValue !== null
            ? String(props.centerValue)
            : String(total),
        showLegend: props.showLegend !== false,
        emptyLabel: asString(props.emptyLabel, "暂无数据"),
        isEmpty: enriched.length === 0 || total <= 0,
      };
    }
    case "Sparkline": {
      const data = asArray(props.data).map((v) => (Number.isFinite(Number(v)) ? Number(v) : 0));
      return {
        data,
        labels: asArray(props.labels).map((l) => asString(l)),
        width: clampNum(props.width, 60, 400, 140),
        height: clampNum(props.height, 24, 120, 44),
        colorVar: asString(props.colorVar, ""),
        variant: props.variant === "area" || props.variant === "bars" ? props.variant : "line",
        showEndDot: props.showEndDot !== false,
        referenceValue:
          typeof props.referenceValue === "number" && Number.isFinite(props.referenceValue)
            ? props.referenceValue
            : null,
        isEmpty: data.length === 0,
      };
    }
    case "BreakdownBar": {
      const rawSegs = asArray(props.segments);
      let sum = 0;
      const segments = rawSegs.map((s, idx) => {
        const value = Math.max(0, Number.isFinite(Number(s.value)) ? Number(s.value) : 0);
        sum += value;
        return {
          id: asString(s.id || `bd_${idx}`),
          label: asString(s.label || s.name || `Item ${idx + 1}`),
          value,
          colorVar: asString(s.colorVar || s.color, ""),
        };
      });
      const total =
        typeof props.total === "number" && props.total > sum ? props.total : Math.max(sum, 1);
      const enriched = segments.map((s) => ({
        ...s,
        percent: Math.round((s.value / total) * 1000) / 10,
      }));
      return {
        segments: enriched,
        sum,
        total,
        title: asString(props.title, ""),
        showTotal: props.showTotal !== false,
        height: clampNum(props.height, 8, 32, 12),
        showLegend: props.showLegend !== false,
        showPercent: props.showPercent !== false,
        emptyLabel: asString(props.emptyLabel, "暂无数据"),
        isEmpty: enriched.length === 0,
      };
    }
    case "ComboChart": {
      const labels = asArray(props.labels).map((l) => asString(l));
      const barSeries = asArray(props.barSeries).map((s, idx) => ({
        name: asString(s.name || s.label || `Bar ${idx + 1}`),
        data: asArray(s.data).map((v) => (Number.isFinite(Number(v)) ? Number(v) : 0)),
        colorVar: asString(s.colorVar || s.color, ""),
      }));
      const lineSeries = asArray(props.lineSeries).map((s, idx) => ({
        name: asString(s.name || s.label || `Line ${idx + 1}`),
        data: asArray(s.data).map((v) => (Number.isFinite(Number(v)) ? Number(v) : 0)),
        colorVar: asString(s.colorVar || s.color, ""),
      }));
      return {
        labels,
        barSeries,
        lineSeries,
        height: clampNum(props.height, 140, 480, 230),
        leftAxisLabel: asString(props.leftAxisLabel, ""),
        rightAxisLabel: asString(props.rightAxisLabel, ""),
        stacked: Boolean(props.stacked),
        showGrid: props.showGrid !== false,
        showLegend: props.showLegend !== false,
        emptyLabel: asString(props.emptyLabel, "暂无数据"),
        isEmpty: labels.length === 0 || (barSeries.length === 0 && lineSeries.length === 0),
      };
    }
    case "HeatmapGrid": {
      const data = asArray(props.data).map((d, idx) => ({
        date: asString(d.date || d.label || `D${idx + 1}`),
        value: Number.isFinite(Number(d.value)) ? Number(d.value) : 0,
      }));
      return {
        data,
        unitLabel: asString(props.unitLabel, ""),
        columns: clampNum(props.columns, 4, 26, 7),
        height: clampNum(props.height, 96, 360, 150),
        emptyLabel: asString(props.emptyLabel, "暂无热力数据"),
        isEmpty: data.length === 0,
      };
    }
    case "MatrixHeatmap": {
      const xLabels = asArray(props.xLabels).map((l) => asString(l));
      const yLabels = asArray(props.yLabels).map((l) => asString(l));
      const cells = asArray(props.cells).map((c) => ({
        x: typeof c.x === "number" ? c.x : xLabels.indexOf(asString(c.x)),
        y: typeof c.y === "number" ? c.y : yLabels.indexOf(asString(c.y)),
        value: Number.isFinite(Number(c.value)) ? Number(c.value) : 0,
      }));
      return {
        xLabels,
        yLabels,
        cells,
        showValues: props.showValues !== false,
        unitLabel: asString(props.unitLabel, ""),
        minValue: typeof props.minValue === "number" ? props.minValue : null,
        maxValue: typeof props.maxValue === "number" ? props.maxValue : null,
        height: clampNum(props.height, 140, 480, 220),
        emptyLabel: asString(props.emptyLabel, "暂无矩阵数据"),
        isEmpty: xLabels.length === 0 || yLabels.length === 0 || cells.length === 0,
      };
    }
    case "FunnelChart": {
      const rawStages = asArray(props.stages);
      const topVal =
        rawStages.length > 0 && Number(rawStages[0].value) > 0 ? Number(rawStages[0].value) : 1;
      const stages = rawStages.map((s, idx) => {
        const value = Math.max(0, Number.isFinite(Number(s.value)) ? Number(s.value) : 0);
        const prevVal =
          idx > 0 && Number(rawStages[idx - 1].value) > 0
            ? Number(rawStages[idx - 1].value)
            : value || 1;
        return {
          id: asString(s.id || `stage_${idx}`),
          label: asString(s.label || s.name || `Stage ${idx + 1}`),
          value,
          compareValue:
            typeof s.compareValue === "number" && Number.isFinite(s.compareValue)
              ? s.compareValue
              : null,
          stepRate: idx === 0 ? 100 : Math.round((value / prevVal) * 1000) / 10,
          overallRate: Math.round((value / topVal) * 1000) / 10,
        };
      });
      return {
        stages,
        primaryLabel: asString(props.primaryLabel, ""),
        compareLabel: asString(props.compareLabel, ""),
        showStepRates: props.showStepRates !== false,
        showOverallRates: props.showOverallRates !== false,
        height: clampNum(props.height, 140, 480, Math.max(160, stages.length * 44 + 24)),
        emptyLabel: asString(props.emptyLabel, "暂无漏斗数据"),
        isEmpty: stages.length === 0,
      };
    }
    case "RadialGauge": {
      const min = Number.isFinite(Number(props.min)) ? Number(props.min) : 0;
      const max =
        Number.isFinite(Number(props.max)) && Number(props.max) > min
          ? Number(props.max)
          : min + 100;
      const value = clampNum(props.value, min, max, min);
      const ratio = (value - min) / (max - min);
      return {
        value,
        min,
        max,
        ratio,
        percent: Math.round(ratio * 100),
        variant: props.variant === "full" ? "full" : "semi",
        size: clampNum(props.size, 120, 320, 180),
        thickness: clampNum(props.thickness, 8, 36, 16),
        label: asString(props.label, ""),
        sublabel: asString(props.sublabel, ""),
        colorVar: asString(props.colorVar, ""),
        thresholds: asArray(props.thresholds),
        showBounds: props.showBounds !== false,
      };
    }
    default:
      return props;
  }
}

function normalizeComponentProps(type, resolvedProps, context = {}) {
  const props = isPlainObject(resolvedProps) ? resolvedProps : {};
  const localUi = isPlainObject(context.localUi) ? context.localUi : {};

  // Chart components (11)
  if (
    type === "ChartCard" ||
    type === "BarChart" ||
    type === "LineAreaChart" ||
    type === "DonutChart" ||
    type === "Sparkline" ||
    type === "BreakdownBar" ||
    type === "ComboChart" ||
    type === "HeatmapGrid" ||
    type === "MatrixHeatmap" ||
    type === "FunnelChart" ||
    type === "RadialGauge"
  ) {
    return normalizeChartProps(type, props, localUi);
  }

  switch (type) {
    // ── layout ─────────────────────────────────────────────────────────────
    case "Card":
      return {
        title: asString(props.title, ""),
        description: asString(props.description, ""),
        variant: props.variant === "subtle" ? "subtle" : "default",
        radius: props.radius === "md" ? "md" : "lg",
        interactive: Boolean(props.interactive),
      };
    case "Stack":
      return {
        direction: props.direction === "horizontal" ? "horizontal" : "vertical",
        gap: ["xs", "sm", "md", "lg"].includes(props.gap) ? props.gap : "md",
        align: ["start", "center", "end", "stretch"].includes(props.align)
          ? props.align
          : "stretch",
        justify: ["start", "between", "end", "center"].includes(props.justify)
          ? props.justify
          : "start",
        wrap: Boolean(props.wrap),
      };
    case "Text":
      return {
        content: asString(props.content, ""),
        variant: ["body", "caption", "heading", "muted", "mono"].includes(props.variant)
          ? props.variant
          : "body",
        as: ["p", "span", "h2", "h3"].includes(props.as) ? props.as : "p",
        tabular: Boolean(props.tabular),
      };
    case "Label":
      return {
        text: asString(props.text, ""),
        htmlFor: asString(props.htmlFor, ""),
        required: Boolean(props.required),
        optionalLabel: asString(props.optionalLabel, ""),
        disabled: Boolean(props.disabled),
      };
    case "Separator":
      return {
        orientation: props.orientation === "vertical" ? "vertical" : "horizontal",
        label: asString(props.label, ""),
        decorative: Boolean(props.decorative),
      };
    case "Collapsible": {
      const open =
        localUi.open !== undefined
          ? Boolean(localUi.open)
          : props.open !== undefined
            ? Boolean(props.open)
            : Boolean(props.defaultOpen);
      return {
        trigger: asString(props.trigger, "详情"),
        open,
      };
    }

    // ── feedback ───────────────────────────────────────────────────────────
    case "Alert":
    case "Banner": {
      const dismissed = Boolean(localUi.dismissed);
      return {
        tone: ["neutral", "info", "success", "warning", "destructive", "ai"].includes(props.tone)
          ? props.tone
          : "neutral",
        title: asString(props.title, ""),
        message: asString(props.message, ""),
        dismissible: Boolean(props.dismissible),
        sticky: Boolean(props.sticky),
        dismissed,
      };
    }
    case "Callout": {
      const collapsible = Boolean(props.collapsible);
      const open = collapsible
        ? localUi.open !== undefined
          ? Boolean(localUi.open)
          : props.open !== undefined
            ? Boolean(props.open)
            : props.defaultOpen !== false
        : true;
      return {
        tone: ["neutral", "info", "success", "warning", "destructive", "ai"].includes(props.tone)
          ? props.tone
          : "neutral",
        title: asString(props.title, ""),
        message: asString(props.message, ""),
        cite: asString(props.cite, ""),
        collapsible,
        open,
      };
    }
    case "Badge":
      return {
        label: asString(props.label, ""),
        tone: ["neutral", "accent", "info", "success", "warning", "destructive", "ai"].includes(
          props.tone
        )
          ? props.tone
          : "neutral",
        icon: asString(props.icon, "none"),
      };
    case "Progress": {
      const max = clampNum(props.max, 0.0001, 1e9, 100);
      const value = clampNum(props.value, 0, max, 0);
      const percent = Math.round((value / max) * 100);
      return {
        value,
        max,
        percent,
        indeterminate: Boolean(props.indeterminate),
        tone: ["neutral", "accent", "info", "success", "warning", "destructive", "ai"].includes(
          props.tone
        )
          ? props.tone
          : "accent",
        size: props.size === "sm" ? "sm" : "md",
        label: asString(props.label, ""),
        showValue: Boolean(props.showValue),
      };
    }
    case "Meter": {
      const min = Number.isFinite(Number(props.min)) ? Number(props.min) : 0;
      const max =
        Number.isFinite(Number(props.max)) && Number(props.max) > min
          ? Number(props.max)
          : min + 100;
      const value = clampNum(props.value, min, max, min);
      const percent = Math.round(((value - min) / (max - min)) * 100);
      let resolvedTone = asString(props.tone, "accent");
      if (resolvedTone === "usage") {
        resolvedTone = percent >= 90 ? "destructive" : percent >= 75 ? "warning" : "accent";
      } else if (resolvedTone === "completion") {
        resolvedTone = percent >= 100 ? "success" : "accent";
      }
      const thresholds = asArray(props.thresholds);
      for (const th of thresholds) {
        if (typeof th.value === "number" && value >= th.value && typeof th.tone === "string") {
          resolvedTone = th.tone;
        }
      }
      const segCount =
        typeof props.segments === "number" && props.segments >= 2
          ? Math.min(24, Math.floor(props.segments))
          : 0;
      const segmentList = [];
      if (segCount > 0) {
        const filledCount = Math.round((percent / 100) * segCount);
        for (let i = 0; i < segCount; i += 1) {
          segmentList.push({ index: i, filled: i < filledCount });
        }
      }
      return {
        value,
        min,
        max,
        percent,
        label: asString(props.label, ""),
        showValue: props.showValue !== false,
        tone: resolvedTone,
        size: props.size === "sm" ? "sm" : "md",
        segmentList,
      };
    }
    case "Skeleton": {
      const lines = clampNum(props.lines, 1, 8, 3);
      const lineItems = [];
      for (let i = 0; i < lines; i += 1) {
        lineItems.push({
          index: i,
          widthPct: i === lines - 1 && lines > 1 ? 68 : 100,
          delayMs: Math.min(i, 5) * 90,
        });
      }
      return {
        variant: ["default", "text", "circle", "pill"].includes(props.variant)
          ? props.variant
          : "default",
        rounded: ["sm", "md", "lg", "full"].includes(props.rounded) ? props.rounded : "md",
        lineItems,
      };
    }
    case "Kbd":
      return {
        keys: asString(props.keys, ""),
        inverted: Boolean(props.inverted),
      };
    case "Avatar": {
      const name = asString(props.name, "?");
      return {
        name,
        initials: computeInitials(name),
        src: safeHref(props.src),
        toneIndex: hashSeedIndex(props.seed || name, 6),
        size: ["xs", "sm", "md", "lg", "xl"].includes(props.size) ? props.size : "md",
        shape: props.shape === "squircle" ? "squircle" : "circle",
        status: ["online", "busy", "away", "offline"].includes(props.status) ? props.status : "",
        showInitials: props.showInitials !== false,
      };
    }
    case "StatusView":
      return {
        status: ["empty", "error", "offline", "forbidden", "success", "loading", "info"].includes(
          props.status
        )
          ? props.status
          : "empty",
        title: asString(props.title, "暂无内容"),
        description: asString(props.description, ""),
        code: asString(props.code, ""),
        traceId: asString(props.traceId, ""),
        primaryActionLabel: asString(props.primaryActionLabel, ""),
        secondaryActionLabel: asString(props.secondaryActionLabel, ""),
        compact: Boolean(props.compact),
      };

    // ── input ──────────────────────────────────────────────────────────────
    case "Form":
      return {
        formId: asString(props.formId, context.elementId || "tone-form"),
        title: asString(props.title, ""),
        description: asString(props.description, ""),
        submitLabel: asString(props.submitLabel, ""),
        resetLabel: asString(props.resetLabel, ""),
        validationMode: asString(props.validationMode, "onSubmit"),
      };
    case "Button":
      return {
        label: asString(props.label, "确定"),
        variant: ["primary", "secondary", "ghost", "destructive", "link", "accent"].includes(
          props.variant
        )
          ? props.variant
          : "primary",
        size: ["xs", "sm", "md", "lg"].includes(props.size) ? props.size : "md",
        disabled: Boolean(props.disabled || props.loading),
        loading: Boolean(props.loading),
        type: ["button", "submit", "reset"].includes(props.type) ? props.type : "button",
        fullWidth: Boolean(props.fullWidth),
      };
    case "Input": {
      const value = asString(props.value, "");
      const inputType = props.type === "number" ? "digit" : "text";
      const isPassword = props.type === "password";
      const errorText = typeof props.error === "string" ? props.error : "";
      return {
        label: asString(props.label, ""),
        value,
        placeholder: asString(props.placeholder, ""),
        inputType,
        isPassword,
        size: ["sm", "md", "lg"].includes(props.size) ? props.size : "md",
        surface: props.surface === "ghost" ? "ghost" : "default",
        disabled: Boolean(props.disabled),
        clearable: Boolean(props.clearable) && value.length > 0 && !props.disabled,
        hasError: Boolean(props.error),
        errorText,
        name: asString(props.name, ""),
      };
    }
    case "Textarea": {
      const value = asString(props.value, "");
      const maxLength =
        typeof props.maxLength === "number" && props.maxLength > 0
          ? Math.floor(props.maxLength)
          : -1;
      const errorText = typeof props.error === "string" ? props.error : "";
      return {
        label: asString(props.label, ""),
        value,
        placeholder: asString(props.placeholder, ""),
        rows: clampNum(props.rows, 2, 16, 4),
        maxLength,
        charCount: value.length,
        showCount: Boolean(props.showCount),
        size: ["sm", "md", "lg"].includes(props.size) ? props.size : "md",
        surface: props.surface === "ghost" ? "ghost" : "default",
        disabled: Boolean(props.disabled),
        hasError: Boolean(props.error),
        errorText,
      };
    }
    case "Switch":
      return {
        checked: Boolean(props.checked),
        label: asString(props.label, ""),
        description: asString(props.description, ""),
        tone: props.tone === "accent" ? "accent" : "primary",
        disabled: Boolean(props.disabled),
      };
    case "Checkbox":
      return {
        checked: props.checked === true,
        indeterminate: props.checked === "indeterminate",
        label: asString(props.label, ""),
        description: asString(props.description, ""),
        size: ["sm", "md", "lg"].includes(props.size) ? props.size : "md",
        disabled: Boolean(props.disabled),
        required: Boolean(props.required),
        hasError: Boolean(props.error),
        errorText: typeof props.error === "string" ? props.error : "",
      };
    case "Slider": {
      const min = Number.isFinite(Number(props.min)) ? Number(props.min) : 0;
      const max =
        Number.isFinite(Number(props.max)) && Number(props.max) > min ? Number(props.max) : 100;
      const step = clampNum(props.step, 0.01, max - min, 1);
      const rawVal = Array.isArray(props.value) ? props.value[0] : props.value;
      const value = clampNum(rawVal, min, max, min);
      return {
        value,
        min,
        max,
        step,
        label: asString(props.label, ""),
        tone: props.tone === "accent" ? "accent" : "primary",
        showValue: props.showValue !== false,
        disabled: Boolean(props.disabled),
      };
    }
    case "ColorPicker": {
      const validFormats = ["hex", "rgb", "oklch"];
      const formats = Array.isArray(props.formats)
        ? props.formats.filter((f) => validFormats.includes(f))
        : validFormats;
      const resolvedFormats = formats.length > 0 ? formats : validFormats;
      const rawFormat = asString(props.format || props.defaultFormat, resolvedFormats[0]);
      const format = resolvedFormats.includes(rawFormat) ? rawFormat : resolvedFormats[0];
      const defaultSwatches = [
        "#1A1A17",
        "#6E6E68",
        "#0B7FFF",
        "#16A34A",
        "#F76B15",
        "#DC2626",
        "#7C3AED",
      ];
      const rawSwatches = Array.isArray(props.swatches) ? props.swatches : defaultSwatches;
      const swatches = rawSwatches
        .map((item) =>
          typeof item === "string"
            ? { value: item, label: item }
            : item && typeof item === "object"
              ? { value: asString(item.value), label: asString(item.label || item.value) }
              : null
        )
        .filter((s) => s && s.value);
      return {
        label: asString(props.label, ""),
        value: asString(props.value || props.defaultValue, "#0B7FFF"),
        format,
        formats: resolvedFormats,
        swatches,
        showAlpha: props.showAlpha !== false,
        showCopy: props.showCopy !== false,
        size: ["sm", "md", "lg"].includes(props.size) ? props.size : "md",
        disabled: Boolean(props.disabled),
        errorText: typeof props.error === "string" ? props.error : "",
      };
    }
    case "Select": {
      const options = asArray(props.options).map((o) => ({
        value: asString(o.value),
        label: asString(o.label || o.value),
        description: asString(o.description, ""),
        disabled: Boolean(o.disabled),
      }));
      const value = asString(props.value, "");
      const selectedIndex = options.findIndex((o) => o.value === value);
      const selectedLabel = selectedIndex >= 0 ? options[selectedIndex].label : "";
      const errorText = typeof props.error === "string" ? props.error : "";
      return {
        label: asString(props.label, ""),
        value,
        options,
        optionLabels: options.map((o) => o.label),
        selectedIndex: selectedIndex >= 0 ? selectedIndex : 0,
        selectedLabel,
        placeholder: asString(props.placeholder, "请选择"),
        size: ["sm", "md", "lg"].includes(props.size) ? props.size : "md",
        disabled: Boolean(props.disabled),
        hasError: Boolean(props.error),
        errorText,
      };
    }
    case "SegmentedControl": {
      const options = asArray(props.options).map((o) => ({
        value: asString(o.value),
        label: asString(o.label || o.value),
        disabled: Boolean(o.disabled),
      }));
      const activeValue = asString(
        localUi.value !== undefined
          ? localUi.value
          : props.value !== undefined
            ? props.value
            : props.defaultValue !== undefined
              ? props.defaultValue
              : options[0]
                ? options[0].value
                : ""
      );
      return {
        options: options.map((o) => ({ ...o, active: o.value === activeValue })),
        activeValue,
        size: props.size === "sm" ? "sm" : "md",
        fullWidth: Boolean(props.fullWidth),
      };
    }

    // ── navigation ─────────────────────────────────────────────────────────
    case "Tabs": {
      const items = asArray(props.items).map((t, idx) => ({
        value: asString(t.value || `tab_${idx}`),
        label: asString(t.label || t.value || `Tab ${idx + 1}`),
        badge: t.badge !== undefined && t.badge !== null ? String(t.badge) : "",
        disabled: Boolean(t.disabled),
        content: asString(t.content, ""),
      }));
      const activeValue = asString(
        localUi.value !== undefined
          ? localUi.value
          : props.value !== undefined
            ? props.value
            : props.defaultValue !== undefined
              ? props.defaultValue
              : items[0]
                ? items[0].value
                : ""
      );
      const activeItem = items.find((i) => i.value === activeValue) || items[0] || null;
      return {
        items: items.map((i) => ({ ...i, active: i.value === activeValue })),
        activeValue,
        activeContent: activeItem ? activeItem.content : "",
        orientation: props.orientation === "vertical" ? "vertical" : "horizontal",
        size: props.size === "sm" ? "sm" : "md",
      };
    }
    case "Accordion": {
      const typeMode = props.type === "multiple" ? "multiple" : "single";
      const openList = asArray(
        localUi.value !== undefined
          ? localUi.value
          : props.value !== undefined
            ? props.value
            : props.defaultValue
      ).map((v) => asString(v));
      const openSet = new Set(openList);
      const items = asArray(props.items).map((it, idx) => {
        const id = asString(it.id || `acc_${idx}`);
        return {
          id,
          title: asString(it.title, ""),
          meta: asString(it.meta, ""),
          content: asString(it.content, ""),
          disabled: Boolean(it.disabled),
          open: openSet.has(id),
        };
      });
      return { items, type: typeMode, openValues: openList };
    }
    case "Breadcrumb": {
      const rawItems = asArray(props.items).map((it, idx) => ({
        index: idx,
        label: asString(it.label, ""),
        href: safeHref(it.href),
        isCurrent: false,
        isEllipsis: false,
      }));
      const maxItems =
        typeof props.maxItems === "number" && props.maxItems >= 3 ? Math.floor(props.maxItems) : 0;
      let items = rawItems;
      if (maxItems > 0 && rawItems.length > maxItems) {
        const tailCount = maxItems - 2;
        items = [
          rawItems[0],
          { index: -1, label: "…", href: "", isCurrent: false, isEllipsis: true },
          ...rawItems.slice(rawItems.length - tailCount),
        ];
      }
      if (items.length > 0) {
        items[items.length - 1] = { ...items[items.length - 1], isCurrent: true };
      }
      return { items };
    }

    // ── data ───────────────────────────────────────────────────────────────
    case "KpiCard": {
      const prefix = asString(props.prefix, "");
      const suffix = asString(props.suffix, "");
      const rawVal = props.value;
      const displayValue =
        typeof rawVal === "number" && typeof props.decimals === "number"
          ? `${prefix}${rawVal.toFixed(clampNum(props.decimals, 0, 6, 0))}${suffix}`
          : `${prefix}${asString(rawVal, "0")}${suffix}`;
      const target = isPlainObject(props.target)
        ? {
            current: Number(props.target.current || 0),
            goal: Math.max(1, Number(props.target.goal || 100)),
            label: asString(props.target.label, ""),
            percent: clampNum(
              Math.round(
                (Number(props.target.current || 0) /
                  Math.max(1, Number(props.target.goal || 100))) *
                  100
              ),
              0,
              100,
              0
            ),
          }
        : null;
      const secondaryMetric = isPlainObject(props.secondaryMetric)
        ? {
            label: asString(props.secondaryMetric.label, ""),
            value: asString(props.secondaryMetric.value, ""),
          }
        : null;
      return {
        label: asString(props.label, ""),
        displayValue,
        delta: asString(props.delta, ""),
        deltaTone: ["success", "danger", "destructive", "neutral"].includes(props.deltaTone)
          ? props.deltaTone === "destructive"
            ? "danger"
            : props.deltaTone
          : "neutral",
        comparison: asString(props.comparison, ""),
        statusLabel: asString(props.statusLabel, ""),
        statusTone: asString(props.statusTone, "neutral"),
        target,
        secondaryMetric,
        footer: asString(props.footer, ""),
        sparkline: asArray(props.sparkline).map((n) =>
          Number.isFinite(Number(n)) ? Number(n) : 0
        ),
      };
    }
    case "DataTable":
      return normalizeTableData(props, localUi, false);
    case "VirtualDataGrid":
      return normalizeTableData(props, localUi, true);
    case "CodeBlock": {
      const tabs = asArray(props.tabs).map((t, idx) => ({
        id: asString(t.id || `tab_${idx}`),
        label: asString(t.label || `Snippet ${idx + 1}`),
        language: asString(t.language, "text"),
        code: asString(t.code, ""),
      }));
      const activeTabIndex = clampNum(localUi.activeTabIndex, 0, Math.max(0, tabs.length - 1), 0);
      const activeTab = tabs[activeTabIndex] || null;
      const rawCode = activeTab ? activeTab.code : asString(props.code, "");
      const language = activeTab ? activeTab.language : asString(props.language, "text");
      const highlightSet = new Set(asArray(props.highlightLines).map(Number));
      const addedSet = new Set(asArray(props.addedLines).map(Number));
      const removedSet = new Set(asArray(props.removedLines).map(Number));
      const allLines = rawCode
        .replace(/\r\n/g, "\n")
        .split("\n")
        .map((text, idx) => {
          const lineNo = idx + 1;
          return {
            lineNo,
            text,
            kind: addedSet.has(lineNo)
              ? "add"
              : removedSet.has(lineNo)
                ? "del"
                : highlightSet.has(lineNo)
                  ? "highlight"
                  : "normal",
          };
        });
      const maxVisible =
        typeof props.maxVisibleLines === "number" && props.maxVisibleLines > 0
          ? Math.floor(props.maxVisibleLines)
          : props.collapsible
            ? 16
            : 0;
      const expanded = Boolean(localUi.expanded);
      const canCollapse = maxVisible > 0 && allLines.length > maxVisible;
      const visibleLines = canCollapse && !expanded ? allLines.slice(0, maxVisible) : allLines;
      return {
        title: asString(props.title, activeTab ? activeTab.label : ""),
        language,
        tabs,
        activeTabIndex,
        lines: visibleLines,
        totalLines: allLines.length,
        rawCode,
        showLineNumbers: props.showLineNumbers !== false,
        canCollapse,
        expanded,
      };
    }
    case "Markdown":
      return {
        content: asString(props.content, ""),
        blocks: parseSafeMarkdownBlocks(props.content),
        compact: Boolean(props.compact),
      };
    case "Timeline":
      return {
        items: asArray(props.items).map((it, idx) => ({
          id: asString(it.id || `tl_${idx}`),
          title: asString(it.title || it.label || ""),
          description: asString(it.description || it.detail || ""),
          timestamp: asString(it.timestamp || it.time || ""),
          tone: ["neutral", "info", "success", "warning", "destructive", "ai"].includes(it.tone)
            ? it.tone
            : "neutral",
        })),
      };

    // ── overlay ────────────────────────────────────────────────────────────
    case "Dialog":
      return {
        open: Boolean(props.open),
        title: asString(props.title, ""),
        description: asString(props.description, ""),
        maxWidth: asString(props.maxWidth, "md"),
        closeOnBackdropClick: props.closeOnBackdropClick !== false,
        closeDisabled: Boolean(props.closeDisabled),
      };
    case "Sheet":
      return {
        open: Boolean(props.open),
        title: asString(props.title, ""),
        description: asString(props.description, ""),
        side: ["bottom", "right", "left", "top"].includes(props.side) ? props.side : "bottom",
        closeOnBackdropClick: props.closeOnBackdropClick !== false,
      };
    case "Drawer":
      return {
        open: Boolean(props.open),
        title: asString(props.title, ""),
        description: asString(props.description, ""),
        closeOnBackdropClick: props.closeOnBackdropClick !== false,
      };
    case "ConfirmDialog":
      return {
        open: Boolean(props.open),
        title: asString(props.title, "确认操作"),
        message: asString(props.message, ""),
        confirmLabel: asString(props.confirmLabel, props.destructive ? "确认删除" : "确认"),
        cancelLabel: asString(props.cancelLabel, "取消"),
        destructive: Boolean(props.destructive),
        loading: Boolean(props.loading),
      };

    // ── ai (9) ─────────────────────────────────────────────────────────────
    case "ReasoningPanel": {
      const open =
        localUi.open !== undefined
          ? Boolean(localUi.open)
          : props.open !== undefined
            ? Boolean(props.open)
            : Boolean(props.defaultOpen);
      const status = props.status === "thinking" ? "thinking" : "done";
      return {
        status,
        title: asString(props.title, status === "thinking" ? "正在推理..." : "已完成思考"),
        durationSec:
          typeof props.durationSec === "number" && Number.isFinite(props.durationSec)
            ? props.durationSec
            : null,
        steps: asArray(props.steps).map((s) => asString(s)),
        content: asString(props.content, ""),
        open,
      };
    }
    case "SourcesBar": {
      const sources = asArray(props.sources).map((s, idx) => {
        const url = safeHref(s.url || s.href);
        return {
          id: asString(s.id || `src_${idx}`),
          title: asString(s.title || s.label || extractDomain(url) || `来源 ${idx + 1}`),
          url,
          domain: asString(s.domain, extractDomain(url)),
          snippet: asString(s.snippet, ""),
        };
      });
      const expanded =
        localUi.expanded !== undefined ? Boolean(localUi.expanded) : Boolean(props.defaultExpanded);
      return {
        title: asString(props.title, "参考来源"),
        sources,
        count: sources.length,
        expanded,
      };
    }
    case "DiffViewer": {
      const files = asArray(props.files).map((f, idx) => ({
        id: asString(f.id || `file_${idx}`),
        filename: asString(f.filename || `file_${idx}`),
        language: asString(f.language, "text"),
        hunks: asArray(f.hunks),
      }));
      const activeFileId = asString(
        localUi.activeFileId || props.activeFileId || (files[0] ? files[0].id : "")
      );
      const activeFile = files.find((f) => f.id === activeFileId) || files[0] || null;
      const filename = activeFile ? activeFile.filename : asString(props.filename, "diff");
      const rawHunks = activeFile
        ? activeFile.hunks
        : asArray(props.hunks).length > 0
          ? asArray(props.hunks)
          : props.oldCode !== undefined || props.newCode !== undefined
            ? buildSimpleLineDiff(props.oldCode, props.newCode)
            : [];
      let additions = 0;
      let deletions = 0;
      const hunks = rawHunks.map((h, idx) => {
        const lines = asArray(h.lines).map((ln) => {
          const kind =
            ln.kind === "add" || ln.type === "add"
              ? "add"
              : ln.kind === "del" || ln.type === "del" || ln.kind === "remove"
                ? "del"
                : "ctx";
          if (kind === "add") additions += 1;
          if (kind === "del") deletions += 1;
          return {
            kind,
            prefix: kind === "add" ? "+" : kind === "del" ? "-" : " ",
            text: asString(
              ln.text !== undefined ? ln.text : ln.content !== undefined ? ln.content : ln.line,
              ""
            ),
            oldLine: ln.oldLine !== undefined ? String(ln.oldLine) : "",
            newLine: ln.newLine !== undefined ? String(ln.newLine) : "",
          };
        });
        return {
          id: asString(h.id || `hunk_${idx}`),
          header: asString(h.header, `@@ Hunk ${idx + 1} @@`),
          decision: asString(h.decision, "pending"),
          lines,
        };
      });
      return {
        filename,
        files: files.map((f) => ({
          id: f.id,
          filename: f.filename,
          active: f.id === activeFileId,
        })),
        activeFileId,
        hunks,
        additions,
        deletions,
      };
    }
    case "ToolTrace": {
      const steps = asArray(props.steps).map((s, idx) => ({
        id: asString(s.id || `step_${idx}`),
        tool: asString(s.tool || "tool"),
        label: asString(s.label || s.tool || `Step ${idx + 1}`),
        status: ["running", "done", "error"].includes(s.status) ? s.status : "done",
        durationMs:
          typeof s.durationMs === "number" && Number.isFinite(s.durationMs) ? s.durationMs : null,
      }));
      const open = localUi.open !== undefined ? Boolean(localUi.open) : props.defaultOpen !== false;
      const runningCount = steps.filter((s) => s.status === "running").length;
      const errorCount = steps.filter((s) => s.status === "error").length;
      return {
        title: asString(props.title, "工具调用轨迹"),
        steps,
        open,
        runningCount,
        errorCount,
        doneCount: steps.filter((s) => s.status === "done").length,
      };
    }
    case "ToolCallCard": {
      const logs = Array.isArray(props.logs)
        ? props.logs.map((l) => asString(l))
        : typeof props.logs === "string" && props.logs
          ? props.logs.split("\n")
          : [];
      const searchResults = asArray(props.searchResults).map((r, idx) => ({
        id: asString(r.id || `sr_${idx}`),
        title: asString(r.title, ""),
        url: safeHref(r.url),
        snippet: asString(r.snippet, ""),
      }));
      const expanded =
        localUi.expanded !== undefined
          ? Boolean(localUi.expanded)
          : props.defaultExpanded !== false;
      const status = [
        "queued",
        "running",
        "success",
        "done",
        "error",
        "cancelled",
        "awaiting_approval",
      ].includes(props.status)
        ? props.status
        : "running";
      return {
        kind: ["bash", "sql", "search", "http", "browser", "generic"].includes(props.kind)
          ? props.kind
          : "generic",
        toolName: asString(props.toolName, "tool"),
        title: asString(props.title, asString(props.toolName, "Tool Call")),
        status,
        durationMs:
          typeof props.durationMs === "number" && Number.isFinite(props.durationMs)
            ? props.durationMs
            : null,
        command: asString(props.command, ""),
        logs,
        exitCode: typeof props.exitCode === "number" ? props.exitCode : null,
        query: asString(props.query, ""),
        sqlResult: isPlainObject(props.sqlResult) ? props.sqlResult : null,
        searchQuery: asString(props.searchQuery, ""),
        searchResults,
        url: safeHref(props.url),
        imageSrc: safeHref(props.imageSrc),
        imageAlt: asString(props.imageAlt, ""),
        outputText:
          props.output === undefined || props.output === null
            ? ""
            : typeof props.output === "string"
              ? props.output
              : JSON.stringify(props.output, null, 2),
        error: asString(props.error, ""),
        approvalReason: asString(props.approvalReason, ""),
        awaitingApproval: status === "awaiting_approval",
        expanded,
      };
    }
    case "AgentPlanCard": {
      const steps = asArray(props.steps).map((s, idx) => ({
        id: asString(s.id || `plan_${idx}`),
        title: asString(s.title || s.label || `Step ${idx + 1}`),
        status: ["pending", "in_progress", "done", "blocked", "skipped"].includes(s.status)
          ? s.status
          : s.done
            ? "done"
            : "pending",
        detail: asString(s.detail || s.description, ""),
      }));
      const doneCount = steps.filter((s) => s.status === "done").length;
      const percent = steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : 0;
      return {
        title: asString(props.title, "执行计划"),
        steps,
        doneCount,
        totalCount: steps.length,
        percent,
        editable: Boolean(props.editable),
      };
    }
    case "TokenMeter": {
      const maxTokens = Math.max(1, clampNum(props.maxTokens, 1, 1e9, 128000));
      const usedTokens = clampNum(props.usedTokens, 0, maxTokens * 2, 0);
      const percent = Math.min(100, Math.round((usedTokens / maxTokens) * 100));
      const tone = percent >= 92 ? "destructive" : percent >= 75 ? "warning" : "ai";
      const breakdown = isPlainObject(props.breakdown)
        ? Object.entries(props.breakdown).map(([k, v]) => ({
            label: k,
            tokens: Number.isFinite(Number(v)) ? Number(v) : 0,
          }))
        : [];
      return {
        usedTokens,
        maxTokens,
        percent,
        tone,
        model: asString(props.model, ""),
        cacheHitRate:
          typeof props.cacheHitRate === "number" && Number.isFinite(props.cacheHitRate)
            ? Math.round(props.cacheHitRate * 100)
            : null,
        estimatedCostText:
          typeof props.estimatedCostUsd === "number" && Number.isFinite(props.estimatedCostUsd)
            ? `$${props.estimatedCostUsd.toFixed(4)}`
            : "",
        tokensPerSec:
          typeof props.tokensPerSec === "number" && Number.isFinite(props.tokensPerSec)
            ? Math.round(props.tokensPerSec)
            : null,
        breakdown,
      };
    }
    case "ApprovalCard": {
      const parameters = asArray(props.parameters).map((p) => ({
        key: asString(p.key, ""),
        value: asString(p.value, ""),
        editable: Boolean(p.editable),
        description: asString(p.description, ""),
      }));
      return {
        title: asString(props.title, "需要人工审批"),
        scope: asArray(props.scope).map((s) => asString(s)),
        riskLevel: ["low", "medium", "high", "critical"].includes(props.riskLevel)
          ? props.riskLevel
          : "high",
        parameters,
        status: ["pending", "approved", "rejected"].includes(props.status)
          ? props.status
          : "pending",
        approveLabel: asString(props.approveLabel, "批准执行"),
        rejectLabel: asString(props.rejectLabel, "拒绝"),
        requireRejectReason: Boolean(props.requireRejectReason),
      };
    }
    case "ContextTray": {
      const maxTokens = Math.max(1, clampNum(props.maxTokens, 1, 1e9, 128000));
      let usedTokens = 0;
      const items = asArray(props.items).map((it, idx) => {
        const tokens = Math.max(0, Number.isFinite(Number(it.tokens)) ? Number(it.tokens) : 0);
        const enabled = it.enabled !== false;
        if (enabled) usedTokens += tokens;
        return {
          id: asString(it.id || `ctx_${idx}`),
          label: asString(it.label || it.name || `Item ${idx + 1}`),
          kind: asString(it.kind || "file"),
          tokens,
          enabled,
        };
      });
      const percent = Math.min(100, Math.round((usedTokens / maxTokens) * 100));
      return {
        title: asString(props.title, "上下文托盘"),
        items,
        usedTokens,
        maxTokens,
        percent,
        compacting: Boolean(props.compacting),
      };
    }
    default:
      return props;
  }
}

/* ==========================================================================
 * Catalog Factory & `extendCatalog()`
 * ========================================================================== */

function createMiniProgramCatalog(definition) {
  const components = { ...definition.components };
  const actions = { ...definition.actions };
  const customFunctions = isPlainObject(definition.functions) ? { ...definition.functions } : {};
  const normalizers = isPlainObject(definition.normalizers) ? { ...definition.normalizers } : {};

  function hasComponent(name) {
    return (
      typeof name === "string" &&
      !isForbiddenObjectKey(name) &&
      Object.prototype.hasOwnProperty.call(components, name)
    );
  }

  function hasAction(name) {
    return (
      typeof name === "string" &&
      !isForbiddenObjectKey(name) &&
      Object.prototype.hasOwnProperty.call(actions, name)
    );
  }

  function getActionRisk(name) {
    if (!hasAction(name)) return undefined;
    return actions[name].risk || "write";
  }

  function listComponents(filter = {}) {
    const names = Object.keys(components);
    if (Array.isArray(filter.includeComponents) && filter.includeComponents.length > 0) {
      const set = new Set(filter.includeComponents);
      return names.filter((n) => set.has(n));
    }
    if (Array.isArray(filter.includeGroups) && filter.includeGroups.length > 0) {
      const set = new Set(filter.includeGroups);
      return names.filter((n) => set.has(components[n].category));
    }
    return names;
  }

  function normalize(type, props, context) {
    if (
      Object.prototype.hasOwnProperty.call(normalizers, type) &&
      typeof normalizers[type] === "function"
    ) {
      return normalizers[type](props, context);
    }
    return normalizeComponentProps(type, props, context);
  }

  function extend(ext = {}) {
    const nextComponents = { ...components };
    const nextActions = { ...actions };
    const nextFunctions = { ...customFunctions };
    const nextNormalizers = { ...normalizers };

    if (isPlainObject(ext.components)) {
      if (Array.isArray(ext.components.remove)) {
        for (const name of ext.components.remove) delete nextComponents[name];
      }
      if (isPlainObject(ext.components.add)) {
        for (const [k, v] of Object.entries(ext.components.add)) {
          if (!isForbiddenObjectKey(k) && isPlainObject(v))
            nextComponents[k] = sanitizePlainValue(v);
        }
      }
      if (isPlainObject(ext.components.override)) {
        for (const [k, v] of Object.entries(ext.components.override)) {
          if (!isForbiddenObjectKey(k) && isPlainObject(v) && nextComponents[k]) {
            nextComponents[k] = { ...nextComponents[k], ...sanitizePlainValue(v) };
          }
        }
      }
    }

    if (isPlainObject(ext.actions)) {
      if (Array.isArray(ext.actions.remove)) {
        for (const name of ext.actions.remove) delete nextActions[name];
      }
      if (isPlainObject(ext.actions.add)) {
        for (const [k, v] of Object.entries(ext.actions.add)) {
          if (!isForbiddenObjectKey(k) && isPlainObject(v)) nextActions[k] = sanitizePlainValue(v);
        }
      }
    }

    if (isPlainObject(ext.functions) && isPlainObject(ext.functions.add)) {
      for (const [k, v] of Object.entries(ext.functions.add)) {
        if (!isForbiddenObjectKey(k) && typeof v === "function") nextFunctions[k] = v;
      }
    }

    if (isPlainObject(ext.normalizers)) {
      for (const [k, v] of Object.entries(ext.normalizers)) {
        if (!isForbiddenObjectKey(k) && typeof v === "function") nextNormalizers[k] = v;
      }
    }

    return createMiniProgramCatalog({
      name: definition.name,
      version: definition.version,
      components: nextComponents,
      actions: nextActions,
      functions: nextFunctions,
      normalizers: nextNormalizers,
    });
  }

  return {
    name: definition.name,
    version: definition.version,
    categories: TONE_COMPONENT_CATEGORIES,
    groups: TONE_COMPONENT_GROUPS,
    components,
    actions,
    functions: customFunctions,
    componentCount: Object.keys(components).length,
    hasComponent,
    hasAction,
    getActionRisk,
    listComponents,
    normalizeComponentProps: normalize,
    extend,
  };
}

const toneMiniProgramCatalog = createMiniProgramCatalog({
  name: "Tone UI MiniProgram GenUI Catalog",
  version: "1.3.0",
  components: STANDARD_COMPONENTS,
  actions: STANDARD_ACTIONS,
});

const STANDARD_COMPONENT_NAMES = Object.freeze(Object.keys(STANDARD_COMPONENTS));

module.exports = {
  TONE_COMPONENT_CATEGORIES,
  TONE_COMPONENT_GROUPS,
  STANDARD_COMPONENTS,
  STANDARD_COMPONENT_NAMES,
  STANDARD_ACTIONS,
  toneMiniProgramCatalog,
  createMiniProgramCatalog,
  normalizeComponentProps,
  parseSafeMarkdownBlocks,
  buildSimpleLineDiff,
};
