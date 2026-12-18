/**
 * Standard Google A2UI v1.0 Bidirectional Runtime Adapter (`@tone-ui/json-render/a2ui`).
 *
 * Agent -> Renderer:
 * - `createSurface`
 * - `surfaceUpdate` / `updateComponents` (supports wrapped `{ id, component: { Card: {...} } }`,
 *   flat discriminator `{ id, component: "Card", ... }`, and `{ id, type, props, children }`)
 * - `dataModelUpdate` / `updateDataModel` (RFC 6901 JSON Pointer incremental updates + v0.8 `contents`)
 * - `beginRendering` (sets `root` and activates surface rendering)
 * - `deleteSurface`
 *
 * Renderer -> Agent:
 * - `buildUserActionMessage(surfaceId, componentId, actionName, context, state, options)`
 * - Honors `sendDataModel` to attach sanitized surface data model snapshot
 *
 * Security invariants:
 * - Strictly blocks `__proto__`, `constructor`, `prototype` in pointers, keys, and payloads
 * - Strictly validates all URLs via `isSafeCatalogUrl` (blocking `javascript:`, `data:`, `vbscript:`)
 * - Multi-surface state isolation via `Map<string, InternalSurface>`
 */

import {
  FORBIDDEN_OBJECT_KEYS,
  FORBIDDEN_PROP_KEYS,
  getByPointer,
  isForbiddenObjectKey,
  isInlineEventHandlerProp,
  isPlainObject,
  isSafeCatalogUrl,
  MAX_SPEC_DEPTH,
  parseJsonPointer,
  removeByPointer,
  sanitizePlainValue,
  setByPointer,
  type ActionBinding,
  type RepeatSpec,
  type ToneActionHandler,
  type ToneSpec,
  type ToneSpecElement,
} from "../core/index.ts";
import type {
  A2UIActionContextEntry,
  A2UIActionDefinition,
  A2UIBeginRenderingPayload,
  A2UIChildrenSpec,
  A2UIComponentInput,
  A2UICreateSurfacePayload,
  A2UIDataModelContentEntry,
  A2UIDataModelUpdatePayload,
  A2UIDeleteSurfacePayload,
  A2UIDiagnostic,
  A2UIProcessBatchResult,
  A2UIProcessResult,
  A2UIServerMessage,
  A2UISurfaceUpdatePayload,
  A2UIUserActionMessage,
  A2UIUserActionOptions,
  ToneA2UIAdapter,
  ToneA2UIAdapterOptions,
  ToneA2UISurface,
} from "./types.ts";

const A2UI_URL_PROP_KEYS: ReadonlySet<string> = new Set([
  "href",
  "src",
  "url",
  "to",
  "formAction",
  "imageUrl",
  "avatarUrl",
  "iconUrl",
  "audioUrl",
  "videoUrl",
  "openUrl",
]);

const DANGEROUS_URL_SCHEME_RE = /^(?:javascript|data|vbscript):/i;

const DEFAULT_BINDABLE_PROPS: Readonly<Record<string, readonly string[]>> = {
  Input: ["value"],
  Textarea: ["value"],
  Select: ["value"],
  Checkbox: ["checked"],
  Switch: ["checked"],
  Slider: ["value"],
  ColorPicker: ["value", "format"],
  SegmentedControl: ["value"],
  Tabs: ["value"],
  Accordion: ["value"],
  Collapsible: ["open"],
  Callout: ["open"],
  Dialog: ["open"],
  Sheet: ["open"],
  Drawer: ["open"],
  ConfirmDialog: ["open"],
  // Standard A2UI catalog aliases
  TextField: ["text", "value"],
  CheckBox: ["value", "checked"],
  DateTimeInput: ["value"],
  MultipleChoice: ["selections", "value"],
};

export class A2UISecurityError extends Error {
  readonly code: "PROTOTYPE_POLLUTION" | "UNSAFE_URL" | "FORBIDDEN_PROP" | "INVALID_SURFACE_ID";

  constructor(
    code: "PROTOTYPE_POLLUTION" | "UNSAFE_URL" | "FORBIDDEN_PROP" | "INVALID_SURFACE_ID",
    message: string
  ) {
    super(message);
    this.name = "A2UISecurityError";
    this.code = code;
  }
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

function hasDangerousSchemeString(raw: string): boolean {
  const normalized = stripAsciiControlChars(raw).trim();
  return DANGEROUS_URL_SCHEME_RE.test(normalized);
}

/**
 * Recursively detects any own forbidden object keys (`__proto__`, `constructor`, `prototype`)
 * before sanitization so prototype-pollution attacks are actively rejected and reported.
 */
function findPrototypePollutionKey(value: unknown, path = "", depth = 0): string | null {
  if (depth > MAX_SPEC_DEPTH) return null;
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      const hit = findPrototypePollutionKey(value[i], `${path}[${i}]`, depth + 1);
      if (hit) return hit;
    }
    return null;
  }
  if (!isPlainObject(value)) return null;

  for (const key of Object.keys(value)) {
    const nextPath = path ? `${path}.${key}` : key;
    if (FORBIDDEN_OBJECT_KEYS.has(key)) {
      return nextPath;
    }
    const nested = findPrototypePollutionKey(value[key], nextPath, depth + 1);
    if (nested) return nested;
  }
  return null;
}

function isUrlPropKey(key: string, value: unknown): boolean {
  if (A2UI_URL_PROP_KEYS.has(key)) return true;
  if (key === "action" && typeof value === "string") return true;
  return false;
}

function validateSafeUrlValue(
  key: string,
  value: unknown,
  path: string,
  checkArbitraryDangerousSchemes: boolean
): string | null {
  if (typeof value !== "string") return null;
  if (isUrlPropKey(key, value)) {
    if (!isSafeCatalogUrl(value)) {
      return `Unsafe URL blocked at "${path}": "${value}".`;
    }
    return null;
  }
  if (checkArbitraryDangerousSchemes && hasDangerousSchemeString(value)) {
    return `Unsafe URL scheme blocked at "${path}": "${value}".`;
  }
  return null;
}

function scanValueSecurity(
  value: unknown,
  path: string,
  options: {
    readonly blockForbiddenProps: boolean;
    readonly checkArbitraryDangerousSchemes: boolean;
  },
  depth = 0
): {
  readonly code: "PROTOTYPE_POLLUTION" | "FORBIDDEN_PROP" | "UNSAFE_URL";
  readonly message: string;
  readonly path: string;
} | null {
  if (depth > MAX_SPEC_DEPTH) {
    return {
      code: "FORBIDDEN_PROP",
      path,
      message: `Maximum nesting depth exceeded (${MAX_SPEC_DEPTH}) at "${path || "(root)"}".`,
    };
  }

  if (
    typeof value === "string" &&
    options.checkArbitraryDangerousSchemes &&
    hasDangerousSchemeString(value)
  ) {
    return {
      code: "UNSAFE_URL",
      path: path || "(value)",
      message: `Unsafe URL scheme blocked at "${path || "(value)"}": "${value}".`,
    };
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      const hit = scanValueSecurity(value[i], `${path}[${i}]`, options, depth + 1);
      if (hit) return hit;
    }
    return null;
  }

  if (!isPlainObject(value)) return null;

  for (const key of Object.keys(value)) {
    const nextPath = path ? `${path}.${key}` : key;
    if (FORBIDDEN_OBJECT_KEYS.has(key)) {
      return {
        code: "PROTOTYPE_POLLUTION",
        path: nextPath,
        message: `Forbidden prototype key "${key}" blocked at "${nextPath}".`,
      };
    }
    if (options.blockForbiddenProps) {
      if (FORBIDDEN_PROP_KEYS.has(key)) {
        return {
          code: "FORBIDDEN_PROP",
          path: nextPath,
          message: `Forbidden prop "${key}" blocked at "${nextPath}".`,
        };
      }
      if (isInlineEventHandlerProp(key)) {
        return {
          code: "FORBIDDEN_PROP",
          path: nextPath,
          message: `Inline event handler prop "${key}" blocked at "${nextPath}".`,
        };
      }
    }

    const entry = value[key];
    const urlIssue = validateSafeUrlValue(
      key,
      entry,
      nextPath,
      options.checkArbitraryDangerousSchemes
    );
    if (urlIssue) {
      return {
        code: "UNSAFE_URL",
        path: nextPath,
        message: urlIssue,
      };
    }

    const nested = scanValueSecurity(entry, nextPath, options, depth + 1);
    if (nested) return nested;
  }

  return null;
}

function normalizePointerPath(rawPath: string | undefined): string {
  if (!rawPath || rawPath === "/" || rawPath === "") return "";
  return rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
}

function isBindableProp(
  componentType: string,
  propName: string,
  bindableMap: Readonly<Record<string, readonly string[]>>
): boolean {
  const configured = Object.hasOwn(bindableMap, componentType)
    ? bindableMap[componentType]
    : undefined;
  if (Array.isArray(configured) && configured.includes(propName)) return true;
  const defaults = Object.hasOwn(DEFAULT_BINDABLE_PROPS, componentType)
    ? DEFAULT_BINDABLE_PROPS[componentType]
    : undefined;
  return Array.isArray(defaults) ? defaults.includes(propName) : false;
}

