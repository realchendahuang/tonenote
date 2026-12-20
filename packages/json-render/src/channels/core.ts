/**
 * Anti-LCD (Anti-Lowest-Common-Denominator) universal compilation engine,
 * normalized 3-primitive interaction loop, zero-LLM in-place card refresher,
 * in-memory message store, security escaping helpers, and stream debouncer
 * for `@tone-ui/json-render/channels`.
 *
 * Strictly zero external runtime dependencies — reuses `../core/` exclusively.
 */

import {
  BUILTIN_TONE_FUNCTIONS,
  createToneFunctionRegistry,
  createToneRendererRuntime,
  deepEqual,
  findForbiddenPropViolation,
  getByPointer,
  isForbiddenObjectKey,
  isPlainObject,
  isToneSpecPatch,
  normalizeActionTrigger,
  normalizeSafeCatalogUrl,
  parseJsonPointer,
  resolveDynamicValueWithContext,
  sanitizePlainValue,
  validateFieldValidationRule,
  type ActionTrigger,
  type ToneActionContext,
  type ToneActionHandler,
  type ToneActionRisk,
  type ToneApprovalRequest,
  type ToneCatalogLike,
  type ToneComponentCategory,
  type ToneFunctionRegistry,
  type ToneResolvedNode,
  type ToneSpec,
  type ToneSpecElement,
  type ToneSpecPatch,
  type ToneValidationViolation,
} from "../core/index.ts";
import type {
  ToneChannelActionRecord,
  ToneChannelBindingRecord,
  ToneChannelChartSeriesSummary,
  ToneChannelChartSummary,
  ToneChannelCompileOptions,
  ToneChannelCompileResult,
  ToneChannelDebouncerOptions,
  ToneChannelEngine,
  ToneChannelEngineOptions,
  ToneChannelExecutedAction,
  ToneChannelId,
  ToneChannelInteractionEvent,
  ToneChannelInteractionResult,
  ToneChannelInteractionStatus,
  ToneChannelMessageStore,
  ToneChannelPendingApproval,
  ToneChannelPromptOptions,
  ToneChannelPublishResult,
  ToneChannelStoredMessage,
  ToneChannelStreamDebouncer,
  ToneChannelWarning,
} from "./types.ts";

// ── Canonical 59-Component Tone GenUI Catalog Roster ─────────────────────────

export const TONE_CHANNEL_COMPONENT_CATEGORIES: Readonly<Record<string, ToneComponentCategory>> = {
  // layout (6)
  Card: "layout",
  Stack: "layout",
  Text: "layout",
  Label: "layout",
  Separator: "layout",
  Collapsible: "layout",
  // feedback (10)
  Alert: "feedback",
  Callout: "feedback",
  Banner: "feedback",
  Badge: "feedback",
  Progress: "feedback",
  Meter: "feedback",
  Skeleton: "feedback",
  Kbd: "feedback",
  Avatar: "feedback",
  StatusView: "feedback",
  // input (10)
  Form: "input",
  Button: "input",
  Input: "input",
  Textarea: "input",
  Switch: "input",
  Checkbox: "input",
  Slider: "input",
  ColorPicker: "input",
  Select: "input",
  SegmentedControl: "input",
  // navigation (3)
  Tabs: "navigation",
  Accordion: "navigation",
  Breadcrumb: "navigation",
  // data (6)
  KpiCard: "data",
  DataTable: "data",
  VirtualDataGrid: "data",
  CodeBlock: "data",
  Markdown: "data",
  Timeline: "data",
  // charts (11)
  ChartCard: "charts",
  BarChart: "charts",
  LineAreaChart: "charts",
  DonutChart: "charts",
  Sparkline: "charts",
  BreakdownBar: "charts",
  ComboChart: "charts",
  HeatmapGrid: "charts",
  MatrixHeatmap: "charts",
  FunnelChart: "charts",
  RadialGauge: "charts",
  // overlay (4)
  Dialog: "overlay",
  Sheet: "overlay",
  Drawer: "overlay",
  ConfirmDialog: "overlay",
  // ai (9)
  ReasoningPanel: "ai",
  SourcesBar: "ai",
  DiffViewer: "ai",
  ToolTrace: "ai",
  ToolCallCard: "ai",
  AgentPlanCard: "ai",
  TokenMeter: "ai",
  ApprovalCard: "ai",
  ContextTray: "ai",
};

export const TONE_CHANNEL_COMPONENTS: ReadonlySet<string> = new Set(
  Object.keys(TONE_CHANNEL_COMPONENT_CATEGORIES)
);

export const TONE_CHART_COMPONENT_TYPES: ReadonlySet<string> = new Set([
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
]);

const DEFAULT_ACTION_RISKS: Readonly<Record<string, ToneActionRisk>> = {
  setState: "write",
  toggleState: "write",
  resetState: "write",
  submitForm: "write",
  notify: "read",
  trackChange: "read",
  navigate: "read",
  deleteResource: "destructive",
};

const DESTRUCTIVE_ACTION_NAME_RE =
  /(?:^|[_-])(?:delete|destroy|drop|purge|revoke|terminate|wipe|remove|forceDelete)/i;

export function inferChannelActionRisk(
  actionName: string,
  catalog?: ToneCatalogLike,
  overrides?: Readonly<Record<string, ToneActionRisk>>
): ToneActionRisk {
  if (overrides && Object.hasOwn(overrides, actionName)) {
    return overrides[actionName]!;
  }
  const catalogRisk = catalog?.getActionRisk(actionName);
  if (catalogRisk) return catalogRisk;
  if (Object.hasOwn(DEFAULT_ACTION_RISKS, actionName)) {
    return DEFAULT_ACTION_RISKS[actionName]!;
  }
  if (DESTRUCTIVE_ACTION_NAME_RE.test(actionName)) {
    return "destructive";
  }
  return "write";
}

// ── Security & Text Escaping Helpers ─────────────────────────────────────────

const HTML_ESCAPE_MAP: Readonly<Record<string, string>> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "`": "&#96;",
};

