import type { ToneAgent } from "../agent.ts";
import type {
  AnySlotMap,
  IntrinsicHtmlTag,
  SlotProps,
  TonePrimitiveDefinition,
  TonePrimitiveInstance,
} from "../primitive.ts";
import {
  PICKER_VANILLA_TREE,
  TonePickerPrimitive,
  type TonePickerOptions,
} from "../primitives/picker.ts";
import { mergeClassNames } from "../store.ts";

export interface VanillaRepeatItem {
  key: string;
  params: unknown;
  label?: string;
}

export interface VanillaRepeatConfig<
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlotName extends string,
> {
  slot: TSlotName;
  tag: IntrinsicHtmlTag;
  className?: string;
  getItems: (state: TState, api: TApi) => readonly VanillaRepeatItem[];
}

export interface VanillaSlotNode<
  TState extends Record<string, unknown> = Record<string, unknown>,
  TApi extends Record<string, unknown> = Record<string, unknown>,
  TSlotName extends string = string,
> {
  slot: TSlotName;
  tag: IntrinsicHtmlTag;
  className?: string;
  text?: string;
  children?: readonly VanillaSlotNode<TState, TApi, TSlotName>[];
  repeat?: VanillaRepeatConfig<TState, TApi, TSlotName>;
}

export interface VanillaMountOptions<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
> {
  /** Primitive configuration options forwarded to `primitive.create(options)`. */
  options?: Partial<TOptions> & { id?: string };
  /** Declarative DOM tree layout describing how slots nest inside the container. */
  tree: VanillaSlotNode<TState, TApi, keyof TSlots & string>;
  /** Optional live `ToneAgent` bridge; automatically attaches on mount and detaches on destroy. */
  agent?: ToneAgent;
  /** Optional stable `ref` identifier for `ToneAgent`. */
  agentRef?: string;
  /** Optional label override for `ToneAgent`. */
  agentLabel?: string;
}

export interface VanillaMountedPrimitive<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
> {
  readonly instance: TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;
  readonly root: HTMLElement;
  getElement: (slot: keyof TSlots & string) => HTMLElement | null;
  getRepeatedElements: (slot: keyof TSlots & string) => readonly HTMLElement[];
  sync: () => void;
  destroy: () => void;
}

const EVENT_BINDINGS: readonly {
  prop: keyof SlotProps;
  domEvent: string;
}[] = [
  { prop: "onClick", domEvent: "click" },
  { prop: "onKeyDown", domEvent: "keydown" },
  { prop: "onKeyUp", domEvent: "keyup" },
  { prop: "onInput", domEvent: "input" },
  { prop: "onChange", domEvent: "change" },
  { prop: "onFocus", domEvent: "focus" },
  { prop: "onBlur", domEvent: "blur" },
  { prop: "onPointerDown", domEvent: "pointerdown" },
  { prop: "onPointerMove", domEvent: "pointermove" },
  { prop: "onPointerUp", domEvent: "pointerup" },
  { prop: "onPointerEnter", domEvent: "pointerenter" },
  { prop: "onCompositionStart", domEvent: "compositionstart" },
  { prop: "onCompositionEnd", domEvent: "compositionend" },
];

interface BoundNodeRecord {
  element: HTMLElement;
  slot: string;
  extraClassName?: string;
  explicitText?: string;
  hasElementChildren: boolean;
  latestProps: SlotProps;
  managedDynamicAttrs: Set<string>;
  managedStyleKeys: Set<string>;
  unbindEvents: () => void;
}

interface RepeatHostRecord<
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
> {
  parentElement: HTMLElement;
  config: VanillaRepeatConfig<TState, TApi, string>;
  itemRecords: Map<string, BoundNodeRecord>;
}

function bindStableDomEvents(record: BoundNodeRecord): () => void {
  const listeners: Array<{ domEvent: string; listener: EventListener }> = [];
  for (const { prop, domEvent } of EVENT_BINDINGS) {
    const listener: EventListener = (event) => {
      const handler = record.latestProps[prop] as ((ev: Event) => void) | undefined;
      handler?.(event);
    };
    record.element.addEventListener(domEvent, listener);
    listeners.push({ domEvent, listener });
  }
  return () => {
    for (const { domEvent, listener } of listeners) {
      record.element.removeEventListener(domEvent, listener);
    }
  };
}

