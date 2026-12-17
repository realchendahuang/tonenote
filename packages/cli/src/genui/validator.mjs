import { MAX_ARRAY_INDEX, MAX_RENDER_NODES, MAX_SPEC_DEPTH } from "../constants.mjs";
import { truncateText } from "../utils.mjs";
import {
  BUILTIN_GENUI_CATALOG,
  DANGEROUS_INLINE_SCHEME_RE,
  EVENT_HANDLER_PROP_RE,
  FORBIDDEN_OBJECT_KEYS,
  FORBIDDEN_PROP_KEYS,
  FORBIDDEN_REGEX_VALIDATION_KEYS,
  hasOwn,
  isPlainJsonObject,
  isSafeGenUiUrl,
  normalizeGenUiCatalog,
  stripAsciiControlChars,
  URL_PROP_KEYS,
} from "./catalog.mjs";

/**
 * @typedef {import("../cli.d.mts").GenUiCatalogSchema} GenUiCatalogSchema
 * @typedef {import("../cli.d.mts").GenUiValidationCode} GenUiValidationCode
 * @typedef {import("../cli.d.mts").GenUiValidationIssue} GenUiValidationIssue
 * @typedef {import("../cli.d.mts").GenUiValidationReport} GenUiValidationReport
 * @typedef {import("../cli.d.mts").ValidateGenUiOptions} ValidateGenUiOptions
 */

const STRICT_CLI_ARRAY_INDEX_RE = /^(?:0|[1-9]\d*)$/;

/**
 * @param {string} segment
 * @returns {number}
 */
function parseStrictCliArrayIndex(segment) {
  if (!STRICT_CLI_ARRAY_INDEX_RE.test(segment)) return -1;
  const idx = Number(segment);
  if (!Number.isSafeInteger(idx) || idx < 0 || idx > MAX_ARRAY_INDEX) return -1;
  return idx;
}

/**
 * @param {string} pointer
 * @returns {string[]}
 */
function parseSafeJsonPointer(pointer) {
  if (pointer === "") return [];
  if (!pointer.startsWith("/")) {
    throw new Error(`Invalid JSON Pointer "${pointer}": must start with "/".`);
  }
  const segments = pointer
    .slice(1)
    .split("/")
    .map((seg) => seg.replace(/~1/g, "/").replace(/~0/g, "~"));
  if (segments.length > MAX_SPEC_DEPTH) {
    throw new Error(`JSON Pointer "${pointer}" exceeds maximum depth limit (${MAX_SPEC_DEPTH}).`);
  }
  for (const segment of segments) {
    if (FORBIDDEN_OBJECT_KEYS.has(segment)) {
      throw new Error(`Forbidden JSON Pointer segment "${segment}" in "${pointer}".`);
    }
  }
  return segments;
}

/**
 * @param {unknown} value
 * @returns {boolean}
 */
function isGenUiDynamicExpr(value) {
  if (!isPlainJsonObject(value)) return false;
  const keys = Object.keys(value);
  if (keys.length === 1) {
    if (typeof value.$state === "string") return true;
    if (typeof value.$bindState === "string") return true;
    if (typeof value.$event === "string") return true;
    if (typeof value.$template === "string") return true;
    if (typeof value.$item === "string") return true;
    if (value.$index === true) return true;
  }
  if (
    hasOwn(value, "$cond") &&
    hasOwn(value, "$then") &&
    keys.every((k) => k === "$cond" || k === "$then" || k === "$else")
  ) {
    return true;
  }
  if (
    typeof value.$fn === "string" &&
    Array.isArray(value.args) &&
    keys.every((k) => k === "$fn" || k === "args")
  ) {
    return true;
  }
  return false;
}

/**
 * @param {unknown} value
 * @param {string} basePath
 * @param {GenUiValidationIssue[]} issues
 * @param {string | undefined} elementId
 * @param {number | undefined} line
 * @param {number} [depth]
 */
function scanRawValueForPrototypePollution(value, basePath, issues, elementId, line, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) {
    issues.push({
      code: "MAX_DEPTH_EXCEEDED",
      severity: "error",
      message: `Maximum JSON nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}) at "${basePath}".`,
      elementId,
      path: basePath,
      line,
      suggestion: `Flatten nested structures so depth does not exceed ${MAX_SPEC_DEPTH}.`,
    });
    return;
  }
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      scanRawValueForPrototypePollution(
        value[i],
        `${basePath}[${i}]`,
        issues,
        elementId,
        line,
        depth + 1
      );
    }
    return;
  }
  if (!isPlainJsonObject(value)) return;
  for (const key of Object.keys(value)) {
    const keyPath = basePath ? `${basePath}.${key}` : key;
    if (FORBIDDEN_OBJECT_KEYS.has(key)) {
      issues.push({
        code: "FORBIDDEN_PROP",
        severity: "error",
        message: `Forbidden prototype-pollution key "${key}" at "${keyPath}".`,
        elementId,
        path: keyPath,
        line,
        suggestion: `Remove forbidden key "${key}".`,
      });
      continue;
    }
    scanRawValueForPrototypePollution(value[key], keyPath, issues, elementId, line, depth + 1);
  }
}

/**
 * @param {unknown} value
 * @param {string} basePath
 * @param {GenUiValidationIssue[]} issues
 * @param {string | undefined} elementId
 * @param {number} [depth]
 */
