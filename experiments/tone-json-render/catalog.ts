import { z } from "zod";
import {
  isDynamicExpression,
  isPlainObject,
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
  | "INVALID_SPEC";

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
  readonly description: string;
  readonly whenToUse: string;
  readonly whenNotToUse?: string;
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

export interface ToneCatalogJsonSchema {
  readonly name: string;
  readonly version: string;
  readonly components: Record<
    string,
    {
      readonly description: string;
      readonly whenToUse: string;
      readonly whenNotToUse?: string;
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
      readonly paramsSchema: Record<string, unknown>;
    }
  >;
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
const URL_PROP_KEYS = new Set(["href", "src", "action", "formAction"]);
const DANGEROUS_URL_RE = /^\s*(?:javascript|vbscript|data\s*:\s*text\/html)\s*:/i;

/**
 * Recursively scans a raw JSON prop object for forbidden/unsafe keys
 * (`dangerouslySetInnerHTML`, `on*` inline handlers, `__proto__`, `constructor`,
 * `prototype`, `render`, `asChild`, or dangerous `javascript:` URLs).
 */
export function findForbiddenPropViolation(value: unknown, path = ""): string | null {
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const hit = findForbiddenPropViolation(value[i], `${path}[${i}]`);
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
    if (URL_PROP_KEYS.has(key) && typeof entry === "string" && DANGEROUS_URL_RE.test(entry)) {
      return `Unsafe URL scheme in prop "${keyPath}" is blocked by catalog security policy.`;
    }
    const nested = findForbiddenPropViolation(entry, keyPath);
    if (nested) return nested;
  }

  return null;
}

function containsDynamicExpression(value: unknown): boolean {
  if (isDynamicExpression(value)) return true;
  if (Array.isArray(value)) {
    return value.some(containsDynamicExpression);
  }
  if (isPlainObject(value)) {
    return Object.values(value).some(containsDynamicExpression);
  }
  return false;
}

function formatJsonSchemaType(schema: Record<string, unknown>): string {
  if (Array.isArray(schema.enum)) {
    return schema.enum.map((v) => JSON.stringify(v)).join(" | ");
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
 * scenario guidance (`description`, `whenToUse`), declared actions, and automatic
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
      const allowedKeys = new Set(Object.keys(strictSchema.shape));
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
      for (const [key, val] of Object.entries(rawProps)) {
        if (containsDynamicExpression(val)) continue;
        const fieldSchema = strictSchema.shape[key];
        if (!fieldSchema) continue;
        const parsedField = z.safeParse(fieldSchema, val);
        if (!parsedField.success) {
          for (const issue of parsedField.error.issues) {
            const subPath = issue.path.length > 0 ? `${key}.${issue.path.join(".")}` : key;
            issues.push(`${subPath}: ${issue.message}`);
          }
        }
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

    // Cycle detection across reachable element graph
    const visiting = new Set<string>();
    const visited = new Set<string>();
    const detectCycle = (nodeId: string) => {
      if (visiting.has(nodeId)) {
        recordIssue("CYCLE_DETECTED", `Cycle detected in spec.elements involving "${nodeId}".`);
        return;
      }
      if (visited.has(nodeId)) return;
      visiting.add(nodeId);
      const el = spec.elements[nodeId];
      if (el?.children) {
        for (const childId of el.children) {
          if (Object.prototype.hasOwnProperty.call(spec.elements, childId)) {
            detectCycle(childId);
          }
        }
      }
      visiting.delete(nodeId);
      visited.add(nodeId);
    };
    detectCycle(spec.root);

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
        description: compDef.description,
        whenToUse: compDef.whenToUse,
        whenNotToUse: compDef.whenNotToUse,
        slots: compDef.slots ?? [],
        events: compDef.events ?? [],
        bindableProps: compDef.bindableProps ?? [],
        propsSchema: z.toJSONSchema(compDef.props) as Record<string, unknown>,
      };
    }

    const actionsSchema: ToneCatalogJsonSchema["actions"] = {};
    for (const [name, actionDef] of Object.entries(definition.actions)) {
      actionsSchema[name] = {
        description: actionDef.description,
        whenToUse: actionDef.whenToUse,
        paramsSchema: z.toJSONSchema(actionDef.params) as Record<string, unknown>,
      };
    }

    return {
      name: definition.name,
      version,
      components: componentsSchema,
      actions: actionsSchema,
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
      lines.push(`- Description: ${comp.description}`);
      lines.push(`- When to use: ${comp.whenToUse}`);
      if (comp.whenNotToUse) {
        lines.push(`- When NOT to use: ${comp.whenNotToUse}`);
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
    validateProps,
    validateActionParams,
    validateSpec,
    toJsonSchema,
    prompt,
  };
}

/**
 * Default Tone UI (`TN-BRAND-111`) Generative UI Catalog mapped directly to
 * Tone UI's real React components in `registry/systems/brands/tone/modules/ui/`.
 */
export const toneCatalog = defineToneCatalog({
  name: "Tone UI Generative Catalog",
  version: "12.0.0",
  description:
    "Tone UI (TN-BRAND-111) constrained catalog backed by real Tone React primitives and semantic --tone-* tokens.",
  rules: [
    "Never put glass blur surfaces on ordinary layout cards; prefer `default`, `subtle`, or `outline` Card variants.",
    "Reserve `destructive` tone/variant strictly for irreversible operations or active errors.",
    'Bind editable inputs, switches, and selects with `{ $bindState: "/path" }` so dependent badges/alerts stay live.',
    "Never emit unknown component names, HTML tags, `dangerouslySetInnerHTML`, or `on*` prop keys.",
  ],
  components: {
    Card: {
      props: z.object({
        title: z.string().optional().describe("Card heading rendered via ToneCardTitle"),
        description: z
          .string()
          .optional()
          .describe("Concise supporting description rendered via ToneCardDescription"),
        variant: z
          .enum(["default", "subtle", "outline", "soft"])
          .optional()
          .describe("ToneCard surface hierarchy"),
        radius: z.enum(["xl", "2xl", "3xl"]).optional().describe("Concentric outer radius step"),
        elevated: z
          .boolean()
          .optional()
          .describe("Applies elevated shadow depth on default surface"),
        interactive: z.boolean().optional().describe("Enables interactive hover elevation"),
      }),
      slots: ["default"],
      description:
        "Primary structured container backed by ToneCard + Header/Title/Description/Content.",
      whenToUse: "Group cohesive form sections, status summaries, or interactive panels.",
      whenNotToUse:
        "Do not nest deeply inside another Card for simple inline row spacing; use Stack instead.",
      example: {
        type: "Card",
        props: { title: "Release Settings", variant: "default" },
        children: ["project-input", "deploy-switch"],
      },
    },
    Stack: {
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
    },
    Text: {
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
    },
    Button: {
      props: z.object({
        label: z.string().min(1).describe("Action button label"),
        variant: z
          .enum([
            "primary",
            "accent",
            "secondary",
            "outline",
            "ghost",
            "soft",
            "soft-accent",
            "soft-danger",
            "destructive",
            "link",
          ])
          .optional()
          .describe("ToneButton visual hierarchy"),
        size: z.enum(["xs", "sm", "md", "lg"]).optional().describe("Control height token"),
        disabled: z.boolean().optional().describe("Disables user interaction"),
        loading: z.boolean().optional().describe("Shows Tone spinner and blocks clicks"),
        type: z.enum(["button", "submit", "reset"]).optional().describe("Native HTML button type"),
      }),
      events: ["press"],
      description: "Interactive button backed by ToneButton with optical bevel and tactile states.",
      whenToUse: "Trigger `setState`, form submission, or custom app actions via `on.press`.",
      whenNotToUse: "Do not use for boolean settings; use Switch instead.",
    },
    Input: {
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
        surface: z.enum(["default", "subtle", "ghost"]).optional().describe("Input trough surface"),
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
    },
    Switch: {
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
    },
    Select: {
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
        surface: z.enum(["default", "subtle", "ghost"]).optional().describe("Trigger surface"),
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
    },
    Alert: {
      props: z.object({
        tone: z
          .enum(["neutral", "info", "success", "warning", "danger", "destructive", "ai"])
          .optional()
          .describe("Semantic feedback polarity"),
        title: z.string().optional().describe("Bold alert heading"),
        message: z.string().optional().describe("Alert body message"),
        dismissible: z.boolean().optional().describe("Allows user dismissal"),
      }),
      slots: ["default"],
      events: ["dismiss"],
      description: "Inline semantic feedback callout backed by real ToneAlert.",
      whenToUse:
        "Surface validation warnings, budget threshold breaches, success confirmations, or AI notes.",
    },
    Badge: {
      props: z.object({
        label: z.string().describe("Compact status or metadata label"),
        tone: z
          .enum([
            "neutral",
            "default",
            "secondary",
            "outline",
            "accent",
            "info",
            "success",
            "warning",
            "danger",
            "destructive",
            "ai",
          ])
          .optional()
          .describe("Semantic badge color tone"),
        variant: z
          .enum(["soft", "outline", "solid", "plain"])
          .optional()
          .describe("Badge surface style"),
        dot: z.boolean().optional().describe("Prepends a status indicator dot"),
      }),
      description: "Compact status pill backed by real ToneBadge.",
      whenToUse: "Display live state tags, environment markers, or compact status indicators.",
    },
    Separator: {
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
    },
  },
  actions: {
    setState: {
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
      params: z.object({
        field: z.string().min(1).describe("Logical name or path of the changed state field"),
        value: z.unknown().optional().describe("Current resolved field value"),
        previousValue: z.unknown().optional().describe("Previous field value"),
        reason: z.string().optional().describe("Optional context for the audit/watch callback"),
      }),
      description: "Reports reactive state transitions from `watch` listeners to the host app.",
      whenToUse: "Attach to `watch` entries to synchronize or audit dependent state changes.",
    },
  },
});

export type DefaultToneCatalog = typeof toneCatalog;
