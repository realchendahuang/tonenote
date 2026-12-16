import type { ToneAgent } from "../agent.ts";
import type {
  AnySlotMap,
  SlotParamsOf,
  SlotProps,
  TonePrimitiveDefinition,
  TonePrimitiveInstance,
} from "../primitive.ts";

/** Minimal structural match for SolidJS `Accessor<T>`. */
export type SolidAccessor<T> = () => T;

/** Minimal structural match for SolidJS `Setter<T>`. */
export type SolidSetter<T> = (value: T | ((prev: T) => T)) => T;

/** Structural bridge to `solid-js` reactive primitives (zero hard peer-dependency bloat). */
export interface SolidReactivePrimitives {
  createSignal: <T>(
    value: T,
    options?: { equals?: false | ((prev: T, next: T) => boolean) }
  ) => [SolidAccessor<T>, SolidSetter<T>];
  onCleanup: (fn: () => void) => void;
  createEffect?: (fn: () => void) => void;
}

export interface CreateSolidTonePrimitiveConfig<TOptions extends Record<string, unknown>> {
  /** Initial or reactive options (plain object or Solid `Accessor`). */
  options?:
    | (Partial<TOptions> & { id?: string })
    | SolidAccessor<Partial<TOptions> & { id?: string }>;
  /** Optional live `ToneAgent` bridge; automatically attaches and detaches on cleanup. */
  agent?: ToneAgent;
  /** Optional stable `ref` identifier in `ToneAgent` snapshots. */
  agentRef?: string;
  /** Optional display label override for `ToneAgent`. */
  agentLabel?: string;
}

export interface SolidTonePrimitiveResult<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
> {
  readonly instance: TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;
  readonly state: SolidAccessor<TState>;
  readonly api: TApi;
  getSlotProps: <K extends keyof TSlots & string>(
    slot: K,
    ...args: [undefined] extends [SlotParamsOf<TSlots[K]>]
      ? [params?: undefined, userProps?: Record<string, unknown>]
      : [params: SlotParamsOf<TSlots[K]>, userProps?: Record<string, unknown>]
  ) => Record<string, unknown>;
}

const SOLID_EVENT_KEYS: readonly (keyof SlotProps)[] = [
  "onClick",
  "onKeyDown",
  "onKeyUp",
  "onInput",
  "onChange",
  "onFocus",
  "onBlur",
  "onPointerDown",
  "onPointerMove",
  "onPointerUp",
  "onPointerEnter",
  "onCompositionStart",
  "onCompositionEnd",
];

function composeSolidHandlers(
  slotHandler: ((event: Event) => void) | undefined,
  userHandler: unknown
): ((event: Event) => void) | undefined {
  const userFn = typeof userHandler === "function" ? (userHandler as (e: Event) => void) : null;
  if (!slotHandler && !userFn) return undefined;
  return (event: Event) => {
    slotHandler?.(event);
    userFn?.(event);
  };
}

/**
 * Converts Tone SDK `SlotProps` into SolidJS JSX props (`className` -> `class`,
 * composes event handlers and `ref` callbacks cleanly).
 */
