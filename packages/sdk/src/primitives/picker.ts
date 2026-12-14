import type { VanillaSlotNode } from "../adapters/vanilla.ts";
import {
  createPopup,
  createRovingFocus,
  createSelection,
  createTypeahead,
  type DismissableBehavior,
  type FocusRecoveryBehavior,
  type PopupBehavior,
  type PopupChangeReason,
  type PopupPlacement,
  type RovingFocusBehavior,
  type SelectionBehavior,
  type SelectionMode,
  type TypeaheadBehavior,
} from "../behaviors/index.ts";
import { defineTonePrimitive, type SlotProps } from "../primitive.ts";
import { isImeComposingEvent } from "../store.ts";

export interface TonePickerOption {
  value: string;
  label: string;
  disabled?: boolean;
  keywords?: readonly string[];
}

export interface TonePickerOptions extends Record<string, unknown> {
  /** Accessible label for the picker control and Agent Bridge snapshot. */
  label: string;
  /** Available picker options. */
  options: readonly TonePickerOption[];
  /** Single or multiple selection mode (default: "single"). */
  selectionMode: SelectionMode;
  /** Uncontrolled initial selected values. */
  defaultSelected: readonly string[];
  /** Controlled selected values (optional). */
  selected?: readonly string[];
  /** Uncontrolled initial open state. */
  defaultOpen: boolean;
  /** Controlled open state (optional). */
  open?: boolean;
  /** Floating surface placement metadata. */
  placement: PopupPlacement;
  /** Placeholder shown when nothing is selected. */
  placeholder: string;
  /** Search input placeholder. */
  searchPlaceholder: string;
  /** Empty filter state copy. */
  emptyMessage: string;
  /** Close popup automatically after selecting in single mode (default: true). */
  closeOnSelect: boolean;
  /** Typeahead debounce window in ms (default: 500). */
  typeaheadTimeoutMs: number;
  /** Fired on selection changes. */
  onSelectedChange?: (selected: readonly string[]) => void;
  /** Fired on popup open/close transitions. */
  onOpenChange?: (open: boolean, reason: PopupChangeReason) => void;
  /** Fired on search query updates. */
  onQueryChange?: (query: string) => void;
}

export interface TonePickerState extends Record<string, unknown> {
  open: boolean;
  query: string;
  selected: readonly string[];
  highlightedValue: string | null;
  options: readonly TonePickerOption[];
  filteredOptions: readonly TonePickerOption[];
  composing: boolean;
}

export interface TonePickerApi extends Record<string, unknown> {
  readonly popup: PopupBehavior;
  readonly dismissable: DismissableBehavior;
  readonly focusRecovery: FocusRecoveryBehavior;
  readonly rovingFocus: RovingFocusBehavior;
  readonly typeahead: TypeaheadBehavior;
  readonly selection: SelectionBehavior;
  open: (reason?: PopupChangeReason) => boolean;
  close: (reason?: PopupChangeReason) => boolean;
  toggle: (reason?: PopupChangeReason) => boolean;
  setQuery: (query: string) => void;
  select: (value: string, reason?: PopupChangeReason) => readonly string[];
  deselect: (value: string) => readonly string[];
  toggleValue: (value: string) => readonly string[];
  clear: () => void;
  highlight: (value: string | null, opts?: { focus?: boolean }) => string | null;
  moveNext: (opts?: { focus?: boolean }) => string | null;
  movePrev: (opts?: { focus?: boolean }) => string | null;
  moveFirst: (opts?: { focus?: boolean }) => string | null;
  moveLast: (opts?: { focus?: boolean }) => string | null;
  selectHighlighted: () => readonly string[];
  setOptions: (nextOptions: readonly TonePickerOption[]) => void;
  getFilteredOptions: () => readonly TonePickerOption[];
  getSelectedOptions: () => readonly TonePickerOption[];
  getDisplayValue: () => string;
  getOptionDomId: (value: string) => string;
}

function filterPickerOptions(
  options: readonly TonePickerOption[],
  query: string
): readonly TonePickerOption[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return options;
  return options.filter((opt) => {
    if (opt.label.toLowerCase().includes(trimmed)) return true;
    if (opt.value.toLowerCase().includes(trimmed)) return true;
    if (opt.keywords?.some((kw) => kw.toLowerCase().includes(trimmed))) return true;
    return false;
  });
}

function toRovingItems(options: readonly TonePickerOption[]) {
  return options.map((opt) => ({ id: opt.value, disabled: opt.disabled }));
}

