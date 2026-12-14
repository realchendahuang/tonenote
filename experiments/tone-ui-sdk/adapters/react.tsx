import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import type { ToneAgent } from "../agent.ts";
import type {
  AnySlotMap,
  SlotParamsOf,
  SlotProps,
  TonePrimitiveDefinition,
  TonePrimitiveInstance,
} from "../primitive.ts";
import { mergeClassNames } from "../store.ts";

export type IntrinsicHtmlTag = keyof HTMLElementTagNameMap;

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
    textContent: _slotTextContent,
    ref: _slotRef,
    onClick: slotOnClick,
    onKeyDown: slotOnKeyDown,
    onInput: slotOnInput,
    onFocus: slotOnFocus,
    onBlur: slotOnBlur,
    onPointerDown: slotOnPointerDown,
    onPointerEnter: slotOnPointerEnter,
    onCompositionStart: slotOnCompositionStart,
    onCompositionEnd: slotOnCompositionEnd,
    ...restSlotAttrs
  } = slotProps;

  const {
    className: userClassName,
    onClick: userOnClick,
    onKeyDown: userOnKeyDown,
    onInput: userOnInput,
    onChange: userOnChange,
    onFocus: userOnFocus,
    onBlur: userOnBlur,
    onPointerDown: userOnPointerDown,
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

  const onClick = composeHandlers(
    slotOnClick as ((e: unknown) => void) | undefined,
    userOnClick as ((e: unknown) => void) | undefined
  );
  if (onClick) merged.onClick = onClick;

  const onKeyDown = composeHandlers(
    slotOnKeyDown as ((e: unknown) => void) | undefined,
    userOnKeyDown as ((e: unknown) => void) | undefined
  );
  if (onKeyDown) merged.onKeyDown = onKeyDown;

  const onFocus = composeHandlers(
    slotOnFocus as ((e: unknown) => void) | undefined,
    userOnFocus as ((e: unknown) => void) | undefined
  );
  if (onFocus) merged.onFocus = onFocus;

  const onBlur = composeHandlers(
    slotOnBlur as ((e: unknown) => void) | undefined,
    userOnBlur as ((e: unknown) => void) | undefined
  );
  if (onBlur) merged.onBlur = onBlur;

  const onPointerDown = composeHandlers(
    slotOnPointerDown as ((e: unknown) => void) | undefined,
    userOnPointerDown as ((e: unknown) => void) | undefined
  );
  if (onPointerDown) merged.onPointerDown = onPointerDown;

  const onPointerEnter = composeHandlers(
    slotOnPointerEnter as ((e: unknown) => void) | undefined,
    userOnPointerEnter as ((e: unknown) => void) | undefined
  );
  if (onPointerEnter) merged.onPointerEnter = onPointerEnter;

  const onCompositionStart = composeHandlers(
    slotOnCompositionStart as ((e: unknown) => void) | undefined,
    userOnCompositionStart as ((e: unknown) => void) | undefined
  );
  if (onCompositionStart) merged.onCompositionStart = onCompositionStart;

  const onCompositionEnd = composeHandlers(
    slotOnCompositionEnd as ((e: unknown) => void) | undefined,
    userOnCompositionEnd as ((e: unknown) => void) | undefined
  );
  if (onCompositionEnd) merged.onCompositionEnd = onCompositionEnd;

  // Map framework-agnostic `onInput` cleanly to React's `onChange` on text inputs
  // so controlled inputs trigger zero React warnings and never double-fire.
  const isFormInputTag = tag === "input" || tag === "textarea" || tag === "select";
  if (isFormInputTag && slotOnInput) {
    merged.onChange = composeHandlers(
      slotOnInput as (e: unknown) => void,
      userOnChange as ((e: unknown) => void) | undefined
    );
    if (userOnInput) merged.onInput = userOnInput;
  } else {
    const onInput = composeHandlers(
      slotOnInput as ((e: unknown) => void) | undefined,
      userOnInput as ((e: unknown) => void) | undefined
    );
    if (onInput) merged.onInput = onInput;
    if (userOnChange) merged.onChange = userOnChange;
  }

  return merged;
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

        const instanceRef = useRef<LiveInstance | null>(null);
        if (instanceRef.current === null || instanceRef.current.isDestroyed()) {
          instanceRef.current = primitive.create(options);
        }
        const instance = instanceRef.current;

        const isFirstRender = useRef(true);
        useEffect(() => {
          if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
          }
          if (options) {
            instance.updateOptions(options);
          }
        }, [instance, options]);

        useEffect(() => {
          onInstance?.(instance);
        }, [instance, onInstance]);

        useEffect(() => {
          if (!agent) return;
          return agent.attach(instance, {
            ref: agentRef,
            label: agentLabel,
            framework: "react",
          });
        }, [agent, agentLabel, agentRef, instance]);

        useEffect(() => {
          return () => {
            instance.destroy();
          };
        }, [instance]);

        useSyncExternalStore(instance.subscribe, instance.getState, instance.getState);

        const slotProps = instance.getSlotProps("root" as keyof TSlots & string);
        const latestSlotRef = useRef(slotProps.ref);
        latestSlotRef.current = slotProps.ref;

        const composedRef = useCallback(
          (el: HTMLElement | null) => {
            latestSlotRef.current?.(el);
            assignRef(userRef, el);
          },
          [userRef]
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
          latestSlotRef.current?.(el);
          assignRef(userRef, el);
        },
        [userRef]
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
