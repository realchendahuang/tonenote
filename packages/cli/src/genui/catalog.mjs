import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { CliUsageError, fetchJson, pathExists } from "../utils.mjs";

/**
 * @typedef {import("../cli.d.mts").GenUiCatalogComponentSchema} GenUiCatalogComponentSchema
 * @typedef {import("../cli.d.mts").GenUiCatalogActionSchema} GenUiCatalogActionSchema
 * @typedef {import("../cli.d.mts").GenUiCatalogSchema} GenUiCatalogSchema
 * @typedef {import("../cli.d.mts").GenUiCatalogInput} GenUiCatalogInput
 */

// ---------------------------------------------------------------------------
// Offline Tone GenUI Prompt Compiler & Spec / JSONL / Markdown Validator
// ---------------------------------------------------------------------------

/** @type {Readonly<Record<string, readonly string[]>>} */
export const BUILTIN_GENUI_GROUPS = {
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
};

/** @type {Readonly<Record<string, GenUiCatalogActionSchema>>} */
export const BUILTIN_GENUI_ACTIONS = {
  setState: {
    description: "Updates a shared state value at the given RFC 6901 JSON Pointer path.",
    risk: "write",
  },
  toggleState: {
    description: "Inverts a boolean state value at the given JSON Pointer path.",
    risk: "write",
  },
  resetState: {
    description: "Resets a specific state path or restores the initial state snapshot.",
    risk: "write",
  },
  submitForm: {
    description: "Dispatches a structured form submission to the host application handler.",
    risk: "write",
  },
  notify: {
    description: "Emits a host application notification event.",
    risk: "read",
  },
  trackChange: {
    description: "Reports reactive state transitions from watch listeners to the host app.",
    risk: "read",
  },
  navigate: {
    description: "Requests non-destructive navigation to another view or ancestor scope.",
    risk: "read",
  },
  deleteResource: {
    description: "Permanently deletes a host resource (requires fail-closed human approval).",
    risk: "destructive",
  },
};

/** @returns {GenUiCatalogSchema} */
export function createBuiltinGenUiCatalog() {
  /** @type {Record<string, GenUiCatalogComponentSchema>} */
  const components = {};
  for (const [category, names] of Object.entries(BUILTIN_GENUI_GROUPS)) {
    for (const name of names) {
      components[name] = {
        category,
        description: `Standard Tone UI ${name} (${category}) component.`,
        slots:
          name === "Card" ||
          name === "Stack" ||
          name === "Collapsible" ||
          name === "Form" ||
          name === "Tabs" ||
          name === "Alert" ||
          name === "Callout" ||
          name === "Banner" ||
          name === "ChartCard" ||
          name === "Dialog" ||
          name === "Sheet" ||
          name === "Drawer"
            ? ["default"]
            : [],
        events:
          name === "Button"
            ? ["press"]
            : name === "Form"
              ? ["submit"]
              : category === "input" || category === "navigation" || name === "Collapsible"
                ? ["change"]
                : [],
        bindableProps:
          name === "Input" ||
          name === "Textarea" ||
          name === "Slider" ||
          name === "ColorPicker" ||
          name === "Select" ||
          name === "SegmentedControl" ||
          name === "Tabs" ||
          name === "Accordion"
            ? ["value"]
            : name === "Switch" || name === "Checkbox"
              ? ["checked"]
              : name === "Collapsible" ||
                  name === "Dialog" ||
                  name === "Sheet" ||
                  name === "Drawer" ||
                  name === "ConfirmDialog"
                ? ["open"]
                : [],
      };
    }
  }
  return {
    name: "Tone UI Built-in Offline Catalog",
    version: "1.3.0",
    description: "Standard 59-component Tone GenUI built-in offline catalog.",
    components,
    actions: BUILTIN_GENUI_ACTIONS,
  };
}

export const BUILTIN_GENUI_CATALOG = createBuiltinGenUiCatalog();

export const FORBIDDEN_OBJECT_KEYS = new Set(["__proto__", "constructor", "prototype"]);
export const FORBIDDEN_PROP_KEYS = new Set([
  "dangerouslySetInnerHTML",
  "innerHTML",
  "outerHTML",
  "srcDoc",
  "srcdoc",
  "__proto__",
  "constructor",
  "prototype",
  "render",
  "asChild",
]);
export const EVENT_HANDLER_PROP_RE = /^on[a-z]/i;
export const URL_PROP_KEYS = new Set(["href", "src", "action", "formAction", "to", "url"]);
export const ALLOWED_URL_SCHEME_RE = /^(?:https?|mailto|tel):/i;
export const SAFE_RELATIVE_URL_RE = /^(?:\/(?![/\\])|#|\.\.?\/)/;
export const DANGEROUS_INLINE_SCHEME_RE =
  /^(?:javascript|vbscript):|^data:(?:text\/html|image\/svg\+xml|application\/)/i;
export const FORBIDDEN_REGEX_VALIDATION_KEYS = new Set(["pattern", "regex", "regexp"]);

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
export function isPlainJsonObject(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * @param {object} obj
 * @param {string} key
 * @returns {boolean}
 */
export function hasOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

/**
 * @param {string} raw
 * @returns {string}
 */
export function stripAsciiControlChars(raw) {
  let out = "";
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    if (code > 0x1f && code !== 0x7f) {
      out += raw[i];
    }
  }
  return out;
}

/**
 * Strict allowlist URL validator matching `@tone-ui/json-render` security policy.
 * Allows only `https:`, `http:`, `mailto:`, `tel:`, and relative paths (`/`, `#`, `./`, `../`).
 * Blocks `javascript:`, `data:`, `vbscript:`, protocol-relative `//`, and control-character bypasses.
 * @param {string} raw
 * @returns {boolean}
 */
export function isSafeGenUiUrl(raw) {
  const normalized = stripAsciiControlChars(raw).trim();
  if (normalized.length === 0) return true;
  if (SAFE_RELATIVE_URL_RE.test(normalized)) return true;
  return ALLOWED_URL_SCHEME_RE.test(normalized);
}

/**
 * Estimates LLM token count offline with zero external dependencies (~4 ASCII chars/token, CJK-aware).
 * @param {string} text
 * @returns {number}
 */
export function estimateTokenCount(text) {
  if (!text) return 0;
  let asciiCount = 0;
  let cjkCount = 0;
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (
      (code >= 0x4e00 && code <= 0x9fff) ||
      (code >= 0x3400 && code <= 0x4dbf) ||
      (code >= 0x3000 && code <= 0x303f) ||
      (code >= 0xff00 && code <= 0xffef)
    ) {
      cjkCount += 1;
    } else {
      asciiCount += 1;
    }
  }
  return Math.ceil(asciiCount / 4 + cjkCount * 0.75);
}