function toTypeaheadItems(options: readonly TonePickerOption[]) {
  return options.map((opt) => ({ id: opt.value, label: opt.label, disabled: opt.disabled }));
}

export const PICKER_SLOT_TAGS = {
  root: "div",
  trigger: "button",
  value: "span",
  clear: "button",
  content: "div",
  input: "input",
  list: "div",
  option: "div",
  empty: "div",
} as const;

export const PICKER_REACT_TAGS = PICKER_SLOT_TAGS;
export const PICKER_VUE_TAGS = PICKER_SLOT_TAGS;

export type TonePickerSlotName = keyof typeof PICKER_SLOT_TAGS;

/** Declarative Vanilla DOM slot tree matching `PICKER_SLOT_TAGS` 1:1. */
export const PICKER_VANILLA_TREE: VanillaSlotNode<
  TonePickerState,
  TonePickerApi,
  TonePickerSlotName
> = {
  slot: "root",
  tag: "div",
  children: [
    {
      slot: "trigger",
      tag: "button",
      children: [{ slot: "value", tag: "span" }],
    },
    {
      slot: "clear",
      tag: "button",
    },
    {
      slot: "content",
      tag: "div",
      children: [
        { slot: "input", tag: "input" },
        {
          slot: "list",
          tag: "div",
          repeat: {
            slot: "option",
            tag: "div",
            getItems: (state) =>
              state.filteredOptions.map((opt) => ({
                key: opt.value,
                params: { value: opt.value },
                label: opt.label,
              })),
          },
        },
        { slot: "empty", tag: "div" },
      ],
    },
  ],
};

/**
 * Scenario-composed, framework-agnostic searchable Picker / Combobox primitive.
 *
 * Composes:
 * - `createPopup` (internally composing `createDismissable` + `createFocusRecovery` + viewport positioning)
 * - `createRovingFocus`
 * - `createTypeahead` (with CJK IME `isComposing` guard)
 * - `createSelection` (controlled + uncontrolled, single + multiple)
 */
export const TonePickerPrimitive = defineTonePrimitive<
  TonePickerOptions,
  TonePickerState,
  TonePickerApi,
  {
    root: (ctx: {
      id: string;
      name: string;
      options: TonePickerOptions;
      state: TonePickerState;
      api: TonePickerApi;
    }) => SlotProps;
    trigger: (ctx: {
      id: string;
      name: string;
      options: TonePickerOptions;
      state: TonePickerState;
      api: TonePickerApi;
    }) => SlotProps;
    value: (ctx: {
      id: string;
      name: string;
      options: TonePickerOptions;
      state: TonePickerState;
      api: TonePickerApi;
    }) => SlotProps;
    clear: (ctx: {
      id: string;
      name: string;
      options: TonePickerOptions;
      state: TonePickerState;
      api: TonePickerApi;
    }) => SlotProps;
    content: (ctx: {
      id: string;
      name: string;
      options: TonePickerOptions;
      state: TonePickerState;
      api: TonePickerApi;
    }) => SlotProps;
    input: (ctx: {
      id: string;
      name: string;
      options: TonePickerOptions;
      state: TonePickerState;
      api: TonePickerApi;
    }) => SlotProps;
    list: (ctx: {
      id: string;
      name: string;
      options: TonePickerOptions;
      state: TonePickerState;
      api: TonePickerApi;
    }) => SlotProps;
    option: (
      ctx: {
        id: string;
        name: string;
        options: TonePickerOptions;
        state: TonePickerState;
        api: TonePickerApi;
      },
      params: { value: string }
    ) => SlotProps;
    empty: (ctx: {
      id: string;
      name: string;
      options: TonePickerOptions;
      state: TonePickerState;
      api: TonePickerApi;
    }) => SlotProps;
  }
