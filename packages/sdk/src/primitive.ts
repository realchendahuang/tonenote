import { createToneId, createToneStore, type ToneStore } from "./store.ts";

export type IntrinsicHtmlTag = keyof HTMLElementTagNameMap;

export type PrimitiveActionRisk = "safe" | "confirm" | "destructive";

export interface PrimitiveAgentAction {
  description: string;
  risk: PrimitiveActionRisk;
  /** Optional JSON Schema describing `args` for W3C WebMCP tool registration. */
  inputSchema?: Record<string, unknown>;
  execute: (args: Record<string, unknown>, meta: { source: "agent" | "user" }) => unknown;
}

export interface PrimitiveAgentOptionItem {
  value: string;
  label: string;
  disabled?: boolean;
  selected?: boolean;
  highlighted?: boolean;
}

export interface PrimitiveAgentDescriptor {
  label: string;
  getStatus: () => string;
  getValue: () => unknown;
  getDisplayValue?: () => string;
  getOptions?: () => readonly PrimitiveAgentOptionItem[];
  actions: Record<string, PrimitiveAgentAction>;
}

export interface SlotProps {
  id?: string;
  role?: string;
  className?: string;
  style?: Record<string, string | number | undefined>;
  tabIndex?: number;
  hidden?: boolean;
  disabled?: boolean;
  value?: string;
  placeholder?: string;
  type?: string;
  textContent?: string;
  "data-slot"?: string;
  "data-state"?: string;
  [attr: `data-${string}`]: string | number | boolean | undefined;
  [attr: `aria-${string}`]: string | number | boolean | undefined;
  onClick?: (event: MouseEvent) => void;
  onKeyDown?: (event: KeyboardEvent) => void;
  onKeyUp?: (event: KeyboardEvent) => void;
  onInput?: (event: Event) => void;
  onChange?: (event: Event) => void;
  onFocus?: (event: FocusEvent) => void;
  onBlur?: (event: FocusEvent) => void;
  onPointerDown?: (event: PointerEvent) => void;
  onPointerMove?: (event: PointerEvent) => void;
  onPointerUp?: (event: PointerEvent) => void;
  onPointerEnter?: (event: PointerEvent) => void;
  onCompositionStart?: (event: CompositionEvent) => void;
  onCompositionEnd?: (event: CompositionEvent) => void;
  ref?: (element: HTMLElement | null) => void;
}

export interface PrimitiveSetupContext<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
> {
  readonly id: string;
  readonly name: string;
  readonly getOptions: () => TOptions;
  readonly store: ToneStore<TState>;
  readonly getState: () => TState;
  readonly setState: (
    patch: Partial<TState> | ((prev: TState) => Partial<TState> | TState)
  ) => TState;
  readonly onCleanup: (cleanup: () => void) => void;
  readonly setSlotElement: (slot: string, element: HTMLElement | null) => void;
  readonly getSlotElement: (slot: string) => HTMLElement | null;
}

export interface SlotRenderContext<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
> {
  readonly id: string;
  readonly name: string;
  readonly options: TOptions;
  readonly state: TState;
  readonly api: TApi;
  readonly getSlotElement: (slot: string) => HTMLElement | null;
}

export type SlotFactory<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TParams = void,
> = TParams extends void
  ? (ctx: SlotRenderContext<TOptions, TState, TApi>) => SlotProps
  : (ctx: SlotRenderContext<TOptions, TState, TApi>, params: TParams) => SlotProps;

export type AnySlotMap<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
> = Record<
  string,
  // Allow both zero-param and single-param slot factories in a single map.
  (ctx: SlotRenderContext<TOptions, TState, TApi>, params?: any) => SlotProps
>;

export type SlotParamsOf<TFn> = TFn extends (ctx: never, params: infer TParams) => SlotProps
  ? TParams
  : undefined;

export interface TonePrimitiveConfig<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<NoInfer<TOptions>, NoInfer<TState>, NoInfer<TApi>>,
> {
  /** Primitive name used as default `data-slot` prefix (`${name}-${slot}`). */
  name: string;
  /** Default options object or factory. */
  options?: TOptions | (() => TOptions);
  /** Computes initial reactive store state from resolved options. */
  state: (options: NoInfer<TOptions>) => TState;
  /** Composes atomic behaviors and returns the public imperative API. */
  api: (ctx: PrimitiveSetupContext<NoInfer<TOptions>, NoInfer<TState>>) => TApi;
  /** Declarative DOM slot factories returning ARIA, data-*, classes, refs, and events. */
  slots: TSlots;
  /** Optional hook called when external controlled options update on a live instance. */
  syncOptions?: (ctx: {
    options: NoInfer<TOptions>;
    prevOptions: NoInfer<TOptions>;
    api: NoInfer<TApi>;
    setState: PrimitiveSetupContext<NoInfer<TOptions>, NoInfer<TState>>["setState"];
  }) => void;
  /** Optional live runtime agent descriptor for `createToneAgent()` and W3C WebMCP. */
  agent?: (ctx: {
    id: string;
    name: string;
    getOptions: () => NoInfer<TOptions>;
    getState: () => NoInfer<TState>;
    api: NoInfer<TApi>;
    getSlotElement: (slot: string) => HTMLElement | null;
  }) => PrimitiveAgentDescriptor;
}

export interface TonePrimitiveInstance<
  TOptions extends Record<string, unknown> = Record<string, unknown>,
  TState extends Record<string, unknown> = Record<string, unknown>,
  TApi extends Record<string, unknown> = Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi> = AnySlotMap<TOptions, TState, TApi>,
