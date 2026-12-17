/**
 * Pure RFC 6901 JSON Pointer engine, RFC 6902 immutable patch engine,
 * declarative visibility evaluator, and dynamic expression resolver
 * (`$state`, `$bindState`, `$event`, `$template`, `$cond`, `$item`, `$index`, `$fn`).
 */

import { defaultToneFunctionRegistry, type ToneFunctionRegistry } from "./functions.ts";
import {
  FORBIDDEN_OBJECT_KEYS,
  MAX_ARRAY_INDEX,
  MAX_SPEC_DEPTH,
  type ActionBinding,
  type ActionTrigger,
  type BindStateRef,
  type CondExpr,
  type EventRef,
  type FnExpr,
  type FnVisibilityRule,
  type IndexRef,
  type ItemRef,
  type ItemVisibilityRule,
  type RepeatItemScope,
  type StateRef,
  type StateVisibilityRule,
  type TemplateRef,
  type ToneSpec,
  type ToneSpecPatch,
  type VisibilityCondition,
} from "./types.ts";

export interface DynamicEvaluationOptions {
  readonly eventPayload?: Record<string, unknown>;
  readonly repeat?: RepeatItemScope;
  readonly functions?: ToneFunctionRegistry;
  readonly depth?: number;
}

export function isForbiddenObjectKey(key: string): boolean {
  return FORBIDDEN_OBJECT_KEYS.has(key);
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value) as unknown;
  return proto === Object.prototype || proto === null;
}

/**
 * Recursively strips prototype-pollution keys (`__proto__`, `constructor`, `prototype`)
 * and caps nesting depth when cloning untrusted JSON values (e.g. `spec.state`, JSON patches).
 */
export function sanitizePlainValue(
  value: unknown,
  depth = 0,
  maxDepth: number = MAX_SPEC_DEPTH
): unknown {
  if (depth > maxDepth) {
    throw new Error(`Maximum JSON nesting depth exceeded (limit: ${maxDepth}).`);
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizePlainValue(item, depth + 1, maxDepth));
  }
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_OBJECT_KEYS.has(key)) continue;
      out[key] = sanitizePlainValue(value[key], depth + 1, maxDepth);
    }
    return out;
  }
  return value;
}

export function isStateRef(value: unknown): value is StateRef {
  return (
    isPlainObject(value) &&
    Object.keys(value).length === 1 &&
    typeof value.$state === "string" &&
    value.$state.startsWith("/")
  );
}

export function isBindStateRef(value: unknown): value is BindStateRef {
  return (
    isPlainObject(value) &&
    Object.keys(value).length === 1 &&
    typeof value.$bindState === "string" &&
    value.$bindState.startsWith("/")
  );
}

export function isEventRef(value: unknown): value is EventRef {
  return (
    isPlainObject(value) &&
    Object.keys(value).length === 1 &&
    typeof value.$event === "string" &&
    value.$event.startsWith("/")
  );
}

export function isTemplateRef(value: unknown): value is TemplateRef {
  return (
    isPlainObject(value) && Object.keys(value).length === 1 && typeof value.$template === "string"
  );
}

export function isItemRef(value: unknown): value is ItemRef {
  return (
    isPlainObject(value) &&
    Object.keys(value).length === 1 &&
    typeof value.$item === "string" &&
    (value.$item === "" || value.$item.startsWith("/"))
  );
}

export function isIndexRef(value: unknown): value is IndexRef {
  return isPlainObject(value) && Object.keys(value).length === 1 && value.$index === true;
}

export function isFnExpr(value: unknown): value is FnExpr {
  if (
    !isPlainObject(value) ||
    typeof value.$fn !== "string" ||
    value.$fn.length === 0 ||
    !Array.isArray(value.args)
  ) {
    return false;
  }
  const keys = Object.keys(value);
  return keys.length === 2 && keys.every((key) => key === "$fn" || key === "args");
}

export function isCondExpr(value: unknown): value is CondExpr {
  if (!isPlainObject(value) || !("$cond" in value) || !("$then" in value)) {
    return false;
  }
  const keys = Object.keys(value);
  return keys.every((key) => key === "$cond" || key === "$then" || key === "$else");
}

export function isDynamicExpression(value: unknown): boolean {
  return (
    isStateRef(value) ||
    isBindStateRef(value) ||
    isEventRef(value) ||
    isTemplateRef(value) ||
    isItemRef(value) ||
    isIndexRef(value) ||
    isFnExpr(value) ||
    isCondExpr(value)
  );
}

