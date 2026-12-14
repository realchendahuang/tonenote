import { createToneStore } from "../store.ts";

export type SelectionMode = "single" | "multiple";
export type SelectionChangeAction = "select" | "deselect" | "toggle" | "clear" | "replace";

export interface SelectionChangeMeta {
  action: SelectionChangeAction;
  itemId?: string;
}

export interface SelectionOptions {
  /** Single or multiple selection mode (default: "single"). */
  mode?: SelectionMode;
  /** Uncontrolled initial selected IDs. */
  defaultSelected?: readonly string[];
  /** Controlled selected IDs (when provided, external owner drives state). */
  selected?: readonly string[];
  /** Dynamic controlled getter (e.g. bound to React props or external signal). */
  getControlledSelected?: () => readonly string[] | undefined;
  /** Callback fired on every user/programmatic selection transition. */
  onChange?: (selected: readonly string[], meta: SelectionChangeMeta) => void;
  /** Whether empty selection is allowed (default: true). */
  allowEmpty?: boolean;
  /** Optional predicate preventing disabled items from being selected. */
  isItemDisabled?: (id: string) => boolean;
}

interface SelectionStoreState extends Record<string, unknown> {
  selected: readonly string[];
}

export interface SelectionBehavior {
  readonly mode: SelectionMode;
  isControlled: () => boolean;
  getSelected: () => readonly string[];
  /** Convenience getter returning the first selected ID (or null) for single-select. */
  getValue: () => string | null;
  isSelected: (id: string) => boolean;
  select: (id: string) => readonly string[];
  deselect: (id: string) => readonly string[];
  toggle: (id: string) => readonly string[];
  replace: (ids: readonly string[]) => readonly string[];
  clear: () => readonly string[];
  /** Syncs an updated controlled value into subscribers (for framework adapters/owners). */
  syncControlled: (nextSelected: readonly string[] | undefined) => void;
  subscribe: (listener: (selected: readonly string[]) => void) => () => void;
  destroy: () => void;
}

function normalizeIds(ids: readonly string[], mode: SelectionMode): readonly string[] {
  const unique: string[] = [];
  const seen = new Set<string>();
  for (const id of ids) {
    if (!seen.has(id)) {
      seen.add(id);
      unique.push(id);
    }
  }
  return mode === "single" ? unique.slice(0, 1) : unique;
}

function areArraysEqual(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

/**
 * Atomic dual-mode selection behavior supporting controlled + uncontrolled
 * single and multiple selection with normalized `selected` state and `onChange`.
 */
export function createSelection(options: SelectionOptions = {}): SelectionBehavior {
  const mode: SelectionMode = options.mode ?? "single";
  const allowEmpty = options.allowEmpty ?? true;
  let controlledValue: readonly string[] | undefined =
    options.selected !== undefined ? normalizeIds(options.selected, mode) : undefined;

  const initialUncontrolled = normalizeIds(options.defaultSelected ?? [], mode);
  const store = createToneStore<SelectionStoreState>({
    selected: controlledValue ?? initialUncontrolled,
  });

  function readControlled(): readonly string[] | undefined {
    const dynamic = options.getControlledSelected?.();
    if (dynamic !== undefined) {
      return normalizeIds(dynamic, mode);
    }
    return controlledValue;
  }

  function isControlled(): boolean {
    return readControlled() !== undefined;
  }

  function getSelected(): readonly string[] {
    const controlled = readControlled();
    return controlled !== undefined ? controlled : store.get().selected;
  }

  function commit(nextRaw: readonly string[], meta: SelectionChangeMeta): readonly string[] {
    const next = normalizeIds(nextRaw, mode);
    const current = getSelected();
    if (areArraysEqual(current, next)) {
      return current;
    }

    if (!isControlled()) {
      store.set({ selected: next });
    }
    options.onChange?.(next, meta);
    return getSelected();
  }

  function select(id: string): readonly string[] {
    if (options.isItemDisabled?.(id)) {
      return getSelected();
    }
    const current = getSelected();
    if (mode === "single") {
      return commit([id], { action: "select", itemId: id });
    }
    if (current.includes(id)) {
      return current;
    }
    return commit([...current, id], { action: "select", itemId: id });
  }

  function deselect(id: string): readonly string[] {
    const current = getSelected();
    if (!current.includes(id)) {
      return current;
    }
    const next = current.filter((item) => item !== id);
    if (!allowEmpty && next.length === 0) {
      return current;
    }
    return commit(next, { action: "deselect", itemId: id });
  }

  function toggle(id: string): readonly string[] {
    if (options.isItemDisabled?.(id)) {
      return getSelected();
    }
    const current = getSelected();
    if (current.includes(id)) {
      const next = current.filter((item) => item !== id);
      if (!allowEmpty && next.length === 0) {
        return current;
      }
      return commit(next, { action: "toggle", itemId: id });
    }
    const next = mode === "single" ? [id] : [...current, id];
    return commit(next, { action: "toggle", itemId: id });
  }

  function replace(ids: readonly string[]): readonly string[] {
    const filtered = ids.filter((id) => !options.isItemDisabled?.(id));
    if (!allowEmpty && filtered.length === 0) {
      return getSelected();
    }
    return commit(filtered, { action: "replace" });
  }

  function clear(): readonly string[] {
    if (!allowEmpty) {
      return getSelected();
    }
    return commit([], { action: "clear" });
  }

  function syncControlled(nextSelected: readonly string[] | undefined): void {
    controlledValue = nextSelected !== undefined ? normalizeIds(nextSelected, mode) : undefined;
    if (controlledValue !== undefined) {
      store.set({ selected: controlledValue });
    }
  }

  return {
    mode,
    isControlled,
    getSelected,
    getValue: () => getSelected()[0] ?? null,
    isSelected: (id) => getSelected().includes(id),
    select,
    deselect,
    toggle,
    replace,
    clear,
    syncControlled,
    subscribe(listener) {
      return store.subscribe((next) => listener(next.selected));
    },
    destroy() {
      store.destroy();
    },
  };
}
