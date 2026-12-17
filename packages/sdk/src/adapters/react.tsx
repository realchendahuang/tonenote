import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import type {
  ToneAgent,
  ToneAgentActResult,
  ToneAgentActStep,
  ToneAgentActionSource,
  ToneAgentAttachableInstance,
  ToneAgentAuditEntry,
  ToneAgentPendingApproval,
  ToneAgentQueryFilter,
  ToneAgentQueryMatch,
  ToneAgentSnapshotNode,
} from "../agent.ts";
import type {
  AnySlotMap,
  IntrinsicHtmlTag,
  SlotParamsOf,
  SlotProps,
  TonePrimitiveDefinition,
  TonePrimitiveInstance,
} from "../primitive.ts";
import { mergeClassNames } from "../store.ts";

export type { IntrinsicHtmlTag };

type CapitalizeSlot<S extends string> = S extends `${infer First}${infer Rest}`
  ? `${Uppercase<First>}${Rest}`
  : S;

export type ReactTagMap<TSlotName extends string> = Record<TSlotName, IntrinsicHtmlTag>;

export interface ReactRootExtraProps<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
> {
  /** Primitive configuration options forwarded to `primitive.create(options)`. */
  options?: Partial<TOptions> & { id?: string };
  /** Optional live `ToneAgent` bridge; automatically attaches on mount and detaches on unmount. */
  agent?: ToneAgent;
  /** Optional stable `ref` identifier in `ToneAgent` snapshots. */
  agentRef?: string;
  /** Optional display label override for `ToneAgent`. */
  agentLabel?: string;
  /** Callback receiving the live primitive instance upon creation. */
  onInstance?: (instance: TonePrimitiveInstance<TOptions, TState, TApi, TSlots>) => void;
  children?: ReactNode;
}

export type ReactSlotComponentProps<TTag extends IntrinsicHtmlTag, TParam> = Omit<
  ComponentPropsWithoutRef<TTag>,
  "children"
> & {
  slotParams?: TParam;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
};

export type ReactPartsResult<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
  TTagMap extends ReactTagMap<keyof TSlots & string>,
> = {
  [K in keyof TTagMap & string as CapitalizeSlot<K>]: K extends "root"
    ? (
        props: Omit<ComponentPropsWithoutRef<TTagMap[K]>, "children"> &
          ReactRootExtraProps<TOptions, TState, TApi, TSlots> & {
            ref?: Ref<HTMLElement>;
          }
      ) => ReactElement
    : (props: ReactSlotComponentProps<TTagMap[K], SlotParamsOf<TSlots[K]>>) => ReactElement;
} & {
  usePrimitive: () => {
    instance: TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;
    state: TState;
    api: TApi;
  };
};

export interface UseReactTonePrimitiveOptions<TOptions extends Record<string, unknown>> {
  options?: Partial<TOptions> & { id?: string };
  agent?: ToneAgent;
  agentRef?: string;
  agentLabel?: string;
}

export interface UseReactTonePrimitiveResult<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
> {
  instance: TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;
  state: TState;
  api: TApi;
  getSlotProps: TonePrimitiveInstance<TOptions, TState, TApi, TSlots>["getSlotProps"];
}

export interface UseToneAgentAttachConfig {
  ref?: string;
  label?: string;
}

export interface UseToneAgentResult {
  agent: ToneAgent;
  version: number;
  snapshot: readonly ToneAgentSnapshotNode[];
  pendingApprovals: readonly ToneAgentPendingApproval[];
  auditLog: readonly ToneAgentAuditEntry[];
  query: (filter?: ToneAgentQueryFilter) => readonly ToneAgentQueryMatch[];
  act: (payload: {
    steps: readonly ToneAgentActStep[];
    source?: ToneAgentActionSource;
  }) => ToneAgentActResult;
  approve: ToneAgent["approve"];
  reject: ToneAgent["reject"];
}

function capitalizeSlotName(slot: string): string {
  return slot.length === 0 ? slot : `${slot[0]!.toUpperCase()}${slot.slice(1)}`;
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (!ref) return;
  if (typeof ref === "function") {
    ref(value);
  } else {
    (ref as { current: T | null }).current = value;
  }
}

