// @vitest-environment happy-dom

import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { ToneButton } from "../../../../registry/systems/brands/tone/modules/ui/button.tsx";
import { toneCatalog } from "../catalog.ts";
import type { ToneRendererRuntime, ToneSpec, ToneValidationViolation } from "../core/index.ts";
import {
  createStandaloneOpenUIFactory,
  createToneOpenUILibrary,
  exportToneOpenUILibraryManifest,
  fromOpenUIParseResult,
  fromOpenUIParseResultWithReport,
  OPENUI_COMPONENT_COMPAT_MAP,
  TONE_OPENUI_EXAMPLES,
  type OpenUIComponentRenderProps,
  type OpenUIDefinedComponent,
  type OpenUIElementNode,
  type OpenUIFactory,
  type OpenUILibraryDefinition,
  type OpenUISecurityBlockEvent,
} from "../openui/index.ts";
import { toneRegistry } from "../registry.tsx";
import { ToneSpecRenderer } from "../renderer.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const originalAnimateDescriptor =
  typeof Element !== "undefined"
    ? Object.getOwnPropertyDescriptor(Element.prototype, "animate")
    : undefined;

beforeAll(() => {
  if (typeof Element !== "undefined") {
    Object.defineProperty(Element.prototype, "animate", {
      configurable: true,
      writable: true,
      value: undefined,
    });
  }
  if (typeof customElements !== "undefined" && !customElements.get("number-flow-react")) {
    class HappyDomNumberFlowElement extends HTMLElement {
      willUpdate(): void {}
      didUpdate(): void {}
    }
    customElements.define("number-flow-react", HappyDomNumberFlowElement);
  }
});

afterAll(() => {
  if (typeof Element !== "undefined" && originalAnimateDescriptor) {
    Object.defineProperty(Element.prototype, "animate", originalAnimateDescriptor);
  }
});

function el(
  typeName: string,
  props: Record<string, unknown> = {},
  extra: Partial<OpenUIElementNode> = {}
): OpenUIElementNode {
  return {
    type: "element",
    typeName,
    props,
    partial: extra.partial ?? false,
    ...(extra.statementId ? { statementId: extra.statementId } : {}),
    ...(extra.componentId ? { componentId: extra.componentId } : {}),
  };
}

