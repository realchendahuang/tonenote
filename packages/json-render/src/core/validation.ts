/**
 * Declarative field validation engine, URL protocol allowlist, and forbidden prop
 * security scanner.
 *
 * Security invariants:
 * - Strictly zero model-controlled `new RegExp` (linear-time character validators only).
 * - URL allowlist strips ASCII control chars and only permits `https:`, `http:`, `mailto:`, `tel:`,
 *   and relative paths (`/`, `#`, `./`, `../`).
 */

import { isForbiddenObjectKey, normalizeActionTrigger, parseJsonPointer } from "./spec-engine.ts";
import {
  FORBIDDEN_OBJECT_KEYS,
  FORBIDDEN_PROP_KEYS,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  type FieldValidationRule,
  type ToneCatalogLike,
  type ToneFieldValidationResult,
  type ToneFormFieldError,
  type ToneFormValidationResult,
  type ToneRegisteredFormField,
  type ToneSpec,
  type ToneSpecElement,
  type ToneValidationCode,
  type ToneValidationResult,
} from "./types.ts";

const EVENT_HANDLER_PROP_RE = /^on[a-z]/i;
const URL_PROP_KEYS = new Set(["href", "src", "action", "formAction", "to", "url"]);
const ALLOWED_URL_SCHEME_RE = /^(?:https?|mailto|tel):/i;
const SAFE_RELATIVE_URL_RE = /^(?:\/(?![/\\])|#|\.\.?\/)/;

/**
 * Returns true if a prop key represents an inline DOM/React/Vue event handler
 * (`onClick`, `onclick`, `onerror`, `onmouseover`, `onanimationstart`, etc.).
 */
export function isInlineEventHandlerProp(key: string): boolean {
  return EVENT_HANDLER_PROP_RE.test(key);
}

const ALLOWED_VALIDATION_RULE_KEYS: ReadonlySet<string> = new Set([
  "required",
  "minLength",
  "maxLength",
  "min",
  "max",
  "email",
  "safeUrl",
]);

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value) as unknown;
  return proto === Object.prototype || proto === null;
}

function stripAsciiControlChars(raw: string): string {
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
 * Strict allowlist URL normalizer: strips ASCII control characters (`\u0000-\u001f`, `\u007f`)
 * and trims whitespace, returning the sanitized URL only when it passes allowlist validation
 * (`https:`, `http:`, `mailto:`, `tel:`, or safe relative paths `/`, `#`, `./`, `../`).
 * Returns `undefined` for empty or unsafe inputs so callers never emit unstripped control chars.
 */
export function normalizeSafeCatalogUrl(raw: string): string | undefined {
  const normalized = stripAsciiControlChars(raw).trim();
  if (normalized.length === 0) return undefined;
  if (SAFE_RELATIVE_URL_RE.test(normalized) || ALLOWED_URL_SCHEME_RE.test(normalized)) {
    return normalized;
  }
  return undefined;
}

/**
 * Strict allowlist URL validator: strips ASCII control characters (`\u0000-\u001f`, `\u007f`)
 * before checking so browser-stripped control characters (e.g. `java\tscript:`) cannot bypass,
 * and allows only `https:`, `http:`, `mailto:`, `tel:`, and relative paths (`/`, `#`, `./`, `../`).
 */
export function isSafeCatalogUrl(raw: string): boolean {
  const normalized = stripAsciiControlChars(raw).trim();
  if (normalized.length === 0) return true;
  if (SAFE_RELATIVE_URL_RE.test(normalized)) return true;
  return ALLOWED_URL_SCHEME_RE.test(normalized);
}

/**
 * Recursively scans a raw JSON prop object for forbidden/unsafe keys
 * (`dangerouslySetInnerHTML`, `on*` inline handlers, `__proto__`, `constructor`,
 * `prototype`, `render`, `asChild`, non-allowlisted URL schemes, or excessive nesting depth).
 */
export function findForbiddenPropViolation(
  value: unknown,
  path = "",
  depth = 0,
  maxDepth: number = MAX_SPEC_DEPTH
): string | null {
  if (depth > maxDepth) {
    return `Maximum prop nesting depth exceeded (limit: ${maxDepth}) at "${path || "(root)"}".`;
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      const hit = findForbiddenPropViolation(value[i], `${path}[${i}]`, depth + 1, maxDepth);
      if (hit) return hit;
    }
    return null;
  }

  if (!isPlainRecord(value)) {
    return null;
  }

  for (const key of Object.keys(value)) {
    const keyPath = path ? `${path}.${key}` : key;
    if (FORBIDDEN_PROP_KEYS.has(key)) {
      return `Forbidden prop "${keyPath}" is blocked by catalog security policy.`;
    }
    if (EVENT_HANDLER_PROP_RE.test(key)) {
      return `Inline event prop "${keyPath}" is blocked; declare events under element.on instead.`;
    }
    const entry = value[key];
    if (URL_PROP_KEYS.has(key) && typeof entry === "string" && !isSafeCatalogUrl(entry)) {
      return `Unsafe URL scheme in prop "${keyPath}" is blocked by catalog security policy.`;
    }
    const nested = findForbiddenPropViolation(entry, keyPath, depth + 1, maxDepth);
    if (nested) return nested;
  }

  return null;
}

