import { MAX_RENDER_NODES, MAX_SPEC_DEPTH } from "../constants.mjs";
import { CliUsageError, truncateText } from "../utils.mjs";
import {
  estimateTokenCount,
  hasOwn,
  isPlainJsonObject,
  normalizeGenUiCatalog,
} from "./catalog.mjs";

/**
 * @typedef {import("../cli.d.mts").GenUiPromptFormat} GenUiPromptFormat
 * @typedef {import("../cli.d.mts").GenUiPromptMode} GenUiPromptMode
 * @typedef {import("../cli.d.mts").GenUiCatalogComponentSchema} GenUiCatalogComponentSchema
 * @typedef {import("../cli.d.mts").GenUiCatalogInput} GenUiCatalogInput
 * @typedef {import("../cli.d.mts").CompileGenUiPromptOptions} CompileGenUiPromptOptions
 * @typedef {import("../cli.d.mts").CompiledGenUiPrompt} CompiledGenUiPrompt
 */

/**
 * @param {Record<string, unknown>} schema
 * @returns {string}
 */
function formatJsonSchemaTypeCompact(schema) {
  if (Array.isArray(schema.enum)) {
    return schema.enum.map((v) => JSON.stringify(v)).join(" | ");
  }
  if (hasOwn(schema, "const")) {
    return JSON.stringify(schema.const);
  }
  if (Array.isArray(schema.anyOf)) {
    return schema.anyOf
      .map((sub) => (isPlainJsonObject(sub) ? formatJsonSchemaTypeCompact(sub) : "unknown"))
      .join(" | ");
  }
  if (Array.isArray(schema.oneOf)) {
    return schema.oneOf
      .map((sub) => (isPlainJsonObject(sub) ? formatJsonSchemaTypeCompact(sub) : "unknown"))
      .join(" | ");
  }
  if (schema.type === "array") {
    if (Array.isArray(schema.prefixItems)) {
      const tupleItems = schema.prefixItems.map((sub) =>
        isPlainJsonObject(sub) ? formatJsonSchemaTypeCompact(sub) : "unknown"
      );
      return `[${tupleItems.join(", ")}]`;
    }
    const items = isPlainJsonObject(schema.items)
      ? formatJsonSchemaTypeCompact(schema.items)
      : "unknown";
    return items.includes(" | ") ? `(${items})[]` : `${items}[]`;
  }
  if (schema.type === "object") {
    if (isPlainJsonObject(schema.properties)) {
      const req = new Set(
        Array.isArray(schema.required)
          ? schema.required.filter(/** @returns {k is string} */ (k) => typeof k === "string")
          : []
      );
      const fields = Object.entries(schema.properties).map(([k, v]) => {
        const t = isPlainJsonObject(v) ? formatJsonSchemaTypeCompact(v) : "unknown";
        return `${k}${req.has(k) ? "" : "?"}: ${t}`;
      });
      return `{ ${fields.join("; ")} }`;
    }
    if (isPlainJsonObject(schema.additionalProperties)) {
      return `Record<string, ${formatJsonSchemaTypeCompact(schema.additionalProperties)}>`;
    }
    return "Record<string, unknown>";
  }
  if (schema.type === "integer") {
    return "number";
  }
  if (typeof schema.type === "string") {
    return schema.type;
  }
  return "unknown";
}

/**
 * @param {string | undefined} text
 * @param {number} [maxLen]
 * @returns {string}
 */
function compactOneLineDesc(text, maxLen = 96) {
  if (!text) return "";
  const cleaned = text.replace(/\s+/g, " ").trim();
  const sentenceEnd = cleaned.indexOf(". ");
  const firstSentence = sentenceEnd > 0 ? cleaned.slice(0, sentenceEnd + 1) : cleaned;
  return truncateText(firstSentence, maxLen);
}

/**
 * @param {Readonly<Record<string, unknown>> | undefined} jsonSchema
 * @returns {string}
 */