export function escapeHtml(raw: string): string {
  return raw.replace(/[&<>"'`]/g, (ch) => HTML_ESCAPE_MAP[ch] ?? ch);
}

export function escapeTelegramHtml(raw: string): string {
  return raw.replace(/[&<>"]/g, (ch) => HTML_ESCAPE_MAP[ch] ?? ch);
}

export function escapeMarkdown(raw: string): string {
  return raw.replace(/([\\`*_{}[\]()#+\-.!|>~])/g, "\\$1");
}

export function escapeSlackMrkdwn(raw: string): string {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Validates and normalizes an untrusted URL strictly through `isSafeCatalogUrl`.
 * Blocks `javascript:`, `data:`, `vbscript:`, ASCII control-char smuggling, and
 * non-allowlisted protocols.
 */
export function sanitizeChannelUrl(
  raw: unknown,
  onBlocked?: (rejectedUrl: string) => void
): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (trimmed.length === 0) return undefined;
  const normalized = normalizeSafeCatalogUrl(trimmed);
  if (!normalized) {
    onBlocked?.(trimmed);
    return undefined;
  }
  return normalized;
}

export function truncateText(raw: string, maxLength: number, suffix = "…"): string {
  if (maxLength <= 0) return "";
  const chars = Array.from(raw);
  if (chars.length <= maxLength) return raw;
  const suffixChars = Array.from(suffix);
  if (maxLength <= suffixChars.length) {
    return chars.slice(0, maxLength).join("");
  }
  return `${chars.slice(0, maxLength - suffixChars.length).join("")}${suffix}`;
}

export function asString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value === "boolean") return value ? "true" : "false";
  return fallback;
}

export function asOptionalString(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim().length > 0) return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return undefined;
}

export function asNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return undefined;
}

export function asBoolean(value: unknown, fallback = false): boolean {
  if (typeof value === "boolean") return value;
  return fallback;
}

// ── Default Zero-Dependency Channel Catalog ──────────────────────────────────

function collectActionNamesFromSpec(spec: ToneSpec): ReadonlySet<string> {
  const names = new Set<string>(Object.keys(DEFAULT_ACTION_RISKS));
  if (!spec || !isPlainObject(spec.elements)) return names;
  for (const el of Object.values(spec.elements)) {
    if (!el || !isPlainObject(el)) continue;
    if (isPlainObject(el.on)) {
      for (const trigger of Object.values(el.on)) {
        for (const binding of normalizeActionTrigger(trigger as ActionTrigger)) {
          if (typeof binding.action === "string" && !isForbiddenObjectKey(binding.action)) {
            names.add(binding.action);
          }
        }
      }
    }
    if (isPlainObject(el.watch)) {
      for (const trigger of Object.values(el.watch)) {
        for (const binding of normalizeActionTrigger(trigger as ActionTrigger)) {
          if (typeof binding.action === "string" && !isForbiddenObjectKey(binding.action)) {
            names.add(binding.action);
          }
        }
      }
    }
  }
  return names;
}

/**
 * Zero-dependency ToneCatalogLike covering all 59 Tone GenUI components +
 * spec-declared actions, while enforcing forbidden prop scanning, prototype
 * pollution blocking, URL allowlisting, and fail-closed destructive risk defaults.
 */
export function createDefaultChannelCatalog(
  spec?: ToneSpec,
  actionRisks?: Readonly<Record<string, ToneActionRisk>>
): ToneCatalogLike {
  const actionNames = spec
    ? collectActionNamesFromSpec(spec)
    : new Set(Object.keys(DEFAULT_ACTION_RISKS));
  const actions: Record<string, { readonly description: string; readonly risk: ToneActionRisk }> =
    {};
  for (const name of actionNames) {
    actions[name] = {
      description: `Channel action "${name}"`,
      risk: inferChannelActionRisk(name, undefined, actionRisks),
    };
  }
  if (actionRisks) {
    for (const [name, risk] of Object.entries(actionRisks)) {
      if (!isForbiddenObjectKey(name)) {
        actions[name] = { description: `Channel action "${name}"`, risk };
      }
    }
  }

  return {
    name: "Tone Channel Default Catalog",
    version: "1.3.0",
    actions,
    functions: BUILTIN_TONE_FUNCTIONS,
    hasComponent(name: string): boolean {
      if (isForbiddenObjectKey(name)) return false;
      // Allow all 59 canonical components plus graceful degradation of custom names
      return typeof name === "string" && name.length > 0;
    },
    hasAction(name: string): boolean {
      if (isForbiddenObjectKey(name)) return false;
      return Object.hasOwn(actions, name) || typeof name === "string";
    },
    getActionRisk(actionName: string): ToneActionRisk | undefined {
      if (isForbiddenObjectKey(actionName)) return undefined;
      return inferChannelActionRisk(actionName, undefined, actionRisks);
    },
    validateProps(componentType: string, props: unknown) {
      if (!isPlainObject(props)) {
        return {
          ok: false,
          code: "INVALID_PROPS",
          message: `Props for "${componentType}" must be a plain object.`,
          issues: ["Expected a plain object for props."],
        };
      }
      const forbidden = findForbiddenPropViolation(props);
      if (forbidden) {
        return {
          ok: false,
          code: "FORBIDDEN_PROP",
          message: forbidden,
          issues: [forbidden],
        };
      }
      return { ok: true, data: props };
    },
    validateActionParams(actionName: string, params: unknown) {
      const target = params === undefined ? {} : params;
      if (!isPlainObject(target)) {
        return {
          ok: false,
          code: "INVALID_ACTION_PARAMS",
          message: `Params for action "${actionName}" must be a plain object.`,
          issues: ["Expected a plain object for action params."],
        };
      }
      const forbidden = findForbiddenPropViolation(target);
      if (forbidden) {
        return {
          ok: false,
          code: "FORBIDDEN_PROP",
          message: forbidden,
          issues: [forbidden],
        };
      }
      return { ok: true, data: target };
    },
    validateSpec(targetSpec: ToneSpec) {
      if (
        !targetSpec ||
        typeof targetSpec.root !== "string" ||
        !isPlainObject(targetSpec.elements)
      ) {
        return {
          ok: false,
          code: "INVALID_SPEC",
          message: "Spec must provide a valid `root` string and `elements` record.",
          issues: ["Invalid root/elements."],
        };
      }
      if (!Object.hasOwn(targetSpec.elements, targetSpec.root)) {
        return {
          ok: false,
          code: "MISSING_ELEMENT",
          message: `Root element "${targetSpec.root}" does not exist.`,
          issues: [`Missing root "${targetSpec.root}".`],
        };
      }
      for (const [key, el] of Object.entries(targetSpec.elements)) {
        const forbidden = findForbiddenPropViolation(el.props);
        if (forbidden) {
          return {
            ok: false,
            code: "FORBIDDEN_PROP",
            message: `[${key}] ${forbidden}`,
            issues: [forbidden],
          };
        }
        if (el.validate !== undefined) {
          const ruleErr = validateFieldValidationRule(el.validate);
          if (ruleErr) {
            return {
              ok: false,
              code: "INVALID_VALIDATION_RULE",
              message: `[${key}] ${ruleErr}`,
              issues: [ruleErr],
            };
          }
        }
      }
      return { ok: true, data: targetSpec };
    },
  };
}

// ── Shared Data / Table / Chart / Control Extractors ─────────────────────────

export interface ExtractedTableData {
  readonly columns: readonly { readonly key: string; readonly label: string }[];
  readonly rows: readonly (readonly string[])[];
}

export function extractTableData(props: Readonly<Record<string, unknown>>): ExtractedTableData {
  const rawColumns = Array.isArray(props.columns) ? props.columns : [];
  const rawRows = Array.isArray(props.rows)
    ? props.rows
    : Array.isArray(props.data)
      ? props.data
      : [];

  const columns: Array<{ readonly key: string; readonly label: string }> = [];
  for (let i = 0; i < rawColumns.length; i += 1) {
    const col = rawColumns[i];
    if (typeof col === "string") {
      columns.push({ key: col, label: col });
    } else if (isPlainObject(col)) {
      const key =
        asOptionalString(col.key) ??
        asOptionalString(col.accessorKey) ??
        asOptionalString(col.id) ??
        asOptionalString(col.header) ??
        asOptionalString(col.label) ??
        `col_${i}`;
      const label =
        asOptionalString(col.label) ??
        asOptionalString(col.header) ??
        asOptionalString(col.title) ??
        key;
      columns.push({ key, label });
    }
  }

  // Fallback: infer columns from object keys of first row
  if (columns.length === 0 && rawRows.length > 0 && isPlainObject(rawRows[0])) {
    for (const key of Object.keys(rawRows[0])) {
      if (!isForbiddenObjectKey(key)) {
        columns.push({ key, label: key });
      }
    }
  }

  const rows: string[][] = [];
  for (const rawRow of rawRows) {
    if (Array.isArray(rawRow)) {
      rows.push(rawRow.map((cell) => formatCellValue(cell)));
    } else if (isPlainObject(rawRow)) {
      if (columns.length > 0) {
        rows.push(
          columns.map((col) => {
            if (isForbiddenObjectKey(col.key)) return "";
            const val = Object.hasOwn(rawRow, col.key) ? rawRow[col.key] : undefined;
            return formatCellValue(val);
          })
        );
      } else {
        rows.push(Object.values(rawRow).map((cell) => formatCellValue(cell)));
      }
    } else {
      rows.push([formatCellValue(rawRow)]);
    }
  }

  return { columns, rows };
}

export function formatCellValue(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "string") return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.map((v) => formatCellValue(v)).join(", ");
  try {
    return JSON.stringify(value);
  } catch {
    return "[unserializable]";
  }
}

export interface ExtractedOption {
  readonly value: string;
  readonly label: string;
  readonly description?: string;
  readonly disabled?: boolean;
}

export function extractOptions(
  props: Readonly<Record<string, unknown>>
): readonly ExtractedOption[] {
  const source = Array.isArray(props.options)
    ? props.options
    : Array.isArray(props.items)
      ? props.items
      : [];
  const out: ExtractedOption[] = [];
  for (const entry of source) {
    if (typeof entry === "string") {
      out.push({ value: entry, label: entry });
    } else if (isPlainObject(entry)) {
      const value =
        asOptionalString(entry.value) ??
        asOptionalString(entry.id) ??
        asOptionalString(entry.label) ??
        asOptionalString(entry.title);
      const label = asOptionalString(entry.label) ?? asOptionalString(entry.title) ?? value;
      if (value && label) {
        out.push({
          value,
          label,
          description: asOptionalString(entry.description),
          disabled: asBoolean(entry.disabled, false),
        });
      }
    }
  }
  return out;
}

export function buildAsciiBars(
  points: readonly { readonly label: string; readonly value: number }[],
  width = 16
): string {
  if (points.length === 0) return "";
  const maxVal = Math.max(...points.map((p) => Math.abs(p.value)), 1);
  return points
    .slice(0, 10)
    .map((p) => {
      const ratio = Math.max(0, Math.min(1, Math.abs(p.value) / maxVal));
      const filled = Math.max(p.value > 0 ? 1 : 0, Math.round(ratio * width));
      const empty = Math.max(0, width - filled);
      return `${p.label}: ${"█".repeat(filled)}${"░".repeat(empty)} ${p.value}`;
    })
    .join("\n");
}

export function buildSafeChartSvg(
  title: string | undefined,
  points: readonly { readonly label: string; readonly value: number }[]
): string {
  const sliced = points.slice(0, 8);
  const rowHeight = 24;
  const topPad = title ? 26 : 10;
  const height = topPad + Math.max(1, sliced.length) * rowHeight + 10;
  const width = 360;
  const maxVal = Math.max(...sliced.map((p) => Math.abs(p.value)), 1);

  const lines: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${escapeHtml(title ?? "Chart")}">`,
  ];
  if (title) {
    lines.push(
      `<text x="8" y="18" font-family="sans-serif" font-size="12" font-weight="600" fill="#1a1a17">${escapeHtml(truncateText(title, 44))}</text>`
    );
  }
  sliced.forEach((p, idx) => {
    const y = topPad + idx * rowHeight;
    const barW = Math.max(2, Math.round((Math.abs(p.value) / maxVal) * 180));
    lines.push(
      `<text x="8" y="${y + 14}" font-family="sans-serif" font-size="11" fill="#504f4a">${escapeHtml(truncateText(p.label, 14))}</text>`,
      `<rect x="112" y="${y + 4}" width="${barW}" height="12" rx="3" fill="#1a1a17" />`,
      `<text x="${118 + barW}" y="${y + 14}" font-family="monospace" font-size="11" fill="#1a1a17">${escapeHtml(String(p.value))}</text>`
    );
  });
  lines.push("</svg>");
  return lines.join("");
}

/**
 * Extracts normalized series & summary data from any of the 11 Tone chart
 * components (`BarChart`, `LineAreaChart`, `DonutChart`, `BreakdownBar`,
 * `Sparkline`, `ComboChart`, `HeatmapGrid`, `MatrixHeatmap`, `FunnelChart`,
 * `RadialGauge`, `ChartCard`).
 */
export function extractChartSummary(
  node: ToneResolvedNode,
  chartId: string
): ToneChannelChartSummary {
  const props = node.props;
  const title =
    asOptionalString(props.title) ??
    asOptionalString(props.label) ??
    asOptionalString(props.ariaLabel);
  const unit = asOptionalString(props.unitLabel) ?? asOptionalString(props.unit);

  const seriesList: ToneChannelChartSeriesSummary[] = [];

  // 1. labels + series (BarChart, LineAreaChart)
  if (Array.isArray(props.series) && props.series.length > 0) {
    const labels = Array.isArray(props.labels) ? props.labels.map((l) => asString(l)) : [];
    for (let si = 0; si < props.series.length; si += 1) {
      const s = props.series[si];
      if (!isPlainObject(s)) continue;
      const name = asOptionalString(s.name) ?? asOptionalString(s.label) ?? `Series ${si + 1}`;
      const rawVals = Array.isArray(s.data) ? s.data : Array.isArray(s.values) ? s.values : [];
      const points: { readonly label: string; readonly value: number }[] = [];
      for (let pi = 0; pi < rawVals.length; pi += 1) {
        const entry = rawVals[pi];
        if (isPlainObject(entry)) {
          const val = asNumber(entry.value ?? entry.y ?? entry.count) ?? 0;
          const lbl =
            asOptionalString(entry.label) ??
            asOptionalString(entry.x) ??
            asOptionalString(entry.name) ??
            labels[pi] ??
            `#${pi + 1}`;
          points.push({ label: lbl, value: val });
        } else {
          const val = asNumber(entry) ?? 0;
          points.push({ label: labels[pi] ?? `#${pi + 1}`, value: val });
        }
      }
      seriesList.push({ name, points });
    }
  }

  // 2. ComboChart (barSeries + lineSeries)
  if (
    seriesList.length === 0 &&
    (Array.isArray(props.barSeries) || Array.isArray(props.lineSeries))
  ) {
    const labels = Array.isArray(props.labels) ? props.labels.map((l) => asString(l)) : [];
    const combined = [
      ...(Array.isArray(props.barSeries) ? props.barSeries : []),
      ...(Array.isArray(props.lineSeries) ? props.lineSeries : []),
    ];
    for (let si = 0; si < combined.length; si += 1) {
      const s = combined[si];
      if (!isPlainObject(s)) continue;
      const name = asOptionalString(s.name) ?? asOptionalString(s.label) ?? `Series ${si + 1}`;
      const rawVals = Array.isArray(s.data) ? s.data : Array.isArray(s.values) ? s.values : [];
      const points = rawVals.map((v, pi) => ({
        label: labels[pi] ?? `#${pi + 1}`,
        value: asNumber(v) ?? 0,
      }));
      seriesList.push({ name, points });
    }
  }

  // 3. segments (DonutChart, BreakdownBar)
  if (seriesList.length === 0 && Array.isArray(props.segments)) {
    const points: { readonly label: string; readonly value: number }[] = [];
    for (let i = 0; i < props.segments.length; i += 1) {
      const seg = props.segments[i];
      if (!isPlainObject(seg)) continue;
      const label =
        asOptionalString(seg.label) ??
        asOptionalString(seg.name) ??
        asOptionalString(seg.id) ??
        `#${i + 1}`;
      const value = asNumber(seg.value ?? seg.count) ?? 0;
      points.push({ label, value });
    }
    if (points.length > 0) {
      seriesList.push({ name: title ?? node.type, points });
    }
  }

  // 4. stages (FunnelChart)
  if (seriesList.length === 0 && Array.isArray(props.stages)) {
    const points: { readonly label: string; readonly value: number }[] = [];
    for (let i = 0; i < props.stages.length; i += 1) {
      const st = props.stages[i];
      if (!isPlainObject(st)) continue;
      const label = asOptionalString(st.label) ?? asOptionalString(st.name) ?? `Stage ${i + 1}`;
      const value = asNumber(st.value ?? st.count) ?? 0;
      points.push({ label, value });
    }
    if (points.length > 0) {
      seriesList.push({ name: title ?? "Funnel", points });
    }
  }

  // 5. cells (MatrixHeatmap)
  if (seriesList.length === 0 && Array.isArray(props.cells)) {
    const points: { readonly label: string; readonly value: number }[] = [];
    for (let i = 0; i < props.cells.length; i += 1) {
      const cell = props.cells[i];
      if (!isPlainObject(cell)) continue;
      const label =
        asOptionalString(cell.label) ?? `${asString(cell.x, String(i))}/${asString(cell.y, "0")}`;
      const value = asNumber(cell.value) ?? 0;
      points.push({ label, value });
    }
    if (points.length > 0) {
      seriesList.push({ name: title ?? "Matrix", points });
    }
  }

  // 6. data array (Sparkline, HeatmapGrid, generic [{ label, value }])
  if (seriesList.length === 0 && Array.isArray(props.data)) {
    const labels = Array.isArray(props.labels) ? props.labels.map((l) => asString(l)) : [];
    const points: { readonly label: string; readonly value: number }[] = [];
    for (let i = 0; i < props.data.length; i += 1) {
      const entry = props.data[i];
      if (typeof entry === "number" && Number.isFinite(entry)) {
        points.push({ label: labels[i] ?? `#${i + 1}`, value: entry });
      } else if (isPlainObject(entry)) {
        const label =
          asOptionalString(entry.label) ??
          asOptionalString(entry.name) ??
          asOptionalString(entry.date) ??
          asOptionalString(entry.x) ??
          asOptionalString(entry.category) ??
          labels[i] ??
          `#${i + 1}`;
        const value = asNumber(entry.value ?? entry.count ?? entry.y ?? entry.amount) ?? 0;
        points.push({ label, value });
      }
    }
    if (points.length > 0) {
      seriesList.push({ name: title ?? node.type, points });
    }
  }

  // 7. RadialGauge (scalar value / min / max)
  if (seriesList.length === 0 && asNumber(props.value) !== undefined) {
    const val = asNumber(props.value)!;
    const max = asNumber(props.max) ?? 100;
    seriesList.push({
      name: title ?? "Gauge",
      points: [
        { label: title ?? "Current", value: val },
        { label: "Max", value: max },
      ],
    });
  }

  const primaryPoints = seriesList[0]?.points ?? [];
  const allValues = seriesList.flatMap((s) => s.points.map((p) => p.value));
  const total =
    asNumber(props.total) ??
    (allValues.length > 0 ? allValues.reduce((acc, v) => acc + v, 0) : undefined);
  const min = allValues.length > 0 ? Math.min(...allValues) : undefined;
  const max = allValues.length > 0 ? Math.max(...allValues) : undefined;

  let summaryText: string;
  if (node.type === "RadialGauge" && asNumber(props.value) !== undefined) {
    const val = asNumber(props.value)!;
    const gaugeMin = asNumber(props.min) ?? 0;
    const gaugeMax = asNumber(props.max) ?? 100;
    const pct =
      gaugeMax > gaugeMin ? Math.round(((val - gaugeMin) / (gaugeMax - gaugeMin)) * 100) : 0;
    summaryText = `${title ?? "Gauge"}: ${val}/${gaugeMax} (${pct}%)`;
  } else if (primaryPoints.length > 0) {
    const preview = primaryPoints
      .slice(0, 6)
      .map((p) => `${p.label}=${p.value}${unit ? ` ${unit}` : ""}`)
      .join(", ");
    const more = primaryPoints.length > 6 ? ` (+${primaryPoints.length - 6} more)` : "";
    summaryText = `${title ?? node.type}: ${preview}${more}`;
  } else {
    summaryText = `${title ?? node.type}: (no data)`;
  }

  return {
    chartId,
    elementKey: node.elementKey,
    componentType: node.type,
    ...(title ? { title } : {}),
    ...(unit ? { unit } : {}),
    ...(total !== undefined ? { total } : {}),
    ...(min !== undefined ? { min } : {}),
    ...(max !== undefined ? { max } : {}),
    series: seriesList,
    summaryText,
    asciiBars: buildAsciiBars(primaryPoints),
    svgPreview: buildSafeChartSvg(title ?? node.type, primaryPoints),
  };
}

export interface ExtractedCardHeader {
  readonly title: string;
  readonly subtitle?: string;
  readonly tone?: string;
}

export function extractCardHeader(
  root: ToneResolvedNode | null,
  options?: ToneChannelCompileOptions
): ExtractedCardHeader {
  if (options?.title) {
    return {
      title: options.title,
      ...(options.subtitle ? { subtitle: options.subtitle } : {}),
    };
  }
  if (!root) {
    return { title: "Tone UI Card" };
  }
  const directTitle =
    asOptionalString(root.props.title) ??
    asOptionalString(root.props.label) ??
    (root.type === "Text" ? asOptionalString(root.props.content) : undefined);
  const directSubtitle =
    asOptionalString(root.props.description) ??
    asOptionalString(root.props.subtitle) ??
    asOptionalString(root.props.message);
  const tone = asOptionalString(root.props.tone) ?? asOptionalString(root.props.riskLevel);
  if (directTitle) {
    return {
      title: directTitle,
      ...((options?.subtitle ?? directSubtitle)
        ? { subtitle: options?.subtitle ?? directSubtitle }
        : {}),
      ...(tone ? { tone } : {}),
    };
  }

  for (const child of root.children) {
    const childTitle =
      asOptionalString(child.props.title) ??
      (child.type === "Text" &&
      (child.props.variant === "heading" || child.props.as === "h2" || child.props.as === "h3")
        ? asOptionalString(child.props.content)
        : undefined);
    if (childTitle) {
      return {
        title: childTitle,
        ...((options?.subtitle ?? asOptionalString(child.props.description))
          ? { subtitle: options?.subtitle ?? asOptionalString(child.props.description) }
          : {}),
        ...(asOptionalString(child.props.tone) ? { tone: asOptionalString(child.props.tone) } : {}),
      };
    }
  }

  return {
    title: "Tone UI Card",
    ...(options?.subtitle ? { subtitle: options.subtitle } : {}),
  };
}

// ── Anti-LCD Universal Spec Walker ───────────────────────────────────────────

export interface ToneChannelWalkContext {
  readonly channel: ToneChannelId;
  readonly spec: ToneSpec;
  readonly state: Readonly<Record<string, unknown>>;
  readonly fieldErrors: Readonly<Record<string, string>>;
  readonly options: ToneChannelCompileOptions;
  readonly actions: Record<string, ToneChannelActionRecord>;
  readonly bindings: Record<string, ToneChannelBindingRecord>;
  readonly charts: ToneChannelChartSummary[];
  readonly warnings: ToneChannelWarning[];
  readonly fallbackLines: string[];

  getRawElement(elementKey: string): ToneSpecElement | undefined;
  getTrigger(elementKey: string, eventName: string): ActionTrigger | undefined;
  getActionRisk(actionName: string): ToneActionRisk;
  getFieldError(node: ToneResolvedNode): string | undefined;
  registerAction(
    node: ToneResolvedNode,
    eventName: string,
    extra?: {
      readonly label?: string;
      readonly fallbackTrigger?: ActionTrigger;
      readonly bindStatePath?: string;
    }
  ): ToneChannelActionRecord | undefined;
  registerControlBinding(
    node: ToneResolvedNode,
    propName: string,
    label?: string
  ): ToneChannelBindingRecord | undefined;
  registerChart(node: ToneResolvedNode): ToneChannelChartSummary;
  safeUrl(raw: unknown, node?: ToneResolvedNode): string | undefined;
  warn(warning: ToneChannelWarning): void;
  pushFallback(line: string): void;
}

export function sanitizeIdentifierSegment(raw: string): string {
  const cleaned = raw
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
  return cleaned || "node";
}

function collectFallbackText(node: ToneResolvedNode, lines: string[]): void {
  if (node.blocked) return;
  const p = node.props;
  switch (node.type) {
    case "Card":
    case "Dialog":
    case "Sheet":
    case "Drawer":
    case "ConfirmDialog":
    case "Form": {
      const title = asOptionalString(p.title);
      const desc = asOptionalString(p.description) ?? asOptionalString(p.message);
      if (title) lines.push(title);
      if (desc) lines.push(desc);
      break;
    }
    case "Text":
    case "Markdown": {
      const content =
        asOptionalString(p.content) ?? asOptionalString(p.markdown) ?? asOptionalString(p.text);
      if (content) lines.push(content);
      break;
    }
    case "Label": {
      const text = asOptionalString(p.text);
      if (text) lines.push(text);
      break;
    }
    case "Alert":
    case "Callout":
    case "Banner":
    case "StatusView": {
      const title = asOptionalString(p.title);
      const msg = asOptionalString(p.message) ?? asOptionalString(p.description);
      const combined = [title, msg].filter(Boolean).join(": ");
      if (combined) lines.push(combined);
      break;
    }
    case "Badge": {
      const label = asOptionalString(p.label);
      if (label) lines.push(`[${label}]`);
      break;
    }
    case "KpiCard": {
      const label = asOptionalString(p.label) ?? asOptionalString(p.title) ?? "KPI";
      const val = `${asString(p.prefix)}${asString(p.value)}${asString(p.suffix)}`;
      const delta = asOptionalString(p.delta);
      lines.push(`${label}: ${val}${delta ? ` (${delta})` : ""}`);
      break;
    }
    case "Button": {
      const label = asOptionalString(p.label);
      if (label) lines.push(`[Button: ${label}]`);
      break;
    }
    case "ApprovalCard": {
      const title = asOptionalString(p.title) ?? "Approval Required";
      lines.push(`[Approval] ${title}`);
      break;
    }
    default: {
      const title = asOptionalString(p.title) ?? asOptionalString(p.label);
      if (title) lines.push(title);
      break;
    }
  }
  for (const child of node.children) {
    collectFallbackText(child, lines);
  }
}

/**
 * Anti-LCD universal Spec tree walker.
 *
 * Evaluates `$state`, `$bindState`, `$template`, `$cond`, `$fn`, `$repeat`
 * (`$item`/`$index`), `visible`, `validate`, security prop scanning, and cycle/depth
 * budgets through `createToneRendererRuntime`, then hands the resolved tree and
 * shared side-effect registries (`actions`, `bindings`, `charts`, `warnings`)
 * to the platform-specific compiler function.
 */
function nextUniqueChannelId(base: string, used: Set<string>): string {
  if (!used.has(base)) {
    used.add(base);
    return base;
  }
  let idx = 2;
  while (used.has(`${base}_${idx}`)) idx += 1;
  const candidate = `${base}_${idx}`;
  used.add(candidate);
  return candidate;
}

export function walkToneSpecForChannel<TPayload>(
  channel: ToneChannelId,
  spec: ToneSpec,
  options: ToneChannelCompileOptions | undefined,
  compileTree: (root: ToneResolvedNode | null, ctx: ToneChannelWalkContext) => TPayload
): ToneChannelCompileResult<TPayload> {
  const opts = options ?? {};
  const catalog = opts.catalog ?? createDefaultChannelCatalog(spec, opts.actionRisks);
  const fnRegistry: ToneFunctionRegistry = opts.functions
    ? typeof (opts.functions as ToneFunctionRegistry).evaluate === "function"
      ? (opts.functions as ToneFunctionRegistry)
      : createToneFunctionRegistry(opts.functions as Record<string, never>)
    : createToneFunctionRegistry(catalog.functions);

  const runtime = createToneRendererRuntime({
    spec,
    catalog,
    initialState: opts.state,
    functions: opts.functions,
  });
  const snapshot = runtime.getSnapshot();

  const mergedFieldErrors: Record<string, string> = {
    ...snapshot.fieldErrors,
    ...opts.fieldErrors,
  };

  const actions: Record<string, ToneChannelActionRecord> = {};
  const bindings: Record<string, ToneChannelBindingRecord> = {};
  const charts: ToneChannelChartSummary[] = [];
  const warnings: ToneChannelWarning[] = [];
  const fallbackLines: string[] = [];

  const usedActionIds = new Set<string>();
  const usedBindingIds = new Set<string>();
  let chartSeq = 0;

  const nextUniqueId = nextUniqueChannelId;

  const getRawElement = (elementKey: string): ToneSpecElement | undefined =>
    spec && isPlainObject(spec.elements) && Object.hasOwn(spec.elements, elementKey)
      ? spec.elements[elementKey]
      : undefined;

  const getTrigger = (elementKey: string, eventName: string): ActionTrigger | undefined => {
    const raw = getRawElement(elementKey);
    if (!raw?.on || !Object.hasOwn(raw.on, eventName)) return undefined;
    return raw.on[eventName];
  };

  const getActionRisk = (actionName: string): ToneActionRisk =>
    inferChannelActionRisk(actionName, opts.catalog, opts.actionRisks);

  const getFieldError = (node: ToneResolvedNode): string | undefined => {
    if (Object.hasOwn(mergedFieldErrors, node.instanceKey)) {
      return mergedFieldErrors[node.instanceKey];
    }
    if (Object.hasOwn(mergedFieldErrors, node.elementKey)) {
      return mergedFieldErrors[node.elementKey];
    }
    for (const bindPath of Object.values(node.bindPaths)) {
      if (Object.hasOwn(mergedFieldErrors, bindPath)) {
        return mergedFieldErrors[bindPath];
      }
    }
    return node.validationError;
  };

  const registerAction: ToneChannelWalkContext["registerAction"] = (node, eventName, extra) => {
    const trigger = getTrigger(node.elementKey, eventName) ?? extra?.fallbackTrigger;
    const actionBindings = normalizeActionTrigger(trigger);
    if (actionBindings.length === 0 && !extra?.bindStatePath) {
      return undefined;
    }

    const repeatSuffix = node.repeatIndex !== undefined ? `_r${node.repeatIndex}` : "";
    const baseId = `act_${sanitizeIdentifierSegment(node.elementKey)}${repeatSuffix}_${sanitizeIdentifierSegment(eventName)}`;
    const actionId = nextUniqueId(baseId, usedActionIds);

    let highestRisk: ToneActionRisk = "read";
    const riskRank: Record<ToneActionRisk, number> = { read: 0, write: 1, destructive: 2 };
    for (const b of actionBindings) {
      const r = getActionRisk(b.action);
      if (riskRank[r] > riskRank[highestRisk]) {
        highestRisk = r;
      }
    }
    if (actionBindings.length === 0 && extra?.bindStatePath) {
      highestRisk = "write";
    }

    let resolvedParamsPreview: Record<string, unknown> | undefined;
    const firstBinding = actionBindings[0];
    if (firstBinding?.params) {
      try {
        const resolved = resolveDynamicValueWithContext(
          firstBinding.params,
          snapshot.state as Record<string, unknown>,
          { functions: fnRegistry }
        );
        if (isPlainObject(resolved)) {
          resolvedParamsPreview = resolved;
        }
      } catch {
        // Ignore preview resolution errors; runtime validates strictly on dispatch
      }
    }

    const effectiveTrigger: ActionTrigger =
      trigger ??
      (extra?.bindStatePath
        ? {
            action: "setState",
            params: { statePath: extra.bindStatePath, value: { $event: "/value" } },
          }
        : []);

    const record: ToneChannelActionRecord = {
      actionId,
      elementKey: node.elementKey,
      instanceKey: node.instanceKey,
      componentType: node.type,
      eventName,
      ...(extra?.label ? { label: extra.label } : {}),
      trigger: effectiveTrigger,
      bindings:
        actionBindings.length > 0
          ? actionBindings
          : extra?.bindStatePath
            ? [
                {
                  action: "setState",
                  params: { statePath: extra.bindStatePath, value: { $event: "/value" } },
                },
              ]
            : [],
      ...(resolvedParamsPreview ? { resolvedParamsPreview } : {}),
      risk: highestRisk,
      ...(node.formScopeKey ? { formScopeKey: node.formScopeKey } : {}),
      ...(extra?.bindStatePath ? { bindStatePath: extra.bindStatePath } : {}),
      ...(node.repeatKey !== undefined ? { repeatKey: node.repeatKey } : {}),
      ...(node.repeatIndex !== undefined ? { repeatIndex: node.repeatIndex } : {}),
    };

    actions[actionId] = record;
    return record;
  };

  const registerControlBinding: ToneChannelWalkContext["registerControlBinding"] = (
    node,
    propName,
    label
  ) => {
    const statePath = node.bindPaths[propName];
    if (!statePath) return undefined;
    const repeatSuffix = node.repeatIndex !== undefined ? `_r${node.repeatIndex}` : "";
    const baseId = `bind_${sanitizeIdentifierSegment(node.elementKey)}${repeatSuffix}_${sanitizeIdentifierSegment(propName)}`;
    const bindingId = nextUniqueId(baseId, usedBindingIds);
    const err = getFieldError(node);

    const record: ToneChannelBindingRecord = {
      bindingId,
      elementKey: node.elementKey,
      instanceKey: node.instanceKey,
      componentType: node.type,
      propName,
      statePath,
      value: node.props[propName],
      ...(label ? { label } : {}),
      ...(node.formScopeKey ? { formScopeKey: node.formScopeKey } : {}),
      ...(node.validateRule ? { validateRule: node.validateRule } : {}),
      ...(err ? { validationError: err } : {}),
    };
    bindings[bindingId] = record;
    return record;
  };

  const registerChart: ToneChannelWalkContext["registerChart"] = (node) => {
    chartSeq += 1;
    const chartId = `chart_${sanitizeIdentifierSegment(node.elementKey)}_${chartSeq}`;
    const summary = extractChartSummary(node, chartId);
    charts.push(summary);
    return summary;
  };

  const warn: ToneChannelWalkContext["warn"] = (warning) => {
    warnings.push(warning);
  };

  const safeUrl: ToneChannelWalkContext["safeUrl"] = (raw, node) =>
    sanitizeChannelUrl(raw, (rejected) => {
      warnings.push({
        code: "UNSAFE_URL_BLOCKED",
        message: `Blocked unsafe URL "${truncateText(rejected, 60)}" by isSafeCatalogUrl allowlist.`,
        ...(node ? { elementKey: node.elementKey, componentType: node.type } : {}),
      });
    });

  const pushFallback: ToneChannelWalkContext["pushFallback"] = (line) => {
    const trimmed = line.trim();
    if (trimmed.length > 0) fallbackLines.push(trimmed);
  };

  // Pre-scan blocked nodes & unknown components so warnings are always captured
  const inspectTree = (node: ToneResolvedNode | null): void => {
    if (!node) return;
    if (node.blocked) {
      const isUnsafeUrl = /unsafe url/i.test(node.blocked.message);
      warnings.push({
        code: isUnsafeUrl ? "UNSAFE_URL_BLOCKED" : "BLOCKED_NODE",
        message: node.blocked.message,
        elementKey: node.elementKey,
        componentType: node.type,
      });
      return;
    }
    if (!TONE_CHANNEL_COMPONENTS.has(node.type)) {
      warnings.push({
        code: "DEGRADED_COMPONENT",
        message: `Unknown component "${node.type}" degraded to structured text fallback.`,
        elementKey: node.elementKey,
        componentType: node.type,
        degradedTo: "text",
      });
    }
    for (const child of node.children) {
      inspectTree(child);
    }
  };
  inspectTree(snapshot.tree);

  const ctx: ToneChannelWalkContext = {
    channel,
    spec,
    state: snapshot.state,
    fieldErrors: mergedFieldErrors,
    options: opts,
    actions,
    bindings,
    charts,
    warnings,
    fallbackLines,
    getRawElement,
    getTrigger,
    getActionRisk,
    getFieldError,
    registerAction,
    registerControlBinding,
    registerChart,
    safeUrl,
    warn,
    pushFallback,
  };

  const payload = compileTree(snapshot.tree, ctx);

  // Ensure every $bindState control in the resolved tree is represented in `bindings`
  const ensureBindingsRecorded = (node: ToneResolvedNode | null): void => {
    if (!node || node.blocked) return;
    for (const [propName, statePath] of Object.entries(node.bindPaths)) {
      const already = Object.values(bindings).some(
        (b) =>
          b.instanceKey === node.instanceKey && b.propName === propName && b.statePath === statePath
      );
      if (!already) {
        registerControlBinding(node, propName, asOptionalString(node.props.label));
      }
    }
    for (const child of node.children) {
      ensureBindingsRecorded(child);
    }
  };
  ensureBindingsRecorded(snapshot.tree);

  if (fallbackLines.length === 0 && snapshot.tree) {
    collectFallbackText(snapshot.tree, fallbackLines);
  }

  runtime.dispose();

  return {
    channel,
    payload,
    actions,
    bindings,
    charts,
    warnings,
    state: snapshot.state,
    fieldErrors: mergedFieldErrors,
    violations: snapshot.violations,
    fallbackText: fallbackLines.join("\n").trim() || "Tone UI Card",
  };
}

// ── In-Memory Message Store ──────────────────────────────────────────────────

function cloneRecord<T>(value: T): T {
  return sanitizePlainValue(value) as T;
}

export function createMemoryChannelStore(): ToneChannelMessageStore {
  const map = new Map<string, ToneChannelStoredMessage>();
  return {
    get(messageId: string): ToneChannelStoredMessage | undefined {
      const hit = map.get(messageId);
      return hit ? cloneRecord(hit) : undefined;
    },
    set(record: ToneChannelStoredMessage): void {
      map.set(record.messageId, cloneRecord(record));
    },
    delete(messageId: string): boolean {
      return map.delete(messageId);
    },
    has(messageId: string): boolean {
      return map.has(messageId);
    },
    list(): readonly ToneChannelStoredMessage[] {
      return Array.from(map.values()).map((r) => cloneRecord(r));
    },
    clear(): void {
      map.clear();
    },
  };
}

// ── Normalized 3-Primitive Zero-LLM In-Place Interaction Engine ──────────────

function findBindingMatch(
  bindings: Readonly<Record<string, ToneChannelBindingRecord>>,
  key: string
): ToneChannelBindingRecord | undefined {
  if (Object.hasOwn(bindings, key)) return bindings[key];
  for (const record of Object.values(bindings)) {
    if (record.elementKey === key || record.instanceKey === key || record.statePath === key) {
      return record;
    }
  }
  return undefined;
}

/**
 * Creates a stateful, zero-LLM in-place card interaction engine for any
 * `ToneChannelCompiler` (Feishu, DingTalk, WeCom, Slack, Discord, Teams,
 * Telegram, or Email).
 *
 * Accepts normalized 3-primitive events `{ actionId?, value?, patch? }`
 * (plus batch `values` and explicit `approval` decisions), re-runs state
 * updates, declarative form validation, and fail-closed `destructive` approval
 * interception through `createToneRendererRuntime`, persists `{ spec, state }`,
 * and recompiles the latest native platform payload with `llmCalls: 0`.
 */
export function createToneChannelEngine<
  TPayload,
  TOptions extends ToneChannelCompileOptions = ToneChannelCompileOptions,
>(options: ToneChannelEngineOptions<TPayload, TOptions>): ToneChannelEngine<TPayload> {
  const { compiler } = options;
  const store = options.store ?? createMemoryChannelStore();
  const now = options.now ?? (() => Date.now());

  const mergeCompileOptions = (
    messageId: string,
    state: Readonly<Record<string, unknown>>,
    fieldErrors?: Readonly<Record<string, string>>
  ): TOptions =>
    ({
      ...options.compileOptions,
      ...(options.catalog ? { catalog: options.catalog } : {}),
      ...(options.actionRisks ? { actionRisks: options.actionRisks } : {}),
      ...(options.functions ? { functions: options.functions } : {}),
      messageId,
      state,
      ...(fieldErrors ? { fieldErrors } : {}),
    }) as TOptions;

  const publish = async (
    messageId: string,
    spec: ToneSpec,
    initialState?: Readonly<Record<string, unknown>>
  ): Promise<ToneChannelPublishResult<TPayload>> => {
    const compiled = compiler.compile(spec, mergeCompileOptions(messageId, initialState ?? {}));
    const ts = now();
    const record: ToneChannelStoredMessage = {
      messageId,
      channel: compiler.id,
      version: 1,
      spec: cloneRecord(spec),
      state: cloneRecord(compiled.state),
      actions: cloneRecord(compiled.actions),
      bindings: cloneRecord(compiled.bindings),
      fieldErrors: cloneRecord(compiled.fieldErrors),
      createdAt: ts,
      updatedAt: ts,
    };
    await store.set(record);
    return {
      messageId,
      channel: compiler.id,
      version: 1,
      compiled,
      state: compiled.state,
      llmCalls: 0,
    };
  };

  const recompile = async (
    messageId: string
  ): Promise<ToneChannelPublishResult<TPayload> | undefined> => {
    const record = await store.get(messageId);
    if (!record) return undefined;
    const compiled = compiler.compile(
      record.spec,
      mergeCompileOptions(messageId, record.state, record.fieldErrors)
    );
    return {
      messageId,
      channel: compiler.id,
      version: record.version,
      compiled,
      state: compiled.state,
      llmCalls: 0,
    };
  };

  const handleInteraction = async (
    event: ToneChannelInteractionEvent
  ): Promise<ToneChannelInteractionResult<TPayload>> => {
    const record = await store.get(event.messageId);
    if (!record) {
      throw new Error(`No stored Tone channel message found for messageId "${event.messageId}".`);
    }

    const effectiveCatalog =
      options.catalog ?? createDefaultChannelCatalog(record.spec, options.actionRisks);

    const violations: ToneValidationViolation[] = [];
    const executedActions: ToneChannelExecutedAction[] = [];
    let capturedApprovalRequest: ToneApprovalRequest | undefined;
    let nextPendingApproval: ToneChannelPendingApproval | undefined = record.pendingApproval;
    let approvalRejected = false;
    let approvalRequiredBlocked = false;
    let validationFailed = false;
    let interactionError: string | undefined;

    // Collect every action name so we can delegate both built-in state actions and custom handlers cleanly
    const specActionNames = new Set<string>(collectActionNamesFromSpec(record.spec));
    if (options.actionHandlers) {
      for (const k of Object.keys(options.actionHandlers)) specActionNames.add(k);
    }
    for (const act of Object.values(record.actions)) {
      for (const b of act.bindings) specActionNames.add(b.action);
    }

    const initialStateSnapshot = cloneRecord(record.spec.state ?? {}) as Record<string, unknown>;
    let activeActionId = event.actionId;

    const wrappedHandlers: Record<string, ToneActionHandler> = {};
    for (const actionName of specActionNames) {
      if (isForbiddenObjectKey(actionName)) continue;
      const customHandler = options.actionHandlers?.[actionName];
      wrappedHandlers[actionName] = async (params, context: ToneActionContext) => {
        const risk = inferChannelActionRisk(actionName, options.catalog, options.actionRisks);
        if (customHandler) {
          await customHandler(params, context);
        } else if (actionName === "setState") {
          const statePath = params.statePath;
          if (typeof statePath === "string") {
            context.setState(statePath, params.value);
          }
        } else if (actionName === "toggleState") {
          const statePath = params.statePath;
          if (typeof statePath === "string") {
            context.setState(statePath, !context.getState(statePath));
          }
        } else if (actionName === "resetState") {
          const statePath = params.statePath;
          if (typeof statePath === "string") {
            const resetVal =
              params.value !== undefined
                ? params.value
                : getByPointer(initialStateSnapshot, statePath);
            context.setState(statePath, resetVal);
          } else {
            for (const [k, v] of Object.entries(initialStateSnapshot)) {
              if (!isForbiddenObjectKey(k)) {
                context.setState(`/${k}`, v);
              }
            }
          }
        }

        if (options.onAction) {
          await options.onAction(
            {
              messageId: event.messageId,
              channel: compiler.id,
              ...(activeActionId ? { actionId: activeActionId } : {}),
              action: actionName,
              risk,
              params,
              ...(event.actor ? { actor: event.actor } : {}),
            },
            context
          );
        }

        executedActions.push({
          ...(activeActionId ? { actionId: activeActionId } : {}),
          action: actionName,
          risk,
          params,
        });
      };
    }

    // Fail-closed destructive approval gate
    const effectiveApprovalHandler = async (req: ToneApprovalRequest) => {
      capturedApprovalRequest = req;

      // Explicit rejection from caller event
      if (event.approval && !event.approval.approved) {
        approvalRejected = true;
        nextPendingApproval = undefined;
        return {
          approved: false,
          reason: event.approval.reason ?? "Rejected by user.",
        };
      }

      // If caller configured a programmatic approval handler, always invoke it
      if (options.onApprovalRequired) {
        const decision = await options.onApprovalRequired(req);
        const approved = typeof decision === "boolean" ? decision : decision.approved;
        const reason =
          typeof decision === "object" && decision !== null ? decision.reason : undefined;
        if (!approved) {
          approvalRejected = true;
          nextPendingApproval = {
            token: `apr_${sanitizeIdentifierSegment(event.messageId)}_${now()}`,
            actionId: activeActionId ?? req.action,
            action: req.action,
            risk: req.risk,
            params: req.params,
            description: req.description,
            ...(req.elementKey ? { elementKey: req.elementKey } : {}),
            requestedAt: now(),
          };
        } else {
          nextPendingApproval = undefined;
        }
        return { approved, ...(reason ? { reason } : {}) };
      }

      // Without custom onApprovalRequired: allow ONLY when caller explicitly confirms a pending approval
      if (
        event.approval?.approved === true &&
        record.pendingApproval &&
        (!event.approval.token || event.approval.token === record.pendingApproval.token)
      ) {
        nextPendingApproval = undefined;
        return { approved: true };
      }

      // Otherwise fail-closed and emit pendingApproval token for 2-step confirmation
      approvalRequiredBlocked = true;
      nextPendingApproval = {
        token: `apr_${sanitizeIdentifierSegment(event.messageId)}_${now()}`,
        actionId: activeActionId ?? req.action,
        action: req.action,
        risk: req.risk,
        params: req.params,
        description: req.description,
        ...(req.elementKey ? { elementKey: req.elementKey } : {}),
        requestedAt: now(),
      };
      return {
        approved: false,
        reason: `Destructive action "${req.action}" requires explicit human approval.`,
      };
    };

    const runtime = createToneRendererRuntime({
      spec: record.spec,
      catalog: effectiveCatalog,
      initialState: record.state,
      actionHandlers: wrappedHandlers,
      functions: options.functions,
      onApprovalRequired: effectiveApprovalHandler,
      onValidationError: (violation) => {
        violations.push(violation);
        if (violation.code === "FORM_VALIDATION_FAILED") {
          validationFailed = true;
        }
      },
      now,
    });

    // Hydrate tree & discovered form validation fields before mutations
    runtime.getSnapshot();

    try {
      // ── Primitive 3: Direct RFC 6902 Spec Patch or State Map Patch ──
      if (event.patch !== undefined) {
        if (Array.isArray(event.patch)) {
          const patches = event.patch.filter((item): item is ToneSpecPatch =>
            isToneSpecPatch(item)
          );
          if (patches.length !== event.patch.length) {
            throw new Error("Invalid RFC 6902 patch item in interaction event.");
          }
          runtime.applyPatches(patches);
        } else if (isToneSpecPatch(event.patch)) {
          runtime.applyPatch(event.patch);
        } else if (isPlainObject(event.patch)) {
          for (const [key, val] of Object.entries(event.patch)) {
            if (isForbiddenObjectKey(key)) {
              throw new Error(`Forbidden patch key "${key}" blocked.`);
            }
            const pointer = key.startsWith("/") ? key : `/${key}`;
            parseJsonPointer(pointer);
            runtime.setState(pointer, sanitizePlainValue(val));
          }
        }
      }

      // ── Primitive 2: Bound Control Value(s) Update ──
      if (event.values && isPlainObject(event.values)) {
        for (const [key, rawVal] of Object.entries(event.values)) {
          if (isForbiddenObjectKey(key)) continue;
          const safeVal = sanitizePlainValue(rawVal);
          const bindingMatch = findBindingMatch(record.bindings, key);
          if (bindingMatch) {
            runtime.setState(bindingMatch.statePath, safeVal);
          } else if (key.startsWith("/")) {
            parseJsonPointer(key);
            runtime.setState(key, safeVal);
          }
        }
      }

      if (event.statePath !== undefined && event.value !== undefined) {
        parseJsonPointer(event.statePath);
        runtime.setState(event.statePath, sanitizePlainValue(event.value));
      } else if (event.bindingId !== undefined && event.value !== undefined) {
        const bindingMatch = findBindingMatch(record.bindings, event.bindingId);
        if (bindingMatch) {
          runtime.setState(bindingMatch.statePath, sanitizePlainValue(event.value));
        } else {
          throw new Error(`Unknown bindingId "${event.bindingId}".`);
        }
      }

      // ── Primitive 1: Action Dispatch (including pending approval resume) ──
      const resolvedActionId =
        event.actionId ??
        (event.approval && record.pendingApproval ? record.pendingApproval.actionId : undefined);
      activeActionId = resolvedActionId;

      if (resolvedActionId) {
        const actionRecord = Object.hasOwn(record.actions, resolvedActionId)
          ? record.actions[resolvedActionId]
          : undefined;
        if (!actionRecord) {
          throw new Error(`Unknown channel actionId "${resolvedActionId}".`);
        }

        // If the action is tied to a bound control (Select / Switch / Input / Tabs / SegmentedControl),
        // update its bound state before running any on.change bindings
        if (actionRecord.bindStatePath && event.value !== undefined) {
          runtime.setState(actionRecord.bindStatePath, sanitizePlainValue(event.value));
        }

        const eventPayload: Record<string, unknown> = {
          ...(event.value !== undefined ? { value: sanitizePlainValue(event.value) } : {}),
          ...(event.values ? { values: sanitizePlainValue(event.values) } : {}),
          ...(event.actor ? { actor: sanitizePlainValue(event.actor) } : {}),
        };

        for (const binding of actionRecord.bindings) {
          // Avoid double-setting when synthetic setState action already wrote bindStatePath
          if (
            actionRecord.bindStatePath &&
            binding.action === "setState" &&
            binding.params?.statePath === actionRecord.bindStatePath &&
            deepEqual(runtime.getState(actionRecord.bindStatePath), event.value)
          ) {
            continue;
          }
          await runtime.dispatchAction(binding, eventPayload, {
            elementKey: actionRecord.elementKey,
            instanceKey: actionRecord.instanceKey,
            eventName: actionRecord.eventName,
            formScopeKey: actionRecord.formScopeKey,
          });
        }
      }
    } catch (err) {
      interactionError = err instanceof Error ? err.message : "Channel interaction failed.";
    }

    const finalSnapshot = runtime.getSnapshot();
    const compiled = compiler.compile(
      finalSnapshot.spec,
      mergeCompileOptions(event.messageId, finalSnapshot.state, finalSnapshot.fieldErrors)
    );
    runtime.dispose();

    let status: ToneChannelInteractionStatus = "updated";
    if (interactionError) {
      status = "error";
    } else if (approvalRequiredBlocked) {
      status = "approval_required";
    } else if (approvalRejected) {
      status = "rejected";
    } else if (validationFailed) {
      status = "validation_failed";
    }

    const nextVersion = record.version + 1;
    const nextRecord: ToneChannelStoredMessage = {
      messageId: event.messageId,
      channel: compiler.id,
      version: nextVersion,
      spec: cloneRecord(finalSnapshot.spec),
      state: cloneRecord(finalSnapshot.state),
      actions: cloneRecord(compiled.actions),
      bindings: cloneRecord(compiled.bindings),
      fieldErrors: cloneRecord(finalSnapshot.fieldErrors),
      ...(nextPendingApproval ? { pendingApproval: nextPendingApproval } : {}),
      createdAt: record.createdAt,
      updatedAt: now(),
    };
    await store.set(nextRecord);

    return {
      messageId: event.messageId,
      channel: compiler.id,
      version: nextVersion,
      status,
      compiled,
      spec: finalSnapshot.spec,
      state: finalSnapshot.state,
      fieldErrors: finalSnapshot.fieldErrors,
      violations,
      executedActions,
      ...(nextPendingApproval ? { pendingApproval: nextPendingApproval } : {}),
      ...(capturedApprovalRequest ? { approvalRequest: capturedApprovalRequest } : {}),
      ...(interactionError ? { error: interactionError } : {}),
      llmCalls: 0,
    };
  };

  return {
    channel: compiler.id,
    store,
    publish,
    handleInteraction,
    recompile,
    getRecord: async (messageId: string) => store.get(messageId),
  };
}

// ── Shared Streaming Debouncer (Slack Tier 3 / Discord Rate-Limit Shield) ────

export function createChannelStreamDebouncer<TInput>(
  options: ToneChannelDebouncerOptions<TInput>
): ToneChannelStreamDebouncer<TInput> {
  const intervalMs = Math.max(0, options.intervalMs);
  const maxWaitMs = options.maxWaitMs ?? intervalMs * 3;
  const setTimer = options.setTimer ?? ((fn, ms) => setTimeout(fn, ms));
  const clearTimer = options.clearTimer ?? ((id) => clearTimeout(id));
  const now = options.now ?? (() => Date.now());

  let timerId: ReturnType<typeof setTimeout> | null = null;
  let hasLatest = false;
  let latestValue: TInput | undefined;
  let firstQueuedAt: number | null = null;
  let flushCount = 0;

  const runFlush = async (): Promise<void> => {
    if (timerId !== null) {
      clearTimer(timerId);
      timerId = null;
    }
    if (!hasLatest) return;
    const valueToFlush = latestValue as TInput;
    hasLatest = false;
    latestValue = undefined;
    firstQueuedAt = null;
    flushCount += 1;
    await options.onFlush(valueToFlush, flushCount);
  };

  const push = (value: TInput): void => {
    latestValue = value;
    hasLatest = true;
    const current = now();
    if (firstQueuedAt === null) {
      firstQueuedAt = current;
    }

    const elapsed = current - firstQueuedAt;
    if (maxWaitMs > 0 && elapsed >= maxWaitMs) {
      void runFlush();
      return;
    }

    if (timerId !== null) {
      clearTimer(timerId);
    }
    const remainingMax = maxWaitMs > 0 ? Math.max(0, maxWaitMs - elapsed) : intervalMs;
    const delay = Math.min(intervalMs, remainingMax);
    timerId = setTimer(() => {
      void runFlush();
    }, delay);
  };

  const cancel = (): void => {
    if (timerId !== null) {
      clearTimer(timerId);
      timerId = null;
    }
    hasLatest = false;
    latestValue = undefined;
    firstQueuedAt = null;
  };

  return {
    push,
    flush: runFlush,
    cancel,
    get pending() {
      return hasLatest;
    },
    get flushCount() {
      return flushCount;
    },
  };
}

// ── Shared Channel Prompt Builder Helper ─────────────────────────────────────

export function buildChannelPrompt(
  spec: {
    readonly channel: ToneChannelId;
    readonly title: string;
    readonly nativePrimitives: readonly string[];
    readonly constraints: readonly string[];
    readonly recommendedComponents: readonly string[];
  },
  options?: ToneChannelPromptOptions
): string {
  const locale = options?.locale ?? "en";
  const groupFilter =
    options?.includeGroups && options.includeGroups.length > 0
      ? new Set(options.includeGroups)
      : null;

  const filteredComponents = groupFilter
    ? spec.recommendedComponents.filter((name) => {
        const cat = TONE_CHANNEL_COMPONENT_CATEGORIES[name];
        return cat ? groupFilter.has(cat) : true;
      })
    : spec.recommendedComponents;

  const extraRules = options?.extraRules ?? [];

  if (locale === "zh") {
    return [
      `# Tone GenUI — ${spec.title} (${spec.channel}) 精简生成契约`,
      "仅输出标准扁平 ToneSpec JSON (`{ root, elements, state }`) 或 RFC 6902 JSONL Patch，编译器将自动转为平台原生高保真结构。",
      `## 原生高保真能力: ${spec.nativePrimitives.join(", ")}`,
      `## 推荐组件子集: ${filteredComponents.join(", ")}`,
      "## 平台边界与安全红线:",
      ...spec.constraints.map((c) => `- ${c}`),
      "- 严禁输出原始 HTML 标签、`dangerouslySetInnerHTML`、`on*` 内联事件或 `javascript:`/`data:` URL。",
      "- 不可逆危险操作必须绑定 `risk: destructive` 动作以触发人工审批门禁。",
      ...extraRules.map((r) => `- ${r}`),
    ].join("\n");
  }

  return [
    `# Tone GenUI — ${spec.title} (${spec.channel}) Channel Prompt`,
    "Emit ONLY a flat ToneSpec JSON (`{ root, elements, state }`) or RFC 6902 JSONL patches; the channel compiler lowers it directly into native platform primitives.",
    `## Native High-Fidelity Primitives: ${spec.nativePrimitives.join(", ")}`,
    `## Recommended Components: ${filteredComponents.join(", ")}`,
    "## Platform Limits & Security Guardrails:",
    ...spec.constraints.map((c) => `- ${c}`),
    "- Never emit raw HTML tags, `dangerouslySetInnerHTML`, inline `on*` handlers, or `javascript:`/`data:` URLs.",
    "- Mark irreversible mutations with `risk: destructive` actions so the approval gate intercepts fail-closed.",
    ...extraRules.map((r) => `- ${r}`),
  ].join("\n");
}