export function escapePointerSegment(segment: string): string {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}

function unescapePointerSegment(segment: string): string {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}

const STRICT_ARRAY_INDEX_RE = /^(?:0|[1-9]\d*)$/;

export function parseStrictArrayIndex(segment: string): number {
  if (!STRICT_ARRAY_INDEX_RE.test(segment)) {
    return -1;
  }
  const idx = Number(segment);
  if (!Number.isSafeInteger(idx) || idx < 0 || idx > MAX_ARRAY_INDEX) {
    return -1;
  }
  return idx;
}

/**
 * Parses an RFC 6901 JSON Pointer (e.g. `"/form/user/name"`) into unescaped path segments.
 * Rejects prototype-pollution segments (`__proto__`, `constructor`, `prototype`)
 * and excessive nesting depth (`> MAX_SPEC_DEPTH`).
 */
export function parseJsonPointer(pointer: string): string[] {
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

export function getByPointer(root: unknown, pointer: string): unknown {
  const segments = parseJsonPointer(pointer);
  let current: unknown = root;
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
    const record = current as Record<string, unknown>;
    if (!Object.hasOwn(record, segment)) {
      return undefined;
    }
    current = record[segment];
  }
  return current;
}

function setAtSegments(
  current: unknown,
  segments: readonly string[],
  index: number,
  value: unknown
): unknown {
  if (index >= segments.length) {
    return value;
  }
  const segment = segments[index]!;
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

  const base: Record<string, unknown> = isPlainObject(current) ? { ...current } : {};
  base[segment] = setAtSegments(base[segment], segments, index + 1, value);
  return base;
}

/**
 * Immutably sets a value in a state object using an RFC 6901 JSON Pointer.
 */
export function setByPointer<T extends Record<string, unknown>>(
  root: T,
  pointer: string,
  value: unknown
): T {
  const segments = parseJsonPointer(pointer);
  const safeValue = sanitizePlainValue(value);
  if (segments.length === 0) {
    if (!isPlainObject(safeValue)) {
      throw new Error("Root state replacement must be a plain object.");
    }
    return { ...safeValue } as T;
  }
  return setAtSegments(root, segments, 0, safeValue) as T;
}

function removeAtSegments(current: unknown, segments: readonly string[], index: number): unknown {
  if (current === null || current === undefined || typeof current !== "object") {
    throw new Error(`Cannot remove segment "${segments[index]}" from non-container value.`);
  }
  const segment = segments[index]!;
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

  const record = current as Record<string, unknown>;
  if (!Object.hasOwn(record, segment)) {
    throw new Error(`Property "${segment}" does not exist for remove.`);
  }
  const nextObj: Record<string, unknown> = { ...record };
  if (isLast) {
    delete nextObj[segment];
    return nextObj;
  }
  nextObj[segment] = removeAtSegments(nextObj[segment], segments, index + 1);
  return nextObj;
}

export function removeByPointer<T extends Record<string, unknown>>(root: T, pointer: string): T {
  const segments = parseJsonPointer(pointer);
  if (segments.length === 0) {
    throw new Error("Cannot remove the root document.");
  }
  return removeAtSegments(root, segments, 0) as T;
}

export function deepEqual(
  a: unknown,
  b: unknown,
  depth = 0,
  seen: WeakMap<object, WeakSet<object>> = new WeakMap()
): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (depth > MAX_SPEC_DEPTH) return false;

  if (typeof a === "object" && typeof b === "object") {
    let compared = seen.get(a);
    if (compared?.has(b)) return true;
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
      if (!Object.hasOwn(b, key)) return false;
      if (!deepEqual(a[key], b[key], depth + 1, seen)) return false;
    }
    return true;
  }
  return false;
}

function resolveComparisonOperand(
  operand: unknown,
  state: Record<string, unknown>,
  options: DynamicEvaluationOptions,
  depth: number
): unknown {
  if (isStateRef(operand)) {
    return getByPointer(state, operand.$state);
  }
  if (isItemRef(operand)) {
    if (!options.repeat) return undefined;
    return operand.$item === ""
      ? options.repeat.item
      : getByPointer(options.repeat.item, operand.$item);
  }
  if (isIndexRef(operand)) {
    return options.repeat?.index;
  }
  if (isFnExpr(operand)) {
    return resolveDynamicValueWithContext(operand, state, { ...options, depth: depth + 1 });
  }
  return operand;
}

