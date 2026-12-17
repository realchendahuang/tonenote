"use strict";

/**
 * Tone UI MiniProgram GenUI 2.0 Core Engine (CommonJS — zero external runtime dependencies).
 * Directly require()-able in WeChat Mini Program components and re-exported as ESM via engine.mjs.
 */

const MAX_SPEC_DEPTH = 32;
const MAX_RENDER_NODES = 500;
const MAX_WATCH_CASCADE_DEPTH = 10;
const MAX_ARRAY_INDEX = 10000;

const FORBIDDEN_OBJECT_KEYS = new Set(["__proto__", "constructor", "prototype"]);

const FORBIDDEN_PROP_KEYS = new Set([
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

const EVENT_HANDLER_PROP_RE = /^on[a-z]/i;
const URL_PROP_KEYS = new Set(["href", "src", "action", "formAction", "to", "url", "imageSrc"]);
const ALLOWED_URL_SCHEME_RE = /^(?:https?|mailto|tel):/i;
const SAFE_RELATIVE_URL_RE = /^(?:\/(?![/\\])|#|\.\.?\/)/;

function isForbiddenObjectKey(key) {
  return FORBIDDEN_OBJECT_KEYS.has(key);
}

function isPlainObject(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function sanitizePlainValue(value, depth = 0, maxDepth = MAX_SPEC_DEPTH) {
  if (depth > maxDepth) {
    throw new Error(`Maximum JSON nesting depth exceeded (limit: ${maxDepth}).`);
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizePlainValue(item, depth + 1, maxDepth));
  }
  if (isPlainObject(value)) {
    const out = {};
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_OBJECT_KEYS.has(key)) continue;
      out[key] = sanitizePlainValue(value[key], depth + 1, maxDepth);
    }
    return out;
  }
  return value;
}

function stripAsciiControlChars(raw) {
  let out = "";
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    if (code > 0x1f && code !== 0x7f) {
      out += raw[i];
    }
  }
  return out;
}

function isSafeCatalogUrl(raw) {
  if (typeof raw !== "string") return false;
  const normalized = stripAsciiControlChars(raw).trim();
  if (normalized.length === 0) return true;
  if (SAFE_RELATIVE_URL_RE.test(normalized)) return true;
  return ALLOWED_URL_SCHEME_RE.test(normalized);
}

function findForbiddenPropViolation(value, path = "", depth = 0, maxDepth = MAX_SPEC_DEPTH) {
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
  if (!isPlainObject(value)) {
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

/* ==========================================================================
 * RFC 6901 JSON Pointer Utilities
 * ========================================================================== */

function escapePointerSegment(segment) {
  return String(segment).replace(/~/g, "~0").replace(/\//g, "~1");
}

function unescapePointerSegment(segment) {
  return String(segment).replace(/~1/g, "/").replace(/~0/g, "~");
}

const STRICT_ARRAY_INDEX_RE = /^(?:0|[1-9]\d*)$/;

function parseStrictArrayIndex(segment) {
  if (typeof segment !== "string" || !STRICT_ARRAY_INDEX_RE.test(segment)) {
    return -1;
  }
  const idx = Number(segment);
  if (!Number.isSafeInteger(idx) || idx < 0 || idx > MAX_ARRAY_INDEX) {
    return -1;
  }
  return idx;
}

function parseJsonPointer(pointer) {
  if (typeof pointer !== "string") {
    throw new Error(`Invalid JSON Pointer: expected string, received ${typeof pointer}.`);
  }
  if (pointer === "") return [];
  if (!pointer.startsWith("/")) {
    throw new Error(`Invalid JSON Pointer "${pointer}": must start with "/".`);
  }
  const segments = pointer.slice(1).split("/").map(unescapePointerSegment);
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

function getByPointer(root, pointer) {
  const segments = parseJsonPointer(pointer);
  let current = root;
  for (const segment of segments) {
    if (current === null || current === undefined || typeof current !== "object") {
      return undefined;
    }
    if (Array.isArray(current)) {
      const idx = parseStrictArrayIndex(segment);
      if (idx < 0 || idx >= current.length) {
        return undefined;
      }
      current = current[idx];
      continue;
    }
    if (!Object.prototype.hasOwnProperty.call(current, segment)) {
      return undefined;
    }
    current = current[segment];
  }
  return current;
}

function setAtSegments(current, segments, index, value) {
  if (index >= segments.length) {
    return value;
  }
  const segment = segments[index];
  if (Array.isArray(current)) {
    const nextArr = [...current];
    if (segment === "-") {
      if (index !== segments.length - 1) {
        throw new Error(`Array append token "-" is only valid as the final path segment.`);
      }
      if (nextArr.length >= MAX_ARRAY_INDEX) {
        throw new Error(`Array length exceeds maximum limit (${MAX_ARRAY_INDEX}).`);
      }
      nextArr.push(value);
      return nextArr;
    }
    const idx = parseStrictArrayIndex(segment);
    if (idx < 0 || idx > nextArr.length || idx >= MAX_ARRAY_INDEX) {
      throw new Error(`Invalid or out-of-bounds array index "${segment}".`);
    }
    nextArr[idx] = setAtSegments(nextArr[idx], segments, index + 1, value);
    return nextArr;
  }
  const base = isPlainObject(current) ? { ...current } : {};
  base[segment] = setAtSegments(base[segment], segments, index + 1, value);
  return base;
}

function setByPointer(root, pointer, value) {
  const segments = parseJsonPointer(pointer);
  if (segments.length === 0) {
    if (!isPlainObject(value)) {
      throw new Error("Root state replacement must be a plain object.");
    }
    return sanitizePlainValue(value);
  }
  return setAtSegments(root, segments, 0, sanitizePlainValue(value));
}

function removeAtSegments(current, segments, index) {
  if (current === null || current === undefined || typeof current !== "object") {
    throw new Error(`Cannot remove segment "${segments[index]}" from non-container value.`);
  }
  const segment = segments[index];
  const isLast = index === segments.length - 1;
  if (Array.isArray(current)) {
    const idx = parseStrictArrayIndex(segment);
    if (idx < 0 || idx >= current.length) {
      throw new Error(`Array index "${segment}" out of bounds for remove.`);
    }
    const nextArr = [...current];
    if (isLast) {
      nextArr.splice(idx, 1);
      return nextArr;
    }
    nextArr[idx] = removeAtSegments(nextArr[idx], segments, index + 1);
    return nextArr;
  }
  if (!Object.prototype.hasOwnProperty.call(current, segment)) {
    throw new Error(`Property "${segment}" does not exist for remove.`);
  }
  const nextObj = { ...current };
  if (isLast) {
    delete nextObj[segment];
    return nextObj;
  }
  nextObj[segment] = removeAtSegments(nextObj[segment], segments, index + 1);
  return nextObj;
}

function removeByPointer(root, pointer) {
  const segments = parseJsonPointer(pointer);
  if (segments.length === 0) {
    throw new Error("Cannot remove the root document.");
  }
  return removeAtSegments(root, segments, 0);
}

function deepEqual(a, b, depth = 0, seen = new WeakMap()) {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (depth > MAX_SPEC_DEPTH) return false;

  if (typeof a === "object" && typeof b === "object") {
    let compared = seen.get(a);
    if (compared && compared.has(b)) return true;
    if (!compared) {
      compared = new WeakSet();
      seen.set(a, compared);
    }
    compared.add(b);
  }

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i += 1) {
      if (!deepEqual(a[i], b[i], depth + 1, seen)) return false;
    }
    return true;
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const key of keysA) {
      if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
      if (!deepEqual(a[key], b[key], depth + 1, seen)) return false;
    }
    return true;
  }
  return false;
}

/* ==========================================================================
 * RFC 6902 Progressive JSON Patch Engine
 * ========================================================================== */

function addAtSegments(current, segments, index, value) {
  const segment = segments[index];
  const isLast = index === segments.length - 1;
  if (Array.isArray(current)) {
    const nextArr = [...current];
    if (segment === "-") {
      if (!isLast) {
        throw new Error(`Array append token "-" must be the final segment.`);
      }
      if (nextArr.length >= MAX_ARRAY_INDEX) {
        throw new Error(`Array length exceeds maximum limit (${MAX_ARRAY_INDEX}).`);
      }
      nextArr.push(value);
      return nextArr;
    }
    const idx = parseStrictArrayIndex(segment);
    if (idx < 0 || idx > nextArr.length || idx >= MAX_ARRAY_INDEX) {
      throw new Error(`Array index "${segment}" out of bounds for add.`);
    }
    if (isLast) {
      if (nextArr.length >= MAX_ARRAY_INDEX) {
        throw new Error(`Array length exceeds maximum limit (${MAX_ARRAY_INDEX}).`);
      }
      nextArr.splice(idx, 0, value);
      return nextArr;
    }
    if (idx === nextArr.length) {
      throw new Error(`Array index "${segment}" out of bounds for add.`);
    }
    nextArr[idx] = addAtSegments(nextArr[idx], segments, index + 1, value);
    return nextArr;
  }
  const nextObj = isPlainObject(current) ? { ...current } : {};
  if (isLast) {
    nextObj[segment] = value;
    return nextObj;
  }
  nextObj[segment] = addAtSegments(nextObj[segment], segments, index + 1, value);
  return nextObj;
}

function replaceAtSegments(current, segments, index, value) {
  if (current === null || current === undefined || typeof current !== "object") {
    throw new Error(`Cannot replace segment "${segments[index]}" on non-container value.`);
  }
  const segment = segments[index];
  const isLast = index === segments.length - 1;
  if (Array.isArray(current)) {
    const idx = parseStrictArrayIndex(segment);
    if (idx < 0 || idx >= current.length) {
      throw new Error(`Array index "${segment}" out of bounds for replace.`);
    }
    const nextArr = [...current];
    nextArr[idx] = isLast ? value : replaceAtSegments(nextArr[idx], segments, index + 1, value);
    return nextArr;
  }
  if (!Object.prototype.hasOwnProperty.call(current, segment)) {
    throw new Error(`Target property "${segment}" does not exist for replace.`);
  }
  const nextObj = { ...current };
  nextObj[segment] = isLast
    ? value
    : replaceAtSegments(nextObj[segment], segments, index + 1, value);
  return nextObj;
}

function applySpecPatch(spec, patch) {
  if (!isPlainObject(patch) || typeof patch.path !== "string") {
    throw new Error("Invalid JSON Patch object: missing string path.");
  }
  const segments = parseJsonPointer(patch.path);
  if (segments.length === 0) {
    if (patch.op === "remove") {
      throw new Error("Cannot remove the root spec document.");
    }
    if (!isPlainObject(patch.value)) {
      throw new Error("Root spec patch value must be a plain object.");
    }
    return sanitizePlainValue(patch.value);
  }
  if (patch.op === "add") {
    const safeValue = sanitizePlainValue(patch.value);
    return addAtSegments(spec, segments, 0, safeValue);
  }
  if (patch.op === "replace") {
    const safeValue = sanitizePlainValue(patch.value);
    return replaceAtSegments(spec, segments, 0, safeValue);
  }
  if (patch.op === "remove") {
    return removeAtSegments(spec, segments, 0);
  }
  throw new Error(`Unsupported JSON Patch op: ${String(patch.op)}`);
}

function applySpecPatches(spec, patches) {
  let next = spec;
  if (!Array.isArray(patches)) return next;
  for (const patch of patches) {
    next = applySpecPatch(next, patch);
  }
  return next;
}

function isPatchObject(value) {
  return (
    isPlainObject(value) &&
    typeof value.path === "string" &&
    (value.op === "add" || value.op === "replace" || value.op === "remove") &&
    (value.op === "remove" || Object.prototype.hasOwnProperty.call(value, "value"))
  );
}

function parseSpecPatchLines(jsonl) {
  const patches = [];
  if (typeof jsonl !== "string") return patches;
  const lines = jsonl.replace(/\r\n/g, "\n").split("\n");
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("//")) continue;
    const parsed = JSON.parse(line);
    if (!isPatchObject(parsed)) {
      throw new Error(`Invalid JSON Patch line: ${line}`);
    }
    patches.push(parsed);
  }
  return patches;
}

