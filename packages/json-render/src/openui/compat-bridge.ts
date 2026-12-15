/**
 * Layer 2 — Zero-prompt-change OpenUI compatibility mapping & AST-to-ToneSpec bridge.
 *
 * Maps 55+ built-in OpenUI component names and props losslessly onto Tone UI's
 * 58-component catalog and flattens arbitrary OpenUI `ParseResult` / `ElementNode`
 * trees into hardened `ToneSpec` documents (unlocking W3C WebMCP, 8 IM/Email
 * channels, and Swift/Kotlin/MiniProgram native renderers).
 */

import {
  FORBIDDEN_OBJECT_KEYS,
  FORBIDDEN_PROP_KEYS,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  escapePointerSegment,
  isPlainObject,
  isSafeCatalogUrl,
  parseJsonPointer,
  type ActionBinding,
  type ActionTrigger,
  type FieldValidationRule,
  type ToneSpec,
  type ToneSpecElement,
} from "../core/index.ts";
import {
  isOpenUIElementNode,
  type OpenUIElementNode,
  type OpenUIParseResult,
  type OpenUISecurityBlockEvent,
} from "./types.ts";

// ── Component Compatibility Mapping Registry ─────────────────────────────────

export interface OpenUIComponentCompatEntry {
  /** Target Tone UI canonical component name (from the 58-component catalog). */
  readonly targetType: string;
  /** Human-readable mapping rationale. */
  readonly description: string;
  /** Optional pure prop normalizer for direct 1:1 conversions. */
  readonly mapProps?: (rawProps: Record<string, unknown>) => Record<string, unknown>;
}

const INLINE_EVENT_PROP_RE = /^on[A-Z]/;

const URL_PROP_KEYS: ReadonlySet<string> = new Set([
  "href",
  "src",
  "url",
  "to",
  "formAction",
  "bgImageSrc",
  "avatarSrc",
  "imageUrl",
  "link",
]);

function normalizeTone(
  raw: unknown
): "neutral" | "info" | "success" | "warning" | "destructive" | "ai" {
  if (typeof raw !== "string") return "neutral";
  const lower = raw.trim().toLowerCase();
  if (lower === "error" || lower === "danger" || lower === "destructive" || lower === "critical") {
    return "destructive";
  }
  if (lower === "warn" || lower === "warning" || lower === "caution") return "warning";
  if (lower === "success" || lower === "ok" || lower === "positive") return "success";
  if (lower === "info" || lower === "informational" || lower === "blue") return "info";
  if (lower === "ai" || lower === "purple") return "ai";
  return "neutral";
}

function normalizeBadgeTone(
  raw: unknown
): "neutral" | "accent" | "info" | "success" | "warning" | "destructive" | "ai" {
  if (typeof raw === "string" && raw.trim().toLowerCase() === "accent") return "accent";
  return normalizeTone(raw);
}

function normalizeButtonVariant(
  raw: unknown
): "primary" | "secondary" | "ghost" | "destructive" | "link" | "accent" {
  if (typeof raw !== "string") return "primary";
  const lower = raw.trim().toLowerCase();
  if (lower === "default" || lower === "primary" || lower === "solid") return "primary";
  if (lower === "secondary" || lower === "outline" || lower === "bordered" || lower === "subtle") {
    return "secondary";
  }
  if (lower === "ghost" || lower === "tertiary" || lower === "plain") return "ghost";
  if (lower === "destructive" || lower === "danger" || lower === "error") return "destructive";
  if (lower === "link") return "link";
  if (lower === "accent") return "accent";
  return "primary";
}

function normalizeButtonSize(raw: unknown): "xs" | "sm" | "md" | "lg" | undefined {
  if (typeof raw !== "string") return undefined;
  const lower = raw.trim().toLowerCase();
  if (lower === "xs" || lower === "x-small") return "xs";
  if (lower === "sm" || lower === "small") return "sm";
  if (lower === "md" || lower === "medium" || lower === "default") return "md";
  if (lower === "lg" || lower === "large") return "lg";
  return undefined;
}

function normalizeStackDirection(raw: unknown): "horizontal" | "vertical" {
  if (typeof raw !== "string") return "vertical";
  const lower = raw.trim().toLowerCase();
  if (lower === "row" || lower === "horizontal") return "horizontal";
  return "vertical";
}

function normalizeStackGap(raw: unknown): "xs" | "sm" | "md" | "lg" | undefined {
  if (typeof raw !== "string") return undefined;
  const lower = raw.trim().toLowerCase();
  if (lower === "xs" || lower === "2xs" || lower === "none") return "xs";
  if (lower === "s" || lower === "sm" || lower === "small") return "sm";
  if (lower === "m" || lower === "md" || lower === "medium" || lower === "default") return "md";
  if (lower === "l" || lower === "lg" || lower === "xl" || lower === "large") return "lg";
  return undefined;
}

function normalizeStackAlign(raw: unknown): "start" | "center" | "end" | "stretch" | undefined {
  if (typeof raw !== "string") return undefined;
  const lower = raw.trim().toLowerCase();
  if (lower === "start" || lower === "flex-start" || lower === "left") return "start";
  if (lower === "center") return "center";
  if (lower === "end" || lower === "flex-end" || lower === "right") return "end";
  if (lower === "stretch") return "stretch";
  return undefined;
}

function normalizeStackJustify(raw: unknown): "start" | "between" | "end" | undefined {
  if (typeof raw !== "string") return undefined;
  const lower = raw.trim().toLowerCase();
  if (lower === "start" || lower === "flex-start") return "start";
  if (lower === "between" || lower === "space-between" || lower === "around") return "between";
  if (lower === "end" || lower === "flex-end") return "end";
  return undefined;
}

function normalizeTextVariant(size: unknown): {
  readonly variant: "body" | "caption" | "heading" | "muted" | "mono";
  readonly as?: "p" | "span" | "h2" | "h3";
} {
  if (typeof size !== "string") return { variant: "body" };
  const lower = size.trim().toLowerCase();
  if (lower === "large-heavy" || lower === "xlarge" || lower === "h1" || lower === "h2") {
    return { variant: "heading", as: "h2" };
  }
  if (lower === "large" || lower === "default-heavy" || lower === "h3" || lower === "h4") {
    return { variant: "heading", as: "h3" };
  }
  if (lower === "small" || lower === "caption" || lower === "xs") {
    return { variant: "caption" };
  }
  if (lower === "muted" || lower === "subtle" || lower === "secondary") {
    return { variant: "muted" };
  }
  if (lower === "mono" || lower === "code") {
    return { variant: "mono" };
  }
  return { variant: "body" };
}

function asString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return fallback;
}

function asOptionalString(value: unknown): string | undefined {
  if (typeof value === "string" && value.length > 0) return value;
  if (typeof value === "number") return String(value);
  return undefined;
}

function asOptionalNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return undefined;
}

function asOptionalBoolean(value: unknown): boolean | undefined {
  return typeof value === "boolean" ? value : undefined;
}

function slugifyColumnKey(label: string, idx: number): string {
  const slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!slug || FORBIDDEN_OBJECT_KEYS.has(slug)) return `col_${idx}`;
  return slug;
}

/**
 * Normalizes OpenUI 2D chart payloads (both column-oriented `{ labels, series: [Series(category, values)] }`
 * and row-oriented `{ data, series }`) into Tone UI's inline array `{ data, series }` shape.
 */
function normalize2DChartProps(
  rawProps: Record<string, unknown>,
  extra?: Record<string, unknown>
): Record<string, unknown> {
  const out: Record<string, unknown> = { ...extra };
  const xLabel = asOptionalString(rawProps.xLabel);
  const yLabel = asOptionalString(rawProps.yLabel);
  const height = asOptionalNumber(rawProps.height);
  if (xLabel) out.xLabel = xLabel;
  if (yLabel) out.yLabel = yLabel;
  if (height !== undefined && height > 0) out.height = height;

  if (Array.isArray(rawProps.data)) {
    out.data = rawProps.data;
    if (Array.isArray(rawProps.series)) out.series = rawProps.series;
    return out;
  }

  const labels = Array.isArray(rawProps.labels) ? rawProps.labels.map((l) => asString(l)) : [];
  const rawSeries = Array.isArray(rawProps.series) ? rawProps.series : [];

  const seriesMeta: Array<{ key: string; label: string; values: number[] }> = [];
  for (let i = 0; i < rawSeries.length; i += 1) {
    const entry = rawSeries[i];
    const propsObj = isOpenUIElementNode(entry) ? entry.props : isPlainObject(entry) ? entry : null;
    if (!propsObj) continue;
    const label = asString(propsObj.category ?? propsObj.name ?? propsObj.label, `Series ${i + 1}`);
    const key = slugifyColumnKey(label, i);
    const values = Array.isArray(propsObj.values)
      ? propsObj.values.map((v) => asOptionalNumber(v) ?? 0)
      : [];
    seriesMeta.push({ key, label, values });
  }

  const maxLen = Math.max(labels.length, ...seriesMeta.map((s) => s.values.length), 0);
  const dataRows: Record<string, unknown>[] = [];
  for (let i = 0; i < maxLen; i += 1) {
    const row: Record<string, unknown> = {
      label: labels[i] ?? String(i + 1),
    };
    for (const s of seriesMeta) {
      row[s.key] = s.values[i] ?? 0;
    }
    if (seriesMeta.length === 1) {
      row.value = seriesMeta[0]!.values[i] ?? 0;
    }
    dataRows.push(row);
  }

  out.data = dataRows;
  if (seriesMeta.length > 0) {
    out.series = seriesMeta.map((s) => ({ key: s.key, label: s.label }));
  }
  return out;
}

/**
 * Normalizes OpenUI 1D Pie/Donut chart payloads (`{ labels, values }`, `{ slices: [Slice] }`, or `{ data }`).
 */
function normalizePieChartProps(rawProps: Record<string, unknown>): Record<string, unknown> {
  const data: Array<{ label: string; value: number }> = [];

  if (Array.isArray(rawProps.data)) {
    for (const entry of rawProps.data) {
      if (!isPlainObject(entry)) continue;
      data.push({
        label: asString(entry.label ?? entry.category ?? entry.name, "Item"),
        value: asOptionalNumber(entry.value) ?? 0,
      });
    }
  } else if (Array.isArray(rawProps.slices)) {
    for (const slice of rawProps.slices) {
      const propsObj = isOpenUIElementNode(slice)
        ? slice.props
        : isPlainObject(slice)
          ? slice
          : null;
      if (!propsObj) continue;
      data.push({
        label: asString(propsObj.category ?? propsObj.label ?? propsObj.name, "Slice"),
        value: asOptionalNumber(propsObj.value) ?? 0,
      });
    }
  } else if (Array.isArray(rawProps.labels) || Array.isArray(rawProps.values)) {
    const labels = Array.isArray(rawProps.labels) ? rawProps.labels : [];
    const values = Array.isArray(rawProps.values) ? rawProps.values : [];
    const count = Math.max(labels.length, values.length);
    for (let i = 0; i < count; i += 1) {
      data.push({
        label: asString(labels[i], `Slice ${i + 1}`),
        value: asOptionalNumber(values[i]) ?? 0,
      });
    }
  }

  const out: Record<string, unknown> = { data, showLegend: true };
  if (typeof rawProps.centerLabel === "string") out.centerLabel = rawProps.centerLabel;
  if (typeof rawProps.centerValue === "string" || typeof rawProps.centerValue === "number") {
    out.centerValue = rawProps.centerValue;
  }
  return out;
}

