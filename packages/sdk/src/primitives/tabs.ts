import type { VanillaSlotNode } from "../adapters/vanilla.ts";
import {
  createControllableState,
  createRovingFocus,
  createSelection,
  type ControllableStateBehavior,
  type RovingFocusBehavior,
  type SelectionBehavior,
} from "../behaviors/index.ts";
import { defineTonePrimitive, type SlotProps } from "../primitive.ts";

export interface ToneTabItem {
  value: string;
  label: string;
  content?: string;
  disabled?: boolean;
}

export type ToneTabsOrientation = "horizontal" | "vertical";
export type ToneTabsActivationMode = "automatic" | "manual";

export interface ToneTabsOptions extends Record<string, unknown> {
  label: string;
  tabs: readonly ToneTabItem[];
  value?: string;
  defaultValue?: string;
  orientation: ToneTabsOrientation;
  activationMode: ToneTabsActivationMode;
  loop: boolean;
  onValueChange?: (value: string) => void;
}

export interface ToneTabsState extends Record<string, unknown> {
  value: string | null;
  highlightedValue: string | null;
  tabs: readonly ToneTabItem[];
  orientation: ToneTabsOrientation;
}

export interface ToneTabsApi extends Record<string, unknown> {
  readonly rovingFocus: RovingFocusBehavior;
  readonly selection: SelectionBehavior;
  readonly controllable: ControllableStateBehavior<string | null>;
  select: (value: string) => string | null;
  moveNext: (opts?: { focus?: boolean }) => string | null;
  movePrev: (opts?: { focus?: boolean }) => string | null;
  moveFirst: (opts?: { focus?: boolean }) => string | null;
  moveLast: (opts?: { focus?: boolean }) => string | null;
  setTabs: (tabs: readonly ToneTabItem[]) => void;
  getTabDomId: (value: string) => string;
  getPanelDomId: (value: string) => string;
}

export const TABS_SLOT_TAGS = {
  root: "div",
  list: "div",
  tab: "button",
  panels: "div",
  panel: "div",
} as const;

export const TABS_REACT_TAGS = TABS_SLOT_TAGS;
export const TABS_VUE_TAGS = TABS_SLOT_TAGS;

export type ToneTabsSlotName = keyof typeof TABS_SLOT_TAGS;

export const TABS_VANILLA_TREE: VanillaSlotNode<ToneTabsState, ToneTabsApi, ToneTabsSlotName> = {
  slot: "root",
  tag: "div",
  children: [
    {
      slot: "list",
      tag: "div",
      repeat: {
        slot: "tab",
        tag: "button",
        getItems: (state) =>
          state.tabs.map((tab) => ({
            key: tab.value,
            params: { value: tab.value },
            label: tab.label,
          })),
      },
    },
    {
      slot: "panels",
      tag: "div",
      repeat: {
        slot: "panel",
        tag: "div",
        getItems: (state) =>
          state.tabs.map((tab) => ({
            key: tab.value,
            params: { value: tab.value },
            label: tab.content ?? "",
          })),
      },
    },
  ],
};

function findFirstEnabledTab(tabs: readonly ToneTabItem[]): string | null {
  return tabs.find((tab) => !tab.disabled)?.value ?? null;
}

/**
 * Scenario-composed, framework-agnostic accessible Tabs primitive.
 *
 * Composes:
 * - `createRovingFocus` (single Tab stop + horizontal/vertical arrows + Home/End)
 * - `createSelection` (single non-empty active tab selection)
 * - `createControllableState` (controlled/uncontrolled `value` / `defaultValue`)
 */
export const ToneTabsPrimitive = defineTonePrimitive<
  ToneTabsOptions,
  ToneTabsState,
  ToneTabsApi,
  {
    root: (ctx: {
      id: string;
      name: string;
      options: ToneTabsOptions;
      state: ToneTabsState;
      api: ToneTabsApi;
    }) => SlotProps;
    list: (ctx: {
      id: string;
      name: string;
      options: ToneTabsOptions;
      state: ToneTabsState;
      api: ToneTabsApi;
    }) => SlotProps;
    tab: (
      ctx: {
        id: string;
        name: string;
        options: ToneTabsOptions;
        state: ToneTabsState;
        api: ToneTabsApi;
      },
      params: { value: string }
    ) => SlotProps;
    panels: (ctx: {
      id: string;
      name: string;
      options: ToneTabsOptions;
      state: ToneTabsState;
      api: ToneTabsApi;
    }) => SlotProps;
    panel: (
      ctx: {
        id: string;
        name: string;
        options: ToneTabsOptions;
        state: ToneTabsState;
        api: ToneTabsApi;
      },
      params: { value: string }
    ) => SlotProps;
  }
