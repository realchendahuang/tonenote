import { z } from "zod";
import {
  isDynamicExpression,
  isPlainObject,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  normalizeActionTrigger,
  type ToneSpec,
} from "./spec.ts";

export type ToneValidationCode =
  | "UNKNOWN_COMPONENT"
  | "FORBIDDEN_PROP"
  | "INVALID_PROPS"
  | "UNKNOWN_ACTION"
  | "INVALID_ACTION_PARAMS"
  | "MISSING_ELEMENT"
  | "CYCLE_DETECTED"
  | "INVALID_SPEC"
  | "APPROVAL_REQUIRED"
  | "APPROVAL_REJECTED";

export type ToneActionRisk = "read" | "write" | "destructive";

export type ToneComponentCategory = "layout" | "feedback" | "input" | "navigation";

export type ToneValidationResult<T> =
  | { readonly ok: true; readonly data: T }
  | {
      readonly ok: false;
      readonly code: ToneValidationCode;
      readonly message: string;
      readonly issues: readonly string[];
    };

export interface ToneComponentDefinition<
  TPropsSchema extends z.ZodObject<z.ZodRawShape> = z.ZodObject<z.ZodRawShape>,
> {
  readonly props: TPropsSchema;
  readonly category?: ToneComponentCategory;
  readonly description: string;
  readonly whenToUse: string;
  readonly avoidWhen?: string;
  readonly slots?: readonly string[];
  readonly events?: readonly string[];
  readonly bindableProps?: readonly string[];
  readonly example?: Readonly<Record<string, unknown>>;
}

export interface ToneActionDefinition<
  TParamsSchema extends z.ZodObject<z.ZodRawShape> = z.ZodObject<z.ZodRawShape>,
> {
  readonly params: TParamsSchema;
  readonly description: string;
  readonly whenToUse?: string;
  readonly risk?: ToneActionRisk;
}

export type ToneComponentMap = Record<string, ToneComponentDefinition>;
export type ToneActionMap = Record<string, ToneActionDefinition>;

export interface ToneCatalogDefinition<
  TComponents extends ToneComponentMap = ToneComponentMap,
  TActions extends ToneActionMap = ToneActionMap,
> {
  readonly name: string;
  readonly version?: string;
  readonly description?: string;
  readonly rules?: readonly string[];
  readonly components: TComponents;
  readonly actions: TActions;
}

export interface TonePromptOptions {
  readonly mode?: "standalone" | "chat";
  readonly customRules?: readonly string[];
}

export interface ToneA2UICatalogOptions {
  readonly catalogId?: string;
  readonly schemaId?: string;
}

export interface ToneCatalogJsonSchema {
  readonly name: string;
  readonly version: string;
  readonly components: Record<
    string,
    {
      readonly category?: ToneComponentCategory;
      readonly description: string;
      readonly whenToUse: string;
      readonly avoidWhen?: string;
      readonly slots: readonly string[];
      readonly events: readonly string[];
      readonly bindableProps: readonly string[];
      readonly propsSchema: Record<string, unknown>;
    }
  >;
  readonly actions: Record<
    string,
    {
      readonly description: string;
      readonly whenToUse?: string;
      readonly risk: ToneActionRisk;
      readonly paramsSchema: Record<string, unknown>;
    }
  >;
}

export interface ToneA2UIComponentSchema {
  readonly type: "object";
  readonly title: string;
  readonly description: string;
  readonly additionalProperties: false;
  readonly properties: Readonly<Record<string, unknown>>;
  readonly required: readonly string[];
  readonly "x-tone-category"?: ToneComponentCategory;
  readonly "x-tone-whenToUse": string;
  readonly "x-tone-avoidWhen"?: string;
  readonly "x-tone-slots": readonly string[];
  readonly "x-tone-events": readonly string[];
  readonly "x-tone-bindableProps": readonly string[];
}

export interface ToneA2UIActionSchema {
  readonly description: string;
  readonly whenToUse?: string;
  readonly risk: ToneActionRisk;
  readonly parameters: Readonly<Record<string, unknown>>;
}

export interface ToneA2UICatalog {
  readonly $schema: "https://json-schema.org/draft/2020-12/schema";
  readonly $id: string;
  readonly a2uiVersion: "1.0";
  readonly catalogId: string;
  readonly title: string;
  readonly version: string;
  readonly description: string;
  readonly rules: readonly string[];
  readonly components: Readonly<Record<string, ToneA2UIComponentSchema>>;
  readonly actions: Readonly<Record<string, ToneA2UIActionSchema>>;
  readonly $defs: {
    readonly DataBinding: Readonly<Record<string, unknown>>;
    readonly ActionCall: Readonly<Record<string, unknown>>;
    readonly Component: {
      readonly oneOf: ReadonlyArray<{ readonly $ref: string }>;
    };
  };
}

export interface ToneCatalog<
  TComponents extends ToneComponentMap = ToneComponentMap,
  TActions extends ToneActionMap = ToneActionMap,
> {
  readonly name: string;
  readonly version: string;
  readonly description: string;
  readonly rules: readonly string[];
  readonly components: TComponents;
  readonly actions: TActions;
  hasComponent(name: string): boolean;
  hasAction(name: string): boolean;
  getActionRisk(actionName: string): ToneActionRisk | undefined;
  validateProps(
    componentType: string,
    props: unknown,
    options?: { readonly allowDynamicExpressions?: boolean }
  ): ToneValidationResult<Record<string, unknown>>;
  validateActionParams(
    actionName: string,
    params: unknown
  ): ToneValidationResult<Record<string, unknown>>;
  validateSpec(spec: ToneSpec): ToneValidationResult<ToneSpec>;
  toJsonSchema(): ToneCatalogJsonSchema;
  toA2UICatalog(options?: ToneA2UICatalogOptions): ToneA2UICatalog;
  prompt(options?: TonePromptOptions): string;
}

export type InferToneComponentProps<
  TCatalog extends ToneCatalog,
  K extends keyof TCatalog["components"],
> = z.infer<TCatalog["components"][K]["props"]>;

export type InferToneActionParams<
  TCatalog extends ToneCatalog,
  K extends keyof TCatalog["actions"],
> = z.infer<TCatalog["actions"][K]["params"]>;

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

const EVENT_HANDLER_PROP_RE = /^on[A-Z]/;
const URL_PROP_KEYS = new Set(["href", "src", "action", "formAction", "to", "url"]);
const ALLOWED_URL_SCHEME_RE = /^(?:https?|mailto|tel):/i;
const SAFE_RELATIVE_URL_RE = /^(?:\/(?!\/)|#|\.\.?\/)/;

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
    for (let i = 0; i < value.length; i++) {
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

function containsDynamicExpression(value: unknown, depth = 0): boolean {
  if (depth > MAX_SPEC_DEPTH) return false;
  if (isDynamicExpression(value)) return true;
  if (Array.isArray(value)) {
    return value.some((item) => containsDynamicExpression(item, depth + 1));
  }
  if (isPlainObject(value)) {
    return Object.values(value).some((item) => containsDynamicExpression(item, depth + 1));
  }
  return false;
}

interface ZodLikeDef {
  readonly type?: string;
  readonly innerType?: z.core.$ZodType;
  readonly element?: z.core.$ZodType;
  readonly shape?: Record<string, z.core.$ZodType>;
}

function getZodDef(schema: z.core.$ZodType): ZodLikeDef | undefined {
  return (schema as { _zod?: { def?: ZodLikeDef } })._zod?.def;
}

function unwrapSchema(schema: z.core.$ZodType): z.core.$ZodType {
  let current = schema;
  for (let i = 0; i < 8; i += 1) {
    const def = getZodDef(current);
    if (
      def &&
      (def.type === "optional" || def.type === "nullable" || def.type === "default") &&
      def.innerType
    ) {
      current = def.innerType;
      continue;
    }
    break;
  }
  return current;
}

function validateDynamicAwareField(
  fieldSchema: z.core.$ZodType,
  value: unknown,
  fieldPath: string,
  issues: string[],
  depth = 0
): void {
  if (depth > MAX_SPEC_DEPTH) {
    issues.push(`${fieldPath}: Maximum prop nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}).`);
    return;
  }
  if (isDynamicExpression(value)) return;
  if (!containsDynamicExpression(value)) {
    const parsedField = z.safeParse(fieldSchema, value);
    if (!parsedField.success) {
      for (const issue of parsedField.error.issues) {
        const subPath = issue.path.length > 0 ? `${fieldPath}.${issue.path.join(".")}` : fieldPath;
        issues.push(`${subPath}: ${issue.message}`);
      }
    }
    return;
  }

  const innerDef = getZodDef(unwrapSchema(fieldSchema));
  if (innerDef?.type === "array" && innerDef.element && Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      validateDynamicAwareField(
        innerDef.element,
        value[i],
        `${fieldPath}[${i}]`,
        issues,
        depth + 1
      );
    }
    return;
  }

  if (innerDef?.type === "object" && innerDef.shape && isPlainObject(value)) {
    for (const [subKey, subSchema] of Object.entries(innerDef.shape)) {
      const subPath = `${fieldPath}.${subKey}`;
      if (!Object.prototype.hasOwnProperty.call(value, subKey) || value[subKey] === undefined) {
        const missingCheck = z.safeParse(subSchema, undefined);
        if (!missingCheck.success) {
          for (const issue of missingCheck.error.issues) {
            issues.push(`${subPath}: ${issue.message}`);
          }
        }
        continue;
      }
      validateDynamicAwareField(subSchema, value[subKey], subPath, issues, depth + 1);
    }
  }
}

function stripSchemaMeta(schema: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(schema)) {
    if (key === "$schema") continue;
    out[key] = val;
  }
  return out;
}