function isNumericComparable(left: unknown, right: unknown): left is number {
  return (
    typeof left === "number" &&
    typeof right === "number" &&
    Number.isFinite(left) &&
    Number.isFinite(right)
  );
}

function evaluateComparisonOperators(
  left: unknown,
  rule: {
    readonly not?: boolean;
    readonly eq?: unknown;
    readonly neq?: unknown;
    readonly gt?: unknown;
    readonly gte?: unknown;
    readonly lt?: unknown;
    readonly lte?: unknown;
  },
  state: Record<string, unknown>,
  options: DynamicEvaluationOptions,
  depth: number
): boolean {
  const hasOperator =
    "eq" in rule || "neq" in rule || "gt" in rule || "gte" in rule || "lt" in rule || "lte" in rule;

  let result: boolean;
  if (!hasOperator) {
    result = Boolean(left);
  } else {
    result = true;
    if ("eq" in rule) {
      const right = resolveComparisonOperand(rule.eq, state, options, depth);
      result = result && deepEqual(left, right);
    }
    if ("neq" in rule) {
      const right = resolveComparisonOperand(rule.neq, state, options, depth);
      result = result && !deepEqual(left, right);
    }
    if ("gt" in rule) {
      const right = resolveComparisonOperand(rule.gt, state, options, depth);
      result = result && isNumericComparable(left, right) && left > (right as number);
    }
    if ("gte" in rule) {
      const right = resolveComparisonOperand(rule.gte, state, options, depth);
      result = result && isNumericComparable(left, right) && left >= (right as number);
    }
    if ("lt" in rule) {
      const right = resolveComparisonOperand(rule.lt, state, options, depth);
      result = result && isNumericComparable(left, right) && left < (right as number);
    }
    if ("lte" in rule) {
      const right = resolveComparisonOperand(rule.lte, state, options, depth);
      result = result && isNumericComparable(left, right) && left <= (right as number);
    }
  }

  return rule.not === true ? !result : result;
}

/**
 * Evaluates a declarative `visible` condition against the active state tree
 * (and optional `$repeat` item scope / `$fn` function registry).
 */
export function evaluateVisibility(
  condition: VisibilityCondition | undefined,
  state: Record<string, unknown>,
  depthOrOptions: number | DynamicEvaluationOptions = 0
): boolean {
  const options: DynamicEvaluationOptions =
    typeof depthOrOptions === "number" ? { depth: depthOrOptions } : depthOrOptions;
  const depth = options.depth ?? 0;

  if (depth > MAX_SPEC_DEPTH) return false;
  if (condition === undefined) return true;
  if (typeof condition === "boolean") return condition;

  const nextOpts: DynamicEvaluationOptions = { ...options, depth: depth + 1 };

  if (Array.isArray(condition)) {
    return condition.every((item) => evaluateVisibility(item, state, nextOpts));
  }
  if (!isPlainObject(condition)) return false;

  if ("$and" in condition && Array.isArray(condition.$and)) {
    return (condition.$and as readonly VisibilityCondition[]).every((item) =>
      evaluateVisibility(item, state, nextOpts)
    );
  }
  if ("$or" in condition && Array.isArray(condition.$or)) {
    return (condition.$or as readonly VisibilityCondition[]).some((item) =>
      evaluateVisibility(item, state, nextOpts)
    );
  }
  if ("$not" in condition) {
    return !evaluateVisibility(condition.$not as VisibilityCondition, state, nextOpts);
  }

  if ("$state" in condition && typeof condition.$state === "string") {
    const rule = condition as unknown as StateVisibilityRule;
    const left = getByPointer(state, rule.$state);
    return evaluateComparisonOperators(left, rule, state, options, depth);
  }

  if ("$item" in condition && typeof condition.$item === "string") {
    const rule = condition as unknown as ItemVisibilityRule;
    const left = options.repeat
      ? rule.$item === ""
        ? options.repeat.item
        : getByPointer(options.repeat.item, rule.$item)
      : undefined;
    return evaluateComparisonOperators(left, rule, state, options, depth);
  }

  if (
    "$fn" in condition &&
    typeof condition.$fn === "string" &&
    "args" in condition &&
    Array.isArray(condition.args)
  ) {
    const rule = condition as unknown as FnVisibilityRule;
    const left = resolveDynamicValueWithContext(
      { $fn: rule.$fn, args: rule.args },
      state,
      nextOpts
    );
    return evaluateComparisonOperators(left, rule, state, options, depth);
  }

  return false;
}

