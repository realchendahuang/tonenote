import { type ComposingKeyboardEventLike, isImeComposingEvent } from "../store.ts";

export interface TypeaheadItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface TypeaheadOptions {
  /** Returns candidate items to search. */
  getItems: () => readonly TypeaheadItem[];
  /** Optional current active item ID (used for cyclic matching). */
  getActiveId?: () => string | null;
  /** Fired whenever a matching enabled item is found. */
  onMatch: (item: TypeaheadItem, query: string) => void;
  /** Debounce window (ms) before the typed prefix buffer resets (default: 500). */
  timeoutMs?: number;
  /** Normalizes text for prefix comparison (default: lowercase trim). */
  normalize?: (value: string) => string;
}

export interface TypeaheadBehavior {
  handleKeyDown: (
    event:
      | KeyboardEvent
      | (ComposingKeyboardEventLike & {
          key: string;
          ctrlKey?: boolean;
          metaKey?: boolean;
          altKey?: boolean;
        })
  ) => TypeaheadItem | null;
  onCompositionStart: () => void;
  onCompositionEnd: () => void;
  isComposing: () => boolean;
  getBuffer: () => string;
  reset: () => void;
  destroy: () => void;
}

function defaultNormalize(value: string): string {
  return value.trim().toLowerCase();
}

function isRepeatedSingleChar(buffer: string): boolean {
  if (buffer.length < 2) return false;
  const first = buffer[0];
  for (let i = 1; i < buffer.length; i += 1) {
    if (buffer[i] !== first) return false;
  }
  return true;
}

/**
 * Atomic typeahead behavior:
 * Performs debounced prefix character matching across enabled items with a strict
 * CJK IME `isComposing` & `keyCode === 229` guard so IME keystrokes never hijack selection.
 */
export function createTypeahead(options: TypeaheadOptions): TypeaheadBehavior {
  const timeoutMs = options.timeoutMs ?? 500;
  const normalize = options.normalize ?? defaultNormalize;

  let buffer = "";
  let composing = false;
  let timer: ReturnType<typeof setTimeout> | null = null;

  function clearTimer(): void {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function reset(): void {
    clearTimer();
    buffer = "";
  }

  function scheduleReset(): void {
    clearTimer();
    timer = setTimeout(() => {
      buffer = "";
      timer = null;
    }, timeoutMs);
  }

  function findMatch(query: string, startAfterActive: boolean): TypeaheadItem | null {
    const enabled = options.getItems().filter((item) => !item.disabled);
    if (enabled.length === 0) return null;

    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return null;

    const activeId = options.getActiveId?.() ?? null;
    const activeIndex = activeId ? enabled.findIndex((item) => item.id === activeId) : -1;
    const startIndex =
      activeIndex === -1 ? 0 : startAfterActive ? (activeIndex + 1) % enabled.length : activeIndex;

    for (let offset = 0; offset < enabled.length; offset += 1) {
      const candidate = enabled[(startIndex + offset) % enabled.length];
      if (!candidate) continue;
      if (normalize(candidate.label).startsWith(normalizedQuery)) {
        return candidate;
      }
    }
    return null;
  }

  function handleKeyDown(
    event:
      | KeyboardEvent
      | (ComposingKeyboardEventLike & {
          key: string;
          ctrlKey?: boolean;
          metaKey?: boolean;
          altKey?: boolean;
        })
  ): TypeaheadItem | null {
    // Hard CJK IME guard: never intercept composition sessions.
    if (composing || isImeComposingEvent(event)) {
      return null;
    }

    if (event.ctrlKey || event.metaKey || event.altKey) {
      return null;
    }

    const { key } = event;
    if (key.length !== 1) {
      return null;
    }

    // Leading space activates triggers/options; allow space only inside an ongoing query.
    if (key === " " && buffer.length === 0) {
      return null;
    }

    buffer += key;
    scheduleReset();

    const exactPrefixMatch = findMatch(buffer, buffer.length === 1);
    if (exactPrefixMatch) {
      options.onMatch(exactPrefixMatch, buffer);
      return exactPrefixMatch;
    }

    // If the user pressed the same letter repeatedly (e.g. "tt"), cycle through matches for "t".
    if (isRepeatedSingleChar(buffer)) {
      const singleChar = buffer[0] ?? "";
      const cycled = findMatch(singleChar, true);
      if (cycled) {
        options.onMatch(cycled, singleChar);
        return cycled;
      }
    }

    return null;
  }

  return {
    handleKeyDown,
    onCompositionStart() {
      composing = true;
      reset();
    },
    onCompositionEnd() {
      composing = false;
    },
    isComposing: () => composing,
    getBuffer: () => buffer,
    reset,
    destroy() {
      composing = false;
      reset();
    },
  };
}
