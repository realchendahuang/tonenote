/**
 * Whitelisted pure computation and formatting function engine (`$fn`).
 *
 * Security invariants:
 * - Zero `eval`, zero `Function`, zero `new RegExp`.
 * - Every property lookup blocks `__proto__`, `constructor`, `prototype` and enforces `Object.hasOwn`.
 * - All array operations (`filter`, `sort`) are pure and never mutate input arrays.
 */

import {
  FORBIDDEN_OBJECT_KEYS,
  MAX_ARRAY_INDEX,
  type ToneFunctionContext,
  type ToneFunctionDefinition,
  type ToneFunctionImplementation,
  type ToneFunctionMap,
} from "./types.ts";

const STRICT_ARRAY_INDEX_RE = /^(?:0|[1-9]\d*)$/;

function parseStrictFieldArrayIndex(segment: string): number {
  if (!STRICT_ARRAY_INDEX_RE.test(segment)) return -1;
  const idx = Number(segment);
  if (!Number.isSafeInteger(idx) || idx < 0 || idx > MAX_ARRAY_INDEX) return -1;
  return idx;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value) as unknown;
  return proto === Object.prototype || proto === null;
}

function unescapeSegment(segment: string): string {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}

function assertSafeKey(key: string, context: string): void {
  if (FORBIDDEN_OBJECT_KEYS.has(key)) {
    throw new Error(`Forbidden property key "${key}" blocked in ${context}.`);
  }
}

/**
 * Safely reads a nested property from an object or array using either an
 * RFC 6901 JSON Pointer (`"/a/b"`) or dot-separated key path (`"a.b"`).
 * Strictly blocks `__proto__`, `constructor`, `prototype` and enforces `Object.hasOwn`.
 */
export function readSafeField(target: unknown, fieldPath: string): unknown {
  if (fieldPath === "") return target;

  const segments = fieldPath.startsWith("/")
    ? fieldPath.slice(1).split("/").map(unescapeSegment)
    : fieldPath.split(".");

  let current: unknown = target;
  for (const segment of segments) {
    assertSafeKey(segment, `field path "${fieldPath}"`);
    if (current === null || current === undefined || typeof current !== "object") {
      return undefined;
    }
    if (Array.isArray(current)) {
      const idx = parseStrictFieldArrayIndex(segment);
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

function shallowDeepEqual(a: unknown, b: unknown, depth = 0): boolean {
  if (depth > 16) return false;
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i += 1) {
      if (!shallowDeepEqual(a[i], b[i], depth + 1)) return false;
    }
    return true;
  }
  if (isPlainRecord(a) && isPlainRecord(b)) {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const key of keysA) {
      if (FORBIDDEN_OBJECT_KEYS.has(key)) return false;
      if (!Object.hasOwn(b, key)) return false;
      if (!shallowDeepEqual(a[key], b[key], depth + 1)) return false;
    }
    return true;
  }
  return false;
}

function toFiniteNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  return null;
}

function extractNumbers(args: readonly unknown[], allowVariadicScalars = false): number[] {
  if (args.length === 0) return [];
  const first = args[0];
  if (Array.isArray(first)) {
    const fieldPath = typeof args[1] === "string" ? args[1] : undefined;
    const out: number[] = [];
    for (const item of first) {
      const candidate = fieldPath !== undefined ? readSafeField(item, fieldPath) : item;
      const num = toFiniteNumber(candidate);
      if (num !== null) out.push(num);
    }
    return out;
  }
  if (allowVariadicScalars) {
    const out: number[] = [];
    for (const item of args) {
      const num = toFiniteNumber(item);
      if (num !== null) out.push(num);
    }
    return out;
  }
  return [];
}

