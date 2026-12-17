import {
  defineComponent,
  h,
  inject,
  isRef,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  watch,
  type Component,
  type InjectionKey,
  type PropType,
  type Ref,
  type VNode,
} from "vue";
import type { ToneAgent } from "../agent.ts";
import type {
  AnySlotMap,
  IntrinsicHtmlTag,
  SlotParamsOf,
  SlotProps,
  TonePrimitiveDefinition,
  TonePrimitiveInstance,
} from "../primitive.ts";

type CapitalizeSlot<S extends string> = S extends `${infer First}${infer Rest}`
  ? `${Uppercase<First>}${Rest}`
  : S;

export type VueTagMap<TSlotName extends string> = Record<TSlotName, IntrinsicHtmlTag>;

export interface UseVueTonePrimitiveOptions<TOptions extends Record<string, unknown>> {
  /** Initial or reactive primitive options (plain object, getter, or Vue `Ref`). */
  options?:
    | (Partial<TOptions> & { id?: string })
    | (() => Partial<TOptions> & { id?: string })
    | Ref<Partial<TOptions> & { id?: string }>;
  /** Optional live `ToneAgent` bridge; automatically attaches on mount and detaches on unmount. */
  agent?: ToneAgent;
  /** Optional stable `ref` identifier in `ToneAgent` snapshots. */
  agentRef?: string;
  /** Optional display label override for `ToneAgent`. */
  agentLabel?: string;
}

export interface UseVueTonePrimitiveResult<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
> {
  readonly instance: TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;
  readonly state: Ref<TState>;
  readonly api: TApi;
  getSlotProps: TonePrimitiveInstance<TOptions, TState, TApi, TSlots>["getSlotProps"];
}

export type VuePartsResult<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
  TTagMap extends VueTagMap<keyof TSlots & string>,
> = {
  [K in keyof TTagMap & string as CapitalizeSlot<K>]: Component;
} & {
  usePrimitive: () => {
    instance: TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;
    state: Ref<TState>;
    api: TApi;
  };
};

interface VuePrimitiveContextValue<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
> {
  instance: TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;
  state: Ref<TState>;
}

function capitalizeSlotName(slot: string): string {
  return slot.length === 0 ? slot : `${slot[0]!.toUpperCase()}${slot.slice(1)}`;
}

function composeVueHandlers(
  slotHandler: ((event: Event) => void) | undefined,
  userHandler: unknown
): ((event: Event) => void) | undefined {
  const userFns: Array<(event: Event) => void> = [];
  if (typeof userHandler === "function") {
    userFns.push(userHandler as (event: Event) => void);
  } else if (Array.isArray(userHandler)) {
    for (const fn of userHandler) {
      if (typeof fn === "function") {
        userFns.push(fn as (event: Event) => void);
      }
    }
  }
  if (!slotHandler && userFns.length === 0) return undefined;
  return (event: Event) => {
    slotHandler?.(event);
    for (const fn of userFns) {
      fn(event);
    }
  };
}

const VUE_EVENT_MAP: readonly {
  slotProp: keyof SlotProps;
  vueProp: string;
}[] = [
  { slotProp: "onClick", vueProp: "onClick" },
  { slotProp: "onKeyDown", vueProp: "onKeydown" },
  { slotProp: "onKeyUp", vueProp: "onKeyup" },
  { slotProp: "onInput", vueProp: "onInput" },
  { slotProp: "onChange", vueProp: "onChange" },
  { slotProp: "onFocus", vueProp: "onFocus" },
  { slotProp: "onBlur", vueProp: "onBlur" },
  { slotProp: "onPointerDown", vueProp: "onPointerdown" },
  { slotProp: "onPointerMove", vueProp: "onPointermove" },
  { slotProp: "onPointerUp", vueProp: "onPointerup" },
  { slotProp: "onPointerEnter", vueProp: "onPointerenter" },
  { slotProp: "onCompositionStart", vueProp: "onCompositionstart" },
  { slotProp: "onCompositionEnd", vueProp: "onCompositionend" },
];

const MAPPED_VUE_EVENT_PROPS = new Set(VUE_EVENT_MAP.map((item) => item.vueProp));