function formatCompactSignatureArgs(jsonSchema) {
  if (!isPlainJsonObject(jsonSchema) || !isPlainJsonObject(jsonSchema.properties)) {
    return "";
  }
  const req = new Set(
    Array.isArray(jsonSchema.required)
      ? jsonSchema.required.filter(/** @returns {k is string} */ (k) => typeof k === "string")
      : []
  );
  return Object.entries(jsonSchema.properties)
    .map(([propName, rawPropSchema]) => {
      const propSchema = isPlainJsonObject(rawPropSchema) ? rawPropSchema : {};
      const typeStr = formatJsonSchemaTypeCompact(propSchema);
      return `${propName}${req.has(propName) ? "" : "?"}: ${typeStr}`;
    })
    .join(", ");
}

/**
 * @param {Readonly<Record<string, unknown>> | undefined} jsonSchema
 * @returns {string[]}
 */
function formatVerbosePropsLines(jsonSchema) {
  if (!isPlainJsonObject(jsonSchema) || !isPlainJsonObject(jsonSchema.properties)) {
    return ["  - (no props)"];
  }
  const req = new Set(
    Array.isArray(jsonSchema.required)
      ? jsonSchema.required.filter(/** @returns {k is string} */ (k) => typeof k === "string")
      : []
  );
  const lines = Object.entries(jsonSchema.properties).map(([propName, rawPropSchema]) => {
    const propSchema = isPlainJsonObject(rawPropSchema) ? rawPropSchema : {};
    const typeStr = formatJsonSchemaTypeCompact(propSchema);
    const reqTag = req.has(propName) ? "required" : "optional";
    const desc = typeof propSchema.description === "string" ? ` — ${propSchema.description}` : "";
    return `  - \`${propName}\` (${typeStr}, ${reqTag})${desc}`;
  });
  return lines.length > 0 ? lines : ["  - (no props)"];
}

/**
 * Compiles a filtered, compact TS-signature (or verbose) feature-gated Tone GenUI system prompt.
 * @param {GenUiCatalogInput} catalogInput
 * @param {CompileGenUiPromptOptions} [options]
 * @returns {CompiledGenUiPrompt}
 */
