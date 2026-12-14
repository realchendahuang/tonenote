import { createToneStore } from "../store.ts";

export type SelectionMode = "single" | "multiple";
export type SelectionChangeAction =
  | "select"
  | "deselect"
  | "toggle"
  | "range"
  | "select-all"
  | "clear"
  | "replace";

export interface SelectionChangeMeta {
  action: SelectionChangeAction;
  itemId?: string;
  anchorId?: string | null;
}

export interface SelectionRangeOptions {
  /** Explicit anchor item ID (defaults to last selected anchor). */
  fromId?: string;
  /** Ordered list of item IDs defining the range (falls back to configured `items` / `getOrderedIds`). */
  items?: readonly string[];
  /** Keep previously selected items outside the range instead of replacing (default: false). */
  preserveExisting?: boolean;
}

export interface SelectionOptions {
  /** Single or multiple selection mode (default: "single"). */
  mode?: SelectionMode;
  /** Optional ordered item IDs used for Shift-range (`selectRange`) and `selectAll`. */
  items?: readonly string[];
  /** Dynamic getter for ordered item IDs. */
  getOrderedIds?: () => readonly string[];
  /** Uncontrolled initial selected IDs. */
  defaultSelected?: readonly string[];
  /** Controlled selected IDs (when provided, external owner drives state). */
  selected?: readonly string[];
  /** Dynamic controlled getter (e.g. bound to React/Vue props or external signal). */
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
  anchorId: string | null;
}

export interface SelectionBehavior {
  readonly mode: SelectionMode;
  isControlled: () => boolean;
  getSelected: () => readonly string[];
  /** Convenience getter returning the first selected ID (or null) for single-select. */
  getValue: () => string | null;
  getAnchorId: () => string | null;
  isSelected: (id: string) => boolean;
  setItems: (ids: readonly string[]) => void;
  select: (id: string) => readonly string[];
  deselect: (id: string) => readonly string[];
  toggle: (id: string) => readonly string[];
  /** Shift-range selection from anchor to `toId`, skipping disabled items. */
  selectRange: (toId: string, opts?: SelectionRangeOptions) => readonly string[];
  /** Selects all enabled items (in `multiple` mode) or first enabled item (in `single` mode). */
  selectAll: (items?: readonly string[]) => readonly string[];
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
 * single and multiple selection, Shift-range selection, `selectAll`, and `clear`.
 */
export function createSelection(options: SelectionOptions = {}): SelectionBehavior {
  const mode: SelectionMode = options.mode ?? "single";
  const allowEmpty = options.allowEmpty ?? true;
  let orderedItems: readonly string[] = [...(options.items ?? [])];
  let controlledValue: readonly string[] | undefined =
    options.selected !== undefined ? normalizeIds(options.selected, mode) : undefined;

  const initialUncontrolled = normalizeIds(options.defaultSelected ?? [], mode);
  const initialSelected = controlledValue ?? initialUncontrolled;
  const store = createToneStore<SelectionStoreState>({
    selected: initialSelected,
    anchorId: initialSelected[initialSelected.length - 1] ?? null,
  });

  function resolveOrderedIds(override?: readonly string[]): readonly string[] {
    if (override) return override;
    const dynamic = options.getOrderedIds?.();
    if (dynamic) return dynamic;
    return orderedItems;
  }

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

  function commit(
    nextRaw: readonly string[],
    meta: SelectionChangeMeta,
    nextAnchor?: string | null
  ): readonly string[] {
    const next = normalizeIds(nextRaw, mode);
    const current = getSelected();

    if (nextAnchor !== undefined && store.get().anchorId !== nextAnchor) {
      store.set({ anchorId: nextAnchor });
    }

    if (areArraysEqual(current, next)) {
      return current;
    }

    if (!isControlled()) {
      store.set({ selected: next });
    }
    options.onChange?.(next, { ...meta, anchorId: store.get().anchorId });
    return getSelected();
  }

  function select(id: string): readonly string[] {
    if (options.isItemDisabled?.(id)) {
      return getSelected();
    }
    const current = getSelected();
    if (mode === "single") {
      return commit([id], { action: "select", itemId: id }, id);
    }
    if (current.includes(id)) {
      store.set({ anchorId: id });
      return current;
    }
    return commit([...current, id], { action: "select", itemId: id }, id);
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
      return commit(next, { action: "toggle", itemId: id }, next[next.length - 1] ?? null);
    }
    const next = mode === "single" ? [id] : [...current, id];
    return commit(next, { action: "toggle", itemId: id }, id);
  }

  function selectRange(toId: string, rangeOpts: SelectionRangeOptions = {}): readonly string[] {
    if (options.isItemDisabled?.(toId)) {
      return getSelected();
    }
    if (mode === "single") {
      return select(toId);
    }

    const list = resolveOrderedIds(rangeOpts.items);
    const toIndex = list.indexOf(toId);
    if (toIndex === -1) {
      return select(toId);
    }

    const anchorCandidate = rangeOpts.fromId ?? store.get().anchorId ?? getSelected()[0] ?? toId;
    const fromIndex = list.indexOf(anchorCandidate);
    if (fromIndex === -1) {
      return select(toId);
    }

    const start = Math.min(fromIndex, toIndex);
    const end = Math.max(fromIndex, toIndex);
    const rangeIds = list.slice(start, end + 1).filter((id) => !options.isItemDisabled?.(id));
    const next = rangeOpts.preserveExisting ? [...getSelected(), ...rangeIds] : rangeIds;

    return commit(next, { action: "range", itemId: toId }, anchorCandidate);
  }

  function selectAll(overrideItems?: readonly string[]): readonly string[] {
    const enabled = resolveOrderedIds(overrideItems).filter((id) => !options.isItemDisabled?.(id));
    if (enabled.length === 0) {
      return getSelected();
    }
    const next = mode === "single" ? [enabled[0]!] : enabled;
    return commit(next, { action: "select-all" }, next[0] ?? null);
  }

  function replace(ids: readonly string[]): readonly string[] {
    const filtered = ids.filter((id) => !options.isItemDisabled?.(id));
    if (!allowEmpty && filtered.length === 0) {
      return getSelected();
    }
    return commit(filtered, { action: "replace" }, filtered[filtered.length - 1] ?? null);
  }

  function clear(): readonly string[] {
    if (!allowEmpty) {
      return getSelected();
    }
    return commit([], { action: "clear" }, null);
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
    getAnchorId: () => store.get().anchorId,
    isSelected: (id) => getSelected().includes(id),
    setItems(ids) {
      orderedItems = [...ids];
    },
    select,
    deselect,
    toggle,
    selectRange,
    selectAll,
    replace,
    clear,
    syncControlled,
    subscribe(listener) {
      return store.subscribe((next, prev) => {
        if (!areArraysEqual(next.selected, prev.selected)) {
          listener(next.selected);
        }
      });
    },
    destroy() {
      store.destroy();
    },
  };
}