/* ==========================================================================
 * Streaming Incremental Line-Buffer + Markdown / ```tone-ui Fence Splitter
 * ========================================================================== */

const FENCE_OPEN_RE = /^`{3,}\s*([a-zA-Z0-9_-]*)\s*$/;
const FENCE_CLOSE_RE = /^`{3,}\s*$/;
const TONE_FENCE_LANGS = new Set(["tone-ui", "tone", "tone-genui", "jsonl", "json"]);

function createEmptySpec() {
  return { root: "", elements: {}, state: {} };
}

function createToneStreamParser(options = {}) {
  const mode = options.mode || "auto"; // "auto" | "jsonl" | "chat"
  const onPatch = typeof options.onPatch === "function" ? options.onPatch : null;
  const onSpec = typeof options.onSpec === "function" ? options.onSpec : null;
  const onMarkdown = typeof options.onMarkdown === "function" ? options.onMarkdown : null;
  const onError = typeof options.onError === "function" ? options.onError : null;
  const eventBus = options.eventBus || null;

  let buffer = "";
  let lineNumber = 0;
  let inFence = false;
  let fenceLang = "";
  let fenceIsTone = false;
  let fenceAccumulated = [];
  let fenceAppliedPatch = false;
  let currentSpec = isPlainObject(options.initialSpec)
    ? sanitizePlainValue(options.initialSpec)
    : createEmptySpec();
  let hasSpecUpdate = Boolean(options.initialSpec && options.initialSpec.root);
  const patches = [];
  const errors = [];
  const segments = [];
  let isStreaming = true;
  let chunkCount = 0;
  const startedAt = Date.now();
  let firstChunkAt = null;
  let firstPatchAt = null;

  function appendMarkdownLine(line) {
    const last = segments[segments.length - 1];
    if (last && last.type === "markdown") {
      last.text = last.text ? `${last.text}\n${line}` : line;
    } else {
      segments.push({ type: "markdown", text: line });
    }
    if (onMarkdown) onMarkdown(line);
  }

  function ensureSpecSegment() {
    const last = segments[segments.length - 1];
    if (last && last.type === "spec") {
      last.spec = currentSpec;
      return last;
    }
    const seg = { type: "spec", spec: currentSpec, patches: [] };
    segments.push(seg);
    return seg;
  }

  function recordError(line, err) {
    const entry = {
      lineNumber,
      line,
      message: err instanceof Error ? err.message : String(err),
    };
    errors.push(entry);
    if (onError) onError(entry);
    if (eventBus) eventBus.emit("stream:error", entry);
  }

  function tryApplyJsonLine(trimmed, allowFullSpec) {
    if (!trimmed || trimmed.startsWith("//")) return false;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch (err) {
      recordError(trimmed, err);
      return false;
    }

    if (isPatchObject(parsed)) {
      try {
        currentSpec = applySpecPatch(currentSpec, parsed);
        hasSpecUpdate = true;
        patches.push(parsed);
        if (firstPatchAt === null) firstPatchAt = Date.now();
        const seg = ensureSpecSegment();
        seg.spec = currentSpec;
        seg.patches.push(parsed);
        if (onPatch) onPatch(parsed, currentSpec);
        if (onSpec) onSpec(currentSpec);
        if (eventBus) {
          eventBus.emit("stream:patch", {
            patch: parsed,
            patchCount: patches.length,
            ttftMs: firstPatchAt - startedAt,
          });
        }
        return true;
      } catch (err) {
        recordError(trimmed, err);
        return false;
      }
    }

    if (
      allowFullSpec &&
      isPlainObject(parsed) &&
      typeof parsed.root === "string" &&
      isPlainObject(parsed.elements)
    ) {
      currentSpec = sanitizePlainValue(parsed);
      hasSpecUpdate = true;
      if (firstPatchAt === null) firstPatchAt = Date.now();
      const seg = ensureSpecSegment();
      seg.spec = currentSpec;
      if (onSpec) onSpec(currentSpec);
      return true;
    }

    recordError(trimmed, new Error("JSON line is neither a valid RFC 6902 patch nor a ToneSpec."));
    return false;
  }

  function flushFenceAsWholeJson() {
    if (fenceAppliedPatch || fenceAccumulated.length === 0) return;
    const combined = fenceAccumulated.join("\n").trim();
    if (!combined) return;
    try {
      const parsed = JSON.parse(combined);
      if (
        isPlainObject(parsed) &&
        typeof parsed.root === "string" &&
        isPlainObject(parsed.elements)
      ) {
        currentSpec = sanitizePlainValue(parsed);
        hasSpecUpdate = true;
        if (firstPatchAt === null) firstPatchAt = Date.now();
        const seg = ensureSpecSegment();
        seg.spec = currentSpec;
        if (onSpec) onSpec(currentSpec);
      } else if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (isPatchObject(item)) {
            currentSpec = applySpecPatch(currentSpec, item);
            hasSpecUpdate = true;
            patches.push(item);
            const seg = ensureSpecSegment();
            seg.spec = currentSpec;
            seg.patches.push(item);
            if (onPatch) onPatch(item, currentSpec);
          }
        }
        if (onSpec && hasSpecUpdate) onSpec(currentSpec);
      } else {
        recordError(combined, new Error("Fence JSON is not a valid ToneSpec or patch array."));
      }
    } catch (err) {
      recordError(combined, err);
    }
  }

  function processLine(rawLine) {
    lineNumber += 1;
    const trimmed = rawLine.trim();

    if (mode === "jsonl") {
      tryApplyJsonLine(trimmed, true);
      return;
    }

    if (!inFence) {
      const openMatch = trimmed.match(FENCE_OPEN_RE);
      if (openMatch) {
        inFence = true;
        fenceLang = (openMatch[1] || "").toLowerCase();
        fenceIsTone = TONE_FENCE_LANGS.has(fenceLang);
        fenceAccumulated = [];
        fenceAppliedPatch = false;
        if (!fenceIsTone) {
          appendMarkdownLine(rawLine);
        }
        return;
      }

      if (mode === "auto" && trimmed.startsWith("{") && trimmed.endsWith("}")) {
        let probe = null;
        try {
          probe = JSON.parse(trimmed);
        } catch {
          // treat as invalid JSONL line if looks like patch, otherwise markdown
          if (trimmed.includes('"op"') && trimmed.includes('"path"')) {
            recordError(trimmed, new Error("Malformed JSON patch line."));
            return;
          }
        }
        if (
          probe &&
          (isPatchObject(probe) ||
            (isPlainObject(probe) &&
              typeof probe.root === "string" &&
              isPlainObject(probe.elements)))
        ) {
          tryApplyJsonLine(trimmed, true);
          return;
        }
      }

      appendMarkdownLine(rawLine);
      return;
    }

    // Inside a code fence
    if (FENCE_CLOSE_RE.test(trimmed)) {
      if (fenceIsTone) {
        flushFenceAsWholeJson();
      } else {
        appendMarkdownLine(rawLine);
      }
      inFence = false;
      fenceLang = "";
      fenceIsTone = false;
      fenceAccumulated = [];
      fenceAppliedPatch = false;
      return;
    }

    if (!fenceIsTone) {
      appendMarkdownLine(rawLine);
      return;
    }

    if (!trimmed || trimmed.startsWith("//")) return;

    // Try live single-line patch or single-line spec first; if multi-line JSON object, buffer until fence close
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      let parsed = null;
      try {
        parsed = JSON.parse(trimmed);
      } catch (err) {
        if (fenceAccumulated.length === 0) {
          recordError(trimmed, err);
          return;
        }
      }
      if (parsed && isPatchObject(parsed)) {
        fenceAppliedPatch = true;
        tryApplyJsonLine(trimmed, false);
        return;
      }
      if (
        parsed &&
        isPlainObject(parsed) &&
        typeof parsed.root === "string" &&
        isPlainObject(parsed.elements)
      ) {
        fenceAppliedPatch = true;
        tryApplyJsonLine(trimmed, true);
        return;
      }
    }

    fenceAccumulated.push(rawLine);
  }

  function push(chunk) {
    if (typeof chunk !== "string" || chunk.length === 0) {
      return getSnapshot();
    }
    if (chunkCount === 0) {
      firstChunkAt = Date.now();
      if (eventBus) eventBus.emit("stream:start", { mode, startedAt });
    }
    chunkCount += 1;
    if (eventBus) eventBus.emit("stream:chunk", { chunkIndex: chunkCount, bytes: chunk.length });

    buffer += chunk.replace(/\r\n/g, "\n");
    let nlIndex = buffer.indexOf("\n");
    while (nlIndex !== -1) {
      const line = buffer.slice(0, nlIndex);
      buffer = buffer.slice(nlIndex + 1);
      processLine(line);
      nlIndex = buffer.indexOf("\n");
    }
    return getSnapshot();
  }

  function finish() {
    if (buffer.length > 0) {
      const remainder = buffer;
      buffer = "";
      processLine(remainder);
    }
    if (inFence && fenceIsTone) {
      flushFenceAsWholeJson();
      inFence = false;
      fenceIsTone = false;
      fenceAccumulated = [];
    }
    isStreaming = false;
    const snap = getSnapshot();
    if (eventBus) {
      eventBus.emit("stream:end", {
        chunkCount,
        patchCount: patches.length,
        errorCount: errors.length,
        durationMs: Date.now() - startedAt,
      });
    }
    return snap;
  }

  function reset(nextInitialSpec) {
    buffer = "";
    lineNumber = 0;
    inFence = false;
    fenceLang = "";
    fenceIsTone = false;
    fenceAccumulated = [];
    fenceAppliedPatch = false;
    currentSpec = isPlainObject(nextInitialSpec)
      ? sanitizePlainValue(nextInitialSpec)
      : createEmptySpec();
    hasSpecUpdate = Boolean(nextInitialSpec && nextInitialSpec.root);
    patches.length = 0;
    errors.length = 0;
    segments.length = 0;
    isStreaming = true;
    chunkCount = 0;
    firstChunkAt = null;
    firstPatchAt = null;
  }

  function getSnapshot() {
    return {
      spec: currentSpec,
      hasSpec: hasSpecUpdate,
      patches: [...patches],
      segments: segments.map((s) =>
        s.type === "spec"
          ? { type: "spec", spec: s.spec, patches: [...s.patches] }
          : { type: "markdown", text: s.text }
      ),
      errors: [...errors],
      isStreaming,
      stats: {
        chunkCount,
        patchCount: patches.length,
        errorCount: errors.length,
        ttftMs:
          firstPatchAt !== null
            ? firstPatchAt - startedAt
            : firstChunkAt !== null
              ? firstChunkAt - startedAt
              : null,
      },
    };
  }

  return {
    push,
    finish,
    end: finish,
    reset,
    getSnapshot,
  };
}

function parseToneMixedContent(text, options = {}) {
  const parser = createToneStreamParser(options);
  parser.push(String(text || ""));
  return parser.finish();
}

/* ==========================================================================
 * 18 Whitelisted Pure Computation & Formatting Functions ($fn)
 * Zero eval, zero model RegExp, zero prototype-chain lookup.
 * ========================================================================== */

function extractNumericSeries(input, field) {
  if (!Array.isArray(input)) {
    const n = Number(input);
    return Number.isFinite(n) ? [n] : [];
  }
  const out = [];
  for (const item of input) {
    let raw = item;
    if (typeof field === "string" && field.length > 0) {
      if (isPlainObject(item)) {
        raw = field.startsWith("/")
          ? getByPointer(item, field)
          : !FORBIDDEN_OBJECT_KEYS.has(field) && Object.prototype.hasOwnProperty.call(item, field)
            ? item[field]
            : undefined;
      } else {
        raw = undefined;
      }
    }
    const n =
      typeof raw === "number"
        ? raw
        : typeof raw === "string" && raw.trim() !== ""
          ? Number(raw)
          : Number.NaN;
    if (Number.isFinite(n)) out.push(n);
  }
  return out;
}