function isA2UILiteralObject(value: Record<string, unknown>): boolean {
  const keys = Object.keys(value);
  if (keys.length !== 1) return false;
  const k = keys[0];
  return (
    k === "literalString" || k === "literalNumber" || k === "literalBoolean" || k === "literalArray"
  );
}

function isA2UIBindingObject(value: Record<string, unknown>): boolean {
  if (typeof value.path !== "string") return false;
  const keys = Object.keys(value);
  return keys.every(
    (k) =>
      k === "path" ||
      k === "literalString" ||
      k === "literalNumber" ||
      k === "literalBoolean" ||
      k === "literalArray"
  );
}

function extractA2UILiteral(value: Record<string, unknown>): unknown {
  if ("literalString" in value) return value.literalString;
  if ("literalNumber" in value) return value.literalNumber;
  if ("literalBoolean" in value) return value.literalBoolean;
  if ("literalArray" in value) return value.literalArray;
  return undefined;
}

interface PendingStateDefault {
  readonly pointer: string;
  readonly value: unknown;
}

function normalizeA2UIPropValue(
  value: unknown,
  propName: string,
  componentType: string,
  bindableMap: Readonly<Record<string, readonly string[]>>,
  defaultsOut: PendingStateDefault[],
  diagnosticsOut: A2UIDiagnostic[],
  surfaceId: string,
  componentId: string,
  path: string,
  depth = 0
): { readonly ok: boolean; readonly value: unknown } {
  if (depth > MAX_SPEC_DEPTH) {
    diagnosticsOut.push({
      code: "FORBIDDEN_PROP",
      surfaceId,
      componentId,
      path,
      message: `Maximum prop nesting depth exceeded (${MAX_SPEC_DEPTH}).`,
    });
    return { ok: false, value: undefined };
  }

  if (typeof value === "string") {
    const urlIssue = validateSafeUrlValue(propName, value, path, false);
    if (urlIssue) {
      diagnosticsOut.push({
        code: "UNSAFE_URL",
        surfaceId,
        componentId,
        path,
        message: urlIssue,
      });
      return { ok: false, value: undefined };
    }
    return { ok: true, value };
  }

  if (Array.isArray(value)) {
    const items: unknown[] = [];
    for (let i = 0; i < value.length; i += 1) {
      const normalized = normalizeA2UIPropValue(
        value[i],
        propName,
        componentType,
        bindableMap,
        defaultsOut,
        diagnosticsOut,
        surfaceId,
        componentId,
        `${path}[${i}]`,
        depth + 1
      );
      if (!normalized.ok) return { ok: false, value: undefined };
      items.push(normalized.value);
    }
    return { ok: true, value: items };
  }

  if (!isPlainObject(value)) {
    return { ok: true, value };
  }

  // Check prototype keys first
  for (const key of Object.keys(value)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key)) {
      diagnosticsOut.push({
        code: "PROTOTYPE_POLLUTION",
        surfaceId,
        componentId,
        path: `${path}.${key}`,
        message: `Forbidden prototype key "${key}" blocked in component "${componentId}".`,
      });
      return { ok: false, value: undefined };
    }
    if (FORBIDDEN_PROP_KEYS.has(key) || isInlineEventHandlerProp(key)) {
      diagnosticsOut.push({
        code: "FORBIDDEN_PROP",
        surfaceId,
        componentId,
        path: `${path}.${key}`,
        message: `Forbidden prop key "${key}" blocked in component "${componentId}".`,
      });
      return { ok: false, value: undefined };
    }
  }

  // Standard A2UI literal wrapper: { literalString / literalNumber / literalBoolean / literalArray }
  if (isA2UILiteralObject(value)) {
    const unwrapped = extractA2UILiteral(value);
    return normalizeA2UIPropValue(
      unwrapped,
      propName,
      componentType,
      bindableMap,
      defaultsOut,
      diagnosticsOut,
      surfaceId,
      componentId,
      path,
      depth + 1
    );
  }

  // Standard A2UI data binding: { path: "/user/name", literalString?: "default" }
  if (isA2UIBindingObject(value)) {
    const pointer = normalizePointerPath(value.path as string);
    try {
      parseJsonPointer(pointer);
    } catch (err) {
      diagnosticsOut.push({
        code: "PROTOTYPE_POLLUTION",
        surfaceId,
        componentId,
        path,
        message: err instanceof Error ? err.message : `Invalid binding pointer "${pointer}".`,
      });
      return { ok: false, value: undefined };
    }

    const literalDefault = extractA2UILiteral(value);
    if (literalDefault !== undefined && pointer.length > 0) {
      const normalizedDefault = normalizeA2UIPropValue(
        literalDefault,
        propName,
        componentType,
        bindableMap,
        defaultsOut,
        diagnosticsOut,
        surfaceId,
        componentId,
        path,
        depth + 1
      );
      if (!normalizedDefault.ok) return { ok: false, value: undefined };
      defaultsOut.push({ pointer, value: normalizedDefault.value });
    }

    const shouldTwoWayBind = depth === 0 && isBindableProp(componentType, propName, bindableMap);
    return {
      ok: true,
      value: shouldTwoWayBind ? { $bindState: pointer } : { $state: pointer },
    };
  }

  // Preserve Tone native expressions ($state, $bindState, $template, $cond, $fn, $item, $index)
  if (typeof value.$state === "string" || typeof value.$bindState === "string") {
    const ptr = (value.$state ?? value.$bindState) as string;
    try {
      parseJsonPointer(ptr);
    } catch (err) {
      diagnosticsOut.push({
        code: "PROTOTYPE_POLLUTION",
        surfaceId,
        componentId,
        path,
        message: err instanceof Error ? err.message : `Forbidden pointer "${ptr}".`,
      });
      return { ok: false, value: undefined };
    }
  }

  const out: Record<string, unknown> = {};
  for (const [k, entry] of Object.entries(value)) {
    const normalized = normalizeA2UIPropValue(
      entry,
      k,
      componentType,
      bindableMap,
      defaultsOut,
      diagnosticsOut,
      surfaceId,
      componentId,
      `${path}.${k}`,
      depth + 1
    );
    if (!normalized.ok) return { ok: false, value: undefined };
    out[k] = normalized.value;
  }
  return { ok: true, value: out };
}

function normalizeA2UIActionContext(
  rawContext: readonly A2UIActionContextEntry[] | Readonly<Record<string, unknown>> | undefined,
  defaultsOut: PendingStateDefault[],
  diagnosticsOut: A2UIDiagnostic[],
  surfaceId: string,
  componentId: string,
  bindableMap: Readonly<Record<string, readonly string[]>>
): { readonly ok: boolean; readonly params: Record<string, unknown> } {
  const params: Record<string, unknown> = {};
  if (!rawContext) return { ok: true, params };

  if (Array.isArray(rawContext)) {
    for (const entry of rawContext) {
      if (!isPlainObject(entry) || typeof entry.key !== "string") continue;
      if (isForbiddenObjectKey(entry.key)) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId,
          componentId,
          path: `action.context.${entry.key}`,
          message: `Forbidden key "${entry.key}" in action context.`,
        });
        return { ok: false, params: {} };
      }
      const norm = normalizeA2UIPropValue(
        entry.value,
        entry.key,
        "",
        bindableMap,
        defaultsOut,
        diagnosticsOut,
        surfaceId,
        componentId,
        `action.context.${entry.key}`,
        1
      );
      if (!norm.ok) return { ok: false, params: {} };
      params[entry.key] = norm.value;
    }
    return { ok: true, params };
  }

  if (isPlainObject(rawContext)) {
    for (const [k, v] of Object.entries(rawContext)) {
      if (isForbiddenObjectKey(k)) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId,
          componentId,
          path: `action.context.${k}`,
          message: `Forbidden key "${k}" in action context.`,
        });
        return { ok: false, params: {} };
      }
      const norm = normalizeA2UIPropValue(
        v,
        k,
        "",
        bindableMap,
        defaultsOut,
        diagnosticsOut,
        surfaceId,
        componentId,
        `action.context.${k}`,
        1
      );
      if (!norm.ok) return { ok: false, params: {} };
      params[k] = norm.value;
    }
  }

  return { ok: true, params };
}

