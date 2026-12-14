/**
 * Core flat JSON UI spec types, RFC 6901 JSON Pointer state utilities,
 * reactive expression / visibility evaluation, and RFC 6902 progressive patch engine.
 */

export interface StateRef {
  readonly $state: string;
}

export interface BindStateRef {
  readonly $bindState: string;
}

export interface EventRef {
  readonly $event: string;
}

export interface TemplateRef {
  readonly $template: string;
}

export interface CondExpr {
  readonly $cond: VisibilityCondition;
  readonly $then: unknown;
  readonly $else?: unknown;
}

export interface StateVisibilityRule {
  readonly $state: string;
  readonly not?: boolean;
  readonly eq?: unknown;
  readonly neq?: unknown;
  readonly gt?: number | StateRef;
  readonly gte?: number | StateRef;
  readonly lt?: number | StateRef;
  readonly lte?: number | StateRef;
}

export type VisibilityCondition =
  | boolean
  | StateVisibilityRule
  | { readonly $and: readonly VisibilityCondition[] }
  | { readonly $or: readonly VisibilityCondition[] }
  | { readonly $not: VisibilityCondition }
  | readonly VisibilityCondition[];

export interface ActionBinding {
  readonly action: string;
  readonly params?: Readonly<Record<string, unknown>>;
}

export type ActionTrigger = ActionBinding | readonly ActionBinding[];

export interface ToneSpecElement {
  readonly type: string;
  readonly props: Readonly<Record<string, unknown>>;
  readonly children?: readonly string[];
  readonly visible?: VisibilityCondition;
  readonly on?: Readonly<Record<string, ActionTrigger>>;
  readonly watch?: Readonly<Record<string, ActionTrigger>>;
}

export interface ToneSpec {
  readonly root: string;
  readonly elements: Readonly<Record<string, ToneSpecElement>>;
  readonly state?: Readonly<Record<string, unknown>>;
}

export type ToneSpecPatch =
  | { readonly op: "add"; readonly path: string; readonly value: unknown }
  | { readonly op: "replace"; readonly path: string; readonly value: unknown }
  | { readonly op: "remove"; readonly path: string };

export const MAX_SPEC_DEPTH = 32;
export const MAX_RENDER_NODES = 500;

const FORBIDDEN_POINTER_SEGMENTS = new Set(["__proto__", "constructor", "prototype"]);

export function isForbiddenObjectKey(key: string): boolean {
  return FORBIDDEN_POINTER_SEGMENTS.has(key);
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
      if (FORBIDDEN_POINTER_SEGMENTS.has(key)) continue;
      out[key] = sanitizePlainValue(value[key], depth + 1, maxDepth);
    }
    return out;
  }
  return value;
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value) as unknown;
  return proto === Object.prototype || proto === null;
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
    isCondExpr(value)
  );
}

export function escapePointerSegment(segment: string): string {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}

function unescapePointerSegment(segment: string): string {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}

/**
 * Parses an RFC 6901 JSON Pointer (e.g. `"/form/user/name"`) into unescaped path segments.
 * Rejects prototype-pollution segments (`__proto__`, `constructor`, `prototype`).
 */