export function compileGenUiPrompt(catalogInput, options = {}) {
  const catalog = normalizeGenUiCatalog(catalogInput);
  const format = options.format ?? "compact";
  const mode = options.mode ?? "standalone";

  if (format !== "compact" && format !== "verbose") {
    throw new CliUsageError(
      `Invalid --format "${String(format)}". Expected "compact" or "verbose".`
    );
  }
  if (mode !== "standalone" && mode !== "chat") {
    throw new CliUsageError(`Invalid --mode "${String(mode)}". Expected "standalone" or "chat".`);
  }

  const allEntries = Object.entries(catalog.components);
  const availableGroups = [
    ...new Set(allEntries.map(([, def]) => (def.category ?? "other").toLowerCase())),
  ];
  /** @type {Map<string, string>} */
  const canonicalComponentByLower = new Map(allEntries.map(([name]) => [name.toLowerCase(), name]));

  const requestedGroups = (options.groups ?? []).map((g) => g.trim().toLowerCase()).filter(Boolean);
  const requestedComponents = (options.components ?? []).map((c) => c.trim()).filter(Boolean);

  for (const grp of requestedGroups) {
    if (!availableGroups.includes(grp)) {
      throw new CliUsageError(
        `Unknown component group "${grp}". Available groups: ${availableGroups.join(", ")}.`
      );
    }
  }

  /** @type {Set<string>} */
  const explicitComponentSet = new Set();
  for (const rawComp of requestedComponents) {
    const match = canonicalComponentByLower.get(rawComp.toLowerCase());
    if (!match) {
      const suggestions = allEntries
        .map(([n]) => n)
        .filter((n) => n.toLowerCase().includes(rawComp.toLowerCase()))
        .slice(0, 6);
      const hint =
        suggestions.length > 0
          ? ` Did you mean: ${suggestions.join(", ")}?`
          : ` Available count: ${allEntries.length}.`;
      throw new CliUsageError(`Unknown catalog component "${rawComp}".${hint}`);
    }
    explicitComponentSet.add(match);
  }

  const groupSet = new Set(requestedGroups);
  const hasFilters = groupSet.size > 0 || explicitComponentSet.size > 0;

  const selectedEntries = hasFilters
    ? allEntries.filter(([name, def]) => {
        const cat = (def.category ?? "other").toLowerCase();
        return groupSet.has(cat) || explicitComponentSet.has(name);
      })
    : allEntries;

  if (selectedEntries.length === 0) {
    throw new CliUsageError("Filter matched 0 catalog components.");
  }

  const selectedComponents = selectedEntries.map(([name]) => name);
  const selectedGroups = [
    ...new Set(selectedEntries.map(([, def]) => (def.category ?? "other").toLowerCase())),
  ];
  const actionEntries = Object.entries(catalog.actions ?? {});
  const functionEntries = Object.entries(catalog.functions ?? {});

  const features = {
    slots: selectedEntries.some(([, def]) => Array.isArray(def.slots) && def.slots.length > 0),
    bindState: selectedEntries.some(
      ([, def]) => Array.isArray(def.bindableProps) && def.bindableProps.length > 0
    ),
    events: selectedEntries.some(([, def]) => Array.isArray(def.events) && def.events.length > 0),
    actions:
      selectedEntries.some(([, def]) => Array.isArray(def.events) && def.events.length > 0) &&
      actionEntries.length > 0,
    formValidation: selectedEntries.some(
      ([name, def]) => name === "Form" || (def.category ?? "").toLowerCase() === "input"
    ),
    functions: functionEntries.length > 0,
    dataOrCharts: selectedEntries.some(([, def]) => {
      const cat = (def.category ?? "").toLowerCase();
      return cat === "data" || cat === "charts";
    }),
    tabsSlotRouting: selectedComponents.includes("Tabs"),
  };

  const catalogName = catalog.name ?? "Tone UI Generative Catalog";
  const catalogVersion = catalog.version ?? "1.0.0";
  const includedActionNames = features.actions ? actionEntries.map(([name]) => name) : [];

  /** @type {string[]} */
  const lines = [];

  if (format === "compact") {
    lines.push(`# ${catalogName} (v${catalogVersion}) — Tone GenUI Prompt`);
    lines.push("");
    lines.push("## Contract");
    lines.push(
      mode === "chat"
        ? "Respond concisely in Markdown. Wrap UI output in a ```tone-ui fenced block containing a flat JSON Spec (`{ root, elements, state }`) or RFC 6902 JSONL patches (`add` | `replace` | `remove`)."
        : 'Output ONLY a valid flat JSON Spec (`{ root, elements, state }`) or newline-delimited RFC 6902 JSONL patches (`op: "add" | "replace" | "remove"`, `path`, `value`).'
    );

    const elemFields = ["type: string", "props: Record<string, unknown>"];
    if (features.slots) elemFields.push("children?: string[]");
    elemFields.push("visible?: VisibilityCondition");
    elemFields.push("repeat?: { statePath: string; key?: string }");
    if (features.tabsSlotRouting) elemFields.push("slot?: string");
    if (features.formValidation) elemFields.push("validate?: FieldValidationRule");
    if (features.actions) {
      elemFields.push(
        "on?: Record<string, ActionTrigger>",
        "watch?: Record<string, ActionTrigger>"
      );
    }
    lines.push(
      `Element: { ${elemFields.join("; ")} }${features.slots ? " (omit empty children)" : ""}.`
    );

    lines.push("");
    lines.push("## Expressions");
    lines.push(
      '- Read state: `{ $state: "/ptr" }` | Template: `{ $template: "${/ptr}" }` | Conditional: `{ $cond, $then, $else? }` | Loop: `repeat` with `{ $item: "" | "/field" }` & `{ $index: true }`.'
    );
    if (features.bindState) {
      lines.push(
        '- Two-way bind: `{ $bindState: "/ptr" }` on props marked `[bind: ...]` so controls stay reactive.'
      );
    }
    if (features.tabsSlotRouting) {
      lines.push(
        '- Tabs panel routing: set child `slot: "<tabValue>"` to route children into matching Tabs panels.'
      );
    }
    if (features.formValidation) {
      lines.push(
        "- Form validation (`validate`): declarative `required`, `minLength`, `maxLength`, `min`, `max`, `email`, `safeUrl` only (no RegExp)."
      );
    }
    if (features.actions) {
      lines.push(
        '- Events/Watch: `on.<event>` / `watch["/ptr"]` -> `{ action, params? }` (only declared actions below).'
      );
    }
    if (features.functions) {
      const fnNames = functionEntries.map(([name]) => name).join(", ");
      lines.push(`- Pure functions (\`$fn\`): \`{ $fn: "${fnNames}", args: [...] }\`.`);
    }
    if (features.dataOrCharts) {
      lines.push(
        "- Data & Charts: pass datasets inline via array props (`columns`, `rows`, `data`, `series`, `items`, `steps`); never split rows/points into child elements."
      );
    }

    lines.push("");
    lines.push(`## Components (${selectedEntries.length})`);

    /** @type {Map<string, Array<[string, GenUiCatalogComponentSchema]>>} */
    const grouped = new Map();
    for (const entry of selectedEntries) {
      const cat = (entry[1].category ?? "other").toLowerCase();
      const bucket = grouped.get(cat) ?? [];
      bucket.push(entry);
      grouped.set(cat, bucket);
    }

    for (const [cat, entries] of grouped.entries()) {
      lines.push(`### ${cat}`);
      for (const [name, def] of entries) {
        const sig = formatCompactSignatureArgs(def.propsSchema);
        /** @type {string[]} */
        const tags = [];
        if (Array.isArray(def.slots) && def.slots.length > 0) {
          tags.push(`slots:${def.slots.join(",")}`);
        }
        if (Array.isArray(def.bindableProps) && def.bindableProps.length > 0) {
          tags.push(`bind:${def.bindableProps.join(",")}`);
        }
        if (Array.isArray(def.events) && def.events.length > 0) {
          tags.push(`on:${def.events.join(",")}`);
        }
        const tagStr = tags.length > 0 ? ` [${tags.join("; ")}]` : "";
        const desc = compactOneLineDesc(def.description, 68);
        lines.push(`- \`${name}(${sig})\`${tagStr}${desc ? ` — ${desc}` : ""}`);
      }
    }

    if (features.actions) {
      lines.push("");
      lines.push(`## Actions (${actionEntries.length})`);
      for (const [name, def] of actionEntries) {
        const sig = formatCompactSignatureArgs(def.paramsSchema);
        const risk = def.risk ?? "write";
        const riskLabel = risk === "destructive" ? "destructive; approval required" : risk;
        const desc = compactOneLineDesc(def.description, 84);
        lines.push(`- \`${name}(${sig})\` [risk:${riskLabel}]${desc ? ` — ${desc}` : ""}`);
      }
    }

    lines.push("");
    lines.push("## Guardrails");
    lines.push(
      "- Allowlisted components & actions only; never emit raw HTML tags, arbitrary CSS, `dangerouslySetInnerHTML`, `__proto__`, `constructor`, `prototype`, `render`, `asChild`, inline `on*` props, or `javascript:`/`data:`/`vbscript:` URLs."
    );
    lines.push(
      `- Keep nesting <= ${MAX_SPEC_DEPTH} levels and rendered nodes <= ${MAX_RENDER_NODES}; never create element cycles.`
    );
    if (features.actions) {
      lines.push(
        "- Reserve `destructive` variants/actions for irreversible operations; they execute fail-closed behind approval."
      );
    }
  } else {
    lines.push(`# ${catalogName} (v${catalogVersion}) — Constrained Generative UI Prompt`);
    if (catalog.description) {
      lines.push(catalog.description);
    }
    lines.push("");
    lines.push("## Output Contract");
    lines.push(
      mode === "chat"
        ? "Respond concisely in Markdown, and wrap generated UI specs (`{ root, elements, state }`) or RFC 6902 JSONL patches inside a ```tone-ui fenced code block strictly constrained to the catalog below."
        : "Output ONLY a valid flat JSON UI spec (`{ root, elements, state }`) or newline-delimited RFC 6902 JSON Patch operations (`add`, `replace`, `remove`) strictly constrained to the catalog below."
    );
    lines.push(
      "Do NOT invent components, HTML tags, arbitrary CSS, inline JS handlers (`onClick`, `dangerouslySetInnerHTML`), or undeclared actions."
    );
    lines.push("");
    lines.push("## Reactivity, Visibility & Streaming Primitives");
    lines.push('- Read-only state binding: `{ "$state": "/json/pointer" }`');
    if (features.bindState) {
      lines.push('- Two-way form control binding: `{ "$bindState": "/json/pointer" }`');
    }
    lines.push('- String interpolation: `{ "$template": "Status: ${/status}" }`');
    lines.push(
      '- Conditional prop value: `{ "$cond": { "$state": "/ok" }, "$then": "success", "$else": "warning" }`'
    );
    lines.push(
      '- Loop iteration: `repeat: { "statePath": "/items", "key": "id" }` with `{ "$item": "/name" }` and `{ "$index": true }`.'
    );
    lines.push(
      '- Visibility (`visible`): supports `{ "$state": "/path" }`, `not`, `eq`, `neq`, `gt`, `gte`, `lt`, `lte`, plus `$and`, `$or`, `$not`.'
    );
    if (features.tabsSlotRouting) {
      lines.push(
        '- Tabs panel routing: attach `slot: "<tabValue>"` on child elements inside `Tabs`.'
      );
    }
    if (features.formValidation) {
      lines.push(
        "- Declarative field validation (`validate`): `required`, `minLength`, `maxLength`, `min`, `max`, `email`, `safeUrl` (never model-controlled RegExp)."
      );
    }
    if (features.actions) {
      lines.push(
        '- Events (`on`) & Watchers (`watch`): bind to `{ "action": "<declaredAction>", "params": { ... } }`.'
      );
    }
    if (features.functions) {
      lines.push(
        `- Pure compute functions (\`$fn\`): ${functionEntries.map(([n]) => `\`${n}\``).join(", ")}.`
      );
    }
    if (features.dataOrCharts) {
      lines.push(
        "- Inline array props: Data & chart components accept datasets inline (`columns`, `rows`, `data`, `series`, `items`, `steps`)."
      );
    }

    lines.push("");
    lines.push("## Allowed Components");
    for (const [name, def] of selectedEntries) {
      lines.push(`### ${name}`);
      if (def.category) lines.push(`- Category: ${def.category}`);
      if (def.description) lines.push(`- Description: ${def.description}`);
      if (def.whenToUse) lines.push(`- When to use: ${def.whenToUse}`);
      if (def.avoidWhen) lines.push(`- Avoid when: ${def.avoidWhen}`);
      if (Array.isArray(def.slots) && def.slots.length > 0) {
        lines.push(`- Slots / Children: ${def.slots.join(", ")}`);
      }
      if (Array.isArray(def.bindableProps) && def.bindableProps.length > 0) {
        lines.push(`- Bindable props ($bindState): ${def.bindableProps.join(", ")}`);
      }
      if (Array.isArray(def.events) && def.events.length > 0) {
        lines.push(`- Emitted events (on): ${def.events.join(", ")}`);
      }
      lines.push("- Props:");
      lines.push(...formatVerbosePropsLines(def.propsSchema));
      lines.push("");
    }

    if (features.actions) {
      lines.push("## Allowed Actions");
      for (const [name, def] of actionEntries) {
        const risk = def.risk ?? "write";
        lines.push(`### ${name}`);
        if (def.description) lines.push(`- Description: ${def.description}`);
        lines.push(
          `- Risk: ${risk}${risk === "destructive" ? " (requires fail-closed human approval)" : ""}`
        );
        if (def.whenToUse) lines.push(`- When to use: ${def.whenToUse}`);
        lines.push("- Params:");
        lines.push(...formatVerbosePropsLines(def.paramsSchema));
        lines.push("");
      }
    }

    lines.push("## Design & Security Guardrails");
    lines.push(
      "- Never emit unknown components, raw HTML tags, `dangerouslySetInnerHTML`, `__proto__`, `constructor`, `prototype`, `render`, `asChild`, inline `on*` props, or `javascript:`/`data:`/`vbscript:` URLs."
    );
    lines.push(
      `- Keep nesting depth <= ${MAX_SPEC_DEPTH} and expanded rendered nodes <= ${MAX_RENDER_NODES} with zero cycles.`
    );
  }

  const prompt = `${lines.join("\n").trimEnd()}\n`;
  return {
    format,
    mode,
    catalogName,
    catalogVersion,
    totalComponents: allEntries.length,
    selectedComponents,
    selectedGroups,
    actions: includedActionNames,
    features,
    chars: prompt.length,
    estimatedTokens: estimateTokenCount(prompt),
    prompt,
  };
}