/**
 * Normalizes OpenUI column-oriented `Table([Col(label, data, type)])` and
 * row-oriented `Table(cols, rows)` into Tone UI `DataTable({ columns, rows })`.
 */
function normalizeTableProps(rawProps: Record<string, unknown>): Record<string, unknown> {
  const rawCols = Array.isArray(rawProps.columns) ? rawProps.columns : [];
  const columns: Array<{ key: string; label: string; type?: string }> = [];
  const colDataArrays: Array<readonly unknown[] | null> = [];

  for (let i = 0; i < rawCols.length; i += 1) {
    const col = rawCols[i];
    if (typeof col === "string") {
      columns.push({ key: slugifyColumnKey(col, i), label: col });
      colDataArrays.push(null);
      continue;
    }
    const propsObj = isOpenUIElementNode(col) ? col.props : isPlainObject(col) ? col : null;
    if (!propsObj) continue;
    const label = asString(propsObj.label ?? propsObj.header ?? propsObj.key, `Column ${i + 1}`);
    const key = asOptionalString(propsObj.key) ?? slugifyColumnKey(label, i);
    const colType = asOptionalString(propsObj.type);
    const normalizedType =
      colType === "number" || colType === "string" || colType === "date" || colType === "url"
        ? colType
        : colType === "action"
          ? "badge"
          : undefined;
    columns.push({
      key: FORBIDDEN_OBJECT_KEYS.has(key) ? `col_${i}` : key,
      label,
      ...(normalizedType ? { type: normalizedType } : {}),
    });
    colDataArrays.push(Array.isArray(propsObj.data) ? propsObj.data : null);
  }

  const rows: Record<string, unknown>[] = [];
  const hasColumnarData = colDataArrays.some((arr) => arr !== null && arr.length > 0);

  if (hasColumnarData) {
    const rowCount = Math.max(...colDataArrays.map((arr) => arr?.length ?? 0), 0);
    for (let r = 0; r < rowCount; r += 1) {
      const row: Record<string, unknown> = {};
      for (let c = 0; c < columns.length; c += 1) {
        const cell = colDataArrays[c]?.[r];
        row[columns[c]!.key] = extractPlainCellValue(cell);
      }
      rows.push(row);
    }
  } else if (Array.isArray(rawProps.rows)) {
    for (const rawRow of rawProps.rows) {
      if (Array.isArray(rawRow)) {
        const row: Record<string, unknown> = {};
        for (let c = 0; c < columns.length; c += 1) {
          row[columns[c]!.key] = extractPlainCellValue(rawRow[c]);
        }
        rows.push(row);
      } else if (isPlainObject(rawRow)) {
        const row: Record<string, unknown> = {};
        for (const k of Object.keys(rawRow)) {
          if (FORBIDDEN_OBJECT_KEYS.has(k)) continue;
          row[k] = extractPlainCellValue(rawRow[k]);
        }
        rows.push(row);
      }
    }
  } else if (Array.isArray(rawProps.data)) {
    // EditableTable style: data: [{ id, values: [...] }]
    for (const entry of rawProps.data) {
      if (!isPlainObject(entry)) continue;
      const row: Record<string, unknown> = {};
      if (typeof entry.id === "string" || typeof entry.id === "number") {
        row.id = entry.id;
      }
      if (Array.isArray(entry.values)) {
        for (let c = 0; c < columns.length; c += 1) {
          row[columns[c]!.key] = extractPlainCellValue(entry.values[c]);
        }
      } else {
        for (const k of Object.keys(entry)) {
          if (FORBIDDEN_OBJECT_KEYS.has(k)) continue;
          row[k] = extractPlainCellValue(entry[k]);
        }
      }
      rows.push(row);
    }
  }

  return {
    columns: columns.length > 0 ? columns : [{ key: "value", label: "Value" }],
    rows,
    ...(typeof rawProps.caption === "string" ? { caption: rawProps.caption } : {}),
  };
}

function extractPlainCellValue(cell: unknown): unknown {
  if (cell === null || cell === undefined) return "";
  if (typeof cell === "string" || typeof cell === "number" || typeof cell === "boolean") {
    return cell;
  }
  if (isOpenUIElementNode(cell)) {
    const p = cell.props;
    const text = p.text ?? p.label ?? p.title ?? p.value ?? p.content;
    return typeof text === "string" || typeof text === "number" ? text : cell.typeName;
  }
  return cell;
}

/**
 * Exhaustive zero-prompt-change compatibility table mapping 55+ built-in OpenUI
 * component names onto Tone UI's 58-component catalog.
 */