function scanPropsSecurity(value, basePath, issues, elementId, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) {
    issues.push({
      code: "MAX_DEPTH_EXCEEDED",
      severity: "error",
      message: `Maximum prop nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}) at "${basePath}".`,
      elementId,
      path: basePath,
      suggestion: `Reduce nested prop depth to <= ${MAX_SPEC_DEPTH}.`,
    });
    return;
  }

  if (typeof value === "string") {
    const normalized = stripAsciiControlChars(value).trim();
    if (DANGEROUS_INLINE_SCHEME_RE.test(normalized)) {
      issues.push({
        code: "UNSAFE_URL",
        severity: "error",
        message: `Unsafe URL/payload scheme blocked at "${basePath}".`,
        elementId,
        path: basePath,
        suggestion: "Use only https:, http:, mailto:, tel:, or relative paths (/, #, ./, ../).",
      });
    }
    return;
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      scanPropsSecurity(value[i], `${basePath}[${i}]`, issues, elementId, depth + 1);
    }
    return;
  }

  if (!isPlainJsonObject(value)) return;

  for (const key of Object.keys(value)) {
    const keyPath = basePath ? `${basePath}.${key}` : key;
    if (FORBIDDEN_PROP_KEYS.has(key)) {
      issues.push({
        code: "FORBIDDEN_PROP",
        severity: "error",
        message: `Forbidden prop key "${key}" at "${keyPath}" is blocked by security policy.`,
        elementId,
        path: keyPath,
        suggestion: `Remove forbidden key "${key}".`,
      });
      continue;
    }
    if (EVENT_HANDLER_PROP_RE.test(key)) {
      issues.push({
        code: "FORBIDDEN_PROP",
        severity: "error",
        message: `Inline event handler prop "${key}" at "${keyPath}" is blocked; declare events under element.on instead.`,
        elementId,
        path: keyPath,
        suggestion: `Remove "${key}" from props and declare a catalog action under element.on.`,
      });
      continue;
    }

    const entry = value[key];

    if (
      (key === "$state" || key === "$bindState" || key === "$event") &&
      typeof entry === "string"
    ) {
      try {
        parseSafeJsonPointer(entry);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        issues.push({
          code: msg.includes("Forbidden") ? "FORBIDDEN_PROP" : "INVALID_SPEC",
          severity: "error",
          message: `Invalid pointer in "${keyPath}": ${msg}`,
          elementId,
          path: keyPath,
          suggestion:
            'Use a safe RFC 6901 JSON Pointer starting with "/" (no __proto__/constructor/prototype).',
        });
      }
      continue;
    }

    if (URL_PROP_KEYS.has(key) && typeof entry === "string") {
      if (!isSafeGenUiUrl(entry)) {
        issues.push({
          code: "UNSAFE_URL",
          severity: "error",
          message: `Unsafe URL scheme in prop "${keyPath}" ("${truncateText(entry, 48)}") is blocked.`,
          elementId,
          path: keyPath,
          suggestion:
            "Replace with an https:, http:, mailto:, tel:, or relative URL (/, #, ./, ../).",
        });
      }
      continue;
    }

    scanPropsSecurity(entry, keyPath, issues, elementId, depth + 1);
  }
}

/**
 * Validates a prop value against a subset of JSON Schema Draft 2020-12 (zero external deps).
 * @param {Record<string, unknown>} schema
 * @param {unknown} value
 * @param {string} propPath
 * @param {string} elementId
 * @param {GenUiValidationIssue[]} issues
 * @param {number} [depth]
 */