function readItemField(item, field) {
  if (typeof field !== "string" || field === "") return item;
  if (field.startsWith("/")) return getByPointer(item, field);
  if (FORBIDDEN_OBJECT_KEYS.has(field)) {
    throw new Error(`Forbidden field access "${field}" in $fn.`);
  }
  if (isPlainObject(item) && Object.prototype.hasOwnProperty.call(item, field)) {
    return item[field];
  }
  return undefined;
}

function formatNumberPlain(num, decimals) {
  const n = Number(num);
  if (!Number.isFinite(n)) return "0";
  const hasDecimals = typeof decimals === "number" && Number.isInteger(decimals) && decimals >= 0;
  const fixed = hasDecimals ? n.toFixed(Math.min(decimals, 8)) : String(n);
  const parts = fixed.split(".");
  const sign = parts[0].startsWith("-") ? "-" : "";
  const intPart = sign ? parts[0].slice(1) : parts[0];
  let grouped = "";
  for (let i = 0; i < intPart.length; i += 1) {
    if (i > 0 && (intPart.length - i) % 3 === 0) grouped += ",";
    grouped += intPart[i];
  }
  return parts.length > 1 ? `${sign}${grouped}.${parts[1]}` : `${sign}${grouped}`;
}

const CURRENCY_SYMBOLS = Object.freeze({
  CNY: "¥",
  RMB: "¥",
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
  HKD: "HK$",
  KRW: "₩",
});

function pad2(n) {
  return n < 10 ? `0${n}` : String(n);
}

const BUILTIN_FUNCTIONS_MAP = Object.create(null);

BUILTIN_FUNCTIONS_MAP.count = (arr) => {
  if (Array.isArray(arr) || typeof arr === "string") return arr.length;
  if (isPlainObject(arr)) return Object.keys(arr).length;
  return 0;
};

BUILTIN_FUNCTIONS_MAP.sum = (arr, field) => {
  const nums = extractNumericSeries(arr, field);
  let total = 0;
  for (const n of nums) total += n;
  return total;
};

BUILTIN_FUNCTIONS_MAP.avg = (arr, field) => {
  const nums = extractNumericSeries(arr, field);
  if (nums.length === 0) return 0;
  let total = 0;
  for (const n of nums) total += n;
  return total / nums.length;
};

BUILTIN_FUNCTIONS_MAP.min = (...args) => {
  if (args.length === 0) return 0;
  const nums = Array.isArray(args[0])
    ? extractNumericSeries(args[0], typeof args[1] === "string" ? args[1] : undefined)
    : extractNumericSeries(args);
  if (nums.length === 0) return 0;
  let best = nums[0];
  for (let i = 1; i < nums.length; i += 1) {
    if (nums[i] < best) best = nums[i];
  }
  return best;
};

BUILTIN_FUNCTIONS_MAP.max = (...args) => {
  if (args.length === 0) return 0;
  const nums = Array.isArray(args[0])
    ? extractNumericSeries(args[0], typeof args[1] === "string" ? args[1] : undefined)
    : extractNumericSeries(args);
  if (nums.length === 0) return 0;
  let best = nums[0];
  for (let i = 1; i < nums.length; i += 1) {
    if (nums[i] > best) best = nums[i];
  }
  return best;
};

BUILTIN_FUNCTIONS_MAP.first = (arr) => {
  if (Array.isArray(arr) && arr.length > 0) return arr[0];
  if (typeof arr === "string" && arr.length > 0) return arr[0];
  return undefined;
};

BUILTIN_FUNCTIONS_MAP.last = (arr) => {
  if (Array.isArray(arr) && arr.length > 0) return arr[arr.length - 1];
  if (typeof arr === "string" && arr.length > 0) return arr[arr.length - 1];
  return undefined;
};

BUILTIN_FUNCTIONS_MAP.filter = (arr, fieldOrPredicate, expectedValue) => {
  if (!Array.isArray(arr)) return [];
  if (typeof fieldOrPredicate === "string") {
    return arr.filter((item) => {
      const val = readItemField(item, fieldOrPredicate);
      return expectedValue === undefined ? Boolean(val) : deepEqual(val, expectedValue);
    });
  }
  if (isPlainObject(fieldOrPredicate)) {
    const field = typeof fieldOrPredicate.field === "string" ? fieldOrPredicate.field : "";
    return arr.filter((item) => {
      const left = field ? readItemField(item, field) : item;
      let pass = true;
      if (Object.prototype.hasOwnProperty.call(fieldOrPredicate, "eq")) {
        pass = pass && deepEqual(left, fieldOrPredicate.eq);
      }
      if (Object.prototype.hasOwnProperty.call(fieldOrPredicate, "neq")) {
        pass = pass && !deepEqual(left, fieldOrPredicate.neq);
      }
      if (Object.prototype.hasOwnProperty.call(fieldOrPredicate, "gt")) {
        pass = pass && typeof left === "number" && left > Number(fieldOrPredicate.gt);
      }
      if (Object.prototype.hasOwnProperty.call(fieldOrPredicate, "gte")) {
        pass = pass && typeof left === "number" && left >= Number(fieldOrPredicate.gte);
      }
      if (Object.prototype.hasOwnProperty.call(fieldOrPredicate, "lt")) {
        pass = pass && typeof left === "number" && left < Number(fieldOrPredicate.lt);
      }
      if (Object.prototype.hasOwnProperty.call(fieldOrPredicate, "lte")) {
        pass = pass && typeof left === "number" && left <= Number(fieldOrPredicate.lte);
      }
      if (Object.prototype.hasOwnProperty.call(fieldOrPredicate, "includes")) {
        pass = pass && String(left ?? "").includes(String(fieldOrPredicate.includes));
      }
      return fieldOrPredicate.not === true ? !pass : pass;
    });
  }
  return arr.filter(Boolean);
};

BUILTIN_FUNCTIONS_MAP.sort = (arr, fieldOrDir, directionArg) => {
  if (!Array.isArray(arr)) return [];
  let field = "";
  let dir = "asc";
  if (fieldOrDir === "asc" || fieldOrDir === "desc") {
    dir = fieldOrDir;
  } else if (typeof fieldOrDir === "string") {
    field = fieldOrDir;
    if (directionArg === "desc") dir = "desc";
  }
  const factor = dir === "desc" ? -1 : 1;
  return [...arr].sort((a, b) => {
    const va = field ? readItemField(a, field) : a;
    const vb = field ? readItemField(b, field) : b;
    if (typeof va === "number" && typeof vb === "number") {
      return (va - vb) * factor;
    }
    const sa = String(va ?? "");
    const sb = String(vb ?? "");
    if (sa < sb) return -1 * factor;
    if (sa > sb) return 1 * factor;
    return 0;
  });
};

BUILTIN_FUNCTIONS_MAP.round = (value, decimals = 0) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  const d = Number.isInteger(decimals) && decimals >= 0 ? Math.min(decimals, 10) : 0;
  const factor = 10 ** d;
  return Math.round(n * factor) / factor;
};

BUILTIN_FUNCTIONS_MAP.abs = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.abs(n) : 0;
};

BUILTIN_FUNCTIONS_MAP.floor = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.floor(n) : 0;
};

BUILTIN_FUNCTIONS_MAP.ceil = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.ceil(n) : 0;
};

BUILTIN_FUNCTIONS_MAP.formatNumber = (value, decimals) => {
  return formatNumberPlain(value, decimals);
};

BUILTIN_FUNCTIONS_MAP.formatCurrency = (value, currency = "CNY", decimals = 2) => {
  const n = Number(value);
  const safeNum = Number.isFinite(n) ? n : 0;
  const code = (
    typeof currency === "string" && currency.length > 0 ? currency : "CNY"
  ).toUpperCase();
  const sym = Object.prototype.hasOwnProperty.call(CURRENCY_SYMBOLS, code)
    ? CURRENCY_SYMBOLS[code]
    : `${code} `;
  const negative = safeNum < 0 ? "-" : "";
  const formatted = formatNumberPlain(Math.abs(safeNum), decimals);
  return `${negative}${sym}${formatted}`;
};

BUILTIN_FUNCTIONS_MAP.formatDate = (input, format = "YYYY-MM-DD") => {
  if (input === null || input === undefined || input === "") return "";
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return String(input);
  const yyyy = String(date.getUTCFullYear());
  const mm = pad2(date.getUTCMonth() + 1);
  const dd = pad2(date.getUTCDate());
  const hh = pad2(date.getUTCHours());
  const mi = pad2(date.getUTCMinutes());
  const ss = pad2(date.getUTCSeconds());
  if (format === "iso") return date.toISOString();
  if (format === "MM/DD") return `${mm}/${dd}`;
  if (format === "YYYY-MM-DD HH:mm") return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
  if (format === "YYYY-MM-DD HH:mm:ss") return `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}`;
  if (format === "short") return `${yyyy}/${mm}/${dd}`;
  return `${yyyy}-${mm}-${dd}`;
};

BUILTIN_FUNCTIONS_MAP.join = (arr, separator = ", ") => {
  if (!Array.isArray(arr)) return arr === null || arr === undefined ? "" : String(arr);
  return arr
    .filter((v) => v !== null && v !== undefined && v !== "")
    .map((v) => String(v))
    .join(typeof separator === "string" ? separator : ", ");
};

BUILTIN_FUNCTIONS_MAP.coalesce = (...args) => {
  for (const arg of args) {
    if (arg !== null && arg !== undefined) return arg;
  }
  return undefined;
};

Object.freeze(BUILTIN_FUNCTIONS_MAP);

const BUILTIN_FUNCTION_NAMES = Object.freeze([
  "count",
  "sum",
  "avg",
  "min",
  "max",
  "first",
  "last",
  "filter",
  "sort",
  "round",
  "abs",
  "floor",
  "ceil",
  "formatNumber",
  "formatCurrency",
  "formatDate",
  "join",
  "coalesce",
]);

function createFunctionRegistry(customFunctions) {
  const reg = Object.create(null);
  for (const name of BUILTIN_FUNCTION_NAMES) {
    reg[name] = BUILTIN_FUNCTIONS_MAP[name];
  }
  if (isPlainObject(customFunctions)) {
    for (const key of Object.keys(customFunctions)) {
      if (FORBIDDEN_OBJECT_KEYS.has(key)) continue;
      if (typeof customFunctions[key] === "function") {
        reg[key] = customFunctions[key];
      }
    }
  }
  return reg;
}

/* ==========================================================================
 * Dynamic Expressions, Visibility Engine & $repeat Scope
 * ========================================================================== */

function isStateRef(value) {
  return (
    isPlainObject(value) &&
    Object.keys(value).length === 1 &&
    typeof value.$state === "string" &&
    value.$state.startsWith("/")
  );
}

function isBindStateRef(value) {
  return (
    isPlainObject(value) &&
    Object.keys(value).length === 1 &&
    typeof value.$bindState === "string" &&
    (value.$bindState.startsWith("/") || value.$bindState.startsWith("$item"))
  );
}

function isEventRef(value) {
  return (
    isPlainObject(value) &&
    Object.keys(value).length === 1 &&
    typeof value.$event === "string" &&
    value.$event.startsWith("/")
  );
}

function isTemplateRef(value) {
  return (
    isPlainObject(value) && Object.keys(value).length === 1 && typeof value.$template === "string"
  );
}

function isCondExpr(value) {
  if (!isPlainObject(value) || !("$cond" in value) || !("$then" in value)) {
    return false;
  }
  const keys = Object.keys(value);
  return keys.every((key) => key === "$cond" || key === "$then" || key === "$else");
}