function normalizeA2UIAction(
  rawAction: A2UIActionDefinition,
  defaultsOut: PendingStateDefault[],
  diagnosticsOut: A2UIDiagnostic[],
  surfaceId: string,
  componentId: string,
  bindableMap: Readonly<Record<string, readonly string[]>>
): { readonly ok: boolean; readonly binding?: ActionBinding } {
  if (rawAction.openUrl && isPlainObject(rawAction.openUrl)) {
    const url: unknown = rawAction.openUrl.url;
    if (typeof url !== "string" || !isSafeCatalogUrl(url)) {
      diagnosticsOut.push({
        code: "UNSAFE_URL",
        surfaceId,
        componentId,
        path: "action.openUrl.url",
        message: `Unsafe URL blocked in openUrl action: "${typeof url === "string" ? url : "invalid"}".`,
      });
      return { ok: false };
    }
    return {
      ok: true,
      binding: {
        action: "navigate",
        params: { to: url },
      },
    };
  }

  const eventObj = rawAction.event && isPlainObject(rawAction.event) ? rawAction.event : rawAction;
  const actionName = typeof eventObj.name === "string" ? eventObj.name : undefined;
  if (!actionName) {
    return { ok: true };
  }
  if (isForbiddenObjectKey(actionName)) {
    diagnosticsOut.push({
      code: "PROTOTYPE_POLLUTION",
      surfaceId,
      componentId,
      path: "action.name",
      message: `Forbidden action name "${actionName}".`,
    });
    return { ok: false };
  }

  const ctx = normalizeA2UIActionContext(
    eventObj.context as
      | readonly A2UIActionContextEntry[]
      | Readonly<Record<string, unknown>>
      | undefined,
    defaultsOut,
    diagnosticsOut,
    surfaceId,
    componentId,
    bindableMap
  );
  if (!ctx.ok) return { ok: false };

  return {
    ok: true,
    binding: {
      action: actionName,
      ...(Object.keys(ctx.params).length > 0 ? { params: ctx.params } : {}),
    },
  };
}

function extractChildrenAndTemplates(
  rawChildren: A2UIChildrenSpec | undefined,
  rawSingleChild: unknown,
  pendingRepeats: Map<string, RepeatSpec>,
  diagnosticsOut: A2UIDiagnostic[],
  surfaceId: string,
  componentId: string
): { readonly ok: boolean; readonly children?: readonly string[] } {
  if (typeof rawSingleChild === "string" && rawSingleChild.length > 0) {
    if (isForbiddenObjectKey(rawSingleChild)) {
      diagnosticsOut.push({
        code: "PROTOTYPE_POLLUTION",
        surfaceId,
        componentId,
        path: "child",
        message: `Forbidden child id "${rawSingleChild}".`,
      });
      return { ok: false };
    }
    return { ok: true, children: [rawSingleChild] };
  }

  if (rawChildren === undefined) return { ok: true };

  if (Array.isArray(rawChildren)) {
    const out: string[] = [];
    for (const id of rawChildren) {
      if (typeof id !== "string") continue;
      if (isForbiddenObjectKey(id)) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId,
          componentId,
          path: "children",
          message: `Forbidden child id "${id}".`,
        });
        return { ok: false };
      }
      out.push(id);
    }
    return { ok: true, children: out.length > 0 ? out : undefined };
  }

  if (isPlainObject(rawChildren)) {
    if (Array.isArray(rawChildren.explicitList)) {
      const out: string[] = [];
      for (const id of rawChildren.explicitList) {
        if (typeof id !== "string") continue;
        if (isForbiddenObjectKey(id)) {
          diagnosticsOut.push({
            code: "PROTOTYPE_POLLUTION",
            surfaceId,
            componentId,
            path: "children.explicitList",
            message: `Forbidden child id "${id}".`,
          });
          return { ok: false };
        }
        out.push(id);
      }
      return { ok: true, children: out.length > 0 ? out : undefined };
    }

    const tpl = isPlainObject(rawChildren.template) ? rawChildren.template : rawChildren;
    const rawBinding =
      typeof tpl.dataBinding === "string"
        ? tpl.dataBinding
        : typeof tpl.path === "string"
          ? tpl.path
          : undefined;
    const tplComponentId = typeof tpl.componentId === "string" ? tpl.componentId : undefined;
    if (rawBinding && tplComponentId) {
      const statePath = normalizePointerPath(rawBinding);
      try {
        parseJsonPointer(statePath);
      } catch (err) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId,
          componentId,
          path: "children.template.dataBinding",
          message:
            err instanceof Error ? err.message : `Forbidden repeat dataBinding "${rawBinding}".`,
        });
        return { ok: false };
      }
      if (isForbiddenObjectKey(tplComponentId)) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId,
          componentId,
          path: "children.template.componentId",
          message: `Forbidden template componentId "${tplComponentId}".`,
        });
        return { ok: false };
      }
      const keyField =
        typeof tpl.key === "string" && !isForbiddenObjectKey(tpl.key) ? tpl.key : undefined;
      pendingRepeats.set(tplComponentId, {
        statePath,
        ...(keyField ? { key: keyField } : {}),
      });
      return { ok: true, children: [tplComponentId] };
    }
  }

  return { ok: true };
}

function convertDataModelEntries(
  entries: readonly A2UIDataModelContentEntry[],
  pathPrefix: string,
  diagnosticsOut: A2UIDiagnostic[],
  surfaceId: string,
  depth = 0
): { readonly ok: boolean; readonly data: Record<string, unknown> } {
  if (depth > MAX_SPEC_DEPTH) {
    diagnosticsOut.push({
      code: "DATA_MODEL_ERROR",
      surfaceId,
      path: pathPrefix,
      message: `Maximum dataModel nesting depth exceeded (${MAX_SPEC_DEPTH}).`,
    });
    return { ok: false, data: {} };
  }

  const out: Record<string, unknown> = {};
  for (const entry of entries) {
    if (!isPlainObject(entry) || typeof entry.key !== "string" || entry.key.length === 0) {
      diagnosticsOut.push({
        code: "DATA_MODEL_ERROR",
        surfaceId,
        path: pathPrefix,
        message: "Each dataModelUpdate.contents entry must have a non-empty string `key`.",
      });
      return { ok: false, data: {} };
    }
    const entryPath = pathPrefix ? `${pathPrefix}/${entry.key}` : `/${entry.key}`;
    if (isForbiddenObjectKey(entry.key)) {
      diagnosticsOut.push({
        code: "PROTOTYPE_POLLUTION",
        surfaceId,
        path: entryPath,
        message: `Forbidden prototype key "${entry.key}" blocked in dataModelUpdate.contents.`,
      });
      return { ok: false, data: {} };
    }

    if (Array.isArray(entry.valueMap)) {
      const nested = convertDataModelEntries(
        entry.valueMap,
        entryPath,
        diagnosticsOut,
        surfaceId,
        depth + 1
      );
      if (!nested.ok) return { ok: false, data: {} };
      out[entry.key] = nested.data;
    } else if ("valueString" in entry) {
      out[entry.key] = entry.valueString;
    } else if ("valueNumber" in entry) {
      out[entry.key] = entry.valueNumber;
    } else if ("valueBoolean" in entry) {
      out[entry.key] = entry.valueBoolean;
    } else if ("valueArray" in entry) {
      const polluted = findPrototypePollutionKey(entry.valueArray, entryPath);
      if (polluted) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId,
          path: polluted,
          message: `Forbidden prototype key blocked at "${polluted}".`,
        });
        return { ok: false, data: {} };
      }
      out[entry.key] = sanitizePlainValue(entry.valueArray);
    } else if ("value" in entry) {
      const polluted = findPrototypePollutionKey(entry.value, entryPath);
      if (polluted) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId,
          path: polluted,
          message: `Forbidden prototype key blocked at "${polluted}".`,
        });
        return { ok: false, data: {} };
      }
      out[entry.key] = sanitizePlainValue(entry.value);
    }
  }

  return { ok: true, data: out };
}

function resolveUserActionContextValue(
  value: unknown,
  state: Readonly<Record<string, unknown>>,
  path: string,
  depth = 0
): unknown {
  if (depth > MAX_SPEC_DEPTH) {
    throw new A2UISecurityError(
      "FORBIDDEN_PROP",
      `Maximum userAction context nesting depth exceeded (${MAX_SPEC_DEPTH}).`
    );
  }

  if (typeof value === "string") {
    if (hasDangerousSchemeString(value)) {
      throw new A2UISecurityError(
        "UNSAFE_URL",
        `Unsafe URL scheme blocked in userAction context at "${path}": "${value}".`
      );
    }
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item, idx) =>
      resolveUserActionContextValue(item, state, `${path}[${idx}]`, depth + 1)
    );
  }

  if (!isPlainObject(value)) {
    return value;
  }

  for (const key of Object.keys(value)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key)) {
      throw new A2UISecurityError(
        "PROTOTYPE_POLLUTION",
        `Forbidden prototype key "${key}" blocked in userAction context.`
      );
    }
  }

  if (isA2UILiteralObject(value)) {
    return resolveUserActionContextValue(extractA2UILiteral(value), state, path, depth + 1);
  }

  if (typeof value.path === "string" && Object.keys(value).length === 1) {
    const ptr = normalizePointerPath(value.path);
    try {
      parseJsonPointer(ptr);
    } catch (err) {
      throw new A2UISecurityError(
        "PROTOTYPE_POLLUTION",
        err instanceof Error ? err.message : `Forbidden pointer "${value.path}".`
      );
    }
    const resolved = getByPointer(state, ptr);
    return resolveUserActionContextValue(resolved, state, path, depth + 1);
  }

  if (typeof value.$state === "string" && Object.keys(value).length === 1) {
    const ptr = normalizePointerPath(value.$state);
    try {
      parseJsonPointer(ptr);
    } catch (err) {
      throw new A2UISecurityError(
        "PROTOTYPE_POLLUTION",
        err instanceof Error ? err.message : `Forbidden pointer "${value.$state}".`
      );
    }
    const resolved = getByPointer(state, ptr);
    return resolveUserActionContextValue(resolved, state, path, depth + 1);
  }

  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value)) {
    const childPath = path ? `${path}.${k}` : k;
    const resolved = resolveUserActionContextValue(v, state, childPath, depth + 1);
    const urlIssue = validateSafeUrlValue(k, resolved, childPath, true);
    if (urlIssue) {
      throw new A2UISecurityError("UNSAFE_URL", urlIssue);
    }
    out[k] = resolved;
  }
  return out;
}