> {
  readonly id: string;
  readonly name: string;
  readonly store: ToneStore<TState>;
  readonly api: TApi;
  readonly slotNames: readonly (keyof TSlots & string)[];
  getOptions: () => TOptions;
  updateOptions: (patch: Partial<TOptions>) => void;
  getState: () => TState;
  subscribe: (listener: () => void) => () => void;
  getSlotProps: <K extends keyof TSlots & string>(
    slot: K,
    params?: SlotParamsOf<TSlots[K]>
  ) => SlotProps;
  getSlotElement: (slot: string) => HTMLElement | null;
  setSlotElement: (slot: string, element: HTMLElement | null) => void;
  getAgentDescriptor: () => PrimitiveAgentDescriptor | null;
  isDestroyed: () => boolean;
  destroy: () => void;
}

export interface TonePrimitiveDefinition<
  TOptions extends Record<string, unknown> = Record<string, unknown>,
  TState extends Record<string, unknown> = Record<string, unknown>,
  TApi extends Record<string, unknown> = Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi> = AnySlotMap<TOptions, TState, TApi>,
> {
  readonly name: string;
  readonly slotNames: readonly (keyof TSlots & string)[];
  readonly create: (
    userOptions?: Partial<TOptions> & { id?: string }
  ) => TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;
}

/**
 * Framework-agnostic primitive compiler:
 * Combines a reactive store, composed atomic behaviors (`api`), and declarative DOM `slots`
 * so the exact same primitive definition renders identically across React 19, Vue 3,
 * Vanilla DOM, and the live runtime Tone Agent + W3C WebMCP bridge.
 */
export function defineTonePrimitive<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<NoInfer<TOptions>, NoInfer<TState>, NoInfer<TApi>>,
>(
  config: TonePrimitiveConfig<TOptions, TState, TApi, TSlots>
): TonePrimitiveDefinition<TOptions, TState, TApi, TSlots> {
  const slotNames = Object.keys(config.slots) as (keyof TSlots & string)[];

  function resolveDefaultOptions(): TOptions {
    if (!config.options) return {} as TOptions;
    return typeof config.options === "function" ? config.options() : { ...config.options };
  }

  function create(
    userOptions?: Partial<TOptions> & { id?: string }
  ): TonePrimitiveInstance<TOptions, TState, TApi, TSlots> {
    const id =
      typeof userOptions?.id === "string" && userOptions.id.length > 0
        ? userOptions.id
        : createToneId(config.name);

    let currentOptions: TOptions = {
      ...resolveDefaultOptions(),
      ...userOptions,
    };

    const store = createToneStore<TState>(config.state(currentOptions));
    const slotElements = new Map<string, HTMLElement>();
    const cleanups = new Set<() => void>();
    let destroyed = false;

    const setSlotElement = (slot: string, element: HTMLElement | null): void => {
      if (element) {
        slotElements.set(slot, element);
      } else {
        slotElements.delete(slot);
      }
    };

    const getSlotElement = (slot: string): HTMLElement | null => slotElements.get(slot) ?? null;

    const setupCtx: PrimitiveSetupContext<TOptions, TState> = {
      id,
      name: config.name,
      getOptions: () => currentOptions,
      store,
      getState: () => store.get(),
      setState: (patch) => store.set(patch),
      onCleanup: (cleanup) => {
        cleanups.add(cleanup);
      },
      setSlotElement,
      getSlotElement,
    };

    const api = config.api(setupCtx);

    const agentDescriptor = config.agent
      ? config.agent({
          id,
          name: config.name,
          getOptions: () => currentOptions,
          getState: () => store.get(),
          api,
          getSlotElement,
        })
      : null;

    function getSlotProps<K extends keyof TSlots & string>(
      slot: K,
      params?: SlotParamsOf<TSlots[K]>
    ): SlotProps {
      const factory = config.slots[slot];
      if (!factory) {
        throw new Error(`Unknown slot "${slot}" on Tone primitive "${config.name}".`);
      }

      const raw = factory(
        {
          id,
          name: config.name,
          options: currentOptions,
          state: store.get(),
          api,
          getSlotElement,
        },
        params
      );

      const userRef = raw.ref;
      const defaultSlotAttr = raw["data-slot"] ?? `${config.name}-${slot}`;
      const isSingletonSlot = params === undefined;

      return {
        ...raw,
        "data-slot": defaultSlotAttr,
        ref: (el: HTMLElement | null) => {
          if (isSingletonSlot) {
            setSlotElement(slot, el);
          }
          userRef?.(el);
        },
      };
    }

    function updateOptions(patch: Partial<TOptions>): void {
      if (destroyed) return;
      const prevOptions = currentOptions;
      currentOptions = { ...currentOptions, ...patch };
      config.syncOptions?.({
        options: currentOptions,
        prevOptions,
        api,
        setState: (statePatch) => store.set(statePatch),
      });
    }

    function destroy(): void {
      if (destroyed) return;
      destroyed = true;
      for (const cleanup of Array.from(cleanups)) {
        cleanup();
      }
      cleanups.clear();
      slotElements.clear();
      store.destroy();
    }

    return {
      id,
      name: config.name,
      store,
      api,
      slotNames,
      getOptions: () => currentOptions,
      updateOptions,
      getState: () => store.get(),
      subscribe(listener) {
        return store.subscribe(() => listener());
      },
      getSlotProps,
      getSlotElement,
      setSlotElement,
      getAgentDescriptor: () => agentDescriptor,
      isDestroyed: () => destroyed,
      destroy,
    };
  }

  return {
    name: config.name,
    slotNames,
    create,
  };
}