function matchesOperator(actual: unknown, operator: string, expected: unknown): boolean {
  switch (operator) {
    case "eq":
      return shallowDeepEqual(actual, expected);
    case "neq":
      return !shallowDeepEqual(actual, expected);
    case "gt": {
      const a = toFiniteNumber(actual);
      const b = toFiniteNumber(expected);
      return a !== null && b !== null && a > b;
    }
    case "gte": {
      const a = toFiniteNumber(actual);
      const b = toFiniteNumber(expected);
      return a !== null && b !== null && a >= b;
    }
    case "lt": {
      const a = toFiniteNumber(actual);
      const b = toFiniteNumber(expected);
      return a !== null && b !== null && a < b;
    }
    case "lte": {
      const a = toFiniteNumber(actual);
      const b = toFiniteNumber(expected);
      return a !== null && b !== null && a <= b;
    }
    case "contains": {
      if (typeof actual === "string" && typeof expected === "string") {
        return actual.includes(expected);
      }
      if (Array.isArray(actual)) {
        return actual.some((el) => shallowDeepEqual(el, expected));
      }
      return false;
    }
    case "startsWith":
      return (
        typeof actual === "string" && typeof expected === "string" && actual.startsWith(expected)
      );
    case "endsWith":
      return (
        typeof actual === "string" && typeof expected === "string" && actual.endsWith(expected)
      );
    case "in":
      return Array.isArray(expected) && expected.some((el) => shallowDeepEqual(actual, el));
    case "truthy":
      return Boolean(actual);
    case "falsy":
      return !actual;
    default:
      throw new Error(`Unsupported filter operator "${operator}".`);
  }
}

const FILTER_OPERATOR_KEYS = new Set([
  "eq",
  "neq",
  "gt",
  "gte",
  "lt",
  "lte",
  "contains",
  "startsWith",
  "endsWith",
  "in",
  "truthy",
  "falsy",
]);

function toSortableString(val: unknown): string {
  if (typeof val === "string") return val;
  if (typeof val === "number" || typeof val === "boolean" || typeof val === "bigint") {
    return String(val);
  }
  try {
    return JSON.stringify(val) ?? "";
  } catch {
    return "";
  }
}

function compareSortValues(a: unknown, b: unknown): number {
  const aNil = a === null || a === undefined;
  const bNil = b === null || b === undefined;
  if (aNil && bNil) return 0;
  if (aNil) return 1;
  if (bNil) return -1;

  if (typeof a === "number" && typeof b === "number") {
    if (!Number.isFinite(a) && !Number.isFinite(b)) return 0;
    if (!Number.isFinite(a)) return 1;
    if (!Number.isFinite(b)) return -1;
    return a - b;
  }
  if (typeof a === "boolean" && typeof b === "boolean") {
    return Number(a) - Number(b);
  }
  const strA = toSortableString(a);
  const strB = toSortableString(b);
  if (strA < strB) return -1;
  if (strA > strB) return 1;
  return 0;
}

function sanitizeNumberFormatOptions(raw: unknown): Intl.NumberFormatOptions {
  if (!isPlainRecord(raw)) return {};
  const out: Intl.NumberFormatOptions = {};
  if (
    raw.notation === "standard" ||
    raw.notation === "scientific" ||
    raw.notation === "engineering" ||
    raw.notation === "compact"
  ) {
    out.notation = raw.notation;
  }
  if (raw.compactDisplay === "short" || raw.compactDisplay === "long") {
    out.compactDisplay = raw.compactDisplay;
  }
  if (
    raw.style === "decimal" ||
    raw.style === "percent" ||
    raw.style === "currency" ||
    raw.style === "unit"
  ) {
    out.style = raw.style;
  }
  if (typeof raw.currency === "string" && raw.currency.length === 3) {
    out.currency = raw.currency;
  }
  if (
    typeof raw.minimumFractionDigits === "number" &&
    Number.isInteger(raw.minimumFractionDigits)
  ) {
    out.minimumFractionDigits = Math.max(0, Math.min(20, raw.minimumFractionDigits));
  }
  if (
    typeof raw.maximumFractionDigits === "number" &&
    Number.isInteger(raw.maximumFractionDigits)
  ) {
    out.maximumFractionDigits = Math.max(0, Math.min(20, raw.maximumFractionDigits));
  }
  if (typeof raw.useGrouping === "boolean") {
    out.useGrouping = raw.useGrouping;
  }
  if (
    raw.signDisplay === "auto" ||
    raw.signDisplay === "never" ||
    raw.signDisplay === "always" ||
    raw.signDisplay === "exceptZero"
  ) {
    out.signDisplay = raw.signDisplay;
  }
  return out;
}