/**
 * Builds a standard Google A2UI v1.0 Renderer -> Agent `userAction` message envelope.
 *
 * - Resolves any `{ path: "/..." }` / `{ $state: "/..." }` / literal wrappers in `context` against `state`.
 * - Enforces `isSafeCatalogUrl` across all URL fields and dangerous schemes (`javascript:`, `data:`, `vbscript:`).
 * - Blocks `__proto__` / `constructor` / `prototype` keys.
 * - When `options?.sendDataModel` is true, attaches the sanitized surface data model snapshot.
 */
export function buildUserActionMessage(
  surfaceId: string,
  componentId: string,
  actionName: string,
  context?: Readonly<Record<string, unknown>>,
  state?: Readonly<Record<string, unknown>>,
  options?: A2UIUserActionOptions
): A2UIUserActionMessage {
  if (!surfaceId || typeof surfaceId !== "string" || isForbiddenObjectKey(surfaceId)) {
    throw new A2UISecurityError(
      "INVALID_SURFACE_ID",
      `Invalid or forbidden surfaceId "${surfaceId}".`
    );
  }
  if (!componentId || typeof componentId !== "string" || isForbiddenObjectKey(componentId)) {
    throw new A2UISecurityError(
      "PROTOTYPE_POLLUTION",
      `Invalid or forbidden componentId "${componentId}".`
    );
  }
  if (!actionName || typeof actionName !== "string" || isForbiddenObjectKey(actionName)) {
    throw new A2UISecurityError(
      "PROTOTYPE_POLLUTION",
      `Invalid or forbidden actionName "${actionName}".`
    );
  }

  const safeState = (isPlainObject(state) ? sanitizePlainValue(state) : {}) as Record<
    string,
    unknown
  >;

  let resolvedContext: Record<string, unknown> = {};
  if (context !== undefined) {
    if (!isPlainObject(context)) {
      throw new A2UISecurityError("FORBIDDEN_PROP", "userAction context must be a plain object.");
    }
    const resolved = resolveUserActionContextValue(context, safeState, "context", 0);
    resolvedContext = (isPlainObject(resolved) ? resolved : {}) as Record<string, unknown>;
  }

  // Final URL & security sweep across resolved context
  const secIssue = scanValueSecurity(resolvedContext, "context", {
    blockForbiddenProps: false,
    checkArbitraryDangerousSchemes: true,
  });
  if (secIssue) {
    throw new A2UISecurityError(secIssue.code, secIssue.message);
  }

  const timestamp = options?.timestamp ?? new Date().toISOString();
  const baseMessage: A2UIUserActionMessage = {
    version: "1.0",
    userAction: {
      name: actionName,
      surfaceId,
      sourceComponentId: componentId,
      timestamp,
      context: resolvedContext,
    },
  };

  if (options?.sendDataModel) {
    const stateSecIssue = scanValueSecurity(safeState, "dataModel", {
      blockForbiddenProps: false,
      checkArbitraryDangerousSchemes: false,
    });
    if (stateSecIssue) {
      throw new A2UISecurityError(stateSecIssue.code, stateSecIssue.message);
    }
    return {
      ...baseMessage,
      dataModel: safeState,
      metadata: {
        a2uiClientDataModel: {
          version: "1.0",
          surfaces: {
            [surfaceId]: safeState,
          },
        },
      },
    };
  }

  return baseMessage;
}

/**
 * Converts a standard `ToneSpec` into standard Google A2UI v1.0 Agent -> Renderer messages
 * (`createSurface`, `surfaceUpdate`, optional `dataModelUpdate`, `beginRendering`).
 */
export function toneSpecToA2UIMessages(
  surfaceId: string,
  spec: ToneSpec,
  options?: {
    readonly catalogId?: string;
    readonly sendDataModel?: boolean;
    readonly format?: "wrapped" | "explicit";
  }
): readonly A2UIServerMessage[] {
  if (!surfaceId || isForbiddenObjectKey(surfaceId)) {
    throw new A2UISecurityError("INVALID_SURFACE_ID", `Invalid surfaceId "${surfaceId}".`);
  }
  const format = options?.format ?? "wrapped";
  const messages: A2UIServerMessage[] = [
    {
      version: "1.0",
      createSurface: {
        surfaceId,
        ...(options?.catalogId ? { catalogId: options.catalogId } : {}),
        ...(options?.sendDataModel !== undefined ? { sendDataModel: options.sendDataModel } : {}),
      },
    },
  ];

  const components: A2UIComponentInput[] = [];
  for (const [id, el] of Object.entries(spec.elements)) {
    if (isForbiddenObjectKey(id)) continue;
    if (format === "explicit") {
      components.push({
        id,
        type: el.type,
        props: el.props,
        ...(el.children && el.children.length > 0 ? { children: el.children } : {}),
        ...(el.visible !== undefined ? { visible: el.visible } : {}),
        ...(el.repeat !== undefined ? { repeat: el.repeat } : {}),
        ...(el.validate !== undefined ? { validate: el.validate } : {}),
        ...(el.slot !== undefined ? { slot: el.slot } : {}),
        ...(el.on !== undefined ? { on: el.on } : {}),
        ...(el.watch !== undefined ? { watch: el.watch } : {}),
      });
    } else {
      const body: Record<string, unknown> = { ...el.props };
      if (el.children && el.children.length > 0) {
        body.children = { explicitList: [...el.children] };
      }
      if (el.visible !== undefined) body.visible = el.visible;
      if (el.repeat !== undefined) body.repeat = el.repeat;
      if (el.validate !== undefined) body.validate = el.validate;
      if (el.on !== undefined) body.on = el.on;
      if (el.watch !== undefined) body.watch = el.watch;
      components.push({
        id,
        ...(el.slot !== undefined ? { slot: el.slot } : {}),
        component: {
          [el.type]: body,
        },
      });
    }
  }

  messages.push({
    version: "1.0",
    surfaceUpdate: {
      surfaceId,
      components,
    },
  });

  if (spec.state && Object.keys(spec.state).length > 0) {
    messages.push({
      version: "1.0",
      dataModelUpdate: {
        surfaceId,
        path: "/",
        value: sanitizePlainValue(spec.state),
      },
    });
  }

  if (spec.root) {
    messages.push({
      version: "1.0",
      beginRendering: {
        surfaceId,
        root: spec.root,
        ...(options?.catalogId ? { catalogId: options.catalogId } : {}),
      },
    });
  }

  return messages;
}

// ── Internal Surface Record & Bidirectional Runtime Adapter ──────────────────

interface InternalSurface {
  surfaceId: string;
  catalogId?: string;
  sendDataModel: boolean;
  isReady: boolean;
  root: string;
  elements: Record<string, ToneSpecElement>;
  pendingRepeats: Map<string, RepeatSpec>;
  state: Record<string, unknown>;
  theme?: Readonly<Record<string, unknown>>;
  styles?: Readonly<Record<string, unknown>>;
  diagnostics: A2UIDiagnostic[];
}

function createInternalSurface(surfaceId: string): InternalSurface {
  return {
    surfaceId,
    sendDataModel: false,
    isReady: false,
    root: "",
    elements: {},
    pendingRepeats: new Map(),
    state: {},
    diagnostics: [],
  };
}

function toPublicSurface(internal: InternalSurface): ToneA2UISurface {
  const spec: ToneSpec = {
    root: internal.root,
    elements: { ...internal.elements },
    state: { ...internal.state },
  };
  return {
    surfaceId: internal.surfaceId,
    ...(internal.catalogId !== undefined ? { catalogId: internal.catalogId } : {}),
    sendDataModel: internal.sendDataModel,
    isReady: internal.isReady,
    root: internal.root,
    spec,
    state: { ...internal.state },
    ...(internal.theme !== undefined ? { theme: internal.theme } : {}),
    ...(internal.styles !== undefined ? { styles: internal.styles } : {}),
    diagnostics: [...internal.diagnostics],
  };
}

function validateSurfaceId(rawSurfaceId: unknown, diagnosticsOut: A2UIDiagnostic[]): string | null {
  if (typeof rawSurfaceId !== "string" || rawSurfaceId.trim().length === 0) {
    diagnosticsOut.push({
      code: "INVALID_SURFACE_ID",
      message: "A2UI message requires a non-empty string `surfaceId`.",
    });
    return null;
  }
  if (isForbiddenObjectKey(rawSurfaceId)) {
    diagnosticsOut.push({
      code: "PROTOTYPE_POLLUTION",
      surfaceId: rawSurfaceId,
      message: `Forbidden prototype key "${rawSurfaceId}" cannot be used as surfaceId.`,
    });
    return null;
  }
  return rawSurfaceId;
}