function isItemRef(value) {
  return (
    isPlainObject(value) &&
    Object.keys(value).length === 1 &&
    typeof value.$item === "string" &&
    (value.$item === "" || value.$item.startsWith("/"))
  );
}

function isIndexRef(value) {
  return isPlainObject(value) && Object.keys(value).length === 1 && value.$index === true;
}

function isFnExpr(value) {
  if (!isPlainObject(value) || typeof value.$fn !== "string" || !Array.isArray(value.args)) {
    return false;
  }
  const keys = Object.keys(value);
  return keys.every((key) => key === "$fn" || key === "args");
}

function isDynamicExpression(value) {
  return (
    isStateRef(value) ||
    isBindStateRef(value) ||
    isEventRef(value) ||
    isTemplateRef(value) ||
    isCondExpr(value) ||
    isItemRef(value) ||
    isIndexRef(value) ||
    isFnExpr(value)
  );
}

function resolveBindPointer(rawBindPath, repeatScope) {
  if (typeof rawBindPath !== "string") return null;
  if (rawBindPath.startsWith("/")) {
    parseJsonPointer(rawBindPath);
    return rawBindPath;
  }
  if (repeatScope && typeof repeatScope.itemPointer === "string") {
    if (rawBindPath === "$item") {
      return repeatScope.itemPointer;
    }
    if (rawBindPath.startsWith("$item/")) {
      const sub = rawBindPath.slice("$item".length);
      parseJsonPointer(sub);
      return `${repeatScope.itemPointer}${sub}`;
    }
  }
  return null;
}

function resolveItemValue(pointer, repeatScope) {
  if (!repeatScope) return undefined;
  if (pointer === "") return repeatScope.item;
  return getByPointer(repeatScope.item, pointer);
}

function isNumericComparable(left, right) {
  return (
    typeof left === "number" &&
    typeof right === "number" &&
    Number.isFinite(left) &&
    Number.isFinite(right)
  );
}

function evaluateVisibility(condition, state, options = {}, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) return false;
  if (condition === undefined) return true;
  if (typeof condition === "boolean") return condition;
  if (Array.isArray(condition)) {
    return condition.every((item) => evaluateVisibility(item, state, options, depth + 1));
  }
  if (!isPlainObject(condition)) return false;

  if ("$and" in condition && Array.isArray(condition.$and)) {
    return condition.$and.every((item) => evaluateVisibility(item, state, options, depth + 1));
  }
  if ("$or" in condition && Array.isArray(condition.$or)) {
    return condition.$or.some((item) => evaluateVisibility(item, state, options, depth + 1));
  }
  if ("$not" in condition) {
    return !evaluateVisibility(condition.$not, state, options, depth + 1);
  }

  let hasSubject = false;
  let left;
  if ("$state" in condition && typeof condition.$state === "string") {
    hasSubject = true;
    left = getByPointer(state, condition.$state);
  } else if ("$item" in condition && typeof condition.$item === "string") {
    hasSubject = true;
    left = resolveItemValue(condition.$item, options.repeatScope);
  } else if ("$index" in condition && condition.$index === true) {
    hasSubject = true;
    left = options.repeatScope ? options.repeatScope.index : undefined;
  } else if (
    "$fn" in condition &&
    typeof condition.$fn === "string" &&
    Array.isArray(condition.args)
  ) {
    hasSubject = true;
    left = evaluateFnExpr({ $fn: condition.$fn, args: condition.args }, state, options, depth + 1);
  }

  if (!hasSubject) return false;

  const hasOperator =
    "eq" in condition ||
    "neq" in condition ||
    "gt" in condition ||
    "gte" in condition ||
    "lt" in condition ||
    "lte" in condition;

  const resolveOperand = (operand) =>
    isDynamicExpression(operand)
      ? resolveDynamicValue(operand, state, options, depth + 1)
      : operand;

  let result;
  if (!hasOperator) {
    result = Boolean(left);
  } else {
    result = true;
    if ("eq" in condition) {
      result = result && deepEqual(left, resolveOperand(condition.eq));
    }
    if ("neq" in condition) {
      result = result && !deepEqual(left, resolveOperand(condition.neq));
    }
    if ("gt" in condition) {
      const right = resolveOperand(condition.gt);
      result = result && isNumericComparable(left, right) && left > right;
    }
    if ("gte" in condition) {
      const right = resolveOperand(condition.gte);
      result = result && isNumericComparable(left, right) && left >= right;
    }
    if ("lt" in condition) {
      const right = resolveOperand(condition.lt);
      result = result && isNumericComparable(left, right) && left < right;
    }
    if ("lte" in condition) {
      const right = resolveOperand(condition.lte);
      result = result && isNumericComparable(left, right) && left <= right;
    }
  }

  return condition.not === true ? !result : result;
}

const TEMPLATE_INTERPOLATION_RE = /\$\{([^}]+)\}/g;

function interpolateTemplate(template, state, options) {
  return template.replace(TEMPLATE_INTERPOLATION_RE, (_match, expr) => {
    const token = String(expr).trim();
    let resolved;
    if (token === "$index") {
      resolved = options.repeatScope ? options.repeatScope.index : undefined;
    } else if (token === "$item") {
      resolved = options.repeatScope ? options.repeatScope.item : undefined;
    } else if (token.startsWith("$item/")) {
      resolved = resolveItemValue(token.slice("$item".length), options.repeatScope);
    } else if (token.startsWith("/")) {
      resolved = getByPointer(state, token);
    } else {
      return _match;
    }
    if (resolved === null || resolved === undefined) return "";
    if (
      typeof resolved === "string" ||
      typeof resolved === "number" ||
      typeof resolved === "boolean"
    ) {
      return String(resolved);
    }
    return JSON.stringify(resolved);
  });
}

function evaluateFnExpr(expr, state, options = {}, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) {
    throw new Error(`Maximum $fn nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}).`);
  }
  const fnName = expr.$fn;
  if (FORBIDDEN_OBJECT_KEYS.has(fnName)) {
    throw new Error(`Forbidden $fn name "${fnName}" is blocked.`);
  }
  const registry = options.fnRegistry || BUILTIN_FUNCTIONS_MAP;
  const fn = Object.prototype.hasOwnProperty.call(registry, fnName) ? registry[fnName] : undefined;
  if (typeof fn !== "function") {
    throw new Error(`Unknown $fn function "${fnName}".`);
  }
  const resolvedArgs = expr.args.map((arg) => resolveDynamicValue(arg, state, options, depth + 1));
  return fn(...resolvedArgs);
}

function resolveDynamicValue(value, state, options = {}, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) {
    throw new Error(
      `Maximum dynamic expression nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}).`
    );
  }
  if (isStateRef(value)) {
    return getByPointer(state, value.$state);
  }
  if (isBindStateRef(value)) {
    const pointer = resolveBindPointer(value.$bindState, options.repeatScope);
    return pointer ? getByPointer(state, pointer) : undefined;
  }
  if (isEventRef(value)) {
    return options.eventPayload ? getByPointer(options.eventPayload, value.$event) : undefined;
  }
  if (isItemRef(value)) {
    return resolveItemValue(value.$item, options.repeatScope);
  }
  if (isIndexRef(value)) {
    return options.repeatScope ? options.repeatScope.index : undefined;
  }
  if (isTemplateRef(value)) {
    return interpolateTemplate(value.$template, state, options);
  }
  if (isCondExpr(value)) {
    const branch = evaluateVisibility(value.$cond, state, options, depth + 1)
      ? value.$then
      : value.$else;
    return resolveDynamicValue(branch, state, options, depth + 1);
  }
  if (isFnExpr(value)) {
    return evaluateFnExpr(value, state, options, depth + 1);
  }
  if (Array.isArray(value)) {
    return value.map((item) => resolveDynamicValue(item, state, options, depth + 1));
  }
  if (isPlainObject(value)) {
    const resolved = {};
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_OBJECT_KEYS.has(key)) {
        throw new Error(`Forbidden object key "${key}" is blocked during dynamic resolution.`);
      }
      resolved[key] = resolveDynamicValue(value[key], state, options, depth + 1);
    }
    return resolved;
  }
  return value;
}

/* ==========================================================================
 * Declarative Form Validation Engine (Zero Model RegExp)
 * ========================================================================== */

function isValidEmailAddress(input) {
  if (typeof input !== "string") return false;
  const trimmed = input.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;
  const atIndex = trimmed.indexOf("@");
  if (atIndex <= 0 || atIndex !== trimmed.lastIndexOf("@")) return false;
  const local = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex + 1);
  if (local.length > 64 || domain.length < 3 || domain.length > 253) return false;
  for (let i = 0; i < trimmed.length; i += 1) {
    const c = trimmed.charCodeAt(i);
    if (c <= 0x20 || c === 0x7f) return false;
  }
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) return false;
  const dotIndex = domain.lastIndexOf(".");
  if (dotIndex <= 0) return false;
  const tld = domain.slice(dotIndex + 1);
  if (tld.length < 2) return false;
  return true;
}