/**
 * @param {unknown} raw
 * @returns {GenUiCatalogSchema}
 */
export function normalizeGenUiCatalog(raw) {
  if (!isPlainJsonObject(raw)) {
    throw new CliUsageError("Invalid catalog JSON: expected a JSON object.");
  }
  const inner = isPlainJsonObject(raw.schema) ? raw.schema : raw;
  if (!isPlainJsonObject(inner.components)) {
    throw new CliUsageError(
      'Invalid catalog JSON: expected a "components" (or "schema.components") object.'
    );
  }
  return {
    name:
      typeof inner.name === "string" && inner.name.trim()
        ? inner.name.trim()
        : "Tone UI Generative Catalog",
    version:
      typeof inner.version === "string" && inner.version.trim()
        ? inner.version.trim()
        : typeof raw.version === "string" && raw.version.trim()
          ? raw.version.trim()
          : "1.0.0",
    description:
      typeof inner.description === "string"
        ? inner.description
        : typeof raw.description === "string"
          ? raw.description
          : undefined,
    rules: Array.isArray(inner.rules)
      ? inner.rules.filter(/** @returns {r is string} */ (r) => typeof r === "string")
      : Array.isArray(raw.rules)
        ? raw.rules.filter(/** @returns {r is string} */ (r) => typeof r === "string")
        : undefined,
    components: /** @type {Readonly<Record<string, GenUiCatalogComponentSchema>>} */ (
      inner.components
    ),
    actions: isPlainJsonObject(inner.actions)
      ? /** @type {Readonly<Record<string, GenUiCatalogActionSchema>>} */ (inner.actions)
      : {},
    functions: isPlainJsonObject(inner.functions)
      ? /** @type {Readonly<Record<string, import("../cli.d.mts").GenUiCatalogFunctionSchema | string>>} */ (
          inner.functions
        )
      : undefined,
  };
}

/**
 * @param {string} cwd
 * @returns {Promise<string | null>}
 */
export async function discoverLocalCatalogPath(cwd) {
  let current = path.resolve(cwd);
  const startDir = current;
  for (let depth = 0; depth < 12; depth += 1) {
    const candidates = [
      path.join(current, "apps", "web", "public", "r", "tone", "catalog.json"),
      path.join(current, "public", "r", "tone", "catalog.json"),
      path.join(current, ".tonenote", "tone", "catalog.json"),
      ...(current === startDir ? [path.join(current, "catalog.json")] : []),
    ];
    for (const candidate of candidates) {
      if (await pathExists(candidate)) {
        try {
          const info = await stat(candidate);
          if (info.isFile()) return candidate;
        } catch {
          // ignore unreadable candidates
        }
      }
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return null;
}

/**
 * @param {{
 *   catalogPath?: string;
 *   cwd: string;
 *   origin: string;
 *   fetchFn: typeof globalThis.fetch;
 *   timeoutMs: number;
 *   allowRemote: boolean;
 * }} params
 * @returns {Promise<{ catalog: GenUiCatalogSchema; source: "file" | "local" | "remote" | "builtin"; path: string | null }>}
 */
export async function loadGenUiCatalog({
  catalogPath,
  cwd,
  origin,
  fetchFn,
  timeoutMs,
  allowRemote,
}) {
  if (catalogPath) {
    const resolved = path.resolve(cwd, catalogPath);
    let rawText;
    try {
      rawText = await readFile(resolved, "utf8");
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new CliUsageError(`Failed to read catalog file "${catalogPath}": ${detail}`);
    }
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new CliUsageError(`Invalid JSON in catalog file "${catalogPath}": ${detail}`);
    }
    return { catalog: normalizeGenUiCatalog(parsed), source: "file", path: resolved };
  }

  const discovered = await discoverLocalCatalogPath(cwd);
  if (discovered) {
    const rawText = await readFile(discovered, "utf8");
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new CliUsageError(`Invalid JSON in local catalog "${discovered}": ${detail}`);
    }
    return { catalog: normalizeGenUiCatalog(parsed), source: "local", path: discovered };
  }

  if (allowRemote) {
    const remoteUrl = `${origin}/r/tone/catalog.json`;
    const parsed = await fetchJson(fetchFn, remoteUrl, "Tone GenUI catalog", timeoutMs);
    return { catalog: normalizeGenUiCatalog(parsed), source: "remote", path: remoteUrl };
  }

  return { catalog: BUILTIN_GENUI_CATALOG, source: "builtin", path: null };
}