/**
 * Linear-time O(n), zero-RegExp RFC-practical email check (completely immune to ReDoS).
 */
export function isValidEmailAddress(raw: string): boolean {
  const trimmed = raw.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;

  let atIndex = -1;
  for (let i = 0; i < trimmed.length; i += 1) {
    const code = trimmed.charCodeAt(i);
    if (code <= 0x20 || code === 0x7f) return false;
    if (code === 0x40) {
      if (atIndex !== -1) return false;
      atIndex = i;
    }
  }
  if (atIndex <= 0 || atIndex >= trimmed.length - 3) return false;

  const local = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex + 1);
  if (local.length > 64 || domain.length > 253) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  if (domain.startsWith(".") || domain.endsWith(".") || !domain.includes(".")) return false;

  const labels = domain.split(".");
  if (labels.length < 2) return false;
  for (let li = 0; li < labels.length; li += 1) {
    const label = labels[li]!;
    if (label.length === 0 || label.length > 63) return false;
    if (label.startsWith("-") || label.endsWith("-")) return false;
    const isTld = li === labels.length - 1;
    if (isTld && label.length < 2) return false;
    for (let ci = 0; ci < label.length; ci += 1) {
      const ch = label.charCodeAt(ci);
      const isAlpha = (ch >= 0x41 && ch <= 0x5a) || (ch >= 0x61 && ch <= 0x7a);
      const isDigit = ch >= 0x30 && ch <= 0x39;
      const isHyphen = ch === 0x2d;
      if (isTld) {
        if (!isAlpha) return false;
      } else if (!isAlpha && !isDigit && !isHyphen) {
        return false;
      }
    }
  }

  return true;
}

function isValidSafeUrlFieldValue(raw: string): boolean {
  const stripped = stripAsciiControlChars(raw).trim();
  if (stripped.length === 0) return false;
  if (!isSafeCatalogUrl(raw)) return false;
  if (SAFE_RELATIVE_URL_RE.test(stripped)) return true;

  const lower = stripped.toLowerCase();
  if (lower.startsWith("http://") || lower.startsWith("https://")) {
    try {
      const parsed = new URL(stripped);
      return (
        (parsed.protocol === "http:" || parsed.protocol === "https:") && parsed.hostname.length > 0
      );
    } catch {
      return false;
    }
  }
  if (lower.startsWith("mailto:")) {
    return isValidEmailAddress(stripped.slice("mailto:".length));
  }
  if (lower.startsWith("tel:")) {
    return stripped.slice("tel:".length).trim().length > 0;
  }
  return false;
}

function unpackNumericBound(
  bound: number | { readonly value: number; readonly message?: string }
): { readonly value: number; readonly message?: string } {
  if (typeof bound === "number") {
    return { value: bound };
  }
  return bound;
}

function isEmptyForRequired(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  if (typeof value === "string") return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "boolean") return !value;
  return false;
}

function checkBoolOrMsg(name: string, val: unknown): string | null {
  if (val !== undefined && typeof val !== "boolean" && typeof val !== "string") {
    return `Validation rule "${name}" must be a boolean or custom error string.`;
  }
  return null;
}

