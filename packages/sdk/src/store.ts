/**
 * Lightweight framework-agnostic reactive store and DOM helpers for `@tone-ui/sdk`.
 *
 * Designed for tear-free integration with React 19 (`useSyncExternalStore`),
 * Vue 3 reactivity (`shallowRef`), synchronous Vanilla DOM reconciliation,
 * and live runtime Agent + W3C WebMCP inspection.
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
 * framework SyntheticEvent wrappers.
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
 * Checks whether an HTMLElement (or one of its ancestors within `stopAt`) is hidden
 * via `hidden`, `inert`, `aria-hidden="true"`, `input[type="hidden"]`, or computed CSS
 * (`display: none` / `visibility: hidden`).
 */
export function isElementHidden(
  element: HTMLElement | null | undefined,
  stopAt?: HTMLElement | null
): boolean {
  if (!element || !element.isConnected) return true;
  if (element.tagName === "INPUT" && (element as HTMLInputElement).type === "hidden") {
    return true;
  }

  let cursor: HTMLElement | null = element;
  while (cursor) {
    if (cursor.hidden) return true;
    if (cursor.hasAttribute("inert")) return true;
    if (cursor.getAttribute("aria-hidden") === "true") return true;
    if (cursor.style.display === "none" || cursor.style.visibility === "hidden") {
      return true;
    }
    const win = cursor.ownerDocument?.defaultView;
    if (win && typeof win.getComputedStyle === "function") {
      const computed = win.getComputedStyle(cursor);
      if (computed.display === "none" || computed.visibility === "hidden") {
        return true;
      }
    }
    if (cursor === stopAt) break;
    cursor = cursor.parentElement;
  }
  return false;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  "button",
  "input",
  "select",
  "textarea",
  "summary",
  "iframe",
  "[tabindex]",
  '[contenteditable=""]',
  '[contenteditable="true"]',
].join(",");

/**
 * Returns all tabbable/focusable descendant elements inside `container`,
 * excluding disabled, hidden, inert, and negative-tabindex elements.
 */
export function getFocusableElements(
  container: HTMLElement,
  options: { includeNegativeTabIndex?: boolean } = {}
): HTMLElement[] {
  const includeNegative = options.includeNegativeTabIndex ?? false;
  const candidates = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));

  return candidates.filter((el) => {
    if (isElementDisabled(el)) return false;
    if (isElementHidden(el, container)) return false;
    const rawTabIndex = el.getAttribute("tabindex");
    if (rawTabIndex !== null) {
      const parsed = Number.parseInt(rawTabIndex, 10);
      if (Number.isNaN(parsed)) return false;
      if (!includeNegative && parsed < 0) return false;
    } else if (!includeNegative && el.tabIndex < 0) {
      return false;
    }
    return true;
  });
}

/**
 * Checks whether an event target is an editable text input where global single-key
 * shortcuts should not steal keystrokes.
 */
export function isEditableElement(target: EventTarget | null | undefined): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return true;
  }
  if (target.isContentEditable) return true;
  const contentEditableAttr = target.getAttribute("contenteditable");
  if (contentEditableAttr === "" || contentEditableAttr === "true") {
    return true;
  }
  const role = target.getAttribute("role");
  if (role === "textbox" || role === "searchbox" || role === "combobox") {
    return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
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