function applySlotPropsToDom(
  record: BoundNodeRecord,
  nextProps: SlotProps,
  fallbackText?: string
): void {
  const el = record.element;
  record.latestProps = nextProps;

  if (nextProps.id !== undefined) {
    el.id = nextProps.id;
  }
  if (nextProps.role !== undefined) {
    el.setAttribute("role", nextProps.role);
  } else {
    el.removeAttribute("role");
  }

  const mergedClass = mergeClassNames(nextProps.className, record.extraClassName);
  if (el.className !== mergedClass) {
    el.className = mergedClass;
  }

  const nextStyleKeys = new Set<string>();
  if (nextProps.style) {
    for (const [propName, propVal] of Object.entries(nextProps.style)) {
      if (propVal === undefined) continue;
      nextStyleKeys.add(propName);
      if (propName.startsWith("--")) {
        el.style.setProperty(propName, String(propVal));
      } else {
        (el.style as unknown as Record<string, string>)[propName] = String(propVal);
      }
    }
  }
  for (const prevStyleKey of record.managedStyleKeys) {
    if (!nextStyleKeys.has(prevStyleKey)) {
      if (prevStyleKey.startsWith("--")) {
        el.style.removeProperty(prevStyleKey);
      } else {
        (el.style as unknown as Record<string, string>)[prevStyleKey] = "";
      }
    }
  }
  record.managedStyleKeys = nextStyleKeys;

  if (nextProps.tabIndex !== undefined) {
    el.tabIndex = nextProps.tabIndex;
    el.setAttribute("tabindex", String(nextProps.tabIndex));
  }

  el.hidden = Boolean(nextProps.hidden);

  if ("disabled" in el) {
    (el as HTMLButtonElement).disabled = Boolean(nextProps.disabled);
  }

  if (nextProps.type !== undefined && "type" in el) {
    el.setAttribute("type", nextProps.type);
  }

  if (nextProps.placeholder !== undefined && "placeholder" in el) {
    (el as HTMLInputElement).placeholder = nextProps.placeholder;
  }

  if (nextProps.value !== undefined && "value" in el) {
    const inputEl = el as HTMLInputElement;
    if (inputEl.value !== nextProps.value) {
      inputEl.value = nextProps.value;
    }
  }

  const nextDynamicAttrs = new Set<string>();
  for (const [key, value] of Object.entries(nextProps)) {
    if (!key.startsWith("data-") && !key.startsWith("aria-")) continue;
    if (value === undefined || value === false) continue;
    const stringVal = value === true ? "true" : String(value);
    nextDynamicAttrs.add(key);
    if (el.getAttribute(key) !== stringVal) {
      el.setAttribute(key, stringVal);
    }
  }

  for (const prevAttr of record.managedDynamicAttrs) {
    if (!nextDynamicAttrs.has(prevAttr)) {
      el.removeAttribute(prevAttr);
    }
  }
  record.managedDynamicAttrs = nextDynamicAttrs;

  if (!record.hasElementChildren) {
    const text = record.explicitText ?? nextProps.textContent ?? fallbackText;
    if (text !== undefined && el.textContent !== text) {
      el.textContent = text;
    }
  }
}

/**
 * Vanilla DOM adapter (`mountVanillaPrimitive`):
 * Mounts the exact same framework-agnostic `TonePrimitiveDefinition` into real interactive
 * DOM elements with keyed reconciliation, full keyboard/mouse/ARIA sync, optional live
 * `ToneAgent` attachment, and deterministic `destroy()` cleanup.
 */