function sanitizeDateFormatOptions(raw: unknown): Intl.DateTimeFormatOptions {
  if (!isPlainRecord(raw)) return {};
  const out: Intl.DateTimeFormatOptions = {};
  const styleValues = new Set(["full", "long", "medium", "short"]);
  if (typeof raw.dateStyle === "string" && styleValues.has(raw.dateStyle)) {
    out.dateStyle = raw.dateStyle as Intl.DateTimeFormatOptions["dateStyle"];
  }
  if (typeof raw.timeStyle === "string" && styleValues.has(raw.timeStyle)) {
    out.timeStyle = raw.timeStyle as Intl.DateTimeFormatOptions["timeStyle"];
  }
  if (typeof raw.timeZone === "string" && raw.timeZone.length > 0 && raw.timeZone.length <= 64) {
    out.timeZone = raw.timeZone;
  }
  if (raw.year === "numeric" || raw.year === "2-digit") out.year = raw.year;
  if (
    raw.month === "numeric" ||
    raw.month === "2-digit" ||
    raw.month === "long" ||
    raw.month === "short" ||
    raw.month === "narrow"
  ) {
    out.month = raw.month;
  }
  if (raw.day === "numeric" || raw.day === "2-digit") out.day = raw.day;
  if (raw.hour === "numeric" || raw.hour === "2-digit") out.hour = raw.hour;
  if (raw.minute === "numeric" || raw.minute === "2-digit") out.minute = raw.minute;
  if (raw.second === "numeric" || raw.second === "2-digit") out.second = raw.second;
  if (typeof raw.hour12 === "boolean") out.hour12 = raw.hour12;
  return out;
}

function toValidDate(value: unknown): Date | null {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof value === "string" && value.trim().length > 0) {
    const d = new Date(value.trim());
    return Number.isNaN(d.getTime()) ? null : d;
  }
  return null;
}

export function defineToneFunction(definition: ToneFunctionDefinition): ToneFunctionDefinition {
  if (!definition.name || typeof definition.name !== "string") {
    throw new Error("Function definition must include a non-empty string `name`.");
  }
  assertSafeKey(definition.name, "defineToneFunction");
  return definition;
}