>({
  name: "picker",
  options: () => ({
    label: "Picker",
    options: [],
    selectionMode: "single",
    defaultSelected: [],
    defaultOpen: false,
    placement: "bottom-start",
    placeholder: "Select an option...",
    searchPlaceholder: "Search options...",
    emptyMessage: "No matching options",
    closeOnSelect: true,
    typeaheadTimeoutMs: 500,
  }),
  state: (options) => {
    const initialSelected = options.selected ?? options.defaultSelected;
    const initialHighlighted =
      initialSelected.find((val) =>
        options.options.some((opt) => opt.value === val && !opt.disabled)
      ) ??
      options.options.find((opt) => !opt.disabled)?.value ??
      null;
    return {
      open: options.open ?? options.defaultOpen,
      query: "",
      selected: [...initialSelected],
      highlightedValue: initialHighlighted,
      options: [...options.options],
      filteredOptions: [...options.options],
      composing: false,
    };
  },
  api: (ctx) => {
    const initialOpts = ctx.getOptions();

    const getOptionDomId = (value: string): string => `${ctx.id}-option-${value}`;

    const isValueDisabled = (value: string): boolean => {
      const opt = ctx.getState().options.find((item) => item.value === value);
      return !opt || Boolean(opt.disabled);
    };

    const selection = createSelection({
      mode: initialOpts.selectionMode,
      items: initialOpts.options.map((opt) => opt.value),
      defaultSelected: initialOpts.defaultSelected,
      selected: initialOpts.selected,
      isItemDisabled: isValueDisabled,
      onChange: (nextSelected) => {
        ctx.setState({ selected: [...selection.getSelected()] });
        ctx.getOptions().onSelectedChange?.(nextSelected);
      },
    });

    const rovingFocus = createRovingFocus({
      items: toRovingItems(ctx.getState().filteredOptions),
      initialActiveId: ctx.getState().highlightedValue,
      orientation: "vertical",
      loop: true,
      focusOnMove: true,
      onActiveChange: (activeId) => {
        ctx.setState({ highlightedValue: activeId });
      },
    });

    const typeahead = createTypeahead({
      getItems: () => toTypeaheadItems(ctx.getState().filteredOptions),
      getActiveId: () => rovingFocus.getActiveId(),
      timeoutMs: initialOpts.typeaheadTimeoutMs,
      onMatch: (item) => {
        const shouldFocus =
          popup.isOpen() &&
          typeof document !== "undefined" &&
          ctx.getSlotElement("list")?.contains(document.activeElement);
        rovingFocus.setActiveId(item.id, { focus: Boolean(shouldFocus) });
      },
    });

    const popup = createPopup({
      id: ctx.id,
      defaultOpen: initialOpts.defaultOpen,
      open: initialOpts.open,
      placement: initialOpts.placement,
      haspopup: "listbox",
      shouldDismiss: (_reason, event) =>
        !typeahead.isComposing() && !ctx.getState().composing && !isImeComposingEvent(event),
      onOpenChange: (nextOpen, reason) => {
        ctx.setState({ open: nextOpen });
        if (nextOpen) {
          const preferred =
            selection.getValue() ??
            ctx.getState().filteredOptions.find((opt) => !opt.disabled)?.value ??
            null;
          if (
            preferred &&
            ctx.getState().filteredOptions.some((o) => o.value === preferred && !o.disabled)
          ) {
            rovingFocus.setActiveId(preferred, { focus: false });
          }
        } else {
          typeahead.reset();
        }
        ctx.getOptions().onOpenChange?.(nextOpen, reason);
      },
    });

    const unsubPopup = popup.subscribe((isOpen) => {
      ctx.setState({ open: isOpen });
    });
    const unsubSelection = selection.subscribe((nextSelected) => {
      ctx.setState({ selected: [...nextSelected] });
    });
    const unsubRoving = rovingFocus.subscribe((activeId) => {
      ctx.setState({ highlightedValue: activeId });
    });

    ctx.onCleanup(() => {
      unsubPopup();
      unsubSelection();
      unsubRoving();
      popup.destroy();
      rovingFocus.destroy();
      typeahead.destroy();
      selection.destroy();
    });

    function syncFilteredOptions(
      nextAllOptions: readonly TonePickerOption[],
      nextQuery: string
    ): void {
      const prevFiltered = ctx.getState().filteredOptions;
      const prevActiveId = rovingFocus.getActiveId();
      const prevActiveEl = prevActiveId ? rovingFocus.getItemElement(prevActiveId) : null;
      const wasActiveFocused =
        typeof document !== "undefined" &&
        prevActiveEl !== null &&
        document.activeElement === prevActiveEl;
      const prevIndex = prevActiveId
        ? prevFiltered.findIndex((item) => item.value === prevActiveId)
        : -1;

      const filtered = filterPickerOptions(nextAllOptions, nextQuery);
      selection.setItems(nextAllOptions.map((opt) => opt.value));
      const nextActiveId = rovingFocus.setItems(toRovingItems(filtered));

      ctx.setState({
        options: nextAllOptions,
        query: nextQuery,
        filteredOptions: filtered,
        highlightedValue: nextActiveId,
      });

      if (
        wasActiveFocused &&
        prevActiveId &&
        !filtered.some((item) => item.value === prevActiveId)
      ) {
        const survivingElements = filtered
          .map((item) => rovingFocus.getItemElement(item.value))
          .filter((el): el is HTMLElement => Boolean(el && el.isConnected));
        popup.focusRecovery.recoverFromRemoval({
          items: survivingElements,
          removedIndex: Math.max(0, prevIndex),
          container: ctx.getSlotElement("input") ?? ctx.getSlotElement("list"),
        });
      }
    }

    function open(reason: PopupChangeReason = "programmatic"): boolean {
      return popup.open(reason);
    }

    function close(reason: PopupChangeReason = "programmatic"): boolean {
      return popup.close(reason);
    }

    function toggle(reason: PopupChangeReason = "trigger"): boolean {
      return popup.toggle(reason);
    }

    function setQuery(query: string): void {
      syncFilteredOptions(ctx.getState().options, query);
      ctx.getOptions().onQueryChange?.(query);
    }

    function select(value: string, reason: PopupChangeReason = "selection"): readonly string[] {
      if (isValueDisabled(value)) return selection.getSelected();
      const next = selection.select(value);
      ctx.setState({ selected: [...selection.getSelected()] });
      if (selection.mode === "single" && ctx.getOptions().closeOnSelect) {
        popup.close(reason);
      }
      return next;
    }

    function deselect(value: string): readonly string[] {
      const next = selection.deselect(value);
      ctx.setState({ selected: [...selection.getSelected()] });
      return next;
    }

    function toggleValue(value: string): readonly string[] {
      if (isValueDisabled(value)) return selection.getSelected();
      const next = selection.toggle(value);
      ctx.setState({ selected: [...selection.getSelected()] });
      if (selection.mode === "single" && ctx.getOptions().closeOnSelect && next.length > 0) {
        popup.close("selection");
      }
      return next;
    }

    function clear(): void {
      selection.clear();
      setQuery("");
      ctx.setState({ selected: [...selection.getSelected()] });
    }

    function highlight(value: string | null, opts?: { focus?: boolean }): string | null {
      return rovingFocus.setActiveId(value, opts);
    }

    function selectHighlighted(): readonly string[] {
      const highlighted = rovingFocus.getActiveId();
      if (!highlighted) return selection.getSelected();
      if (selection.mode === "multiple") {
        return toggleValue(highlighted);
      }
      return select(highlighted, "selection");
    }

    function setOptions(nextOptions: readonly TonePickerOption[]): void {
      syncFilteredOptions([...nextOptions], ctx.getState().query);
    }

    function getFilteredOptions(): readonly TonePickerOption[] {
      return ctx.getState().filteredOptions;
    }

    function getSelectedOptions(): readonly TonePickerOption[] {
      const selectedIds = new Set(selection.getSelected());
      return ctx.getState().options.filter((opt) => selectedIds.has(opt.value));
    }

    function getDisplayValue(): string {
      const selectedOpts = getSelectedOptions();
      if (selectedOpts.length === 0) {
        return ctx.getOptions().placeholder;
      }
      return selectedOpts.map((opt) => opt.label).join(", ");
    }

    return {
      popup,
      dismissable: popup.dismissable,
      focusRecovery: popup.focusRecovery,
      rovingFocus,
      typeahead,
      selection,
      open,
      close,
      toggle,
      setQuery,
      select,
      deselect,
      toggleValue,
      clear,
      highlight,
      moveNext: (opts) => rovingFocus.moveNext(opts),
      movePrev: (opts) => rovingFocus.movePrev(opts),
      moveFirst: (opts) => rovingFocus.moveFirst(opts),
      moveLast: (opts) => rovingFocus.moveLast(opts),
      selectHighlighted,
      setOptions,
      getFilteredOptions,
      getSelectedOptions,
      getDisplayValue,
      getOptionDomId,
    };
  },
  syncOptions: ({ options, prevOptions, api }) => {
    if (options.selected !== prevOptions.selected) {
      api.selection.syncControlled(options.selected);
    }
    if (options.open !== prevOptions.open) {
      api.popup.syncControlled(options.open);
    }
    if (options.options !== prevOptions.options) {
      api.setOptions(options.options);
    }
  },
  slots: {
    root: ({ state, options }) => ({
      className: "tone-picker",
      "data-state": state.open ? "open" : "closed",
      "data-selection-mode": options.selectionMode,
    }),

    trigger: ({ state, options, api }) => {
      const triggerProps = api.popup.getTriggerProps();
      const activeOptionId =
        state.open && state.highlightedValue
          ? api.getOptionDomId(state.highlightedValue)
          : undefined;
      return {
        ...triggerProps,
        type: "button",
        role: "combobox",
        className: "tone-select-trigger tone-pressable",
        "aria-label": options.label,
        "aria-activedescendant": activeOptionId,
        ref: (el) => {
          api.popup.setTriggerElement(el);
        },
        onCompositionStart: () => {
          api.typeahead.onCompositionStart();
        },
        onCompositionEnd: () => {
          api.typeahead.onCompositionEnd();
        },
        onKeyDown: (event) => {
          if (api.typeahead.isComposing() || isImeComposingEvent(event)) {
            return;
          }
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (!state.open) {
              api.open("trigger");
              api.moveFirst({ focus: false });
            } else {
              api.moveNext({ focus: false });
            }
            return;
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            if (!state.open) {
              api.open("trigger");
              api.moveLast({ focus: false });
            } else {
              api.movePrev({ focus: false });
            }
            return;
          }
          if (event.key === "Home" && state.open) {
            event.preventDefault();
            api.moveFirst({ focus: false });
            return;
          }
          if (event.key === "End" && state.open) {
            event.preventDefault();
            api.moveLast({ focus: false });
            return;
          }
          if (event.key === "Enter") {
            event.preventDefault();
            if (state.open) {
              api.selectHighlighted();
            } else {
              api.open("trigger");
            }
            return;
          }
          if (event.key === " " && api.typeahead.getBuffer().length === 0) {
            event.preventDefault();
            api.toggle("trigger");
            return;
          }
          api.typeahead.handleKeyDown(event);
        },
      };
    },

    value: ({ state, api }) => ({
      className: "tone-picker-value",
      "data-placeholder": state.selected.length === 0 ? "true" : undefined,
      textContent: api.getDisplayValue(),
    }),

    clear: ({ state, api }) => ({
      type: "button",
      className: "tone-btn tone-pressable",
      "data-variant": "ghost",
      "data-size": "xs",
      "aria-label": "Clear selection",
      hidden: state.selected.length === 0 && state.query.length === 0,
      textContent: "Clear",
      onClick: (event) => {
        event.stopPropagation();
        api.clear();
      },
    }),

    content: ({ api }) => {
      const contentProps = api.popup.getContentProps();
      return {
        ...contentProps,
        className: "tone-popover-content tone-select-content",
        "data-tone-glass": "floating",
        ref: (el) => {
          api.popup.setContentElement(el);
        },
      };
    },

    input: ({ state, options, api }) => ({
      type: "search",
      role: "searchbox",
      className: "tone-input",
      value: state.query,
      placeholder: options.searchPlaceholder,
      "aria-label": `Search ${options.label}`,
      "aria-controls": `${api.popup.contentId}-list`,
      "aria-activedescendant": state.highlightedValue
        ? api.getOptionDomId(state.highlightedValue)
        : undefined,
      onCompositionStart: () => {
        api.typeahead.onCompositionStart();
      },
      onCompositionEnd: () => {
        api.typeahead.onCompositionEnd();
      },
      onInput: (event) => {
        const target = (event.currentTarget ?? event.target) as HTMLInputElement | null;
        if (target) {
          api.setQuery(target.value);
        }
      },
      onKeyDown: (event) => {
        if (api.typeahead.isComposing() || isImeComposingEvent(event)) {
          return;
        }
        if (
          event.key === "ArrowDown" ||
          event.key === "ArrowUp" ||
          event.key === "Home" ||
          event.key === "End"
        ) {
          api.rovingFocus.handleKeyDown(event, { focus: false });
          return;
        }
        if (event.key === "Enter") {
          event.preventDefault();
          api.selectHighlighted();
        }
      },
    }),

    list: ({ options, api }) => ({
      id: `${api.popup.contentId}-list`,
      role: "listbox",
      className: "tone-picker-list",
      "aria-label": options.label,
      "aria-multiselectable": options.selectionMode === "multiple" ? "true" : undefined,
      onCompositionStart: () => {
        api.typeahead.onCompositionStart();
      },
      onCompositionEnd: () => {
        api.typeahead.onCompositionEnd();
      },
      onKeyDown: (event) => {
        if (api.typeahead.isComposing() || isImeComposingEvent(event)) {
          return;
        }
        if (api.rovingFocus.handleKeyDown(event, { focus: true })) {
          return;
        }
        if (
          event.key === "Enter" ||
          (event.key === " " && api.typeahead.getBuffer().length === 0)
        ) {
          event.preventDefault();
          api.selectHighlighted();
          return;
        }
        api.typeahead.handleKeyDown(event);
      },
    }),

    option: ({ state, api }, params) => {
      const opt = state.options.find((item) => item.value === params.value);
      const disabled = !opt || Boolean(opt.disabled);
      const isSelected = api.selection.isSelected(params.value);
      const rovingProps = api.rovingFocus.getItemProps(params.value);

      return {
        id: api.getOptionDomId(params.value),
        role: "option",
        className: "tone-select-item",
        tabIndex: rovingProps.tabIndex,
        "aria-selected": isSelected ? "true" : "false",
        "aria-disabled": disabled ? "true" : undefined,
        "data-value": params.value,
        "data-state": isSelected ? "checked" : "unchecked",
        "data-highlighted": rovingProps["data-highlighted"],
        "data-disabled": disabled ? "true" : undefined,
        textContent: opt?.label ?? params.value,
        ref: (el) => {
          api.rovingFocus.registerItem(params.value, el);
        },
        onFocus: rovingProps.onFocus,
        onPointerEnter: () => {
          if (!disabled) {
            api.highlight(params.value, { focus: false });
          }
        },
        onClick: () => {
          if (disabled) return;
          if (api.selection.mode === "multiple") {
            api.toggleValue(params.value);
          } else {
            api.select(params.value, "selection");
          }
        },
      };
    },

    empty: ({ state, options }) => ({
      role: "status",
      className: "tone-picker-empty",
      hidden: state.filteredOptions.length > 0,
      "data-state": state.filteredOptions.length === 0 ? "visible" : "hidden",
      textContent: options.emptyMessage,
    }),
  },
  agent: ({ getOptions, getState, api }) => ({
    get label() {
      return getOptions().label;
    },
    getStatus: () => (getState().open ? "open" : "closed"),
    getValue: () => {
      const selected = api.selection.getSelected();
      return getOptions().selectionMode === "multiple" ? [...selected] : (selected[0] ?? null);
    },
    getDisplayValue: () => api.getDisplayValue(),
    getOptions: () => {
      const state = getState();
      return state.filteredOptions.map((opt) => ({
        value: opt.value,
        label: opt.label,
        disabled: opt.disabled,
        selected: api.selection.isSelected(opt.value),
        highlighted: state.highlightedValue === opt.value,
      }));
    },
    actions: {
      open: {
        description: "Open the picker popup surface",
        risk: "safe",
        inputSchema: { type: "object", properties: {} },
        execute: () => ({ open: api.open("agent") }),
      },
      close: {
        description: "Close the picker popup surface",
        risk: "safe",
        inputSchema: { type: "object", properties: {} },
        execute: () => ({ open: api.close("agent") }),
      },
      search: {
        description: "Filter available picker options by search query",
        risk: "safe",
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string", description: "Search filter string" },
          },
          required: ["query"],
        },
        execute: (args) => {
          const query = typeof args.query === "string" ? args.query : "";
          api.setQuery(query);
          return {
            query,
            matchCount: api.getFilteredOptions().length,
          };
        },
      },
      select: {
        description: "Select a picker option by value",
        risk: "safe",
        inputSchema: {
          type: "object",
          properties: {
            value: { type: "string", description: "Option value to select" },
          },
          required: ["value"],
        },
        execute: (args) => {
          const value = typeof args.value === "string" ? args.value : "";
          const selected = api.select(value, "agent");
          return { selected: [...selected], displayValue: api.getDisplayValue() };
        },
      },
      toggle: {
        description: "Toggle a picker option by value",
        risk: "safe",
        inputSchema: {
          type: "object",
          properties: {
            value: { type: "string", description: "Option value to toggle" },
          },
          required: ["value"],
        },
        execute: (args) => {
          const value = typeof args.value === "string" ? args.value : "";
          const selected = api.toggleValue(value);
          return { selected: [...selected], displayValue: api.getDisplayValue() };
        },
      },
      clear: {
        description: "Clear all selected values and search query",
        risk: "confirm",
        inputSchema: { type: "object", properties: {} },
        execute: () => {
          api.clear();
          return { selected: [], query: "" };
        },
      },
    },
  }),
});