function isBlankOptional(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  if (typeof value === "string") return value.trim().length === 0;
  return false;
}

/**
 * Validates the declarative `element.validate` rule structure itself so models
 * cannot inject forbidden keys or arbitrary regex patterns (e.g. `pattern`/`regex`).
 */
export function validateFieldValidationRule(rule: unknown): string | null {
  if (rule === undefined) return null;
  if (!isPlainRecord(rule)) {
    return "Element `validate` must be a plain object.";
  }

  for (const key of Object.keys(rule)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key)) {
      return `Forbidden key "${key}" inside element.validate.`;
    }
    if (!ALLOWED_VALIDATION_RULE_KEYS.has(key)) {
      return `Unsupported validation rule "${key}" (arbitrary regex/pattern rules are forbidden).`;
    }
  }

  const checkBound = (name: string, val: unknown): string | null => {
    if (val === undefined) return null;
    if (typeof val === "number") {
      return Number.isFinite(val) ? null : `Validation rule "${name}" must be a finite number.`;
    }
    if (isPlainRecord(val)) {
      for (const subKey of Object.keys(val)) {
        if (FORBIDDEN_OBJECT_KEYS.has(subKey)) {
          return `Forbidden key "${subKey}" inside validate.${name}.`;
        }
        if (subKey !== "value" && subKey !== "message") {
          return `Unsupported key "${subKey}" inside validate.${name}.`;
        }
      }
      if (typeof val.value !== "number" || !Number.isFinite(val.value)) {
        return `validate.${name}.value must be a finite number.`;
      }
      if (val.message !== undefined && typeof val.message !== "string") {
        return `validate.${name}.message must be a string.`;
      }
      return null;
    }
    return `Validation rule "${name}" must be a finite number or { value, message }.`;
  };

  return (
    checkBoolOrMsg("required", rule.required) ??
    checkBoolOrMsg("email", rule.email) ??
    checkBoolOrMsg("safeUrl", rule.safeUrl) ??
    checkBound("minLength", rule.minLength) ??
    checkBound("maxLength", rule.maxLength) ??
    checkBound("min", rule.min) ??
    checkBound("max", rule.max)
  );
}

/**
 * Evaluates a single field value against declarative `FieldValidationRule`.
 */
export function validateFieldValue(
  value: unknown,
  rule: FieldValidationRule | undefined
): ToneFieldValidationResult {
  if (!rule) return { valid: true };

  if (rule.required) {
    if (isEmptyForRequired(value)) {
      return {
        valid: false,
        rule: "required",
        message: typeof rule.required === "string" ? rule.required : "This field is required.",
      };
    }
  } else if (isBlankOptional(value)) {
    return { valid: true };
  }

  if (rule.minLength !== undefined) {
    const { value: minLen, message } = unpackNumericBound(rule.minLength);
    const len = typeof value === "string" || Array.isArray(value) ? value.length : -1;
    if (len < minLen) {
      return {
        valid: false,
        rule: "minLength",
        message: message ?? `Must be at least ${minLen} characters.`,
      };
    }
  }

  if (rule.maxLength !== undefined) {
    const { value: maxLen, message } = unpackNumericBound(rule.maxLength);
    const len = typeof value === "string" || Array.isArray(value) ? value.length : Infinity;
    if (len > maxLen) {
      return {
        valid: false,
        rule: "maxLength",
        message: message ?? `Must be at most ${maxLen} characters.`,
      };
    }
  }

  if (rule.min !== undefined) {
    const { value: minVal, message } = unpackNumericBound(rule.min);
    const num =
      typeof value === "number"
        ? value
        : typeof value === "string" && value.trim() !== ""
          ? Number(value)
          : NaN;
    if (!Number.isFinite(num) || num < minVal) {
      return {
        valid: false,
        rule: "min",
        message: message ?? `Must be at least ${minVal}.`,
      };
    }
  }

  if (rule.max !== undefined) {
    const { value: maxVal, message } = unpackNumericBound(rule.max);
    const num =
      typeof value === "number"
        ? value
        : typeof value === "string" && value.trim() !== ""
          ? Number(value)
          : NaN;
    if (!Number.isFinite(num) || num > maxVal) {
      return {
        valid: false,
        rule: "max",
        message: message ?? `Must be at most ${maxVal}.`,
      };
    }
  }

  if (rule.email) {
    if (typeof value !== "string" || !isValidEmailAddress(value)) {
      return {
        valid: false,
        rule: "email",
        message:
          typeof rule.email === "string" ? rule.email : "Please enter a valid email address.",
      };
    }
  }

  if (rule.safeUrl) {
    if (typeof value !== "string" || !isValidSafeUrlFieldValue(value)) {
      return {
        valid: false,
        rule: "safeUrl",
        message:
          typeof rule.safeUrl === "string"
            ? rule.safeUrl
            : "Please enter a valid safe URL (https, http, mailto, tel, or relative path).",
      };
    }
  }

  return { valid: true };
}