export function toSolidSlotProps(
  slotProps: SlotProps,
  userProps?: Record<string, unknown>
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
    merged[key] = value;
  }

  const classes = [slotProps.className, userProps?.class, userProps?.className]
    .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
    .join(" ");
  if (classes) {
    merged.class = classes;
  }

  if (slotProps.style || userProps?.style) {
    if (typeof userProps?.style === "object" && userProps.style !== null) {
      merged.style = { ...slotProps.style, ...(userProps.style as Record<string, unknown>) };
    } else if (slotProps.style) {
      merged.style = slotProps.style;
    } else {
      merged.style = userProps?.style;
    }
  }

  const mappedEventLowerKeys = new Set<string>();
  for (const evKey of SOLID_EVENT_KEYS) {
    const slotFn = slotProps[evKey] as ((event: Event) => void) | undefined;
    const lowerKey = evKey.toLowerCase();
    mappedEventLowerKeys.add(lowerKey);
    const userFn = userProps?.[evKey] ?? userProps?.[lowerKey];
    const composed = composeSolidHandlers(slotFn, userFn);
    if (composed) {
      merged[evKey] = composed;
    }
  }

  const slotRef = slotProps.ref;
  const userRef = userProps?.ref;
  if (slotRef || typeof userRef === "function") {
    merged.ref = (el: HTMLElement | null) => {
      slotRef?.(el);
      if (typeof userRef === "function") {
        (userRef as (node: HTMLElement | null) => void)(el);
      }
    };
  }

  if (userProps) {
    for (const [key, value] of Object.entries(userProps)) {
      if (
        key === "class" ||
        key === "className" ||
        key === "style" ||
        key === "ref" ||
        key in merged ||
        mappedEventLowerKeys.has(key)
      ) {
        continue;
      }
      merged[key] = value;
    }
  }

  return merged;
}

/**
 * Connects any Tone UI headless primitive (`TonePickerPrimitive`, `ToneDialogPrimitive`,
 * `ToneTabsPrimitive`, or custom `defineTonePrimitive`) to SolidJS signals and lifecycle cleanup.
 */
export function createSolidTonePrimitive<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
>(
  definition: TonePrimitiveDefinition<TOptions, TState, TApi, TSlots>,
  reactive: SolidReactivePrimitives,
  config: CreateSolidTonePrimitiveConfig<TOptions> = {}
): SolidTonePrimitiveResult<TOptions, TState, TApi, TSlots> {
  const readOptions = (): (Partial<TOptions> & { id?: string }) | undefined =>
    typeof config.options === "function" ? config.options() : config.options;

  const instance = definition.create(readOptions());
  const [state, setState] = reactive.createSignal<TState>(instance.getState(), { equals: false });

  const unsubscribe = instance.subscribe(() => {
    setState(() => instance.getState());
  });

  if (typeof config.options === "function" && reactive.createEffect) {
    let initial = true;
    reactive.createEffect(() => {
      const next = (config.options as SolidAccessor<Partial<TOptions> & { id?: string }>)();
      if (initial) {
        initial = false;
        return;
      }
      if (next) {
        instance.updateOptions(next);
      }
    });
  }

  let detachAgent: (() => void) | null = null;
  if (config.agent) {
    detachAgent = config.agent.attach(instance, {
      ref: config.agentRef,
      label: config.agentLabel,
      framework: "solid",
    });
  }

  reactive.onCleanup(() => {
    detachAgent?.();
    unsubscribe();
    instance.destroy();
  });

  const getSlotProps: SolidTonePrimitiveResult<TOptions, TState, TApi, TSlots>["getSlotProps"] = (
    slot,
    params?: unknown,
    userProps?: Record<string, unknown>
  ) => {
    // Establish reactive dependency so SolidJSX memos/effects re-evaluate when state changes
    state();
    const raw = (instance.getSlotProps as (name: string, p?: unknown) => SlotProps)(slot, params);
    return toSolidSlotProps(raw, userProps);
  };

  return {
    instance,
    state,
    api: instance.api,
    getSlotProps,
  };
}

/**
 * Binds SolidJS `{ createSignal, onCleanup, createEffect }` once and returns a concise
 * `useTonePrimitive(definition, config)` helper for SolidJS / SolidStart components.
 */
export function createSolidPrimitiveFactory(reactive: SolidReactivePrimitives) {
  return function useTonePrimitive<
    TOptions extends Record<string, unknown>,
    TState extends Record<string, unknown>,
    TApi extends Record<string, unknown>,
    TSlots extends AnySlotMap<TOptions, TState, TApi>,
  >(
    definition: TonePrimitiveDefinition<TOptions, TState, TApi, TSlots>,
    config: CreateSolidTonePrimitiveConfig<TOptions> = {}
  ): SolidTonePrimitiveResult<TOptions, TState, TApi, TSlots> {
    return createSolidTonePrimitive(definition, reactive, config);
  };
}