export function buildMergedVueProps(
  slotProps: SlotProps,
  userAttrs: Record<string, unknown>
): Record<string, unknown> {
  const merged: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(slotProps)) {
    if (
      key === "className" ||
      key === "textContent" ||
      key === "ref" ||
      key === "style" ||
      key.startsWith("on")
    ) {
      continue;
    }
    if (value === undefined) continue;
    if (key === "tabIndex") {
      merged.tabindex = value;
      continue;
    }
    if (key === "hidden" || key === "disabled") {
      merged[key] = Boolean(value);
      continue;
    }
    merged[key] = value;
  }

  for (const [key, value] of Object.entries(userAttrs)) {
    if (key === "class" || key === "style" || key === "ref" || MAPPED_VUE_EVENT_PROPS.has(key)) {
      continue;
    }
    merged[key] = value;
  }

  if (slotProps.className && userAttrs.class !== undefined) {
    merged.class = [slotProps.className, userAttrs.class];
  } else if (userAttrs.class !== undefined) {
    merged.class = userAttrs.class;
  } else if (slotProps.className) {
    merged.class = slotProps.className;
  }

  if (slotProps.style || userAttrs.style) {
    merged.style = [slotProps.style, userAttrs.style].filter(Boolean);
  }

  for (const { slotProp, vueProp } of VUE_EVENT_MAP) {
    const slotFn = slotProps[slotProp] as ((event: Event) => void) | undefined;
    const composed = composeVueHandlers(slotFn, userAttrs[vueProp]);
    if (composed) {
      merged[vueProp] = composed;
    }
  }

  const userRef = userAttrs.ref;
  if (slotProps.ref || userRef !== undefined) {
    const bindSlotRef = slotProps.ref;
    merged.ref = (el: unknown, refs?: Record<string, unknown>) => {
      bindSlotRef?.(typeof HTMLElement !== "undefined" && el instanceof HTMLElement ? el : null);
      if (typeof userRef === "function") {
        const fn = userRef as (value: unknown, allRefs?: Record<string, unknown>) => void;
        if (refs !== undefined) {
          fn(el, refs);
        } else {
          fn(el);
        }
      } else if (isRef(userRef)) {
        userRef.value = el;
      }
    };
  }

  return merged;
}

function resolveOptionInput<TOptions extends Record<string, unknown>>(
  input: UseVueTonePrimitiveOptions<TOptions>["options"]
): (Partial<TOptions> & { id?: string }) | undefined {
  if (!input) return undefined;
  if (typeof input === "function") return input();
  if (isRef(input)) {
    return input.value;
  }
  return input;
}

/**
 * Genuine Vue 3 composable (`useTonePrimitive`):
 * Instantiates any framework-agnostic `TonePrimitiveDefinition`, synchronizes reactive
 * `ref` state with `instance.subscribe`, binds `ToneAgent` on `onMounted`, and cleans up
 * deterministically on `onBeforeUnmount`.
 */
export function useTonePrimitive<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
>(
  primitive: TonePrimitiveDefinition<TOptions, TState, TApi, TSlots>,
  config: UseVueTonePrimitiveOptions<TOptions> = {}
): UseVueTonePrimitiveResult<TOptions, TState, TApi, TSlots> {
  const initialOptions = resolveOptionInput(config.options);
  const instance = primitive.create(initialOptions);
  const state = ref(instance.getState()) as Ref<TState>;

  const unsubscribe = instance.subscribe(() => {
    state.value = instance.getState();
  });

  if (config.options && (typeof config.options === "function" || isRef(config.options))) {
    watch(
      () => resolveOptionInput(config.options),
      (next) => {
        if (next) {
          instance.updateOptions(next);
          state.value = instance.getState();
        }
      },
      { deep: true }
    );
  }

  let detachAgent: (() => void) | null = null;
  onMounted(() => {
    if (config.agent) {
      detachAgent = config.agent.attach(instance, {
        ref: config.agentRef,
        label: config.agentLabel,
        framework: "vue",
      });
    }
  });

  onBeforeUnmount(() => {
    detachAgent?.();
    detachAgent = null;
    unsubscribe();
    instance.destroy();
  });

  return {
    instance,
    state,
    api: instance.api,
    getSlotProps: instance.getSlotProps,
  };
}