export function parseJsonPointer(pointer: string): string[] {
  if (pointer === "") return [];
  if (!pointer.startsWith("/")) {
    throw new Error(`Invalid JSON Pointer "${pointer}": must start with "/".`);
  }
  const segments = pointer.slice(1).split("/").map(unescapePointerSegment);
  for (const segment of segments) {
    if (FORBIDDEN_POINTER_SEGMENTS.has(segment)) {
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
      const idx = Number(segment);
      if (!Number.isInteger(idx) || idx < 0 || idx >= current.length) {
        return undefined;
      }
      current = current[idx];
      continue;
    }
    const record = current as Record<string, unknown>;
    if (!Object.prototype.hasOwnProperty.call(record, segment)) {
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
      nextArr.push(value);
      return nextArr;
    }
    const idx = Number(segment);
    if (!Number.isInteger(idx) || idx < 0) {
      throw new Error(`Invalid array index "${segment}".`);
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
  if (segments.length === 0) {
    if (!isPlainObject(value)) {
      throw new Error("Root state replacement must be a plain object.");
    }
    return { ...value } as T;
  }
  return setAtSegments(root, segments, 0, value) as T;
}

function removeAtSegments(current: unknown, segments: readonly string[], index: number): unknown {
  if (current === null || current === undefined || typeof current !== "object") {
    throw new Error(`Cannot remove segment "${segments[index]}" from non-container value.`);
  }
  const segment = segments[index]!;
  const isLast = index === segments.length - 1;

  if (Array.isArray(current)) {
    const idx = Number(segment);
    if (!Number.isInteger(idx) || idx < 0 || idx >= current.length) {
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
  if (!Object.prototype.hasOwnProperty.call(record, segment)) {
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

export function deepEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const key of keysA) {
      if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
      if (!deepEqual(a[key], b[key])) return false;
    }
    return true;
  }
  return false;
}

function resolveComparisonOperand(operand: unknown, state: Record<string, unknown>): unknown {
  return isStateRef(operand) ? getByPointer(state, operand.$state) : operand;
}

function isNumericComparable(left: unknown, right: unknown): left is number {
  return (
    typeof left === "number" &&
    typeof right === "number" &&
    Number.isFinite(left) &&
    Number.isFinite(right)
  );
}

/**
 * Evaluates a declarative `visible` condition against the active state tree.
 * Supports `$state` truthiness, `not`, `eq`, `neq`, `gt`, `gte`, `lt`, `lte`,
 * state-to-state comparison (`{ $state: "/a", gt: { $state: "/b" } }`),
 * and compound `$and` / `$or` / `$not` / array conjunctions.
 */
export function evaluateVisibility(
  condition: VisibilityCondition | undefined,
  state: Record<string, unknown>,
  depth = 0
): boolean {
  if (depth > MAX_SPEC_DEPTH) return false;
  if (condition === undefined) return true;
  if (typeof condition === "boolean") return condition;
  if (Array.isArray(condition)) {
    return condition.every((item) => evaluateVisibility(item, state, depth + 1));
  }
  if (!isPlainObject(condition)) return false;

  if ("$and" in condition && Array.isArray(condition.$and)) {
    return (condition.$and as readonly VisibilityCondition[]).every((item) =>
      evaluateVisibility(item, state, depth + 1)
    );
  }
  if ("$or" in condition && Array.isArray(condition.$or)) {
    return (condition.$or as readonly VisibilityCondition[]).some((item) =>
      evaluateVisibility(item, state, depth + 1)
    );
  }
  if ("$not" in condition) {
    return !evaluateVisibility(condition.$not as VisibilityCondition, state, depth + 1);
  }

  if ("$state" in condition && typeof condition.$state === "string") {
    const rule = condition as unknown as StateVisibilityRule;
    const left = getByPointer(state, rule.$state);
    const hasOperator =
      "eq" in rule ||
      "neq" in rule ||
      "gt" in rule ||
      "gte" in rule ||
      "lt" in rule ||
      "lte" in rule;

    let result: boolean;
    if (!hasOperator) {
      result = Boolean(left);
    } else {
      result = true;
      if ("eq" in rule) {
        const right = resolveComparisonOperand(rule.eq, state);
        result = result && deepEqual(left, right);
      }
      if ("neq" in rule) {
        const right = resolveComparisonOperand(rule.neq, state);
        result = result && !deepEqual(left, right);
      }
      if ("gt" in rule) {
        const right = resolveComparisonOperand(rule.gt, state);
        result = result && isNumericComparable(left, right) && left > (right as number);
      }
      if ("gte" in rule) {
        const right = resolveComparisonOperand(rule.gte, state);
        result = result && isNumericComparable(left, right) && left >= (right as number);
      }
      if ("lt" in rule) {
        const right = resolveComparisonOperand(rule.lt, state);
        result = result && isNumericComparable(left, right) && left < (right as number);
      }
      if ("lte" in rule) {
        const right = resolveComparisonOperand(rule.lte, state);
        result = result && isNumericComparable(left, right) && left <= (right as number);
      }
    }

    return rule.not === true ? !result : result;
  }

  return false;
}

const TEMPLATE_INTERPOLATION_RE = /\$\{(\/[^}]+)\}/g;

function interpolateTemplate(template: string, state: Record<string, unknown>): string {
  return template.replace(TEMPLATE_INTERPOLATION_RE, (_match, pointer: string) => {
    const resolved = getByPointer(state, pointer);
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
 * Recursively resolves `$state`, `$bindState`, `$event`, `$template`, and `$cond`
 * expressions against live state and optional event payload.
 */
export function resolveDynamicValue(
  value: unknown,
  state: Record<string, unknown>,
  eventPayload?: Record<string, unknown>,
  depth = 0
): unknown {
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
    return eventPayload ? getByPointer(eventPayload, value.$event) : undefined;
  }
  if (isTemplateRef(value)) {
    return interpolateTemplate(value.$template, state);
  }
  if (isCondExpr(value)) {
    const branch = evaluateVisibility(value.$cond, state, depth + 1) ? value.$then : value.$else;
    return resolveDynamicValue(branch, state, eventPayload, depth + 1);
  }
  if (Array.isArray(value)) {
    return value.map((item) => resolveDynamicValue(item, state, eventPayload, depth + 1));
  }
  if (isPlainObject(value)) {
    const resolved: Record<string, unknown> = {};
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_POINTER_SEGMENTS.has(key)) {
        throw new Error(`Forbidden object key "${key}" is blocked during dynamic resolution.`);
      }
      resolved[key] = resolveDynamicValue(value[key], state, eventPayload, depth + 1);
    }
    return resolved;
  }
  return value;
}

function addAtSegments(
  current: unknown,
  segments: readonly string[],
  index: number,
  value: unknown
): unknown {
  const segment = segments[index]!;
  const isLast = index === segments.length - 1;

  if (Array.isArray(current)) {
    const nextArr = [...current];
    if (segment === "-") {
      if (!isLast) {
        throw new Error(`Array append token "-" must be the final segment.`);
      }
      nextArr.push(value);
      return nextArr;
    }
    const idx = Number(segment);
    if (!Number.isInteger(idx) || idx < 0 || idx > nextArr.length) {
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

function replaceAtSegments(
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
    const idx = Number(segment);
    if (!Number.isInteger(idx) || idx < 0 || idx >= current.length) {
      throw new Error(`Array index "${segment}" out of bounds for replace.`);
    }
    const nextArr = [...current];
    nextArr[idx] = isLast ? value : replaceAtSegments(nextArr[idx], segments, index + 1, value);
    return nextArr;
  }

  const record = current as Record<string, unknown>;
  if (!Object.prototype.hasOwnProperty.call(record, segment)) {
    throw new Error(`Target property "${segment}" does not exist for replace.`);
  }
  const nextObj: Record<string, unknown> = { ...record };
  nextObj[segment] = isLast
    ? value
    : replaceAtSegments(nextObj[segment], segments, index + 1, value);
  return nextObj;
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
    return sanitizePlainValue(patch.value) as ToneSpec;
  }

  if (patch.op === "add") {
    const safeValue = sanitizePlainValue(patch.value);
    return addAtSegments(spec, segments, 0, safeValue) as ToneSpec;
  }
  if (patch.op === "replace") {
    const safeValue = sanitizePlainValue(patch.value);
    return replaceAtSegments(spec, segments, 0, safeValue) as ToneSpec;
  }
  if (patch.op === "remove") {
    return removeAtSegments(spec, segments, 0) as ToneSpec;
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

/**
 * Parses a newline-delimited JSON Patch stream (JSONL) produced by streaming LLMs.
 */
export function parseSpecPatchLines(jsonl: string): ToneSpecPatch[] {
  const patches: ToneSpecPatch[] = [];
  for (const rawLine of jsonl.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("//")) continue;
    const parsed = JSON.parse(line) as unknown;
    if (
      !isPlainObject(parsed) ||
      typeof parsed.path !== "string" ||
      (parsed.op !== "add" && parsed.op !== "replace" && parsed.op !== "remove") ||
      ((parsed.op === "add" || parsed.op === "replace") && !("value" in parsed))
    ) {
      throw new Error(`Invalid JSON Patch line: ${line}`);
    }
    patches.push(parsed as unknown as ToneSpecPatch);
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