/**
 * Validates a collection of registered form fields and returns structured
 * field-level error mappings for gating `Form` submission.
 */
export function validateForm(
  fields: readonly ToneRegisteredFormField[],
  readStatePath: (pointer: string) => unknown,
  scopeElementKey?: string
): ToneFormValidationResult {
  const errors: Record<string, string> = {};
  const failedFields: ToneFormFieldError[] = [];

  for (const field of fields) {
    if (scopeElementKey && field.formScopeKey && field.formScopeKey !== scopeElementKey) {
      continue;
    }
    const currentValue = field.getValue
      ? field.getValue()
      : field.statePath
        ? readStatePath(field.statePath)
        : undefined;
    const result = validateFieldValue(currentValue, field.rule);
    if (!result.valid) {
      const msg = result.message ?? "Invalid value.";
      errors[field.fieldKey] = msg;
      failedFields.push({
        fieldKey: field.fieldKey,
        elementKey: field.elementKey,
        statePath: field.statePath,
        message: msg,
        rule: result.rule,
      });
    }
  }

  return {
    valid: failedFields.length === 0,
    errors,
    fields: failedFields,
  };
}

export interface ValidateToneSpecDocumentOptions {
  /** Reject empty `spec.root` string (default `false` for streaming draft specs). */
  readonly requireRoot?: boolean;
  /** Optional per-element hook for catalog-specific checks (e.g. `$fn` allowlist). */
  readonly inspectElement?: (
    key: string,
    element: ToneSpecElement,
    recordIssue: (code: ToneValidationCode, message: string) => void
  ) => void;
  /** Join all issues with `" | "` in `message` instead of returning only `issues[0]` (default `false`). */
  readonly joinIssueMessages?: boolean;
}

/**
 * Framework-agnostic structural, security, and graph validator for `ToneSpec` documents
 * (used by Zod React, Vue 3, and Vanilla GenUI catalogs so all frameworks enforce identical
 * component allowlists, forbidden props, pointers, cycles, depth, and node budgets).
 */
