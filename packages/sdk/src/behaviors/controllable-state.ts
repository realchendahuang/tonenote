import { createToneStore } from "../store.ts";

export interface ControllableStateOptions<TValue> {
  /** Controlled value (when not `undefined`, external owner drives state). */
  value?: TValue;
  /** Uncontrolled initial fallback value. */
  defaultValue: TValue;
  /** Optional dynamic getter for external reactive frameworks / signals. */
  getControlledValue?: () => TValue | undefined;
  /** Fired whenever a state change is requested via `set()`. */
  onChange?: (next: TValue, prev: TValue) => void;
  /** Custom equality comparator (defaults to `Object.is`). */
  isEqual?: (a: TValue, b: TValue) => boolean;
}

export interface ControllableStateBehavior<TValue> {
  isControlled: () => boolean;
  get: () => TValue;
  set: (next: TValue | ((prev: TValue) => TValue)) => TValue;
  syncControlled: (nextValue: TValue | undefined) => void;
  subscribe: (listener: (next: TValue, prev: TValue) => void) => () => void;
  destroy: () => void;
}

interface ControllableStoreState<TValue> extends Record<string, unknown> {
  value: TValue;
}

/**
 * Framework-agnostic controlled/uncontrolled state helper following `components.build`:
 * Seamlessly bridges uncontrolled internal storage with controlled external ownership,
 * ensuring `onChange` fires consistently while never mutating controlled state locally
 * until synced by the owner.
 */
export function createControllableState<TValue>(
  options: ControllableStateOptions<TValue>
): ControllableStateBehavior<TValue> {
  const isEqual = options.isEqual ?? Object.is;
  let controlledValue: TValue | undefined = options.value;

  const initial = options.getControlledValue?.() ?? controlledValue ?? options.defaultValue;
  const store = createToneStore<ControllableStoreState<TValue>>({
    value: initial,
  });

  function readControlled(): TValue | undefined {
    const dynamic = options.getControlledValue?.();
    return dynamic !== undefined ? dynamic : controlledValue;
  }

  function isControlled(): boolean {
    return readControlled() !== undefined;
  }

  function get(): TValue {
    const controlled = readControlled();
    return controlled !== undefined ? controlled : store.get().value;
  }

  function set(nextOrUpdater: TValue | ((prev: TValue) => TValue)): TValue {
    const prev = get();
    const next =
      typeof nextOrUpdater === "function"
        ? (nextOrUpdater as (current: TValue) => TValue)(prev)
        : nextOrUpdater;

    if (isEqual(prev, next)) {
      return prev;
    }

    if (!isControlled()) {
      store.set({ value: next });
    }
    options.onChange?.(next, prev);
    return get();
  }

  function syncControlled(nextValue: TValue | undefined): void {
    controlledValue = nextValue;
    if (nextValue !== undefined && !isEqual(store.get().value, nextValue)) {
      store.set({ value: nextValue });
    }
  }

  return {
    isControlled,
    get,
    set,
    syncControlled,
    subscribe(listener) {
      return store.subscribe((next, prev) => {
        if (!isEqual(next.value, prev.value)) {
          listener(next.value, prev.value);
        }
      });
    },
    destroy() {
      store.destroy();
    },
  };
}