const TEMPLATE_INTERPOLATION_RE = /\$\{(\/[^}]+|\$item(?:\/[^}]+)?|\$index)\}/g;

function interpolateTemplate(
  template: string,
  state: Record<string, unknown>,
  repeat?: RepeatItemScope
): string {
  return template.replace(TEMPLATE_INTERPOLATION_RE, (_match, token: string) => {
    let resolved: unknown;
    if (token === "$index") {
      resolved = repeat?.index;
    } else if (token.startsWith("$item")) {
      const subPointer = token.slice("$item".length);
      resolved = repeat
        ? subPointer === ""
          ? repeat.item
          : getByPointer(repeat.item, subPointer)
        : undefined;
    } else {
      resolved = getByPointer(state, token);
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

/**
 * Context-aware dynamic value resolver supporting `$state`, `$bindState`, `$event`,
 * `$template`, `$item`, `$index`, `$fn`, and `$cond`.
 */
export function resolveDynamicValueWithContext(
  value: unknown,
  state: Record<string, unknown>,
  options: DynamicEvaluationOptions = {}
): unknown {
  const depth = options.depth ?? 0;
  if (depth > MAX_SPEC_DEPTH) {
    throw new Error(
      `Maximum dynamic expression nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}).`
    );
  }

  if (isStateRef(value)) {
    return getByPointer(state, value.$state);
  }
  if (isBindStateRef(value)) {
    return getByPointer(state, value.$bindState);
  }
  if (isEventRef(value)) {
    return options.eventPayload ? getByPointer(options.eventPayload, value.$event) : undefined;
  }
  if (isItemRef(value)) {
    if (!options.repeat) return undefined;
    return value.$item === ""
      ? options.repeat.item
      : getByPointer(options.repeat.item, value.$item);
  }
  if (isIndexRef(value)) {
    return options.repeat?.index;
  }
  if (isTemplateRef(value)) {
    return interpolateTemplate(value.$template, state, options.repeat);
  }

  const nextOpts: DynamicEvaluationOptions = { ...options, depth: depth + 1 };

  if (isFnExpr(value)) {
    const resolvedArgs = value.args.map((arg) =>
      resolveDynamicValueWithContext(arg, state, nextOpts)
    );
    const registry = options.functions ?? defaultToneFunctionRegistry;
    return registry.evaluate(value.$fn, resolvedArgs, {
      state,
      repeat: options.repeat,
    });
  }

  if (isCondExpr(value)) {
    const branch = evaluateVisibility(value.$cond, state, nextOpts) ? value.$then : value.$else;
    return resolveDynamicValueWithContext(branch, state, nextOpts);
  }

  if (Array.isArray(value)) {
    return value.map((item) => resolveDynamicValueWithContext(item, state, nextOpts));
  }

  if (isPlainObject(value)) {
    const resolved: Record<string, unknown> = {};
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_OBJECT_KEYS.has(key)) {
        throw new Error(`Forbidden object key "${key}" is blocked during dynamic resolution.`);
      }
      resolved[key] = resolveDynamicValueWithContext(value[key], state, nextOpts);
    }
    return resolved;
  }

  return value;
}

/**
 * Recursively resolves `$state`, `$bindState`, `$event`, `$template`, `$item`,
 * `$index`, `$fn`, and `$cond` expressions against live state and optional event payload.
 * Preserves 100% backward compatibility with the `(value, state, eventPayload?, depth?)` signature.
 */
export function resolveDynamicValue(
  value: unknown,
  state: Record<string, unknown>,
  eventPayload?: Record<string, unknown>,
  depth = 0,
  extra?: { readonly repeat?: RepeatItemScope; readonly functions?: ToneFunctionRegistry }
): unknown {
  return resolveDynamicValueWithContext(value, state, {
    eventPayload,
    depth,
    repeat: extra?.repeat,
    functions: extra?.functions,
  });
}

function addAtSegments(
  current: unknown,
  segments: readonly string[],
  index: number,
  value: unknown
): unknown {
  const segment = segments[index]!;
  const isLast = index === segments.length - 1;

  if (current === undefined && segment === "-" && isLast) {
    return [value];
  }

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
      nextArr.splice(idx, 0, value);
      return nextArr;
    }
    nextArr[idx] = addAtSegments(nextArr[idx], segments, index + 1, value);
    return nextArr;
  }

  const nextObj: Record<string, unknown> = isPlainObject(current) ? { ...current } : {};
  if (isLast) {
    nextObj[segment] = value;
    return nextObj;
  }
  nextObj[segment] = addAtSegments(nextObj[segment], segments, index + 1, value);
  return nextObj;
}