export function validateToneSpecDocument(
  rawSpec: unknown,
  catalog: Pick<ToneCatalogLike, "hasAction" | "validateProps">,
  options?: ValidateToneSpecDocumentOptions
): ToneValidationResult<ToneSpec> {
  if (!isPlainRecord(rawSpec)) {
    return {
      ok: false,
      code: "INVALID_SPEC",
      message: "ToneSpec must be a plain object with `root` and `elements`.",
      issues: ["ToneSpec must be a plain object."],
    };
  }
  if (typeof rawSpec.root !== "string") {
    return {
      ok: false,
      code: "INVALID_SPEC",
      message: "ToneSpec `root` must be a string.",
      issues: ["ToneSpec `root` must be a string."],
    };
  }
  if (!isPlainRecord(rawSpec.elements)) {
    return {
      ok: false,
      code: "INVALID_SPEC",
      message: "ToneSpec `elements` must be a plain object.",
      issues: ["ToneSpec `elements` must be a plain object."],
    };
  }

  const spec = rawSpec as unknown as ToneSpec;
  const issues: string[] = [];
  let firstCode: ToneValidationCode = "INVALID_SPEC";
  const recordIssue = (code: ToneValidationCode, msg: string) => {
    if (issues.length === 0) firstCode = code;
    issues.push(msg);
  };

  const requireRoot = options?.requireRoot ?? false;
  if ((requireRoot || spec.root.length > 0) && !Object.hasOwn(spec.elements, spec.root)) {
    recordIssue("MISSING_ELEMENT", `Root element "${spec.root}" does not exist in spec.elements.`);
    if (requireRoot) {
      return {
        ok: false,
        code: "MISSING_ELEMENT",
        message: `Root element "${spec.root}" does not exist in spec.elements.`,
        issues: [`Root key "${spec.root}" not found.`],
      };
    }
  }

  if (spec.state !== undefined) {
    if (!isPlainRecord(spec.state)) {
      recordIssue("INVALID_SPEC", "ToneSpec `state` must be a plain object when provided.");
    } else {
      const forbiddenState = findForbiddenPropViolation(spec.state, "state");
      if (forbiddenState) {
        recordIssue("FORBIDDEN_PROP", forbiddenState);
      }
    }
  }

  for (const [key, element] of Object.entries(spec.elements)) {
    if (isForbiddenObjectKey(key)) {
      recordIssue("FORBIDDEN_PROP", `[${key}] element key is a forbidden prototype key.`);
      continue;
    }
    if (!isPlainRecord(element) || typeof element.type !== "string" || element.type.length === 0) {
      recordIssue(
        "INVALID_SPEC",
        `[${key}] element must be a plain object with a non-empty string "type".`
      );
      continue;
    }

    const propCheck = catalog.validateProps(element.type, element.props ?? {});
    if (!propCheck.ok) {
      recordIssue(propCheck.code, `[${key}] ${propCheck.message}`);
    }

    if (element.repeat !== undefined) {
      if (!isPlainRecord(element.repeat) || typeof element.repeat.statePath !== "string") {
        recordIssue("INVALID_SPEC", `[${key}].repeat must specify a JSON Pointer statePath.`);
      } else {
        try {
          parseJsonPointer(element.repeat.statePath);
        } catch (err) {
          recordIssue(
            "FORBIDDEN_PROP",
            `[${key}].repeat.statePath ${err instanceof Error ? err.message : "is invalid."}`
          );
        }
        if (
          element.repeat.key !== undefined &&
          (typeof element.repeat.key !== "string" || isForbiddenObjectKey(element.repeat.key))
        ) {
          const repeatKeyLabel =
            typeof element.repeat.key === "string" ? element.repeat.key : typeof element.repeat.key;
          recordIssue(
            "FORBIDDEN_PROP",
            `[${key}].repeat.key "${repeatKeyLabel}" is forbidden or invalid.`
          );
        }
      }
    }

    if (element.validate !== undefined) {
      const ruleError = validateFieldValidationRule(element.validate);
      if (ruleError) {
        recordIssue("INVALID_VALIDATION_RULE", `[${key}].validate: ${ruleError}`);
      }
    }

    if (element.slot !== undefined) {
      if (typeof element.slot !== "string") {
        recordIssue("INVALID_SPEC", `[${key}].slot must be a string.`);
      } else if (isForbiddenObjectKey(element.slot)) {
        recordIssue(
          "FORBIDDEN_PROP",
          `[${key}].slot "${element.slot}" is a forbidden prototype key.`
        );
      }
    }

    if (options?.inspectElement) {
      options.inspectElement(key, element as unknown as ToneSpecElement, recordIssue);
    }

    if (element.children !== undefined) {
      if (!Array.isArray(element.children)) {
        recordIssue("INVALID_SPEC", `[${key}].children must be an array of element keys.`);
      } else {
        for (const childId of element.children) {
          if (typeof childId !== "string") {
            recordIssue("INVALID_SPEC", `[${key}].children entries must be element key strings.`);
            continue;
          }
          if (!Object.hasOwn(spec.elements, childId)) {
            recordIssue(
              "MISSING_ELEMENT",
              `[${key}] references missing child element "${childId}".`
            );
          }
        }
      }
    }

    if (element.on !== undefined) {
      if (!isPlainRecord(element.on)) {
        recordIssue("INVALID_SPEC", `[${key}].on must be a plain object.`);
      } else {
        for (const [eventName, trigger] of Object.entries(element.on)) {
          for (const binding of normalizeActionTrigger(trigger)) {
            if (!catalog.hasAction(binding.action)) {
              recordIssue(
                "UNKNOWN_ACTION",
                `[${key}].on.${eventName} references undeclared action "${binding.action}".`
              );
            } else if (binding.params) {
              const forbiddenParam = findForbiddenPropViolation(binding.params);
              if (forbiddenParam) {
                recordIssue("FORBIDDEN_PROP", `[${key}].on.${eventName} ${forbiddenParam}`);
              }
            }
          }
        }
      }
    }

    if (element.watch !== undefined) {
      if (!isPlainRecord(element.watch)) {
        recordIssue("INVALID_SPEC", `[${key}].watch must be a plain object.`);
      } else {
        for (const [watchPath, trigger] of Object.entries(element.watch)) {
          if (!watchPath.startsWith("/")) {
            recordIssue(
              "INVALID_SPEC",
              `[${key}].watch key "${watchPath}" must be a JSON Pointer starting with "/".`
            );
          } else {
            try {
              parseJsonPointer(watchPath);
            } catch (err) {
              recordIssue(
                "FORBIDDEN_PROP",
                `[${key}].watch key "${watchPath}" ${err instanceof Error ? err.message : "is invalid."}`
              );
            }
          }
          for (const binding of normalizeActionTrigger(trigger)) {
            if (!catalog.hasAction(binding.action)) {
              recordIssue(
                "UNKNOWN_ACTION",
                `[${key}].watch["${watchPath}"] references undeclared action "${binding.action}".`
              );
            } else if (binding.params) {
              const forbiddenParam = findForbiddenPropViolation(binding.params);
              if (forbiddenParam) {
                recordIssue("FORBIDDEN_PROP", `[${key}].watch["${watchPath}"] ${forbiddenParam}`);
              }
            }
          }
        }
      }
    }
  }

  // Graph cycle, depth, and expanded node budget validation
  const visiting = new Set<string>();
  const memoStats = new Map<string, { expandedNodes: number; maxHeight: number }>();
  let depthViolationRecorded = false;

  const inspectGraph = (
    nodeId: string,
    depth: number
  ): { expandedNodes: number; maxHeight: number } => {
    if (visiting.has(nodeId)) {
      recordIssue("CYCLE_DETECTED", `Circular element reference detected at "${nodeId}".`);
      return { expandedNodes: 1, maxHeight: 0 };
    }
    const cached = memoStats.get(nodeId);
    if (cached) {
      if (!depthViolationRecorded && depth + cached.maxHeight > MAX_SPEC_DEPTH) {
        depthViolationRecorded = true;
        recordIssue(
          "INVALID_SPEC",
          `Maximum spec nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}) at "${nodeId}".`
        );
      }
      return cached;
    }
    if (!depthViolationRecorded && depth > MAX_SPEC_DEPTH) {
      depthViolationRecorded = true;
      recordIssue(
        "INVALID_SPEC",
        `Maximum spec nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}) at "${nodeId}".`
      );
      return { expandedNodes: 1, maxHeight: 0 };
    }

    visiting.add(nodeId);
    const el = spec.elements[nodeId];
    let expandedNodes = 1;
    let maxHeight = 0;
    if (isPlainRecord(el) && Array.isArray(el.children)) {
      for (const childId of el.children) {
        if (typeof childId === "string" && Object.hasOwn(spec.elements, childId)) {
          const childStats = inspectGraph(childId, depth + 1);
          expandedNodes = Math.min(MAX_RENDER_NODES + 1, expandedNodes + childStats.expandedNodes);
          maxHeight = Math.max(maxHeight, childStats.maxHeight + 1);
        }
      }
    }
    visiting.delete(nodeId);
    const stats = { expandedNodes, maxHeight };
    memoStats.set(nodeId, stats);
    return stats;
  };

  if (spec.root.length > 0 && Object.hasOwn(spec.elements, spec.root)) {
    const rootStats = inspectGraph(spec.root, 0);
    if (rootStats.expandedNodes > MAX_RENDER_NODES) {
      recordIssue(
        "INVALID_SPEC",
        `Spec exceeds maximum rendered node budget (${MAX_RENDER_NODES}).`
      );
    }
  }

  if (issues.length > 0) {
    return {
      ok: false,
      code: firstCode,
      message: options?.joinIssueMessages ? issues.join(" | ") : issues[0]!,
      issues,
    };
  }

  return { ok: true, data: spec };
}
