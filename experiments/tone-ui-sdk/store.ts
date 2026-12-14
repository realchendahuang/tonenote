/**
 * Lightweight framework-agnostic reactive store and DOM helpers for Tone UI SDK.
 *
 * Designed for tear-free integration with React 19 (`useSyncExternalStore`),
 * synchronous Vanilla DOM reconciliation, and live runtime agent inspection.
 */

export type ToneStoreListener<TState> = (next: TState, prev: TState) => void;

export interface ToneStore<TState extends Record<string, unknown>> {
  get: () => TState;
  set: (patch: Partial<TState> | ((prev: TState) => Partial<TState> | TState)) => TState;
  subscribe: (listener: ToneStoreListener<TState>) => () => void;
  destroy: () => void;
}

function shallowEqualRecord(a: Record<string, unknown>, b: Record<string, unknown>): boolean {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (!Object.is(a[key], b[key])) return false;
  }
  return true;
}

export function createToneStore<TState extends Record<string, unknown>>(
  initialState: TState
): ToneStore<TState> {
  let state: TState = { ...initialState };
  const listeners = new Set<ToneStoreListener<TState>>();
  let destroyed = false;

  return {
    get() {
      return state;
    },
    set(patch) {
      if (destroyed) return state;
      const prev = state;
      const update = typeof patch === "function" ? patch(prev) : patch;
      const next: TState = { ...prev, ...update };
      if (shallowEqualRecord(prev, next)) {
        return state;
      }
      state = next;
      for (const listener of Array.from(listeners)) {
        listener(next, prev);
      }
      return state;
    },
    subscribe(listener) {
      if (destroyed) return () => {};
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    destroy() {
      destroyed = true;
      listeners.clear();
    },
  };
}

let toneIdCounter = 0;

export function createToneId(prefix: string): string {
  toneIdCounter += 1;
  return `tone-${prefix}-${toneIdCounter}`;
}

export interface ComposingKeyboardEventLike {
  isComposing?: boolean;
  key?: string;
  keyCode?: number;
  nativeEvent?: {
    isComposing?: boolean;
    keyCode?: number;
  };
}

/**
 * Reliable CJK IME composition guard across both native DOM Event/KeyboardEvent and
 * React SyntheticEvent wrappers.
 */
export function isImeComposingEvent(event: Event | ComposingKeyboardEventLike): boolean {
  const candidate = event as ComposingKeyboardEventLike;
  return (
    candidate.isComposing === true ||
    candidate.nativeEvent?.isComposing === true ||
    candidate.key === "Process" ||
    candidate.keyCode === 229 ||
    candidate.nativeEvent?.keyCode === 229
  );
}

/**
 * Checks whether an HTMLElement is disabled via native `disabled`, `aria-disabled`,
 * or Tone's `data-disabled` contract.
 */
export function isElementDisabled(element: HTMLElement | null | undefined): boolean {
  if (!element) return true;
  if ("disabled" in element && (element as HTMLButtonElement).disabled) {
    return true;
  }
  if (element.getAttribute("aria-disabled") === "true") {
    return true;
  }
  if (
    element.getAttribute("data-disabled") === "true" ||
    element.getAttribute("data-disabled") === ""
  ) {
    return true;
  }
  return false;
}

/**
 * Merges Tone semantic classes with user-provided overrides (user className always last).
 */
export function mergeClassNames(
  ...classes: readonly (string | null | undefined | false)[]
): string {
  return classes
    .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    .join(" ");
}