export const BUILTIN_TONE_FUNCTIONS: Readonly<Record<string, ToneFunctionDefinition>> = {
  count: defineToneFunction({
    name: "count",
    signature: "count(collection)",
    description: "Returns length of an array/string or own-key count of an object.",
    minArgs: 1,
    maxArgs: 1,
    evaluate: ([collection]) => {
      if (Array.isArray(collection) || typeof collection === "string") {
        return collection.length;
      }
      if (isPlainRecord(collection)) {
        return Object.keys(collection).length;
      }
      return 0;
    },
  }),

  sum: defineToneFunction({
    name: "sum",
    signature: "sum(list, fieldPath?)",
    description: "Sums finite numeric values in a list or extracted field.",
    minArgs: 1,
    maxArgs: 2,
    evaluate: (args) => {
      const nums = extractNumbers(args);
      let total = 0;
      for (const n of nums) total += n;
      return total;
    },
  }),

  avg: defineToneFunction({
    name: "avg",
    signature: "avg(list, fieldPath?)",
    description: "Computes arithmetic mean of finite numeric values (0 when empty).",
    minArgs: 1,
    maxArgs: 2,
    evaluate: (args) => {
      const nums = extractNumbers(args);
      if (nums.length === 0) return 0;
      let total = 0;
      for (const n of nums) total += n;
      return total / nums.length;
    },
  }),

  min: defineToneFunction({
    name: "min",
    signature: "min(list, fieldPath?) | min(a, b, ...)",
    description: "Returns minimum finite number (null when empty).",
    minArgs: 1,
    evaluate: (args) => {
      const nums = extractNumbers(args, true);
      if (nums.length === 0) return null;
      let result = nums[0]!;
      for (let i = 1; i < nums.length; i += 1) {
        if (nums[i]! < result) result = nums[i]!;
      }
      return result;
    },
  }),

  max: defineToneFunction({
    name: "max",
    signature: "max(list, fieldPath?) | max(a, b, ...)",
    description: "Returns maximum finite number (null when empty).",
    minArgs: 1,
    evaluate: (args) => {
      const nums = extractNumbers(args, true);
      if (nums.length === 0) return null;
      let result = nums[0]!;
      for (let i = 1; i < nums.length; i += 1) {
        if (nums[i]! > result) result = nums[i]!;
      }
      return result;
    },
  }),

  first: defineToneFunction({
    name: "first",
    signature: "first(list)",
    description: "Returns first item of an array (undefined if empty).",
    minArgs: 1,
    maxArgs: 1,
    evaluate: ([list]) => (Array.isArray(list) && list.length > 0 ? list[0] : undefined),
  }),

  last: defineToneFunction({
    name: "last",
    signature: "last(list)",
    description: "Returns last item of an array (undefined if empty).",
    minArgs: 1,
    maxArgs: 1,
    evaluate: ([list]) =>
      Array.isArray(list) && list.length > 0 ? list[list.length - 1] : undefined,
  }),

  filter: defineToneFunction({
    name: "filter",
    signature: "filter(list, fieldPath, op?, value?) | filter(list, matcherObj)",
    description: "Returns a new array filtered by safe field equality/operator predicates.",
    minArgs: 2,
    maxArgs: 4,
    evaluate: (args) => {
      const [list, predicateOrField, third, fourth] = args;
      if (!Array.isArray(list)) return [];

      // Form A: filter(list, fieldPath, op, value)
      if (typeof predicateOrField === "string" && args.length === 4 && typeof third === "string") {
        return list.filter((item) =>
          matchesOperator(readSafeField(item, predicateOrField), third, fourth)
        );
      }

      // Form B: filter(list, fieldPath, expectedValue)
      if (typeof predicateOrField === "string" && args.length === 3) {
        return list.filter((item) =>
          shallowDeepEqual(readSafeField(item, predicateOrField), third)
        );
      }

      // Form C: filter(list, fieldPath) -> truthy
      if (typeof predicateOrField === "string" && args.length === 2) {
        return list.filter((item) => Boolean(readSafeField(item, predicateOrField)));
      }

      // Form D: filter(list, { field, eq/gt/... } | { k1: v1, k2: v2 })
      if (isPlainRecord(predicateOrField)) {
        const matcher = predicateOrField;
        const matcherKeys = Object.keys(matcher);
        for (const k of matcherKeys) {
          assertSafeKey(k, "filter matcher");
        }

        if (typeof matcher.field === "string") {
          const fieldPath = matcher.field;
          const negate = matcher.not === true;
          const ops = matcherKeys.filter((k) => FILTER_OPERATOR_KEYS.has(k));
          return list.filter((item) => {
            const actual = readSafeField(item, fieldPath);
            const matched =
              ops.length === 0
                ? Boolean(actual)
                : ops.every((op) => matchesOperator(actual, op, matcher[op]));
            return negate ? !matched : matched;
          });
        }

        return list.filter((item) =>
          matcherKeys.every((key) => shallowDeepEqual(readSafeField(item, key), matcher[key]))
        );
      }

      return [...list];
    },
  }),

  sort: defineToneFunction({
    name: "sort",
    signature: 'sort(list, fieldPath?, "asc" | "desc"?)',
    description: "Returns a new sorted array without mutating input.",
    minArgs: 1,
    maxArgs: 3,
    evaluate: (args) => {
      const [list, second, third] = args;
      if (!Array.isArray(list)) return [];

      let fieldPath: string | undefined;
      let direction: "asc" | "desc" = "asc";

      if (typeof second === "string") {
        if (
          third === undefined &&
          (second === "asc" || second === "desc") &&
          !list.some((item) => isPlainRecord(item) && Object.hasOwn(item, second))
        ) {
          direction = second;
        } else {
          fieldPath = second;
          if (third === "desc") direction = "desc";
        }
      }

      const multiplier = direction === "desc" ? -1 : 1;
      return [...list].sort((a, b) => {
        const valA = fieldPath !== undefined ? readSafeField(a, fieldPath) : a;
        const valB = fieldPath !== undefined ? readSafeField(b, fieldPath) : b;
        return compareSortValues(valA, valB) * multiplier;
      });
    },
  }),

  round: defineToneFunction({
    name: "round",
    signature: "round(value, decimals?)",
    description: "Rounds a finite number to optional decimal places (0..12).",
    minArgs: 1,
    maxArgs: 2,
    evaluate: ([value, decimals]) => {
      const num = toFiniteNumber(value);
      if (num === null) return null;
      const d =
        typeof decimals === "number" && Number.isInteger(decimals)
          ? Math.max(0, Math.min(12, decimals))
          : 0;
      if (d === 0) return Math.round(num);
      const factor = 10 ** d;
      return Math.round((num + Number.EPSILON) * factor) / factor;
    },
  }),

  abs: defineToneFunction({
    name: "abs",
    signature: "abs(value)",
    description: "Returns absolute value of a finite number.",
    minArgs: 1,
    maxArgs: 1,
    evaluate: ([value]) => {
      const num = toFiniteNumber(value);
      return num === null ? null : Math.abs(num);
    },
  }),

  floor: defineToneFunction({
    name: "floor",
    signature: "floor(value)",
    description: "Rounds a finite number down to the nearest integer.",
    minArgs: 1,
    maxArgs: 1,
    evaluate: ([value]) => {
      const num = toFiniteNumber(value);
      return num === null ? null : Math.floor(num);
    },
  }),

  ceil: defineToneFunction({
    name: "ceil",
    signature: "ceil(value)",
    description: "Rounds a finite number up to the nearest integer.",
    minArgs: 1,
    maxArgs: 1,
    evaluate: ([value]) => {
      const num = toFiniteNumber(value);
      return num === null ? null : Math.ceil(num);
    },
  }),

  formatNumber: defineToneFunction({
    name: "formatNumber",
    signature: "formatNumber(value, decimalsOrLocale?, options?)",
    description: "Formats a number using Intl.NumberFormat.",
    minArgs: 1,
    maxArgs: 3,
    evaluate: ([value, second, third]) => {
      const num = toFiniteNumber(value);
      if (num === null) return "";

      let locale = "en-US";
      let opts: Intl.NumberFormatOptions = {};
      if (typeof second === "number" && Number.isInteger(second)) {
        const digits = Math.max(0, Math.min(20, second));
        opts = { minimumFractionDigits: digits, maximumFractionDigits: digits };
      } else if (typeof second === "string" && second.trim().length > 0) {
        locale = second.trim();
        opts = sanitizeNumberFormatOptions(third);
      } else if (isPlainRecord(second)) {
        opts = sanitizeNumberFormatOptions(second);
      }

      try {
        return new Intl.NumberFormat(locale, opts).format(num);
      } catch {
        return new Intl.NumberFormat("en-US").format(num);
      }
    },
  }),

  formatCurrency: defineToneFunction({
    name: "formatCurrency",
    signature: 'formatCurrency(value, currency = "USD", locale = "en-US", options?)',
    description: "Formats a number as localized currency via Intl.NumberFormat.",
    minArgs: 1,
    maxArgs: 4,
    evaluate: ([value, currencyArg, localeArg, optionsArg]) => {
      const num = toFiniteNumber(value);
      if (num === null) return "";
      const currency =
        typeof currencyArg === "string" && currencyArg.trim().length === 3
          ? currencyArg.trim().toUpperCase()
          : "USD";
      const locale =
        typeof localeArg === "string" && localeArg.trim().length > 0 ? localeArg.trim() : "en-US";
      const extra = sanitizeNumberFormatOptions(optionsArg);
      try {
        return new Intl.NumberFormat(locale, {
          ...extra,
          style: "currency",
          currency,
        }).format(num);
      } catch {
        return `${currency} ${num.toFixed(2)}`;
      }
    },
  }),

  formatDate: defineToneFunction({
    name: "formatDate",
    signature: 'formatDate(value, presetOrLocale = "medium", options?)',
    description:
      'Formats a date/timestamp ("iso" | "date" | "short" | "medium" | "long" or locale).',
    minArgs: 1,
    maxArgs: 3,
    evaluate: ([value, second, third]) => {
      const date = toValidDate(value);
      if (!date) return "";

      if (second === "iso") return date.toISOString();
      if (second === "date") return date.toISOString().slice(0, 10);

      if (second === "short" || second === "medium" || second === "long" || second === "full") {
        const extra = sanitizeDateFormatOptions(third);
        try {
          return new Intl.DateTimeFormat("en-US", {
            dateStyle: second,
            timeZone: "UTC",
            ...extra,
          }).format(date);
        } catch {
          return date.toISOString().slice(0, 10);
        }
      }

      const locale =
        typeof second === "string" && second.trim().length > 0 ? second.trim() : "en-US";
      const opts = isPlainRecord(second)
        ? sanitizeDateFormatOptions(second)
        : sanitizeDateFormatOptions(third);
      const effectiveOpts: Intl.DateTimeFormatOptions =
        Object.keys(opts).length > 0 ? opts : { dateStyle: "medium", timeZone: "UTC" };

      try {
        return new Intl.DateTimeFormat(locale, effectiveOpts).format(date);
      } catch {
        return date.toISOString().slice(0, 10);
      }
    },
  }),

  join: defineToneFunction({
    name: "join",
    signature: 'join(list, separator = ", ")',
    description: "Joins array items into a single string.",
    minArgs: 1,
    maxArgs: 2,
    evaluate: ([list, separatorArg]) => {
      if (!Array.isArray(list)) return "";
      const separator = typeof separatorArg === "string" ? separatorArg : ", ";
      return list
        .filter((item) => item !== null && item !== undefined)
        .map((item) =>
          typeof item === "string" || typeof item === "number" || typeof item === "boolean"
            ? String(item)
            : JSON.stringify(item)
        )
        .join(separator);
    },
  }),

  coalesce: defineToneFunction({
    name: "coalesce",
    signature: "coalesce(...values)",
    description: "Returns the first non-null, non-undefined argument.",
    minArgs: 1,
    evaluate: (args) => {
      for (const arg of args) {
        if (arg !== null && arg !== undefined) {
          return arg;
        }
      }
      return undefined;
    },
  }),
};