function isValidSafeUrlFieldValue(raw) {
  if (typeof raw !== "string") return false;
  const normalized = stripAsciiControlChars(raw).trim();
  if (!normalized || !isSafeCatalogUrl(normalized)) return false;
  if (/^(?:\/(?![/\\])|\.\.?\/|#)/.test(normalized)) return true;
  const lower = normalized.toLowerCase();
  if (lower.startsWith("https://") || lower.startsWith("http://")) {
    const afterScheme = normalized.slice(normalized.indexOf("://") + 3);
    const authority = afterScheme.split(/[/?#]/)[0];
    return Boolean(authority) && !/\s/.test(authority);
  }
  if (lower.startsWith("mailto:")) {
    const addr = normalized.slice(7).split("?")[0].trim();
    return Boolean(addr) && isValidEmailAddress(addr);
  }
  if (lower.startsWith("tel:")) {
    return /\d/.test(normalized.slice(4));
  }
  return false;
}

const FORBIDDEN_VALIDATION_KEYS = new Set(["pattern", "regex", "regexp", "match"]);

function extractRuleLimit(spec) {
  if (typeof spec === "number" && Number.isFinite(spec)) {
    return { value: spec, message: null };
  }
  if (isPlainObject(spec) && typeof spec.value === "number" && Number.isFinite(spec.value)) {
    return {
      value: spec.value,
      message: typeof spec.message === "string" ? spec.message : null,
    };
  }
  return null;
}

function validateFieldValue(value, rule, fieldLabel = "Field") {
  if (!isPlainObject(rule)) return { valid: true, message: null };

  for (const key of Object.keys(rule)) {
    if (FORBIDDEN_VALIDATION_KEYS.has(key)) {
      return {
        valid: false,
        code: "FORBIDDEN_VALIDATION_RULE",
        message: `Dynamic regex rule "${key}" is forbidden by Tone GenUI security policy.`,
      };
    }
  }

  const isEmpty =
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.trim().length === 0) ||
    (Array.isArray(value) && value.length === 0) ||
    value === false;

  if (rule.required) {
    if (isEmpty) {
      return {
        valid: false,
        code: "REQUIRED",
        message: typeof rule.required === "string" ? rule.required : `${fieldLabel} is required.`,
      };
    }
  }

  // Skip remaining checks if optional and empty
  if (
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.trim().length === 0)
  ) {
    return { valid: true, message: null };
  }

  if (rule.minLength !== undefined) {
    const limit = extractRuleLimit(rule.minLength);
    const len = typeof value === "string" || Array.isArray(value) ? value.length : -1;
    if (limit && len < limit.value) {
      return {
        valid: false,
        code: "MIN_LENGTH",
        message: limit.message || `${fieldLabel} must be at least ${limit.value} characters.`,
      };
    }
  }

  if (rule.maxLength !== undefined) {
    const limit = extractRuleLimit(rule.maxLength);
    const len = typeof value === "string" || Array.isArray(value) ? value.length : Infinity;
    if (limit && len > limit.value) {
      return {
        valid: false,
        code: "MAX_LENGTH",
        message: limit.message || `${fieldLabel} must be at most ${limit.value} characters.`,
      };
    }
  }

  if (rule.min !== undefined) {
    const limit = extractRuleLimit(rule.min);
    const num =
      typeof value === "number"
        ? value
        : typeof value === "string" && value.trim() !== ""
          ? Number(value)
          : Number.NaN;
    if (limit && (!Number.isFinite(num) || num < limit.value)) {
      return {
        valid: false,
        code: "MIN",
        message: limit.message || `${fieldLabel} must be at least ${limit.value}.`,
      };
    }
  }

  if (rule.max !== undefined) {
    const limit = extractRuleLimit(rule.max);
    const num =
      typeof value === "number"
        ? value
        : typeof value === "string" && value.trim() !== ""
          ? Number(value)
          : Number.NaN;
    if (limit && (!Number.isFinite(num) || num > limit.value)) {
      return {
        valid: false,
        code: "MAX",
        message: limit.message || `${fieldLabel} must be at most ${limit.value}.`,
      };
    }
  }

  if (rule.email) {
    if (!isValidEmailAddress(String(value))) {
      return {
        valid: false,
        code: "EMAIL",
        message:
          typeof rule.email === "string"
            ? rule.email
            : `${fieldLabel} must be a valid email address.`,
      };
    }
  }

  if (rule.safeUrl) {
    if (typeof value !== "string" || !isValidSafeUrlFieldValue(value)) {
      return {
        valid: false,
        code: "SAFE_URL",
        message:
          typeof rule.safeUrl === "string"
            ? rule.safeUrl
            : `${fieldLabel} must be a safe http(s), mailto, tel, or relative URL.`,
      };
    }
  }

  return { valid: true, message: null };
}

function findPrimaryBindPointer(props, repeatScope) {
  if (!isPlainObject(props)) return null;
  for (const propName of ["value", "checked", "open"]) {
    if (isBindStateRef(props[propName])) {
      return resolveBindPointer(props[propName].$bindState, repeatScope);
    }
  }
  return null;
}

function validateFormFields(spec, state, options = {}) {
  const startId = options.formElementId || (spec && spec.root);
  const fnRegistry = options.fnRegistry || BUILTIN_FUNCTIONS_MAP;
  const errors = {};
  const errorList = [];

  if (!spec || !isPlainObject(spec.elements) || !startId) {
    return { valid: true, errors, errorList };
  }

  const visiting = new Set();

  function walk(elementId, repeatScope, depth) {
    if (depth > MAX_SPEC_DEPTH || visiting.has(elementId)) return;
    if (!Object.prototype.hasOwnProperty.call(spec.elements, elementId)) return;
    const element = spec.elements[elementId];
    if (!element) return;
    if (!evaluateVisibility(element.visible, state, { repeatScope, fnRegistry })) return;

    if (element.repeat && typeof element.repeat.statePath === "string") {
      const list = getByPointer(state, element.repeat.statePath);
      if (Array.isArray(list)) {
        for (let i = 0; i < list.length; i += 1) {
          const itemScope = {
            item: list[i],
            index: i,
            statePath: element.repeat.statePath,
            itemPointer: `${element.repeat.statePath}/${i}`,
          };
          validateSingleElement(elementId, `${elementId}__r${i}`, element, itemScope, depth);
        }
      }
      return;
    }

    validateSingleElement(elementId, elementId, element, repeatScope, depth);
  }

  function validateSingleElement(elementId, nodeKey, element, repeatScope, depth) {
    if (isPlainObject(element.validate)) {
      const bindPointer = findPrimaryBindPointer(element.props, repeatScope);
      let currentValue;
      if (bindPointer) {
        currentValue = getByPointer(state, bindPointer);
      } else if (isPlainObject(element.props)) {
        const rawVal =
          element.props.value !== undefined ? element.props.value : element.props.checked;
        currentValue = resolveDynamicValue(rawVal, state, { repeatScope, fnRegistry });
      }
      const fieldLabel =
        (isPlainObject(element.props) && typeof element.props.label === "string"
          ? element.props.label
          : null) || elementId;
      const check = validateFieldValue(currentValue, element.validate, fieldLabel);
      if (!check.valid) {
        errors[nodeKey] = check.message;
        if (bindPointer) errors[bindPointer] = check.message;
        errorList.push({
          elementKey: elementId,
          nodeKey,
          statePath: bindPointer,
          code: check.code,
          message: check.message,
        });
      }
    }

    if (Array.isArray(element.children)) {
      visiting.add(elementId);
      for (const childId of element.children) {
        walk(childId, repeatScope, depth + 1);
      }
      visiting.delete(elementId);
    }
  }

  walk(startId, null, 0);
  return {
    valid: errorList.length === 0,
    errors,
    errorList,
  };
}

/* ==========================================================================
 * Action Normalization, Approval Gate & Observability Event Bus
 * ========================================================================== */

function normalizeActionTrigger(trigger) {
  if (!trigger) return [];
  if (Array.isArray(trigger))
    return trigger.filter((t) => isPlainObject(t) && typeof t.action === "string");
  if (isPlainObject(trigger) && typeof trigger.action === "string") return [trigger];
  return [];
}

function createToneEventBus() {
  const listeners = new Map();
  const history = [];
  const metrics = {
    startedAt: Date.now(),
    ttftMs: null,
    firstRenderMs: null,
    totalRenderMs: 0,
    renderCount: 0,
    errorCount: 0,
    actionCount: 0,
    approvalCount: 0,
    componentCounts: {},
  };

  function on(event, listener) {
    if (typeof listener !== "function") return () => {};
    if (!listeners.has(event)) listeners.set(event, new Set());
    listeners.get(event).add(listener);
    return () => off(event, listener);
  }

  function off(event, listener) {
    const set = listeners.get(event);
    if (set) set.delete(listener);
  }

  function emit(event, payload = {}) {
    const entry = { event, timestamp: Date.now(), payload };
    history.push(entry);
    if (history.length > 500) history.shift();

    if (event === "stream:patch" && metrics.ttftMs === null && typeof payload.ttftMs === "number") {
      metrics.ttftMs = payload.ttftMs;
    }
    if (event === "render:complete") {
      metrics.renderCount += 1;
      const dur = typeof payload.durationMs === "number" ? payload.durationMs : 0;
      metrics.totalRenderMs += dur;
      if (metrics.firstRenderMs === null) metrics.firstRenderMs = dur;
      if (isPlainObject(payload.componentCounts)) {
        metrics.componentCounts = { ...payload.componentCounts };
      }
    }
    if (
      event === "stream:error" ||
      event === "validation:error" ||
      event === "action:error" ||
      event === "form:validation_failed"
    ) {
      metrics.errorCount += 1;
    }
    if (event === "action:dispatch") {
      metrics.actionCount += 1;
    }
    if (event === "approval:requested") {
      metrics.approvalCount += 1;
    }

    const direct = listeners.get(event);
    if (direct) {
      for (const fn of direct) fn(entry);
    }
    const wildcard = listeners.get("*");
    if (wildcard) {
      for (const fn of wildcard) fn(entry);
    }
    return entry;
  }

  function getMetrics() {
    return {
      ...metrics,
      componentCounts: { ...metrics.componentCounts },
    };
  }

  function getHistory() {
    return [...history];
  }

  function reset() {
    history.length = 0;
    metrics.startedAt = Date.now();
    metrics.ttftMs = null;
    metrics.firstRenderMs = null;
    metrics.totalRenderMs = 0;
    metrics.renderCount = 0;
    metrics.errorCount = 0;
    metrics.actionCount = 0;
    metrics.approvalCount = 0;
    metrics.componentCounts = {};
  }

  return { on, off, emit, getMetrics, getHistory, reset };
}

function normalizeApprovalDecision(decision) {
  if (typeof decision === "boolean") return { approved: decision, reason: undefined };
  if (isPlainObject(decision)) {
    return {
      approved: decision.approved === true,
      reason: typeof decision.reason === "string" ? decision.reason : undefined,
    };
  }
  return { approved: false, reason: "Invalid approval decision (fail-closed)." };
}

async function evaluateApprovalGate(options) {
  const {
    action,
    risk,
    params,
    description = "",
    elementKey,
    eventName,
    state,
    onApprovalRequired,
    allowDestructiveWithoutApproval = false,
    eventBus,
  } = options;

  if (risk !== "destructive") {
    return { ok: true, approved: true };
  }

  if (allowDestructiveWithoutApproval === true && typeof onApprovalRequired !== "function") {
    return { ok: true, approved: true };
  }

  const request = {
    action,
    risk,
    params: sanitizePlainValue(params || {}),
    description,
    elementKey,
    eventName,
    state: sanitizePlainValue(state || {}),
  };

  if (eventBus) eventBus.emit("approval:requested", request);

  if (typeof onApprovalRequired !== "function") {
    const blocked = {
      ok: false,
      approved: false,
      code: "APPROVAL_REQUIRED",
      message: `Destructive action "${action}" blocked (fail-closed): no onApprovalRequired handler configured.`,
    };
    if (eventBus) eventBus.emit("approval:blocked", blocked);
    return blocked;
  }

  try {
    const rawDecision = await onApprovalRequired(request);
    const decision = normalizeApprovalDecision(rawDecision);
    if (!decision.approved) {
      const rejected = {
        ok: false,
        approved: false,
        code: "APPROVAL_REJECTED",
        reason: decision.reason,
        message: decision.reason
          ? `Destructive action "${action}" rejected: ${decision.reason}`
          : `Destructive action "${action}" rejected by approval gate.`,
      };
      if (eventBus) eventBus.emit("approval:rejected", rejected);
      return rejected;
    }
    if (eventBus) eventBus.emit("approval:approved", { action, reason: decision.reason });
    return { ok: true, approved: true, reason: decision.reason };
  } catch (err) {
    const rejected = {
      ok: false,
      approved: false,
      code: "APPROVAL_REJECTED",
      message: `Approval gate failed (fail-closed): ${err instanceof Error ? err.message : String(err)}`,
    };
    if (eventBus) eventBus.emit("approval:rejected", rejected);
    return rejected;
  }
}

/* ==========================================================================
 * Spec Graph Validator (Depth, Node Budget, Cycle, Security, Streaming-Aware)
 * ========================================================================== */

function validateSpecGraph(spec, options = {}) {
  const isStreaming = options.isStreaming === true;
  const catalog = options.catalog || null;
  const maxDepth = typeof options.maxDepth === "number" ? options.maxDepth : MAX_SPEC_DEPTH;
  const maxNodes = typeof options.maxNodes === "number" ? options.maxNodes : MAX_RENDER_NODES;

  const violations = [];
  const pushViolation = (code, message, extra = {}) => {
    violations.push({ code, message, ...extra });
  };

  if (!isPlainObject(spec) || typeof spec.root !== "string" || !isPlainObject(spec.elements)) {
    pushViolation("INVALID_SPEC", "Spec must contain a string `root` and an `elements` object.");
    return { ok: false, violations };
  }

  if (!spec.root) {
    if (isStreaming) return { ok: true, violations: [] };
    pushViolation("INVALID_SPEC", "Spec `root` is empty.");
    return { ok: false, violations };
  }

  if (!Object.prototype.hasOwnProperty.call(spec.elements, spec.root)) {
    if (isStreaming) return { ok: true, violations: [] };
    pushViolation(
      "MISSING_ELEMENT",
      `Root element "${spec.root}" does not exist in spec.elements.`,
      {
        elementKey: spec.root,
      }
    );
    return { ok: false, violations };
  }

  if (isPlainObject(spec.state)) {
    const stateViolation = findForbiddenPropViolation(spec.state, "state", 0, maxDepth);
    if (stateViolation) {
      pushViolation("FORBIDDEN_PROP", `[state] ${stateViolation}`);
    }
  }

  for (const [key, element] of Object.entries(spec.elements)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key)) {
      pushViolation("FORBIDDEN_PROP", `Forbidden element key "${key}".`, { elementKey: key });
      continue;
    }
    if (!isPlainObject(element) || typeof element.type !== "string") {
      pushViolation("INVALID_SPEC", `[${key}] element must be an object with a string \`type\`.`, {
        elementKey: key,
      });
      continue;
    }
    if (
      catalog &&
      typeof catalog.hasComponent === "function" &&
      !catalog.hasComponent(element.type)
    ) {
      pushViolation(
        "UNKNOWN_COMPONENT",
        `[${key}] component "${element.type}" is not registered in catalog.`,
        { elementKey: key, componentType: element.type }
      );
    }
    if (element.props !== undefined) {
      const forbidden = findForbiddenPropViolation(element.props, "", 0, maxDepth);
      if (forbidden) {
        pushViolation("FORBIDDEN_PROP", `[${key}] ${forbidden}`, {
          elementKey: key,
          componentType: element.type,
        });
      }
    }
    if (element.validate !== undefined && isPlainObject(element.validate)) {
      for (const rk of Object.keys(element.validate)) {
        if (FORBIDDEN_VALIDATION_KEYS.has(rk)) {
          pushViolation(
            "FORBIDDEN_PROP",
            `[${key}].validate.${rk} is forbidden (zero model RegExp policy).`,
            { elementKey: key, componentType: element.type }
          );
        }
      }
    }
    if (Array.isArray(element.children)) {
      for (const childId of element.children) {
        if (!Object.prototype.hasOwnProperty.call(spec.elements, childId)) {
          if (!isStreaming) {
            pushViolation(
              "MISSING_ELEMENT",
              `[${key}] references missing child element "${childId}".`,
              { elementKey: key }
            );
          }
        }
      }
    }
    if (isPlainObject(element.on)) {
      for (const [eventName, trigger] of Object.entries(element.on)) {
        for (const binding of normalizeActionTrigger(trigger)) {
          if (
            catalog &&
            typeof catalog.hasAction === "function" &&
            !catalog.hasAction(binding.action)
          ) {
            pushViolation(
              "UNKNOWN_ACTION",
              `[${key}].on.${eventName} references undeclared action "${binding.action}".`,
              { elementKey: key, actionName: binding.action }
            );
          }
          if (binding.params) {
            const forbiddenParam = findForbiddenPropViolation(binding.params, "", 0, maxDepth);
            if (forbiddenParam) {
              pushViolation("FORBIDDEN_PROP", `[${key}].on.${eventName} ${forbiddenParam}`, {
                elementKey: key,
                actionName: binding.action,
              });
            }
          }
        }
      }
    }
    if (isPlainObject(element.watch)) {
      for (const [watchPath, trigger] of Object.entries(element.watch)) {
        try {
          parseJsonPointer(watchPath);
        } catch (err) {
          pushViolation(
            "INVALID_SPEC",
            `[${key}].watch["${watchPath}"] invalid JSON Pointer: ${err instanceof Error ? err.message : String(err)}`,
            { elementKey: key }
          );
        }
        for (const binding of normalizeActionTrigger(trigger)) {
          if (
            catalog &&
            typeof catalog.hasAction === "function" &&
            !catalog.hasAction(binding.action)
          ) {
            pushViolation(
              "UNKNOWN_ACTION",
              `[${key}].watch["${watchPath}"] references undeclared action "${binding.action}".`,
              { elementKey: key, actionName: binding.action }
            );
          }
          if (binding.params) {
            const forbiddenParam = findForbiddenPropViolation(binding.params, "", 0, maxDepth);
            if (forbiddenParam) {
              pushViolation("FORBIDDEN_PROP", `[${key}].watch["${watchPath}"] ${forbiddenParam}`, {
                elementKey: key,
                actionName: binding.action,
              });
            }
          }
        }
      }
    }
  }

  // Graph traversal: cycle, depth, and expanded node budget
  const visiting = new Set();
  const memo = new Map();
  let depthExceeded = false;

  function inspect(nodeId, depth) {
    if (visiting.has(nodeId)) {
      pushViolation("CYCLE_DETECTED", `Cycle detected in spec.elements involving "${nodeId}".`, {
        elementKey: nodeId,
      });
      return { expanded: 1, maxHeight: 0 };
    }
    const cached = memo.get(nodeId);
    if (cached) {
      if (!depthExceeded && depth + cached.maxHeight > maxDepth) {
        depthExceeded = true;
        pushViolation(
          "MAX_DEPTH_EXCEEDED",
          `Maximum spec nesting depth exceeded (limit: ${maxDepth}) at "${nodeId}".`,
          { elementKey: nodeId }
        );
      }
      return cached;
    }
    if (depth > maxDepth) {
      if (!depthExceeded) {
        depthExceeded = true;
        pushViolation(
          "MAX_DEPTH_EXCEEDED",
          `Maximum spec nesting depth exceeded (limit: ${maxDepth}) at "${nodeId}".`,
          { elementKey: nodeId }
        );
      }
      return { expanded: 1, maxHeight: 0 };
    }

    visiting.add(nodeId);
    const el = spec.elements[nodeId];
    let expanded = 1;
    let maxHeight = 0;

    if (el && Array.isArray(el.children)) {
      for (const childId of el.children) {
        if (Object.prototype.hasOwnProperty.call(spec.elements, childId)) {
          const childStats = inspect(childId, depth + 1);
          expanded = Math.min(maxNodes + 1, expanded + childStats.expanded);
          maxHeight = Math.max(maxHeight, childStats.maxHeight + 1);
        }
      }
    }

    visiting.delete(nodeId);
    const result = { expanded, maxHeight };
    memo.set(nodeId, result);
    return result;
  }

  const rootStats = inspect(spec.root, 0);
  if (rootStats.expanded > maxNodes) {
    pushViolation(
      "MAX_NODES_EXCEEDED",
      `Spec expands to more than ${maxNodes} rendered elements (limit: ${maxNodes}).`,
      { elementKey: spec.root }
    );
  }

  return {
    ok: violations.length === 0,
    violations,
  };
}