function composeHandlers<TEvent>(
  slotHandler: ((event: TEvent) => void) | undefined,
  userHandler: ((event: TEvent) => void) | undefined
): ((event: TEvent) => void) | undefined {
  if (!slotHandler) return userHandler;
  if (!userHandler) return slotHandler;
  return (event: TEvent) => {
    slotHandler(event);
    userHandler(event);
  };
}

function buildMergedReactProps(
  tag: IntrinsicHtmlTag,
  slotProps: SlotProps,
  userProps: Record<string, unknown>,
  composedRef: (el: HTMLElement | null) => void
): Record<string, unknown> {
  const {
    className: slotClassName,
    style: slotStyle,
    textContent: _slotTextContent,
    ref: _slotRef,
    onClick: slotOnClick,
    onKeyDown: slotOnKeyDown,
    onKeyUp: slotOnKeyUp,
    onInput: slotOnInput,
    onChange: slotOnChange,
    onFocus: slotOnFocus,
    onBlur: slotOnBlur,
    onPointerDown: slotOnPointerDown,
    onPointerMove: slotOnPointerMove,
    onPointerUp: slotOnPointerUp,
    onPointerEnter: slotOnPointerEnter,
    onCompositionStart: slotOnCompositionStart,
    onCompositionEnd: slotOnCompositionEnd,
    ...restSlotAttrs
  } = slotProps;

  const {
    className: userClassName,
    style: userStyle,
    onClick: userOnClick,
    onKeyDown: userOnKeyDown,
    onKeyUp: userOnKeyUp,
    onInput: userOnInput,
    onChange: userOnChange,
    onFocus: userOnFocus,
    onBlur: userOnBlur,
    onPointerDown: userOnPointerDown,
    onPointerMove: userOnPointerMove,
    onPointerUp: userOnPointerUp,
    onPointerEnter: userOnPointerEnter,
    onCompositionStart: userOnCompositionStart,
    onCompositionEnd: userOnCompositionEnd,
    ...restUserProps
  } = userProps;

  const merged: Record<string, unknown> = {
    ...restSlotAttrs,
    ...restUserProps,
    ref: composedRef,
    className: mergeClassNames(
      slotClassName,
      typeof userClassName === "string" ? userClassName : undefined
    ),
  };

  if (slotStyle || userStyle) {
    merged.style = {
      ...slotStyle,
      ...(typeof userStyle === "object" && userStyle !== null
        ? (userStyle as Record<string, unknown>)
        : undefined),
    };
  }

  const eventPairs: Array<readonly [string, unknown, unknown]> = [
    ["onClick", slotOnClick, userOnClick],
    ["onKeyDown", slotOnKeyDown, userOnKeyDown],
    ["onKeyUp", slotOnKeyUp, userOnKeyUp],
    ["onFocus", slotOnFocus, userOnFocus],
    ["onBlur", slotOnBlur, userOnBlur],
    ["onPointerDown", slotOnPointerDown, userOnPointerDown],
    ["onPointerMove", slotOnPointerMove, userOnPointerMove],
    ["onPointerUp", slotOnPointerUp, userOnPointerUp],
    ["onPointerEnter", slotOnPointerEnter, userOnPointerEnter],
    ["onCompositionStart", slotOnCompositionStart, userOnCompositionStart],
    ["onCompositionEnd", slotOnCompositionEnd, userOnCompositionEnd],
  ];

  for (const [key, slotFn, userFn] of eventPairs) {
    const composed = composeHandlers(
      slotFn as ((e: unknown) => void) | undefined,
      userFn as ((e: unknown) => void) | undefined
    );
    if (composed) merged[key] = composed;
  }

  // Map framework-agnostic `onInput` cleanly to React's `onChange` on text inputs
  // so controlled inputs trigger zero React warnings and never double-fire.
  const isFormInputTag = tag === "input" || tag === "textarea" || tag === "select";
  if (isFormInputTag && slotOnInput) {
    merged.onChange = composeHandlers(
      composeHandlers(
        slotOnInput as (e: unknown) => void,
        slotOnChange as ((e: unknown) => void) | undefined
      ),
      userOnChange as ((e: unknown) => void) | undefined
    );
    if (userOnInput) merged.onInput = userOnInput;
  } else {
    const onInput = composeHandlers(
      slotOnInput as ((e: unknown) => void) | undefined,
      userOnInput as ((e: unknown) => void) | undefined
    );
    if (onInput) merged.onInput = onInput;
    const onChange = composeHandlers(
      slotOnChange as ((e: unknown) => void) | undefined,
      userOnChange as ((e: unknown) => void) | undefined
    );
    if (onChange) merged.onChange = onChange;
  }

  return merged;
}