function validateValueAgainstJsonSchema(schema, value, propPath, elementId, issues, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) return;
  if (isGenUiDynamicExpr(value)) return;

  if (Array.isArray(schema.enum)) {
    const matched = schema.enum.some((candidate) => Object.is(candidate, value));
    if (!matched) {
      const allowed = schema.enum.map((v) => JSON.stringify(v)).join(", ");
      issues.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Invalid enum value ${JSON.stringify(value)} at "${propPath}".`,
        elementId,
        path: propPath,
        suggestion: `Use one of: ${allowed}.`,
      });
    }
    return;
  }

  if (hasOwn(schema, "const") && !Object.is(schema.const, value)) {
    issues.push({
      code: "INVALID_PROPS",
      severity: "error",
      message: `Expected constant ${JSON.stringify(schema.const)} at "${propPath}".`,
      elementId,
      path: propPath,
      suggestion: `Set "${propPath}" to ${JSON.stringify(schema.const)}.`,
    });
    return;
  }

  if (typeof schema.type === "string") {
    if (schema.type === "string" && typeof value !== "string") {
      issues.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Expected string at "${propPath}", got ${typeof value}.`,
        elementId,
        path: propPath,
        suggestion: `Provide a string value for "${propPath}".`,
      });
      return;
    }
    if (schema.type === "boolean" && typeof value !== "boolean") {
      issues.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Expected boolean at "${propPath}", got ${typeof value}.`,
        elementId,
        path: propPath,
        suggestion: `Provide true or false for "${propPath}".`,
      });
      return;
    }
    if (
      (schema.type === "number" || schema.type === "integer") &&
      (typeof value !== "number" || !Number.isFinite(value))
    ) {
      issues.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Expected ${schema.type} at "${propPath}", got ${typeof value}.`,
        elementId,
        path: propPath,
        suggestion: `Provide a finite ${schema.type} for "${propPath}".`,
      });
      return;
    }
    if (schema.type === "integer" && typeof value === "number" && !Number.isInteger(value)) {
      issues.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Expected integer at "${propPath}", got ${value}.`,
        elementId,
        path: propPath,
        suggestion: `Provide an integer value for "${propPath}".`,
      });
      return;
    }
    if (schema.type === "array") {
      if (!Array.isArray(value)) {
        issues.push({
          code: "INVALID_PROPS",
          severity: "error",
          message: `Expected array at "${propPath}".`,
          elementId,
          path: propPath,
          suggestion: `Provide a JSON array for "${propPath}".`,
        });
        return;
      }
      if (isPlainJsonObject(schema.items)) {
        for (let i = 0; i < value.length; i += 1) {
          validateValueAgainstJsonSchema(
            schema.items,
            value[i],
            `${propPath}[${i}]`,
            elementId,
            issues,
            depth + 1
          );
        }
      }
      return;
    }
    if (schema.type === "object") {
      if (!isPlainJsonObject(value)) {
        issues.push({
          code: "INVALID_PROPS",
          severity: "error",
          message: `Expected object at "${propPath}".`,
          elementId,
          path: propPath,
          suggestion: `Provide a plain JSON object for "${propPath}".`,
        });
        return;
      }
      if (isPlainJsonObject(schema.properties)) {
        const req = Array.isArray(schema.required)
          ? schema.required.filter(/** @returns {k is string} */ (k) => typeof k === "string")
          : [];
        for (const reqKey of req) {
          if (!hasOwn(value, reqKey) || value[reqKey] === undefined) {
            issues.push({
              code: "INVALID_PROPS",
              severity: "error",
              message: `Missing required property "${propPath}.${reqKey}".`,
              elementId,
              path: `${propPath}.${reqKey}`,
              suggestion: `Add required property "${reqKey}".`,
            });
          }
        }
        for (const [k, v] of Object.entries(value)) {
          if (hasOwn(schema.properties, k)) {
            const sub = schema.properties[k];
            if (isPlainJsonObject(sub)) {
              validateValueAgainstJsonSchema(
                sub,
                v,
                `${propPath}.${k}`,
                elementId,
                issues,
                depth + 1
              );
            }
          } else if (schema.additionalProperties === false) {
            issues.push({
              code: "INVALID_PROPS",
              severity: "error",
              message: `Unknown prop "${k}" at "${propPath}.${k}".`,
              elementId,
              path: `${propPath}.${k}`,
              suggestion: `Allowed properties: ${Object.keys(schema.properties).join(", ")}.`,
            });
          }
        }
      }
    }
  }
}

/**
 * @param {unknown} value
 * @param {number} [depth]
 * @returns {unknown}
 */
function cloneSafeJson(value, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) {
    throw new Error(`Maximum JSON nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}).`);
  }
  if (Array.isArray(value)) {
    return value.map((item) => cloneSafeJson(item, depth + 1));
  }
  if (isPlainJsonObject(value)) {
    /** @type {Record<string, unknown>} */
    const out = {};
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_OBJECT_KEYS.has(key)) continue;
      out[key] = cloneSafeJson(value[key], depth + 1);
    }
    return out;
  }
  return value;
}

/**
 * @param {unknown} current
 * @param {readonly string[]} segments
 * @param {number} index
 * @param {unknown} value
 * @returns {unknown}
 */
function patchAddAtSegments(current, segments, index, value) {
  const segment = segments[index];
  const isLast = index === segments.length - 1;

  if (segment === "-" && isLast) {
    const arr = Array.isArray(current) ? [...current] : current === undefined ? [] : null;
    if (!arr) {
      throw new Error(`Cannot append "-" to non-array container.`);
    }
    if (arr.length >= MAX_ARRAY_INDEX) {
      throw new Error(`Array length exceeds maximum limit (${MAX_ARRAY_INDEX}).`);
    }
    arr.push(value);
    return arr;
  }

  if (Array.isArray(current)) {
    const nextArr = [...current];
    const idx = parseStrictCliArrayIndex(segment);
    if (idx < 0 || idx > nextArr.length || idx >= MAX_ARRAY_INDEX) {
      throw new Error(`Array index "${segment}" out of bounds for add.`);
    }
    if (isLast) {
      nextArr.splice(idx, 0, value);
      return nextArr;
    }
    nextArr[idx] = patchAddAtSegments(nextArr[idx], segments, index + 1, value);
    return nextArr;
  }

  /** @type {Record<string, unknown>} */
  const nextObj = isPlainJsonObject(current) ? { ...current } : {};
  nextObj[segment] = isLast
    ? value
    : patchAddAtSegments(nextObj[segment], segments, index + 1, value);
  return nextObj;
}

/**
 * @param {unknown} current
 * @param {readonly string[]} segments
 * @param {number} index
 * @param {unknown} value
 * @returns {unknown}
 */
function patchReplaceAtSegments(current, segments, index, value) {
  if (current === null || current === undefined || typeof current !== "object") {
    throw new Error(`Cannot replace segment "${segments[index]}" on non-container value.`);
  }
  const segment = segments[index];
  const isLast = index === segments.length - 1;

  if (Array.isArray(current)) {
    const idx = parseStrictCliArrayIndex(segment);
    if (idx < 0 || idx >= current.length) {
      throw new Error(`Array index "${segment}" out of bounds for replace.`);
    }
    const nextArr = [...current];
    nextArr[idx] = isLast
      ? value
      : patchReplaceAtSegments(nextArr[idx], segments, index + 1, value);
    return nextArr;
  }

  const record = /** @type {Record<string, unknown>} */ (current);
  if (!hasOwn(record, segment)) {
    throw new Error(`Target property "${segment}" does not exist for replace.`);
  }
  const nextObj = { ...record };
  nextObj[segment] = isLast
    ? value
    : patchReplaceAtSegments(nextObj[segment], segments, index + 1, value);
  return nextObj;
}

/**
 * @param {unknown} current
 * @param {readonly string[]} segments
 * @param {number} index
 * @returns {unknown}
 */
function patchRemoveAtSegments(current, segments, index) {
  if (current === null || current === undefined || typeof current !== "object") {
    throw new Error(`Cannot remove segment "${segments[index]}" from non-container value.`);
  }
  const segment = segments[index];
  const isLast = index === segments.length - 1;

  if (Array.isArray(current)) {
    const idx = parseStrictCliArrayIndex(segment);
    if (idx < 0 || idx >= current.length) {
      throw new Error(`Array index "${segment}" out of bounds for remove.`);
    }
    const nextArr = [...current];
    if (isLast) {
      nextArr.splice(idx, 1);
      return nextArr;
    }
    nextArr[idx] = patchRemoveAtSegments(nextArr[idx], segments, index + 1);
    return nextArr;
  }

  const record = /** @type {Record<string, unknown>} */ (current);
  if (!hasOwn(record, segment)) {
    throw new Error(`Property "${segment}" does not exist for remove.`);
  }
  const nextObj = { ...record };
  if (isLast) {
    delete nextObj[segment];
    return nextObj;
  }
  nextObj[segment] = patchRemoveAtSegments(nextObj[segment], segments, index + 1);
  return nextObj;
}

/**
 * @param {string} rawText
 * @param {number} lineOffset
 * @param {GenUiValidationIssue[]} errors
 * @returns {{ spec: Record<string, unknown>; patchCount: number; validPatchLines: number }}
 */
function parseAndApplyJsonlPatches(rawText, lineOffset, errors) {
  /** @type {Record<string, unknown>} */
  let doc = { root: "", elements: {}, state: {} };
  let patchCount = 0;
  let validPatchLines = 0;
  const lines = rawText.split(/\r?\n/);

  for (let i = 0; i < lines.length; i += 1) {
    const lineNum = lineOffset + i;
    const trimmed = lines[i].trim();
    if (!trimmed || trimmed.startsWith("//")) continue;

    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      errors.push({
        code: "INVALID_JSON",
        severity: "error",
        message: `Malformed JSON on line ${lineNum}: ${detail}`,
        line: lineNum,
        suggestion: "Ensure each JSONL line is a complete, valid JSON object.",
      });
      continue;
    }

    if (
      !isPlainJsonObject(parsed) ||
      typeof parsed.path !== "string" ||
      (parsed.op !== "add" && parsed.op !== "replace" && parsed.op !== "remove") ||
      ((parsed.op === "add" || parsed.op === "replace") && !hasOwn(parsed, "value"))
    ) {
      errors.push({
        code: "INVALID_PATCH",
        severity: "error",
        message: `Invalid RFC 6902 patch on line ${lineNum}: expected { op: "add"|"replace"|"remove", path: "/...", value? }.`,
        line: lineNum,
        suggestion:
          'Emit RFC 6902 JSONL patch lines with op in "add" | "replace" | "remove" and a valid JSON Pointer path.',
      });
      continue;
    }

    validPatchLines += 1;
    patchCount += 1;

    /** @type {string[]} */
    let segments;
    try {
      segments = parseSafeJsonPointer(parsed.path);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      errors.push({
        code: msg.includes("Forbidden") ? "FORBIDDEN_PROP" : "INVALID_PATCH",
        severity: "error",
        message: `Line ${lineNum}: ${msg}`,
        path: parsed.path,
        line: lineNum,
        suggestion:
          "Remove prototype-pollution segments (__proto__, constructor, prototype) and start paths with '/'.",
      });
      continue;
    }

    if (parsed.op === "add" || parsed.op === "replace") {
      const beforeErrCount = errors.length;
      scanRawValueForPrototypePollution(
        parsed.value,
        parsed.path || "(root)",
        errors,
        undefined,
        lineNum
      );
      if (errors.length > beforeErrCount) {
        continue;
      }
    }

    try {
      if (segments.length === 0) {
        if (parsed.op === "remove") {
          throw new Error("Cannot remove the root spec document.");
        }
        if (!isPlainJsonObject(parsed.value)) {
          throw new Error("Root spec patch value must be a plain JSON object.");
        }
        doc = /** @type {Record<string, unknown>} */ (cloneSafeJson(parsed.value));
      } else if (parsed.op === "add") {
        doc = /** @type {Record<string, unknown>} */ (
          patchAddAtSegments(doc, segments, 0, cloneSafeJson(parsed.value))
        );
      } else if (parsed.op === "replace") {
        doc = /** @type {Record<string, unknown>} */ (
          patchReplaceAtSegments(doc, segments, 0, cloneSafeJson(parsed.value))
        );
      } else {
        doc = /** @type {Record<string, unknown>} */ (patchRemoveAtSegments(doc, segments, 0));
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      errors.push({
        code: "INVALID_PATCH",
        severity: "error",
        message: `Failed to apply patch on line ${lineNum} (${parsed.op} ${parsed.path}): ${msg}`,
        path: parsed.path,
        line: lineNum,
        suggestion:
          "Ensure parent paths/elements exist before replace/remove and array indices are in bounds.",
      });
    }
  }

  return { spec: doc, patchCount, validPatchLines };
}

/**
 * @param {string} rawInput
 * @returns {Array<{ content: string; startLine: number; closed: boolean }>}
 */
function extractToneUiFences(rawInput) {
  const lines = rawInput.split(/\r?\n/);
  /** @type {Array<{ content: string; startLine: number; closed: boolean }>} */
  const blocks = [];
  let inFence = false;
  let startLine = 1;
  /** @type {string[]} */
  let buffer = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!inFence) {
      if (/^```[ \t]*tone-ui(?:[ \t].*)?$/i.test(line)) {
        inFence = true;
        startLine = i + 2;
        buffer = [];
      }
    } else if (/^```[ \t]*$/.test(line)) {
      blocks.push({ content: buffer.join("\n"), startLine, closed: true });
      inFence = false;
      buffer = [];
    } else {
      buffer.push(line);
    }
  }

  if (inFence) {
    blocks.push({ content: buffer.join("\n"), startLine, closed: false });
  }

  return blocks;
}

/**
 * @param {string} target
 * @param {readonly string[]} candidates
 * @returns {string[]}
 */
function findClosestNames(target, candidates) {
  const lower = target.toLowerCase();
  return candidates
    .filter((c) => {
      const cl = c.toLowerCase();
      return cl === lower || cl.includes(lower) || lower.includes(cl);
    })
    .slice(0, 5);
}

/**
 * @param {unknown} trigger
 * @returns {Array<Record<string, unknown>>}
 */
function normalizeActionBindings(trigger) {
  if (Array.isArray(trigger)) {
    return trigger.filter(isPlainJsonObject);
  }
  if (isPlainJsonObject(trigger)) {
    return [trigger];
  }
  return [];
}

/**
 * @param {unknown} rawSpec
 * @param {GenUiCatalogSchema} catalog
 * @param {boolean} streaming
 * @param {GenUiValidationIssue[]} errors
 * @param {GenUiValidationIssue[]} warnings
 * @returns {{ elementCount: number; expandedNodes: number; maxDepth: number }}
 */
function validateSingleSpecObject(rawSpec, catalog, streaming, errors, warnings) {
  if (!isPlainJsonObject(rawSpec)) {
    errors.push({
      code: "INVALID_SPEC",
      severity: "error",
      message: "Spec must be a plain JSON object with `root` and `elements`.",
      suggestion: 'Emit `{ "root": "<id>", "elements": { ... }, "state": {} }`.',
    });
    return { elementCount: 0, expandedNodes: 0, maxDepth: 0 };
  }

  scanRawValueForPrototypePollution(rawSpec, "", errors, undefined, undefined);

  const rootId = typeof rawSpec.root === "string" ? rawSpec.root : "";
  const elementsObj = isPlainJsonObject(rawSpec.elements) ? rawSpec.elements : null;

  if (!rootId) {
    if (streaming && elementsObj && Object.keys(elementsObj).length > 0) {
      warnings.push({
        code: "PENDING_ELEMENT",
        severity: "warning",
        message: "Streaming spec does not yet have a non-empty `root` element ID.",
      });
    } else {
      errors.push({
        code: "INVALID_SPEC",
        severity: "error",
        message: "Spec must contain a non-empty string `root`.",
        path: "root",
        suggestion: 'Set `"root"` to the top-level element ID present in `"elements"`.',
      });
    }
  }

  if (!elementsObj) {
    errors.push({
      code: "INVALID_SPEC",
      severity: "error",
      message: "Spec must contain a plain object `elements` map.",
      path: "elements",
      suggestion: 'Add an `"elements"` object mapping element IDs to `{ type, props, children? }`.',
    });
    return { elementCount: 0, expandedNodes: 0, maxDepth: 0 };
  }

  if (rawSpec.state !== undefined && !isPlainJsonObject(rawSpec.state)) {
    errors.push({
      code: "INVALID_SPEC",
      severity: "error",
      message: "`spec.state` must be a plain JSON object when provided.",
      path: "state",
      suggestion: 'Set `"state"` to a plain JSON object (or omit it).',
    });
  }

  const elements = elementsObj;
  const elementEntries = Object.entries(elements);
  const elementCount = elementEntries.length;

  if (elementCount > MAX_RENDER_NODES) {
    errors.push({
      code: "MAX_NODES_EXCEEDED",
      severity: "error",
      message: `Spec defines ${elementCount} elements, exceeding MAX_RENDER_NODES=${MAX_RENDER_NODES}.`,
      path: "elements",
      suggestion: `Keep total and expanded rendered elements <= ${MAX_RENDER_NODES} (use inline array props for tables/charts).`,
    });
  }

  const catalogComponentNames = Object.keys(catalog.components);
  const catalogActions = catalog.actions ?? {};
  const hasCatalogActions = Object.keys(catalogActions).length > 0;

  if (rootId && !hasOwn(elements, rootId)) {
    const issue = {
      code: /** @type {GenUiValidationCode} */ (streaming ? "PENDING_ELEMENT" : "MISSING_ELEMENT"),
      severity: /** @type {"error" | "warning"} */ (streaming ? "warning" : "error"),
      message: `Root element "${rootId}" does not exist in spec.elements.`,
      elementId: rootId,
      path: "root",
      suggestion: `Define elements["${rootId}"] or update "root" to an existing element ID.`,
    };
    if (streaming) warnings.push(issue);
    else errors.push(issue);
  }

  for (const [elementId, rawEl] of elementEntries) {
    if (FORBIDDEN_OBJECT_KEYS.has(elementId)) {
      continue;
    }

    if (!isPlainJsonObject(rawEl)) {
      errors.push({
        code: "INVALID_SPEC",
        severity: "error",
        message: `Element "${elementId}" must be a plain JSON object.`,
        elementId,
        path: `elements.${elementId}`,
        suggestion: `Define elements["${elementId}"] as { type, props, children? }.`,
      });
      continue;
    }

    const typeName = rawEl.type;
    if (typeof typeName !== "string" || !typeName.trim()) {
      errors.push({
        code: "INVALID_SPEC",
        severity: "error",
        message: `Element "${elementId}" is missing a valid string "type".`,
        elementId,
        path: `elements.${elementId}.type`,
        suggestion: "Set `type` to an allowlisted Tone UI component name.",
      });
      continue;
    }

    const compDef = hasOwn(catalog.components, typeName) ? catalog.components[typeName] : undefined;
    if (!compDef) {
      const suggestions = findClosestNames(typeName, catalogComponentNames);
      const hint =
        suggestions.length > 0
          ? `Did you mean: ${suggestions.join(", ")}?`
          : `Use an allowlisted component from the catalog (e.g. ${catalogComponentNames.slice(0, 8).join(", ")}).`;
      errors.push({
        code: "UNKNOWN_COMPONENT",
        severity: "error",
        message: `Element "${elementId}" uses unknown component type "${typeName}".`,
        elementId,
        path: `elements.${elementId}.type`,
        suggestion: hint,
      });
    }

    if (!isPlainJsonObject(rawEl.props)) {
      errors.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Element "${elementId}" (${typeName}) must have a plain object "props".`,
        elementId,
        path: `elements.${elementId}.props`,
        suggestion: 'Set `"props": {}` (plain JSON object).',
      });
    } else {
      const beforeSecurityErrors = errors.length;
      scanPropsSecurity(rawEl.props, `elements.${elementId}.props`, errors, elementId, 0);

      if (
        compDef &&
        isPlainJsonObject(compDef.propsSchema) &&
        errors.length === beforeSecurityErrors
      ) {
        validateValueAgainstJsonSchema(
          compDef.propsSchema,
          rawEl.props,
          `elements.${elementId}.props`,
          elementId,
          errors,
          0
        );
      }
    }

    if (rawEl.visible !== undefined) {
      scanPropsSecurity(rawEl.visible, `elements.${elementId}.visible`, errors, elementId, 0);
    }

    if (rawEl.validate !== undefined) {
      if (!isPlainJsonObject(rawEl.validate)) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Element "${elementId}".validate must be a plain object.`,
          elementId,
          path: `elements.${elementId}.validate`,
          suggestion:
            "Use declarative rules: required, minLength, maxLength, min, max, email, safeUrl.",
        });
      } else {
        for (const vKey of Object.keys(rawEl.validate)) {
          if (FORBIDDEN_REGEX_VALIDATION_KEYS.has(vKey.toLowerCase())) {
            errors.push({
              code: "FORBIDDEN_PROP",
              severity: "error",
              message: `Element "${elementId}".validate.${vKey} is blocked: model-controlled RegExp validation is forbidden.`,
              elementId,
              path: `elements.${elementId}.validate.${vKey}`,
              suggestion:
                "Use declarative validation rules (required, minLength, maxLength, min, max, email, safeUrl).",
            });
          }
        }
      }
    }

    if (rawEl.repeat !== undefined) {
      if (
        !isPlainJsonObject(rawEl.repeat) ||
        typeof rawEl.repeat.statePath !== "string" ||
        !rawEl.repeat.statePath.startsWith("/")
      ) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Element "${elementId}".repeat must be { statePath: "/...", key?: string }.`,
          elementId,
          path: `elements.${elementId}.repeat`,
          suggestion: 'Set `repeat.statePath` to an RFC 6901 JSON Pointer starting with "/".',
        });
      } else {
        try {
          parseSafeJsonPointer(rawEl.repeat.statePath);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          errors.push({
            code: "FORBIDDEN_PROP",
            severity: "error",
            message: `Element "${elementId}".repeat.statePath: ${msg}`,
            elementId,
            path: `elements.${elementId}.repeat.statePath`,
            suggestion: "Use a safe JSON Pointer without __proto__/constructor/prototype.",
          });
        }
      }
    }

    if (rawEl.children !== undefined) {
      if (!Array.isArray(rawEl.children)) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Element "${elementId}".children must be an array of child element IDs.`,
          elementId,
          path: `elements.${elementId}.children`,
          suggestion: "Provide an array of string element IDs or omit empty `children`.",
        });
      } else {
        for (let idx = 0; idx < rawEl.children.length; idx += 1) {
          const childId = rawEl.children[idx];
          if (typeof childId !== "string" || !childId) {
            errors.push({
              code: "INVALID_SPEC",
              severity: "error",
              message: `Element "${elementId}".children[${idx}] must be a non-empty string element ID.`,
              elementId,
              path: `elements.${elementId}.children[${idx}]`,
              suggestion: "Use string element IDs referencing keys in spec.elements.",
            });
            continue;
          }
          if (!hasOwn(elements, childId)) {
            const issue = {
              code: /** @type {GenUiValidationCode} */ (
                streaming ? "PENDING_ELEMENT" : "MISSING_ELEMENT"
              ),
              severity: /** @type {"error" | "warning"} */ (streaming ? "warning" : "error"),
              message: `Element "${elementId}" references missing child element "${childId}".`,
              elementId,
              path: `elements.${elementId}.children[${idx}]`,
              suggestion: `Define elements["${childId}"] or remove "${childId}" from "${elementId}".children.`,
            };
            if (streaming) warnings.push(issue);
            else errors.push(issue);
          }
        }
      }
    }

    if (rawEl.on !== undefined) {
      if (!isPlainJsonObject(rawEl.on)) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Element "${elementId}".on must be a plain object mapping event names to action triggers.`,
          elementId,
          path: `elements.${elementId}.on`,
        });
      } else {
        for (const [eventName, trigger] of Object.entries(rawEl.on)) {
          const bindings = normalizeActionBindings(trigger);
          if (bindings.length === 0) {
            errors.push({
              code: "INVALID_SPEC",
              severity: "error",
              message: `Element "${elementId}".on.${eventName} must be an action binding or array of bindings.`,
              elementId,
              path: `elements.${elementId}.on.${eventName}`,
            });
            continue;
          }
          for (const binding of bindings) {
            if (typeof binding.action !== "string" || !binding.action.trim()) {
              errors.push({
                code: "INVALID_SPEC",
                severity: "error",
                message: `Element "${elementId}".on.${eventName} binding is missing string "action".`,
                elementId,
                path: `elements.${elementId}.on.${eventName}`,
              });
              continue;
            }
            if (hasCatalogActions && !hasOwn(catalogActions, binding.action)) {
              errors.push({
                code: "UNKNOWN_ACTION",
                severity: "error",
                message: `Element "${elementId}".on.${eventName} references undeclared action "${binding.action}".`,
                elementId,
                path: `elements.${elementId}.on.${eventName}.action`,
                suggestion: `Use a declared action: ${Object.keys(catalogActions).join(", ")}.`,
              });
            }
            if (binding.params !== undefined) {
              scanPropsSecurity(
                binding.params,
                `elements.${elementId}.on.${eventName}.params`,
                errors,
                elementId,
                0
              );
            }
          }
        }
      }
    }

    if (rawEl.watch !== undefined) {
      if (!isPlainJsonObject(rawEl.watch)) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Element "${elementId}".watch must be a plain object mapping JSON Pointers to action triggers.`,
          elementId,
          path: `elements.${elementId}.watch`,
        });
      } else {
        for (const [watchPath, trigger] of Object.entries(rawEl.watch)) {
          try {
            if (!watchPath.startsWith("/")) {
              throw new Error(`watch key "${watchPath}" must start with "/".`);
            }
            parseSafeJsonPointer(watchPath);
          } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            errors.push({
              code: msg.includes("Forbidden") ? "FORBIDDEN_PROP" : "INVALID_SPEC",
              severity: "error",
              message: `Element "${elementId}".watch["${watchPath}"]: ${msg}`,
              elementId,
              path: `elements.${elementId}.watch`,
            });
          }
          for (const binding of normalizeActionBindings(trigger)) {
            if (
              typeof binding.action === "string" &&
              hasCatalogActions &&
              !hasOwn(catalogActions, binding.action)
            ) {
              errors.push({
                code: "UNKNOWN_ACTION",
                severity: "error",
                message: `Element "${elementId}".watch["${watchPath}"] references undeclared action "${binding.action}".`,
                elementId,
                path: `elements.${elementId}.watch`,
                suggestion: `Use a declared action: ${Object.keys(catalogActions).join(", ")}.`,
              });
            }
            if (binding.params !== undefined) {
              scanPropsSecurity(
                binding.params,
                `elements.${elementId}.watch["${watchPath}"].params`,
                errors,
                elementId,
                0
              );
            }
          }
        }
      }
    }
  }

  /** @type {Set<string>} */
  const visiting = new Set();
  /** @type {string[]} */
  const stack = [];
  /** @type {Map<string, { expandedNodes: number; maxHeight: number }>} */
  const memoStats = new Map();
  let depthViolationRecorded = false;
  let maxDepthObserved = 0;

  /**
   * @param {string} nodeId
   * @param {number} depth
   * @returns {{ expandedNodes: number; maxHeight: number }}
   */
  const inspectGraph = (nodeId, depth) => {
    if (depth > maxDepthObserved) {
      maxDepthObserved = depth;
    }
    if (visiting.has(nodeId)) {
      const cycleStart = stack.indexOf(nodeId);
      const cyclePath = [...stack.slice(Math.max(0, cycleStart)), nodeId].join(" -> ");
      errors.push({
        code: "CYCLE_DETECTED",
        severity: "error",
        message: `Cycle detected in spec.elements: ${cyclePath}.`,
        elementId: nodeId,
        path: `elements.${nodeId}.children`,
        suggestion: `Break the cycle involving "${nodeId}" so spec.elements forms a finite tree/DAG.`,
      });
      return { expandedNodes: 1, maxHeight: 0 };
    }

    const cached = memoStats.get(nodeId);
    if (cached) {
      const totalDepth = depth + cached.maxHeight;
      if (totalDepth > maxDepthObserved) {
        maxDepthObserved = totalDepth;
      }
      if (!depthViolationRecorded && totalDepth > MAX_SPEC_DEPTH) {
        depthViolationRecorded = true;
        errors.push({
          code: "MAX_DEPTH_EXCEEDED",
          severity: "error",
          message: `Maximum spec nesting depth exceeded (depth ${totalDepth} > limit ${MAX_SPEC_DEPTH}) at "${nodeId}".`,
          elementId: nodeId,
          path: `elements.${nodeId}`,
          suggestion: `Flatten element hierarchy so nesting depth stays <= ${MAX_SPEC_DEPTH}.`,
        });
      }
      return cached;
    }

    if (depth > MAX_SPEC_DEPTH) {
      if (!depthViolationRecorded) {
        depthViolationRecorded = true;
        errors.push({
          code: "MAX_DEPTH_EXCEEDED",
          severity: "error",
          message: `Maximum spec nesting depth exceeded (depth ${depth} > limit ${MAX_SPEC_DEPTH}) at "${nodeId}".`,
          elementId: nodeId,
          path: `elements.${nodeId}`,
          suggestion: `Flatten element hierarchy so nesting depth stays <= ${MAX_SPEC_DEPTH}.`,
        });
      }
      return { expandedNodes: 1, maxHeight: 0 };
    }

    visiting.add(nodeId);
    stack.push(nodeId);

    const rawEl = elements[nodeId];
    let expandedNodes = 1;
    let maxHeight = 0;

    if (isPlainJsonObject(rawEl) && Array.isArray(rawEl.children)) {
      for (const childId of rawEl.children) {
        if (typeof childId === "string" && hasOwn(elements, childId)) {
          const childStats = inspectGraph(childId, depth + 1);
          expandedNodes = Math.min(MAX_RENDER_NODES + 1, expandedNodes + childStats.expandedNodes);
          maxHeight = Math.max(maxHeight, childStats.maxHeight + 1);
        }
      }
    }

    stack.pop();
    visiting.delete(nodeId);

    const stats = { expandedNodes, maxHeight };
    memoStats.set(nodeId, stats);
    return stats;
  };

  let expandedNodes = 0;
  if (rootId && hasOwn(elements, rootId)) {
    const rootStats = inspectGraph(rootId, 0);
    expandedNodes = rootStats.expandedNodes;
    if (expandedNodes > MAX_RENDER_NODES) {
      errors.push({
        code: "MAX_NODES_EXCEEDED",
        severity: "error",
        message: `Spec expands to more than ${MAX_RENDER_NODES} rendered nodes (possible DAG explosion).`,
        elementId: rootId,
        path: "root",
        suggestion: `Reduce repeated child references or total elements to <= ${MAX_RENDER_NODES}.`,
      });
    }
  }

  for (const [elementId] of elementEntries) {
    if (!FORBIDDEN_OBJECT_KEYS.has(elementId) && !memoStats.has(elementId)) {
      inspectGraph(elementId, 0);
    }
  }

  return {
    elementCount,
    expandedNodes: Math.max(expandedNodes, elementCount),
    maxDepth: maxDepthObserved,
  };
}

/**
 * Builds a structured LLM-ready repair prompt from a failed validation report.
 * @param {Omit<GenUiValidationReport, "repairPrompt">} report
 * @param {GenUiCatalogSchema} catalog
 * @returns {string}
 */
function buildGenUiRepairPrompt(report, catalog) {
  const allowedComponents = Object.keys(catalog.components);
  const allowedActions = Object.keys(catalog.actions ?? {});
  const lines = [
    `The previous Tone GenUI output (${report.inputKind}) failed offline validation with ${report.errors.length} error(s). Fix every issue below and return ONLY the corrected output:`,
    "",
    "### Validation Errors",
    ...report.errors.map((err, idx) => {
      const locParts = [
        err.line !== undefined ? `line ${err.line}` : null,
        err.elementId ? `element="${err.elementId}"` : null,
        err.path ? `path="${err.path}"` : null,
      ].filter(Boolean);
      const loc = locParts.length > 0 ? ` (${locParts.join(", ")})` : "";
      const fix = err.suggestion ? ` -> Fix: ${err.suggestion}` : "";
      return `${idx + 1}. [${err.code}]${loc}: ${err.message}${fix}`;
    }),
    "",
    "### Constraints Reminder",
    `- Allowed components (${allowedComponents.length}): ${allowedComponents.join(", ")}`,
    ...(allowedActions.length > 0
      ? [`- Allowed actions (${allowedActions.length}): ${allowedActions.join(", ")}`]
      : []),
    "- Forbidden keys: dangerouslySetInnerHTML, innerHTML, outerHTML, srcDoc, __proto__, constructor, prototype, render, asChild, inline on* handlers, and regex validation.",
    "- Allowed URL protocols: https:, http:, mailto:, tel:, or relative paths (/, #, ./, ../). Never emit javascript:, data:, or vbscript: URLs.",
    `- Tree limits: MAX_SPEC_DEPTH=${MAX_SPEC_DEPTH}, MAX_RENDER_NODES=${MAX_RENDER_NODES}, zero cycles, and all referenced children must exist in spec.elements.`,
  ];
  return `${lines.join("\n")}\n`;
}

/**
 * Pure-offline validator for Tone GenUI standard JSON Specs, RFC 6902 JSONL patch streams,
 * and Markdown documents with `tone-ui` fenced blocks.
 * @param {string} rawInput
 * @param {ValidateGenUiOptions} [options]
 * @returns {GenUiValidationReport}
 */
export function validateGenUiInput(rawInput, options = {}) {
  const catalog = options.catalog ? normalizeGenUiCatalog(options.catalog) : BUILTIN_GENUI_CATALOG;
  const catalogSource = options.catalogSource ?? (options.catalog ? "file" : "builtin");
  const catalogPath = options.catalogPath ?? null;
  const streaming = Boolean(options.stream);

  /** @type {GenUiValidationIssue[]} */
  const errors = [];
  /** @type {GenUiValidationIssue[]} */
  const warnings = [];
  let elementCount = 0;
  let expandedNodes = 0;
  let maxDepth = 0;
  let patchCount = 0;
  let blockCount = 0;

  /**
   * @param {string} blockText
   * @param {number} lineOffset
   * @returns {"spec" | "jsonl"}
   */
  const validatePayloadBlock = (blockText, lineOffset) => {
    const trimmed = blockText.trim();
    if (!trimmed) {
      errors.push({
        code: "INVALID_SPEC",
        severity: "error",
        message: "Tone GenUI payload is empty.",
        line: lineOffset,
        suggestion:
          "Provide a JSON Spec object (`{ root, elements, state }`) or RFC 6902 JSONL patches.",
      });
      return "spec";
    }

    let parsedSingle = undefined;
    let singleParseOk = false;
    /** @type {string | null} */
    let singleParseErr = null;
    try {
      parsedSingle = JSON.parse(trimmed);
      singleParseOk = true;
    } catch (err) {
      singleParseErr = err instanceof Error ? err.message : String(err);
    }

    if (singleParseOk) {
      if (
        isPlainJsonObject(parsedSingle) &&
        typeof parsedSingle.op === "string" &&
        typeof parsedSingle.path === "string" &&
        !hasOwn(parsedSingle, "elements")
      ) {
        const applied = parseAndApplyJsonlPatches(trimmed, lineOffset, errors);
        patchCount += applied.patchCount;
        const stats = validateSingleSpecObject(applied.spec, catalog, streaming, errors, warnings);
        elementCount += stats.elementCount;
        expandedNodes = Math.max(expandedNodes, stats.expandedNodes);
        maxDepth = Math.max(maxDepth, stats.maxDepth);
        return "jsonl";
      }

      const stats = validateSingleSpecObject(parsedSingle, catalog, streaming, errors, warnings);
      elementCount += stats.elementCount;
      expandedNodes = Math.max(expandedNodes, stats.expandedNodes);
      maxDepth = Math.max(maxDepth, stats.maxDepth);
      return "spec";
    }

    const nonEmptyLines = trimmed
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => Boolean(l) && !l.startsWith("//"));

    if (nonEmptyLines.length > 1 || nonEmptyLines[0]?.includes('"op"')) {
      /** @type {GenUiValidationIssue[]} */
      const patchErrors = [];
      const applied = parseAndApplyJsonlPatches(blockText, lineOffset, patchErrors);
      if (applied.validPatchLines > 0) {
        errors.push(...patchErrors);
        patchCount += applied.patchCount;
        const stats = validateSingleSpecObject(applied.spec, catalog, streaming, errors, warnings);
        elementCount += stats.elementCount;
        expandedNodes = Math.max(expandedNodes, stats.expandedNodes);
        maxDepth = Math.max(maxDepth, stats.maxDepth);
        return "jsonl";
      }
      if (nonEmptyLines.some((l) => l.startsWith("{") && l.includes('"op"'))) {
        errors.push(...patchErrors);
        return "jsonl";
      }
    }

    errors.push({
      code: "INVALID_JSON",
      severity: "error",
      message: `Invalid JSON input: ${singleParseErr ?? "unable to parse JSON or JSONL"}.`,
      line: lineOffset,
      suggestion:
        "Output valid JSON (`{ root, elements, state }`), RFC 6902 JSONL patches, or a ```tone-ui fenced Markdown block.",
    });
    return "spec";
  };

  /** @type {"spec" | "jsonl" | "markdown-fence"} */
  let inputKind = "spec";
  const fences = extractToneUiFences(rawInput);

  if (fences.length > 0) {
    inputKind = "markdown-fence";
    blockCount = fences.length;
    for (const block of fences) {
      if (!block.closed) {
        if (streaming) {
          warnings.push({
            code: "PENDING_ELEMENT",
            severity: "warning",
            message: `Unclosed \`\`\`tone-ui fence starting at line ${block.startLine} (streaming mode).`,
            line: block.startLine,
          });
        } else {
          errors.push({
            code: "INVALID_SPEC",
            severity: "error",
            message: `Unclosed \`\`\`tone-ui fenced code block starting at line ${block.startLine}.`,
            line: block.startLine,
            suggestion: "Close the ```tone-ui fenced code block with ```.",
          });
        }
      }
      if (block.content.trim()) {
        validatePayloadBlock(block.content, block.startLine);
      } else if (!streaming) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Empty \`\`\`tone-ui fenced code block at line ${block.startLine}.`,
          line: block.startLine,
          suggestion:
            "Place a valid Tone GenUI JSON Spec or RFC 6902 JSONL patches inside the fence.",
        });
      }
    }
  } else {
    blockCount = 1;
    inputKind = validatePayloadBlock(rawInput, 1);
  }

  /** @type {Omit<GenUiValidationReport, "repairPrompt">} */
  const baseReport = {
    ok: errors.length === 0,
    inputKind,
    streaming,
    catalogSource,
    catalogPath,
    stats: {
      elementCount,
      expandedNodes,
      maxDepth,
      patchCount,
      blockCount,
      errorCount: errors.length,
      warningCount: warnings.length,
    },
    errors,
    warnings,
  };

  if (!baseReport.ok || options.includeRepairPrompt) {
    return {
      ...baseReport,
      ...(baseReport.ok ? {} : { repairPrompt: buildGenUiRepairPrompt(baseReport, catalog) }),
    };
  }

  return baseReport;
}