function slugifyCatalogName(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "tone-catalog";
}

function formatJsonSchemaType(schema: Record<string, unknown>): string {
  if (Array.isArray(schema.enum)) {
    return schema.enum.map((v) => JSON.stringify(v)).join(" | ");
  }
  if ("const" in schema) {
    return JSON.stringify(schema.const);
  }
  if (Array.isArray(schema.anyOf)) {
    return schema.anyOf
      .map((sub) => (isPlainObject(sub) ? formatJsonSchemaType(sub) : "unknown"))
      .join(" | ");
  }
  if (Array.isArray(schema.oneOf)) {
    return schema.oneOf
      .map((sub) => (isPlainObject(sub) ? formatJsonSchemaType(sub) : "unknown"))
      .join(" | ");
  }
  if (schema.type === "array") {
    if (Array.isArray(schema.prefixItems)) {
      const tupleItems = schema.prefixItems.map((sub) =>
        isPlainObject(sub) ? formatJsonSchemaType(sub) : "unknown"
      );
      return `[${tupleItems.join(", ")}]`;
    }
    const items = isPlainObject(schema.items) ? formatJsonSchemaType(schema.items) : "unknown";
    return `Array<${items}>`;
  }
  if (schema.type === "object") {
    if (isPlainObject(schema.properties)) {
      const req = new Set(Array.isArray(schema.required) ? (schema.required as string[]) : []);
      const fields = Object.entries(schema.properties).map(([k, v]) => {
        const t = isPlainObject(v) ? formatJsonSchemaType(v) : "unknown";
        return `${k}${req.has(k) ? "" : "?"}: ${t}`;
      });
      return `{ ${fields.join("; ")} }`;
    }
    if (isPlainObject(schema.additionalProperties)) {
      return `Record<string, ${formatJsonSchemaType(schema.additionalProperties)}>`;
    }
    return "Record<string, unknown>";
  }
  if (typeof schema.type === "string") {
    return schema.type;
  }
  return "unknown";
}

function formatPropsBlock(jsonSchema: Record<string, unknown>): string[] {
  const properties = isPlainObject(jsonSchema.properties) ? jsonSchema.properties : {};
  const required = new Set(
    Array.isArray(jsonSchema.required) ? (jsonSchema.required as string[]) : []
  );
  const lines: string[] = [];
  for (const [propName, rawPropSchema] of Object.entries(properties)) {
    const propSchema = isPlainObject(rawPropSchema) ? rawPropSchema : {};
    const typeText = formatJsonSchemaType(propSchema);
    const reqTag = required.has(propName) ? "required" : "optional";
    const desc = typeof propSchema.description === "string" ? ` — ${propSchema.description}` : "";
    lines.push(`  - \`${propName}\` (${typeText}, ${reqTag})${desc}`);
  }
  if (lines.length === 0) {
    lines.push("  - (no props)");
  }
  return lines;
}

function formatZodIssues(issues: readonly z.core.$ZodIssue[]): string[] {
  return issues.map((issue) => {
    const path = issue.path.length > 0 ? issue.path.join(".") : "(root)";
    return `${path}: ${issue.message}`;
  });
}

/**
 * Defines a strongly typed Tone UI generative catalog with validated prop schemas,
 * scenario guidance (`description`, `whenToUse`, `avoidWhen`), risk-classified actions,
 * JSON Schema export, Google A2UI 1.0 Draft 2020-12 catalog export, and automatic
 * constrained LLM prompt generation (`catalog.prompt()`).
 */
export function defineToneCatalog<
  const TComponents extends ToneComponentMap,
  const TActions extends ToneActionMap,