export function mountVanillaPrimitive<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
>(
  primitive: TonePrimitiveDefinition<TOptions, TState, TApi, TSlots>,
  container: HTMLElement,
  mountOptions: VanillaMountOptions<TOptions, TState, TApi, TSlots>
): VanillaMountedPrimitive<TOptions, TState, TApi, TSlots> {
  const doc = container.ownerDocument ?? document;
  const instance = primitive.create(mountOptions.options);

  const staticRecords: BoundNodeRecord[] = [];
  const elementsBySlot = new Map<string, HTMLElement>();
  const repeatHosts: RepeatHostRecord<TState, TApi>[] = [];

  function buildNode(node: VanillaSlotNode<TState, TApi, keyof TSlots & string>): HTMLElement {
    const el = doc.createElement(node.tag) as unknown as HTMLElement;
    const hasChildren = Boolean((node.children && node.children.length > 0) || node.repeat);

    const record: BoundNodeRecord = {
      element: el,
      slot: node.slot,
      extraClassName: node.className,
      explicitText: node.text,
      hasElementChildren: hasChildren,
      latestProps: {},
      managedDynamicAttrs: new Set<string>(),
      managedStyleKeys: new Set<string>(),
      unbindEvents: () => {},
    };
    record.unbindEvents = bindStableDomEvents(record);
    staticRecords.push(record);
    elementsBySlot.set(node.slot, el);

    if (node.children) {
      for (const child of node.children) {
        el.appendChild(buildNode(child));
      }
    }

    if (node.repeat) {
      repeatHosts.push({
        parentElement: el,
        config: node.repeat as VanillaRepeatConfig<TState, TApi, string>,
        itemRecords: new Map<string, BoundNodeRecord>(),
      });
    }

    return el;
  }

  const root = buildNode(mountOptions.tree);
  container.appendChild(root);

  // Attach initial DOM element refs on static slots so behaviors immediately hold live nodes.
  for (const record of staticRecords) {
    const props = instance.getSlotProps(record.slot as keyof TSlots & string);
    props.ref?.(record.element);
  }

  function reconcileRepeats(): void {
    const state = instance.getState();
    for (const host of repeatHosts) {
      const items = host.config.getItems(state, instance.api);
      const activeKeys = new Set(items.map((item) => item.key));

      // Remove stale repeated DOM nodes that are no longer in the live list.
      for (const [key, oldRecord] of Array.from(host.itemRecords.entries())) {
        if (!activeKeys.has(key)) {
          oldRecord.latestProps.ref?.(null);
          oldRecord.unbindEvents();
          oldRecord.element.remove();
          host.itemRecords.delete(key);
        }
      }

      // Create or reuse DOM nodes in order (preserving live DOM focus on surviving nodes).
      items.forEach((item, index) => {
        let record = host.itemRecords.get(item.key);
        const slotProps = instance.getSlotProps(
          host.config.slot as keyof TSlots & string,
          item.params as never
        );

        if (!record) {
          const el = doc.createElement(host.config.tag) as unknown as HTMLElement;
          record = {
            element: el,
            slot: host.config.slot,
            extraClassName: host.config.className,
            hasElementChildren: false,
            latestProps: slotProps,
            managedDynamicAttrs: new Set<string>(),
            managedStyleKeys: new Set<string>(),
            unbindEvents: () => {},
          };
          record.unbindEvents = bindStableDomEvents(record);
          host.itemRecords.set(item.key, record);
        }

        applySlotPropsToDom(record, slotProps, item.label);
        slotProps.ref?.(record.element);

        const currentChildAtIndex = host.parentElement.children[index] ?? null;
        if (currentChildAtIndex !== record.element) {
          host.parentElement.insertBefore(record.element, currentChildAtIndex);
        }
      });
    }
  }

  function sync(): void {
    if (instance.isDestroyed()) return;
    for (const record of staticRecords) {
      const slotProps = instance.getSlotProps(record.slot as keyof TSlots & string);
      applySlotPropsToDom(record, slotProps);
    }
    reconcileRepeats();
  }

  // Initial synchronous render pass.
  sync();

  const unsubscribe = instance.subscribe(() => {
    sync();
  });

  const detachAgent = mountOptions.agent
    ? mountOptions.agent.attach(instance, {
        ref: mountOptions.agentRef,
        label: mountOptions.agentLabel,
        framework: "vanilla",
        getRootElement: () => root,
      })
    : null;

  let destroyed = false;

  return {
    instance,
    root,
    getElement(slot) {
      return elementsBySlot.get(slot) ?? null;
    },
    getRepeatedElements(slot) {
      const results: HTMLElement[] = [];
      for (const host of repeatHosts) {
        if (host.config.slot === slot) {
          for (const rec of host.itemRecords.values()) {
            results.push(rec.element);
          }
        }
      }
      return results;
    },
    sync,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      detachAgent?.();
      unsubscribe();

      for (const host of repeatHosts) {
        for (const rec of host.itemRecords.values()) {
          rec.latestProps.ref?.(null);
          rec.unbindEvents();
          rec.element.remove();
        }
        host.itemRecords.clear();
      }

      for (const rec of staticRecords) {
        rec.latestProps.ref?.(null);
        rec.unbindEvents();
      }

      instance.destroy();
      root.remove();
    },
  };
}

export interface MountTonePickerOptions extends Partial<TonePickerOptions> {
  id?: string;
  agent?: ToneAgent;
  agentRef?: string;
  agentLabel?: string;
}

/**
 * Convenience zero-framework mounter for `TonePickerPrimitive` into any DOM container.
 * Returns the live mounted handle with `instance`, `root`, `getElement()`, and `destroy()`.
 */
export function mountTonePicker(container: HTMLElement, config: MountTonePickerOptions = {}) {
  const { agent, agentRef, agentLabel, ...pickerOptions } = config;
  return mountVanillaPrimitive(TonePickerPrimitive, container, {
    options: pickerOptions,
    tree: PICKER_VANILLA_TREE,
    agent,
    agentRef,
    agentLabel,
  });
}