function setNativeInputValue(input: HTMLInputElement, value: string): void {
  const descriptor = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value");
  descriptor?.set?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

// ── Self-Contained Mirror of `@openuidev/lang-core` signature.ts & extend.ts ─
// Validates exact Zod v4 `_zod.def` structure expected by OpenUI without any
// external `@openuidev/*` package or local scratch path dependency.

interface OpenUILikeZodDef {
  readonly type?: string;
  readonly innerType?: unknown;
  readonly element?: unknown;
  readonly options?: unknown[];
  readonly shape?: Record<string, unknown>;
}

function getZodDef(schema: unknown): OpenUILikeZodDef | undefined {
  return (schema as { _zod?: { def?: OpenUILikeZodDef } } | null | undefined)?._zod?.def;
}

function unwrapZod(schema: unknown): unknown {
  let current = schema;
  let def = getZodDef(current);
  while (def?.type === "optional" || def?.type === "default" || def?.type === "nullable") {
    current = def.innerType;
    def = getZodDef(current);
  }
  return current;
}

function getUnionOptions(schema: unknown): unknown[] | undefined {
  const def = getZodDef(schema);
  if (def?.type === "union" && Array.isArray(def.options)) return def.options;
  return undefined;
}

/**
 * Exact contract of `@openuidev/lang-core/src/extend.ts` `slotUnion()`:
 * A content slot holds a union of component refs, possibly optional or wrapped in `z.array(...)`.
 */
function openuiSlotUnion(schema: unknown, nameOf: Map<unknown, string>): unknown {
  const inner = unwrapZod(schema);
  const def = getZodDef(inner);
  if (def?.type === "array") return openuiSlotUnion(def.element, nameOf);
  return getUnionOptions(inner)?.some((o) => nameOf.has(o)) ? inner : undefined;
}

function openuiFindContentSlots<C>(
  byName: Map<string, OpenUIDefinedComponent<z.ZodObject<z.ZodRawShape>, C>>,
  nameOf: Map<unknown, string>
): string[] {
  const slots: string[] = [];
  for (const comp of byName.values()) {
    for (const [prop, schema] of Object.entries(comp.props.shape)) {
      if (openuiSlotUnion(schema, nameOf)) {
        slots.push(`${comp.name}.${prop}`);
      }
    }
  }
  return slots;
}

function openuiResolveTypeAnnotation(
  schema: unknown,
  nameOf: Map<unknown, string>,
  reactiveSet: WeakSet<object>
): string {
  const isReactive =
    typeof schema === "object" && schema !== null && reactiveSet.has(schema as object);
  const inner = unwrapZod(schema);
  const direct = nameOf.get(inner);
  if (direct) return isReactive ? `$binding<${direct}>` : direct;

  const unionOpts = getUnionOptions(inner);
  if (unionOpts) {
    const names = unionOpts.map((o) => openuiResolveTypeAnnotation(o, nameOf, reactiveSet));
    const joined = names.join(" | ");
    return isReactive ? `$binding<${joined}>` : joined;
  }

  const def = getZodDef(inner);
  if (def?.type === "array" && def.element) {
    const itemType = openuiResolveTypeAnnotation(def.element, nameOf, reactiveSet);
    const isUnion = getUnionOptions(unwrapZod(def.element)) !== undefined;
    const arr = isUnion ? `(${itemType})[]` : `${itemType}[]`;
    return isReactive ? `$binding<${arr}>` : arr;
  }

  const primitive = def?.type ?? "any";
  return isReactive ? `$binding<${primitive}>` : primitive;
}

function openuiSchemaSignature(
  name: string,
  props: z.ZodObject<z.ZodRawShape>,
  nameOf: Map<unknown, string>,
  reactiveSet: WeakSet<object>
): string {
  const fields = Object.entries(props.shape).map(([fieldName, fieldSchema]) => {
    const def = getZodDef(fieldSchema);
    const optional =
      def?.type === "optional" || def?.type === "default" || def?.type === "nullable";
    const typeStr = openuiResolveTypeAnnotation(fieldSchema, nameOf, reactiveSet);
    return `${fieldName}${optional ? "?" : ""}: ${typeStr}`;
  });
  return `${name}(${fields.join(", ")})`;
}

/**
 * Self-contained OpenUI-compatible factory supporting `reactive()`, `slotUnion()`
 * slot discovery, and immutable `library.extend({ components: { add, remove } })`.
 */
function createOpenUILangCoreCompatibleFactory<C = unknown>() {
  const reactiveSet = new WeakSet();
  const baseStandalone = createStandaloneOpenUIFactory<C>();

  const buildExtendableLibrary = (input: OpenUILibraryDefinition<C>) => {
    const lib = baseStandalone.createLibrary(input);
    const nameOf = new Map<unknown, string>(input.components.map((c) => [c.props, c.name]));

    const extend = (extension: {
      components?: {
        add?: Array<
          | OpenUIDefinedComponent<z.ZodObject<z.ZodRawShape>, C>
          | {
              component: OpenUIDefinedComponent<z.ZodObject<z.ZodRawShape>, C>;
              slots: string[];
            }
        >;
        remove?: string[];
      };
    }) => {
      const byName = new Map(input.components.map((c) => [c.name, c]));
      const nextNameOf = new Map<unknown, string>(nameOf);
      const slotRequests = new Map<string, string[]>();

      for (const entry of extension.components?.add ?? []) {
        const comp = "slots" in entry ? entry.component : entry;
        const slots = "slots" in entry ? entry.slots : undefined;
        byName.set(comp.name, comp);
        nextNameOf.set(comp.props, comp.name);
        if (slots) slotRequests.set(comp.name, slots);
      }

      const removed = new Set(extension.components?.remove ?? []);
      for (const rem of removed) {
        byName.delete(rem);
      }

      const discoveredSlots = openuiFindContentSlots(byName, nextNameOf);
      const placements = new Map<string, string[]>();
      for (const [compName, requested] of slotRequests) {
        for (const req of requested) {
          let resolvedPath: string | undefined;
          if (discoveredSlots.includes(req)) {
            resolvedPath = req;
          } else if (!req.includes(".")) {
            const matches = discoveredSlots.filter((s) => s.startsWith(`${req}.`));
            if (matches.length === 1) resolvedPath = matches[0];
          }
          if (!resolvedPath) {
            throw new Error(`[extend] Slot "${req}" for "${compName}" could not be resolved.`);
          }
          const existing = placements.get(resolvedPath) ?? [];
          if (!existing.includes(compName)) placements.set(resolvedPath, [...existing, compName]);
        }
      }

      const rebuiltComponents: OpenUIDefinedComponent<z.ZodObject<z.ZodRawShape>, C>[] = [];
      for (const comp of byName.values()) {
        let changed = false;
        const nextShape: Record<string, z.ZodTypeAny> = {};
        for (const [propKey, fieldSchema] of Object.entries(comp.props.shape)) {
          const slotPath = `${comp.name}.${propKey}`;
          const unionNode = openuiSlotUnion(fieldSchema, nextNameOf);
          if (unionNode) {
            const oldOpts = getUnionOptions(unionNode) ?? [];
            const kept = oldOpts.filter((o) => !removed.has(nextNameOf.get(o) ?? ""));
            const added = (placements.get(slotPath) ?? []).map((n) => byName.get(n)!.props);
            const nextOpts = [...kept, ...added.filter((a) => !kept.includes(a))];
            if (nextOpts.length !== oldOpts.length || nextOpts.some((o, i) => o !== oldOpts[i])) {
              changed = true;
              const nextUnion = z.union(
                nextOpts as unknown as readonly [z.ZodTypeAny, z.ZodTypeAny, ...z.ZodTypeAny[]]
              );
              nextShape[propKey] = z.array(nextUnion).optional();
              continue;
            }
          }
          nextShape[propKey] = fieldSchema as z.ZodTypeAny;
        }
        if (changed) {
          const nextProps = z.object(nextShape);
          rebuiltComponents.push({
            ...comp,
            props: nextProps,
            ref: nextProps as unknown as OpenUIDefinedComponent<
              z.ZodObject<z.ZodRawShape>,
              C
            >["ref"],
          });
        } else {
          rebuiltComponents.push(comp);
        }
      }

      const nextGroups = input.componentGroups
        ?.map((g) => ({ ...g, components: g.components.filter((n) => !removed.has(n)) }))
        .filter((g) => g.components.length > 0);

      return buildExtendableLibrary({
        ...input,
        id: undefined,
        components: rebuiltComponents,
        componentGroups: nextGroups,
      });
    };

    return {
      ...lib,
      extend,
      _nameOf: nameOf,
      _reactiveSet: reactiveSet,
    };
  };

  const factory: OpenUIFactory<C> = {
    defineComponent: (cfg) => baseStandalone.defineComponent(cfg),
    createLibrary: (def) => buildExtendableLibrary(def),
    reactive: <T extends z.ZodTypeAny>(schema: T) => {
      reactiveSet.add(schema);
      return schema;
    },
    action: () =>
      z.object({
        type: z.string(),
        url: z.string().optional(),
        steps: z.array(z.record(z.string(), z.unknown())).optional(),
      }),
  };

  return { factory, reactiveSet };
}

// ── Test Suites ──────────────────────────────────────────────────────────────

describe("OpenUI Hardening — Zero-Drift, Real .ref Unions, Compat Validation & Runtime dirtyPaths", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  // ── 1. Zero-Drift 58/58 Manifest Parity ────────────────────────────────────

  describe("1. Zero-Drift Single Source of Truth (58/58 components aligned with toneCatalog)", () => {
    it("exports 58/58 components in openui-library.json with 0 prop drift and 0 requiredness drift against toneCatalog", () => {
      const manifest = exportToneOpenUILibraryManifest(toneCatalog);
      const catalogJson = toneCatalog.toJsonSchema();

      const catalogNames = Object.keys(catalogJson.components);
      const manifestNames = Object.keys(manifest.components);

      expect(catalogNames).toHaveLength(58);
      expect(manifest.componentCount).toBe(58);
      expect(new Set(manifestNames)).toEqual(new Set(catalogNames));

      const ALLOWED_OPENUI_BRIDGE_PROPS = new Set(["children", "action"]);
      const driftedComponents: string[] = [];

      for (const name of catalogNames) {
        const catComp = catalogJson.components[name]!;
        const openuiComp = manifest.components[name]!;

        // Metadata parity
        expect(openuiComp.category, `${name}.category`).toBe(catComp.category);
        expect(openuiComp.slots, `${name}.slots`).toEqual(catComp.slots);
        expect(openuiComp.bindableProps, `${name}.bindableProps`).toEqual(catComp.bindableProps);
        expect(openuiComp.events, `${name}.events`).toEqual(catComp.events);

        const catProps = (catComp.propsSchema.properties ?? {}) as Record<string, unknown>;
        const openuiProps = (openuiComp.jsonSchema.properties ?? {}) as Record<string, unknown>;
        const catRequired = new Set<string>(
          Array.isArray(catComp.propsSchema.required)
            ? (catComp.propsSchema.required as string[])
            : []
        );
        const openuiRequired = new Set<string>(
          Array.isArray(openuiComp.jsonSchema.required)
            ? (openuiComp.jsonSchema.required as string[])
            : []
        );

        const missingInOpenUI = Object.keys(catProps).filter((k) => !Object.hasOwn(openuiProps, k));
        const unexpectedInOpenUI = Object.keys(openuiProps).filter(
          (k) => !Object.hasOwn(catProps, k) && !ALLOWED_OPENUI_BRIDGE_PROPS.has(k)
        );
        const requiredMismatch =
          catRequired.size !== openuiRequired.size ||
          [...catRequired].some((k) => !openuiRequired.has(k));

        if (missingInOpenUI.length > 0 || unexpectedInOpenUI.length > 0 || requiredMismatch) {
          driftedComponents.push(
            `${name}: missing=[${missingInOpenUI.join(",")}] unexpected=[${unexpectedInOpenUI.join(",")}] reqMismatch=${requiredMismatch}`
          );
        }

        // Every slot container must expose real `$ref` unions for `children` (never `unknown[]`)
        if (catComp.slots.length > 0) {
          const childrenSchema = openuiProps.children as {
            type?: string;
            items?: { anyOf?: Array<{ $ref?: string }> };
          };
          expect(childrenSchema?.type, `${name}.children.type`).toBe("array");
          expect(Array.isArray(childrenSchema?.items?.anyOf), `${name}.children.items.anyOf`).toBe(
            true
          );
          expect(childrenSchema.items!.anyOf!.length).toBeGreaterThanOrEqual(40);
          expect(
            childrenSchema.items!.anyOf!.every(
              (entry) => typeof entry.$ref === "string" && entry.$ref.startsWith("#/$defs/")
            )
          ).toBe(true);
          expect(openuiComp.signature).not.toContain("unknown[]");
        }
      }

      expect(driftedComponents).toEqual([]);

      // Canonical examples match toneCatalog props
      const joinedExamples = TONE_OPENUI_EXAMPLES.join("\n");
      expect(joinedExamples).toContain('KpiCard("Requests", "1.42M"');
      expect(joinedExamples).toContain(
        'BarChart(["Mon", "Tue", "Wed"], [{ id: "req", label: "Requests", data: [180, 210, 245] }])'
      );
      expect(joinedExamples).toContain('status: "in_progress"');
      expect(joinedExamples).toContain('domain: "docs.example.com"');
    });
  });

  // ── 2. Real OpenUI .ref Unions, signature.ts, and extend.ts slotUnion ──────

  describe("2. Real OpenUI .ref Unions, signature.ts Printing & extend.ts slotUnion() / library.extend()", () => {
    it("wires real .ref unions across all 12 toneCatalog containers, prints valid component names, and supports library.extend()", () => {
      const { factory, reactiveSet } = createOpenUILangCoreCompatibleFactory();
      const lib = createToneOpenUILibrary(factory, {}, { root: "Card" });

      const byName = new Map(Object.entries(lib.components));
      const nameOf = new Map<unknown, string>(
        Object.values(lib.components).map((c) => [c.props, c.name])
      );

      // Every toneCatalog container component (12 total) must be discovered by OpenUI's slotUnion()
      const expectedContainers = Object.entries(toneCatalog.components)
        .filter(([, def]) => "slots" in def && Array.isArray(def.slots) && def.slots.length > 0)
        .map(([name]) => name);

      expect(expectedContainers).toHaveLength(12);
      const discoveredSlots = openuiFindContentSlots(byName, nameOf);
      for (const containerName of expectedContainers) {
        expect(discoveredSlots).toContain(`${containerName}.children`);
      }

      // signature.ts must print real child component names & $binding<> reactive markers
      const cardSig = openuiSchemaSignature(
        "Card",
        lib.components.Card!.props,
        nameOf,
        reactiveSet
      );
      expect(cardSig).toContain("Card(children?: (");
      expect(cardSig).toContain("Text");
      expect(cardSig).toContain("KpiCard");
      expect(cardSig).toContain("BarChart");
      expect(cardSig).toContain("Stack");
      expect(cardSig).toContain("Form");
      expect(cardSig).toContain("Tabs");
      expect(cardSig).not.toContain("unknown");
      expect(cardSig).not.toContain("any[]");

      const inputSig = openuiSchemaSignature(
        "Input",
        lib.components.Input!.props,
        nameOf,
        reactiveSet
      );
      expect(inputSig).toContain("value?: $binding<string>");

      // Verify toneCatalog's base schemas were NOT mutated by reactive()
      expect(reactiveSet.has(toneCatalog.components.Input.props.shape.value)).toBe(false);

      // Exercise real library.extend() slot placement + component removal
      const CustomProductCard = factory.defineComponent({
        name: "CustomProductCard",
        props: z.object({ sku: z.string(), price: z.number() }),
        description: "Custom e-commerce product card",
        component: () => null,
      });

      const extended = (
        lib as unknown as {
          extend: (ext: Record<string, unknown>) => typeof lib & {
            _nameOf: Map<unknown, string>;
          };
        }
      ).extend({
        components: {
          add: [{ component: CustomProductCard, slots: ["Card", "Stack.children"] }],
          remove: ["Kbd"],
        },
      });

      expect(extended.components.CustomProductCard).toBeDefined();
      expect(extended.components.Kbd).toBeUndefined();
      // Base library remains untouched
      expect(lib.components.Kbd).toBeDefined();
      expect(lib.components.CustomProductCard).toBeUndefined();

      const extNameOf = new Map<unknown, string>(
        Object.values(extended.components).map((c) => [c.props, c.name])
      );
      const extCardSig = openuiSchemaSignature(
        "Card",
        extended.components.Card!.props,
        extNameOf,
        reactiveSet
      );
      const extStackSig = openuiSchemaSignature(
        "Stack",
        extended.components.Stack!.props,
        extNameOf,
        reactiveSet
      );

      expect(extCardSig).toContain("CustomProductCard");
      expect(extStackSig).toContain("CustomProductCard");
      expect(extCardSig).not.toContain("Kbd");
      expect(extStackSig).not.toContain("Kbd");
    });
  });

  // ── 3. Dual React & Vue Component Bridge (toneRegistry + Raw Tone*) ────────

  describe("3. Dual React/Vue Component Bridge (toneRegistry adapters + raw Tone* + hooks + security)", () => {
    it("renders both toneRegistry adapters and raw ToneButton in DOM with useTriggerAction, useStateField, and security filtering", () => {
      const triggerActionSpy = vi.fn();
      const onActionSpy = vi.fn();
      const setFieldSpy = vi.fn();
      const securityBlocks: OpenUISecurityBlockEvent[] = [];

      const base = createStandaloneOpenUIFactory<(rp: OpenUIComponentRenderProps) => unknown>();
      const hookFactory: OpenUIFactory<(rp: OpenUIComponentRenderProps) => unknown> = {
        defineComponent: (cfg) => base.defineComponent(cfg),
        createLibrary: (def) => base.createLibrary(def),
        useTriggerAction: () => triggerActionSpy,
        useFormName: () => "deployForm",
        useStateField: (name, initial) => ({
          name: String(name),
          value: initial ?? "initial-val",
          isReactive: true,
          setValue: setFieldSpy,
        }),
      };

      // Mode A: toneRegistry.components (ToneCardAdapter, ToneButtonAdapter, ToneInputAdapter)
      const registryLib = createToneOpenUILibrary(hookFactory, toneRegistry.components, {
        includeComponents: ["Card", "Button", "Input"],
        createElement: React.createElement as unknown as (
          c: unknown,
          p: Record<string, unknown> | null,
          ...ch: unknown[]
        ) => unknown,
        onAction: onActionSpy,
        onSecurityBlock: (ev) => securityBlocks.push(ev),
      });

      const RegistryBridgeCard = registryLib.components.Card!
        .component as React.ComponentType<OpenUIComponentRenderProps>;
      const RegistryBridgeButton = registryLib.components.Button!
        .component as React.ComponentType<OpenUIComponentRenderProps>;
      const RegistryBridgeInput = registryLib.components.Input!
        .component as React.ComponentType<OpenUIComponentRenderProps>;

      const renderNode = (val: unknown): React.ReactNode => {
        if (Array.isArray(val))
          return val.map((item, idx) => (
            <React.Fragment key={idx}>{renderNode(item)}</React.Fragment>
          ));
        if (val && typeof val === "object" && (val as OpenUIElementNode).type === "element") {
          const node = val as OpenUIElementNode;
          if (node.typeName === "Button") {
            return (
              <RegistryBridgeButton
                props={node.props}
                renderNode={renderNode}
                statementId={node.statementId}
              />
            );
          }
          if (node.typeName === "Input") {
            return (
              <RegistryBridgeInput
                props={node.props}
                renderNode={renderNode}
                statementId={node.statementId}
              />
            );
          }
        }
        return null;
      };

      act(() => {
        root.render(
          <RegistryBridgeCard
            props={{
              title: "Release Controls",
              children: [
                el(
                  "Input",
                  { label: "Tag", name: "releaseTag", value: "v1.2.0" },
                  { statementId: "tag-input" }
                ),
                el(
                  "Button",
                  {
                    label: "Launch Safe",
                    variant: "primary",
                    action: { type: "open_url", url: "https://tonenote.chendahuang.com/releases" },
                  },
                  { statementId: "safe-btn" }
                ),
                el(
                  "Button",
                  {
                    label: "Launch Unsafe",
                    variant: "secondary",
                    action: { type: "open_url", url: "javascript:alert(1)" },
                  },
                  { statementId: "unsafe-btn" }
                ),
              ],
            }}
            renderNode={renderNode}
            statementId="root-card"
          />
        );
      });

      expect(container.textContent).toContain("Release Controls");
      expect(container.textContent).toContain("Launch Safe");
      expect(container.textContent).toContain("Launch Unsafe");

      // Typing into ToneInputAdapter invokes factory.useStateField().setValue
      const inputEl = container.querySelector("input") as HTMLInputElement;
      expect(inputEl.value).toBe("v1.2.0");
      act(() => {
        setNativeInputValue(inputEl, "v1.3.0");
      });
      expect(setFieldSpy).toHaveBeenCalledWith("v1.3.0");

      // Clicking safe button triggers BOTH factory.useTriggerAction and options.onAction
      const buttons = Array.from(container.querySelectorAll("button"));
      const safeBtn = buttons.find((b) => b.textContent?.includes("Launch Safe"))!;
      const unsafeBtn = buttons.find((b) => b.textContent?.includes("Launch Unsafe"))!;

      act(() => {
        safeBtn.click();
      });
      expect(triggerActionSpy).toHaveBeenCalledTimes(1);
      expect(triggerActionSpy).toHaveBeenCalledWith("Launch Safe", "deployForm", {
        type: "open_url",
        url: "https://tonenote.chendahuang.com/releases",
      });
      expect(onActionSpy).toHaveBeenCalledWith(
        { type: "open_url", url: "https://tonenote.chendahuang.com/releases" },
        { component: "Button", statementId: "safe-btn" }
      );

      // Clicking unsafe button NEVER triggers action because `javascript:` was stripped
      act(() => {
        unsafeBtn.click();
      });
      expect(triggerActionSpy).toHaveBeenCalledTimes(1);
      expect(securityBlocks.some((b) => b.reason === "UNSAFE_URL")).toBe(true);

      // Mode B: Raw ToneButton (not toneRegistry adapter) maps label -> children & action -> onClick
      triggerActionSpy.mockClear();
      onActionSpy.mockClear();
      const rawLib = createToneOpenUILibrary(
        hookFactory,
        { Button: ToneButton },
        {
          includeComponents: ["Button"],
          createElement: React.createElement as unknown as (
            c: unknown,
            p: Record<string, unknown> | null,
            ...ch: unknown[]
          ) => unknown,
          onAction: onActionSpy,
        }
      );

      const RawBridgeButton = rawLib.components.Button!
        .component as React.ComponentType<OpenUIComponentRenderProps>;

      act(() => {
        root.render(
          <RawBridgeButton
            props={{
              label: "Deploy Raw ToneButton",
              variant: "primary",
              action: { type: "continue_conversation", message: "Proceed with deploy" },
            }}
            renderNode={() => null}
            statementId="raw-btn"
          />
        );
      });

      const rawBtnEl = container.querySelector("button")!;
      expect(rawBtnEl.textContent).toBe("Deploy Raw ToneButton");
      act(() => {
        rawBtnEl.click();
      });
      expect(triggerActionSpy).toHaveBeenCalledWith("Deploy Raw ToneButton", "deployForm", {
        type: "continue_conversation",
        message: "Proceed with deploy",
      });
      expect(onActionSpy).toHaveBeenCalledTimes(1);
    });

    it("supports custom options.componentAdapter and Vue 3 bridge with useTriggerAction & useStateField", () => {
      const vueTriggerSpy = vi.fn();
      const vueSetValueSpy = vi.fn();
      const hSpy = vi.fn(
        (comp: unknown, props?: Record<string, unknown> | null, slots?: unknown) => ({
          comp,
          props,
          slots,
        })
      );

      const base = createStandaloneOpenUIFactory<Record<string, unknown>>();
      const vueFactory: OpenUIFactory<Record<string, unknown>> = {
        defineComponent: (cfg) => base.defineComponent(cfg),
        createLibrary: (def) => base.createLibrary(def),
        useTriggerAction: () => vueTriggerSpy,
        useStateField: (name, getter) => ({
          name: typeof name === "function" ? name() : name,
          value: typeof getter === "function" ? (getter as () => unknown)() : getter,
          setValue: vueSetValueSpy,
        }),
      };

      const VueBtnSfc = { __name: "ToneButton" };
      const VueInputSfc = { __name: "ToneInput" };

      const vueLib = createToneOpenUILibrary(
        vueFactory,
        { Button: VueBtnSfc, Input: VueInputSfc },
        {
          framework: "vue",
          includeComponents: ["Button", "Input"],
          h: hSpy,
          componentAdapter: (ctx) => ({
            props: { ...ctx.props, "data-adapted": ctx.componentName },
            children: ctx.children,
          }),
        }
      );

      const btnWrapper = vueLib.components.Button!.component as {
        setup: (rp: OpenUIComponentRenderProps) => () => {
          props: Record<string, unknown>;
          slots?: { default: () => unknown };
        };
      };
      const btnVnode = btnWrapper.setup({
        props: {
          label: "Vue Action",
          action: { type: "open_url", url: "https://tonenote.chendahuang.com" },
        },
        renderNode: () => null,
        statementId: "vbtn",
      })();

      expect(btnVnode.props["data-adapted"]).toBe("Button");
      expect(btnVnode.slots?.default()).toBe("Vue Action");
      (btnVnode.props.onClick as () => void)();
      expect(vueTriggerSpy).toHaveBeenCalledWith("Vue Action", undefined, {
        type: "open_url",
        url: "https://tonenote.chendahuang.com",
      });

      const inputWrapper = vueLib.components.Input!.component as {
        setup: (rp: OpenUIComponentRenderProps) => () => { props: Record<string, unknown> };
      };
      const inputVnode = inputWrapper.setup({
        props: { name: "query", value: "tone" },
        renderNode: () => null,
        statementId: "vinput",
      })();
      (inputVnode.props.onChange as (ev: { target: { value: string } }) => void)({
        target: { value: "tone-ui" },
      });
      expect(vueSetValueSpy).toHaveBeenCalledWith("tone-ui");
    });
  });

  // ── 4. 100% OPENUI_COMPONENT_COMPAT_MAP Validation + Real DOM Rendering ────

  describe("4. Exhaustive OPENUI_COMPONENT_COMPAT_MAP → validateSpec() 100% Pass & Real ToneSpecRenderer DOM Mount", () => {
    const COMPAT_FIXTURES: Record<string, OpenUIElementNode> = {
      // Content & Typography
      TextContent: el("TextContent", { text: "Quarterly overview", size: "large-heavy" }),
      MarkDownRenderer: el("MarkDownRenderer", { textMarkdown: "**ARR** grew 28% YoY" }),
      Header: el("Header", { title: "Platform Health", subtitle: "Last 24h" }),
      CardHeader: el("CardHeader", { title: "Latency", subtitle: "p95 across regions" }),
      InlineHeader: el("InlineHeader", { heading: "Alerts", description: "Active triggers" }),
      Heading: el("Heading", { text: "Section H3", level: "h3" }),
      BoldText: el("BoldText", { value: "Critical Path" }),
      InlineCode: el("InlineCode", { code: "pnpm deploy" }),
      Blockquote: el("Blockquote", { quote: "Keep interfaces calm.", cite: "TN-BRAND-111" }),

      // Layout & Containers
      Card: el("Card", {
        sources: [
          { title: "Runbook", url: "https://docs.example.com/runbook", sourceName: "Docs" },
        ],
        children: [
          el("CardHeader", { title: "Release Card", subtitle: "Production rollout" }),
          el("TextContent", { text: "Healthy" }),
        ],
      }),
      ChartCard: el("ChartCard", {
        title: "Daily Throughput",
        description: "Requests per second",
        children: [
          el("BarChart", {
            labels: ["Mon", "Tue"],
            series: [el("Series", { category: "RPS", values: [120, 180] })],
          }),
        ],
      }),
      Stack: el("Stack", {
        direction: "row",
        gap: "m",
        children: [el("TextContent", { text: "Item 1" }), el("TextContent", { text: "Item 2" })],
      }),
      Row: el("Row", { children: [el("Badge", { label: "OK", variant: "success" })] }),
      Col: el("Col", { children: [el("TextContent", { text: "Column body" })] }),
      Carousel: el("Carousel", {
        children: [
          [el("TextContent", { text: "Slide A" })],
          [el("TextContent", { text: "Slide B" })],
        ],
      }),
      Separator: el("Separator", { orientation: "horizontal", label: "Details" }),
      Divider: el("Divider", { orientation: "horizontal" }),

      // Tables & Lists
      Table: el("Table", {
        caption: "Ignored legacy caption",
        columns: [
          el("Col", { label: "Region", data: ["US", "EU"], type: "string", align: "left" }),
          el("Col", { label: "Latency", data: [42, 58], type: "number", align: "right" }),
          el("Col", { label: "Meta", data: [{ tier: 1 }, ["a", "b"]], align: "center" }),
        ],
      }),
      DataTable: el("DataTable", {
        columns: [
          { key: "service", label: "Service" },
          { key: "ok", label: "Healthy", align: "right" },
        ],
        rows: [{ service: "edge-api", ok: true, extra: { nested: 1 } }],
      }),
      EditableTable: el("EditableTable", {
        name: "quotas",
        columns: [
          { key: "owner", header: "Owner", type: "text" },
          { key: "limit", header: "Limit", type: "number" },
        ],
        data: [{ id: "row-1", values: ["Alice", 500] }],
      }),
      EntityList: el("EntityList", {
        rows: [
          { left: "Region", right: "us-east-1" },
          { left: "Tags", right: ["edge", "prod"] },
        ],
      }),
      ListBlock: el("ListBlock", {
        items: [el("ListItem", { title: "Check health", subtitle: "All endpoints 200" })],
      }),
      ListItem: el("ListItem", { title: "Deploy canary", subtitle: "10% traffic" }),
      Steps: el("Steps", {
        items: [
          el("StepsItem", { title: "Build", details: "Bundled assets", tone: "success" }),
          el("StepsItem", { title: "Rollback", details: "Triggered alert", tone: "destructive" }),
        ],
      }),
      Timeline: el("Timeline", {
        items: [
          { title: "Migration started", timestamp: "10:00 UTC", description: "Snapshot created" },
          { title: "Lock timeout", tone: "destructive" },
        ],
      }),
      StepsItem: el("StepsItem", { title: "Verify", details: "Smoke tests green" }),

      // Forms & Inputs
      Form: el("Form", {
        name: "rollout-form",
        title: "Rollout",
        fields: [
          el("FormControl", {
            label: "Email",
            hint: "Ops contact",
            input: el("Input", { name: "email", placeholder: "ops@example.com", type: "email" }),
          }),
        ],
        buttons: el("Buttons", {
          buttons: [el("Button", { label: "Apply", variant: "primary" })],
        }),
      }),
      FormControl: el("FormControl", {
        label: "Service",
        input: el("Input", { name: "service", value: "api" }),
      }),
      Input: el("Input", { name: "host", label: "Host", value: "edge.tone.dev", type: "text" }),
      TextArea: el("TextArea", { name: "notes", label: "Notes", rows: 4, value: "Ready" }),
      Textarea: el("Textarea", { name: "summary", label: "Summary", rows: 3, value: "All green" }),
      Switch: el("Switch", { label: "Auto rollback", defaultChecked: true }),
      Checkbox: el("Checkbox", { label: "I confirm", defaultChecked: true }),
      Select: el("Select", {
        name: "env",
        label: "Environment",
        value: "prod",
        items: [
          el("SelectItem", { value: "prod", label: "Production" }),
          el("SelectItem", { value: "stg", label: "Staging" }),
        ],
      }),
      CheckboxGroup: el("CheckboxGroup", {
        name: "checks",
        label: "Checks",
        items: [el("CheckBoxItem", { label: "Smoke test", defaultChecked: true })],
      }),
      CheckBoxGroup: el("CheckBoxGroup", {
        name: "checks2",
        items: [el("CheckBoxItem", { label: "Canary ok", defaultChecked: false })],
      }),
      SwitchGroup: el("SwitchGroup", {
        name: "toggles",
        items: [el("SwitchItem", { label: "Alerts", defaultChecked: true })],
      }),
      RadioGroup: el("RadioGroup", {
        name: "mode",
        items: [
          el("RadioItem", { value: "fast", label: "Fast" }),
          el("RadioItem", { value: "safe", label: "Safe" }),
        ],
      }),
      Chips: el("Chips", {
        name: "filters",
        items: [el("ChipItem", { value: "all", label: "All" })],
      }),
      Slider: el("Slider", {
        name: "canary",
        variant: "discrete",
        min: 0,
        max: 100,
        step: 5,
        value: [25],
        label: "Canary %",
      }),
      DatePicker: el("DatePicker", {
        name: "releaseDate",
        label: "Release Date",
        value: "2026-12-16",
      }),
      Label: el("Label", { text: "Cluster Region", required: true }),

      // Buttons & Actions
      Button: el("Button", { label: "Deploy", variant: "default", size: "small" }),
      Buttons: el("Buttons", {
        buttons: [
          el("Button", { label: "Approve", variant: "primary" }),
          el("Button", { label: "Cancel", variant: "outline" }),
        ],
      }),
      IconButton: el("IconButton", { name: "Refresh", icon: "refresh" }),

      // Feedback & Tags
      Callout: el("Callout", { variant: "info", title: "Tip", description: "Zero downtime" }),
      TextCallout: el("TextCallout", {
        variant: "warning",
        title: "Quota",
        description: "85% used",
      }),
      Alert: el("Alert", { variant: "error", title: "Degraded", description: "High p99" }),
      Banner: el("Banner", {
        variant: "info",
        title: "Maintenance",
        description: "Sunday 02:00 UTC",
      }),
      StatusView: el("StatusView", {
        status: "not-found",
        title: "Missing report",
        description: "Check the link",
        actionLabel: "Go home",
      }),
      Tag: el("Tag", { text: "Stable", variant: "success" }),
      TagBlock: el("TagBlock", {
        tags: [el("Tag", { text: "v1.1", variant: "neutral" }), "Edge"],
      }),
      Badge: el("Badge", { label: "Verified", variant: "accent" }),
      Progress: el("Progress", { value: 64, max: 100, label: "Syncing" }),
      Avatar: el("Avatar", { name: "Ada Lovelace", src: "https://tonenote.chendahuang.com/a.png" }),

      // Navigation & Disclosure
      Tabs: el("Tabs", {
        items: [
          el("TabItem", {
            value: "overview",
            trigger: "Overview",
            content: [el("TextContent", { text: "Overview body" })],
          }),
          el("TabItem", {
            value: "logs",
            trigger: "Logs",
            content: "Plain log content",
          }),
        ],
      }),
      Accordion: el("Accordion", {
        items: [
          el("AccordionItem", {
            value: "a1",
            trigger: "SLA",
            content: [el("TextContent", { text: "99.95% uptime" })],
          }),
        ],
      }),
      FollowUpBlock: el("FollowUpBlock", {
        items: [el("FollowUpItem", { text: "Compare vs last week" })],
      }),
      FollowUpItem: el("FollowUpItem", { text: "Drill into errors" }),
      SectionBlock: el("SectionBlock", {
        isFoldable: true,
        sections: [
          el("SectionItem", {
            value: "s1",
            trigger: "Methodology",
            content: [el("TextContent", { text: "Rolling 7d window" })],
          }),
        ],
      }),

      // Charts (all standard + compiled + condensed + radar + scatter + pie/donut/radial + breakdown)
      BarChart: el("BarChart", {
        labels: ["Mon", "Tue", "Wed"],
        series: [el("Series", { category: "Requests", values: [180, 210, 245] })],
        variant: "stacked",
        xLabel: "Day",
        yLabel: "Count",
      }),
      BarChartCompiled: el("BarChartCompiled", {
        labels: ["Q1", "Q2"],
        series: [el("Series", { category: "Revenue", values: [120, 165] })],
        variant: "grouped",
      }),
      BarChartCondensed: el("BarChartCondensed", {
        data: [
          { label: "A", value: 10 },
          { label: "B", value: 25 },
        ],
      }),
      HorizontalBarChart: el("HorizontalBarChart", {
        labels: ["US", "EU"],
        series: [el("Series", { category: "Users", values: [420, 310] })],
      }),
      RadarChart: el("RadarChart", {
        labels: ["Speed", "Reliability", "Security"],
        series: [el("Series", { category: "Tone UI", values: [98, 99, 100] })],
      }),
      RadarChartCompiled: el("RadarChartCompiled", {
        axes: ["CPU", "RAM", "IO"],
        series: [{ name: "Node A", values: [60, 75, 45] }],
      }),
      LineChart: el("LineChart", {
        labels: ["10:00", "11:00"],
        series: [el("Series", { category: "p95", values: [110, 95] })],
        smooth: true,
      }),
      LineChartCompiled: el("LineChartCompiled", {
        labels: ["D1", "D2"],
        series: [el("Series", { category: "Active", values: [900, 1150] })],
      }),
      LineChartCondensed: el("LineChartCondensed", {
        data: [
          { label: "T1", value: 50 },
          { label: "T2", value: 65 },
        ],
      }),
      AreaChart: el("AreaChart", {
        labels: ["Jan", "Feb"],
        series: [el("Series", { category: "ARR", values: [40, 52] })],
      }),
      AreaChartCompiled: el("AreaChartCompiled", {
        labels: ["Jan", "Feb"],
        series: [el("Series", { category: "Tokens", values: [12, 19] })],
      }),
      AreaChartCondensed: el("AreaChartCondensed", {
        data: [
          { label: "W1", value: 20 },
          { label: "W2", value: 35 },
        ],
      }),
      LineAreaChart: el("LineAreaChart", {
        labels: ["M1", "M2"],
        series: [{ id: "s1", label: "Throughput", data: [80, 95], area: true }],
      }),
      ScatterChart: el("ScatterChart", {
        datasets: [
          {
            name: "Latency vs Load",
            data: [
              { x: "100rps", y: 42 },
              { x: "200rps", y: 68 },
            ],
          },
        ],
      }),
      ScatterChartCompiled: el("ScatterChartCompiled", {
        series: [
          {
            name: "Cluster",
            data: [
              { x: 1, y: 12 },
              { x: 2, y: 19 },
            ],
          },
        ],
      }),
      PieChart: el("PieChart", {
        labels: ["Enterprise", "Self-serve"],
        values: [70, 30],
        centerLabel: "Mix",
        centerValue: "100%",
      }),
      PieChartCompiled: el("PieChartCompiled", {
        slices: [
          el("Slice", { category: "Web", value: 65 }),
          el("Slice", { category: "Mobile", value: 35 }),
        ],
      }),
      DonutChart: el("DonutChart", {
        data: [
          { label: "Cached", value: 82 },
          { label: "Miss", value: 18 },
        ],
      }),
      RadialChart: el("RadialChart", { labels: ["SLA", "Budget"], values: [99.4, 80] }),
      RadialChartCompiled: el("RadialChartCompiled", {
        labels: ["Done", "Remaining"],
        values: [75, 25],
      }),
      SingleStackedBarChart: el("SingleStackedBarChart", {
        labels: ["Used", "Free"],
        values: [72, 28],
      }),
      BreakdownBar: el("BreakdownBar", {
        title: "Storage",
        items: [
          { label: "Snapshots", value: 45, detail: "45 GB" },
          { label: "Logs", value: 15, detail: "15 GB" },
        ],
        showPercent: true,
      }),

      // KPI & Metrics
      KpiCard: el("KpiCard", {
        title: "Requests",
        value: "1.42M",
        delta: "+8.4%",
        trend: "up",
        subtitle: "vs last 7d",
        sparkline: [120, 140, 180],
      }),
      MetricCard: el("MetricCard", {
        label: "Error Rate",
        value: "0.08%",
        delta: "-0.02%",
        trend: "down",
      }),
      StatCard: el("StatCard", { title: "Active Users", value: 18420, delta: "+12%", trend: "up" }),
      MetricIndicatorInline: el("MetricIndicatorInline", {
        value: "99.95%",
        subtext: "Uptime",
        trend: { direction: "up", value: "+0.02%" },
      }),
      MetricIndicatorWithStrikethrough: el("MetricIndicatorWithStrikethrough", {
        value: "$49",
        previousValue: "$79",
        subtext: "Pro Plan",
      }),

      // Overlays, Code & Media
      Dialog: el("Dialog", {
        title: "Inspect",
        triggerLabel: "Open Inspect",
        children: [el("TextContent", { text: "Dialog content" })],
      }),
      Modal: el("Modal", {
        title: "Edit",
        children: [el("TextContent", { text: "Modal body" })],
      }),
      DialogBlock: el("DialogBlock", {
        trigger: "View",
        title: "Details",
        description: "Preview",
        children: [el("TextContent", { text: "Details body" })],
      }),
      Sheet: el("Sheet", {
        title: "Inspector",
        side: "right",
        triggerLabel: "Open Sheet",
        children: [el("TextContent", { text: "Sheet body" })],
      }),
      Drawer: el("Drawer", {
        title: "Quick Actions",
        triggerLabel: "Open Drawer",
        children: [el("TextContent", { text: "Drawer body" })],
      }),
      DrawerBlock: el("DrawerBlock", {
        trigger: "More",
        title: "Drawer Block",
        children: [el("TextContent", { text: "Drawer block body" })],
      }),
      ConfirmDialog: el("ConfirmDialog", {
        title: "Delete cluster?",
        description: "Cannot be undone",
        tone: "destructive",
      }),
      AlertDialog: el("AlertDialog", {
        title: "Revoke key?",
        description: "Clients will disconnect",
        variant: "destructive",
        actionLabel: "Revoke",
      }),
      AlertDialogBlock: el("AlertDialogBlock", {
        title: "Purge cache?",
        description: "All edge nodes will cold-start",
        variant: "destructive",
      }),
      CodeBlock: el("CodeBlock", {
        language: "typescript",
        codeString: "export const ok: boolean = true;",
        title: "index.ts",
      }),
      Image: el("Image", { alt: "Banner", src: "https://tonenote.chendahuang.com/og.png" }),
      ImageBlock: el("ImageBlock", {
        alt: "Diagram",
        src: "https://tonenote.chendahuang.com/a.png",
      }),

      // All 9 AI-Native Components
      Sources: el("Sources", {
        sources: [
          { title: "Tone Docs", url: "https://tonenote.chendahuang.com/docs", sourceName: "Tone" },
        ],
      }),
      SourcesBar: el("SourcesBar", {
        items: [{ title: "RFC 6902", url: "https://datatracker.ietf.org/doc/html/rfc6902" }],
      }),
      DiffViewer: el("DiffViewer", {
        filename: "runtime.ts",
        language: "ts",
        before: "const a = 1;\n",
        after: "const a = 2;\n",
      }),
      ReasoningPanel: el("ReasoningPanel", {
        title: "Checked 3 files",
        durationMs: 1450,
        content: "Verified schema alignment.",
      }),
      ToolTrace: el("ToolTrace", {
        title: "Agent trace",
        steps: [
          {
            id: "t1",
            name: "read_file",
            status: "completed",
            durationMs: 12,
            summary: "Read catalog",
          },
          { name: "run_test", status: "running" },
        ],
      }),
      ToolCallCard: el("ToolCallCard", {
        name: "sql_query",
        status: "completed",
        args: { table: "events" },
        result: { count: 42 },
      }),
      AgentPlanCard: el("AgentPlanCard", {
        title: "Migration Plan",
        status: "running",
        steps: [
          { id: "p1", title: "Backup DB", status: "done" },
          { id: "p2", title: "Apply DDL", status: "running" },
          { title: "Verify", status: "failed" },
        ],
      }),
      TokenMeter: el("TokenMeter", { used: 32000, limit: 128000, label: "claude-4" }),
      ApprovalCard: el("ApprovalCard", {
        title: "Approve production deploy",
        description: "Deploys worker to global edge",
        risk: "destructive",
      }),
      ContextTray: el("ContextTray", {
        title: "Attached Context",
        items: [
          { id: "c1", label: "catalog.ts", kind: "file", meta: "2.3k loc" },
          { label: "session memory", kind: "memory" },
        ],
      }),
    };

    it("covers 100% of OPENUI_COMPONENT_COMPAT_MAP, passes toneCatalog.validateSpec(), and renders cleanly in ToneSpecRenderer + toneRegistry with 0 violations", () => {
      const mapKeys = Object.keys(OPENUI_COMPONENT_COMPAT_MAP);
      const missingFixtures = mapKeys.filter((k) => !Object.hasOwn(COMPAT_FIXTURES, k));
      expect(missingFixtures).toEqual([]);

      for (const alias of mapKeys) {
        const node = COMPAT_FIXTURES[alias]!;
        const report = fromOpenUIParseResultWithReport({ root: node });
        expect(report.securityBlocks, `Unexpected securityBlock for ${alias}`).toEqual([]);

        const validation = toneCatalog.validateSpec(report.spec);
        expect(
          validation.ok,
          `validateSpec() failed for OpenUI alias "${alias}": ${validation.ok ? "" : validation.message}`
        ).toBe(true);

        // Render non-portal components and overlays directly in real DOM with ToneSpecRenderer + toneRegistry
        const violations: ToneValidationViolation[] = [];
        expect(() => {
          act(() => {
            root.render(
              <ToneSpecRenderer
                spec={report.spec}
                registry={toneRegistry}
                onValidationError={(v) => violations.push(v)}
              />
            );
          });
        }, `ToneSpecRenderer threw for alias "${alias}"`).not.toThrow();

        expect(
          violations,
          `ToneSpecRenderer reported violations for alias "${alias}": ${JSON.stringify(violations)}`
        ).toEqual([]);
      }
    });

    it("normalizes CodeBlock language aliases, Slider single/range tuples, Timeline defaults, and overlay open/triggerLabel rules", () => {
      const langCases: Array<[string, string]> = [
        ["typescript", "ts"],
        ["javascript", "js"],
        ["shell", "bash"],
        ["zsh", "bash"],
        ["console", "bash"],
        ["yml", "yaml"],
        ["plaintext", "text"],
        ["plain", "text"],
        ["txt", "text"],
        ["", "text"],
        ["elixir-unknown", "text"],
      ];
      for (const [rawLang, expectedLang] of langCases) {
        const spec = fromOpenUIParseResult(
          el("CodeBlock", { language: rawLang, codeString: "x = 1" })
        );
        expect(toneCatalog.validateSpec(spec).ok).toBe(true);
        expect(spec.elements[spec.root]!.props.language).toBe(expectedLang);
      }

      // Slider [25] -> 25 and [10, 80] -> [10, 80]
      const singleSlider = fromOpenUIParseResult(el("Slider", { value: [25], min: 0, max: 100 }));
      expect(toneCatalog.validateSpec(singleSlider).ok).toBe(true);
      expect(singleSlider.elements[singleSlider.root]!.props.value).toBe(25);

      const rangeSlider = fromOpenUIParseResult(
        el("Slider", { value: [10, 80], min: 0, max: 100 })
      );
      expect(toneCatalog.validateSpec(rangeSlider).ok).toBe(true);
      expect(rangeSlider.elements[rangeSlider.root]!.props.value).toEqual([10, 80]);

      // Timeline missing id & time, destructive -> danger
      const timelineSpec = fromOpenUIParseResult(
        el("Timeline", {
          items: [
            { title: "Alert fired", timestamp: "12:01", tone: "destructive" },
            { title: "Recovered" },
          ],
        })
      );
      expect(toneCatalog.validateSpec(timelineSpec).ok).toBe(true);
      expect(timelineSpec.elements[timelineSpec.root]!.props.items).toEqual([
        { id: "item-0", title: "Alert fired", time: "12:01", tone: "danger" },
        { id: "item-1", title: "Recovered", time: "" },
      ]);

      // Dialog / Sheet / Drawer always carry boolean open & strip triggerLabel
      for (const overlayName of ["Dialog", "Sheet", "Drawer"] as const) {
        const overlaySpec = fromOpenUIParseResult(
          el(overlayName, { title: "Panel", triggerLabel: "Should Strip" })
        );
        expect(toneCatalog.validateSpec(overlaySpec).ok).toBe(true);
        const props = overlaySpec.elements[overlaySpec.root]!.props;
        expect(props.open).toBe(true);
        expect(props.triggerLabel).toBeUndefined();
      }
    });
  });

  // ── 5. Live React DOM dirtyPaths Protection during Streaming ───────────────

  describe("5. Live DOM Streaming dirtyPaths User Input Protection", () => {
    it("preserves user-typed Input value during incoming streaming spec.state updates and resumes sync after resetDirtyPaths()", () => {
      let liveRuntime: ToneRendererRuntime | null = null;

      const makeSpec = (email: string, status: string): ToneSpec => ({
        root: "card",
        state: {
          form: { email },
          status,
        },
        elements: {
          card: {
            type: "Card",
            props: { title: "Live Form" },
            children: ["email-field", "status-text"],
          },
          "email-field": {
            type: "Input",
            props: { label: "Contact", value: { $bindState: "/form/email" } },
          },
          "status-text": {
            type: "Text",
            props: { content: { $state: "/status" } },
          },
        },
      });

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={makeSpec("draft@example.com", "Streaming chunk 1")}
            registry={toneRegistry}
            isStreaming={true}
            onRuntimeReady={(rt) => {
              liveRuntime = rt;
            }}
          />
        );
      });

      const input = container.querySelector("input") as HTMLInputElement;
      expect(input.value).toBe("draft@example.com");
      expect(container.textContent).toContain("Streaming chunk 1");

      // User types into the bound input mid-stream
      act(() => {
        setNativeInputValue(input, "typed-by-user@tonenote.dev");
      });
      expect(input.value).toBe("typed-by-user@tonenote.dev");
      expect(liveRuntime!.getDirtyPaths().has("/form/email")).toBe(true);

      // Next streaming spec arrives trying to overwrite `/form/email` AND updating `/status`
      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={makeSpec("overwritten-by-llm@example.com", "Streaming chunk 2")}
            registry={toneRegistry}
            isStreaming={true}
            onRuntimeReady={(rt) => {
              liveRuntime = rt;
            }}
          />
        );
      });

      // User input is preserved while clean `/status` updates live!
      expect((container.querySelector("input") as HTMLInputElement).value).toBe(
        "typed-by-user@tonenote.dev"
      );
      expect(container.textContent).toContain("Streaming chunk 2");

      // After resetDirtyPaths(), streaming updates sync `/form/email` again
      act(() => {
        liveRuntime!.resetDirtyPaths();
      });
      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={makeSpec("synced-after-reset@example.com", "Streaming settled")}
            registry={toneRegistry}
            isStreaming={false}
            onRuntimeReady={(rt) => {
              liveRuntime = rt;
            }}
          />
        );
      });

      expect((container.querySelector("input") as HTMLInputElement).value).toBe(
        "synced-after-reset@example.com"
      );
      expect(container.textContent).toContain("Streaming settled");
    });
  });
});