/**
 * React 19 hook managing a live `TonePrimitiveInstance` with tear-free
 * `useSyncExternalStore` reactivity, option synchronization, optional `ToneAgent`
 * attachment, and deterministic unmount cleanup.
 */
export function useTonePrimitive<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
>(
  primitive: TonePrimitiveDefinition<TOptions, TState, TApi, TSlots>,
  config: UseReactTonePrimitiveOptions<TOptions> = {}
): UseReactTonePrimitiveResult<TOptions, TState, TApi, TSlots> {
  type LiveInstance = TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;

  const { options, agent, agentRef, agentLabel } = config;
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const instanceRef = useRef<LiveInstance | null>(null);
  if (instanceRef.current === null || instanceRef.current.isDestroyed()) {
    instanceRef.current = primitive.create(options);
  }
  const [, forceRecreateSync] = useState(0);
  const instance = instanceRef.current;

  const syncedInstanceRef = useRef<LiveInstance | null>(instance);
  useEffect(() => {
    if (instance.isDestroyed()) return;
    if (syncedInstanceRef.current !== instance) {
      syncedInstanceRef.current = instance;
      return;
    }
    if (options) {
      instance.updateOptions(options);
    }
  }, [instance, options]);

  useEffect(() => {
    if (!agent || instance.isDestroyed()) return;
    return agent.attach(instance, {
      ref: agentRef,
      label: agentLabel,
      framework: "react",
    });
  }, [agent, agentLabel, agentRef, instance]);

  useEffect(() => {
    // Under React 19 <StrictMode>, effects run setup -> cleanup (destroying the instance) ->
    // remount WITHOUT re-running render. Detect the destroyed instance on remount, recreate a
    // fresh live instance, and trigger a re-render so store subscriptions, DOM refs, and agent
    // bindings reattach cleanly.
    if (instanceRef.current === null || instanceRef.current.isDestroyed()) {
      instanceRef.current = primitive.create(optionsRef.current);
      syncedInstanceRef.current = null;
      forceRecreateSync((n) => n + 1);
      return;
    }
    const liveInstance = instanceRef.current;
    return () => {
      liveInstance.destroy();
    };
  }, [instance, primitive]);

  const state = useSyncExternalStore(instance.subscribe, instance.getState, instance.getState);

  return {
    instance,
    state,
    api: instance.api,
    getSlotProps: instance.getSlotProps,
  };
}

/**
 * React 19 hook subscribing to a live `ToneAgent` (optionally attaching a mounted
 * primitive instance on mount and detaching on unmount).
 */
export function useToneAgent(
  agent: ToneAgent,
  instance?: ToneAgentAttachableInstance | null,
  attachConfig?: UseToneAgentAttachConfig
): UseToneAgentResult {
  const attachRef = attachConfig?.ref;
  const attachLabel = attachConfig?.label;

  useEffect(() => {
    if (!instance) return;
    return agent.attach(instance, {
      ref: attachRef,
      label: attachLabel,
      framework: "react",
    });
  }, [agent, attachLabel, attachRef, instance]);

  const version = useSyncExternalStore(agent.subscribe, agent.getVersion, agent.getVersion);

  return {
    agent,
    version,
    snapshot: agent.snapshot(),
    pendingApprovals: agent.getPendingApprovals(),
    auditLog: agent.getAuditLog(),
    query: agent.query,
    act: agent.act,
    approve: agent.approve,
    reject: agent.reject,
  };
}

/**
 * React 19 adapter compiler (`createReactParts`):
 * Takes any framework-agnostic `TonePrimitiveDefinition` plus a slot-to-tag map and
 * generates real interactive React 19 compound part components consuming Tone semantic
 * classes, `data-slot`, `data-state`, ARIA attributes, and live `ToneAgent` registration.
 */