/**
 * Genuine Vue 3 adapter compiler (`createVueParts`):
 * Takes the exact same framework-agnostic `TonePrimitiveDefinition` + slot-to-tag map
 * used by React and Vanilla, generating reactive Vue 3 compound components using
 * `defineComponent`, `h`, `provide`/`inject`, `ref`, `onMounted`, and `onBeforeUnmount`.
 */
export function createVueParts<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
  TTagMap extends VueTagMap<keyof TSlots & string>,
>(
  primitive: TonePrimitiveDefinition<TOptions, TState, TApi, TSlots>,
  tagMap: TTagMap
): VuePartsResult<TOptions, TState, TApi, TSlots, TTagMap> {
  type LiveInstance = TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;
  type ContextVal = VuePrimitiveContextValue<TOptions, TState, TApi, TSlots>;

  const contextKey: InjectionKey<ContextVal> = Symbol(`tone-vue-${primitive.name}`);

  function usePrimitive(): { instance: LiveInstance; state: Ref<TState>; api: TApi } {
    const provided = inject(contextKey, null);
    if (!provided) {
      throw new Error(`Tone Vue primitive "${primitive.name}" parts must be rendered inside Root.`);
    }
    return {
      instance: provided.instance,
      state: provided.state,
      api: provided.instance.api,
    };
  }

  const parts: Record<string, unknown> = {
    usePrimitive,
  };

  for (const slotName of Object.keys(tagMap) as (keyof TTagMap & string)[]) {
    const tag = tagMap[slotName];
    const partName = capitalizeSlotName(slotName);

    if (slotName === "root") {
      const RootComponent = defineComponent({
        name: `ToneVue${capitalizeSlotName(primitive.name)}Root`,
        inheritAttrs: false,
        props: {
          options: {
            type: Object as PropType<Partial<TOptions> & { id?: string }>,
            default: undefined,
          },
          agent: {
            type: Object as PropType<ToneAgent>,
            default: undefined,
          },
          agentRef: {
            type: String,
            default: undefined,
          },
          agentLabel: {
            type: String,
            default: undefined,
          },
          onInstance: {
            type: Function as PropType<(instance: LiveInstance) => void>,
            default: undefined,
          },
        },
        setup(props, { attrs, slots }) {
          const instance = primitive.create(props.options);
          const state = ref(instance.getState()) as Ref<TState>;

          const unsubscribe = instance.subscribe(() => {
            state.value = instance.getState();
          });

          provide(contextKey, { instance, state });

          watch(
            () => props.options,
            (next) => {
              if (next) {
                instance.updateOptions(next);
                state.value = instance.getState();
              }
            },
            { deep: true }
          );

          let detachAgent: (() => void) | null = null;
          onMounted(() => {
            props.onInstance?.(instance);
            if (props.agent) {
              detachAgent = props.agent.attach(instance, {
                ref: props.agentRef,
                label: props.agentLabel,
                framework: "vue",
              });
            }
          });

          onBeforeUnmount(() => {
            detachAgent?.();
            detachAgent = null;
            unsubscribe();
            instance.destroy();
          });

          return (): VNode => {
            // Read reactive state so Vue tracks root updates.
            void state.value;
            const slotProps = instance.getSlotProps("root" as keyof TSlots & string);
            const vueProps = buildMergedVueProps(slotProps, attrs);
            return h(tag, vueProps, slots.default?.());
          };
        },
      });

      parts[partName] = RootComponent;
      continue;
    }

    const SlotComponent = defineComponent({
      name: `ToneVue${capitalizeSlotName(primitive.name)}${partName}`,
      inheritAttrs: false,
      props: {
        slotParams: {
          type: null as unknown as PropType<SlotParamsOf<TSlots[typeof slotName]>>,
          default: undefined,
        },
      },
      setup(props, { attrs, slots }) {
        const { instance, state } = usePrimitive();

        return (): VNode => {
          // Track reactive store snapshot on every render pass.
          void state.value;
          const slotProps = instance.getSlotProps(
            slotName as keyof TSlots & string,
            props.slotParams
          );
          const vueProps = buildMergedVueProps(slotProps, attrs);
          const children = slots.default ? slots.default() : slotProps.textContent;
          return h(tag, vueProps, children);
        };
      },
    });

    parts[partName] = SlotComponent;
  }

  return parts as VuePartsResult<TOptions, TState, TApi, TSlots, TTagMap>;
}