export interface ToneFunctionRegistry {
  has(name: string): boolean;
  get(name: string): ToneFunctionDefinition | undefined;
  list(): readonly ToneFunctionDefinition[];
  toRecord(): Readonly<Record<string, ToneFunctionDefinition>>;
  evaluate(name: string, args: readonly unknown[], context: ToneFunctionContext): unknown;
  extend(options: {
    readonly add?: ToneFunctionMap;
    readonly remove?: readonly string[];
  }): ToneFunctionRegistry;
}

function normalizeFunctionEntry(
  name: string,
  entry: ToneFunctionDefinition | ToneFunctionImplementation
): ToneFunctionDefinition {
  assertSafeKey(name, "function registry");
  if (typeof entry === "function") {
    return {
      name,
      description: `Custom pure function ${name}.`,
      evaluate: entry,
    };
  }
  assertSafeKey(entry.name, "function registry");
  return {
    ...entry,
    name,
  };
}

export function createToneFunctionRegistry(
  customFunctions?: ToneFunctionMap,
  options?: { readonly includeBuiltins?: boolean }
): ToneFunctionRegistry {
  const includeBuiltins = options?.includeBuiltins ?? true;
  const entries = new Map<string, ToneFunctionDefinition>();

  if (includeBuiltins) {
    for (const [name, def] of Object.entries(BUILTIN_TONE_FUNCTIONS)) {
      entries.set(name, def);
    }
  }

  if (customFunctions) {
    for (const [name, fnOrDef] of Object.entries(customFunctions)) {
      if (!Object.hasOwn(customFunctions, name)) continue;
      entries.set(name, normalizeFunctionEntry(name, fnOrDef));
    }
  }

  const buildRegistry = (map: Map<string, ToneFunctionDefinition>): ToneFunctionRegistry => ({
    has(name: string): boolean {
      if (FORBIDDEN_OBJECT_KEYS.has(name)) return false;
      return map.has(name);
    },
    get(name: string): ToneFunctionDefinition | undefined {
      if (FORBIDDEN_OBJECT_KEYS.has(name)) return undefined;
      return map.get(name);
    },
    list(): readonly ToneFunctionDefinition[] {
      return Array.from(map.values());
    },
    toRecord(): Readonly<Record<string, ToneFunctionDefinition>> {
      const out: Record<string, ToneFunctionDefinition> = {};
      for (const [k, v] of map.entries()) {
        out[k] = v;
      }
      return out;
    },
    evaluate(name: string, args: readonly unknown[], context: ToneFunctionContext): unknown {
      if (FORBIDDEN_OBJECT_KEYS.has(name)) {
        throw new Error(`Forbidden function name "${name}" is blocked.`);
      }
      const def = map.get(name);
      if (!def) {
        throw new Error(`Function "${name}" is not registered in the Tone function whitelist.`);
      }
      if (def.minArgs !== undefined && args.length < def.minArgs) {
        throw new Error(
          `Function "${name}" expects at least ${def.minArgs} argument(s), received ${args.length}.`
        );
      }
      if (def.maxArgs !== undefined && args.length > def.maxArgs) {
        throw new Error(
          `Function "${name}" expects at most ${def.maxArgs} argument(s), received ${args.length}.`
        );
      }
      return def.evaluate(args, context);
    },
    extend({ add, remove }) {
      const next = new Map(map);
      if (remove) {
        for (const name of remove) {
          next.delete(name);
        }
      }
      if (add) {
        for (const [name, fnOrDef] of Object.entries(add)) {
          if (!Object.hasOwn(add, name)) continue;
          next.set(name, normalizeFunctionEntry(name, fnOrDef));
        }
      }
      return buildRegistry(next);
    },
  });

  return buildRegistry(entries);
}

export const defaultToneFunctionRegistry: ToneFunctionRegistry = createToneFunctionRegistry();