export function createReactParts<
  TOptions extends Record<string, unknown>,
  TState extends Record<string, unknown>,
  TApi extends Record<string, unknown>,
  TSlots extends AnySlotMap<TOptions, TState, TApi>,
  TTagMap extends ReactTagMap<keyof TSlots & string>,
>(
  primitive: TonePrimitiveDefinition<TOptions, TState, TApi, TSlots>,
  tagMap: TTagMap
): ReactPartsResult<TOptions, TState, TApi, TSlots, TTagMap> {
  type LiveInstance = TonePrimitiveInstance<TOptions, TState, TApi, TSlots>;

  const PrimitiveContext = createContext<LiveInstance | null>(null);

  function usePrimitive(): { instance: LiveInstance; state: TState; api: TApi } {
    const instance = useContext(PrimitiveContext);
    if (!instance) {
      throw new Error(`Tone primitive "${primitive.name}" parts must be rendered inside <Root>.`);
    }
    const state = useSyncExternalStore(instance.subscribe, instance.getState, instance.getState);
    return { instance, state, api: instance.api };
  }

  const parts: Record<string, unknown> = {
    usePrimitive,
  };

  for (const slotName of Object.keys(tagMap) as (keyof TTagMap & string)[]) {
    const tag = tagMap[slotName];
    const partName = capitalizeSlotName(slotName);

    if (slotName === "root") {
      const RootComponent = function ToneReactPrimitiveRoot(
        props: Record<string, unknown>
      ): ReactElement {
        const {
          options,
          agent,
          agentRef,
          agentLabel,
          onInstance,
          children,
          ref: userRef,
          ...restUserProps
        } = props as ReactRootExtraProps<TOptions, TState, TApi, TSlots> & {
          ref?: Ref<HTMLElement>;
          [key: string]: unknown;
        };

        const { instance } = useTonePrimitive(primitive, {
          options,
          agent,
          agentRef,
          agentLabel,
        });

        useEffect(() => {
          if (!instance.isDestroyed()) {
            onInstance?.(instance);
          }
        }, [instance, onInstance]);

        const slotProps = instance.getSlotProps("root" as keyof TSlots & string);
        const latestSlotRef = useRef(slotProps.ref);
        latestSlotRef.current = slotProps.ref;

        const composedRef = useCallback(
          (el: HTMLElement | null) => {
            if (!instance.isDestroyed()) {
              latestSlotRef.current?.(el);
            }
            assignRef(userRef, el);
          },
          [instance, userRef]
        );

        const mergedProps = buildMergedReactProps(tag, slotProps, restUserProps, composedRef);

        return createElement(
          PrimitiveContext.Provider,
          { value: instance },
          createElement(tag, mergedProps, children)
        );
      };

      RootComponent.displayName = `Tone${capitalizeSlotName(primitive.name)}.Root`;
      parts[partName] = RootComponent;
      continue;
    }

    const SlotComponent = function ToneReactPrimitiveSlot(
      props: Record<string, unknown>
    ): ReactElement {
      const { instance } = usePrimitive();
      const {
        slotParams,
        children,
        ref: userRef,
        ...restUserProps
      } = props as {
        slotParams?: SlotParamsOf<TSlots[typeof slotName]>;
        children?: ReactNode;
        ref?: Ref<HTMLElement>;
        [key: string]: unknown;
      };

      const slotProps = instance.getSlotProps(slotName as keyof TSlots & string, slotParams);
      const latestSlotRef = useRef(slotProps.ref);
      latestSlotRef.current = slotProps.ref;

      const composedRef = useCallback(
        (el: HTMLElement | null) => {
          if (!instance.isDestroyed()) {
            latestSlotRef.current?.(el);
          }
          assignRef(userRef, el);
        },
        [instance, userRef]
      );

      const mergedProps = buildMergedReactProps(tag, slotProps, restUserProps, composedRef);
      const renderedChildren =
        children !== undefined ? children : (slotProps.textContent ?? undefined);

      return createElement(tag, mergedProps, renderedChildren);
    };

    SlotComponent.displayName = `Tone${capitalizeSlotName(primitive.name)}.${partName}`;
    parts[partName] = SlotComponent;
  }

  return parts as ReactPartsResult<TOptions, TState, TApi, TSlots, TTagMap>;
}