/**
 * Creates a standard Google A2UI v1.0 bidirectional runtime adapter managing
 * isolated surfaces, streaming JSONL ingestion, dual-form component translation,
 * RFC 6901 pointer data model updates, prototype/URL security guards, and
 * Renderer -> Agent `userAction` emission.
 */
export function createToneA2UIAdapter(options?: ToneA2UIAdapterOptions): ToneA2UIAdapter {
  const bindableMap = options?.bindablePropsByComponent ?? {};
  const surfaces = new Map<string, InternalSurface>();
  const listeners = new Set<(surfaces: ReadonlyMap<string, ToneA2UISurface>) => void>();
  let streamPendingLine = "";
  let streamLineCount = 0;

  const emitDiagnostic = (diag: A2UIDiagnostic, surface?: InternalSurface): void => {
    surface?.diagnostics.push(diag);
    options?.onDiagnostic?.(diag);
  };

  const getPublicSurfaceMap = (): ReadonlyMap<string, ToneA2UISurface> => {
    const out = new Map<string, ToneA2UISurface>();
    for (const [id, internal] of surfaces.entries()) {
      out.set(id, toPublicSurface(internal));
    }
    return out;
  };

  const notify = (): void => {
    const snapshot = getPublicSurfaceMap();
    for (const listener of Array.from(listeners)) {
      listener(snapshot);
    }
  };

  const getOrCreateSurface = (surfaceId: string): InternalSurface => {
    let existing = surfaces.get(surfaceId);
    if (!existing) {
      existing = createInternalSurface(surfaceId);
      surfaces.set(surfaceId, existing);
    }
    return existing;
  };

  const parseComponentNode = (
    rawNode: unknown,
    surface: InternalSurface,
    defaultsOut: PendingStateDefault[],
    diagnosticsOut: A2UIDiagnostic[]
  ): { readonly ok: boolean; readonly id?: string; readonly element?: ToneSpecElement } => {
    if (!isPlainObject(rawNode)) {
      diagnosticsOut.push({
        code: "INVALID_COMPONENT",
        surfaceId: surface.surfaceId,
        message: "A2UI component entry must be a plain object.",
      });
      return { ok: false };
    }

    const id = rawNode.id;
    if (typeof id !== "string" || id.trim().length === 0) {
      diagnosticsOut.push({
        code: "INVALID_COMPONENT",
        surfaceId: surface.surfaceId,
        message: "A2UI component entry requires a non-empty string `id`.",
      });
      return { ok: false };
    }
    if (isForbiddenObjectKey(id)) {
      diagnosticsOut.push({
        code: "PROTOTYPE_POLLUTION",
        surfaceId: surface.surfaceId,
        componentId: id,
        message: `Forbidden prototype key "${id}" cannot be used as component id.`,
      });
      return { ok: false };
    }

    let componentType = "";
    let rawPropsObj: Record<string, unknown> = {};
    let rawChildren: A2UIChildrenSpec | undefined;
    let rawSingleChild: unknown;
    let rawSlot: string | undefined = typeof rawNode.slot === "string" ? rawNode.slot : undefined;
    let rawVisible = rawNode.visible as ToneSpecElement["visible"] | undefined;
    let rawRepeat = rawNode.repeat as ToneSpecElement["repeat"] | undefined;
    let rawValidate = rawNode.validate as ToneSpecElement["validate"] | undefined;
    let rawOn = isPlainObject(rawNode.on)
      ? ({ ...(rawNode.on as Record<string, unknown>) } as Record<string, unknown>)
      : undefined;
    let rawWatch = isPlainObject(rawNode.watch)
      ? (rawNode.watch as ToneSpecElement["watch"])
      : undefined;

    // Form 1: Standard A2UI wrapped component `{ id, component: { Card: { ... } } }`
    if (isPlainObject(rawNode.component)) {
      const compKeys = Object.keys(rawNode.component);
      if (compKeys.length !== 1) {
        diagnosticsOut.push({
          code: "INVALID_COMPONENT",
          surfaceId: surface.surfaceId,
          componentId: id,
          message: `Wrapped A2UI component "${id}" must contain exactly one component type key.`,
        });
        return { ok: false };
      }
      const typeKey = compKeys[0]!;
      if (isForbiddenObjectKey(typeKey)) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId: surface.surfaceId,
          componentId: id,
          message: `Forbidden component type "${typeKey}".`,
        });
        return { ok: false };
      }
      const body = rawNode.component[typeKey];
      if (!isPlainObject(body)) {
        diagnosticsOut.push({
          code: "INVALID_COMPONENT",
          surfaceId: surface.surfaceId,
          componentId: id,
          message: `Wrapped A2UI component "${id}.${typeKey}" body must be a plain object.`,
        });
        return { ok: false };
      }
      componentType = typeKey;
      rawPropsObj = { ...body };
      if ("children" in rawPropsObj) {
        rawChildren = rawPropsObj.children as A2UIChildrenSpec;
        delete rawPropsObj.children;
      }
      if ("child" in rawPropsObj) {
        rawSingleChild = rawPropsObj.child;
        delete rawPropsObj.child;
      }
      if (typeof rawPropsObj.slot === "string") {
        rawSlot = rawPropsObj.slot;
        delete rawPropsObj.slot;
      }
      if ("visible" in rawPropsObj) {
        rawVisible = rawPropsObj.visible as ToneSpecElement["visible"];
        delete rawPropsObj.visible;
      }
      if ("repeat" in rawPropsObj) {
        rawRepeat = rawPropsObj.repeat as ToneSpecElement["repeat"];
        delete rawPropsObj.repeat;
      }
      if ("validate" in rawPropsObj) {
        rawValidate = rawPropsObj.validate as ToneSpecElement["validate"];
        delete rawPropsObj.validate;
      }
      if (isPlainObject(rawPropsObj.on)) {
        rawOn = { ...(rawPropsObj.on as Record<string, unknown>) };
        delete rawPropsObj.on;
      }
      if (isPlainObject(rawPropsObj.watch)) {
        rawWatch = rawPropsObj.watch as ToneSpecElement["watch"];
        delete rawPropsObj.watch;
      }
    }
    // Form 3: Explicit `{ id, type, props, children }`
    else if (typeof rawNode.type === "string" && rawNode.type.length > 0) {
      if (isForbiddenObjectKey(rawNode.type)) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId: surface.surfaceId,
          componentId: id,
          message: `Forbidden component type "${rawNode.type}".`,
        });
        return { ok: false };
      }
      componentType = rawNode.type;
      if (rawNode.props !== undefined && !isPlainObject(rawNode.props)) {
        diagnosticsOut.push({
          code: "INVALID_COMPONENT",
          surfaceId: surface.surfaceId,
          componentId: id,
          message: `Component "${id}" props must be a plain object.`,
        });
        return { ok: false };
      }
      rawPropsObj = isPlainObject(rawNode.props) ? { ...rawNode.props } : {};
      rawChildren = rawNode.children as A2UIChildrenSpec | undefined;
      if ("child" in rawPropsObj) {
        rawSingleChild = rawPropsObj.child;
        delete rawPropsObj.child;
      }
    }
    // Form 2: Flat discriminator `{ id, component: "Card", title: "...", children?: [...] }`
    else if (typeof rawNode.component === "string" && rawNode.component.length > 0) {
      if (isForbiddenObjectKey(rawNode.component)) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId: surface.surfaceId,
          componentId: id,
          message: `Forbidden component type "${rawNode.component}".`,
        });
        return { ok: false };
      }
      componentType = rawNode.component;
      rawChildren = rawNode.children as A2UIChildrenSpec | undefined;
      for (const [k, v] of Object.entries(rawNode)) {
        if (FORBIDDEN_OBJECT_KEYS.has(k)) {
          diagnosticsOut.push({
            code: "PROTOTYPE_POLLUTION",
            surfaceId: surface.surfaceId,
            componentId: id,
            path: `props.${k}`,
            message: `Forbidden prototype key "${k}" blocked on "${id}".`,
          });
          return { ok: false };
        }
        if (
          k === "id" ||
          k === "component" ||
          k === "children" ||
          k === "child" ||
          k === "visible" ||
          k === "repeat" ||
          k === "validate" ||
          k === "slot" ||
          k === "on" ||
          k === "watch" ||
          k === "weight"
        ) {
          continue;
        }
        rawPropsObj[k] = v;
      }
      if ("child" in rawNode) {
        rawSingleChild = rawNode.child;
      }
    } else {
      diagnosticsOut.push({
        code: "INVALID_COMPONENT",
        surfaceId: surface.surfaceId,
        componentId: id,
        message: `Component "${id}" must define either \`component\` or \`type\`.`,
      });
      return { ok: false };
    }

    // Handle standard A2UI `action` object on components (e.g. Button.action)
    if (isPlainObject(rawPropsObj.action)) {
      const actionDef = rawPropsObj.action as A2UIActionDefinition;
      delete rawPropsObj.action;
      const normalizedAction = normalizeA2UIAction(
        actionDef,
        defaultsOut,
        diagnosticsOut,
        surface.surfaceId,
        id,
        bindableMap
      );
      if (!normalizedAction.ok) return { ok: false };
      if (normalizedAction.binding) {
        rawOn = { ...rawOn, press: normalizedAction.binding };
      }
    }

    // Normalize children / child / template repeat
    const childResult = extractChildrenAndTemplates(
      rawChildren,
      rawSingleChild,
      surface.pendingRepeats,
      diagnosticsOut,
      surface.surfaceId,
      id
    );
    if (!childResult.ok) return { ok: false };

    // Normalize & security-validate every prop
    const cleanProps: Record<string, unknown> = {};
    for (const [propKey, propVal] of Object.entries(rawPropsObj)) {
      if (FORBIDDEN_OBJECT_KEYS.has(propKey)) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId: surface.surfaceId,
          componentId: id,
          path: `props.${propKey}`,
          message: `Forbidden prototype key "${propKey}" blocked on "${id}".`,
        });
        return { ok: false };
      }
      if (FORBIDDEN_PROP_KEYS.has(propKey) || isInlineEventHandlerProp(propKey)) {
        diagnosticsOut.push({
          code: "FORBIDDEN_PROP",
          surfaceId: surface.surfaceId,
          componentId: id,
          path: `props.${propKey}`,
          message: `Forbidden prop "${propKey}" blocked on "${id}".`,
        });
        return { ok: false };
      }

      const norm = normalizeA2UIPropValue(
        propVal,
        propKey,
        componentType,
        bindableMap,
        defaultsOut,
        diagnosticsOut,
        surface.surfaceId,
        id,
        `props.${propKey}`,
        0
      );
      if (!norm.ok) return { ok: false };
      cleanProps[propKey] = norm.value;
    }

    if (rawSlot !== undefined && isForbiddenObjectKey(rawSlot)) {
      diagnosticsOut.push({
        code: "PROTOTYPE_POLLUTION",
        surfaceId: surface.surfaceId,
        componentId: id,
        path: "slot",
        message: `Forbidden prototype key "${rawSlot}" in element.slot.`,
      });
      return { ok: false };
    }

    // Validate `on` & `watch` payloads for forbidden keys / unsafe URLs
    if (rawOn) {
      for (const [eventKey, triggerVal] of Object.entries(rawOn)) {
        if (FORBIDDEN_OBJECT_KEYS.has(eventKey)) {
          diagnosticsOut.push({
            code: "PROTOTYPE_POLLUTION",
            surfaceId: surface.surfaceId,
            componentId: id,
            path: `on.${eventKey}`,
            message: `Forbidden prototype key "${eventKey}" in element.on.`,
          });
          return { ok: false };
        }
        const bindingsList = Array.isArray(triggerVal) ? triggerVal : [triggerVal];
        for (let bi = 0; bi < bindingsList.length; bi += 1) {
          const entry = bindingsList[bi];
          if (!isPlainObject(entry)) continue;
          if (typeof entry.action === "string" && isForbiddenObjectKey(entry.action)) {
            diagnosticsOut.push({
              code: "PROTOTYPE_POLLUTION",
              surfaceId: surface.surfaceId,
              componentId: id,
              path: `on.${eventKey}[${bi}].action`,
              message: `Forbidden action name "${entry.action}".`,
            });
            return { ok: false };
          }
          if (entry.params !== undefined) {
            const paramsSec = scanValueSecurity(entry.params, `on.${eventKey}[${bi}].params`, {
              blockForbiddenProps: false,
              checkArbitraryDangerousSchemes: true,
            });
            if (paramsSec) {
              diagnosticsOut.push({
                code: paramsSec.code,
                surfaceId: surface.surfaceId,
                componentId: id,
                path: paramsSec.path,
                message: paramsSec.message,
              });
              return { ok: false };
            }
          }
        }
      }
    }

    let cleanWatch: ToneSpecElement["watch"] | undefined;
    if (rawWatch) {
      const watchOut: Record<string, unknown> = {};
      for (const [watchPath, triggerVal] of Object.entries(rawWatch)) {
        if (FORBIDDEN_OBJECT_KEYS.has(watchPath)) {
          diagnosticsOut.push({
            code: "PROTOTYPE_POLLUTION",
            surfaceId: surface.surfaceId,
            componentId: id,
            path: `watch.${watchPath}`,
            message: `Forbidden prototype key "${watchPath}" in element.watch.`,
          });
          return { ok: false };
        }
        if (!watchPath.startsWith("/")) {
          diagnosticsOut.push({
            code: "INVALID_COMPONENT",
            surfaceId: surface.surfaceId,
            componentId: id,
            path: `watch["${watchPath}"]`,
            message: `Watch key "${watchPath}" must be an RFC 6901 JSON Pointer starting with "/".`,
          });
          return { ok: false };
        }
        try {
          parseJsonPointer(watchPath);
        } catch (err) {
          diagnosticsOut.push({
            code: "PROTOTYPE_POLLUTION",
            surfaceId: surface.surfaceId,
            componentId: id,
            path: `watch["${watchPath}"]`,
            message: err instanceof Error ? err.message : `Forbidden watch pointer "${watchPath}".`,
          });
          return { ok: false };
        }
        const bindingsList = Array.isArray(triggerVal) ? triggerVal : [triggerVal];
        for (let bi = 0; bi < bindingsList.length; bi += 1) {
          const entry = bindingsList[bi];
          if (!isPlainObject(entry)) continue;
          if (typeof entry.action === "string" && isForbiddenObjectKey(entry.action)) {
            diagnosticsOut.push({
              code: "PROTOTYPE_POLLUTION",
              surfaceId: surface.surfaceId,
              componentId: id,
              path: `watch["${watchPath}"][${bi}].action`,
              message: `Forbidden action name "${entry.action}".`,
            });
            return { ok: false };
          }
          const triggerSec = scanValueSecurity(entry, `watch["${watchPath}"][${bi}]`, {
            blockForbiddenProps: false,
            checkArbitraryDangerousSchemes: true,
          });
          if (triggerSec) {
            diagnosticsOut.push({
              code: triggerSec.code,
              surfaceId: surface.surfaceId,
              componentId: id,
              path: triggerSec.path,
              message: triggerSec.message,
            });
            return { ok: false };
          }
        }
        watchOut[watchPath] = triggerVal;
      }
      cleanWatch = watchOut as ToneSpecElement["watch"];
    }

    // Attach deferred template repeat if a parent already declared this node as a template child
    const effectiveRepeat = rawRepeat ?? surface.pendingRepeats.get(id);
    if (effectiveRepeat) {
      try {
        parseJsonPointer(effectiveRepeat.statePath);
      } catch (err) {
        diagnosticsOut.push({
          code: "PROTOTYPE_POLLUTION",
          surfaceId: surface.surfaceId,
          componentId: id,
          path: "repeat.statePath",
          message:
            err instanceof Error
              ? err.message
              : `Forbidden repeat.statePath "${effectiveRepeat.statePath}".`,
        });
        return { ok: false };
      }
    }

    const element: ToneSpecElement = {
      type: componentType,
      props: cleanProps,
      ...(childResult.children && childResult.children.length > 0
        ? { children: childResult.children }
        : {}),
      ...(rawVisible !== undefined ? { visible: rawVisible } : {}),
      ...(effectiveRepeat !== undefined ? { repeat: effectiveRepeat } : {}),
      ...(rawValidate !== undefined ? { validate: rawValidate } : {}),
      ...(rawSlot !== undefined ? { slot: rawSlot } : {}),
      ...(rawOn !== undefined ? { on: rawOn as ToneSpecElement["on"] } : {}),
      ...(cleanWatch !== undefined ? { watch: cleanWatch } : {}),
    };

    return { ok: true, id, element };
  };

  const handleCreateSurface = (payload: A2UICreateSurfacePayload): A2UIProcessResult => {
    const diagnostics: A2UIDiagnostic[] = [];
    const surfaceId = validateSurfaceId(payload?.surfaceId, diagnostics);
    if (!surfaceId) {
      for (const d of diagnostics) emitDiagnostic(d);
      return { ok: false, messageType: "createSurface", diagnostics };
    }

    const surface = getOrCreateSurface(surfaceId);
    if (typeof payload.catalogId === "string") surface.catalogId = payload.catalogId;
    if (typeof payload.sendDataModel === "boolean") surface.sendDataModel = payload.sendDataModel;
    if (isPlainObject(payload.theme)) {
      const polluted = findPrototypePollutionKey(payload.theme, "theme");
      if (polluted) {
        const diag: A2UIDiagnostic = {
          code: "PROTOTYPE_POLLUTION",
          surfaceId,
          path: polluted,
          message: `Forbidden prototype key blocked in theme at "${polluted}".`,
        };
        diagnostics.push(diag);
        emitDiagnostic(diag, surface);
        return {
          ok: false,
          messageType: "createSurface",
          surfaceId,
          surface: toPublicSurface(surface),
          diagnostics,
        };
      }
      surface.theme = sanitizePlainValue(payload.theme) as Record<string, unknown>;
    }
    if (typeof payload.root === "string" && payload.root.length > 0) {
      if (isForbiddenObjectKey(payload.root)) {
        const diag: A2UIDiagnostic = {
          code: "PROTOTYPE_POLLUTION",
          surfaceId,
          path: "root",
          message: `Forbidden prototype key "${payload.root}" cannot be used as root.`,
        };
        diagnostics.push(diag);
        emitDiagnostic(diag, surface);
        return {
          ok: false,
          messageType: "createSurface",
          surfaceId,
          surface: toPublicSurface(surface),
          diagnostics,
        };
      }
      surface.root = payload.root;
    }

    notify();
    return {
      ok: true,
      messageType: "createSurface",
      surfaceId,
      surface: toPublicSurface(surface),
      diagnostics,
    };
  };

  const handleSurfaceUpdate = (
    messageType: "surfaceUpdate" | "updateComponents",
    payload: A2UISurfaceUpdatePayload
  ): A2UIProcessResult => {
    const diagnostics: A2UIDiagnostic[] = [];
    const surfaceId = validateSurfaceId(payload?.surfaceId, diagnostics);
    if (!surfaceId) {
      for (const d of diagnostics) emitDiagnostic(d);
      return { ok: false, messageType, diagnostics };
    }
    if (!Array.isArray(payload.components)) {
      const diag: A2UIDiagnostic = {
        code: "INVALID_MESSAGE",
        surfaceId,
        message: `${messageType} requires a \`components\` array.`,
      };
      diagnostics.push(diag);
      emitDiagnostic(diag);
      return { ok: false, messageType, surfaceId, diagnostics };
    }

    const surface = getOrCreateSurface(surfaceId);
    const pendingDefaults: PendingStateDefault[] = [];
    let allOk = true;

    for (const rawComp of payload.components) {
      const parsed = parseComponentNode(rawComp, surface, pendingDefaults, diagnostics);
      if (!parsed.ok || !parsed.id || !parsed.element) {
        allOk = false;
        continue;
      }
      surface.elements[parsed.id] = parsed.element;
    }

    // Apply any template repeats discovered in this batch to already-registered elements
    for (const [tplId, repeatSpec] of surface.pendingRepeats.entries()) {
      const existingEl = surface.elements[tplId];
      if (existingEl && !existingEl.repeat) {
        surface.elements[tplId] = { ...existingEl, repeat: repeatSpec };
      }
    }

    // Seed any combined `{ path, literal* }` default values where state is still undefined
    for (const def of pendingDefaults) {
      try {
        const cur = getByPointer(surface.state, def.pointer);
        if (cur === undefined) {
          surface.state = setByPointer(surface.state, def.pointer, def.value);
        }
      } catch {
        // Already validated pointer above
      }
    }

    for (const d of diagnostics) emitDiagnostic(d, surface);
    notify();

    return {
      ok: allOk && diagnostics.length === 0,
      messageType,
      surfaceId,
      surface: toPublicSurface(surface),
      diagnostics,
    };
  };

  const handleDataModelUpdate = (
    messageType: "dataModelUpdate" | "updateDataModel",
    payload: A2UIDataModelUpdatePayload
  ): A2UIProcessResult => {
    const diagnostics: A2UIDiagnostic[] = [];
    const surfaceId = validateSurfaceId(payload?.surfaceId, diagnostics);
    if (!surfaceId) {
      for (const d of diagnostics) emitDiagnostic(d);
      return { ok: false, messageType, diagnostics };
    }

    const surface = getOrCreateSurface(surfaceId);
    const pointer = normalizePointerPath(payload.path);

    // Mandatory RFC 6901 prototype-pollution check on pointer
    try {
      parseJsonPointer(pointer);
    } catch (err) {
      const diag: A2UIDiagnostic = {
        code: "PROTOTYPE_POLLUTION",
        surfaceId,
        path: payload.path,
        message:
          err instanceof Error ? err.message : `Forbidden JSON Pointer "${String(payload.path)}".`,
      };
      diagnostics.push(diag);
      emitDiagnostic(diag, surface);
      return {
        ok: false,
        messageType,
        surfaceId,
        surface: toPublicSurface(surface),
        diagnostics,
      };
    }

    // Mode 1: v0.8 `contents` adjacency list
    if (Array.isArray(payload.contents)) {
      const converted = convertDataModelEntries(
        payload.contents,
        pointer,
        diagnostics,
        surfaceId,
        0
      );
      if (!converted.ok) {
        for (const d of diagnostics) emitDiagnostic(d, surface);
        return {
          ok: false,
          messageType,
          surfaceId,
          surface: toPublicSurface(surface),
          diagnostics,
        };
      }

      try {
        if (pointer === "") {
          surface.state = { ...surface.state, ...converted.data };
        } else {
          const existing = getByPointer(surface.state, pointer);
          const merged = isPlainObject(existing)
            ? { ...existing, ...converted.data }
            : converted.data;
          surface.state = setByPointer(surface.state, pointer, merged);
        }
      } catch (err) {
        const diag: A2UIDiagnostic = {
          code: "DATA_MODEL_ERROR",
          surfaceId,
          path: pointer,
          message: err instanceof Error ? err.message : "Failed to update data model.",
        };
        diagnostics.push(diag);
        emitDiagnostic(diag, surface);
        return {
          ok: false,
          messageType,
          surfaceId,
          surface: toPublicSurface(surface),
          diagnostics,
        };
      }

      notify();
      return {
        ok: true,
        messageType,
        surfaceId,
        surface: toPublicSurface(surface),
        diagnostics,
      };
    }

    // Mode 2: RFC 6901 pointer remove (`op: "remove"` or omitted `value` on non-root path)
    const hasValueField = Object.hasOwn(payload, "value");
    if (payload.op === "remove" || (!hasValueField && pointer.length > 0)) {
      if (pointer === "") {
        surface.state = {};
      } else {
        try {
          surface.state = removeByPointer(surface.state, pointer);
        } catch {
          // Removing an already-absent key is a safe no-op
        }
      }
      notify();
      return {
        ok: true,
        messageType,
        surfaceId,
        surface: toPublicSurface(surface),
        diagnostics,
      };
    }

    // Mode 3: Standard RFC 6901 pointer set / replace with `value`
    const pollutedKey = findPrototypePollutionKey(payload.value, pointer || "value");
    if (pollutedKey) {
      const diag: A2UIDiagnostic = {
        code: "PROTOTYPE_POLLUTION",
        surfaceId,
        path: pollutedKey,
        message: `Forbidden prototype key blocked in data model payload at "${pollutedKey}".`,
      };
      diagnostics.push(diag);
      emitDiagnostic(diag, surface);
      return {
        ok: false,
        messageType,
        surfaceId,
        surface: toPublicSurface(surface),
        diagnostics,
      };
    }

    const safeValue = sanitizePlainValue(payload.value);
    try {
      if (pointer === "") {
        if (!isPlainObject(safeValue)) {
          throw new Error("Root data model value must be a plain object.");
        }
        surface.state =
          payload.op === "replace" ? { ...safeValue } : { ...surface.state, ...safeValue };
      } else {
        surface.state = setByPointer(surface.state, pointer, safeValue);
      }
    } catch (err) {
      const diag: A2UIDiagnostic = {
        code: "DATA_MODEL_ERROR",
        surfaceId,
        path: pointer,
        message: err instanceof Error ? err.message : "Failed to apply data model update.",
      };
      diagnostics.push(diag);
      emitDiagnostic(diag, surface);
      return {
        ok: false,
        messageType,
        surfaceId,
        surface: toPublicSurface(surface),
        diagnostics,
      };
    }

    notify();
    return {
      ok: true,
      messageType,
      surfaceId,
      surface: toPublicSurface(surface),
      diagnostics,
    };
  };

  const handleBeginRendering = (payload: A2UIBeginRenderingPayload): A2UIProcessResult => {
    const diagnostics: A2UIDiagnostic[] = [];
    const surfaceId = validateSurfaceId(payload?.surfaceId, diagnostics);
    if (!surfaceId) {
      for (const d of diagnostics) emitDiagnostic(d);
      return { ok: false, messageType: "beginRendering", diagnostics };
    }
    if (typeof payload.root !== "string" || payload.root.trim().length === 0) {
      const diag: A2UIDiagnostic = {
        code: "INVALID_MESSAGE",
        surfaceId,
        message: "beginRendering requires a non-empty string `root`.",
      };
      diagnostics.push(diag);
      emitDiagnostic(diag);
      return { ok: false, messageType: "beginRendering", surfaceId, diagnostics };
    }
    if (isForbiddenObjectKey(payload.root)) {
      const diag: A2UIDiagnostic = {
        code: "PROTOTYPE_POLLUTION",
        surfaceId,
        path: "root",
        message: `Forbidden prototype key "${payload.root}" cannot be used as root.`,
      };
      diagnostics.push(diag);
      emitDiagnostic(diag);
      return { ok: false, messageType: "beginRendering", surfaceId, diagnostics };
    }

    const surface = getOrCreateSurface(surfaceId);
    surface.root = payload.root;
    surface.isReady = true;
    if (typeof payload.catalogId === "string") surface.catalogId = payload.catalogId;
    if (isPlainObject(payload.styles)) {
      const polluted = findPrototypePollutionKey(payload.styles, "styles");
      if (polluted) {
        const diag: A2UIDiagnostic = {
          code: "PROTOTYPE_POLLUTION",
          surfaceId,
          path: polluted,
          message: `Forbidden prototype key blocked in styles at "${polluted}".`,
        };
        diagnostics.push(diag);
        emitDiagnostic(diag, surface);
        return {
          ok: false,
          messageType: "beginRendering",
          surfaceId,
          surface: toPublicSurface(surface),
          diagnostics,
        };
      }
      surface.styles = sanitizePlainValue(payload.styles) as Record<string, unknown>;
    }

    notify();
    return {
      ok: true,
      messageType: "beginRendering",
      surfaceId,
      surface: toPublicSurface(surface),
      diagnostics,
    };
  };

  const handleDeleteSurface = (payload: A2UIDeleteSurfacePayload): A2UIProcessResult => {
    const diagnostics: A2UIDiagnostic[] = [];
    const surfaceId = validateSurfaceId(payload?.surfaceId, diagnostics);
    if (!surfaceId) {
      for (const d of diagnostics) emitDiagnostic(d);
      return { ok: false, messageType: "deleteSurface", diagnostics };
    }

    surfaces.delete(surfaceId);
    notify();
    return {
      ok: true,
      messageType: "deleteSurface",
      surfaceId,
      diagnostics,
    };
  };

  const processMessage = (raw: unknown): A2UIProcessResult => {
    if (!isPlainObject(raw)) {
      const diag: A2UIDiagnostic = {
        code: "INVALID_MESSAGE",
        message: "A2UI message must be a plain JSON object.",
      };
      emitDiagnostic(diag);
      return { ok: false, diagnostics: [diag] };
    }

    if ("createSurface" in raw && isPlainObject(raw.createSurface)) {
      return handleCreateSurface(raw.createSurface as unknown as A2UICreateSurfacePayload);
    }
    if ("surfaceUpdate" in raw && isPlainObject(raw.surfaceUpdate)) {
      return handleSurfaceUpdate(
        "surfaceUpdate",
        raw.surfaceUpdate as unknown as A2UISurfaceUpdatePayload
      );
    }
    if ("updateComponents" in raw && isPlainObject(raw.updateComponents)) {
      return handleSurfaceUpdate(
        "updateComponents",
        raw.updateComponents as unknown as A2UISurfaceUpdatePayload
      );
    }
    if ("dataModelUpdate" in raw && isPlainObject(raw.dataModelUpdate)) {
      return handleDataModelUpdate(
        "dataModelUpdate",
        raw.dataModelUpdate as unknown as A2UIDataModelUpdatePayload
      );
    }
    if ("updateDataModel" in raw && isPlainObject(raw.updateDataModel)) {
      return handleDataModelUpdate(
        "updateDataModel",
        raw.updateDataModel as unknown as A2UIDataModelUpdatePayload
      );
    }
    if ("beginRendering" in raw && isPlainObject(raw.beginRendering)) {
      return handleBeginRendering(raw.beginRendering as unknown as A2UIBeginRenderingPayload);
    }
    if ("deleteSurface" in raw && isPlainObject(raw.deleteSurface)) {
      return handleDeleteSurface(raw.deleteSurface as unknown as A2UIDeleteSurfacePayload);
    }

    const diag: A2UIDiagnostic = {
      code: "INVALID_MESSAGE",
      message:
        "Unrecognized A2UI message envelope (expected createSurface, surfaceUpdate, updateComponents, dataModelUpdate, updateDataModel, beginRendering, or deleteSurface).",
    };
    emitDiagnostic(diag);
    return { ok: false, diagnostics: [diag] };
  };

  const processMessages = (messages: readonly unknown[]): A2UIProcessBatchResult => {
    const diagnostics: A2UIDiagnostic[] = [];
    let processed = 0;
    let ok = true;
    for (const msg of messages) {
      const res = processMessage(msg);
      processed += 1;
      if (!res.ok) ok = false;
      diagnostics.push(...res.diagnostics);
    }
    return { ok, processed, diagnostics };
  };

  const processSingleJsonlLine = (
    rawLine: string,
    lineNumber: number,
    diagnosticsOut: A2UIDiagnostic[]
  ): { readonly processed: number; readonly ok: boolean } => {
    const trimmed = rawLine.trim();
    if (!trimmed) return { processed: 0, ok: true };
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      const res = processMessage(parsed);
      for (const d of res.diagnostics) {
        diagnosticsOut.push({ ...d, line: lineNumber });
      }
      return { processed: 1, ok: res.ok };
    } catch (err) {
      const diag: A2UIDiagnostic = {
        code: "INVALID_JSON",
        line: lineNumber,
        message: err instanceof Error ? err.message : "Malformed A2UI JSONL line.",
      };
      diagnosticsOut.push(diag);
      emitDiagnostic(diag);
      return { processed: 0, ok: false };
    }
  };

  const processJsonl = (jsonl: string): A2UIProcessBatchResult => {
    const diagnostics: A2UIDiagnostic[] = [];
    let processed = 0;
    let ok = true;
    const lines = jsonl.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
    for (let i = 0; i < lines.length; i += 1) {
      const step = processSingleJsonlLine(lines[i]!, i + 1, diagnostics);
      processed += step.processed;
      if (!step.ok) ok = false;
    }
    return { ok, processed, diagnostics };
  };

  const pushChunk = (chunk: string): A2UIProcessBatchResult => {
    const diagnostics: A2UIDiagnostic[] = [];
    let processed = 0;
    let ok = true;

    const combined = streamPendingLine + chunk;
    const hasTrailingCr = combined.endsWith("\r");
    const processable = hasTrailingCr ? combined.slice(0, -1) : combined;
    const normalized = processable.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    const parts = normalized.split("\n");
    const tail = parts.pop() ?? "";
    streamPendingLine = hasTrailingCr ? `${tail}\r` : tail;

    for (const line of parts) {
      streamLineCount += 1;
      const step = processSingleJsonlLine(line, streamLineCount, diagnostics);
      processed += step.processed;
      if (!step.ok) ok = false;
    }

    return { ok, processed, diagnostics };
  };

  const endStream = (): A2UIProcessBatchResult => {
    const diagnostics: A2UIDiagnostic[] = [];
    let processed = 0;
    let ok = true;

    if (streamPendingLine.length > 0) {
      const remaining = streamPendingLine.replace(/\r\n/g, "\n").replace(/\r/g, "");
      streamPendingLine = "";
      if (remaining.trim().length > 0) {
        streamLineCount += 1;
        const step = processSingleJsonlLine(remaining, streamLineCount, diagnostics);
        processed += step.processed;
        if (!step.ok) ok = false;
      }
    }

    return { ok, processed, diagnostics };
  };

  const emitUserAction = (
    surfaceId: string,
    componentId: string,
    actionName: string,
    context?: Readonly<Record<string, unknown>>,
    actionOptions?: A2UIUserActionOptions
  ): A2UIUserActionMessage => {
    const surface = surfaces.get(surfaceId);
    const effectiveSendDataModel = actionOptions?.sendDataModel ?? surface?.sendDataModel ?? false;
    const msg = buildUserActionMessage(
      surfaceId,
      componentId,
      actionName,
      context,
      surface?.state ?? {},
      {
        sendDataModel: effectiveSendDataModel,
        timestamp: actionOptions?.timestamp ?? options?.nowIso?.(),
      }
    );
    options?.onClientMessage?.(msg);
    return msg;
  };

  const createSurfaceActionHandlers = (
    surfaceId: string,
    defaultComponentId = "surface"
  ): Readonly<Record<string, ToneActionHandler>> => {
    const cache = new Map<string, ToneActionHandler>();
    const target: Record<string, ToneActionHandler> = {};
    return new Proxy<Record<string, ToneActionHandler>>(target, {
      get(_obj, prop) {
        if (typeof prop !== "string" || prop === "then" || FORBIDDEN_OBJECT_KEYS.has(prop)) {
          return undefined;
        }
        const existing = cache.get(prop);
        if (existing) return existing;
        const handler: ToneActionHandler = (params, ctx) => {
          const surface = surfaces.get(surfaceId);
          // Synchronize live runtime state back into surface state before emitting
          if (surface && isPlainObject(ctx.state)) {
            surface.state = sanitizePlainValue(ctx.state) as Record<string, unknown>;
          }
          emitUserAction(surfaceId, defaultComponentId, prop, params);
        };
        cache.set(prop, handler);
        return handler;
      },
    });
  };

  return {
    processMessage,
    processMessages,
    processJsonl,
    pushChunk,
    endStream,
    getSurface(surfaceId) {
      const internal = surfaces.get(surfaceId);
      return internal ? toPublicSurface(internal) : undefined;
    },
    getSurfaceSpec(surfaceId, opts) {
      const internal = surfaces.get(surfaceId);
      if (!internal) return null;
      if (!internal.isReady && !opts?.includeUnready) return null;
      return toPublicSurface(internal).spec;
    },
    listSurfaces() {
      return Array.from(surfaces.values(), toPublicSurface);
    },
    emitUserAction,
    createSurfaceActionHandlers,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    reset() {
      surfaces.clear();
      streamPendingLine = "";
      streamLineCount = 0;
      notify();
    },
  };
}