export function replaceAtSegments(
  current: unknown,
  segments: readonly string[],
  index: number,
  value: unknown
): unknown {
  if (current === null || current === undefined || typeof current !== "object") {
    throw new Error(`Cannot replace segment "${segments[index]}" on non-container value.`);
  }
  const segment = segments[index]!;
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

  const record = current as Record<string, unknown>;
  if (!Object.hasOwn(record, segment)) {
    throw new Error(`Target property "${segment}" does not exist for replace.`);
  }
  const nextObj: Record<string, unknown> = { ...record };
  nextObj[segment] = isLast
    ? value
    : replaceAtSegments(nextObj[segment], segments, index + 1, value);
  return nextObj;
}

function assertValidSpecTopLevel(candidate: unknown): ToneSpec {
  if (!isPlainObject(candidate)) {
    throw new Error("ToneSpec document must be a plain object.");
  }
  if (typeof candidate.root !== "string") {
    throw new Error("ToneSpec document must preserve a string `root` field.");
  }
  if (!isPlainObject(candidate.elements)) {
    throw new Error("ToneSpec document must preserve a plain object `elements` map.");
  }
  return candidate as unknown as ToneSpec;
}

/**
 * Applies a single RFC 6902-style JSON Patch (`add`, `replace`, `remove`) immutably
 * to a `ToneSpec` so streamed LLM UI patches update mounted trees incrementally.
 */
export function applySpecPatch(spec: ToneSpec, patch: ToneSpecPatch): ToneSpec {
  const segments = parseJsonPointer(patch.path);
  if (segments.length === 0) {
    if (patch.op === "remove") {
      throw new Error("Cannot remove the root spec document.");
    }
    if (!isPlainObject(patch.value)) {
      throw new Error("Root spec patch value must be an object.");
    }
    return assertValidSpecTopLevel(sanitizePlainValue(patch.value));
  }

  if (patch.op === "add") {
    const safeValue = sanitizePlainValue(patch.value);
    return assertValidSpecTopLevel(addAtSegments(spec, segments, 0, safeValue));
  }
  if (patch.op === "replace") {
    const safeValue = sanitizePlainValue(patch.value);
    return assertValidSpecTopLevel(replaceAtSegments(spec, segments, 0, safeValue));
  }
  if (patch.op === "remove") {
    return assertValidSpecTopLevel(removeAtSegments(spec, segments, 0));
  }
  throw new Error(`Unsupported JSON Patch op: ${String((patch as { op?: unknown }).op)}`);
}

export function applySpecPatches(spec: ToneSpec, patches: readonly ToneSpecPatch[]): ToneSpec {
  let next = spec;
  for (const patch of patches) {
    next = applySpecPatch(next, patch);
  }
  return next;
}

export function isToneSpecPatch(value: unknown): value is ToneSpecPatch {
  if (!isPlainObject(value) || typeof value.path !== "string") {
    return false;
  }
  if (value.op === "remove") return true;
  if (value.op === "add" || value.op === "replace") {
    return "value" in value;
  }
  return false;
}

export function isToneSpecDocument(value: unknown): value is ToneSpec {
  return isPlainObject(value) && typeof value.root === "string" && isPlainObject(value.elements);
}

/**
 * Parses a newline-delimited JSON Patch stream (JSONL) produced by streaming LLMs.
 */
export function parseSpecPatchLines(jsonl: string): ToneSpecPatch[] {
  const patches: ToneSpecPatch[] = [];
  for (const rawLine of jsonl.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("//")) continue;
    const parsed = JSON.parse(line) as unknown;
    if (!isToneSpecPatch(parsed)) {
      throw new Error(`Invalid JSON Patch line: ${line}`);
    }
    patches.push(parsed);
  }
  return patches;
}

function isActionBindingArray(trigger: ActionTrigger): trigger is readonly ActionBinding[] {
  return Array.isArray(trigger);
}

export function normalizeActionTrigger(
  trigger: ActionTrigger | undefined
): readonly ActionBinding[] {
  if (!trigger) return [];
  return isActionBindingArray(trigger) ? trigger : [trigger];
}