export const OPENUI_COMPONENT_COMPAT_MAP: Readonly<Record<string, OpenUIComponentCompatEntry>> = {
  // ── Content & Typography ─────────────────────────────────────────────────
  TextContent: {
    targetType: "Text",
    description: "OpenUI TextContent(text, size) → Tone Text(content, variant, as)",
    mapProps: (p) => {
      const { variant, as } = normalizeTextVariant(p.size);
      return {
        content: asString(p.text ?? p.content ?? p.value),
        variant,
        ...(as ? { as } : {}),
      };
    },
  },
  MarkDownRenderer: {
    targetType: "Markdown",
    description: "OpenUI MarkDownRenderer(textMarkdown) → Tone Markdown(content)",
    mapProps: (p) => ({
      content: asString(p.textMarkdown ?? p.markdown ?? p.content ?? p.text),
    }),
  },
  Header: {
    targetType: "Text",
    description: "OpenUI Header(title, subtitle?) → Tone Text heading (or Stack with subtitle)",
    mapProps: (p) => ({
      content: asString(p.title ?? p.heading ?? p.text),
      variant: "heading",
      as: "h2",
    }),
  },
  CardHeader: {
    targetType: "Stack",
    description:
      "OpenUI CardHeader(title, subtitle?) → merged into Card or Stack of heading + muted Text",
  },
  InlineHeader: {
    targetType: "Stack",
    description: "OpenUI InlineHeader(heading, description?) → Tone Stack of heading + muted Text",
  },
  Heading: {
    targetType: "Text",
    description: "OpenUI Heading(text, level) → Tone Text(content, variant='heading', as)",
    mapProps: (p) => {
      const level = asOptionalString(p.level)?.toLowerCase();
      return {
        content: asString(p.text ?? p.content ?? p.title),
        variant: "heading",
        as: level === "h3" || level === "h4" ? "h3" : "h2",
      };
    },
  },
  BoldText: {
    targetType: "Text",
    description: "OpenUI BoldText(value) → Tone Text(content, variant='heading')",
    mapProps: (p) => ({
      content: asString(p.value ?? p.text ?? p.content),
      variant: "heading",
    }),
  },
  InlineCode: {
    targetType: "Text",
    description: "OpenUI InlineCode(code) → Tone Text(content, variant='mono')",
    mapProps: (p) => ({
      content: asString(p.code ?? p.text ?? p.content),
      variant: "mono",
      as: "span",
    }),
  },
  Blockquote: {
    targetType: "Callout",
    description: "OpenUI Blockquote(quote, cite?) → Tone Callout(message, cite, tone='neutral')",
    mapProps: (p) => ({
      tone: "neutral",
      message: asString(p.quote ?? p.text ?? p.content),
      ...(asOptionalString(p.cite) ? { cite: asOptionalString(p.cite) } : {}),
    }),
  },

  // ── Layout & Containers ──────────────────────────────────────────────────
  Card: {
    targetType: "Card",
    description:
      "OpenUI Card(children, sources?) → Tone Card (merges leading CardHeader, extracts SourcesBar)",
  },
  Stack: {
    targetType: "Stack",
    description: "OpenUI Stack(children, direction, gap, align, justify, wrap) → Tone Stack",
    mapProps: (p) => {
      const gap = normalizeStackGap(p.gap);
      const align = normalizeStackAlign(p.align);
      const justify = normalizeStackJustify(p.justify);
      return {
        direction: normalizeStackDirection(p.direction),
        ...(gap ? { gap } : {}),
        ...(align ? { align } : {}),
        ...(justify ? { justify } : {}),
        ...(typeof p.wrap === "boolean" ? { wrap: p.wrap } : {}),
      };
    },
  },
  Row: {
    targetType: "Stack",
    description: "OpenUI Row(children) → Tone Stack(direction='horizontal')",
    mapProps: (p) => {
      const gap = normalizeStackGap(p.gap) ?? "sm";
      return {
        direction: "horizontal",
        gap,
        ...(typeof p.wrap === "boolean" ? { wrap: p.wrap } : {}),
      };
    },
  },
  Col: {
    targetType: "Stack",
    description:
      "OpenUI Col → DataTable column when inside Table; Tone Stack(direction='vertical') standalone",
    mapProps: (p) => ({
      direction: "vertical",
      ...(normalizeStackGap(p.gap) ? { gap: normalizeStackGap(p.gap) } : {}),
    }),
  },
  Carousel: {
    targetType: "Stack",
    description: "OpenUI Carousel(slides) → Tone Stack(direction='horizontal', wrap=true)",
  },
  Separator: {
    targetType: "Separator",
    description: "OpenUI Separator(orientation, decorative) → Tone Separator",
    mapProps: (p) => ({
      ...(p.orientation === "vertical" || p.orientation === "horizontal"
        ? { orientation: p.orientation }
        : {}),
      ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
      ...(typeof p.decorative === "boolean" ? { decorative: p.decorative } : {}),
    }),
  },
  Divider: {
    targetType: "Separator",
    description: "OpenUI Divider → Tone Separator",
    mapProps: (p) => ({
      ...(p.orientation === "vertical" || p.orientation === "horizontal"
        ? { orientation: p.orientation }
        : {}),
      ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
    }),
  },

  // ── Tables & Lists ───────────────────────────────────────────────────────
  Table: {
    targetType: "DataTable",
    description: "OpenUI Table(columns, rows?) → Tone DataTable(columns, rows)",
    mapProps: normalizeTableProps,
  },
  EditableTable: {
    targetType: "DataTable",
    description: "OpenUI EditableTable(name, columns, data) → Tone DataTable(columns, rows)",
    mapProps: normalizeTableProps,
  },
  EntityList: {
    targetType: "DataTable",
    description: "OpenUI EntityList(rows) → Tone DataTable(key/value columns)",
    mapProps: (p) => {
      const rawRows = Array.isArray(p.rows) ? p.rows : Array.isArray(p.items) ? p.items : [];
      const rows = rawRows
        .map((r) => (isOpenUIElementNode(r) ? r.props : isPlainObject(r) ? r : null))
        .filter((r): r is Record<string, unknown> => r !== null)
        .map((r) => ({
          label: extractPlainCellValue(r.left ?? r.label ?? r.key),
          value: extractPlainCellValue(r.right ?? r.value),
        }));
      return {
        columns: [
          { key: "label", label: "Field" },
          { key: "value", label: "Value" },
        ],
        rows,
      };
    },
  },
  ListBlock: {
    targetType: "Stack",
    description: "OpenUI ListBlock(items) → Tone Stack of structured item Cards",
  },
  ListItem: {
    targetType: "Card",
    description: "OpenUI ListItem(title, subtitle?) → Tone Card(variant='subtle')",
    mapProps: (p) => ({
      title: asString(p.title ?? p.label),
      ...(asOptionalString(p.subtitle ?? p.description)
        ? { description: asOptionalString(p.subtitle ?? p.description) }
        : {}),
      variant: "subtle",
    }),
  },
  Steps: {
    targetType: "Timeline",
    description: "OpenUI Steps(items) → Tone Timeline(items)",
    mapProps: (p) => {
      const rawItems = Array.isArray(p.items) ? p.items : [];
      const items = rawItems
        .map((it) => (isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null))
        .filter((it): it is Record<string, unknown> => it !== null)
        .map((it) => ({
          title: asString(it.title ?? it.label, "Step"),
          ...(asOptionalString(it.details ?? it.description)
            ? { description: asOptionalString(it.details ?? it.description) }
            : {}),
        }));
      return { items: items.length > 0 ? items : [{ title: "Step 1" }] };
    },
  },
  StepsItem: {
    targetType: "Timeline",
    description: "OpenUI StepsItem(title, details?) → Tone Timeline single entry",
    mapProps: (p) => ({
      items: [
        {
          title: asString(p.title ?? p.label, "Step"),
          ...(asOptionalString(p.details ?? p.description)
            ? { description: asOptionalString(p.details ?? p.description) }
            : {}),
        },
      ],
    }),
  },

  // ── Forms & Inputs ───────────────────────────────────────────────────────
  Form: {
    targetType: "Form",
    description: "OpenUI Form(name, buttons, fields) → Tone Form with flattened fields & actions",
  },
  FormControl: {
    targetType: "Stack",
    description:
      "OpenUI FormControl(label, input, hint?) → propagates label onto input or wraps with Tone Label",
  },
  Input: {
    targetType: "Input",
    description:
      "OpenUI Input(name, placeholder, type, rules, value) → Tone Input + safe validate rules",
    mapProps: (p) => {
      const allowedTypes = new Set(["text", "email", "number", "password", "search", "url"]);
      const rawType = asOptionalString(p.type);
      return {
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(p.value !== undefined ? { value: p.value } : {}),
        ...(asOptionalString(p.placeholder)
          ? { placeholder: asOptionalString(p.placeholder) }
          : {}),
        ...(rawType && allowedTypes.has(rawType) ? { type: rawType } : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
      };
    },
  },
  TextArea: {
    targetType: "Textarea",
    description: "OpenUI TextArea(name, placeholder, rows, rules, value) → Tone Textarea",
    mapProps: (p) => {
      const rows = asOptionalNumber(p.rows);
      return {
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(p.value !== undefined ? { value: p.value } : {}),
        ...(asOptionalString(p.placeholder)
          ? { placeholder: asOptionalString(p.placeholder) }
          : {}),
        ...(rows !== undefined && rows >= 1 && rows <= 24 ? { rows: Math.round(rows) } : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
      };
    },
  },
  Textarea: {
    targetType: "Textarea",
    description: "Tone/OpenUI Textarea → Tone Textarea",
  },
  Select: {
    targetType: "Select",
    description: "OpenUI Select(name, items, placeholder, value) → Tone Select(options, ...)",
    mapProps: (p) => {
      const rawItems = Array.isArray(p.options) ? p.options : Array.isArray(p.items) ? p.items : [];
      const options = rawItems
        .map((it) => (isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null))
        .filter((it): it is Record<string, unknown> => it !== null)
        .map((it) => {
          const val = asString(it.value ?? it.label, "option");
          return {
            value: val,
            label: asString(it.label ?? it.value, val),
            ...(asOptionalString(it.description)
              ? { description: asOptionalString(it.description) }
              : {}),
            ...(asOptionalBoolean(it.disabled) !== undefined ? { disabled: it.disabled } : {}),
          };
        });
      return {
        options: options.length > 0 ? options : [{ value: "default", label: "Default" }],
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(p.value !== undefined ? { value: p.value } : {}),
        ...(asOptionalString(p.placeholder)
          ? { placeholder: asOptionalString(p.placeholder) }
          : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
      };
    },
  },
  CheckboxGroup: {
    targetType: "Stack",
    description: "OpenUI CheckboxGroup(name, items) → Tone Stack of Checkbox controls",
  },
  CheckBoxGroup: {
    targetType: "Stack",
    description: "OpenUI CheckBoxGroup(name, items) → Tone Stack of Checkbox controls",
  },
  SwitchGroup: {
    targetType: "Stack",
    description: "OpenUI SwitchGroup(name, items) → Tone Stack of Switch controls",
  },
  RadioGroup: {
    targetType: "SegmentedControl",
    description: "OpenUI RadioGroup(name, items) → Tone SegmentedControl (or Select if >5 options)",
    mapProps: (p) => {
      const rawItems = Array.isArray(p.items) ? p.items : Array.isArray(p.options) ? p.options : [];
      const options = rawItems
        .map((it) => (isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null))
        .filter((it): it is Record<string, unknown> => it !== null)
        .map((it) => {
          const val = asString(it.value ?? it.label, "option");
          return { value: val, label: asString(it.label ?? it.value, val) };
        });
      return {
        options: options.length > 0 ? options : [{ value: "default", label: "Default" }],
        ...(p.value !== undefined ? { value: p.value } : {}),
        ...(asOptionalString(p.defaultValue)
          ? { defaultValue: asOptionalString(p.defaultValue) }
          : {}),
      };
    },
  },
  Chips: {
    targetType: "SegmentedControl",
    description: "OpenUI Chips(name, items) → Tone SegmentedControl",
    mapProps: (p) => {
      const rawItems = Array.isArray(p.items) ? p.items : [];
      const options = rawItems
        .map((it) => (isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null))
        .filter((it): it is Record<string, unknown> => it !== null)
        .map((it) => {
          const val = asString(it.value ?? it.label, "chip");
          return { value: val, label: asString(it.label ?? it.value, val) };
        });
      return {
        options: options.length > 0 ? options : [{ value: "default", label: "Default" }],
        ...(p.value !== undefined ? { value: p.value } : {}),
        ...(asOptionalString(p.defaultValue)
          ? { defaultValue: asOptionalString(p.defaultValue) }
          : {}),
      };
    },
  },
  Slider: {
    targetType: "Slider",
    description:
      "OpenUI Slider(name, variant, min, max, step, defaultValue, label, value) → Tone Slider",
    mapProps: (p) => {
      const min = asOptionalNumber(p.min);
      const max = asOptionalNumber(p.max);
      const step = asOptionalNumber(p.step);
      const rawVal = p.value ?? p.defaultValue;
      return {
        ...(rawVal !== undefined ? { value: rawVal } : {}),
        ...(min !== undefined ? { min } : {}),
        ...(max !== undefined ? { max } : {}),
        ...(step !== undefined && step > 0 ? { step } : {}),
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
        showValue: true,
      };
    },
  },
  DatePicker: {
    targetType: "Input",
    description:
      "OpenUI DatePicker(name, mode, value) → Tone Input(type='text', placeholder='YYYY-MM-DD')",
    mapProps: (p) => ({
      type: "text",
      placeholder: asOptionalString(p.placeholder) ?? "YYYY-MM-DD",
      ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
      ...(p.value !== undefined ? { value: p.value } : {}),
      ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
    }),
  },
  Label: {
    targetType: "Label",
    description: "OpenUI Label(text) → Tone Label(text)",
    mapProps: (p) => ({
      text: asString(p.text ?? p.label, "Label"),
      ...(asOptionalString(p.htmlFor) ? { htmlFor: asOptionalString(p.htmlFor) } : {}),
      ...(asOptionalBoolean(p.required) !== undefined ? { required: p.required } : {}),
    }),
  },

  // ── Buttons & Actions ────────────────────────────────────────────────────
  Button: {
    targetType: "Button",
    description:
      "OpenUI Button(label, action, variant, type, size) → Tone Button + sanitized on.press",
    mapProps: (p) => {
      const size = normalizeButtonSize(p.size);
      const btnType =
        p.type === "submit" || p.type === "reset" || p.type === "button" ? p.type : undefined;
      return {
        label: asString(p.label ?? p.text, "Action"),
        variant: normalizeButtonVariant(p.variant),
        ...(size ? { size } : {}),
        ...(btnType ? { type: btnType } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
      };
    },
  },
  Buttons: {
    targetType: "Stack",
    description:
      "OpenUI Buttons(buttons, direction?) → Tone Stack(direction='horizontal') of Buttons",
  },
  IconButton: {
    targetType: "Button",
    description: "OpenUI IconButton(name, icon, action) → Tone Button(variant='ghost', size='sm')",
    mapProps: (p) => ({
      label: asString(p.label ?? p.name ?? p.icon, "Action"),
      variant: normalizeButtonVariant(p.variant ?? "ghost"),
      size: normalizeButtonSize(p.size) ?? "sm",
    }),
  },

  // ── Feedback & Tags ──────────────────────────────────────────────────────
  Callout: {
    targetType: "Callout",
    description: "OpenUI Callout(variant, title, description) → Tone Callout(tone, title, message)",
    mapProps: (p) => ({
      tone: normalizeTone(p.tone ?? p.variant),
      ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
      ...(asOptionalString(p.message ?? p.description)
        ? { message: asOptionalString(p.message ?? p.description) }
        : {}),
      ...(asOptionalString(p.cite) ? { cite: asOptionalString(p.cite) } : {}),
    }),
  },
  TextCallout: {
    targetType: "Callout",
    description: "OpenUI TextCallout(variant, title, description) → Tone Callout",
    mapProps: (p) => ({
      tone: normalizeTone(p.tone ?? p.variant),
      ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
      ...(asOptionalString(p.message ?? p.description)
        ? { message: asOptionalString(p.message ?? p.description) }
        : {}),
    }),
  },
  Alert: {
    targetType: "Alert",
    description: "OpenUI Alert(title, description, variant) → Tone Alert(tone, title, message)",
    mapProps: (p) => ({
      tone: normalizeTone(p.tone ?? p.variant),
      ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
      ...(asOptionalString(p.message ?? p.description)
        ? { message: asOptionalString(p.message ?? p.description) }
        : {}),
      ...(asOptionalBoolean(p.dismissible) !== undefined ? { dismissible: p.dismissible } : {}),
    }),
  },
  Tag: {
    targetType: "Badge",
    description: "OpenUI Tag(text, icon?, size?, variant?) → Tone Badge(label, tone)",
    mapProps: (p) => ({
      label: asString(p.text ?? p.label ?? p.value, "Tag"),
      tone: normalizeBadgeTone(p.tone ?? p.variant),
    }),
  },
  TagBlock: {
    targetType: "Stack",
    description: "OpenUI TagBlock(tags) → Tone Stack(direction='horizontal', wrap=true) of Badges",
  },
  Badge: {
    targetType: "Badge",
    description: "OpenUI Badge(label/text, variant) → Tone Badge(label, tone)",
    mapProps: (p) => ({
      label: asString(p.label ?? p.text ?? p.value, "Badge"),
      tone: normalizeBadgeTone(p.tone ?? p.variant),
    }),
  },
  Progress: {
    targetType: "Progress",
    description: "OpenUI Progress(value, max?, label?) → Tone Progress",
    mapProps: (p) => {
      const val = asOptionalNumber(p.value);
      const max = asOptionalNumber(p.max);
      return {
        ...(val !== undefined && val >= 0 ? { value: val } : {}),
        ...(max !== undefined && max > 0 ? { max } : {}),
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(p.tone || p.variant ? { tone: normalizeBadgeTone(p.tone ?? p.variant) } : {}),
      };
    },
  },
  Avatar: {
    targetType: "Avatar",
    description: "OpenUI Avatar(name/alt, src) → Tone Avatar with safe URL filtering",
    mapProps: (p) => ({
      name: asString(p.name ?? p.alt ?? p.fallback, "User"),
      ...(asOptionalString(p.src) ? { src: asOptionalString(p.src) } : {}),
    }),
  },

  // ── Navigation, Disclosure & Follow-ups ──────────────────────────────────
  Tabs: {
    targetType: "Tabs",
    description:
      "OpenUI Tabs(items: TabItem[]) → Tone Tabs with declarative slot-routed panel children",
  },
  Accordion: {
    targetType: "Accordion",
    description: "OpenUI Accordion(items: AccordionItem[]) → Tone Accordion(items)",
  },
  FollowUpBlock: {
    targetType: "Stack",
    description:
      "OpenUI FollowUpBlock(items: FollowUpItem[]) → Tone Stack of secondary suggestion Buttons",
  },
  FollowUpItem: {
    targetType: "Button",
    description: "OpenUI FollowUpItem(text) → Tone Button(variant='secondary', size='sm')",
    mapProps: (p) => ({
      label: asString(p.text ?? p.label, "Continue"),
      variant: "secondary",
      size: "sm",
    }),
  },
  SectionBlock: {
    targetType: "Stack",
    description:
      "OpenUI SectionBlock(sections, isFoldable?) → Tone Stack of Collapsible/Card panels",
  },

  // ── Charts (OpenUI Standard + Compiled Aliases) ──────────────────────────
  BarChart: {
    targetType: "BarChart",
    description: "OpenUI BarChart(labels, series, variant?, xLabel?, yLabel?) → Tone BarChart",
    mapProps: (p) =>
      normalize2DChartProps(
        p,
        p.variant === "stacked" || p.variant === "grouped" ? { variant: p.variant } : undefined
      ),
  },
  BarChartCompiled: {
    targetType: "BarChart",
    description: "OpenUI BarChartCompiled → Tone BarChart",
    mapProps: (p) =>
      normalize2DChartProps(
        p,
        p.variant === "stacked" || p.variant === "grouped" ? { variant: p.variant } : undefined
      ),
  },
  BarChartCondensed: {
    targetType: "BarChart",
    description: "OpenUI BarChartCondensed → Tone BarChart",
    mapProps: (p) =>
      normalize2DChartProps(
        p,
        p.variant === "stacked" || p.variant === "grouped" ? { variant: p.variant } : undefined
      ),
  },
  HorizontalBarChart: {
    targetType: "BarChart",
    description: "OpenUI HorizontalBarChart → Tone BarChart(orientation='horizontal')",
    mapProps: (p) => normalize2DChartProps(p, { orientation: "horizontal" }),
  },
  LineChart: {
    targetType: "LineAreaChart",
    description: "OpenUI LineChart(labels, series) → Tone LineAreaChart(area=false)",
    mapProps: (p) => normalize2DChartProps(p, { area: false }),
  },
  LineChartCompiled: {
    targetType: "LineAreaChart",
    description: "OpenUI LineChartCompiled → Tone LineAreaChart(area=false)",
    mapProps: (p) => normalize2DChartProps(p, { area: false }),
  },
  LineChartCondensed: {
    targetType: "LineAreaChart",
    description: "OpenUI LineChartCondensed → Tone LineAreaChart(area=false)",
    mapProps: (p) => normalize2DChartProps(p, { area: false }),
  },
  AreaChart: {
    targetType: "LineAreaChart",
    description: "OpenUI AreaChart(labels, series) → Tone LineAreaChart(area=true)",
    mapProps: (p) => normalize2DChartProps(p, { area: true }),
  },
  AreaChartCompiled: {
    targetType: "LineAreaChart",
    description: "OpenUI AreaChartCompiled → Tone LineAreaChart(area=true)",
    mapProps: (p) => normalize2DChartProps(p, { area: true }),
  },
  AreaChartCondensed: {
    targetType: "LineAreaChart",
    description: "OpenUI AreaChartCondensed → Tone LineAreaChart(area=true)",
    mapProps: (p) => normalize2DChartProps(p, { area: true }),
  },
  PieChart: {
    targetType: "DonutChart",
    description: "OpenUI PieChart(labels/values or slices) → Tone DonutChart",
    mapProps: normalizePieChartProps,
  },
  PieChartCompiled: {
    targetType: "DonutChart",
    description: "OpenUI PieChartCompiled → Tone DonutChart",
    mapProps: normalizePieChartProps,
  },
  RadialChart: {
    targetType: "RadialGauge",
    description: "OpenUI RadialChart(labels, values) → Tone RadialGauge",
    mapProps: (p) => {
      const values = Array.isArray(p.values) ? p.values : [];
      const labels = Array.isArray(p.labels) ? p.labels : [];
      const primaryValue = asOptionalNumber(p.value ?? values[0]) ?? 0;
      const max = asOptionalNumber(p.max) ?? 100;
      const label = asOptionalString(p.label ?? labels[0]);
      return {
        value: primaryValue,
        max: max > 0 ? max : 100,
        ...(label ? { label } : {}),
      };
    },
  },
  SingleStackedBarChart: {
    targetType: "BreakdownBar",
    description: "OpenUI SingleStackedBarChart(labels, values) → Tone BreakdownBar",
    mapProps: (p) => {
      const labels = Array.isArray(p.labels) ? p.labels : [];
      const values = Array.isArray(p.values) ? p.values : [];
      const count = Math.max(labels.length, values.length);
      const items = Array.from({ length: count }, (_, i) => ({
        label: asString(labels[i], `Segment ${i + 1}`),
        value: asOptionalNumber(values[i]) ?? 0,
      }));
      return { items, showLegend: true };
    },
  },
  MetricIndicatorInline: {
    targetType: "KpiCard",
    description: "OpenUI MetricIndicatorInline(value, subtext, trend) → Tone KpiCard",
    mapProps: (p) => {
      const trendObj = isPlainObject(p.trend) ? p.trend : undefined;
      const dir = asOptionalString(trendObj?.direction)?.toLowerCase();
      return {
        title: asString(p.subtext ?? p.label, "Metric"),
        value: typeof p.value === "number" ? p.value : asString(p.value, "0"),
        ...(asOptionalString(trendObj?.value) ? { delta: asOptionalString(trendObj?.value) } : {}),
        ...(dir === "up" || dir === "down" ? { trend: dir } : {}),
      };
    },
  },
  MetricIndicatorWithStrikethrough: {
    targetType: "KpiCard",
    description: "OpenUI MetricIndicatorWithStrikethrough → Tone KpiCard",
    mapProps: (p) => ({
      title: asString(p.subtext ?? p.label, "Metric"),
      value: typeof p.value === "number" ? p.value : asString(p.value, "0"),
      ...(asOptionalString(p.previousValue)
        ? { subtitle: `Was ${asString(p.previousValue)}` }
        : {}),
    }),
  },

  // ── Overlays, Code & Media ───────────────────────────────────────────────
  Modal: {
    targetType: "Dialog",
    description: "OpenUI Modal(title, open, children) → Tone Dialog",
    mapProps: (p) => ({
      title: asString(p.title, "Dialog"),
      ...(p.open !== undefined ? { open: p.open } : {}),
      ...(asOptionalString(p.description) ? { description: asOptionalString(p.description) } : {}),
    }),
  },
  DialogBlock: {
    targetType: "Dialog",
    description: "OpenUI DialogBlock(trigger, title, description, children) → Tone Dialog",
    mapProps: (p) => ({
      title: asString(p.title ?? p.trigger, "Dialog"),
      ...(asOptionalString(p.description) ? { description: asOptionalString(p.description) } : {}),
      ...(asOptionalString(p.trigger ?? p.triggerLabel)
        ? { triggerLabel: asOptionalString(p.trigger ?? p.triggerLabel) }
        : {}),
    }),
  },
  AlertDialogBlock: {
    targetType: "ConfirmDialog",
    description: "OpenUI AlertDialogBlock → Tone ConfirmDialog",
    mapProps: (p) => ({
      title: asString(p.title, "Confirm"),
      ...(asOptionalString(p.description) ? { description: asOptionalString(p.description) } : {}),
      ...(asOptionalString(p.confirmLabel ?? p.actionLabel)
        ? { confirmLabel: asOptionalString(p.confirmLabel ?? p.actionLabel) }
        : {}),
      ...(asOptionalString(p.cancelLabel) ? { cancelLabel: asOptionalString(p.cancelLabel) } : {}),
      tone: p.variant === "destructive" || p.tone === "destructive" ? "destructive" : "neutral",
    }),
  },
  DrawerBlock: {
    targetType: "Drawer",
    description: "OpenUI DrawerBlock(trigger, title, description, children) → Tone Drawer",
    mapProps: (p) => ({
      title: asString(p.title ?? p.trigger, "Details"),
      ...(asOptionalString(p.description) ? { description: asOptionalString(p.description) } : {}),
      ...(asOptionalString(p.trigger ?? p.triggerLabel)
        ? { triggerLabel: asOptionalString(p.trigger ?? p.triggerLabel) }
        : {}),
    }),
  },
  CodeBlock: {
    targetType: "CodeBlock",
    description: "OpenUI CodeBlock(language, codeString) → Tone CodeBlock(code, language)",
    mapProps: (p) => ({
      code: asString(p.codeString ?? p.code),
      ...(asOptionalString(p.language) ? { language: asOptionalString(p.language) } : {}),
      ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
    }),
  },
  Image: {
    targetType: "Markdown",
    description: "OpenUI Image(alt, src) → sanitized Tone Markdown image (blocks unsafe URLs)",
  },
  ImageBlock: {
    targetType: "Markdown",
    description: "OpenUI ImageBlock(src, alt) → sanitized Tone Markdown image (blocks unsafe URLs)",
  },
  Sources: {
    targetType: "SourcesBar",
    description: "OpenUI Sources(sources) → Tone SourcesBar with safe URL filtering",
  },
};

// ── AST / ParseResult → ToneSpec Converter ───────────────────────────────────

export interface FromOpenUIParseResultOptions {
  /** Maximum nesting depth guard (default `MAX_SPEC_DEPTH = 32`). */
  readonly maxDepth?: number;
  /** Maximum total flattened elements guard (default `MAX_RENDER_NODES = 500`). */
  readonly maxNodes?: number;
  /** Optional custom component mapping overrides. */
  readonly componentMap?: Readonly<Record<string, OpenUIComponentCompatEntry>>;
  /** When true (default), merges a leading `CardHeader` child directly into `Card.props.{title,description}`. */
  readonly mergeLeadingCardHeader?: boolean;
  /** Default Tone action name dispatched for OpenUI `continue_conversation` actions (default `"notify"`). */
  readonly continueActionName?: string;
  /** Optional callback invoked whenever unsafe keys, URLs, cycles, or node limits are hit. */
  readonly onSecurityBlock?: (event: OpenUISecurityBlockEvent) => void;
}

export interface FromOpenUIConversionReport {
  readonly spec: ToneSpec;
  readonly nodeCount: number;
  readonly mappedComponents: Readonly<Record<string, number>>;
  readonly securityBlocks: readonly OpenUISecurityBlockEvent[];
  readonly incomplete: boolean;
}

interface ConversionContext {
  readonly elements: Record<string, ToneSpecElement>;
  readonly activeNodes: WeakSet<object>;
  readonly usedIds: Set<string>;
  readonly mappedComponents: Record<string, number>;
  readonly securityBlocks: OpenUISecurityBlockEvent[];
  readonly maxDepth: number;
  readonly maxNodes: number;
  readonly componentMap: Readonly<Record<string, OpenUIComponentCompatEntry>>;
  readonly mergeLeadingCardHeader: boolean;
  readonly continueActionName: string;
  readonly onSecurityBlock?: (event: OpenUISecurityBlockEvent) => void;
  idCounter: number;
  nodeCount: number;
}

function recordBlock(
  ctx: ConversionContext,
  event: Omit<OpenUISecurityBlockEvent, "source">
): void {
  const full: OpenUISecurityBlockEvent = { source: "compat-bridge", ...event };
  ctx.securityBlocks.push(full);
  ctx.onSecurityBlock?.(full);
}

function allocateElementId(
  ctx: ConversionContext,
  preferred?: string,
  fallbackPrefix = "el"
): string {
  const raw = preferred?.trim() ?? "";
  let base = raw.replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
  if (!base || FORBIDDEN_OBJECT_KEYS.has(base)) {
    ctx.idCounter += 1;
    base = `${fallbackPrefix}-${ctx.idCounter}`;
  }
  if (!ctx.usedIds.has(base)) {
    ctx.usedIds.add(base);
    return base;
  }
  let suffix = 2;
  while (ctx.usedIds.has(`${base}-${suffix}`)) {
    suffix += 1;
  }
  const unique = `${base}-${suffix}`;
  ctx.usedIds.add(unique);
  return unique;
}

/**
 * Strips leading `$` from OpenUI state variable names (`"$region"` -> `"/region"`)
 * and validates the pointer against prototype-pollution segments.
 */
function toSafeStatePointer(varName: string): string | null {
  const stripped = varName.startsWith("$") ? varName.slice(1) : varName;
  const pointer = stripped.startsWith("/") ? stripped : `/${escapePointerSegment(stripped)}`;
  try {
    const segments = parseJsonPointer(pointer);
    if (segments.length === 0) return null;
    return pointer;
  } catch {
    return null;
  }
}

/**
 * Converts OpenUI form `rules` object into Tone's strictly whitelisted `FieldValidationRule`
 * (zero model-controlled `RegExp`: `pattern`/`regex` are intentionally stripped).
 */
function convertOpenUIRulesToValidate(rawRules: unknown): FieldValidationRule | undefined {
  if (!isPlainObject(rawRules)) return undefined;
  const out: Record<string, unknown> = {};
  if (typeof rawRules.required === "boolean" || typeof rawRules.required === "string") {
    out.required = rawRules.required;
  }
  if (typeof rawRules.email === "boolean" || typeof rawRules.email === "string") {
    out.email = rawRules.email;
  }
  if (typeof rawRules.url === "boolean" || typeof rawRules.url === "string") {
    out.safeUrl = rawRules.url;
  } else if (typeof rawRules.safeUrl === "boolean" || typeof rawRules.safeUrl === "string") {
    out.safeUrl = rawRules.safeUrl;
  }
  const minLength = asOptionalNumber(rawRules.minLength);
  if (minLength !== undefined && minLength >= 0) out.minLength = minLength;
  const maxLength = asOptionalNumber(rawRules.maxLength);
  if (maxLength !== undefined && maxLength >= 0) out.maxLength = maxLength;
  const min = asOptionalNumber(rawRules.min);
  if (min !== undefined) out.min = min;
  const max = asOptionalNumber(rawRules.max);
  if (max !== undefined) out.max = max;

  return Object.keys(out).length > 0 ? (out as FieldValidationRule) : undefined;
}

/**
 * Converts OpenUI action values (`{ type: "open_url", url }`, `{ type: "continue_conversation", message }`,
 * `ActionPlan { steps: [...] }`) into Tone `ActionTrigger` bindings with strict URL allowlist filtering.
 */
function convertOpenUIActionToTrigger(
  rawAction: unknown,
  componentName: string,
  ctx: ConversionContext
): ActionTrigger | undefined {
  if (!rawAction || typeof rawAction !== "object") return undefined;

  const steps: Record<string, unknown>[] = [];
  if (isPlainObject(rawAction)) {
    if (Array.isArray(rawAction.steps)) {
      for (const s of rawAction.steps) {
        if (isPlainObject(s)) steps.push(s);
      }
    } else {
      steps.push(rawAction);
    }
  }

  const bindings: ActionBinding[] = [];
  for (const step of steps) {
    const rawType = typeof step.type === "string" ? step.type.trim().toLowerCase() : "";
    const paramsObj = isPlainObject(step.params) ? step.params : {};

    if (rawType === "open_url" || rawType === "openurl") {
      const candidateUrl =
        typeof step.url === "string"
          ? step.url
          : typeof paramsObj.url === "string"
            ? paramsObj.url
            : "";
      if (!candidateUrl || !isSafeCatalogUrl(candidateUrl)) {
        recordBlock(ctx, {
          component: componentName,
          reason: "UNSAFE_URL",
          path: "action.url",
          detail: `Blocked unsafe OpenUI open_url target "${candidateUrl}".`,
        });
        continue;
      }
      bindings.push({
        action: "navigate",
        params: { to: candidateUrl },
      });
      continue;
    }

    if (rawType === "set" && typeof step.target === "string") {
      const ptr = toSafeStatePointer(step.target);
      if (!ptr) {
        recordBlock(ctx, {
          component: componentName,
          reason: "FORBIDDEN_KEY",
          path: "action.target",
          detail: `Blocked unsafe state target "${step.target}".`,
        });
        continue;
      }
      bindings.push({
        action: "setState",
        params: {
          statePath: ptr,
          value: sanitizeJsonValue(step.value, componentName, "action.value", 0, ctx),
        },
      });
      continue;
    }

    if (rawType === "reset") {
      const firstTarget =
        Array.isArray(step.targets) && typeof step.targets[0] === "string"
          ? toSafeStatePointer(step.targets[0])
          : undefined;
      bindings.push({
        action: "resetState",
        params: firstTarget ? { statePath: firstTarget } : {},
      });
      continue;
    }

    if (rawType === "continue_conversation") {
      const msg = asString(step.message ?? paramsObj.message ?? "Continue");
      bindings.push({
        action: ctx.continueActionName,
        params: { title: msg, tone: "info" },
      });
      continue;
    }

    if (
      rawType === "custom_action" &&
      typeof step.name === "string" &&
      !FORBIDDEN_OBJECT_KEYS.has(step.name)
    ) {
      const cleanParams = sanitizeJsonValue(paramsObj, componentName, "action.params", 0, ctx);
      bindings.push({
        action: step.name,
        ...(isPlainObject(cleanParams) ? { params: cleanParams } : {}),
      });
    }
  }

  if (bindings.length === 0) return undefined;
  return bindings.length === 1 ? bindings[0] : bindings;
}

/**
 * Recursively sanitizes plain JSON values:
 * - Strips `__proto__`, `constructor`, `prototype` and `FORBIDDEN_PROP_KEYS`
 * - Strips inline `on[A-Z]*` event keys
 * - Blocks unsafe URL schemes in URL-like keys
 * - Detects object cycles via `WeakSet`
 * - Translates OpenUI reactive `$var` markers into Tone `$state` / `$bindState` refs
 */
function sanitizeJsonValue(
  value: unknown,
  componentName: string,
  path: string,
  depth: number,
  ctx: ConversionContext,
  seen: WeakSet<object> = new WeakSet(),
  bindable = false
): unknown {
  if (depth > ctx.maxDepth) return undefined;
  if (value === null || value === undefined) return value;
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return value;
  }

  if (typeof value === "object") {
    if (seen.has(value)) {
      recordBlock(ctx, {
        component: componentName,
        reason: "CYCLE_DETECTED",
        path,
        detail: `Circular reference detected inside props at "${path || "(root)"}".`,
      });
      return undefined;
    }
    seen.add(value);
  }

  try {
    if (Array.isArray(value)) {
      const out: unknown[] = [];
      for (let i = 0; i < value.length; i += 1) {
        const cleaned = sanitizeJsonValue(
          value[i],
          componentName,
          `${path}[${i}]`,
          depth + 1,
          ctx,
          seen,
          false
        );
        if (cleaned !== undefined) out.push(cleaned);
      }
      return out;
    }

    if (!isPlainObject(value)) return undefined;

    // Recognize OpenUI reactive binding objects: { $var: "$foo" } or { type: "reactive", name: "$foo" }
    if (typeof value.$var === "string") {
      const ptr = toSafeStatePointer(value.$var);
      if (!ptr) {
        recordBlock(ctx, {
          component: componentName,
          reason: "FORBIDDEN_KEY",
          path,
          detail: `Blocked unsafe $var reference "${value.$var}".`,
        });
        return undefined;
      }
      return bindable ? { $bindState: ptr } : { $state: ptr };
    }
    if (value.type === "reactive" && typeof value.name === "string") {
      const ptr = toSafeStatePointer(value.name);
      if (!ptr) {
        recordBlock(ctx, {
          component: componentName,
          reason: "FORBIDDEN_KEY",
          path,
          detail: `Blocked unsafe reactive reference "${value.name}".`,
        });
        return undefined;
      }
      return bindable ? { $bindState: ptr } : { $state: ptr };
    }
    if (typeof value.$state === "string" && Object.keys(value).length === 1) {
      const ptr = toSafeStatePointer(value.$state);
      if (!ptr) {
        recordBlock(ctx, {
          component: componentName,
          reason: "FORBIDDEN_KEY",
          path,
          detail: `Blocked unsafe $state pointer "${value.$state}".`,
        });
        return undefined;
      }
      return { $state: ptr };
    }
    if (typeof value.$bindState === "string" && Object.keys(value).length === 1) {
      const ptr = toSafeStatePointer(value.$bindState);
      if (!ptr) {
        recordBlock(ctx, {
          component: componentName,
          reason: "FORBIDDEN_KEY",
          path,
          detail: `Blocked unsafe $bindState pointer "${value.$bindState}".`,
        });
        return undefined;
      }
      return { $bindState: ptr };
    }

    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value)) {
      const keyPath = path ? `${path}.${key}` : key;
      if (FORBIDDEN_OBJECT_KEYS.has(key)) {
        recordBlock(ctx, {
          component: componentName,
          reason: "FORBIDDEN_KEY",
          path: keyPath,
          detail: `Stripped prototype-pollution key "${key}".`,
        });
        continue;
      }
      if (FORBIDDEN_PROP_KEYS.has(key)) {
        recordBlock(ctx, {
          component: componentName,
          reason: "FORBIDDEN_PROP",
          path: keyPath,
          detail: `Stripped forbidden prop "${key}".`,
        });
        continue;
      }
      if (INLINE_EVENT_PROP_RE.test(key)) {
        recordBlock(ctx, {
          component: componentName,
          reason: "FORBIDDEN_PROP",
          path: keyPath,
          detail: `Stripped inline event prop "${key}".`,
        });
        continue;
      }

      const raw = value[key];
      if (URL_PROP_KEYS.has(key) && typeof raw === "string") {
        if (!isSafeCatalogUrl(raw)) {
          recordBlock(ctx, {
            component: componentName,
            reason: "UNSAFE_URL",
            path: keyPath,
            detail: `Blocked unsafe URL "${raw}" in prop "${keyPath}".`,
          });
          continue;
        }
        out[key] = raw;
        continue;
      }

      const cleaned = sanitizeJsonValue(raw, componentName, keyPath, depth + 1, ctx, seen, false);
      if (cleaned !== undefined) {
        out[key] = cleaned;
      }
    }

    return out;
  } finally {
    if (typeof value === "object") {
      seen.delete(value);
    }
  }
}

function registerElement(
  ctx: ConversionContext,
  id: string,
  element: ToneSpecElement
): string | null {
  if (ctx.nodeCount >= ctx.maxNodes) {
    recordBlock(ctx, {
      component: element.type,
      reason: "NODE_LIMIT",
      detail: `Exceeded maximum flattened node budget (${ctx.maxNodes}).`,
    });
    return null;
  }
  ctx.nodeCount += 1;
  ctx.mappedComponents[element.type] = (ctx.mappedComponents[element.type] ?? 0) + 1;
  // Omit empty children array on leaf nodes per ToneSpec contract
  const normalizedElement: ToneSpecElement =
    element.children && element.children.length > 0
      ? element
      : {
          type: element.type,
          props: element.props,
          ...(element.visible !== undefined ? { visible: element.visible } : {}),
          ...(element.repeat !== undefined ? { repeat: element.repeat } : {}),
          ...(element.validate !== undefined ? { validate: element.validate } : {}),
          ...(element.slot !== undefined ? { slot: element.slot } : {}),
          ...(element.on !== undefined ? { on: element.on } : {}),
          ...(element.watch !== undefined ? { watch: element.watch } : {}),
        };
  ctx.elements[id] = normalizedElement;
  return id;
}

function extractNodeTextSummary(nodes: readonly unknown[]): string {
  const parts: string[] = [];
  for (const item of nodes) {
    if (typeof item === "string") {
      parts.push(item);
      continue;
    }
    if (!isOpenUIElementNode(item)) continue;
    const p = item.props;
    const text =
      p.text ?? p.textMarkdown ?? p.content ?? p.title ?? p.message ?? p.description ?? p.label;
    if (typeof text === "string" && text.trim().length > 0) {
      parts.push(text.trim());
    }
    if (Array.isArray(p.children)) {
      const nested = extractNodeTextSummary(p.children);
      if (nested) parts.push(nested);
    }
  }
  return parts.join("\n\n").trim();
}

function flattenChildArray(
  rawChildren: unknown,
  ctx: ConversionContext,
  depth: number,
  slot?: string
): string[] {
  if (!Array.isArray(rawChildren)) return [];
  const childIds: string[] = [];
  for (const rawChild of rawChildren) {
    if (ctx.nodeCount >= ctx.maxNodes) break;
    if (rawChild === null || rawChild === undefined) continue;
    if (typeof rawChild === "string" && rawChild.trim().length > 0) {
      const textId = allocateElementId(ctx, undefined, "text");
      const registered = registerElement(ctx, textId, {
        type: "Text",
        props: { content: rawChild },
        ...(slot ? { slot } : {}),
      });
      if (registered) childIds.push(registered);
      continue;
    }
    if (isOpenUIElementNode(rawChild)) {
      const childId = flattenNode(rawChild, ctx, depth + 1, slot);
      if (childId) childIds.push(childId);
    }
  }
  return childIds;
}

function sanitizeImageNode(
  node: OpenUIElementNode,
  ctx: ConversionContext,
  slot?: string
): string | null {
  const rawProps = node.props;
  // Scan for forbidden props first so security blocks are reported consistently
  sanitizeJsonValue(rawProps, node.typeName, "", 0, ctx);

  const rawSrc = asOptionalString(rawProps.src ?? rawProps.url);
  const alt = asString(rawProps.alt ?? rawProps.title, "Image")
    .replace(/[\]\r\n]+/g, " ")
    .trim();
  const id = allocateElementId(ctx, node.statementId ?? node.componentId, "image");

  if (!rawSrc || !isSafeCatalogUrl(rawSrc)) {
    return registerElement(ctx, id, {
      type: "Text",
      props: {
        content: alt || "Image unavailable",
        variant: "muted",
      },
      ...(slot ? { slot } : {}),
    });
  }

  return registerElement(ctx, id, {
    type: "Markdown",
    props: {
      content: `![${alt || "Image"}](${rawSrc})`,
    },
    ...(slot ? { slot } : {}),
  });
}