>({
  name: "tabs",
  options: () => ({
    label: "Tabs",
    tabs: [],
    orientation: "horizontal",
    activationMode: "automatic",
    loop: true,
  }),
  state: (options) => {
    const initialValue = options.value ?? options.defaultValue ?? findFirstEnabledTab(options.tabs);
    return {
      value: initialValue,
      highlightedValue: initialValue,
      tabs: [...options.tabs],
      orientation: options.orientation,
    };
  },
  api: (ctx) => {
    const initialOpts = ctx.getOptions();
    const initialValue =
      initialOpts.value ?? initialOpts.defaultValue ?? findFirstEnabledTab(initialOpts.tabs);

    const getTabDomId = (value: string): string => `${ctx.id}-tab-${value}`;
    const getPanelDomId = (value: string): string => `${ctx.id}-panel-${value}`;

    const isTabDisabled = (value: string): boolean => {
      const tab = ctx.getState().tabs.find((item) => item.value === value);
      return !tab || Boolean(tab.disabled);
    };

    const controllable = createControllableState<string | null>({
      value: initialOpts.value,
      defaultValue: initialValue,
      onChange: (next) => {
        if (next !== null) {
          ctx.getOptions().onValueChange?.(next);
        }
      },
    });

    const selection = createSelection({
      mode: "single",
      allowEmpty: false,
      items: initialOpts.tabs.map((tab) => tab.value),
      defaultSelected: initialValue ? [initialValue] : [],
      selected: initialOpts.value !== undefined ? [initialOpts.value] : undefined,
      isItemDisabled: isTabDisabled,
    });

    const rovingFocus = createRovingFocus({
      items: initialOpts.tabs.map((tab) => ({ id: tab.value, disabled: tab.disabled })),
      initialActiveId: initialValue,
      orientation: initialOpts.orientation,
      loop: initialOpts.loop,
      focusOnMove: true,
      onActiveChange: (activeId) => {
        ctx.setState({ highlightedValue: activeId });
      },
    });

    function select(value: string): string | null {
      if (isTabDisabled(value)) return controllable.get();
      selection.select(value);
      const next = controllable.set(value);
      if (next !== null) {
        rovingFocus.setActiveId(next, { focus: false });
        ctx.setState({ value: next, highlightedValue: rovingFocus.getActiveId() });
      }
      return next;
    }

    function maybeAutoActivate(activeId: string | null): string | null {
      if (activeId && ctx.getOptions().activationMode === "automatic") {
        select(activeId);
      }
      return activeId;
    }

    const unsubControllable = controllable.subscribe((next) => {
      if (next !== null) {
        selection.syncControlled(controllable.isControlled() ? [next] : undefined);
        if (!controllable.isControlled()) {
          selection.select(next);
        }
        rovingFocus.setActiveId(next, { focus: false });
      }
      ctx.setState({ value: next });
    });

    const unsubRoving = rovingFocus.subscribe((activeId) => {
      ctx.setState({ highlightedValue: activeId });
    });

    ctx.onCleanup(() => {
      unsubControllable();
      unsubRoving();
      controllable.destroy();
      selection.destroy();
      rovingFocus.destroy();
    });

    function setTabs(nextTabs: readonly ToneTabItem[]): void {
      const copied = [...nextTabs];
      selection.setItems(copied.map((tab) => tab.value));
      const nextHighlighted = rovingFocus.setItems(
        copied.map((tab) => ({ id: tab.value, disabled: tab.disabled }))
      );
      const currentValue = controllable.get();
      const stillValid =
        currentValue !== null && copied.some((tab) => tab.value === currentValue && !tab.disabled);
      const resolvedValue = stillValid ? currentValue : findFirstEnabledTab(copied);
      if (!stillValid && resolvedValue !== null) {
        controllable.set(resolvedValue);
        selection.select(resolvedValue);
      }
      ctx.setState({
        tabs: copied,
        value: controllable.get(),
        highlightedValue: nextHighlighted,
      });
    }

    return {
      rovingFocus,
      selection,
      controllable,
      select,
      moveNext: (opts) => maybeAutoActivate(rovingFocus.moveNext(opts)),
      movePrev: (opts) => maybeAutoActivate(rovingFocus.movePrev(opts)),
      moveFirst: (opts) => maybeAutoActivate(rovingFocus.moveFirst(opts)),
      moveLast: (opts) => maybeAutoActivate(rovingFocus.moveLast(opts)),
      setTabs,
      getTabDomId,
      getPanelDomId,
    };
  },
  syncOptions: ({ options, prevOptions, api, setState }) => {
    if (options.tabs !== prevOptions.tabs) {
      api.setTabs(options.tabs);
    }
    if (options.value !== prevOptions.value) {
      api.controllable.syncControlled(options.value);
      api.selection.syncControlled(options.value !== undefined ? [options.value] : undefined);
      if (options.value !== undefined) {
        api.rovingFocus.setActiveId(options.value, { focus: false });
        setState({ value: options.value, highlightedValue: options.value });
      }
    }
    if (options.orientation !== prevOptions.orientation) {
      setState({ orientation: options.orientation });
    }
  },
  slots: {
    root: ({ state }) => ({
      className: "tone-tabs",
      "data-orientation": state.orientation,
      "data-value": state.value ?? undefined,
    }),

    list: ({ state, options }) => ({
      role: "tablist",
      className: "tone-tabs-list",
      "aria-label": options.label,
      "aria-orientation": state.orientation,
      "data-orientation": state.orientation,
    }),

    tab: ({ state, options, api }, params) => {
      const tab = state.tabs.find((item) => item.value === params.value);
      const disabled = !tab || Boolean(tab.disabled);
      const isSelected = state.value === params.value;
      const rovingProps = api.rovingFocus.getItemProps(params.value);

      return {
        id: api.getTabDomId(params.value),
        type: "button",
        role: "tab",
        className: "tone-tabs-trigger tone-pressable",
        tabIndex: rovingProps.tabIndex,
        disabled,
        "aria-selected": isSelected ? "true" : "false",
        "aria-controls": api.getPanelDomId(params.value),
        "aria-disabled": disabled ? "true" : undefined,
        "data-value": params.value,
        "data-state": isSelected ? "active" : "inactive",
        "data-highlighted": rovingProps["data-highlighted"],
        "data-disabled": disabled ? "true" : undefined,
        textContent: tab?.label ?? params.value,
        ref: (el) => {
          api.rovingFocus.registerItem(params.value, el);
        },
        onFocus: () => {
          rovingProps.onFocus();
        },
        onClick: () => {
          if (!disabled) {
            api.select(params.value);
          }
        },
        onKeyDown: (event) => {
          const handled = api.rovingFocus.handleKeyDown(event, { focus: true });
          if (handled) {
            if (options.activationMode === "automatic") {
              const active = api.rovingFocus.getActiveId();
              if (active) {
                api.select(active);
              }
            }
            return;
          }
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (!disabled) {
              api.select(params.value);
            }
          }
        },
      };
    },

    panels: () => ({
      className: "tone-tabs-panels",
    }),

    panel: ({ state, api }, params) => {
      const tab = state.tabs.find((item) => item.value === params.value);
      const isSelected = state.value === params.value;
      return {
        id: api.getPanelDomId(params.value),
        role: "tabpanel",
        className: "tone-tabs-content",
        tabIndex: isSelected ? 0 : -1,
        "aria-labelledby": api.getTabDomId(params.value),
        "data-value": params.value,
        "data-state": isSelected ? "active" : "inactive",
        hidden: !isSelected,
        textContent: tab?.content ?? "",
      };
    },
  },
  agent: ({ getOptions, getState, api }) => ({
    get label() {
      return getOptions().label;
    },
    getStatus: () => (getState().value ? "active" : "empty"),
    getValue: () => getState().value,
    getDisplayValue: () => {
      const current = getState().value;
      const found = getState().tabs.find((tab) => tab.value === current);
      return found?.label ?? "";
    },
    getOptions: () => {
      const state = getState();
      return state.tabs.map((tab) => ({
        value: tab.value,
        label: tab.label,
        disabled: tab.disabled,
        selected: state.value === tab.value,
        highlighted: state.highlightedValue === tab.value,
      }));
    },
    actions: {
      select_tab: {
        description: "Activate a tab by its value",
        risk: "safe",
        inputSchema: {
          type: "object",
          properties: {
            value: { type: "string", description: "Tab value to activate" },
          },
          required: ["value"],
        },
        execute: (args) => {
          const value = typeof args.value === "string" ? args.value : "";
          const active = api.select(value);
          return { value: active };
        },
      },
      next_tab: {
        description: "Move to and activate the next enabled tab",
        risk: "safe",
        inputSchema: { type: "object", properties: {} },
        execute: () => {
          const next = api.rovingFocus.moveNext({ focus: false });
          if (next) api.select(next);
          return { value: getState().value };
        },
      },
      prev_tab: {
        description: "Move to and activate the previous enabled tab",
        risk: "safe",
        inputSchema: { type: "object", properties: {} },
        execute: () => {
          const prev = api.rovingFocus.movePrev({ focus: false });
          if (prev) api.select(prev);
          return { value: getState().value };
        },
      },
    },
  }),
});