/* ==========================================================================
 * Render Tree Compiler (Pure JSON Output Optimized for MiniProgram setData)
 * ========================================================================== */

function stripUndefinedForMiniProgram(value, depth = 0) {
  if (depth > MAX_SPEC_DEPTH + 4) return null;
  if (value === undefined) return null;
  if (value === null || typeof value === "string" || typeof value === "boolean") return value;
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (Array.isArray(value)) {
    const out = [];
    for (const item of value) {
      if (item !== undefined) {
        out.push(stripUndefinedForMiniProgram(item, depth + 1));
      }
    }
    return out;
  }
  if (isPlainObject(value)) {
    const out = {};
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_OBJECT_KEYS.has(key)) continue;
      if (value[key] === undefined) continue;
      out[key] = stripUndefinedForMiniProgram(value[key], depth + 1);
    }
    return out;
  }
  return String(value);
}

function freezeEventBindings(onMap, repeatScope) {
  if (!isPlainObject(onMap)) return {};
  const frozen = {};
  for (const [eventName, trigger] of Object.entries(onMap)) {
    const bindings = normalizeActionTrigger(trigger);
    if (bindings.length === 0) continue;
    frozen[eventName] = bindings.map((b) => ({
      action: b.action,
      params: isPlainObject(b.params) ? sanitizePlainValue(b.params) : {},
      repeatScope: repeatScope
        ? {
            item: sanitizePlainValue(repeatScope.item),
            index: repeatScope.index,
            statePath: repeatScope.statePath,
            itemPointer: repeatScope.itemPointer,
          }
        : null,
    }));
  }
  return frozen;
}

function extractBindMap(rawProps, repeatScope) {
  if (!isPlainObject(rawProps)) return {};
  const binds = {};
  for (const key of Object.keys(rawProps)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key)) continue;
    if (isBindStateRef(rawProps[key])) {
      const pointer = resolveBindPointer(rawProps[key].$bindState, repeatScope);
      if (pointer) binds[key] = pointer;
    }
  }
  return binds;
}