>(definition: ToneCatalogDefinition<TComponents, TActions>): ToneCatalog<TComponents, TActions> {
  const version = definition.version ?? "1.0.0";
  const description = definition.description ?? `${definition.name} Generative UI catalog`;
  const rules = definition.rules ?? [];

  const strictComponentSchemas = new Map<string, z.ZodObject<z.ZodRawShape>>();
  for (const [name, compDef] of Object.entries(definition.components)) {
    strictComponentSchemas.set(name, compDef.props.strict());
  }

  const strictActionSchemas = new Map<string, z.ZodObject<z.ZodRawShape>>();
  for (const [name, actionDef] of Object.entries(definition.actions)) {
    strictActionSchemas.set(name, actionDef.params.strict());
  }

  const hasComponent = (name: string): boolean =>
    Object.prototype.hasOwnProperty.call(definition.components, name);

  const hasAction = (name: string): boolean =>
    Object.prototype.hasOwnProperty.call(definition.actions, name);

  const getActionRisk = (actionName: string): ToneActionRisk | undefined => {
    if (!hasAction(actionName)) return undefined;
    return definition.actions[actionName]?.risk ?? "write";
  };

  const validateProps: ToneCatalog<TComponents, TActions>["validateProps"] = (
    componentType,
    rawProps,
    options
  ) => {
    if (!hasComponent(componentType)) {
      return {
        ok: false,
        code: "UNKNOWN_COMPONENT",
        message: `Component "${componentType}" is not registered in catalog "${definition.name}".`,
        issues: [`Unknown component type "${componentType}".`],
      };
    }

    if (!isPlainObject(rawProps)) {
      return {
        ok: false,
        code: "INVALID_PROPS",
        message: `Props for "${componentType}" must be a plain object.`,
        issues: ["Expected a plain JSON object for element props."],
      };
    }

    const forbidden = findForbiddenPropViolation(rawProps);
    if (forbidden) {
      return {
        ok: false,
        code: "FORBIDDEN_PROP",
        message: forbidden,
        issues: [forbidden],
      };
    }

    const strictSchema = strictComponentSchemas.get(componentType)!;

    if (options?.allowDynamicExpressions) {
      const shape = strictSchema.shape as Record<string, z.core.$ZodType>;
      const allowedKeys = new Set(Object.keys(shape));
      const unknownKeys = Object.keys(rawProps).filter((k) => !allowedKeys.has(k));
      if (unknownKeys.length > 0) {
        return {
          ok: false,
          code: "INVALID_PROPS",
          message: `Unknown prop(s) on "${componentType}": ${unknownKeys.join(", ")}.`,
          issues: unknownKeys.map((k) => `Unknown prop "${k}" on "${componentType}".`),
        };
      }

      const issues: string[] = [];
      for (const [key, fieldSchema] of Object.entries(shape)) {
        if (!Object.prototype.hasOwnProperty.call(rawProps, key) || rawProps[key] === undefined) {
          const missingCheck = z.safeParse(fieldSchema, undefined);
          if (!missingCheck.success) {
            for (const issue of missingCheck.error.issues) {
              const subPath = issue.path.length > 0 ? `${key}.${issue.path.join(".")}` : key;
              issues.push(`${subPath}: ${issue.message}`);
            }
          }
          continue;
        }
        validateDynamicAwareField(fieldSchema, rawProps[key], key, issues);
      }
      if (issues.length > 0) {
        return {
          ok: false,
          code: "INVALID_PROPS",
          message: `Invalid props for "${componentType}": ${issues.join("; ")}`,
          issues,
        };
      }
      return { ok: true, data: { ...rawProps } };
    }

    const parsed = strictSchema.safeParse(rawProps);
    if (!parsed.success) {
      const issues = formatZodIssues(parsed.error.issues);
      return {
        ok: false,
        code: "INVALID_PROPS",
        message: `Invalid props for "${componentType}": ${issues.join("; ")}`,
        issues,
      };
    }

    return { ok: true, data: parsed.data as Record<string, unknown> };
  };

  const validateActionParams: ToneCatalog<TComponents, TActions>["validateActionParams"] = (
    actionName,
    rawParams
  ) => {
    if (!hasAction(actionName)) {
      return {
        ok: false,
        code: "UNKNOWN_ACTION",
        message: `Action "${actionName}" is not declared in catalog "${definition.name}".`,
        issues: [`Unknown action "${actionName}".`],
      };
    }

    const paramsObj = rawParams === undefined ? {} : rawParams;
    if (!isPlainObject(paramsObj)) {
      return {
        ok: false,
        code: "INVALID_ACTION_PARAMS",
        message: `Params for action "${actionName}" must be a plain object.`,
        issues: ["Expected a plain JSON object for action params."],
      };
    }

    const forbidden = findForbiddenPropViolation(paramsObj);
    if (forbidden) {
      return {
        ok: false,
        code: "FORBIDDEN_PROP",
        message: forbidden,
        issues: [forbidden],
      };
    }

    const strictSchema = strictActionSchemas.get(actionName)!;
    const parsed = strictSchema.safeParse(paramsObj);
    if (!parsed.success) {
      const issues = formatZodIssues(parsed.error.issues);
      return {
        ok: false,
        code: "INVALID_ACTION_PARAMS",
        message: `Invalid params for action "${actionName}": ${issues.join("; ")}`,
        issues,
      };
    }

    return { ok: true, data: parsed.data as Record<string, unknown> };
  };

  const validateSpec: ToneCatalog<TComponents, TActions>["validateSpec"] = (spec) => {
    if (!spec || typeof spec.root !== "string" || !isPlainObject(spec.elements)) {
      return {
        ok: false,
        code: "INVALID_SPEC",
        message: "Spec must contain a string `root` and an `elements` record.",
        issues: ["Missing or invalid `root` / `elements`."],
      };
    }

    if (!Object.prototype.hasOwnProperty.call(spec.elements, spec.root)) {
      return {
        ok: false,
        code: "MISSING_ELEMENT",
        message: `Root element "${spec.root}" does not exist in spec.elements.`,
        issues: [`Root key "${spec.root}" not found.`],
      };
    }

    const issues: string[] = [];
    let firstCode: ToneValidationCode = "INVALID_SPEC";
    const recordIssue = (code: ToneValidationCode, msg: string) => {
      if (issues.length === 0) firstCode = code;
      issues.push(msg);
    };

    for (const [key, element] of Object.entries(spec.elements)) {
      const propCheck = validateProps(element.type, element.props, {
        allowDynamicExpressions: true,
      });
      if (!propCheck.ok) {
        recordIssue(propCheck.code, `[${key}] ${propCheck.message}`);
      }

      if (element.children) {
        for (const childId of element.children) {
          if (!Object.prototype.hasOwnProperty.call(spec.elements, childId)) {
            recordIssue(
              "MISSING_ELEMENT",
              `[${key}] references missing child element "${childId}".`
            );
          }
        }
      }

      if (element.on) {
        for (const [eventName, trigger] of Object.entries(element.on)) {
          for (const binding of normalizeActionTrigger(trigger)) {
            if (!hasAction(binding.action)) {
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

      if (element.watch) {
        for (const [watchPath, trigger] of Object.entries(element.watch)) {
          if (!watchPath.startsWith("/")) {
            recordIssue(
              "INVALID_SPEC",
              `[${key}].watch key "${watchPath}" must be a JSON Pointer starting with "/".`
            );
          }
          for (const binding of normalizeActionTrigger(trigger)) {
            if (!hasAction(binding.action)) {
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

    const visiting = new Set<string>();
    const memoStats = new Map<string, { expandedNodes: number; maxHeight: number }>();
    let depthViolationRecorded = false;
    let budgetViolationRecorded = false;

    const inspectGraph = (
      nodeId: string,
      depth: number
    ): { expandedNodes: number; maxHeight: number } => {
      if (visiting.has(nodeId)) {
        recordIssue("CYCLE_DETECTED", `Cycle detected in spec.elements involving "${nodeId}".`);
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

      if (el?.children) {
        for (const childId of el.children) {
          if (Object.prototype.hasOwnProperty.call(spec.elements, childId)) {
            const childStats = inspectGraph(childId, depth + 1);
            expandedNodes = Math.min(
              MAX_RENDER_NODES + 1,
              expandedNodes + childStats.expandedNodes
            );
            maxHeight = Math.max(maxHeight, childStats.maxHeight + 1);
          }
        }
      }
      visiting.delete(nodeId);
      const stats = { expandedNodes, maxHeight };
      memoStats.set(nodeId, stats);
      return stats;
    };

    const rootStats = inspectGraph(spec.root, 0);
    if (!budgetViolationRecorded && rootStats.expandedNodes > MAX_RENDER_NODES) {
      budgetViolationRecorded = true;
      recordIssue(
        "INVALID_SPEC",
        `Spec expands to more than ${MAX_RENDER_NODES} rendered elements (possible DAG explosion).`
      );
    }

    if (issues.length > 0) {
      return {
        ok: false,
        code: firstCode,
        message: issues.join(" | "),
        issues,
      };
    }

    return { ok: true, data: spec };
  };

  const toJsonSchema = (): ToneCatalogJsonSchema => {
    const componentsSchema: ToneCatalogJsonSchema["components"] = {};
    for (const [name, compDef] of Object.entries(definition.components)) {
      componentsSchema[name] = {
        ...(compDef.category ? { category: compDef.category } : {}),
        description: compDef.description,
        whenToUse: compDef.whenToUse,
        ...(compDef.avoidWhen ? { avoidWhen: compDef.avoidWhen } : {}),
        slots: compDef.slots ?? [],
        events: compDef.events ?? [],
        bindableProps: compDef.bindableProps ?? [],
        propsSchema: z.toJSONSchema(compDef.props, { target: "draft-2020-12" }) as Record<
          string,
          unknown
        >,
      };
    }

    const actionsSchema: ToneCatalogJsonSchema["actions"] = {};
    for (const [name, actionDef] of Object.entries(definition.actions)) {
      actionsSchema[name] = {
        description: actionDef.description,
        ...(actionDef.whenToUse ? { whenToUse: actionDef.whenToUse } : {}),
        risk: actionDef.risk ?? "write",
        paramsSchema: z.toJSONSchema(actionDef.params, { target: "draft-2020-12" }) as Record<
          string,
          unknown
        >,
      };
    }

    return {
      name: definition.name,
      version,
      components: componentsSchema,
      actions: actionsSchema,
    };
  };

  const toA2UICatalog = (options?: ToneA2UICatalogOptions): ToneA2UICatalog => {
    const slug = slugifyCatalogName(definition.name);
    const catalogId = options?.catalogId ?? `urn:tone-ui:a2ui:catalog:${slug}:${version}`;
    const schemaId =
      options?.schemaId ?? `https://tonenote.chendahuang.com/schemas/a2ui/1.0/${slug}.json`;

    const components: Record<string, ToneA2UIComponentSchema> = {};
    const componentRefs: Array<{ readonly $ref: string }> = [];

    for (const [name, compDef] of Object.entries(definition.components)) {
      const zodSchema = stripSchemaMeta(
        z.toJSONSchema(compDef.props, { target: "draft-2020-12" }) as Record<string, unknown>
      );
      const zodProps = isPlainObject(zodSchema.properties) ? zodSchema.properties : {};
      const zodRequired = Array.isArray(zodSchema.required) ? (zodSchema.required as string[]) : [];
      const slots = compDef.slots ?? [];
      const events = compDef.events ?? [];
      const bindableProps = compDef.bindableProps ?? [];
      const bindableSet = new Set(bindableProps);

      const properties: Record<string, unknown> = {
        id: {
          type: "string",
          minLength: 1,
          description: "Unique A2UI component node identifier within the surface.",
        },
        component: {
          const: name,
          description: `A2UI component discriminator for Tone UI ${name}.`,
        },
      };

      if (slots.length > 0) {
        properties.children = {
          type: "array",
          items: { type: "string" },
          description: "Ordered child component node IDs rendered into this component's slots.",
        };
      }

      for (const [propName, propSchema] of Object.entries(zodProps)) {
        if (propName === "id" || propName === "component" || propName === "children") continue;
        properties[propName] = bindableSet.has(propName)
          ? {
              anyOf: [propSchema, { $ref: "#/$defs/DataBinding" }],
            }
          : propSchema;
      }

      if (events.length > 0) {
        const eventMap: Record<string, unknown> = {};
        for (const eventName of events) {
          eventMap[eventName] = { $ref: "#/$defs/ActionCall" };
        }
        properties.on = {
          type: "object",
          properties: eventMap,
          additionalProperties: false,
          description: "Declarative event bindings dispatching catalog actions.",
        };
      }

      const required = ["id", "component", ...zodRequired];

      components[name] = {
        type: "object",
        title: name,
        description: compDef.description,
        additionalProperties: false,
        properties,
        required,
        ...(compDef.category ? { "x-tone-category": compDef.category } : {}),
        "x-tone-whenToUse": compDef.whenToUse,
        ...(compDef.avoidWhen ? { "x-tone-avoidWhen": compDef.avoidWhen } : {}),
        "x-tone-slots": slots,
        "x-tone-events": events,
        "x-tone-bindableProps": bindableProps,
      };
      componentRefs.push({ $ref: `#/components/${name}` });
    }

    const actions: Record<string, ToneA2UIActionSchema> = {};
    for (const [name, actionDef] of Object.entries(definition.actions)) {
      actions[name] = {
        description: actionDef.description,
        ...(actionDef.whenToUse ? { whenToUse: actionDef.whenToUse } : {}),
        risk: actionDef.risk ?? "write",
        parameters: stripSchemaMeta(
          z.toJSONSchema(actionDef.params, { target: "draft-2020-12" }) as Record<string, unknown>
        ),
      };
    }

    const actionNames = Object.keys(definition.actions);

    return {
      $schema: "https://json-schema.org/draft/2020-12/schema",
      $id: schemaId,
      a2uiVersion: "1.0",
      catalogId,
      title: definition.name,
      version,
      description,
      rules,
      components,
      actions,
      $defs: {
        DataBinding: {
          description:
            "Dynamic JSON Pointer data binding compatible with A2UI (`path`) and Tone specs (`$state` / `$bindState`).",
          oneOf: [
            {
              type: "object",
              properties: { path: { type: "string", pattern: "^/" } },
              required: ["path"],
              additionalProperties: false,
            },
            {
              type: "object",
              properties: { $state: { type: "string", pattern: "^/" } },
              required: ["$state"],
              additionalProperties: false,
            },
            {
              type: "object",
              properties: { $bindState: { type: "string", pattern: "^/" } },
              required: ["$bindState"],
              additionalProperties: false,
            },
          ],
        },
        ActionCall: {
          type: "object",
          properties: {
            action:
              actionNames.length > 0
                ? { type: "string", enum: actionNames }
                : { type: "string", minLength: 1 },
            params: { type: "object", additionalProperties: true },
          },
          required: ["action"],
          additionalProperties: false,
        },
        Component: {
          oneOf: componentRefs,
        },
      },
    };
  };

  const prompt = (options?: TonePromptOptions): string => {
    const mode = options?.mode ?? "standalone";
    const schema = toJsonSchema();
    const lines: string[] = [
      `# ${definition.name} (v${version}) — Constrained Generative UI Prompt`,
      description,
      "",
      "## Output Contract",
      mode === "chat"
        ? "Respond concisely, and when emitting UI output a flat JSON spec (`{ root, elements, state }`) or RFC 6902 JSONL patches strictly constrained to the catalog below."
        : "Output ONLY a valid flat JSON UI spec (`{ root, elements, state }`) or newline-delimited RFC 6902 JSON Patch operations (`add`, `replace`, `remove`) strictly constrained to the catalog below.",
      "Do NOT invent components, HTML tags, arbitrary CSS, inline JS handlers (`onClick`, `dangerouslySetInnerHTML`), or undeclared actions.",
      "",
      "## Flat Spec Schema",
      "```json",
      JSON.stringify(
        {
          root: "root-card",
          state: { example: "value" },
          elements: {
            "root-card": {
              type: Object.keys(definition.components)[0] ?? "Card",
              props: {},
              children: [],
            },
          },
        },
        null,
        2
      ),
      "```",
      "",
      "## Reactivity, Visibility & Streaming Primitives",
      '- Read-only state binding: `{ "$state": "/json/pointer" }`',
      '- Two-way form control binding: `{ "$bindState": "/json/pointer" }` (use on bindable props)',
      '- String interpolation: `{ "$template": "Status: ${/status}" }`',
      '- Conditional prop value: `{ "$cond": { "$state": "/ok" }, "$then": "success", "$else": "warning" }`',
      '- Visibility (`visible`): supports `{ "$state": "/path" }`, `not`, `eq`, `neq`, `gt`, `gte`, `lt`, `lte` (including state-to-state `{ "$state": "/a", "gt": { "$state": "/b" } }`), plus `$and`, `$or`, `$not`.',
      '- Events (`on`): map component event names (e.g. `"press"`, `"change"`) to `{ "action": "<declaredAction>", "params": { ... } }`.',
      '- Watchers (`watch`): map a JSON Pointer state path (e.g. `"/form/country"`) to one or more declared actions fired when that state value changes.',
      '- Streaming patches: emit RFC 6902 JSONL lines with `op` in `"add" | "replace" | "remove"` (use `/elements/<id>/children/-` to append children).',
      "",
      "## Allowed Components",
    ];

    for (const [name, comp] of Object.entries(schema.components)) {
      lines.push(`### ${name}`);
      if (comp.category) {
        lines.push(`- Category: ${comp.category}`);
      }
      lines.push(`- Description: ${comp.description}`);
      lines.push(`- When to use: ${comp.whenToUse}`);
      if (comp.avoidWhen) {
        lines.push(`- Avoid when: ${comp.avoidWhen}`);
      }
      if (comp.slots.length > 0) {
        lines.push(`- Slots / Children: ${comp.slots.join(", ")}`);
      }
      if (comp.bindableProps.length > 0) {
        lines.push(`- Bindable props ($bindState): ${comp.bindableProps.join(", ")}`);
      }
      if (comp.events.length > 0) {
        lines.push(`- Emitted events (on): ${comp.events.join(", ")}`);
      }
      lines.push("- Props:");
      lines.push(...formatPropsBlock(comp.propsSchema));
      const example = definition.components[name]?.example;
      if (example) {
        lines.push(`- Example: \`${JSON.stringify(example)}\``);
      }
      lines.push("");
    }

    lines.push("## Allowed Actions");
    for (const [name, act] of Object.entries(schema.actions)) {
      lines.push(`### ${name}`);
      lines.push(`- Description: ${act.description}`);
      lines.push(
        act.risk === "destructive"
          ? "- Risk: destructive (requires human approval via onApprovalRequired before execution)"
          : `- Risk: ${act.risk}`
      );
      if (act.whenToUse) {
        lines.push(`- When to use: ${act.whenToUse}`);
      }
      lines.push("- Params:");
      lines.push(...formatPropsBlock(act.paramsSchema));
      lines.push("");
    }

    const combinedRules = [...rules, ...(options?.customRules ?? [])];
    if (combinedRules.length > 0) {
      lines.push("## Design & Security Guardrails");
      for (const rule of combinedRules) {
        lines.push(`- ${rule}`);
      }
      lines.push("");
    }

    return lines.join("\n").trimEnd();
  };

  return {
    name: definition.name,
    version,
    description,
    rules,
    components: definition.components,
    actions: definition.actions,
    hasComponent,
    hasAction,
    getActionRisk,
    validateProps,
    validateActionParams,
    validateSpec,
    toJsonSchema,
    toA2UICatalog,
    prompt,
  };
}

/**
 * Default Tone UI (`TN-BRAND-111`) Generative UI Catalog covering 26 components
 * (24 real Tone UI React components from `registry/systems/brands/tone/modules/` plus
 * `Stack` and `Text` semantic layout/typography primitives) across Layout/Surfaces,
 * Status/Feedback, Inputs/Controls, and Navigation.
 */
export const toneCatalog = defineToneCatalog({
  name: "Tone UI Generative Catalog",
  version: "12.0.0",
  description:
    "Tone UI (TN-BRAND-111) production constrained catalog backed by real Tone React components and semantic --tone-* tokens.",
  rules: [
    "Never put glass blur surfaces on ordinary layout cards; use `default` or `subtle` Card variants.",
    "Reserve `destructive` tone/variant and `risk: destructive` actions strictly for irreversible operations or active errors.",
    'Bind editable controls (Input, Textarea, Switch, Checkbox, Slider, Select, SegmentedControl, Tabs, Accordion, Collapsible) with `{ $bindState: "/path" }` so dependent views stay live.',
    "Never emit unknown component names, raw HTML tags, `dangerouslySetInnerHTML`, `javascript:` URLs, or inline `on*` prop keys.",
  ],
  components: {
    // ── Layout & Surfaces ──────────────────────────────────────────────────
    Card: {
      category: "layout",
      props: z.object({
        title: z.string().optional().describe("Card heading rendered via ToneCardTitle"),
        description: z
          .string()
          .optional()
          .describe("Concise supporting description rendered via ToneCardDescription"),
        variant: z
          .enum(["default", "subtle"])
          .optional()
          .describe("ToneCard opaque surface hierarchy"),
        radius: z.enum(["md", "lg"]).optional().describe("Concentric outer radius step"),
        interactive: z.boolean().optional().describe("Enables interactive hover elevation"),
      }),
      slots: ["default"],
      description:
        "Primary structured container backed by ToneCard + Header/Title/Description/Content.",
      whenToUse: "Group cohesive form sections, status summaries, or interactive panels.",
      avoidWhen:
        "Avoid nesting Cards deeply for simple inline row spacing or vertical rhythm; use Stack instead.",
      example: {
        type: "Card",
        props: { title: "Release Settings", variant: "default" },
        children: ["project-input", "deploy-switch"],
      },
    },
    Stack: {
      category: "layout",
      props: z.object({
        direction: z.enum(["vertical", "horizontal"]).optional().describe("Flex axis"),
        gap: z.enum(["xs", "sm", "md", "lg"]).optional().describe("Semantic spacing token step"),
        align: z
          .enum(["start", "center", "end", "stretch"])
          .optional()
          .describe("Cross-axis alignment"),
        justify: z.enum(["start", "between", "end"]).optional().describe("Main-axis distribution"),
        wrap: z.boolean().optional().describe("Allow flex wrapping on narrow viewports"),
      }),
      slots: ["default"],
      description:
        "Semantic Tone layout container for arranging child elements with consistent rhythm.",
      whenToUse: "Arrange form fields vertically or align action buttons and badges horizontally.",
      avoidWhen:
        "Avoid using Stack alone when a titled bordered surface or card elevation is needed; use Card instead.",
    },
    Text: {
      category: "layout",
      props: z.object({
        content: z.string().describe("Plain text content (supports $state and $template bindings)"),
        variant: z
          .enum(["body", "caption", "heading", "muted", "mono"])
          .optional()
          .describe("Tone typography hierarchy"),
        as: z.enum(["p", "span", "h2", "h3"]).optional().describe("Semantic HTML text element"),
      }),
      description: "Read-only semantic typography element styled exclusively with --tone-* tokens.",
      whenToUse: "Display live reactive state summaries, metric values, or concise explanations.",
      avoidWhen:
        "Avoid using Text for interactive buttons, status badges, or field labels; use Button, Badge, or Label instead.",
    },
    Label: {
      category: "layout",
      props: z.object({
        text: z.string().min(1).describe("Accessible label text"),
        htmlFor: z.string().optional().describe("Associated form control ID"),
        required: z.boolean().optional().describe("Displays a semantic required asterisk"),
        optionalLabel: z
          .string()
          .optional()
          .describe('Muted optional qualifier (e.g. "(optional)")'),
        disabled: z.boolean().optional().describe("Matches disabled control styling"),
      }),
      description: "Standalone accessible form label backed by real ToneLabel.",
      whenToUse:
        "Label standalone control clusters, custom input rows, or read-only property groups.",
      avoidWhen:
        "Avoid duplicating Label above Input, Textarea, or Select when their built-in label prop is already provided.",
    },
    Separator: {
      category: "layout",
      props: z.object({
        orientation: z.enum(["horizontal", "vertical"]).optional().describe("Divider orientation"),
        label: z.string().optional().describe("Optional centered horizontal divider label"),
        decorative: z
          .boolean()
          .optional()
          .describe('Marks separator as decorative (`role="none"`)'),
      }),
      description: "Hairline section divider backed by real Base UI ToneSeparator.",
      whenToUse: "Separate distinct subsections inside a Card or Stack.",
      avoidWhen:
        "Avoid placing consecutive Separators or separating every individual form field; rely on Stack gap instead.",
    },
    Collapsible: {
      category: "layout",
      props: z.object({
        trigger: z.string().min(1).describe("Clickable disclosure trigger heading"),
        open: z
          .boolean()
          .optional()
          .describe("Controlled disclosure open state (bind with $bindState)"),
        defaultOpen: z.boolean().optional().describe("Initial open state when uncontrolled"),
      }),
      slots: ["default"],
      bindableProps: ["open"],
      events: ["change"],
      description: "Single expandable disclosure panel backed by real Base UI ToneCollapsible.",
      whenToUse: "Hide secondary configuration, advanced options, or diagnostic detail on demand.",
      avoidWhen:
        "Avoid stacking many independent Collapsible items for a single-open FAQ list; use Accordion instead.",
    },

    // ── Status & Feedback ──────────────────────────────────────────────────
    Alert: {
      category: "feedback",
      props: z.object({
        tone: z
          .enum(["neutral", "info", "success", "warning", "destructive", "ai"])
          .optional()
          .describe("Semantic feedback polarity"),
        title: z.string().optional().describe("Bold alert heading"),
        message: z.string().optional().describe("Alert body message"),
        dismissible: z.boolean().optional().describe("Allows user dismissal"),
      }),
      slots: ["default"],
      events: ["dismiss"],
      description: "Inline semantic feedback alert backed by real ToneAlert.",
      whenToUse:
        "Surface validation warnings, budget threshold breaches, success confirmations, or AI notes.",
      avoidWhen:
        "Avoid using Alert for full-width top-of-page announcements (use Banner) or editorial docs callouts (use Callout).",
    },
    Callout: {
      category: "feedback",
      props: z.object({
        tone: z
          .enum(["neutral", "info", "success", "warning", "destructive", "ai"])
          .optional()
          .describe("Unified semantic notice tone aligned 1:1 with ToneAlert"),
        title: z.string().optional().describe("Optional callout title"),
        message: z.string().optional().describe("Callout body copy"),
        cite: z.string().optional().describe("Citation attribution rendered under callout content"),
        collapsible: z.boolean().optional().describe("Allows collapsing the callout body"),
        open: z
          .boolean()
          .optional()
          .describe("Controlled open state when collapsible (bind with $bindState)"),
        defaultOpen: z.boolean().optional().describe("Initial open state when collapsible"),
      }),
      slots: ["default"],
      bindableProps: ["open"],
      events: ["change"],
      description: "Semantic notice callout block backed by real ToneCallout.",
      whenToUse:
        "Highlight tips, caveats, AI rationale notes, or cited quotes inside structured content.",
      avoidWhen:
        "Avoid using Callout for transient form errors or critical blocking alerts; use Alert instead.",
    },
    Banner: {
      category: "feedback",
      props: z.object({
        tone: z
          .enum(["neutral", "info", "success", "warning", "destructive", "ai"])
          .optional()
          .describe("Semantic banner tone"),
        title: z.string().optional().describe("Concise announcement title"),
        message: z.string().optional().describe("Supporting announcement detail"),
        dismissible: z.boolean().optional().describe("Shows a dismiss button"),
        sticky: z.boolean().optional().describe("Sticks banner to the top of its scroll container"),
      }),
      slots: ["default"],
      events: ["dismiss"],
      description: "Full-width announcement strip backed by real ToneBanner.",
      whenToUse:
        "Communicate workspace-wide notices, maintenance windows, or environment status across the top edge.",
      avoidWhen:
        "Avoid placing Banner inside narrow cards or next to individual inputs; use Alert or Badge instead.",
    },
    Badge: {
      category: "feedback",
      props: z.object({
        label: z.string().describe("Compact status or metadata label"),
        tone: z
          .enum(["neutral", "accent", "info", "success", "warning", "destructive", "ai"])
          .optional()
          .describe(
            "Pure semantic tone (chromeless 1.5px linear icon; monochrome default, exception-only hue on warning/destructive)"
          ),
        icon: z
          .enum([
            "check",
            "link",
            "pause",
            "clock",
            "info",
            "cpu",
            "shield",
            "sliders",
            "warning",
            "error",
            "up",
            "down",
            "none",
          ])
          .optional()
          .describe(
            "Optional optical 1.5px linear micro-icon override (replaces retired status dots)"
          ),
      }),
      description:
        "Chromeless 1.5px iconic inline status indicator or pure neutral metadata chip backed by real ToneBadge (zero pastel boxes, zero dots).",
      whenToUse:
        "Display live state indicators with meaningful 1.5px icons or neutral metadata chips.",
      avoidWhen:
        "Avoid placing long sentences, pastel colored boxes, or primary actions inside Badge; use Alert or Button instead.",
    },
    Progress: {
      category: "feedback",
      props: z.object({
        value: z.number().min(0).optional().describe("Completed amount along [0, max]"),
        max: z.number().positive().optional().describe("Maximum completion value (default 100)"),
        indeterminate: z.boolean().optional().describe("Renders indeterminate loading motion"),
        tone: z
          .enum(["neutral", "accent", "info", "success", "warning", "destructive", "ai"])
          .optional()
          .describe("Progress fill polarity"),
        size: z.enum(["sm", "md"]).optional().describe("Track thickness step"),
        label: z.string().optional().describe("Visible progress label"),
        showValue: z.boolean().optional().describe("Displays live percentage via rolling number"),
        ariaLabel: z.string().optional().describe("Accessible label when label is omitted"),
      }),
      description: "Determinate or indeterminate task progress bar backed by real ToneProgress.",
      whenToUse: "Track file uploads, multi-step jobs, build pipelines, or streaming generation.",
      avoidWhen:
        "Avoid using Progress for static resource quota gauges with thresholds; use Meter instead.",
    },
    Meter: {
      category: "feedback",
      props: z.object({
        value: z.number().describe("Measured scalar value within [min, max]"),
        min: z.number().optional().describe("Lower bound (default 0)"),
        max: z.number().optional().describe("Upper bound (default 100)"),
        label: z.string().optional().describe("Visible gauge label"),
        showValue: z.boolean().optional().describe("Displays formatted percentage"),
        tone: z
          .enum([
            "neutral",
            "accent",
            "info",
            "success",
            "warning",
            "destructive",
            "ai",
            "usage",
            "completion",
          ])
          .optional()
          .describe("Semantic or directional (usage/completion) threshold fill polarity"),
        size: z.enum(["sm", "md"]).optional().describe("Track height step"),
        segments: z
          .number()
          .int()
          .min(2)
          .max(24)
          .optional()
          .describe("Optional discrete etched hardware-gauge segments"),
        thresholds: z
          .array(
            z.object({
              value: z.number(),
              tone: z
                .enum(["neutral", "accent", "info", "success", "warning", "destructive", "ai"])
                .optional(),
              label: z.string().optional(),
            })
          )
          .optional()
          .describe("Precision quota threshold markers"),
        ariaLabel: z.string().optional().describe("Accessible label when label is omitted"),
      }),
      description: "Scalar quota & capacity gauge backed by real Base UI ToneMeter.",
      whenToUse:
        "Visualize storage consumption, token budget usage, or CPU/memory utilization against quotas.",
      avoidWhen:
        "Avoid using Meter for indeterminate loading or ongoing async task progress; use Progress or Skeleton instead.",
    },
    Skeleton: {
      category: "feedback",
      props: z.object({
        variant: z
          .enum(["default", "text", "circle"])
          .optional()
          .describe("Placeholder geometry preset"),
        rounded: z.enum(["sm", "md", "lg", "full"]).optional().describe("Corner radius token step"),
        lines: z
          .number()
          .int()
          .min(1)
          .max(8)
          .optional()
          .describe("Line count when variant is text"),
      }),
      description: "Loading placeholder shimmer backed by real ToneSkeleton.",
      whenToUse: "Reserve layout geometry while streaming or fetching asynchronous content.",
      avoidWhen:
        "Avoid rendering Skeleton when actual data is already available or when a numeric progress percentage is known.",
    },
    Kbd: {
      category: "feedback",
      props: z.object({
        keys: z.string().min(1).describe("Keycap label such as ⌘K, Enter, or Shift"),
        inverted: z
          .boolean()
          .optional()
          .describe("Inverted contrast styling for dark/solid button surfaces"),
      }),
      description: "Keyboard shortcut keycap backed by real ToneKbd.",
      whenToUse: "Document keyboard shortcuts alongside hints, commands, or quick actions.",
      avoidWhen:
        "Avoid using Kbd as a clickable button or status tag; use Button or Badge instead.",
    },
    Avatar: {
      category: "feedback",
      props: z.object({
        name: z.string().min(1).describe("Entity or person name used for initials and alt text"),
        src: z.string().optional().describe("Optional safe image URL"),
        seed: z.string().optional().describe("Deterministic palette hash seed"),
        size: z.enum(["xs", "sm", "md", "lg", "xl"]).optional().describe("Physical avatar size"),
        shape: z.enum(["circle", "squircle"]).optional().describe("Avatar silhouette"),
        status: z
          .enum(["online", "busy", "away", "offline"])
          .optional()
          .describe("Presence indicator dot"),
        statusLabel: z.string().optional().describe("Screen-reader label for presence status"),
        showInitials: z.boolean().optional().describe("Display extracted initials on fallback"),
      }),
      description: "Identity & presence avatar backed by real Base UI ToneAvatar.",
      whenToUse: "Represent users, reviewers, agents, or workspaces with optional presence dots.",
      avoidWhen:
        "Avoid using Avatar for generic UI icons or status-only indicators; use Badge instead.",
    },

    // ── Inputs & Controls ──────────────────────────────────────────────────
    Button: {
      category: "input",
      props: z.object({
        label: z.string().min(1).describe("Action button label"),
        variant: z
          .enum(["primary", "secondary", "ghost", "destructive", "link", "accent"])
          .optional()
          .describe("ToneButton 6-variant visual hierarchy"),
        size: z.enum(["xs", "sm", "md", "lg"]).optional().describe("Control height token"),
        disabled: z.boolean().optional().describe("Disables user interaction"),
        loading: z.boolean().optional().describe("Shows Tone spinner and blocks clicks"),
        type: z.enum(["button", "submit", "reset"]).optional().describe("Native HTML button type"),
      }),
      events: ["press"],
      description: "Interactive button backed by ToneButton with optical bevel and tactile states.",
      whenToUse: "Trigger `setState`, form submission, or declared host actions via `on.press`.",
      avoidWhen:
        "Avoid using Button for persistent boolean settings (use Switch) or view mode selectors (use SegmentedControl or Tabs).",
    },
    Input: {
      category: "input",
      props: z.object({
        label: z.string().optional().describe("Accessible ToneLabel paired via htmlFor"),
        value: z
          .string()
          .optional()
          .describe("Controlled value (bind with $bindState for two-way sync)"),
        placeholder: z.string().optional().describe("Placeholder hint"),
        type: z
          .enum(["text", "email", "number", "password", "search", "url"])
          .optional()
          .describe("Input control type"),
        size: z.enum(["sm", "md", "lg"]).optional().describe("ToneInput height step"),
        surface: z
          .enum(["default", "ghost"])
          .optional()
          .describe("Input trough or inline ghost surface"),
        disabled: z.boolean().optional().describe("Disables editing"),
        clearable: z.boolean().optional().describe("Shows clear button when non-empty"),
        error: z
          .union([z.string(), z.boolean()])
          .optional()
          .describe("Inline validation error message or state"),
        name: z.string().optional().describe("Form field name"),
        ariaLabel: z.string().optional().describe("Accessible label when visible label is omitted"),
      }),
      bindableProps: ["value"],
      events: ["change", "clear"],
      description:
        "Single-line text input backed by real ToneInput (and ToneLabel when `label` is set).",
      whenToUse: "Collect free-form text, names, emails, or filter queries bound via `$bindState`.",
      avoidWhen:
        "Avoid using Input for multi-line descriptions or release notes; use Textarea instead.",
    },
    Textarea: {
      category: "input",
      props: z.object({
        label: z.string().optional().describe("Accessible ToneLabel paired via htmlFor"),
        value: z.string().optional().describe("Controlled multi-line value (bind with $bindState)"),
        placeholder: z.string().optional().describe("Placeholder hint"),
        rows: z.number().int().min(1).max(24).optional().describe("Visible text rows"),
        maxLength: z.number().int().min(1).optional().describe("Optional character limit"),
        showCount: z.boolean().optional().describe("Displays live tabular character counter"),
        size: z.enum(["sm", "md", "lg"]).optional().describe("Padding and height preset"),
        surface: z
          .enum(["default", "ghost"])
          .optional()
          .describe("Textarea trough or inline ghost surface"),
        disabled: z.boolean().optional().describe("Disables editing"),
        error: z
          .union([z.string(), z.boolean()])
          .optional()
          .describe("Inline validation error message or flag"),
        name: z.string().optional().describe("Form field name"),
        ariaLabel: z.string().optional().describe("Accessible label when visible label is omitted"),
      }),
      bindableProps: ["value"],
      events: ["change"],
      description:
        "Multi-line text area backed by real ToneTextarea (paired with ToneLabel when `label` is set).",
      whenToUse: "Collect release notes, prompts, incident summaries, or multi-sentence feedback.",
      avoidWhen:
        "Avoid using Textarea for short single-line values such as slugs, emails, or search queries; use Input instead.",
    },
    Switch: {
      category: "input",
      props: z.object({
        checked: z.boolean().optional().describe("Controlled toggle state (bind with $bindState)"),
        label: z.string().optional().describe("Inline setting label"),
        description: z.string().optional().describe("Secondary explanation under the switch label"),
        tone: z.enum(["primary", "accent"]).optional().describe("Active track color polarity"),
        disabled: z.boolean().optional().describe("Disables toggling"),
        ariaLabel: z.string().optional().describe("Accessible label when visible label is omitted"),
        name: z.string().optional().describe("Form field name"),
      }),
      bindableProps: ["checked"],
      events: ["change"],
      description: "Immediate boolean toggle backed by real Base UI ToneSwitch.",
      whenToUse: "Toggle binary preferences or feature flags that take effect immediately.",
      avoidWhen:
        "Avoid using Switch for multi-select checklists or terms-of-service consent inside a form; use Checkbox instead.",
    },
    Checkbox: {
      category: "input",
      props: z.object({
        checked: z
          .union([z.boolean(), z.literal("indeterminate")])
          .optional()
          .describe("Controlled checked or indeterminate state (bind with $bindState)"),
        label: z.string().optional().describe("Inline checkbox label"),
        description: z.string().optional().describe("Supporting description below label"),
        size: z.enum(["sm", "md", "lg"]).optional().describe("Physical checkbox size"),
        disabled: z.boolean().optional().describe("Disables toggling"),
        required: z.boolean().optional().describe("Marks checkbox required for form validation"),
        ariaLabel: z.string().optional().describe("Accessible label when visible label is omitted"),
        name: z.string().optional().describe("Form field name"),
        value: z.string().optional().describe("Submitted form value"),
      }),
      bindableProps: ["checked"],
      events: ["change"],
      description: "Boolean or tri-state checkbox backed by real Base UI ToneCheckbox.",
      whenToUse:
        "Confirm checklist prerequisites, accept terms, or select items in a form submission.",
      avoidWhen:
        "Avoid using Checkbox for live system switches that take effect immediately without submit; use Switch instead.",
    },
    Slider: {
      category: "input",
      props: z.object({
        value: z
          .union([z.number(), z.tuple([z.number(), z.number()])])
          .optional()
          .describe("Scalar number or [min, max] range tuple (bind with $bindState)"),
        min: z.number().optional().describe("Lower bound (default 0)"),
        max: z.number().optional().describe("Upper bound (default 100)"),
        step: z.number().positive().optional().describe("Step increment (default 1)"),
        label: z.string().optional().describe("Visible slider label"),
        tone: z.enum(["primary", "accent"]).optional().describe("Track fill polarity"),
        showValue: z.boolean().optional().describe("Shows current numeric readout"),
        marks: z
          .array(
            z.union([
              z.number(),
              z.object({
                value: z.number(),
                label: z.string().optional(),
              }),
            ])
          )
          .optional()
          .describe("Optional tick marks along horizontal track"),
        disabled: z.boolean().optional().describe("Disables slider adjustments"),
        name: z.string().optional().describe("Form field name"),
        ariaLabel: z.string().optional().describe("Accessible label when label is omitted"),
      }),
      bindableProps: ["value"],
      events: ["change"],
      description: "Continuous or stepped range slider backed by real Base UI ToneSlider.",
      whenToUse:
        "Adjust bounded numeric parameters such as canary traffic %, temperature, or budgets.",
      avoidWhen:
        "Avoid using Slider when unbounded exact numeric input is required; use Input with type='number' instead.",
    },
    Select: {
      category: "input",
      props: z.object({
        label: z
          .string()
          .optional()
          .describe("Accessible ToneLabel paired with the select trigger"),
        value: z.string().optional().describe("Selected option value (bind with $bindState)"),
        options: z
          .array(
            z.object({
              value: z.string(),
              label: z.string(),
              description: z.string().optional(),
              disabled: z.boolean().optional(),
            })
          )
          .min(1)
          .describe("Selectable options list"),
        placeholder: z.string().optional().describe("Placeholder text when nothing is selected"),
        size: z.enum(["sm", "md", "lg"]).optional().describe("Trigger height token"),
        disabled: z.boolean().optional().describe("Disables selection"),
        error: z
          .union([z.string(), z.boolean()])
          .optional()
          .describe("Validation error message or flag"),
        ariaLabel: z.string().optional().describe("Accessible label"),
        name: z.string().optional().describe("Hidden form input name"),
      }),
      bindableProps: ["value"],
      events: ["change"],
      description: "Single-choice dropdown menu backed by real Base UI ToneSelect.",
      whenToUse: "Choose one value from 3+ predefined options (regions, plans, environments).",
      avoidWhen:
        "Avoid using Select for 2–4 always-visible mutually exclusive modes; use SegmentedControl instead.",
    },

    // ── Navigation & Disclosure ────────────────────────────────────────────
    SegmentedControl: {
      category: "navigation",
      props: z.object({
        options: z
          .array(
            z.object({
              value: z.string(),
              label: z.string(),
              disabled: z.boolean().optional(),
            })
          )
          .min(1)
          .describe("Mutually exclusive segment choices"),
        value: z.string().optional().describe("Selected segment value (bind with $bindState)"),
        defaultValue: z.string().optional().describe("Initial segment value when uncontrolled"),
        size: z.enum(["sm", "md"]).optional().describe("Control height step"),
        fullWidth: z.boolean().optional().describe("Stretch evenly across parent width"),
        ariaLabel: z.string().optional().describe("Accessible radiogroup label"),
      }),
      bindableProps: ["value"],
      events: ["change"],
      description: "Compact mutually exclusive option switch backed by real ToneSegmentedControl.",
      whenToUse:
        "Switch between 2–5 short sibling modes (e.g. Preview/Code, Day/Week/Month, Staging/Prod).",
      avoidWhen:
        "Avoid putting more than 5 items or verbose labels in SegmentedControl; use Select or Tabs instead.",
    },
    Tabs: {
      category: "navigation",
      props: z.object({
        items: z
          .array(
            z.object({
              value: z.string(),
              label: z.string(),
              badge: z.union([z.string(), z.number()]).optional(),
              disabled: z.boolean().optional(),
              content: z.string().optional(),
            })
          )
          .min(1)
          .describe("Ordered tab items (optional inline `content` renders inside ToneTabPanel)"),
        value: z.string().optional().describe("Active tab value (bind with $bindState)"),
        defaultValue: z.string().optional().describe("Initial active tab when uncontrolled"),
        orientation: z.enum(["horizontal", "vertical"]).optional().describe("Tab list axis"),
        size: z.enum(["sm", "md"]).optional().describe("Tab item height step"),
        ariaLabel: z.string().optional().describe("Accessible tablist label"),
      }),
      slots: ["default"],
      bindableProps: ["value"],
      events: ["change"],
      description: "Accessible tabbed navigation backed by real Base UI ToneTabs and ToneTabPanel.",
      whenToUse:
        "Organize sibling views or detail panes (Overview, Logs, Settings) within one workspace.",
      avoidWhen:
        "Avoid using Tabs for binary on/off toggles or sequential multi-step wizards; use Switch or Stack instead.",
    },
    Accordion: {
      category: "navigation",
      props: z.object({
        items: z
          .array(
            z.object({
              id: z.string().min(1),
              title: z.string().min(1),
              meta: z.string().optional(),
              content: z.string(),
              disabled: z.boolean().optional(),
            })
          )
          .min(1)
          .describe("Collapsible accordion sections"),
        type: z
          .enum(["single", "multiple"])
          .optional()
          .describe("Whether one or multiple sections may stay open concurrently"),
        value: z.array(z.string()).optional().describe("Open section IDs (bind with $bindState)"),
        defaultValue: z
          .array(z.string())
          .optional()
          .describe("Initial open section IDs when uncontrolled"),
      }),
      bindableProps: ["value"],
      events: ["change"],
      description:
        "Multi-section progressive disclosure list backed by real Base UI ToneAccordion.",
      whenToUse:
        "Present FAQs, grouped diagnostics, or collapsible policy sections without cluttering the viewport.",
      avoidWhen:
        "Avoid using Accordion for top-level sibling page switching (use Tabs) or a single toggleable panel (use Collapsible).",
    },
    Breadcrumb: {
      category: "navigation",
      props: z.object({
        items: z
          .array(
            z.object({
              label: z.string().min(1),
              href: z.string().optional(),
            })
          )
          .min(1)
          .describe("Hierarchical trail from root to current page"),
        maxItems: z
          .number()
          .int()
          .min(3)
          .optional()
          .describe("Collapse middle items into an ellipsis menu when exceeded"),
        ariaLabel: z.string().optional().describe("Accessible navigation landmark label"),
      }),
      events: ["navigate"],
      description: "Hierarchical location trail backed by real ToneBreadcrumb.",
      whenToUse: "Show parent/child drill-in hierarchy and let users jump back to ancestor scopes.",
      avoidWhen:
        "Avoid using Breadcrumb for flat peer views or primary navigation tabs; use Tabs instead.",
    },
  },
  actions: {
    setState: {
      risk: "write",
      params: z.object({
        statePath: z
          .string()
          .startsWith("/")
          .describe("RFC 6901 JSON Pointer path in shared state"),
        value: z.unknown().describe("Next value to assign at statePath"),
      }),
      description: "Updates a shared state value at the given JSON Pointer path.",
      whenToUse: "Mutate local UI state directly on button press or inside a watch reaction.",
    },
    toggleState: {
      risk: "write",
      params: z.object({
        statePath: z
          .string()
          .startsWith("/")
          .describe("JSON Pointer path to a boolean state entry"),
      }),
      description: "Inverts a boolean state value at the given JSON Pointer path.",
      whenToUse: "Toggle visibility flags or booleans from a Button press.",
    },
    resetState: {
      risk: "write",
      params: z.object({
        statePath: z
          .string()
          .startsWith("/")
          .optional()
          .describe("Optional sub-path to reset; omits to reset entire state"),
        value: z.unknown().optional().describe("Optional replacement value for reset"),
      }),
      description: "Resets a specific state path or restores the initial state snapshot.",
      whenToUse: "Clear form inputs or revert staged edits.",
    },
    submitForm: {
      risk: "write",
      params: z.object({
        formId: z.string().min(1).describe("Logical identifier for the submitted form"),
        payload: z
          .record(z.string(), z.unknown())
          .optional()
          .describe("Resolved form payload from $state bindings"),
      }),
      description: "Dispatches a structured form submission to the host application handler.",
      whenToUse: "Wire primary CTA buttons to submit user-edited state to host logic.",
    },
    notify: {
      risk: "read",
      params: z.object({
        title: z.string().min(1).describe("Notification title"),
        message: z.string().optional().describe("Optional notification detail"),
        tone: z
          .enum(["neutral", "info", "success", "warning", "destructive", "ai"])
          .optional()
          .describe("Semantic tone of the notification"),
      }),
      description: "Emits a host application notification event.",
      whenToUse: "Inform the user of completed actions or watched threshold crossings.",
    },
    trackChange: {
      risk: "read",
      params: z.object({
        field: z.string().min(1).describe("Logical name or path of the changed state field"),
        value: z.unknown().optional().describe("Current resolved field value"),
        previousValue: z.unknown().optional().describe("Previous field value"),
        reason: z.string().optional().describe("Optional context for the audit/watch callback"),
      }),
      description: "Reports reactive state transitions from `watch` listeners to the host app.",
      whenToUse: "Attach to `watch` entries to synchronize or audit dependent state changes.",
    },
    navigate: {
      risk: "read",
      params: z.object({
        to: z.string().min(1).describe("Target route path or safe destination identifier"),
        label: z.string().optional().describe("Optional human-readable destination label"),
      }),
      description: "Requests non-destructive navigation to another view or ancestor scope.",
      whenToUse: "Wire Breadcrumb items or secondary link buttons to host router navigation.",
    },
    deleteResource: {
      risk: "destructive",
      params: z.object({
        resourceType: z.string().min(1).describe("Domain entity type (e.g. deployment, apiKey)"),
        resourceId: z.string().min(1).describe("Unique identifier of the resource to delete"),
        reason: z.string().optional().describe("Audit reason shown during human approval"),
      }),
      description:
        "Permanently deletes a host application resource. Always gated by human approval.",
      whenToUse:
        "Wire explicit destructive buttons (`variant: destructive`) for irreversible deletions.",
    },
  },
});

export type DefaultToneCatalog = typeof toneCatalog;
