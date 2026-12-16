/**
 * Layer 2 — Zero-prompt-change OpenUI compatibility mapping & AST-to-ToneSpec bridge.
 *
 * Maps 65+ built-in OpenUI component names and props losslessly onto Tone UI's
 * 58-component canonical `toneCatalog` schema and flattens arbitrary OpenUI
 * `ParseResult` / `ElementNode` trees into hardened `ToneSpec` documents that
 * pass `toneCatalog.validateSpec()` 100% and render cleanly in `ToneSpecRenderer`
 * + `toneRegistry` (unlocking W3C WebMCP, 8 IM/Email channels, and Swift/Kotlin/
 * MiniProgram native renderers).
 */

import {
  FORBIDDEN_OBJECT_KEYS,
  FORBIDDEN_PROP_KEYS,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  escapePointerSegment,
  isDynamicExpression,
  isInlineEventHandlerProp,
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

const CODE_LANGUAGES_SET: ReadonlySet<string> = new Set([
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
]);

const CODE_LANGUAGE_ALIASES: Readonly<Record<string, string>> = {
  typescript: "ts",
  javascript: "js",
  mjs: "js",
  cjs: "js",
  shell: "bash",
  zsh: "bash",
  console: "bash",
  shellscript: "bash",
  yml: "yaml",
  plaintext: "text",
  plain: "text",
  txt: "text",
  "": "text",
  py3: "py",
  golang: "go",
  mdown: "md",
  htm: "html",
  scss: "css",
  less: "css",
};

function normalizeCodeLanguage(raw: unknown): string {
  if (typeof raw !== "string") return "text";
  const lower = raw.trim().toLowerCase();
  if (CODE_LANGUAGES_SET.has(lower)) return lower;
  if (Object.hasOwn(CODE_LANGUAGE_ALIASES, lower)) {
    return CODE_LANGUAGE_ALIASES[lower]!;
  }
  return "text";
}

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

function normalizeTimelineTone(
  raw: unknown
): "neutral" | "success" | "info" | "warning" | "danger" | undefined {
  if (typeof raw !== "string") return undefined;
  const lower = raw.trim().toLowerCase();
  if (lower === "error" || lower === "danger" || lower === "destructive" || lower === "critical") {
    return "danger";
  }
  if (lower === "warn" || lower === "warning" || lower === "caution") return "warning";
  if (lower === "success" || lower === "ok" || lower === "positive") return "success";
  if (lower === "info" || lower === "informational") return "info";
  if (lower === "neutral") return "neutral";
  return undefined;
}

function normalizeBadgeTone(
  raw: unknown
): "neutral" | "accent" | "info" | "success" | "warning" | "destructive" | "ai" {
  if (typeof raw === "string" && raw.trim().toLowerCase() === "accent") return "accent";
  return normalizeTone(raw);
}

function normalizeKpiDeltaTone(raw: unknown): "success" | "danger" | "neutral" | undefined {
  if (typeof raw !== "string") return undefined;
  const lower = raw.trim().toLowerCase();
  if (lower === "up" || lower === "positive" || lower === "success" || lower === "increase") {
    return "success";
  }
  if (
    lower === "down" ||
    lower === "negative" ||
    lower === "danger" ||
    lower === "destructive" ||
    lower === "error" ||
    lower === "decrease"
  ) {
    return "danger";
  }
  if (lower === "neutral" || lower === "flat") return "neutral";
  return undefined;
}

function normalizeStatusKind(
  raw: unknown
): "empty" | "404" | "403" | "500" | "offline" | "rate-limited" {
  if (typeof raw === "number") {
    if (raw === 404) return "404";
    if (raw === 403 || raw === 401) return "403";
    if (raw >= 500) return "500";
    if (raw === 429) return "rate-limited";
    return "empty";
  }
  if (typeof raw !== "string") return "empty";
  const lower = raw.trim().toLowerCase();
  if (
    lower === "empty" ||
    lower === "404" ||
    lower === "403" ||
    lower === "500" ||
    lower === "offline" ||
    lower === "rate-limited"
  ) {
    return lower;
  }
  if (lower === "not-found" || lower === "not_found") return "404";
  if (lower === "forbidden" || lower === "unauthorized" || lower === "401") return "403";
  if (
    lower === "error" ||
    lower === "destructive" ||
    lower === "server-error" ||
    lower === "failed"
  ) {
    return "500";
  }
  if (lower === "rate_limited" || lower === "ratelimited" || lower === "429") {
    return "rate-limited";
  }
  if (lower === "disconnected") return "offline";
  return "empty";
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

function asNonEmptyString(value: unknown, fallback: string): string {
  if (typeof value === "string" && value.length > 0) return value;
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

function isOpenUIBindingObject(value: unknown): boolean {
  if (!isPlainObject(value)) return false;
  return (
    isDynamicExpression(value) ||
    typeof value.$var === "string" ||
    (value.type === "reactive" && typeof value.name === "string")
  );
}

function asOptionalStringOrBinding(value: unknown): unknown {
  if (value === undefined || value === null) return undefined;
  if (isOpenUIBindingObject(value)) return value;
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return undefined;
}

function asBooleanOrBinding(value: unknown, defaultValue: boolean): unknown {
  if (isOpenUIBindingObject(value)) return value;
  if (typeof value === "boolean") return value;
  return defaultValue;
}

function slugifyColumnKey(label: string, idx: number): string {
  const slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!slug || FORBIDDEN_OBJECT_KEYS.has(slug)) return `col_${idx}`;
  return slug;
}

function extractSafeDomain(url: string | undefined, explicit: unknown): string {
  const fromExplicit = asOptionalString(explicit);
  if (fromExplicit) return fromExplicit;
  if (url) {
    try {
      const parsed = new URL(url);
      if (parsed.hostname) return parsed.hostname;
    } catch {
      return "local";
    }
  }
  return "source";
}

function makeUniqueSeriesId(
  preferred: unknown,
  label: string,
  idx: number,
  used: Set<string>
): string {
  const raw = asOptionalString(preferred);
  let base = raw && !FORBIDDEN_OBJECT_KEYS.has(raw) ? raw : slugifyColumnKey(label, idx);
  if (!base) base = `series_${idx + 1}`;
  if (!used.has(base)) {
    used.add(base);
    return base;
  }
  let suffix = 2;
  while (used.has(`${base}_${suffix}`)) {
    suffix += 1;
  }
  const unique = `${base}_${suffix}`;
  used.add(unique);
  return unique;
}

// ── Canonical Chart Normalizers (100% aligned with catalog-extended.ts) ──────

interface CanonicalSeriesInput {
  readonly id: string;
  readonly label: string;
  readonly data: number[];
  readonly colorVar?: string;
  readonly area?: boolean;
  readonly dashed?: boolean;
}

function extractLabelsAndSeries(rawProps: Record<string, unknown>): {
  readonly labels: string[];
  readonly series: CanonicalSeriesInput[];
} {
  const usedIds = new Set<string>();

  // Case 1: Scatter-style datasets [{ name, data: [{ x, y }] }] or series with { x, y } points
  const rawDatasets = Array.isArray(rawProps.datasets)
    ? rawProps.datasets
    : Array.isArray(rawProps.series) &&
        rawProps.series.some((s) => {
          const p = isOpenUIElementNode(s) ? s.props : isPlainObject(s) ? s : null;
          const pts = p?.data ?? p?.points;
          return Array.isArray(pts) && pts.some((pt) => isPlainObject(pt) && "y" in pt);
        })
      ? rawProps.series
      : null;

  if (rawDatasets) {
    const labelList: string[] = [];
    const labelSet = new Set<string>();
    const extracted: Array<{
      label: string;
      id?: string;
      colorVar?: string;
      points: Array<{ x: string; y: number }>;
    }> = [];

    for (let i = 0; i < rawDatasets.length; i += 1) {
      const entry = rawDatasets[i];
      const p = isOpenUIElementNode(entry) ? entry.props : isPlainObject(entry) ? entry : null;
      if (!p) continue;
      const sLabel = asNonEmptyString(p.label ?? p.name ?? p.category, `Series ${i + 1}`);
      const rawPts = Array.isArray(p.data) ? p.data : Array.isArray(p.points) ? p.points : [];
      const points: Array<{ x: string; y: number }> = [];
      for (let j = 0; j < rawPts.length; j += 1) {
        const pt = rawPts[j];
        if (isPlainObject(pt)) {
          const xLabel = asString(pt.x ?? pt.label ?? pt.category, String(j + 1));
          const yVal = asOptionalNumber(pt.y ?? pt.value) ?? 0;
          if (!labelSet.has(xLabel)) {
            labelSet.add(xLabel);
            labelList.push(xLabel);
          }
          points.push({ x: xLabel, y: yVal });
        } else {
          const xLabel = String(j + 1);
          if (!labelSet.has(xLabel)) {
            labelSet.add(xLabel);
            labelList.push(xLabel);
          }
          points.push({ x: xLabel, y: asOptionalNumber(pt) ?? 0 });
        }
      }
      extracted.push({
        label: sLabel,
        id: asOptionalString(p.id ?? p.key),
        colorVar: asOptionalString(p.colorVar),
        points,
      });
    }

    const labels =
      Array.isArray(rawProps.labels) && rawProps.labels.length > 0
        ? rawProps.labels.map((l) => asString(l))
        : labelList;

    const series: CanonicalSeriesInput[] = extracted.map((s, idx) => {
      const byX = new Map(s.points.map((pt) => [pt.x, pt.y]));
      return {
        id: makeUniqueSeriesId(s.id, s.label, idx, usedIds),
        label: s.label,
        data: labels.map((lbl, j) => byX.get(lbl) ?? s.points[j]?.y ?? 0),
        ...(s.colorVar ? { colorVar: s.colorVar } : {}),
      };
    });

    if (series.length > 0) {
      return { labels, series };
    }
  }

  // Case 2: OpenUI / canonical column-oriented { labels / categories / axes, series: [...] }
  const rawLabels = Array.isArray(rawProps.labels)
    ? rawProps.labels
    : Array.isArray(rawProps.categories)
      ? rawProps.categories
      : Array.isArray(rawProps.axes)
        ? rawProps.axes
        : null;

  const rawSeries = Array.isArray(rawProps.series) ? rawProps.series : null;
  if (rawSeries && rawSeries.length > 0 && !Array.isArray(rawProps.data)) {
    const series: CanonicalSeriesInput[] = [];
    for (let i = 0; i < rawSeries.length; i += 1) {
      const entry = rawSeries[i];
      const propsObj = isOpenUIElementNode(entry)
        ? entry.props
        : isPlainObject(entry)
          ? entry
          : null;
      if (!propsObj) continue;
      const label = asNonEmptyString(
        propsObj.label ?? propsObj.category ?? propsObj.name,
        `Series ${i + 1}`
      );
      const id = makeUniqueSeriesId(propsObj.id ?? propsObj.key, label, i, usedIds);
      const rawNums = Array.isArray(propsObj.data)
        ? propsObj.data
        : Array.isArray(propsObj.values)
          ? propsObj.values
          : [];
      const data = rawNums.map((v) => asOptionalNumber(v) ?? 0);
      series.push({
        id,
        label,
        data,
        ...(asOptionalString(propsObj.colorVar)
          ? { colorVar: asOptionalString(propsObj.colorVar) }
          : {}),
        ...(typeof propsObj.area === "boolean" ? { area: propsObj.area } : {}),
        ...(typeof propsObj.dashed === "boolean" ? { dashed: propsObj.dashed } : {}),
      });
    }

    const maxLen = Math.max(rawLabels?.length ?? 0, ...series.map((s) => s.data.length), 0);
    const labels: string[] = [];
    for (let i = 0; i < maxLen; i += 1) {
      labels.push(rawLabels && rawLabels[i] !== undefined ? asString(rawLabels[i]) : String(i + 1));
    }

    if (series.length > 0) {
      return { labels, series };
    }
  }

  // Case 3: Row-oriented { data: [{ label/x/category, value, ... }], series?: [{ id/key, label }] }
  if (Array.isArray(rawProps.data)) {
    const rows = rawProps.data.filter((d): d is Record<string, unknown> => isPlainObject(d));
    const labels = rows.map((row, idx) =>
      asString(row.label ?? row.category ?? row.name ?? row.x, String(idx + 1))
    );

    if (rawSeries && rawSeries.length > 0) {
      const series: CanonicalSeriesInput[] = [];
      for (let i = 0; i < rawSeries.length; i += 1) {
        const entry = rawSeries[i];
        const propsObj = isOpenUIElementNode(entry)
          ? entry.props
          : isPlainObject(entry)
            ? entry
            : null;
        if (!propsObj) continue;
        const fieldKey = asOptionalString(propsObj.key ?? propsObj.id) ?? `series_${i + 1}`;
        const label = asNonEmptyString(
          propsObj.label ?? propsObj.name ?? propsObj.category,
          fieldKey
        );
        const id = makeUniqueSeriesId(propsObj.id ?? propsObj.key, label, i, usedIds);
        const data = rows.map((row) => asOptionalNumber(row[fieldKey] ?? row.value) ?? 0);
        series.push({
          id,
          label,
          data,
          ...(asOptionalString(propsObj.colorVar)
            ? { colorVar: asOptionalString(propsObj.colorVar) }
            : {}),
          ...(typeof propsObj.area === "boolean" ? { area: propsObj.area } : {}),
          ...(typeof propsObj.dashed === "boolean" ? { dashed: propsObj.dashed } : {}),
        });
      }
      if (series.length > 0) return { labels, series };
    }

    // Infer numeric keys from rows (or fallback to `value` / `y`)
    const numericKeys: string[] = [];
    const ignoredKeys = new Set(["label", "category", "name", "x", "color", "series"]);
    for (const row of rows) {
      for (const key of Object.keys(row)) {
        if (ignoredKeys.has(key) || FORBIDDEN_OBJECT_KEYS.has(key)) continue;
        if (asOptionalNumber(row[key]) !== undefined && !numericKeys.includes(key)) {
          numericKeys.push(key);
        }
      }
    }

    if (numericKeys.length > 0) {
      const series: CanonicalSeriesInput[] = numericKeys.map((key, idx) => ({
        id: makeUniqueSeriesId(key, key, idx, usedIds),
        label: key === "value" || key === "y" ? "Value" : key,
        data: rows.map((row) => asOptionalNumber(row[key]) ?? 0),
      }));
      return { labels, series };
    }
  }

  // Case 4: Simple { labels, values }
  if (rawLabels || Array.isArray(rawProps.values)) {
    const values = Array.isArray(rawProps.values)
      ? rawProps.values.map((v) => asOptionalNumber(v) ?? 0)
      : [];
    const count = Math.max(rawLabels?.length ?? 0, values.length);
    const labels = Array.from({ length: count }, (_, i) =>
      rawLabels && rawLabels[i] !== undefined ? asString(rawLabels[i]) : String(i + 1)
    );
    return {
      labels,
      series: [
        {
          id: "series_1",
          label: asNonEmptyString(rawProps.label ?? rawProps.name, "Value"),
          data: labels.map((_, i) => values[i] ?? 0),
        },
      ],
    };
  }

  // Safe non-empty fallback so `series.min(1)` always passes strict validation
  return {
    labels: [],
    series: [{ id: "series_1", label: "Series 1", data: [] }],
  };
}

function normalizeBarChartProps(
  rawProps: Record<string, unknown>,
  defaults?: {
    readonly orientation?: "vertical" | "horizontal";
    readonly stacked?: boolean;
    readonly showLegend?: boolean;
  }
): Record<string, unknown> {
  const { labels, series } = extractLabelsAndSeries(rawProps);
  const canonicalSeries = series.map((s) => ({
    id: s.id,
    label: s.label,
    data: s.data,
    ...(s.colorVar ? { colorVar: s.colorVar } : {}),
  }));

  const height = asOptionalNumber(rawProps.height);
  const barRadius = asOptionalNumber(rawProps.barRadius);
  const orientation =
    rawProps.orientation === "horizontal" || rawProps.orientation === "vertical"
      ? rawProps.orientation
      : defaults?.orientation;
  const stacked =
    typeof rawProps.stacked === "boolean"
      ? rawProps.stacked
      : rawProps.variant === "stacked"
        ? true
        : defaults?.stacked;
  const showLegend =
    typeof rawProps.showLegend === "boolean" ? rawProps.showLegend : defaults?.showLegend;

  return {
    labels,
    series: canonicalSeries,
    ...(height !== undefined && height > 0 ? { height } : {}),
    ...(orientation ? { orientation } : {}),
    ...(typeof rawProps.showGrid === "boolean" ? { showGrid: rawProps.showGrid } : {}),
    ...(showLegend !== undefined ? { showLegend } : {}),
    ...(barRadius !== undefined && barRadius >= 0 ? { barRadius } : {}),
    ...(stacked !== undefined ? { stacked } : {}),
    ...(typeof rawProps.normalized === "boolean" ? { normalized: rawProps.normalized } : {}),
    ...(typeof rawProps.showValues === "boolean" ? { showValues: rawProps.showValues } : {}),
    ...(asOptionalString(rawProps.ariaLabel)
      ? { ariaLabel: asOptionalString(rawProps.ariaLabel) }
      : {}),
    ...(asOptionalString(rawProps.emptyLabel)
      ? { emptyLabel: asOptionalString(rawProps.emptyLabel) }
      : {}),
  };
}

function normalizeLineAreaChartProps(
  rawProps: Record<string, unknown>,
  options: { readonly forceArea?: boolean; readonly showLegend?: boolean } = {}
): Record<string, unknown> {
  const { labels, series } = extractLabelsAndSeries(rawProps);
  const canonicalSeries = series.map((s) => {
    const resolvedArea = options.forceArea !== undefined ? options.forceArea : s.area;
    return {
      id: s.id,
      label: s.label,
      data: s.data,
      ...(s.colorVar ? { colorVar: s.colorVar } : {}),
      ...(resolvedArea !== undefined ? { area: resolvedArea } : {}),
      ...(s.dashed !== undefined ? { dashed: s.dashed } : {}),
    };
  });

  const height = asOptionalNumber(rawProps.height);
  const curve =
    rawProps.curve === "smooth" || rawProps.curve === "linear" || rawProps.curve === "step"
      ? rawProps.curve
      : undefined;
  const showLegend =
    typeof rawProps.showLegend === "boolean" ? rawProps.showLegend : options.showLegend;

  return {
    labels,
    series: canonicalSeries,
    ...(height !== undefined && height > 0 ? { height } : {}),
    ...(typeof rawProps.showGrid === "boolean" ? { showGrid: rawProps.showGrid } : {}),
    ...(showLegend !== undefined ? { showLegend } : {}),
    ...(typeof rawProps.smooth === "boolean" ? { smooth: rawProps.smooth } : {}),
    ...(curve ? { curve } : {}),
    ...(typeof rawProps.stacked === "boolean" ? { stacked: rawProps.stacked } : {}),
    ...(asOptionalString(rawProps.ariaLabel)
      ? { ariaLabel: asOptionalString(rawProps.ariaLabel) }
      : {}),
    ...(asOptionalString(rawProps.emptyLabel)
      ? { emptyLabel: asOptionalString(rawProps.emptyLabel) }
      : {}),
  };
}

function extractProportionalSegments(
  rawProps: Record<string, unknown>,
  includeDetail: boolean
): Array<{
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly colorVar?: string;
  readonly detail?: string;
}> {
  const segments: Array<{
    readonly id: string;
    readonly label: string;
    readonly value: number;
    readonly colorVar?: string;
    readonly detail?: string;
  }> = [];
  const usedIds = new Set<string>();

  const pushEntry = (entry: Record<string, unknown>, idx: number) => {
    const label = asNonEmptyString(
      entry.label ?? entry.category ?? entry.name,
      `Segment ${idx + 1}`
    );
    const id = makeUniqueSeriesId(entry.id ?? entry.key, label, idx, usedIds);
    const value = asOptionalNumber(entry.value) ?? 0;
    const colorVar = asOptionalString(entry.colorVar);
    const detail = includeDetail ? asOptionalString(entry.detail ?? entry.description) : undefined;
    segments.push({
      id,
      label,
      value,
      ...(colorVar ? { colorVar } : {}),
      ...(detail ? { detail } : {}),
    });
  };

  const listSource = Array.isArray(rawProps.segments)
    ? rawProps.segments
    : Array.isArray(rawProps.slices)
      ? rawProps.slices
      : Array.isArray(rawProps.items)
        ? rawProps.items
        : Array.isArray(rawProps.data)
          ? rawProps.data
          : null;

  if (listSource) {
    for (let i = 0; i < listSource.length; i += 1) {
      const item = listSource[i];
      const propsObj = isOpenUIElementNode(item) ? item.props : isPlainObject(item) ? item : null;
      if (!propsObj) continue;
      pushEntry(propsObj, i);
    }
  } else if (Array.isArray(rawProps.labels) || Array.isArray(rawProps.values)) {
    const labels = Array.isArray(rawProps.labels) ? rawProps.labels : [];
    const values = Array.isArray(rawProps.values) ? rawProps.values : [];
    const count = Math.max(labels.length, values.length);
    for (let i = 0; i < count; i += 1) {
      const label = asNonEmptyString(labels[i], `Segment ${i + 1}`);
      const id = makeUniqueSeriesId(undefined, label, i, usedIds);
      segments.push({
        id,
        label,
        value: asOptionalNumber(values[i]) ?? 0,
      });
    }
  }

  if (segments.length === 0) {
    segments.push({ id: "seg_1", label: "Total", value: 0 });
  }
  return segments;
}

/**
 * Normalizes OpenUI 1D Pie/Donut/Radial chart payloads into canonical Tone `DonutChart`.
 */
function normalizeDonutChartProps(rawProps: Record<string, unknown>): Record<string, unknown> {
  const segments = extractProportionalSegments(rawProps, false);
  const size = asOptionalNumber(rawProps.size);
  const thickness = asOptionalNumber(rawProps.thickness);
  const out: Record<string, unknown> = {
    segments,
    showLegend: typeof rawProps.showLegend === "boolean" ? rawProps.showLegend : true,
  };
  if (size !== undefined && size > 0) out.size = size;
  if (thickness !== undefined && thickness > 0) out.thickness = thickness;
  if (typeof rawProps.centerLabel === "string") out.centerLabel = rawProps.centerLabel;
  if (typeof rawProps.centerValue === "string" || typeof rawProps.centerValue === "number") {
    out.centerValue = rawProps.centerValue;
  }
  if (asOptionalString(rawProps.emptyLabel)) out.emptyLabel = asOptionalString(rawProps.emptyLabel);
  return out;
}

function normalizeBreakdownBarProps(rawProps: Record<string, unknown>): Record<string, unknown> {
  const segments = extractProportionalSegments(rawProps, true);
  const total = asOptionalNumber(rawProps.total);
  const height = asOptionalNumber(rawProps.height);
  return {
    segments,
    ...(total !== undefined && total > 0 ? { total } : {}),
    ...(asOptionalString(rawProps.title) ? { title: asOptionalString(rawProps.title) } : {}),
    ...(typeof rawProps.showTotal === "boolean" ? { showTotal: rawProps.showTotal } : {}),
    ...(height !== undefined && height > 0 ? { height } : {}),
    showLegend: typeof rawProps.showLegend === "boolean" ? rawProps.showLegend : true,
    ...(typeof rawProps.showPercent === "boolean" ? { showPercent: rawProps.showPercent } : {}),
    ...(rawProps.activeId === null || typeof rawProps.activeId === "string"
      ? { activeId: rawProps.activeId }
      : {}),
    ...(asOptionalString(rawProps.ariaLabel)
      ? { ariaLabel: asOptionalString(rawProps.ariaLabel) }
      : {}),
    ...(asOptionalString(rawProps.emptyLabel)
      ? { emptyLabel: asOptionalString(rawProps.emptyLabel) }
      : {}),
  };
}

// ── Canonical Table Normalizer ───────────────────────────────────────────────

function extractPlainCellValue(cell: unknown): string | number | boolean | null {
  if (cell === null) return null;
  if (cell === undefined) return "";
  if (typeof cell === "string" || typeof cell === "boolean") return cell;
  if (typeof cell === "number") return Number.isFinite(cell) ? cell : "";
  if (isOpenUIElementNode(cell)) {
    const p = cell.props;
    const text = p.text ?? p.label ?? p.title ?? p.value ?? p.content;
    if (typeof text === "string" || typeof text === "number" || typeof text === "boolean") {
      return text;
    }
    return cell.typeName;
  }
  try {
    return JSON.stringify(cell) ?? "";
  } catch {
    return typeof cell === "symbol" || typeof cell === "bigint" ? cell.toString() : "";
  }
}

/**
 * Normalizes OpenUI column-oriented `Table([Col(label, data, type)])`,
 * row-oriented `Table(cols, rows)`, and `EditableTable` into canonical
 * Tone `DataTable({ columns: [{ id, header, accessorKey, align? }], rows })`.
 */
function normalizeTableProps(rawProps: Record<string, unknown>): Record<string, unknown> {
  const rawCols = Array.isArray(rawProps.columns) ? rawProps.columns : [];
  const columns: Array<{
    readonly id: string;
    readonly header: string;
    readonly accessorKey: string;
    readonly align?: "left" | "right";
    readonly sortable?: boolean;
    readonly hideBelowMd?: boolean;
  }> = [];
  const colDataArrays: Array<readonly unknown[] | null> = [];
  const usedColIds = new Set<string>();

  for (let i = 0; i < rawCols.length; i += 1) {
    const col = rawCols[i];
    if (typeof col === "string") {
      const id = makeUniqueSeriesId(undefined, col, i, usedColIds);
      columns.push({ id, header: col || `Column ${i + 1}`, accessorKey: id });
      colDataArrays.push(null);
      continue;
    }
    const propsObj = isOpenUIElementNode(col) ? col.props : isPlainObject(col) ? col : null;
    if (!propsObj) continue;
    const header = asNonEmptyString(
      propsObj.header ?? propsObj.label ?? propsObj.key ?? propsObj.id,
      `Column ${i + 1}`
    );
    const rawKey = asOptionalString(propsObj.accessorKey ?? propsObj.key ?? propsObj.id);
    const id = makeUniqueSeriesId(propsObj.id ?? rawKey, header, i, usedColIds);
    const accessorKey = rawKey && !FORBIDDEN_OBJECT_KEYS.has(rawKey) ? rawKey : id;
    const rawAlign = asOptionalString(propsObj.align)?.toLowerCase();
    const align: "left" | "right" | undefined =
      rawAlign === "left" || rawAlign === "right"
        ? rawAlign
        : propsObj.type === "number"
          ? "right"
          : undefined;
    columns.push({
      id,
      header,
      accessorKey,
      ...(align ? { align } : {}),
      ...(typeof propsObj.sortable === "boolean" ? { sortable: propsObj.sortable } : {}),
      ...(typeof propsObj.hideBelowMd === "boolean" ? { hideBelowMd: propsObj.hideBelowMd } : {}),
    });
    colDataArrays.push(Array.isArray(propsObj.data) ? propsObj.data : null);
  }

  const finalCols =
    columns.length > 0 ? columns : [{ id: "value", header: "Value", accessorKey: "value" }];

  const rows: Record<string, string | number | boolean | null>[] = [];
  const hasColumnarData = colDataArrays.some((arr) => arr !== null && arr.length > 0);

  if (hasColumnarData) {
    const rowCount = Math.max(...colDataArrays.map((arr) => arr?.length ?? 0), 0);
    for (let r = 0; r < rowCount; r += 1) {
      const row: Record<string, string | number | boolean | null> = {};
      for (let c = 0; c < finalCols.length; c += 1) {
        const cell = colDataArrays[c]?.[r];
        row[finalCols[c]!.accessorKey] = extractPlainCellValue(cell);
      }
      rows.push(row);
    }
  } else if (Array.isArray(rawProps.rows)) {
    for (const rawRow of rawProps.rows) {
      if (Array.isArray(rawRow)) {
        const row: Record<string, string | number | boolean | null> = {};
        for (let c = 0; c < finalCols.length; c += 1) {
          row[finalCols[c]!.accessorKey] = extractPlainCellValue(rawRow[c]);
        }
        rows.push(row);
      } else if (isPlainObject(rawRow)) {
        const row: Record<string, string | number | boolean | null> = {};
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
      const row: Record<string, string | number | boolean | null> = {};
      if (typeof entry.id === "string" || typeof entry.id === "number") {
        row.id = entry.id;
      }
      if (Array.isArray(entry.values)) {
        for (let c = 0; c < finalCols.length; c += 1) {
          row[finalCols[c]!.accessorKey] = extractPlainCellValue(entry.values[c]);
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

  const pageSize = asOptionalNumber(rawProps.pageSize);
  const mobileView =
    rawProps.mobileView === "cards" || rawProps.mobileView === "scroll"
      ? rawProps.mobileView
      : undefined;

  return {
    columns: finalCols,
    rows,
    ...(asOptionalString(rawProps.rowIdKey)
      ? { rowIdKey: asOptionalString(rawProps.rowIdKey) }
      : {}),
    ...(asOptionalString(rawProps.searchPlaceholder)
      ? { searchPlaceholder: asOptionalString(rawProps.searchPlaceholder) }
      : {}),
    ...(asOptionalStringOrBinding(rawProps.searchValue) !== undefined
      ? { searchValue: asOptionalStringOrBinding(rawProps.searchValue) }
      : {}),
    ...(typeof rawProps.selectable === "boolean" ? { selectable: rawProps.selectable } : {}),
    ...(Array.isArray(rawProps.selectedIds)
      ? { selectedIds: rawProps.selectedIds.filter((s): s is string => typeof s === "string") }
      : {}),
    ...(pageSize !== undefined && pageSize >= 1 && pageSize <= 100
      ? { pageSize: Math.round(pageSize) }
      : {}),
    ...(asOptionalString(rawProps.emptyTitle)
      ? { emptyTitle: asOptionalString(rawProps.emptyTitle) }
      : {}),
    ...(mobileView ? { mobileView } : {}),
    ...(typeof rawProps.loading === "boolean" ? { loading: rawProps.loading } : {}),
    ...(typeof rawProps.enableColumnVisibility === "boolean"
      ? { enableColumnVisibility: rawProps.enableColumnVisibility }
      : {}),
  };
}

// ── Canonical KPI / Timeline / AI Normalizers ────────────────────────────────

function normalizeKpiCardProps(rawProps: Record<string, unknown>): Record<string, unknown> {
  const trendObj = isPlainObject(rawProps.trend) ? rawProps.trend : undefined;
  const label = asNonEmptyString(
    rawProps.label ?? rawProps.title ?? rawProps.subtext ?? rawProps.name,
    "Metric"
  );
  const value =
    typeof rawProps.value === "number" && Number.isFinite(rawProps.value)
      ? rawProps.value
      : asString(rawProps.value, "0");
  const delta = asOptionalString(rawProps.delta ?? trendObj?.value);
  const deltaTone = normalizeKpiDeltaTone(
    rawProps.deltaTone ?? rawProps.trend ?? trendObj?.direction
  );
  const comparison = asOptionalString(
    rawProps.comparison ??
      rawProps.subtitle ??
      (rawProps.previousValue !== undefined ? `Was ${asString(rawProps.previousValue)}` : undefined)
  );
  const decimals = asOptionalNumber(rawProps.decimals);
  const sparkline = Array.isArray(rawProps.sparkline)
    ? rawProps.sparkline.map((n) => asOptionalNumber(n)).filter((n): n is number => n !== undefined)
    : undefined;

  return {
    label,
    value,
    ...(asOptionalString(rawProps.prefix) ? { prefix: asOptionalString(rawProps.prefix) } : {}),
    ...(asOptionalString(rawProps.suffix) ? { suffix: asOptionalString(rawProps.suffix) } : {}),
    ...(decimals !== undefined && decimals >= 0 && decimals <= 6
      ? { decimals: Math.round(decimals) }
      : {}),
    ...(delta ? { delta } : {}),
    ...(deltaTone ? { deltaTone } : {}),
    ...(comparison ? { comparison } : {}),
    ...(sparkline && sparkline.length > 0 ? { sparkline } : {}),
    ...(asOptionalString(rawProps.footer) ? { footer: asOptionalString(rawProps.footer) } : {}),
    ...(asOptionalString(rawProps.href) ? { href: asOptionalString(rawProps.href) } : {}),
    ...(rawProps.appearance === "default" || rawProps.appearance === "hero"
      ? { appearance: rawProps.appearance }
      : {}),
    ...(rawProps.variant === "default" || rawProps.variant === "subtle"
      ? { variant: rawProps.variant }
      : {}),
    ...(typeof rawProps.loading === "boolean" ? { loading: rawProps.loading } : {}),
  };
}

function normalizeTimelineProps(rawProps: Record<string, unknown>): Record<string, unknown> {
  const rawItems = Array.isArray(rawProps.items) ? rawProps.items : [];
  const items = rawItems
    .map((it) => (isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null))
    .filter((it): it is Record<string, unknown> => it !== null)
    .map((it, i) => {
      const tone = normalizeTimelineTone(it.tone ?? it.variant ?? it.status);
      const detail = asOptionalString(it.detail ?? it.details ?? it.description);
      return {
        id: asNonEmptyString(it.id, `item-${i}`),
        title: asNonEmptyString(it.title ?? it.label, `Step ${i + 1}`),
        time: asString(it.time ?? it.timestamp ?? it.date, ""),
        ...(detail ? { detail } : {}),
        ...(asOptionalString(it.badge) ? { badge: asOptionalString(it.badge) } : {}),
        ...(asOptionalString(it.meta) ? { meta: asOptionalString(it.meta) } : {}),
        ...(tone ? { tone } : {}),
      };
    });

  return {
    items: items.length > 0 ? items : [{ id: "item-0", title: "Step 1", time: "" }],
    ...(typeof rawProps.animateOnMount === "boolean"
      ? { animateOnMount: rawProps.animateOnMount }
      : {}),
  };
}

function normalizeSliderValue(rawVal: unknown): unknown {
  if (rawVal === undefined || rawVal === null) return undefined;
  if (isOpenUIBindingObject(rawVal)) return rawVal;
  if (Array.isArray(rawVal)) {
    const nums = rawVal.map((v) => asOptionalNumber(v)).filter((v): v is number => v !== undefined);
    if (nums.length === 1) return nums[0]!;
    if (nums.length >= 2) return [nums[0]!, nums[1]!];
    return undefined;
  }
  return asOptionalNumber(rawVal);
}

/**
 * Exhaustive zero-prompt-change compatibility table mapping 65+ built-in OpenUI
 * component names onto Tone UI's 58-component canonical `toneCatalog`.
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
  ChartCard: {
    targetType: "ChartCard",
    description: "OpenUI ChartCard(children, title, subtitle/description) → Tone ChartCard",
    mapProps: (p) => ({
      title: asNonEmptyString(p.title, "Chart"),
      ...(asOptionalString(p.subtitle ?? p.description)
        ? { subtitle: asOptionalString(p.subtitle ?? p.description) }
        : {}),
      ...(typeof p.metric === "string" || typeof p.metric === "number" ? { metric: p.metric } : {}),
      ...(asOptionalString(p.delta) ? { delta: asOptionalString(p.delta) } : {}),
      ...(normalizeKpiDeltaTone(p.deltaTone)
        ? { deltaTone: normalizeKpiDeltaTone(p.deltaTone) }
        : {}),
      ...(asOptionalString(p.footer) ? { footer: asOptionalString(p.footer) } : {}),
      ...(typeof p.loading === "boolean" ? { loading: p.loading } : {}),
      ...(typeof p.empty === "boolean" ? { empty: p.empty } : {}),
    }),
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
    description: "OpenUI Table(columns, rows?) → canonical Tone DataTable(columns, rows)",
    mapProps: normalizeTableProps,
  },
  DataTable: {
    targetType: "DataTable",
    description: "Tone/OpenUI DataTable → canonical Tone DataTable(columns, rows)",
    mapProps: normalizeTableProps,
  },
  EditableTable: {
    targetType: "DataTable",
    description:
      "OpenUI EditableTable(name, columns, data) → canonical Tone DataTable(columns, rows)",
    mapProps: normalizeTableProps,
  },
  EntityList: {
    targetType: "DataTable",
    description: "OpenUI EntityList(rows) → canonical Tone DataTable(Field/Value columns)",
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
          { id: "label", header: "Field", accessorKey: "label" },
          { id: "value", header: "Value", accessorKey: "value" },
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
    description: "OpenUI Steps(items) → canonical Tone Timeline(items)",
    mapProps: normalizeTimelineProps,
  },
  Timeline: {
    targetType: "Timeline",
    description: "OpenUI/Tone Timeline(items) → canonical Tone Timeline(items)",
    mapProps: normalizeTimelineProps,
  },
  StepsItem: {
    targetType: "Timeline",
    description: "OpenUI StepsItem(title, details?) → canonical Tone Timeline single entry",
    mapProps: (p) => normalizeTimelineProps({ items: [p] }),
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
      const val = asOptionalStringOrBinding(p.value);
      return {
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(val !== undefined ? { value: val } : {}),
        ...(asOptionalString(p.placeholder)
          ? { placeholder: asOptionalString(p.placeholder) }
          : {}),
        ...(rawType && allowedTypes.has(rawType) ? { type: rawType } : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
        ...(asOptionalBoolean(p.clearable) !== undefined ? { clearable: p.clearable } : {}),
        ...(asOptionalString(p.ariaLabel) ? { ariaLabel: asOptionalString(p.ariaLabel) } : {}),
      };
    },
  },
  TextArea: {
    targetType: "Textarea",
    description: "OpenUI TextArea(name, placeholder, rows, rules, value) → Tone Textarea",
    mapProps: (p) => {
      const rows = asOptionalNumber(p.rows);
      const val = asOptionalStringOrBinding(p.value);
      return {
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(val !== undefined ? { value: val } : {}),
        ...(asOptionalString(p.placeholder)
          ? { placeholder: asOptionalString(p.placeholder) }
          : {}),
        ...(rows !== undefined && rows >= 1 && rows <= 24 ? { rows: Math.round(rows) } : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
        ...(asOptionalString(p.ariaLabel) ? { ariaLabel: asOptionalString(p.ariaLabel) } : {}),
      };
    },
  },
  Textarea: {
    targetType: "Textarea",
    description: "Tone/OpenUI Textarea → canonical Tone Textarea",
    mapProps: (p) => {
      const rows = asOptionalNumber(p.rows);
      const val = asOptionalStringOrBinding(p.value);
      return {
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(val !== undefined ? { value: val } : {}),
        ...(asOptionalString(p.placeholder)
          ? { placeholder: asOptionalString(p.placeholder) }
          : {}),
        ...(rows !== undefined && rows >= 1 && rows <= 24 ? { rows: Math.round(rows) } : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
        ...(asOptionalString(p.ariaLabel) ? { ariaLabel: asOptionalString(p.ariaLabel) } : {}),
      };
    },
  },
  Switch: {
    targetType: "Switch",
    description: "OpenUI/Tone Switch → canonical Tone Switch",
    mapProps: (p) => {
      const checkedVal = p.checked !== undefined ? p.checked : p.defaultChecked;
      return {
        ...(checkedVal !== undefined &&
        (typeof checkedVal === "boolean" || isOpenUIBindingObject(checkedVal))
          ? { checked: checkedVal }
          : {}),
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(asOptionalString(p.description)
          ? { description: asOptionalString(p.description) }
          : {}),
        ...(p.tone === "primary" || p.tone === "accent" ? { tone: p.tone } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
        ...(asOptionalString(p.ariaLabel) ? { ariaLabel: asOptionalString(p.ariaLabel) } : {}),
      };
    },
  },
  Checkbox: {
    targetType: "Checkbox",
    description: "OpenUI/Tone Checkbox → canonical Tone Checkbox",
    mapProps: (p) => {
      const checkedVal = p.checked !== undefined ? p.checked : p.defaultChecked;
      return {
        ...(checkedVal !== undefined &&
        (typeof checkedVal === "boolean" ||
          checkedVal === "indeterminate" ||
          isOpenUIBindingObject(checkedVal))
          ? { checked: checkedVal }
          : {}),
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(asOptionalString(p.description)
          ? { description: asOptionalString(p.description) }
          : {}),
        ...(p.size === "sm" || p.size === "md" || p.size === "lg" ? { size: p.size } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
        ...(asOptionalBoolean(p.required) !== undefined ? { required: p.required } : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
        ...(asOptionalString(p.value) ? { value: asOptionalString(p.value) } : {}),
        ...(asOptionalString(p.ariaLabel) ? { ariaLabel: asOptionalString(p.ariaLabel) } : {}),
      };
    },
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
      const val = asOptionalStringOrBinding(p.value);
      return {
        options: options.length > 0 ? options : [{ value: "default", label: "Default" }],
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(val !== undefined ? { value: val } : {}),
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
    description: "OpenUI RadioGroup(name, items) → Tone SegmentedControl",
    mapProps: (p) => {
      const rawItems = Array.isArray(p.items) ? p.items : Array.isArray(p.options) ? p.options : [];
      const options = rawItems
        .map((it) => (isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null))
        .filter((it): it is Record<string, unknown> => it !== null)
        .map((it) => {
          const val = asString(it.value ?? it.label, "option");
          return { value: val, label: asString(it.label ?? it.value, val) };
        });
      const val = asOptionalStringOrBinding(p.value);
      return {
        options: options.length > 0 ? options : [{ value: "default", label: "Default" }],
        ...(val !== undefined ? { value: val } : {}),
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
      const val = asOptionalStringOrBinding(p.value);
      return {
        options: options.length > 0 ? options : [{ value: "default", label: "Default" }],
        ...(val !== undefined ? { value: val } : {}),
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
      const normalizedVal = normalizeSliderValue(p.value ?? p.defaultValue);
      return {
        ...(normalizedVal !== undefined ? { value: normalizedVal } : {}),
        ...(min !== undefined ? { min } : {}),
        ...(max !== undefined ? { max } : {}),
        ...(step !== undefined && step > 0 ? { step } : {}),
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(p.tone === "primary" || p.tone === "accent" ? { tone: p.tone } : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
        showValue: typeof p.showValue === "boolean" ? p.showValue : true,
      };
    },
  },
  DatePicker: {
    targetType: "Input",
    description:
      "OpenUI DatePicker(name, mode, value) → Tone Input(type='text', placeholder='YYYY-MM-DD')",
    mapProps: (p) => {
      const val = asOptionalStringOrBinding(p.value);
      return {
        type: "text",
        placeholder: asOptionalString(p.placeholder) ?? "YYYY-MM-DD",
        ...(asOptionalString(p.label) ? { label: asOptionalString(p.label) } : {}),
        ...(val !== undefined ? { value: val } : {}),
        ...(asOptionalString(p.name) ? { name: asOptionalString(p.name) } : {}),
      };
    },
  },
  Label: {
    targetType: "Label",
    description: "OpenUI Label(text) → Tone Label(text)",
    mapProps: (p) => ({
      text: asNonEmptyString(p.text ?? p.label, "Label"),
      ...(asOptionalString(p.htmlFor) ? { htmlFor: asOptionalString(p.htmlFor) } : {}),
      ...(asOptionalBoolean(p.required) !== undefined ? { required: p.required } : {}),
      ...(asOptionalString(p.optionalLabel)
        ? { optionalLabel: asOptionalString(p.optionalLabel) }
        : {}),
      ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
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
        label: asNonEmptyString(p.label ?? p.text, "Action"),
        variant: normalizeButtonVariant(p.variant),
        ...(size ? { size } : {}),
        ...(btnType ? { type: btnType } : {}),
        ...(asOptionalBoolean(p.disabled) !== undefined ? { disabled: p.disabled } : {}),
        ...(asOptionalBoolean(p.loading) !== undefined ? { loading: p.loading } : {}),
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
      label: asNonEmptyString(p.label ?? p.name ?? p.icon, "Action"),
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
      ...(asOptionalBoolean(p.collapsible) !== undefined ? { collapsible: p.collapsible } : {}),
      ...(asOptionalBoolean(p.defaultOpen) !== undefined ? { defaultOpen: p.defaultOpen } : {}),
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
  Banner: {
    targetType: "Banner",
    description: "OpenUI Banner(title, description, variant) → Tone Banner(tone, title, message)",
    mapProps: (p) => ({
      tone: normalizeTone(p.tone ?? p.variant),
      ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
      ...(asOptionalString(p.message ?? p.description)
        ? { message: asOptionalString(p.message ?? p.description) }
        : {}),
      ...(asOptionalBoolean(p.dismissible) !== undefined ? { dismissible: p.dismissible } : {}),
      ...(asOptionalBoolean(p.sticky) !== undefined ? { sticky: p.sticky } : {}),
    }),
  },
  StatusView: {
    targetType: "StatusView",
    description: "OpenUI StatusView → canonical Tone StatusView(status, title?, description?)",
    mapProps: (p) => {
      const allowedIllustrations = new Set([
        "empty",
        "search",
        "error",
        "inbox",
        "offline",
        "forbidden",
        "not-found",
        "rate-limited",
      ]);
      const illustration =
        p.illustration === false
          ? false
          : typeof p.illustration === "string" && allowedIllustrations.has(p.illustration)
            ? p.illustration
            : undefined;
      return {
        status: normalizeStatusKind(p.status ?? p.code ?? p.tone ?? p.variant),
        ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
        ...(asOptionalString(p.description ?? p.message)
          ? { description: asOptionalString(p.description ?? p.message) }
          : {}),
        ...(asOptionalString(p.code) ? { code: asOptionalString(p.code) } : {}),
        ...(asOptionalString(p.traceId) ? { traceId: asOptionalString(p.traceId) } : {}),
        ...(illustration !== undefined ? { illustration } : {}),
        ...(asOptionalString(p.primaryActionLabel ?? p.actionLabel)
          ? { primaryActionLabel: asOptionalString(p.primaryActionLabel ?? p.actionLabel) }
          : {}),
        ...(asOptionalString(p.secondaryActionLabel)
          ? { secondaryActionLabel: asOptionalString(p.secondaryActionLabel) }
          : {}),
        ...(asOptionalBoolean(p.compact) !== undefined ? { compact: p.compact } : {}),
      };
    },
  },
  Tag: {
    targetType: "Badge",
    description: "OpenUI Tag(text, icon?, size?, variant?) → Tone Badge(label, tone)",
    mapProps: (p) => ({
      label: asNonEmptyString(p.text ?? p.label ?? p.value, "Tag"),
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
      label: asNonEmptyString(p.label ?? p.text ?? p.value, "Badge"),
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
        ...(asOptionalBoolean(p.showValue) !== undefined ? { showValue: p.showValue } : {}),
        ...(asOptionalBoolean(p.indeterminate) !== undefined
          ? { indeterminate: p.indeterminate }
          : {}),
        ...(p.size === "sm" || p.size === "md" ? { size: p.size } : {}),
      };
    },
  },
  Avatar: {
    targetType: "Avatar",
    description: "OpenUI Avatar(name/alt, src) → Tone Avatar with safe URL filtering",
    mapProps: (p) => ({
      name: asNonEmptyString(p.name ?? p.alt ?? p.fallback, "User"),
      ...(asOptionalString(p.src) ? { src: asOptionalString(p.src) } : {}),
      ...(p.size === "xs" ||
      p.size === "sm" ||
      p.size === "md" ||
      p.size === "lg" ||
      p.size === "xl"
        ? { size: p.size }
        : {}),
      ...(p.shape === "circle" || p.shape === "squircle" ? { shape: p.shape } : {}),
      ...(p.status === "online" ||
      p.status === "busy" ||
      p.status === "away" ||
      p.status === "offline"
        ? { status: p.status }
        : {}),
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
      label: asNonEmptyString(p.text ?? p.label, "Continue"),
      variant: "secondary",
      size: "sm",
    }),
  },
  SectionBlock: {
    targetType: "Stack",
    description:
      "OpenUI SectionBlock(sections, isFoldable?) → Tone Stack of Collapsible/Card panels",
  },

  // ── Charts (OpenUI Standard + Compiled + Condensed Aliases) ──────────────
  BarChart: {
    targetType: "BarChart",
    description: "OpenUI BarChart → canonical Tone BarChart({ labels, series })",
    mapProps: (p) => normalizeBarChartProps(p),
  },
  BarChartCompiled: {
    targetType: "BarChart",
    description: "OpenUI BarChartCompiled → canonical Tone BarChart({ labels, series })",
    mapProps: (p) => normalizeBarChartProps(p),
  },
  BarChartCondensed: {
    targetType: "BarChart",
    description: "OpenUI BarChartCondensed → canonical Tone BarChart({ labels, series })",
    mapProps: (p) => normalizeBarChartProps(p),
  },
  HorizontalBarChart: {
    targetType: "BarChart",
    description:
      "OpenUI HorizontalBarChart → canonical Tone BarChart({ labels, series, orientation: 'horizontal' })",
    mapProps: (p) => normalizeBarChartProps(p, { orientation: "horizontal" }),
  },
  RadarChart: {
    targetType: "BarChart",
    description: "OpenUI RadarChart → canonical Tone BarChart({ labels, series })",
    mapProps: (p) => normalizeBarChartProps(p, { showLegend: true }),
  },
  RadarChartCompiled: {
    targetType: "BarChart",
    description: "OpenUI RadarChartCompiled → canonical Tone BarChart({ labels, series })",
    mapProps: (p) => normalizeBarChartProps(p, { showLegend: true }),
  },
  LineChart: {
    targetType: "LineAreaChart",
    description:
      "OpenUI LineChart(labels, series) → canonical Tone LineAreaChart({ labels, series: [{ ..., area: false }] })",
    mapProps: (p) => normalizeLineAreaChartProps(p, { forceArea: false }),
  },
  LineChartCompiled: {
    targetType: "LineAreaChart",
    description:
      "OpenUI LineChartCompiled → canonical Tone LineAreaChart({ labels, series: [{ ..., area: false }] })",
    mapProps: (p) => normalizeLineAreaChartProps(p, { forceArea: false }),
  },
  LineChartCondensed: {
    targetType: "LineAreaChart",
    description:
      "OpenUI LineChartCondensed → canonical Tone LineAreaChart({ labels, series: [{ ..., area: false }] })",
    mapProps: (p) => normalizeLineAreaChartProps(p, { forceArea: false }),
  },
  AreaChart: {
    targetType: "LineAreaChart",
    description:
      "OpenUI AreaChart(labels, series) → canonical Tone LineAreaChart({ labels, series: [{ ..., area: true }] })",
    mapProps: (p) => normalizeLineAreaChartProps(p, { forceArea: true }),
  },
  AreaChartCompiled: {
    targetType: "LineAreaChart",
    description:
      "OpenUI AreaChartCompiled → canonical Tone LineAreaChart({ labels, series: [{ ..., area: true }] })",
    mapProps: (p) => normalizeLineAreaChartProps(p, { forceArea: true }),
  },
  AreaChartCondensed: {
    targetType: "LineAreaChart",
    description:
      "OpenUI AreaChartCondensed → canonical Tone LineAreaChart({ labels, series: [{ ..., area: true }] })",
    mapProps: (p) => normalizeLineAreaChartProps(p, { forceArea: true }),
  },
  LineAreaChart: {
    targetType: "LineAreaChart",
    description: "Tone/OpenUI LineAreaChart → canonical Tone LineAreaChart({ labels, series })",
    mapProps: (p) => normalizeLineAreaChartProps(p),
  },
  ScatterChart: {
    targetType: "LineAreaChart",
    description:
      "OpenUI ScatterChart → canonical Tone LineAreaChart({ labels, series: [{ ..., area: false }] })",
    mapProps: (p) => normalizeLineAreaChartProps(p, { forceArea: false, showLegend: true }),
  },
  ScatterChartCompiled: {
    targetType: "LineAreaChart",
    description:
      "OpenUI ScatterChartCompiled → canonical Tone LineAreaChart({ labels, series: [{ ..., area: false }] })",
    mapProps: (p) => normalizeLineAreaChartProps(p, { forceArea: false, showLegend: true }),
  },
  PieChart: {
    targetType: "DonutChart",
    description:
      "OpenUI PieChart(labels/values or slices) → canonical Tone DonutChart({ segments })",
    mapProps: normalizeDonutChartProps,
  },
  PieChartCompiled: {
    targetType: "DonutChart",
    description: "OpenUI PieChartCompiled → canonical Tone DonutChart({ segments })",
    mapProps: normalizeDonutChartProps,
  },
  DonutChart: {
    targetType: "DonutChart",
    description: "OpenUI/Tone DonutChart → canonical Tone DonutChart({ segments })",
    mapProps: normalizeDonutChartProps,
  },
  RadialChart: {
    targetType: "DonutChart",
    description: "OpenUI RadialChart(labels, values) → canonical Tone DonutChart({ segments })",
    mapProps: normalizeDonutChartProps,
  },
  RadialChartCompiled: {
    targetType: "DonutChart",
    description: "OpenUI RadialChartCompiled → canonical Tone DonutChart({ segments })",
    mapProps: normalizeDonutChartProps,
  },
  SingleStackedBarChart: {
    targetType: "BreakdownBar",
    description:
      "OpenUI SingleStackedBarChart(labels, values) → canonical Tone BreakdownBar({ segments })",
    mapProps: normalizeBreakdownBarProps,
  },
  BreakdownBar: {
    targetType: "BreakdownBar",
    description: "OpenUI/Tone BreakdownBar → canonical Tone BreakdownBar({ segments })",
    mapProps: normalizeBreakdownBarProps,
  },

  // ── KPI Cards & Metric Indicators ────────────────────────────────────────
  KpiCard: {
    targetType: "KpiCard",
    description: "OpenUI/Tone KpiCard → canonical Tone KpiCard({ label, value, deltaTone? })",
    mapProps: normalizeKpiCardProps,
  },
  MetricCard: {
    targetType: "KpiCard",
    description: "OpenUI MetricCard → canonical Tone KpiCard({ label, value, deltaTone? })",
    mapProps: normalizeKpiCardProps,
  },
  StatCard: {
    targetType: "KpiCard",
    description: "OpenUI StatCard → canonical Tone KpiCard({ label, value, deltaTone? })",
    mapProps: normalizeKpiCardProps,
  },
  MetricIndicatorInline: {
    targetType: "KpiCard",
    description: "OpenUI MetricIndicatorInline(value, subtext, trend) → canonical Tone KpiCard",
    mapProps: normalizeKpiCardProps,
  },
  MetricIndicatorWithStrikethrough: {
    targetType: "KpiCard",
    description: "OpenUI MetricIndicatorWithStrikethrough → canonical Tone KpiCard",
    mapProps: normalizeKpiCardProps,
  },

  // ── Overlays, Code & Media ───────────────────────────────────────────────
  Dialog: {
    targetType: "Dialog",
    description: "OpenUI/Tone Dialog → canonical Tone Dialog({ open, title?, description? })",
    mapProps: (p) => ({
      open: asBooleanOrBinding(p.open, true),
      ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
      ...(asOptionalString(p.description) ? { description: asOptionalString(p.description) } : {}),
      ...(p.maxWidth === "sm" ||
      p.maxWidth === "md" ||
      p.maxWidth === "lg" ||
      p.maxWidth === "xl" ||
      p.maxWidth === "2xl" ||
      p.maxWidth === "full"
        ? { maxWidth: p.maxWidth }
        : {}),
      ...(p.role === "dialog" || p.role === "alertdialog" ? { role: p.role } : {}),
      ...(asOptionalBoolean(p.closeOnBackdropClick) !== undefined
        ? { closeOnBackdropClick: p.closeOnBackdropClick }
        : {}),
      ...(asOptionalBoolean(p.closeOnEscape) !== undefined
        ? { closeOnEscape: p.closeOnEscape }
        : {}),
      ...(asOptionalBoolean(p.closeDisabled) !== undefined
        ? { closeDisabled: p.closeDisabled }
        : {}),
    }),
  },
  Modal: {
    targetType: "Dialog",
    description: "OpenUI Modal(title, open, children) → canonical Tone Dialog({ open, title })",
    mapProps: (p) => ({
      open: asBooleanOrBinding(p.open, true),
      title: asString(p.title, "Dialog"),
      ...(asOptionalString(p.description) ? { description: asOptionalString(p.description) } : {}),
    }),
  },
  DialogBlock: {
    targetType: "Dialog",
    description:
      "OpenUI DialogBlock(trigger, title, description, children) → canonical Tone Dialog",
    mapProps: (p) => ({
      open: asBooleanOrBinding(p.open, true),
      title: asString(p.title ?? p.trigger, "Dialog"),
      ...(asOptionalString(p.description) ? { description: asOptionalString(p.description) } : {}),
    }),
  },
  Sheet: {
    targetType: "Sheet",
    description: "OpenUI/Tone Sheet → canonical Tone Sheet({ open, title?, side? })",
    mapProps: (p) => ({
      open: asBooleanOrBinding(p.open, true),
      ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
      ...(asOptionalString(p.subtitle) ? { subtitle: asOptionalString(p.subtitle) } : {}),
      ...(asOptionalString(p.description) ? { description: asOptionalString(p.description) } : {}),
      ...(p.side === "right" || p.side === "left" || p.side === "bottom" ? { side: p.side } : {}),
      ...(asOptionalBoolean(p.closeOnBackdropClick) !== undefined
        ? { closeOnBackdropClick: p.closeOnBackdropClick }
        : {}),
      ...(asOptionalBoolean(p.closeOnEscape) !== undefined
        ? { closeOnEscape: p.closeOnEscape }
        : {}),
      ...(asOptionalBoolean(p.contained) !== undefined ? { contained: p.contained } : {}),
    }),
  },
  Drawer: {
    targetType: "Drawer",
    description: "OpenUI/Tone Drawer → canonical Tone Drawer({ open, title?, description? })",
    mapProps: (p) => ({
      open: asBooleanOrBinding(p.open, true),
      ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
      ...(asOptionalString(p.description) ? { description: asOptionalString(p.description) } : {}),
      ...(Array.isArray(p.snapPoints)
        ? {
            snapPoints: p.snapPoints
              .map((n) => asOptionalNumber(n))
              .filter((n): n is number => n !== undefined && n > 0),
          }
        : {}),
      ...(asOptionalBoolean(p.closeOnBackdropClick) !== undefined
        ? { closeOnBackdropClick: p.closeOnBackdropClick }
        : {}),
      ...(asOptionalBoolean(p.closeOnEscape) !== undefined
        ? { closeOnEscape: p.closeOnEscape }
        : {}),
      ...(asOptionalBoolean(p.contained) !== undefined ? { contained: p.contained } : {}),
    }),
  },
  DrawerBlock: {
    targetType: "Drawer",
    description:
      "OpenUI DrawerBlock(trigger, title, description, children) → canonical Tone Drawer",
    mapProps: (p) => ({
      open: asBooleanOrBinding(p.open, true),
      title: asString(p.title ?? p.trigger, "Details"),
      ...(asOptionalString(p.description) ? { description: asOptionalString(p.description) } : {}),
    }),
  },
  ConfirmDialog: {
    targetType: "ConfirmDialog",
    description:
      "OpenUI/Tone ConfirmDialog → canonical Tone ConfirmDialog({ open, title, message? })",
    mapProps: (p) => {
      const destructive =
        typeof p.destructive === "boolean"
          ? p.destructive
          : p.variant === "destructive" || p.tone === "destructive" || p.tone === "danger";
      return {
        open: asBooleanOrBinding(p.open, true),
        title: asNonEmptyString(p.title, "Confirm"),
        ...(asOptionalString(p.message ?? p.description)
          ? { message: asOptionalString(p.message ?? p.description) }
          : {}),
        ...(asOptionalString(p.confirmLabel ?? p.actionLabel)
          ? { confirmLabel: asOptionalString(p.confirmLabel ?? p.actionLabel) }
          : {}),
        ...(asOptionalString(p.cancelLabel)
          ? { cancelLabel: asOptionalString(p.cancelLabel) }
          : {}),
        ...(destructive ? { destructive: true } : {}),
        ...(asOptionalBoolean(p.loading) !== undefined ? { loading: p.loading } : {}),
      };
    },
  },
  AlertDialog: {
    targetType: "ConfirmDialog",
    description: "OpenUI AlertDialog → canonical Tone ConfirmDialog({ open, title, message? })",
    mapProps: (p) => {
      const destructive =
        typeof p.destructive === "boolean"
          ? p.destructive
          : p.variant === "destructive" || p.tone === "destructive" || p.tone === "danger";
      return {
        open: asBooleanOrBinding(p.open, true),
        title: asNonEmptyString(p.title, "Confirm"),
        ...(asOptionalString(p.message ?? p.description)
          ? { message: asOptionalString(p.message ?? p.description) }
          : {}),
        ...(asOptionalString(p.confirmLabel ?? p.actionLabel)
          ? { confirmLabel: asOptionalString(p.confirmLabel ?? p.actionLabel) }
          : {}),
        ...(asOptionalString(p.cancelLabel)
          ? { cancelLabel: asOptionalString(p.cancelLabel) }
          : {}),
        ...(destructive ? { destructive: true } : {}),
        ...(asOptionalBoolean(p.loading) !== undefined ? { loading: p.loading } : {}),
      };
    },
  },
  AlertDialogBlock: {
    targetType: "ConfirmDialog",
    description:
      "OpenUI AlertDialogBlock → canonical Tone ConfirmDialog({ open, title, message? })",
    mapProps: (p) => {
      const destructive =
        typeof p.destructive === "boolean"
          ? p.destructive
          : p.variant === "destructive" || p.tone === "destructive" || p.tone === "danger";
      return {
        open: asBooleanOrBinding(p.open, true),
        title: asNonEmptyString(p.title, "Confirm"),
        ...(asOptionalString(p.message ?? p.description)
          ? { message: asOptionalString(p.message ?? p.description) }
          : {}),
        ...(asOptionalString(p.confirmLabel ?? p.actionLabel)
          ? { confirmLabel: asOptionalString(p.confirmLabel ?? p.actionLabel) }
          : {}),
        ...(asOptionalString(p.cancelLabel)
          ? { cancelLabel: asOptionalString(p.cancelLabel) }
          : {}),
        ...(destructive ? { destructive: true } : {}),
        ...(asOptionalBoolean(p.loading) !== undefined ? { loading: p.loading } : {}),
      };
    },
  },
  CodeBlock: {
    targetType: "CodeBlock",
    description:
      "OpenUI CodeBlock(language, codeString) → canonical Tone CodeBlock(code, normalized language)",
    mapProps: (p) => {
      const hasLanguage = p.language !== undefined && p.language !== null;
      const tabs = Array.isArray(p.tabs)
        ? p.tabs
            .filter((t): t is Record<string, unknown> => isPlainObject(t))
            .map((t, idx) => ({
              id: asNonEmptyString(t.id, `tab-${idx}`),
              label: asNonEmptyString(t.label, `Tab ${idx + 1}`),
              code: asString(t.code ?? t.codeString),
              ...(t.language !== undefined ? { language: normalizeCodeLanguage(t.language) } : {}),
            }))
        : undefined;
      return {
        ...(p.codeString !== undefined || p.code !== undefined
          ? { code: asString(p.codeString ?? p.code) }
          : {}),
        ...(hasLanguage ? { language: normalizeCodeLanguage(p.language) } : {}),
        ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
        ...(tabs && tabs.length > 0 ? { tabs } : {}),
        ...(asOptionalBoolean(p.showLineNumbers) !== undefined
          ? { showLineNumbers: p.showLineNumbers }
          : {}),
        ...(asOptionalBoolean(p.defaultWrap) !== undefined ? { defaultWrap: p.defaultWrap } : {}),
        ...(asOptionalBoolean(p.showWrapToggle) !== undefined
          ? { showWrapToggle: p.showWrapToggle }
          : {}),
        ...(asOptionalBoolean(p.collapsible) !== undefined ? { collapsible: p.collapsible } : {}),
        ...(asOptionalBoolean(p.highlight) !== undefined ? { highlight: p.highlight } : {}),
      };
    },
  },
  Image: {
    targetType: "Markdown",
    description: "OpenUI Image(alt, src) → sanitized Tone Markdown image (blocks unsafe URLs)",
  },
  ImageBlock: {
    targetType: "Markdown",
    description: "OpenUI ImageBlock(src, alt) → sanitized Tone Markdown image (blocks unsafe URLs)",
  },

  // ── AI-Native Components (all 9 aligned 1:1 with toneCatalog) ────────────
  Sources: {
    targetType: "SourcesBar",
    description: "OpenUI Sources(sources) → canonical Tone SourcesBar with safe URL filtering",
  },
  SourcesBar: {
    targetType: "SourcesBar",
    description: "OpenUI/Tone SourcesBar → canonical Tone SourcesBar({ sources })",
  },
  DiffViewer: {
    targetType: "DiffViewer",
    description:
      "OpenUI/Tone DiffViewer(before/oldCode, after/newCode) → canonical Tone DiffViewer",
    mapProps: (p) => ({
      ...(asOptionalString(p.filename) ? { filename: asOptionalString(p.filename) } : {}),
      ...(asOptionalString(p.language) ? { language: asOptionalString(p.language) } : {}),
      ...(p.oldCode !== undefined || p.before !== undefined
        ? { oldCode: asString(p.oldCode ?? p.before) }
        : {}),
      ...(p.newCode !== undefined || p.after !== undefined
        ? { newCode: asString(p.newCode ?? p.after) }
        : {}),
      ...(Array.isArray(p.hunks) ? { hunks: p.hunks } : {}),
      ...(Array.isArray(p.files) ? { files: p.files } : {}),
      ...(asOptionalString(p.activeFileId)
        ? { activeFileId: asOptionalString(p.activeFileId) }
        : {}),
      ...(p.viewMode === "unified" || p.viewMode === "split" ? { viewMode: p.viewMode } : {}),
      ...(p.defaultViewMode === "unified" || p.defaultViewMode === "split"
        ? { defaultViewMode: p.defaultViewMode }
        : {}),
      ...(asOptionalNumber(p.collapseThreshold) !== undefined &&
      asOptionalNumber(p.collapseThreshold)! >= 0
        ? { collapseThreshold: Math.round(asOptionalNumber(p.collapseThreshold)!) }
        : {}),
    }),
  },
  ReasoningPanel: {
    targetType: "ReasoningPanel",
    description:
      "OpenUI/Tone ReasoningPanel → canonical Tone ReasoningPanel({ status, durationSec? })",
    mapProps: (p) => {
      const explicitSec = asOptionalNumber(p.durationSec);
      const fromMs = asOptionalNumber(p.durationMs);
      const durationSec =
        explicitSec !== undefined && explicitSec >= 0
          ? explicitSec
          : fromMs !== undefined && fromMs >= 0
            ? Number((fromMs / 1000).toFixed(2))
            : undefined;
      const steps = Array.isArray(p.steps)
        ? p.steps.map((s) => asString(s)).filter((s) => s.length > 0)
        : undefined;
      return {
        status: p.status === "thinking" ? "thinking" : "done",
        ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
        ...(durationSec !== undefined ? { durationSec } : {}),
        ...(steps && steps.length > 0 ? { steps } : {}),
        ...(asOptionalString(p.content) ? { content: asOptionalString(p.content) } : {}),
        ...(typeof p.open === "boolean" || isOpenUIBindingObject(p.open) ? { open: p.open } : {}),
        ...(asOptionalBoolean(p.defaultOpen) !== undefined ? { defaultOpen: p.defaultOpen } : {}),
      };
    },
  },
  ToolTrace: {
    targetType: "ToolTrace",
    description:
      "OpenUI/Tone ToolTrace → canonical Tone ToolTrace({ steps: [{ id, tool, label, status }] })",
    mapProps: (p) => {
      const rawSteps = Array.isArray(p.steps) ? p.steps : [];
      const steps = rawSteps
        .map((s) => (isOpenUIElementNode(s) ? s.props : isPlainObject(s) ? s : null))
        .filter((s): s is Record<string, unknown> => s !== null)
        .map((s, i) => {
          const rawStatus = asOptionalString(s.status)?.toLowerCase() ?? "done";
          const status: "running" | "done" | "error" =
            rawStatus === "running" ||
            rawStatus === "in_progress" ||
            rawStatus === "pending" ||
            rawStatus === "queued"
              ? "running"
              : rawStatus === "error" || rawStatus === "failed" || rawStatus === "cancelled"
                ? "error"
                : "done";
          const durationMs = asOptionalNumber(s.durationMs);
          return {
            id: asNonEmptyString(s.id, `step-${i}`),
            tool: asNonEmptyString(s.tool ?? s.toolName ?? s.name, "tool"),
            label: asString(s.label ?? s.summary ?? s.title ?? s.tool ?? s.name, `Step ${i + 1}`),
            status,
            ...(durationMs !== undefined && durationMs >= 0 ? { durationMs } : {}),
            ...(Array.isArray(s.diff) ? { diff: s.diff } : {}),
          };
        });
      return {
        ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
        ...(asOptionalBoolean(p.defaultOpen) !== undefined ? { defaultOpen: p.defaultOpen } : {}),
        steps:
          steps.length > 0
            ? steps
            : [{ id: "step-0", tool: "system", label: "Completed", status: "done" }],
      };
    },
  },
  ToolCallCard: {
    targetType: "ToolCallCard",
    description: "OpenUI/Tone ToolCallCard → canonical Tone ToolCallCard({ toolName, status })",
    mapProps: (p) => {
      const rawStatus = asOptionalString(p.status)?.toLowerCase() ?? "success";
      const status: "queued" | "running" | "awaiting_approval" | "success" | "error" | "cancelled" =
        rawStatus === "queued" || rawStatus === "pending"
          ? "queued"
          : rawStatus === "running" || rawStatus === "in_progress"
            ? "running"
            : rawStatus === "awaiting_approval"
              ? "awaiting_approval"
              : rawStatus === "error" || rawStatus === "failed"
                ? "error"
                : rawStatus === "cancelled" || rawStatus === "canceled"
                  ? "cancelled"
                  : "success";
      const allowedKinds = new Set(["terminal", "sql", "search", "screenshot", "generic"]);
      const kind = typeof p.kind === "string" && allowedKinds.has(p.kind) ? p.kind : undefined;
      const durationMs = asOptionalNumber(p.durationMs);
      const exitCode = asOptionalNumber(p.exitCode);
      const inputVal = p.input !== undefined ? p.input : p.args;
      const outputVal = p.output !== undefined ? p.output : p.result;

      return {
        ...(kind ? { kind } : {}),
        toolName: asNonEmptyString(p.toolName ?? p.name ?? p.tool, "tool"),
        ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
        status,
        ...(durationMs !== undefined && durationMs >= 0 ? { durationMs } : {}),
        ...(asOptionalString(p.command) ? { command: asOptionalString(p.command) } : {}),
        ...(typeof p.logs === "string" || Array.isArray(p.logs) ? { logs: p.logs } : {}),
        ...(exitCode !== undefined ? { exitCode: Math.round(exitCode) } : {}),
        ...(asOptionalString(p.query) ? { query: asOptionalString(p.query) } : {}),
        ...(isPlainObject(p.sqlResult) ? { sqlResult: p.sqlResult } : {}),
        ...(asOptionalString(p.searchQuery)
          ? { searchQuery: asOptionalString(p.searchQuery) }
          : {}),
        ...(Array.isArray(p.searchResults) ? { searchResults: p.searchResults } : {}),
        ...(asOptionalString(p.url) ? { url: asOptionalString(p.url) } : {}),
        ...(asOptionalString(p.src) ? { src: asOptionalString(p.src) } : {}),
        ...(asOptionalString(p.imageAlt) ? { imageAlt: asOptionalString(p.imageAlt) } : {}),
        ...(asOptionalString(p.viewportLabel)
          ? { viewportLabel: asOptionalString(p.viewportLabel) }
          : {}),
        ...(inputVal !== undefined ? { input: inputVal } : {}),
        ...(outputVal !== undefined ? { output: outputVal } : {}),
        ...(asOptionalString(p.error) ? { error: asOptionalString(p.error) } : {}),
        ...(asOptionalString(p.approvalReason)
          ? { approvalReason: asOptionalString(p.approvalReason) }
          : {}),
        ...(asOptionalBoolean(p.defaultExpanded) !== undefined
          ? { defaultExpanded: p.defaultExpanded }
          : {}),
        ...(typeof p.expanded === "boolean" || isOpenUIBindingObject(p.expanded)
          ? { expanded: p.expanded }
          : {}),
      };
    },
  },
  AgentPlanCard: {
    targetType: "AgentPlanCard",
    description:
      "OpenUI/Tone AgentPlanCard → canonical Tone AgentPlanCard({ title?, steps: [{ id, title, status }] })",
    mapProps: (p) => {
      const rawSteps = Array.isArray(p.steps) ? p.steps : [];
      const steps = rawSteps
        .map((s) => (isOpenUIElementNode(s) ? s.props : isPlainObject(s) ? s : null))
        .filter((s): s is Record<string, unknown> => s !== null)
        .map((s, i) => {
          const rawStatus = asOptionalString(s.status)?.toLowerCase() ?? "pending";
          const status: "pending" | "in_progress" | "done" | "skipped" =
            rawStatus === "in_progress" || rawStatus === "running"
              ? "in_progress"
              : rawStatus === "done" || rawStatus === "completed" || rawStatus === "success"
                ? "done"
                : rawStatus === "skipped" || rawStatus === "failed" || rawStatus === "cancelled"
                  ? "skipped"
                  : "pending";
          return {
            id: asNonEmptyString(s.id, `step-${i}`),
            title: asNonEmptyString(s.title ?? s.label, `Step ${i + 1}`),
            ...(asOptionalString(s.detail ?? s.description)
              ? { detail: asOptionalString(s.detail ?? s.description) }
              : {}),
            status,
          };
        });
      return {
        ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
        steps:
          steps.length > 0
            ? steps
            : [{ id: "step-0", title: "Initialize plan", status: "pending" }],
        ...(asOptionalBoolean(p.editable) !== undefined ? { editable: p.editable } : {}),
      };
    },
  },
  TokenMeter: {
    targetType: "TokenMeter",
    description: "OpenUI/Tone TokenMeter → canonical Tone TokenMeter({ usedTokens, maxTokens })",
    mapProps: (p) => {
      const usedTokens = Math.max(0, asOptionalNumber(p.usedTokens ?? p.used) ?? 0);
      const rawMax = asOptionalNumber(p.maxTokens ?? p.limit);
      const maxTokens = rawMax !== undefined && rawMax > 0 ? rawMax : Math.max(usedTokens, 1000);
      const cacheHitRate = asOptionalNumber(p.cacheHitRate);
      const estimatedCostUsd = asOptionalNumber(p.estimatedCostUsd);
      const tokensPerSec = asOptionalNumber(p.tokensPerSec);
      const breakdown =
        isPlainObject(p.breakdown) &&
        asOptionalNumber(p.breakdown.system) !== undefined &&
        asOptionalNumber(p.breakdown.history) !== undefined &&
        asOptionalNumber(p.breakdown.files) !== undefined &&
        asOptionalNumber(p.breakdown.output) !== undefined
          ? {
              system: Math.max(0, asOptionalNumber(p.breakdown.system)!),
              history: Math.max(0, asOptionalNumber(p.breakdown.history)!),
              files: Math.max(0, asOptionalNumber(p.breakdown.files)!),
              output: Math.max(0, asOptionalNumber(p.breakdown.output)!),
            }
          : undefined;
      return {
        usedTokens,
        maxTokens,
        ...(breakdown ? { breakdown } : {}),
        ...(cacheHitRate !== undefined && cacheHitRate >= 0 && cacheHitRate <= 100
          ? { cacheHitRate }
          : {}),
        ...(estimatedCostUsd !== undefined && estimatedCostUsd >= 0 ? { estimatedCostUsd } : {}),
        ...(tokensPerSec !== undefined && tokensPerSec >= 0 ? { tokensPerSec } : {}),
        ...(asOptionalString(p.model ?? p.label)
          ? { model: asOptionalString(p.model ?? p.label) }
          : {}),
        ...(p.align === "start" || p.align === "center" || p.align === "end"
          ? { align: p.align }
          : {}),
      };
    },
  },
  ApprovalCard: {
    targetType: "ApprovalCard",
    description:
      "OpenUI/Tone ApprovalCard → canonical Tone ApprovalCard({ title, scope?, riskLevel? })",
    mapProps: (p) => {
      const rawRisk = asOptionalString(p.riskLevel ?? p.risk)?.toLowerCase();
      const riskLevel: "low" | "medium" | "high" | "critical" | undefined =
        rawRisk === "low" || rawRisk === "safe" || rawRisk === "read"
          ? "low"
          : rawRisk === "medium" || rawRisk === "confirm" || rawRisk === "write"
            ? "medium"
            : rawRisk === "high"
              ? "high"
              : rawRisk === "critical" || rawRisk === "destructive"
                ? "critical"
                : undefined;

      const scope = Array.isArray(p.scope)
        ? p.scope.map((s) => asString(s)).filter((s) => s.length > 0)
        : asOptionalString(p.description)
          ? [asOptionalString(p.description)!]
          : undefined;

      const parameters = Array.isArray(p.parameters)
        ? p.parameters
            .filter((param): param is Record<string, unknown> => isPlainObject(param))
            .map((param, i) => ({
              key: asNonEmptyString(param.key, `param_${i}`),
              value: asString(param.value),
              ...(asOptionalBoolean(param.editable) !== undefined
                ? { editable: param.editable }
                : {}),
              ...(asOptionalString(param.description)
                ? { description: asOptionalString(param.description) }
                : {}),
            }))
        : undefined;

      return {
        title: asNonEmptyString(p.title, "Approval required"),
        ...(scope && scope.length > 0 ? { scope } : {}),
        ...(riskLevel ? { riskLevel } : {}),
        ...(parameters && parameters.length > 0 ? { parameters } : {}),
        ...(p.status === "pending" ||
        p.status === "approved" ||
        p.status === "rejected" ||
        isOpenUIBindingObject(p.status)
          ? { status: p.status }
          : {}),
        ...(asOptionalBoolean(p.allowSessionToggle) !== undefined
          ? { allowSessionToggle: p.allowSessionToggle }
          : {}),
        ...(asOptionalString(p.alwaysApproveLabel)
          ? { alwaysApproveLabel: asOptionalString(p.alwaysApproveLabel) }
          : {}),
        ...(asOptionalBoolean(p.requireRejectReason) !== undefined
          ? { requireRejectReason: p.requireRejectReason }
          : {}),
        ...(asOptionalString(p.rejectReasonPlaceholder)
          ? { rejectReasonPlaceholder: asOptionalString(p.rejectReasonPlaceholder) }
          : {}),
        ...(asOptionalString(p.approveLabel)
          ? { approveLabel: asOptionalString(p.approveLabel) }
          : {}),
        ...(asOptionalString(p.rejectLabel)
          ? { rejectLabel: asOptionalString(p.rejectLabel) }
          : {}),
      };
    },
  },
  ContextTray: {
    targetType: "ContextTray",
    description:
      "OpenUI/Tone ContextTray → canonical Tone ContextTray({ maxTokens, items: [{ id, category, label, tokens }] })",
    mapProps: (p) => {
      const rawItems = Array.isArray(p.items) ? p.items : [];
      const items = rawItems
        .map((it) => (isOpenUIElementNode(it) ? it.props : isPlainObject(it) ? it : null))
        .filter((it): it is Record<string, unknown> => it !== null)
        .map((it, i) => {
          const rawCat = asOptionalString(it.category ?? it.kind)?.toLowerCase() ?? "system";
          const category: "system" | "file" | "history" | "tool" =
            rawCat === "file"
              ? "file"
              : rawCat === "tool"
                ? "tool"
                : rawCat === "history" || rawCat === "memory"
                  ? "history"
                  : "system";
          const detail = asOptionalString(it.detail ?? it.meta);
          const tokens = Math.max(0, asOptionalNumber(it.tokens) ?? 0);
          return {
            id: asNonEmptyString(it.id, `ctx-${i}`),
            category,
            label: asNonEmptyString(it.label ?? it.title, `Context ${i + 1}`),
            ...(detail ? { detail } : {}),
            tokens,
            ...(asOptionalBoolean(it.enabled) !== undefined ? { enabled: it.enabled } : {}),
            ...(asOptionalBoolean(it.pinned) !== undefined ? { pinned: it.pinned } : {}),
            ...(it.priority === "high" || it.priority === "normal" || it.priority === "low"
              ? { priority: it.priority }
              : {}),
          };
        });
      const totalItemTokens = items.reduce((acc, it) => acc + it.tokens, 0);
      const rawMax = asOptionalNumber(p.maxTokens ?? p.limit);
      const maxTokens =
        rawMax !== undefined && rawMax > 0 ? rawMax : Math.max(totalItemTokens, 128000);
      return {
        ...(asOptionalString(p.title) ? { title: asOptionalString(p.title) } : {}),
        maxTokens,
        ...(asOptionalBoolean(p.compacting) !== undefined ? { compacting: p.compacting } : {}),
        items,
      };
    },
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
      const msg = asNonEmptyString(step.message ?? paramsObj.message, "Continue");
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
      if (isInlineEventHandlerProp(key)) {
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

interface CanonicalCitationSource {
  readonly id: string;
  readonly index: number;
  readonly title: string;
  readonly domain: string;
  readonly url?: string;
  readonly excerpt: string;
  readonly confidence?: number;
  readonly publishedAt?: string;
}

function buildCanonicalSourcesList(
  rawSources: readonly unknown[],
  componentName: string,
  pathPrefix: string,
  ctx: ConversionContext
): CanonicalCitationSource[] {
  const safeSources: CanonicalCitationSource[] = [];
  for (let i = 0; i < rawSources.length; i += 1) {
    const rawItem = rawSources[i];
    const item = isOpenUIElementNode(rawItem)
      ? rawItem.props
      : isPlainObject(rawItem)
        ? rawItem
        : null;
    if (!item) continue;

    const url = asOptionalString(item.url ?? item.href);
    if (url && !isSafeCatalogUrl(url)) {
      recordBlock(ctx, {
        component: componentName,
        reason: "UNSAFE_URL",
        path: `${pathPrefix}[${i}].url`,
        detail: `Blocked unsafe source URL "${url}".`,
      });
      continue;
    }

    const nextIdx = safeSources.length + 1;
    const rawIndex = asOptionalNumber(item.index);
    const index = rawIndex !== undefined && rawIndex >= 1 ? Math.round(rawIndex) : nextIdx;
    const title = asNonEmptyString(item.title ?? item.label, `Source ${nextIdx}`);
    const domain = extractSafeDomain(url, item.domain ?? item.sourceName);
    const excerpt = asString(item.excerpt ?? item.snippet ?? item.description ?? title, "");
    const confidence = asOptionalNumber(item.confidence);
    const publishedAt = asOptionalString(item.publishedAt);

    safeSources.push({
      id: asNonEmptyString(item.id, `source-${nextIdx}`),
      index,
      title,
      domain,
      ...(url ? { url } : {}),
      excerpt,
      ...(confidence !== undefined ? { confidence } : {}),
      ...(publishedAt ? { publishedAt } : {}),
    });
  }
  return safeSources;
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
  const prevCount = Object.hasOwn(ctx.mappedComponents, element.type)
    ? (ctx.mappedComponents[element.type] ?? 0)
    : 0;
  ctx.mappedComponents[element.type] = prevCount + 1;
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

function extractNodeTextSummary(
  nodes: readonly unknown[],
  depth = 0,
  seen: WeakSet<object> = new WeakSet()
): string {
  if (depth > MAX_SPEC_DEPTH) return "";
  const parts: string[] = [];
  for (const item of nodes) {
    if (typeof item === "string") {
      parts.push(item);
      continue;
    }
    if (!isOpenUIElementNode(item)) continue;
    if (seen.has(item)) continue;
    seen.add(item);
    const p = item.props;
    const text =
      p.text ?? p.textMarkdown ?? p.content ?? p.title ?? p.message ?? p.description ?? p.label;
    if (typeof text === "string" && text.trim().length > 0) {
      parts.push(text.trim());
    }
    if (Array.isArray(p.children)) {
      const nested = extractNodeTextSummary(p.children, depth + 1, seen);
      if (nested) parts.push(nested);
    }
    seen.delete(item);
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

function hasControlOrWhitespaceChar(raw: string): boolean {
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    if (code <= 0x20 || code === 0x7f) return true;
  }
  return false;
}

function sanitizeMarkdownImageUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed || !isSafeCatalogUrl(trimmed)) return null;
  // Reject whitespace/control chars that can break out of Markdown `![alt](url)` syntax
  if (hasControlOrWhitespaceChar(trimmed)) return null;
  // Percent-encode Markdown link delimiters so crafted URLs cannot inject `[Click](javascript:...)`
  return trimmed
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29")
    .replace(/\[/g, "%5B")
    .replace(/\]/g, "%5D")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E")
    .replace(/"/g, "%22")
    .replace(/'/g, "%27");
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

  const safeMarkdownSrc = rawSrc ? sanitizeMarkdownImageUrl(rawSrc) : null;
  if (!safeMarkdownSrc) {
    if (rawSrc) {
      recordBlock(ctx, {
        component: node.typeName,
        reason: "UNSAFE_URL",
        path: "src",
        detail: `Blocked unsafe or Markdown-breaking image URL "${rawSrc}".`,
      });
    }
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
      content: `![${alt || "Image"}](${safeMarkdownSrc})`,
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

  if (FORBIDDEN_OBJECT_KEYS.has(node.typeName)) {
    recordBlock(ctx, {
      component: node.typeName,
      reason: "FORBIDDEN_KEY",
      detail: `Blocked prototype-pollution component type "${node.typeName}".`,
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

      // Extract OpenUI Card `sources` into a trailing canonical Tone SourcesBar child
      if (Array.isArray(rawProps.sources) && rawProps.sources.length > 0) {
        const safeSources = buildCanonicalSourcesList(rawProps.sources, "Card", "sources", ctx);
        if (safeSources.length > 0) {
          const sourcesId = allocateElementId(ctx, `${cardId}-sources`, "sources");
          const reg = registerElement(ctx, sourcesId, {
            type: "SourcesBar",
            props: { sources: safeSources },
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
        ...(rawProps.radius === "md" || rawProps.radius === "lg"
          ? { radius: rawProps.radius }
          : {}),
        ...(typeof rawProps.interactive === "boolean" ? { interactive: rawProps.interactive } : {}),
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
      const gap = normalizeStackGap(rawProps.gap);
      const logicalFormId = asOptionalString(rawProps.formId ?? rawProps.name);
      return registerElement(ctx, formId, {
        type: "Form",
        props: {
          ...(logicalFormId ? { formId: logicalFormId } : {}),
          ...(asOptionalString(rawProps.title) ? { title: asOptionalString(rawProps.title) } : {}),
          ...(asOptionalString(rawProps.description)
            ? { description: asOptionalString(rawProps.description) }
            : {}),
          ...(asOptionalString(rawProps.submitLabel)
            ? { submitLabel: asOptionalString(rawProps.submitLabel) }
            : {}),
          ...(asOptionalString(rawProps.resetLabel)
            ? { resetLabel: asOptionalString(rawProps.resetLabel) }
            : {}),
          ...(typeof rawProps.showActions === "boolean"
            ? { showActions: rawProps.showActions }
            : {}),
          ...(typeof rawProps.disabled === "boolean" ? { disabled: rawProps.disabled } : {}),
          ...(gap ? { gap } : {}),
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
        if (ctx.activeNodes.has(innerInput)) {
          recordBlock(ctx, {
            component: typeName,
            reason: "CYCLE_DETECTED",
            detail: `Cycle detected while flattening FormControl input "${innerInput.typeName}".`,
          });
          return null;
        }
        const mergedInput: OpenUIElementNode = {
          ...innerInput,
          statementId: innerInput.statementId ?? preferredId,
          props: {
            ...(label ? { label } : {}),
            ...innerInput.props,
          },
        };
        ctx.activeNodes.add(innerInput);
        try {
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
        } finally {
          ctx.activeNodes.delete(innerInput);
        }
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
            props: { label: tag || "Tag", tone: "neutral" },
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
        const rawTabValue = asNonEmptyString(p.value, `tab-${i + 1}`);
        const tabValue = FORBIDDEN_OBJECT_KEYS.has(rawTabValue) ? `tab-${i + 1}` : rawTabValue;
        if (rawTabValue !== tabValue) {
          recordBlock(ctx, {
            component: "Tabs",
            reason: "FORBIDDEN_KEY",
            path: `items[${i}].value`,
            detail: `Replaced forbidden prototype key "${rawTabValue}" in Tabs slot value.`,
          });
        }
        const tabLabel = asNonEmptyString(p.trigger ?? p.label ?? p.title, tabValue);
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
      if (Array.isArray(rawProps.children)) {
        childIds.push(...flattenChildArray(rawProps.children, ctx, depth));
      }

      const rawValue = sanitizeJsonValue(
        rawProps.value,
        "Tabs",
        "value",
        0,
        ctx,
        new WeakSet(),
        true
      );

      return registerElement(ctx, tabsId, {
        type: "Tabs",
        props: {
          items: tabItems.length > 0 ? tabItems : [{ value: "tab-1", label: "Tab 1" }],
          ...(rawValue !== undefined && (typeof rawValue === "string" || isPlainObject(rawValue))
            ? { value: rawValue }
            : {}),
          ...(asOptionalString(rawProps.defaultValue)
            ? { defaultValue: asOptionalString(rawProps.defaultValue) }
            : tabItems[0]
              ? { defaultValue: tabItems[0].value }
              : {}),
          ...(rawProps.orientation === "horizontal" || rawProps.orientation === "vertical"
            ? { orientation: rawProps.orientation }
            : {}),
          ...(rawProps.size === "sm" || rawProps.size === "md" ? { size: rawProps.size } : {}),
          ...(asOptionalString(rawProps.ariaLabel)
            ? { ariaLabel: asOptionalString(rawProps.ariaLabel) }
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
        const itemId = asNonEmptyString(p.value ?? p.id, `section-${i + 1}`);
        const title = asNonEmptyString(p.trigger ?? p.title ?? p.label, `Section ${i + 1}`);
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
        const secTitle = asNonEmptyString(p.trigger ?? p.title, `Section ${i + 1}`);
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

    if (typeName === "Sources" || typeName === "SourcesBar") {
      const sourcesId = allocateElementId(ctx, preferredId, "sources");
      const rawSources = Array.isArray(rawProps.sources)
        ? rawProps.sources
        : Array.isArray(rawProps.items)
          ? rawProps.items
          : [];
      const safeSources = buildCanonicalSourcesList(rawSources, typeName, "sources", ctx);
      if (safeSources.length === 0) {
        return registerElement(ctx, sourcesId, {
          type: "Text",
          props: { content: "No verified sources", variant: "muted" },
          ...(slot ? { slot } : {}),
        });
      }
      return registerElement(ctx, sourcesId, {
        type: "SourcesBar",
        props: {
          sources: safeSources,
          ...(typeof rawProps.defaultExpanded === "boolean"
            ? { defaultExpanded: rawProps.defaultExpanded }
            : {}),
        },
        ...(slot ? { slot } : {}),
      });
    }

    // ── Standard mapped / pass-through component conversion ────────────────
    const compatEntry = Object.hasOwn(ctx.componentMap, typeName)
      ? ctx.componentMap[typeName]
      : Object.hasOwn(OPENUI_COMPONENT_COMPAT_MAP, typeName)
        ? OPENUI_COMPONENT_COMPAT_MAP[typeName]
        : undefined;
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

    const sanitizedRaw = (sanitizeJsonValue(propsWithoutChildren, typeName, "", 0, ctx) ??
      {}) as Record<string, unknown>;

    // Upgrade `$var` on value/checked/open/status props to `$bindState` for interactive controls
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
    if (
      (targetType === "Dialog" ||
        targetType === "Sheet" ||
        targetType === "Drawer" ||
        targetType === "ConfirmDialog" ||
        targetType === "Collapsible" ||
        targetType === "Callout" ||
        targetType === "ReasoningPanel") &&
      isPlainObject(rawProps.open) &&
      typeof rawProps.open.$var === "string"
    ) {
      const ptr = toSafeStatePointer(rawProps.open.$var);
      if (ptr) sanitizedRaw.open = { $bindState: ptr };
    }

    // Run prop normalizer on sanitized props (or raw props for Table/Chart/Select sub-nodes containing ElementNodes)
    const needsRawElementNodes =
      typeName === "Table" ||
      typeName === "DataTable" ||
      typeName === "EditableTable" ||
      typeName === "EntityList" ||
      typeName === "Steps" ||
      typeName === "Timeline" ||
      typeName === "Select" ||
      typeName === "RadioGroup" ||
      typeName === "Chips" ||
      typeName === "BreakdownBar" ||
      typeName === "ToolTrace" ||
      typeName === "AgentPlanCard" ||
      typeName === "ContextTray" ||
      typeName.includes("Chart");

    const mapInput = needsRawElementNodes
      ? {
          ...rawProps,
          ...(sanitizedRaw.value !== undefined ? { value: sanitizedRaw.value } : {}),
        }
      : sanitizedRaw;

    const mappedProps = compatEntry?.mapProps ? compatEntry.mapProps(mapInput) : sanitizedRaw;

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