const CHART_CANVAS_TYPES = new Set([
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

function compileRenderTree(spec, options = {}) {
  const startedAt = Date.now();
  const isStreaming = options.isStreaming === true;
  const catalog = options.catalog || null;
  const state = isPlainObject(options.state)
    ? options.state
    : isPlainObject(spec && spec.state)
      ? spec.state
      : {};
  const fnRegistry = createFunctionRegistry(options.customFunctions);
  const formErrors = isPlainObject(options.formErrors) ? options.formErrors : {};
  const uiState = isPlainObject(options.uiState) ? options.uiState : {};
  const previousValidNodes =
    options.previousValidNodes instanceof Map ? options.previousValidNodes : new Map();
  const nextValidNodes = new Map();
  const maxDepth = typeof options.maxDepth === "number" ? options.maxDepth : MAX_SPEC_DEPTH;
  const maxNodes = typeof options.maxNodes === "number" ? options.maxNodes : MAX_RENDER_NODES;
  const eventBus = options.eventBus || null;

  if (eventBus) eventBus.emit("render:start", { isStreaming });

  const violations = [];
  const componentCounts = {};
  let flatNodeCount = 0;
  let truncated = false;

  if (!isPlainObject(spec) || typeof spec.root !== "string" || !isPlainObject(spec.elements)) {
    violations.push({
      code: "INVALID_SPEC",
      message: "Spec must contain a string `root` and an `elements` map.",
    });
    return {
      ok: false,
      tree: null,
      flatNodeCount: 0,
      componentCounts,
      violations,
      truncated: false,
      validNodesCache: nextValidNodes,
    };
  }

  if (!spec.root || !Object.prototype.hasOwnProperty.call(spec.elements, spec.root)) {
    if (!isStreaming) {
      violations.push({
        code: "MISSING_ELEMENT",
        elementKey: spec.root,
        message: `Root element "${spec.root}" does not exist in spec.elements.`,
      });
    }
    return {
      ok: isStreaming,
      tree: null,
      flatNodeCount: 0,
      componentCounts,
      violations,
      truncated: false,
      validNodesCache: nextValidNodes,
    };
  }

  function compileElementInstance(elementId, nodeKey, element, repeatScope, ancestors, depth) {
    if (flatNodeCount >= maxNodes) {
      if (!truncated) {
        truncated = true;
        violations.push({
          code: "MAX_NODES_EXCEEDED",
          elementKey: elementId,
          message: `Render tree reached MAX_RENDER_NODES (${maxNodes}).`,
        });
      }
      return null;
    }

    if (depth > maxDepth) {
      violations.push({
        code: "MAX_DEPTH_EXCEEDED",
        elementKey: elementId,
        message: `Element "${elementId}" exceeded MAX_SPEC_DEPTH (${maxDepth}).`,
      });
      return null;
    }

    if (!isPlainObject(element) || typeof element.type !== "string") {
      if (isStreaming && previousValidNodes.has(nodeKey)) {
        const cached = { ...previousValidNodes.get(nodeKey), staleFallback: true };
        nextValidNodes.set(nodeKey, cached);
        return cached;
      }
      violations.push({
        code: "INVALID_SPEC",
        elementKey: elementId,
        message: `Malformed element at "${elementId}".`,
      });
      return null;
    }

    // Security check: component whitelist
    if (
      catalog &&
      typeof catalog.hasComponent === "function" &&
      !catalog.hasComponent(element.type)
    ) {
      violations.push({
        code: "UNKNOWN_COMPONENT",
        elementKey: elementId,
        componentType: element.type,
        message: `Unknown component "${element.type}" blocked by catalog.`,
      });
      return null;
    }

    // Security check: forbidden props / unsafe URLs
    const rawProps = isPlainObject(element.props) ? element.props : {};
    const forbidden = findForbiddenPropViolation(rawProps, "", 0, maxDepth);
    if (forbidden) {
      violations.push({
        code: "FORBIDDEN_PROP",
        elementKey: elementId,
        componentType: element.type,
        message: forbidden,
      });
      return null;
    }

    // Resolve dynamic props
    let resolvedProps;
    try {
      resolvedProps = resolveDynamicValue(rawProps, state, { repeatScope, fnRegistry });
    } catch (err) {
      if (isStreaming && previousValidNodes.has(nodeKey)) {
        const cached = { ...previousValidNodes.get(nodeKey), staleFallback: true };
        nextValidNodes.set(nodeKey, cached);
        return cached;
      }
      violations.push({
        code: "INVALID_PROPS",
        elementKey: elementId,
        componentType: element.type,
        message: err instanceof Error ? err.message : String(err),
      });
      return null;
    }

    // Re-check resolved URLs for dynamically computed unsafe URLs (e.g., via $state or $template)
    const resolvedForbidden = findForbiddenPropViolation(resolvedProps, "", 0, maxDepth);
    if (resolvedForbidden) {
      violations.push({
        code: "FORBIDDEN_PROP",
        elementKey: elementId,
        componentType: element.type,
        message: resolvedForbidden,
      });
      return null;
    }

    flatNodeCount += 1;
    componentCounts[element.type] = (componentCounts[element.type] || 0) + 1;

    const binds = extractBindMap(rawProps, repeatScope);
    const localUi = isPlainObject(uiState[nodeKey]) ? uiState[nodeKey] : {};

    // Field error resolution (from Form validation gate or explicit prop)
    const primaryBind = binds.value || binds.checked || binds.open || null;
    const validationError =
      formErrors[nodeKey] || (primaryBind ? formErrors[primaryBind] : null) || null;
    if (validationError && !resolvedProps.error) {
      resolvedProps = { ...resolvedProps, error: validationError };
    }

    // Compile children
    const compiledChildren = [];
    const nextAncestors = new Set(ancestors);
    nextAncestors.add(elementId);

    if (Array.isArray(element.children)) {
      for (const childId of element.children) {
        if (nextAncestors.has(childId)) {
          violations.push({
            code: "CYCLE_DETECTED",
            elementKey: childId,
            message: `Cycle detected referencing "${childId}" inside "${elementId}".`,
          });
          continue;
        }
        if (!Object.prototype.hasOwnProperty.call(spec.elements, childId)) {
          if (!isStreaming) {
            violations.push({
              code: "MISSING_ELEMENT",
              elementKey: elementId,
              message: `[${elementId}] references missing child "${childId}".`,
            });
          }
          continue;
        }
        const childNodes = compileNodeList(childId, repeatScope, nextAncestors, depth + 1);
        for (const cn of childNodes) compiledChildren.push(cn);
      }
    }

    // Catalog prop normalization & special component routing (Tabs slots, Charts, VirtualDataGrid, AI)
    const normalizedProps =
      catalog && typeof catalog.normalizeComponentProps === "function"
        ? catalog.normalizeComponentProps(element.type, resolvedProps, {
            nodeKey,
            elementId,
            binds,
            localUi,
            children: compiledChildren,
            isStreaming,
          })
        : resolvedProps;

    // Tabs declarative slot routing: filter rendered children to active tab slot (or unslotted fallback)
    let activeChildren = compiledChildren;
    if (element.type === "Tabs") {
      const activeTab = normalizedProps.activeValue;
      const hasSlotted = compiledChildren.some(
        (c) => typeof c.slot === "string" && c.slot.length > 0
      );
      if (hasSlotted) {
        activeChildren = compiledChildren.filter((c) => !c.slot || c.slot === activeTab);
      }
    }

    const compiled = stripUndefinedForMiniProgram({
      id: elementId,
      nodeKey,
      type: element.type,
      slot: typeof element.slot === "string" ? element.slot : "",
      props: normalizedProps,
      binds,
      on: freezeEventBindings(element.on, repeatScope),
      hasValidate: isPlainObject(element.validate),
      repeatScope: repeatScope
        ? {
            index: repeatScope.index,
            statePath: repeatScope.statePath,
            itemPointer: repeatScope.itemPointer,
          }
        : null,
      isChartCanvas: CHART_CANVAS_TYPES.has(element.type),
      staleFallback: false,
      children: activeChildren,
    });

    nextValidNodes.set(nodeKey, compiled);
    return compiled;
  }

  function compileNodeList(elementId, parentRepeatScope, ancestors, depth) {
    if (!Object.prototype.hasOwnProperty.call(spec.elements, elementId)) {
      return [];
    }
    const element = spec.elements[elementId];
    if (!isPlainObject(element)) return [];

    // Check repeat expansion first (with visibility checked per item if repeat references $item/$index,
    // or on the container before repeat if no item ref)
    if (isPlainObject(element.repeat) && typeof element.repeat.statePath === "string") {
      let items;
      try {
        items = getByPointer(state, element.repeat.statePath);
      } catch (err) {
        violations.push({
          code: "FORBIDDEN_PROP",
          elementKey: elementId,
          message: err instanceof Error ? err.message : String(err),
        });
        return [];
      }
      if (!Array.isArray(items)) return [];

      const out = [];
      for (let i = 0; i < items.length; i += 1) {
        if (flatNodeCount >= maxNodes) {
          if (!truncated) {
            truncated = true;
            violations.push({
              code: "MAX_NODES_EXCEEDED",
              elementKey: elementId,
              message: `Repeat expansion reached MAX_RENDER_NODES (${maxNodes}).`,
            });
          }
          break;
        }
        const item = items[i];
        const itemScope = {
          item,
          index: i,
          statePath: element.repeat.statePath,
          itemPointer: `${element.repeat.statePath}/${i}`,
        };
        if (!evaluateVisibility(element.visible, state, { repeatScope: itemScope, fnRegistry })) {
          continue;
        }
        const stableKeyPart =
          typeof element.repeat.key === "string" &&
          isPlainObject(item) &&
          !FORBIDDEN_OBJECT_KEYS.has(element.repeat.key) &&
          Object.prototype.hasOwnProperty.call(item, element.repeat.key) &&
          item[element.repeat.key] !== undefined &&
          item[element.repeat.key] !== null
            ? String(item[element.repeat.key])
            : String(i);
        const nodeKey = `${elementId}__r_${stableKeyPart}_${i}`;
        const compiled = compileElementInstance(
          elementId,
          nodeKey,
          element,
          itemScope,
          ancestors,
          depth
        );
        if (compiled) out.push(compiled);
      }
      return out;
    }

    if (
      !evaluateVisibility(element.visible, state, { repeatScope: parentRepeatScope, fnRegistry })
    ) {
      return [];
    }

    const nodeKey = parentRepeatScope ? `${elementId}__in_${parentRepeatScope.index}` : elementId;
    const single = compileElementInstance(
      elementId,
      nodeKey,
      element,
      parentRepeatScope,
      ancestors,
      depth
    );
    return single ? [single] : [];
  }

  const rootNodes = compileNodeList(spec.root, null, new Set(), 0);
  const tree = rootNodes[0] || null;

  const durationMs = Date.now() - startedAt;
  if (eventBus) {
    eventBus.emit("render:complete", {
      durationMs,
      flatNodeCount,
      componentCounts,
      violationCount: violations.length,
    });
    for (const v of violations) {
      eventBus.emit("validation:error", v);
    }
  }

  return {
    ok: violations.length === 0,
    tree,
    flatNodeCount,
    componentCounts,
    violations,
    truncated,
    state,
    validNodesCache: nextValidNodes,
  };
}

/* ==========================================================================
 * Minimal WeChat MiniProgram `setData` Diff Engine
 * ========================================================================== */

function diffRenderTreeForSetData(prevValue, nextValue, path = "renderTree", out = {}, depth = 0) {
  if (deepEqual(prevValue, nextValue)) return out;
  if (
    depth > MAX_SPEC_DEPTH ||
    prevValue === null ||
    prevValue === undefined ||
    nextValue === null ||
    nextValue === undefined ||
    typeof prevValue !== typeof nextValue
  ) {
    out[path] = nextValue;
    return out;
  }

  if (Array.isArray(prevValue) && Array.isArray(nextValue)) {
    if (prevValue.length !== nextValue.length) {
      out[path] = nextValue;
      return out;
    }
    for (let i = 0; i < nextValue.length; i += 1) {
      diffRenderTreeForSetData(prevValue[i], nextValue[i], `${path}[${i}]`, out, depth + 1);
    }
    return out;
  }

  if (isPlainObject(prevValue) && isPlainObject(nextValue)) {
    // If node identity changed, replace entire node cleanly
    if (prevValue.nodeKey !== nextValue.nodeKey || prevValue.type !== nextValue.type) {
      out[path] = nextValue;
      return out;
    }
    const prevKeys = Object.keys(prevValue);
    const nextKeys = Object.keys(nextValue);
    // If any key was removed, MiniProgram setData cannot delete object keys cleanly via dot-path -> replace parent
    for (const pk of prevKeys) {
      if (!Object.prototype.hasOwnProperty.call(nextValue, pk)) {
        out[path] = nextValue;
        return out;
      }
    }
    for (const nk of nextKeys) {
      if (FORBIDDEN_OBJECT_KEYS.has(nk)) continue;
      // Keys with dots or brackets cannot use dot notation safely -> replace parent
      if (nk.includes(".") || nk.includes("[") || nk.includes("]")) {
        out[path] = nextValue;
        return out;
      }
      diffRenderTreeForSetData(prevValue[nk], nextValue[nk], `${path}.${nk}`, out, depth + 1);
    }
    return out;
  }

  out[path] = nextValue;
  return out;
}

/* ==========================================================================
 * Stateful MiniProgram GenUI Runtime Controller
 * ========================================================================== */

function deepMergeState(base, override, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) return { ...base };
  const out = {};
  if (isPlainObject(base)) {
    for (const k of Object.keys(base)) {
      if (FORBIDDEN_OBJECT_KEYS.has(k)) continue;
      out[k] = sanitizePlainValue(base[k], depth + 1);
    }
  }
  if (isPlainObject(override)) {
    for (const k of Object.keys(override)) {
      if (FORBIDDEN_OBJECT_KEYS.has(k)) continue;
      const val = override[k];
      if (isPlainObject(out[k]) && isPlainObject(val)) {
        out[k] = deepMergeState(out[k], val, depth + 1);
      } else {
        out[k] = sanitizePlainValue(val, depth + 1);
      }
    }
  }
  return out;
}

function createMiniProgramGenUIRuntime(options = {}) {
  const catalog = options.catalog || null;
  const eventBus = options.eventBus || createToneEventBus();
  const customFunctions = options.customFunctions || {};
  const fnRegistry = createFunctionRegistry(customFunctions);
  const actionHandlers = isPlainObject(options.actionHandlers) ? { ...options.actionHandlers } : {};
  let onApprovalRequired =
    typeof options.onApprovalRequired === "function" ? options.onApprovalRequired : null;
  let allowDestructiveWithoutApproval = options.allowDestructiveWithoutApproval === true;
  let onStateChange = typeof options.onStateChange === "function" ? options.onStateChange : null;

  let spec = isPlainObject(options.spec) ? sanitizePlainValue(options.spec) : createEmptySpec();
  let initialStateSnapshot = deepMergeState(spec.state || {}, options.state || {});
  let state = deepMergeState({}, initialStateSnapshot);
  let isStreaming = options.isStreaming === true;
  let formErrors = {};
  let uiState = {};
  let lastRenderTree = null;
  let validNodesCache = new Map();

  const streamParser = createToneStreamParser({
    mode: options.streamMode || "auto",
    initialSpec: spec,
    eventBus,
    onSpec: (nextSpec) => {
      spec = nextSpec;
      if (isPlainObject(nextSpec.state)) {
        state = deepMergeState(nextSpec.state, state);
      }
    },
  });

  function compile() {
    const result = compileRenderTree(spec, {
      state,
      catalog,
      isStreaming,
      formErrors,
      uiState,
      customFunctions,
      previousValidNodes: validNodesCache,
      eventBus,
    });
    validNodesCache = result.validNodesCache;
    const setDataDiff = diffRenderTreeForSetData(lastRenderTree, result.tree, "renderTree");
    lastRenderTree = result.tree;
    if (eventBus) {
      eventBus.emit("render:diff", { keyCount: Object.keys(setDataDiff).length });
    }
    return {
      ...result,
      setDataDiff,
    };
  }

  function setSpec(nextSpec, opts = {}) {
    spec = isPlainObject(nextSpec) ? sanitizePlainValue(nextSpec) : createEmptySpec();
    if (opts.resetState !== false && isPlainObject(spec.state)) {
      initialStateSnapshot = deepMergeState(spec.state, opts.externalState || {});
      state = deepMergeState({}, initialStateSnapshot);
    }
    if (typeof opts.isStreaming === "boolean") {
      isStreaming = opts.isStreaming;
    }
    formErrors = {};
    return compile();
  }

  function applyPatches(patches) {
    spec = applySpecPatches(spec, patches);
    if (isPlainObject(spec.state)) {
      state = deepMergeState(state, spec.state);
    }
    return compile();
  }

  function pushChunk(chunk) {
    isStreaming = true;
    const snap = streamParser.push(chunk);
    spec = snap.spec;
    if (isPlainObject(spec.state)) {
      state = deepMergeState(spec.state, state);
    }
    const compiled = compile();
    return { ...compiled, stream: snap };
  }

  function finishStream() {
    const snap = streamParser.finish();
    isStreaming = false;
    spec = snap.spec;
    const compiled = compile();
    return { ...compiled, stream: snap };
  }

  function getState(pointer) {
    if (!pointer || pointer === "") return state;
    return getByPointer(state, pointer);
  }

  function collectWatchers() {
    const watchers = [];
    const visited = new Set();
    const walk = (id) => {
      if (visited.has(id) || !Object.prototype.hasOwnProperty.call(spec.elements, id)) return;
      visited.add(id);
      const el = spec.elements[id];
      if (!el || !evaluateVisibility(el.visible, state, { fnRegistry })) return;
      if (isPlainObject(el.watch)) {
        for (const [watchPath, trigger] of Object.entries(el.watch)) {
          watchers.push({
            elementKey: id,
            watchPath,
            bindings: normalizeActionTrigger(trigger),
          });
        }
      }
      if (Array.isArray(el.children)) {
        for (const c of el.children) walk(c);
      }
    };
    if (spec.root) walk(spec.root);
    return watchers;
  }

  async function setState(statePath, value, cascadeDepth = 0) {
    const previousValue = getByPointer(state, statePath);
    if (deepEqual(previousValue, value)) {
      return { changed: false, state, changes: [] };
    }
    state = setByPointer(state, statePath, value);
    // Clear field validation error on edit
    if (Object.prototype.hasOwnProperty.call(formErrors, statePath)) {
      const nextErrs = { ...formErrors };
      delete nextErrs[statePath];
      formErrors = nextErrs;
    }
    const changes = [{ path: statePath, previousValue, value }];
    eventBus.emit("state:change", { path: statePath, previousValue, value });
    if (onStateChange) onStateChange(state, changes);

    if (cascadeDepth < MAX_WATCH_CASCADE_DEPTH) {
      const watchers = collectWatchers();
      for (const w of watchers) {
        if (w.watchPath === statePath || statePath.startsWith(`${w.watchPath}/`)) {
          for (const binding of w.bindings) {
            await dispatchAction(binding, {
              eventPayload: { path: statePath, value, previousValue },
              elementKey: w.elementKey,
              eventName: `watch:${w.watchPath}`,
              cascadeDepth: cascadeDepth + 1,
            });
          }
        }
      }
    }

    return { changed: true, state, changes };
  }

  function setLocalUiState(nodeKey, patch) {
    const prev = isPlainObject(uiState[nodeKey]) ? uiState[nodeKey] : {};
    uiState = { ...uiState, [nodeKey]: { ...prev, ...sanitizePlainValue(patch) } };
    return compile();
  }

  function validateForm(formElementId) {
    const result = validateFormFields(spec, state, { formElementId, fnRegistry });
    formErrors = result.errors;
    if (!result.valid) {
      eventBus.emit("form:validation_failed", {
        formElementId: formElementId || spec.root,
        errors: result.errorList,
      });
    }
    return result;
  }

  async function dispatchAction(binding, context = {}) {
    if (!isPlainObject(binding) || typeof binding.action !== "string") {
      return { ok: false, code: "INVALID_ACTION", message: "Invalid action binding." };
    }
    const actionName = binding.action;
    const cascadeDepth = typeof context.cascadeDepth === "number" ? context.cascadeDepth : 0;

    if (catalog && typeof catalog.hasAction === "function" && !catalog.hasAction(actionName)) {
      const err = {
        ok: false,
        code: "UNKNOWN_ACTION",
        action: actionName,
        message: `Action "${actionName}" is not declared in catalog.`,
      };
      eventBus.emit("action:error", err);
      return err;
    }

    // Form submit validation gate
    if (actionName === "submitForm" || context.validateFormId) {
      const formCheck = validateForm(context.validateFormId || null);
      if (!formCheck.valid) {
        const compiled = compile();
        return {
          ok: false,
          code: "FORM_VALIDATION_FAILED",
          action: actionName,
          errors: formCheck.errorList,
          compiled,
        };
      }
    }

    const repeatScope = binding.repeatScope || context.repeatScope || null;
    const rawParams = isPlainObject(binding.params) ? binding.params : {};
    const forbidden = findForbiddenPropViolation(rawParams);
    if (forbidden) {
      const err = { ok: false, code: "FORBIDDEN_PROP", action: actionName, message: forbidden };
      eventBus.emit("action:error", err);
      return err;
    }

    const resolvedParams = resolveDynamicValue(rawParams, state, {
      eventPayload: context.eventPayload,
      repeatScope,
      fnRegistry,
    });

    const resolvedForbidden = findForbiddenPropViolation(resolvedParams);
    if (resolvedForbidden) {
      const err = {
        ok: false,
        code: "FORBIDDEN_PROP",
        action: actionName,
        message: resolvedForbidden,
      };
      eventBus.emit("action:error", err);
      return err;
    }

    const risk =
      (catalog && typeof catalog.getActionRisk === "function"
        ? catalog.getActionRisk(actionName)
        : undefined) || (actionName === "deleteResource" ? "destructive" : "write");

    const description =
      (catalog &&
        catalog.actions &&
        catalog.actions[actionName] &&
        catalog.actions[actionName].description) ||
      `Execute action "${actionName}"`;

    eventBus.emit("action:dispatch", {
      action: actionName,
      risk,
      params: resolvedParams,
      elementKey: context.elementKey,
      eventName: context.eventName,
    });

    // Fail-closed human approval gate for destructive actions
    const approval = await evaluateApprovalGate({
      action: actionName,
      risk,
      params: resolvedParams,
      description,
      elementKey: context.elementKey,
      eventName: context.eventName,
      state,
      onApprovalRequired,
      allowDestructiveWithoutApproval,
      eventBus,
    });

    if (!approval.ok) {
      return {
        ...approval,
        action: actionName,
        params: resolvedParams,
      };
    }

    // Built-in state actions
    if (actionName === "setState" && typeof resolvedParams.statePath === "string") {
      await setState(resolvedParams.statePath, resolvedParams.value, cascadeDepth);
    } else if (actionName === "toggleState" && typeof resolvedParams.statePath === "string") {
      const curr = getByPointer(state, resolvedParams.statePath);
      await setState(resolvedParams.statePath, !curr, cascadeDepth);
    } else if (actionName === "resetState") {
      if (typeof resolvedParams.statePath === "string") {
        const fallback =
          resolvedParams.value !== undefined
            ? resolvedParams.value
            : getByPointer(initialStateSnapshot, resolvedParams.statePath);
        await setState(resolvedParams.statePath, fallback, cascadeDepth);
      } else {
        state = deepMergeState({}, initialStateSnapshot);
        formErrors = {};
        if (onStateChange) onStateChange(state, [{ path: "", previousValue: null, value: state }]);
      }
    } else if (actionName === "openOverlay" && typeof resolvedParams.statePath === "string") {
      await setState(resolvedParams.statePath, true, cascadeDepth);
    } else if (actionName === "closeOverlay" && typeof resolvedParams.statePath === "string") {
      await setState(resolvedParams.statePath, false, cascadeDepth);
    }

    // Custom host handler
    let handlerResult;
    if (typeof actionHandlers[actionName] === "function") {
      handlerResult = await actionHandlers[actionName](resolvedParams, {
        state,
        getState,
        setState: (p, v) => setState(p, v, cascadeDepth + 1),
        dispatch: (nextBinding, payload) =>
          dispatchAction(nextBinding, {
            eventPayload: payload,
            cascadeDepth: cascadeDepth + 1,
          }),
      });
    }

    eventBus.emit("action:complete", {
      action: actionName,
      risk,
      params: resolvedParams,
    });

    return {
      ok: true,
      action: actionName,
      risk,
      params: resolvedParams,
      result: handlerResult,
      state,
    };
  }

  return {
    getSpec: () => spec,
    getState,
    setSpec,
    applyPatches,
    pushChunk,
    finishStream,
    setState,
    setLocalUiState,
    validateForm,
    dispatchAction,
    compile,
    setApprovalHandler: (fn) => {
      onApprovalRequired = typeof fn === "function" ? fn : null;
    },
    setAllowDestructiveWithoutApproval: (val) => {
      allowDestructiveWithoutApproval = val === true;
    },
    setStateChangeHandler: (fn) => {
      onStateChange = typeof fn === "function" ? fn : null;
    },
    registerActionHandler: (name, fn) => {
      if (!FORBIDDEN_OBJECT_KEYS.has(name) && typeof fn === "function") {
        actionHandlers[name] = fn;
      }
    },
    eventBus,
    getMetrics: () => eventBus.getMetrics(),
  };
}

module.exports = {
  MAX_SPEC_DEPTH,
  MAX_RENDER_NODES,
  MAX_WATCH_CASCADE_DEPTH,
  MAX_ARRAY_INDEX,
  FORBIDDEN_OBJECT_KEYS,
  FORBIDDEN_PROP_KEYS,
  BUILTIN_FUNCTIONS: BUILTIN_FUNCTIONS_MAP,
  BUILTIN_FUNCTION_NAMES,
  CHART_CANVAS_TYPES,
  isForbiddenObjectKey,
  isPlainObject,
  sanitizePlainValue,
  isSafeCatalogUrl,
  findForbiddenPropViolation,
  escapePointerSegment,
  unescapePointerSegment,
  parseJsonPointer,
  getByPointer,
  setByPointer,
  removeByPointer,
  deepEqual,
  applySpecPatch,
  applySpecPatches,
  parseSpecPatchLines,
  createToneStreamParser,
  parseToneMixedContent,
  createFunctionRegistry,
  isStateRef,
  isBindStateRef,
  isEventRef,
  isTemplateRef,
  isCondExpr,
  isItemRef,
  isIndexRef,
  isFnExpr,
  isDynamicExpression,
  evaluateVisibility,
  evaluateFnExpr,
  resolveDynamicValue,
  isValidEmailAddress,
  validateFieldValue,
  validateFormFields,
  normalizeActionTrigger,
  createToneEventBus,
  evaluateApprovalGate,
  validateSpecGraph,
  compileRenderTree,
  diffRenderTreeForSetData,
  createMiniProgramGenUIRuntime,
};