function flattenNode(
  node: OpenUIElementNode,
  ctx: ConversionContext,
  depth: number,
  slot?: string
): string | null {
  if (depth > ctx.maxDepth) {
    recordBlock(ctx, {
      component: node.typeName,
      reason: "NODE_LIMIT",
      detail: `Maximum spec depth (${ctx.maxDepth}) exceeded at "${node.typeName}".`,
    });
    return null;
  }
  if (ctx.nodeCount >= ctx.maxNodes) {
    recordBlock(ctx, {
      component: node.typeName,
      reason: "NODE_LIMIT",
      detail: `Exceeded maximum flattened node budget (${ctx.maxNodes}).`,
    });
    return null;
  }

  if (ctx.activeNodes.has(node)) {
    recordBlock(ctx, {
      component: node.typeName,
      reason: "CYCLE_DETECTED",
      detail: `Cycle detected while flattening OpenUI ElementNode "${node.typeName}".`,
    });
    return null;
  }

  ctx.activeNodes.add(node);
  try {
    const typeName = node.typeName;
    const rawProps = isPlainObject(node.props) ? node.props : {};
    const preferredId = node.statementId ?? node.componentId;

    // ── Special composite/structural OpenUI components ─────────────────────

    if (typeName === "Image" || typeName === "ImageBlock") {
      return sanitizeImageNode(node, ctx, slot);
    }

    if (typeName === "Card") {
      const cardId = allocateElementId(ctx, preferredId, "card");
      const rawChildren = Array.isArray(rawProps.children) ? [...rawProps.children] : [];
      let title = asOptionalString(rawProps.title);
      let description = asOptionalString(rawProps.description ?? rawProps.subtitle);

      // Merge a leading CardHeader directly into Card props when configured
      if (
        ctx.mergeLeadingCardHeader &&
        !title &&
        rawChildren.length > 0 &&
        isOpenUIElementNode(rawChildren[0]) &&
        rawChildren[0].typeName === "CardHeader"
      ) {
        const hdr = rawChildren.shift() as OpenUIElementNode;
        const hdrProps = isPlainObject(hdr.props) ? hdr.props : {};
        title = asOptionalString(hdrProps.title);
        description = description ?? asOptionalString(hdrProps.subtitle ?? hdrProps.description);
      }

      const childIds = flattenChildArray(rawChildren, ctx, depth);

      // Extract OpenUI Card `sources` into a trailing Tone SourcesBar child
      if (Array.isArray(rawProps.sources) && rawProps.sources.length > 0) {
        const safeSources: Array<{ title: string; url?: string; sourceName?: string }> = [];
        for (let i = 0; i < rawProps.sources.length; i += 1) {
          const srcItem = rawProps.sources[i];
          if (!isPlainObject(srcItem)) continue;
          const url = asOptionalString(srcItem.url);
          if (url && !isSafeCatalogUrl(url)) {
            recordBlock(ctx, {
              component: "Card",
              reason: "UNSAFE_URL",
              path: `sources[${i}].url`,
              detail: `Blocked unsafe source URL "${url}".`,
            });
            continue;
          }
          safeSources.push({
            title: asString(srcItem.title, `Source ${i + 1}`),
            ...(url ? { url } : {}),
            ...(asOptionalString(srcItem.sourceName)
              ? { sourceName: asOptionalString(srcItem.sourceName) }
              : {}),
          });
        }
        if (safeSources.length > 0) {
          const sourcesId = allocateElementId(ctx, `${cardId}-sources`, "sources");
          const reg = registerElement(ctx, sourcesId, {
            type: "SourcesBar",
            props: { items: safeSources },
          });
          if (reg) childIds.push(reg);
        }
      }

      // Trigger security audit on any remaining non-child raw props
      const extraProps: Record<string, unknown> = {};
      for (const k of Object.keys(rawProps)) {
        if (k === "children" || k === "sources") continue;
        extraProps[k] = rawProps[k];
      }
      sanitizeJsonValue(extraProps, "Card", "", 0, ctx);

      const cardProps: Record<string, unknown> = {
        ...(title ? { title } : {}),
        ...(description ? { description } : {}),
        ...(rawProps.variant === "subtle" || rawProps.variant === "default"
          ? { variant: rawProps.variant }
          : {}),
      };
      return registerElement(ctx, cardId, {
        type: "Card",
        props: cardProps,
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (
      typeName === "CardHeader" ||
      typeName === "InlineHeader" ||
      (typeName === "Header" && rawProps.subtitle)
    ) {
      const containerId = allocateElementId(ctx, preferredId, "header");
      const heading = asString(rawProps.title ?? rawProps.heading ?? rawProps.text);
      const subtitle = asOptionalString(rawProps.subtitle ?? rawProps.description);
      const childIds: string[] = [];

      if (heading) {
        const hId = allocateElementId(ctx, `${containerId}-title`, "title");
        const reg = registerElement(ctx, hId, {
          type: "Text",
          props: {
            content: heading,
            variant: "heading",
            as: typeName === "InlineHeader" ? "h3" : "h2",
          },
        });
        if (reg) childIds.push(reg);
      }
      if (subtitle) {
        const sId = allocateElementId(ctx, `${containerId}-subtitle`, "subtitle");
        const reg = registerElement(ctx, sId, {
          type: "Text",
          props: { content: subtitle, variant: "muted" },
        });
        if (reg) childIds.push(reg);
      }
      return registerElement(ctx, containerId, {
        type: "Stack",
        props: { direction: "vertical", gap: "xs" },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "Form") {
      const formId = allocateElementId(ctx, preferredId, "form");
      const childIds: string[] = [];
      if (Array.isArray(rawProps.fields)) {
        childIds.push(...flattenChildArray(rawProps.fields, ctx, depth));
      }
      if (Array.isArray(rawProps.children)) {
        childIds.push(...flattenChildArray(rawProps.children, ctx, depth));
      }
      if (isOpenUIElementNode(rawProps.buttons)) {
        const btnId = flattenNode(rawProps.buttons, ctx, depth + 1);
        if (btnId) childIds.push(btnId);
      } else if (Array.isArray(rawProps.buttons)) {
        childIds.push(...flattenChildArray(rawProps.buttons, ctx, depth));
      }
      return registerElement(ctx, formId, {
        type: "Form",
        props: {
          ...(asOptionalString(rawProps.name) ? { name: asOptionalString(rawProps.name) } : {}),
          ...(asOptionalString(rawProps.title) ? { title: asOptionalString(rawProps.title) } : {}),
        },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "FormControl") {
      const label = asOptionalString(rawProps.label);
      const hint = asOptionalString(rawProps.hint);
      const innerInput = rawProps.input;
      if (isOpenUIElementNode(innerInput)) {
        const mergedInput: OpenUIElementNode = {
          ...innerInput,
          statementId: innerInput.statementId ?? preferredId,
          props: {
            ...(label ? { label } : {}),
            ...innerInput.props,
          },
        };
        if (!hint) {
          return flattenNode(mergedInput, ctx, depth + 1, slot);
        }
        const wrapId = allocateElementId(ctx, preferredId, "field");
        const inputId = flattenNode(mergedInput, ctx, depth + 1);
        const hintId = allocateElementId(ctx, `${wrapId}-hint`, "hint");
        const regHint = registerElement(ctx, hintId, {
          type: "Text",
          props: { content: hint, variant: "caption" },
        });
        const children = [inputId, regHint].filter((x): x is string => Boolean(x));
        return registerElement(ctx, wrapId, {
          type: "Stack",
          props: { direction: "vertical", gap: "xs" },
          ...(children.length > 0 ? { children } : {}),
          ...(slot ? { slot } : {}),
        });
      }
      // Fallback when FormControl has partial/missing inner input
      const fallbackId = allocateElementId(ctx, preferredId, "field");
      return registerElement(ctx, fallbackId, {
        type: "Label",
        props: { text: label ?? "Field" },
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "CheckboxGroup" || typeName === "CheckBoxGroup") {
      const groupId = allocateElementId(ctx, preferredId, "checkbox-group");
      const rawItems = Array.isArray(rawProps.items) ? rawProps.items : [];
      const childIds: string[] = [];
      const groupLabel = asOptionalString(rawProps.label);
      if (groupLabel) {
        const lblId = allocateElementId(ctx, `${groupId}-label`, "label");
        const reg = registerElement(ctx, lblId, { type: "Label", props: { text: groupLabel } });
        if (reg) childIds.push(reg);
      }
      for (let i = 0; i < rawItems.length; i += 1) {
        const it = rawItems[i];
        const p = isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null;
        if (!p) continue;
        const itemId = allocateElementId(ctx, `${groupId}-item-${i}`, "checkbox");
        const reg = registerElement(ctx, itemId, {
          type: "Checkbox",
          props: {
            label: asString(p.label ?? p.name, `Option ${i + 1}`),
            ...(asOptionalString(p.description)
              ? { description: asOptionalString(p.description) }
              : {}),
            ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
            ...(typeof p.defaultChecked === "boolean"
              ? { checked: p.defaultChecked }
              : typeof p.checked === "boolean"
                ? { checked: p.checked }
                : {}),
          },
        });
        if (reg) childIds.push(reg);
      }
      return registerElement(ctx, groupId, {
        type: "Stack",
        props: { direction: "vertical", gap: "xs" },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "SwitchGroup") {
      const groupId = allocateElementId(ctx, preferredId, "switch-group");
      const rawItems = Array.isArray(rawProps.items) ? rawProps.items : [];
      const childIds: string[] = [];
      const groupLabel = asOptionalString(rawProps.label);
      if (groupLabel) {
        const lblId = allocateElementId(ctx, `${groupId}-label`, "label");
        const reg = registerElement(ctx, lblId, { type: "Label", props: { text: groupLabel } });
        if (reg) childIds.push(reg);
      }
      for (let i = 0; i < rawItems.length; i += 1) {
        const it = rawItems[i];
        const p = isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null;
        if (!p) continue;
        const itemId = allocateElementId(ctx, `${groupId}-item-${i}`, "switch");
        const reg = registerElement(ctx, itemId, {
          type: "Switch",
          props: {
            label: asString(p.label ?? p.name, `Toggle ${i + 1}`),
            ...(asOptionalString(p.description)
              ? { description: asOptionalString(p.description) }
              : {}),
            ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
            ...(typeof p.defaultChecked === "boolean"
              ? { checked: p.defaultChecked }
              : typeof p.checked === "boolean"
                ? { checked: p.checked }
                : {}),
          },
        });
        if (reg) childIds.push(reg);
      }
      return registerElement(ctx, groupId, {
        type: "Stack",
        props: { direction: "vertical", gap: "xs" },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "Buttons") {
      const stackId = allocateElementId(ctx, preferredId, "buttons");
      const rawButtons = Array.isArray(rawProps.buttons)
        ? rawProps.buttons
        : Array.isArray(rawProps.children)
          ? rawProps.children
          : [];
      const childIds = flattenChildArray(rawButtons, ctx, depth);
      return registerElement(ctx, stackId, {
        type: "Stack",
        props: {
          direction: normalizeStackDirection(rawProps.direction ?? "horizontal"),
          gap: "sm",
          wrap: true,
        },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "TagBlock") {
      const stackId = allocateElementId(ctx, preferredId, "tags");
      const rawTags = Array.isArray(rawProps.tags)
        ? rawProps.tags
        : Array.isArray(rawProps.children)
          ? rawProps.children
          : [];
      const childIds: string[] = [];
      for (let i = 0; i < rawTags.length; i += 1) {
        const tag = rawTags[i];
        if (typeof tag === "string") {
          const bId = allocateElementId(ctx, `${stackId}-tag-${i}`, "badge");
          const reg = registerElement(ctx, bId, {
            type: "Badge",
            props: { label: tag, tone: "neutral" },
          });
          if (reg) childIds.push(reg);
        } else if (isOpenUIElementNode(tag)) {
          const reg = flattenNode(tag, ctx, depth + 1);
          if (reg) childIds.push(reg);
        }
      }
      return registerElement(ctx, stackId, {
        type: "Stack",
        props: { direction: "horizontal", gap: "xs", wrap: true },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "FollowUpBlock") {
      const stackId = allocateElementId(ctx, preferredId, "followups");
      const rawItems = Array.isArray(rawProps.items) ? rawProps.items : [];
      const childIds: string[] = [];
      for (let i = 0; i < rawItems.length; i += 1) {
        const item = rawItems[i];
        const text =
          typeof item === "string"
            ? item
            : isOpenUIElementNode(item)
              ? asString(item.props.text ?? item.props.label)
              : isPlainObject(item)
                ? asString(item.text ?? item.label)
                : "";
        if (!text) continue;
        const btnId = allocateElementId(ctx, `${stackId}-item-${i}`, "followup");
        const reg = registerElement(ctx, btnId, {
          type: "Button",
          props: { label: text, variant: "secondary", size: "sm" },
          on: {
            press: {
              action: ctx.continueActionName,
              params: { title: text, tone: "info" },
            },
          },
        });
        if (reg) childIds.push(reg);
      }
      return registerElement(ctx, stackId, {
        type: "Stack",
        props: { direction: "horizontal", gap: "sm", wrap: true },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "Tabs") {
      const tabsId = allocateElementId(ctx, preferredId, "tabs");
      const rawItems = Array.isArray(rawProps.items) ? rawProps.items : [];
      const tabItems: Array<{ value: string; label: string; content?: string }> = [];
      const childIds: string[] = [];

      for (let i = 0; i < rawItems.length; i += 1) {
        const it = rawItems[i];
        const p = isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null;
        if (!p) continue;
        const tabValue = asString(p.value, `tab-${i + 1}`);
        const tabLabel = asString(p.trigger ?? p.label ?? p.title, tabValue);
        const inlineContent = typeof p.content === "string" ? p.content : undefined;
        tabItems.push({
          value: tabValue,
          label: tabLabel,
          ...(inlineContent ? { content: inlineContent } : {}),
        });
        if (Array.isArray(p.content)) {
          // Route panel children declaratively via Tone GenUI 2.0 `slot: tabValue`
          const panelChildren = flattenChildArray(p.content, ctx, depth, tabValue);
          childIds.push(...panelChildren);
        }
      }

      return registerElement(ctx, tabsId, {
        type: "Tabs",
        props: {
          items: tabItems.length > 0 ? tabItems : [{ value: "tab-1", label: "Tab 1" }],
          ...(asOptionalString(rawProps.defaultValue)
            ? { defaultValue: asOptionalString(rawProps.defaultValue) }
            : tabItems[0]
              ? { defaultValue: tabItems[0].value }
              : {}),
        },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "Accordion") {
      const accId = allocateElementId(ctx, preferredId, "accordion");
      const rawItems = Array.isArray(rawProps.items) ? rawProps.items : [];
      const items: Array<{ id: string; title: string; content: string }> = [];
      for (let i = 0; i < rawItems.length; i += 1) {
        const it = rawItems[i];
        const p = isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null;
        if (!p) continue;
        const itemId = asString(p.value ?? p.id, `section-${i + 1}`);
        const title = asString(p.trigger ?? p.title ?? p.label, `Section ${i + 1}`);
        const content =
          typeof p.content === "string"
            ? p.content
            : Array.isArray(p.content)
              ? extractNodeTextSummary(p.content) || "Details"
              : "";
        items.push({ id: itemId, title, content });
      }
      return registerElement(ctx, accId, {
        type: "Accordion",
        props: {
          items: items.length > 0 ? items : [{ id: "section-1", title: "Section", content: "" }],
          ...(rawProps.type === "single" || rawProps.type === "multiple"
            ? { type: rawProps.type }
            : {}),
        },
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "SectionBlock") {
      const blockId = allocateElementId(ctx, preferredId, "sections");
      const rawSections = Array.isArray(rawProps.sections) ? rawProps.sections : [];
      const foldable = rawProps.isFoldable !== false;
      const childIds: string[] = [];

      for (let i = 0; i < rawSections.length; i += 1) {
        const sec = rawSections[i];
        const p = isOpenUIElementNode(sec) ? sec.props : isPlainObject(sec) ? sec : null;
        if (!p) continue;
        const secTitle = asString(p.trigger ?? p.title, `Section ${i + 1}`);
        const secId = allocateElementId(
          ctx,
          asOptionalString(p.value) ?? `${blockId}-${i}`,
          "section"
        );
        const secChildren = Array.isArray(p.content)
          ? flattenChildArray(p.content, ctx, depth + 1)
          : [];

        const reg = foldable
          ? registerElement(ctx, secId, {
              type: "Collapsible",
              props: { trigger: secTitle, defaultOpen: true },
              ...(secChildren.length > 0 ? { children: secChildren } : {}),
            })
          : registerElement(ctx, secId, {
              type: "Card",
              props: { title: secTitle, variant: "subtle" },
              ...(secChildren.length > 0 ? { children: secChildren } : {}),
            });
        if (reg) childIds.push(reg);
      }

      return registerElement(ctx, blockId, {
        type: "Stack",
        props: { direction: "vertical", gap: "sm" },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "ListBlock") {
      const listId = allocateElementId(ctx, preferredId, "list");
      const rawItems = Array.isArray(rawProps.items) ? rawProps.items : [];
      const childIds: string[] = [];
      for (let i = 0; i < rawItems.length; i += 1) {
        const it = rawItems[i];
        if (isOpenUIElementNode(it)) {
          const reg = flattenNode(it, ctx, depth + 1);
          if (reg) childIds.push(reg);
        } else if (isPlainObject(it)) {
          const itemId = allocateElementId(ctx, `${listId}-item-${i}`, "list-item");
          const onPress = convertOpenUIActionToTrigger(it.action, "ListItem", ctx);
          const reg = registerElement(ctx, itemId, {
            type: "Card",
            props: {
              title: asString(it.title ?? it.label, `Item ${i + 1}`),
              ...(asOptionalString(it.subtitle ?? it.description)
                ? { description: asOptionalString(it.subtitle ?? it.description) }
                : {}),
              variant: "subtle",
            },
            ...(onPress ? { on: { press: onPress } } : {}),
          });
          if (reg) childIds.push(reg);
        }
      }
      return registerElement(ctx, listId, {
        type: "Stack",
        props: { direction: "vertical", gap: "sm" },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "Carousel") {
      const carouselId = allocateElementId(ctx, preferredId, "carousel");
      const rawSlides = Array.isArray(rawProps.children) ? rawProps.children : [];
      const childIds: string[] = [];
      for (let i = 0; i < rawSlides.length; i += 1) {
        const slide = rawSlides[i];
        if (Array.isArray(slide)) {
          const slideCardId = allocateElementId(ctx, `${carouselId}-slide-${i}`, "slide");
          const slideChildIds = flattenChildArray(slide, ctx, depth + 1);
          const reg = registerElement(ctx, slideCardId, {
            type: "Card",
            props: { variant: "subtle" },
            ...(slideChildIds.length > 0 ? { children: slideChildIds } : {}),
          });
          if (reg) childIds.push(reg);
        } else if (isOpenUIElementNode(slide)) {
          const reg = flattenNode(slide, ctx, depth + 1);
          if (reg) childIds.push(reg);
        }
      }
      return registerElement(ctx, carouselId, {
        type: "Stack",
        props: { direction: "horizontal", gap: "md", wrap: true },
        ...(childIds.length > 0 ? { children: childIds } : {}),
        ...(slot ? { slot } : {}),
      });
    }

    if (typeName === "Sources") {
      const sourcesId = allocateElementId(ctx, preferredId, "sources");
      const rawSources = Array.isArray(rawProps.sources)
        ? rawProps.sources
        : Array.isArray(rawProps.items)
          ? rawProps.items
          : [];
      const safeItems: Array<{ title: string; url?: string; sourceName?: string }> = [];
      for (let i = 0; i < rawSources.length; i += 1) {
        const s = rawSources[i];
        if (!isPlainObject(s)) continue;
        const url = asOptionalString(s.url);
        if (url && !isSafeCatalogUrl(url)) {
          recordBlock(ctx, {
            component: "Sources",
            reason: "UNSAFE_URL",
            path: `items[${i}].url`,
            detail: `Blocked unsafe source URL "${url}".`,
          });
          continue;
        }
        safeItems.push({
          title: asString(s.title, `Source ${i + 1}`),
          ...(url ? { url } : {}),
          ...(asOptionalString(s.sourceName) ? { sourceName: asOptionalString(s.sourceName) } : {}),
        });
      }
      return registerElement(ctx, sourcesId, {
        type: "SourcesBar",
        props: { items: safeItems },
        ...(slot ? { slot } : {}),
      });
    }

    // ── Standard mapped / pass-through component conversion ────────────────
    const compatEntry = ctx.componentMap[typeName] ?? OPENUI_COMPONENT_COMPAT_MAP[typeName];
    const targetType = compatEntry?.targetType ?? typeName;

    // Extract children before running prop mapper
    const rawChildren = Array.isArray(rawProps.children) ? rawProps.children : undefined;
    const rawAction = rawProps.action;
    const rawRules = rawProps.rules;

    const propsWithoutChildren: Record<string, unknown> = {};
    for (const key of Object.keys(rawProps)) {
      if (FORBIDDEN_OBJECT_KEYS.has(key)) {
        recordBlock(ctx, {
          component: typeName,
          reason: "FORBIDDEN_KEY",
          path: key,
          detail: `Blocked prototype-pollution key "${key}" on component props.`,
        });
        continue;
      }
      if (key === "children" || key === "action" || key === "rules") continue;
      propsWithoutChildren[key] = rawProps[key];
    }

    // First sanitize raw props (catches forbidden keys, inline on*, unsafe URLs, $var bindings)
    const isBindableControl =
      targetType === "Input" ||
      targetType === "Textarea" ||
      targetType === "Select" ||
      targetType === "Slider" ||
      targetType === "Switch" ||
      targetType === "Checkbox" ||
      targetType === "SegmentedControl";

    const sanitizedRaw = sanitizeJsonValue(propsWithoutChildren, typeName, "", 0, ctx) as Record<
      string,
      unknown
    >;

    // Upgrade `$var` on value/checked props to `$bindState` for interactive inputs
    if (isBindableControl) {
      if (isPlainObject(rawProps.value) && typeof rawProps.value.$var === "string") {
        const ptr = toSafeStatePointer(rawProps.value.$var);
        if (ptr) sanitizedRaw.value = { $bindState: ptr };
      }
      if (isPlainObject(rawProps.checked) && typeof rawProps.checked.$var === "string") {
        const ptr = toSafeStatePointer(rawProps.checked.$var);
        if (ptr) sanitizedRaw.checked = { $bindState: ptr };
      }
    }

    // Run prop normalizer on sanitized props (or raw props for Table/Chart sub-nodes that contain ElementNodes)
    const needsRawElementNodes =
      typeName === "Table" ||
      typeName === "EditableTable" ||
      typeName === "EntityList" ||
      typeName === "Steps" ||
      typeName === "Select" ||
      typeName === "RadioGroup" ||
      typeName === "Chips" ||
      typeName.includes("Chart");

    const mappedProps = compatEntry?.mapProps
      ? compatEntry.mapProps(needsRawElementNodes ? rawProps : sanitizedRaw)
      : sanitizedRaw;

    // Final sanitization pass over mapped props to guarantee zero forbidden/unsafe output
    const finalProps = (sanitizeJsonValue(mappedProps, targetType, "", 0, ctx) ?? {}) as Record<
      string,
      unknown
    >;

    const elementId = allocateElementId(ctx, preferredId, targetType.toLowerCase());
    const childIds = rawChildren ? flattenChildArray(rawChildren, ctx, depth) : [];
    const validate = convertOpenUIRulesToValidate(rawRules);
    const onPress = convertOpenUIActionToTrigger(rawAction, targetType, ctx);

    return registerElement(ctx, elementId, {
      type: targetType,
      props: finalProps,
      ...(childIds.length > 0 ? { children: childIds } : {}),
      ...(validate ? { validate } : {}),
      ...(onPress ? { on: { press: onPress } } : {}),
      ...(slot ? { slot } : {}),
    });
  } finally {
    ctx.activeNodes.delete(node);
  }
}

function sanitizeStateDeclarations(
  stateDecls: Readonly<Record<string, unknown>> | undefined,
  ctx: ConversionContext
): Record<string, unknown> | undefined {
  if (!stateDecls || !isPlainObject(stateDecls)) return undefined;
  const out: Record<string, unknown> = {};
  for (const rawKey of Object.keys(stateDecls)) {
    const stripped = rawKey.startsWith("$") ? rawKey.slice(1) : rawKey;
    if (!stripped || FORBIDDEN_OBJECT_KEYS.has(rawKey) || FORBIDDEN_OBJECT_KEYS.has(stripped)) {
      recordBlock(ctx, {
        component: "$state",
        reason: "FORBIDDEN_KEY",
        path: rawKey,
        detail: `Stripped forbidden state declaration key "${rawKey}".`,
      });
      continue;
    }
    const cleaned = sanitizeJsonValue(stateDecls[rawKey], "$state", stripped, 0, ctx);
    if (cleaned !== undefined) {
      out[stripped] = cleaned;
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

/**
 * Converts an OpenUI `ParseResult` or root `OpenUIElementNode` into a hardened,
 * flat `ToneSpec` plus a detailed conversion & security audit report.
 */
export function fromOpenUIParseResultWithReport(
  input: OpenUIParseResult | OpenUIElementNode | null | undefined,
  options: FromOpenUIParseResultOptions = {}
): FromOpenUIConversionReport {
  const ctx: ConversionContext = {
    elements: {},
    activeNodes: new WeakSet(),
    usedIds: new Set(),
    mappedComponents: {},
    securityBlocks: [],
    maxDepth: options.maxDepth ?? MAX_SPEC_DEPTH,
    maxNodes: options.maxNodes ?? MAX_RENDER_NODES,
    componentMap: options.componentMap ?? OPENUI_COMPONENT_COMPAT_MAP,
    mergeLeadingCardHeader: options.mergeLeadingCardHeader ?? true,
    continueActionName: options.continueActionName ?? "notify",
    onSecurityBlock: options.onSecurityBlock,
    idCounter: 0,
    nodeCount: 0,
  };

  if (!input) {
    return {
      spec: { root: "", elements: {} },
      nodeCount: 0,
      mappedComponents: {},
      securityBlocks: [],
      incomplete: true,
    };
  }

  const rootNode = isOpenUIElementNode(input) ? input : input.root;
  const stateDecls = isOpenUIElementNode(input) ? undefined : input.stateDeclarations;
  const incomplete = isOpenUIElementNode(input)
    ? input.partial
    : Boolean(input.meta?.incomplete || rootNode?.partial);

  const state = sanitizeStateDeclarations(stateDecls, ctx);

  if (!rootNode || !isOpenUIElementNode(rootNode)) {
    return {
      spec: {
        root: "",
        elements: {},
        ...(state ? { state } : {}),
      },
      nodeCount: 0,
      mappedComponents: ctx.mappedComponents,
      securityBlocks: ctx.securityBlocks,
      incomplete: true,
    };
  }

  const rootId = flattenNode(rootNode, ctx, 0) ?? "";

  return {
    spec: {
      root: rootId,
      elements: ctx.elements,
      ...(state ? { state } : {}),
    },
    nodeCount: ctx.nodeCount,
    mappedComponents: ctx.mappedComponents,
    securityBlocks: ctx.securityBlocks,
    incomplete,
  };
}

/**
 * Flattens any OpenUI `ParseResult` or `ElementNode` tree into a production-safe
 * `ToneSpec` document — ready for Tone's React/Vue/Vanilla renderers, W3C WebMCP,
 * 8 IM/Email channels, and Swift/Kotlin/MiniProgram native renderers.
 */
export function fromOpenUIParseResult(
  input: OpenUIParseResult | OpenUIElementNode | null | undefined,
  options?: FromOpenUIParseResultOptions
): ToneSpec {
  return fromOpenUIParseResultWithReport(input, options).spec;
}
