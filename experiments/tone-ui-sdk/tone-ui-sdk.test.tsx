// @vitest-environment happy-dom

import { act, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createDismissable,
  createFocusRecovery,
  createPopup,
  createReactParts,
  createRovingFocus,
  createSelection,
  createToneAgent,
  createTypeahead,
  defineTonePrimitive,
  getDismissStackSize,
  mountVanillaPrimitive,
  PICKER_REACT_TAGS,
  PICKER_VANILLA_TREE,
  TonePickerPrimitive,
  type ToneAgent,
  type TonePickerOption,
  type TonePickerOptions,
} from "./index.ts";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

const CITY_OPTIONS: readonly TonePickerOption[] = [
  { value: "tokyo", label: "Tokyo", keywords: ["jp", "japan"] },
  { value: "seoul", label: "Seoul", disabled: true, keywords: ["kr", "korea"] },
  { value: "osaka", label: "Osaka", keywords: ["jp", "kansai"] },
  { value: "toronto", label: "Toronto", keywords: ["ca", "canada"] },
  { value: "singapore", label: "Singapore", keywords: ["sg"] },
];

const ReactPicker = createReactParts(TonePickerPrimitive, PICKER_REACT_TAGS);

function ReactPickerList(): ReactElement {
  const { state } = ReactPicker.usePrimitive();
  return (
    <ReactPicker.List>
      {state.filteredOptions.map((opt) => (
        <ReactPicker.Option key={opt.value} slotParams={{ value: opt.value }} />
      ))}
    </ReactPicker.List>
  );
}

function ReactPickerHarness(props: {
  options: Partial<TonePickerOptions> & { id?: string };
  agent?: ToneAgent;
  agentRef?: string;
  agentLabel?: string;
}): ReactElement {
  return (
    <ReactPicker.Root
      options={props.options}
      agent={props.agent}
      agentRef={props.agentRef}
      agentLabel={props.agentLabel}
    >
      <ReactPicker.Trigger>
        <ReactPicker.Value />
      </ReactPicker.Trigger>
      <ReactPicker.Clear />
      <ReactPicker.Content>
        <ReactPicker.Input />
        <ReactPickerList />
        <ReactPicker.Empty />
      </ReactPicker.Content>
    </ReactPicker.Root>
  );
}

function dispatchKey(
  target: EventTarget,
  key: string,
  init: KeyboardEventInit & { isComposing?: boolean; keyCode?: number } = {}
): KeyboardEvent {
  const event = new KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true,
    ...init,
  });
  if (init.isComposing !== undefined) {
    Object.defineProperty(event, "isComposing", { value: init.isComposing, configurable: true });
  }
  if (init.keyCode !== undefined) {
    Object.defineProperty(event, "keyCode", { value: init.keyCode, configurable: true });
  }
  target.dispatchEvent(event);
  return event;
}

function dispatchPointerDown(target: EventTarget): Event {
  const event = new Event("pointerdown", { bubbles: true, cancelable: true });
  target.dispatchEvent(event);
  return event;
}

function setNativeInputValue(input: HTMLInputElement, value: string): void {
  const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  descriptor?.set?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

describe("Tone UI SDK — Atomic Headless Behaviors", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  describe("createDismissable", () => {
    it("dismisses stacked layers in strict LIFO order on Escape and cleans up stack", () => {
      const events: string[] = [];
      const layerAEl = document.createElement("div");
      const layerBEl = document.createElement("div");
      document.body.append(layerAEl, layerBEl);

      const layerA = createDismissable({
        getBoundaryElements: () => [layerAEl],
        onDismiss: (reason) => {
          events.push(`A:${reason}`);
          layerA.deactivate();
        },
      });
      const layerB = createDismissable({
        getBoundaryElements: () => [layerBEl],
        onDismiss: (reason) => {
          events.push(`B:${reason}`);
          layerB.deactivate();
        },
      });

      layerA.activate();
      layerB.activate();
      expect(getDismissStackSize()).toBe(2);

      // CJK IME composing Escape must NOT dismiss any layer.
      dispatchKey(document, "Escape", { isComposing: true });
      expect(events).toEqual([]);
      expect(getDismissStackSize()).toBe(2);

      // First real Escape dismisses topmost layer B only.
      dispatchKey(document, "Escape");
      expect(events).toEqual(["B:escape"]);
      expect(layerB.isActive()).toBe(false);
      expect(layerA.isActive()).toBe(true);
      expect(getDismissStackSize()).toBe(1);

      // Second Escape dismisses layer A.
      dispatchKey(document, "Escape");
      expect(events).toEqual(["B:escape", "A:escape"]);
      expect(layerA.isActive()).toBe(false);
      expect(getDismissStackSize()).toBe(0);

      layerA.destroy();
      layerB.destroy();
    });

    it("dismisses on pointerdown outside boundaries while ignoring inside clicks", () => {
      const dismissed: string[] = [];
      const trigger = document.createElement("button");
      const panel = document.createElement("div");
      const innerBtn = document.createElement("button");
      panel.append(innerBtn);
      const outside = document.createElement("div");
      document.body.append(trigger, panel, outside);

      const dismissable = createDismissable({
        getBoundaryElements: () => [trigger, panel],
        onDismiss: (reason) => {
          dismissed.push(reason);
          dismissable.deactivate();
        },
      });

      dismissable.activate();

      // Pointerdown inside boundary elements must not dismiss.
      dispatchPointerDown(trigger);
      dispatchPointerDown(innerBtn);
      expect(dismissed).toEqual([]);
      expect(dismissable.isActive()).toBe(true);

      // Pointerdown outside dismisses.
      dispatchPointerDown(outside);
      expect(dismissed).toEqual(["pointer-outside"]);
      expect(dismissable.isActive()).toBe(false);
      expect(getDismissStackSize()).toBe(0);

      dismissable.destroy();
    });
  });

  describe("createFocusRecovery", () => {
    it("captures previous activeElement on open and safely restores on close (with fallback)", () => {
      const trigger = document.createElement("button");
      const inside = document.createElement("button");
      const fallback = document.createElement("button");
      document.body.append(trigger, inside, fallback);

      const recovery = createFocusRecovery({ fallbackElement: fallback });

      trigger.focus();
      expect(document.activeElement).toBe(trigger);
      recovery.capture();

      inside.focus();
      expect(document.activeElement).toBe(inside);

      // Normal restore returns focus to trigger.
      const restored = recovery.restore();
      expect(restored).toBe(trigger);
      expect(document.activeElement).toBe(trigger);

      // If previously focused element is removed before restore, safely fall back.
      trigger.focus();
      recovery.capture();
      trigger.remove();
      const recoveredFallback = recovery.restore();
      expect(recoveredFallback).toBe(fallback);
      expect(document.activeElement).toBe(fallback);

      recovery.destroy();
    });

    it("recovers focus safely when the active item is removed synchronously or via MutationObserver", async () => {
      const list = document.createElement("div");
      list.tabIndex = -1;
      const itemA = document.createElement("button");
      itemA.setAttribute("role", "option");
      const itemB = document.createElement("button");
      itemB.setAttribute("role", "option");
      const itemC = document.createElement("button");
      itemC.setAttribute("role", "option");
      itemC.disabled = true;
      const itemD = document.createElement("button");
      itemD.setAttribute("role", "option");
      list.append(itemA, itemB, itemC, itemD);
      document.body.append(list);

      const recovery = createFocusRecovery();
      const stopObserving = recovery.observeContainer(list, {
        itemSelector: '[role="option"]',
      });

      // Focus itemB, then remove it from DOM -> MutationObserver skips disabled itemC and focuses itemD.
      itemB.focus();
      expect(document.activeElement).toBe(itemB);
      itemB.remove();
      await Promise.resolve();
      expect(document.activeElement).toBe(itemD);

      // Synchronous recovery when last enabled item is removed -> moves back to itemA.
      itemD.remove();
      const recovered = recovery.recoverFromRemoval({
        items: [itemA, itemC],
        removedIndex: 2,
        container: list,
      });
      expect(recovered).toBe(itemA);
      expect(document.activeElement).toBe(itemA);

      stopObserving();
      recovery.destroy();
    });
  });

  describe("createRovingFocus", () => {
    it("maintains a single Tab stop and navigates arrows/Home/End while skipping disabled items", () => {
      const container = document.createElement("div");
      const items = [{ id: "a" }, { id: "b", disabled: true }, { id: "c" }, { id: "d" }];
      const buttons = new Map<string, HTMLButtonElement>();

      const roving = createRovingFocus({
        items,
        orientation: "both",
        loop: true,
      });

      for (const item of items) {
        const btn = document.createElement("button");
        btn.disabled = Boolean(item.disabled);
        container.append(btn);
        buttons.set(item.id, btn);
        roving.registerItem(item.id, btn);
      }
      document.body.append(container);

      // Single Tab stop invariant: only "a" has tabindex="0".
      expect(roving.getItemProps("a").tabIndex).toBe(0);
      expect(roving.getItemProps("b").tabIndex).toBe(-1);
      expect(roving.getItemProps("c").tabIndex).toBe(-1);
      expect(roving.getItemProps("d").tabIndex).toBe(-1);
      expect(buttons.get("a")?.getAttribute("tabindex")).toBe("0");
      expect(buttons.get("c")?.getAttribute("tabindex")).toBe("-1");

      // ArrowDown skips disabled "b" and focuses "c".
      const downEvt = new KeyboardEvent("keydown", { key: "ArrowDown", cancelable: true });
      expect(roving.handleKeyDown(downEvt)).toBe(true);
      expect(downEvt.defaultPrevented).toBe(true);
      expect(roving.getActiveId()).toBe("c");
      expect(document.activeElement).toBe(buttons.get("c"));
      expect(buttons.get("a")?.getAttribute("tabindex")).toBe("-1");
      expect(buttons.get("c")?.getAttribute("tabindex")).toBe("0");

      // ArrowRight moves to "d".
      roving.handleKeyDown(new KeyboardEvent("keydown", { key: "ArrowRight", cancelable: true }));
      expect(roving.getActiveId()).toBe("d");
      expect(document.activeElement).toBe(buttons.get("d"));

      // ArrowDown loops back to "a".
      roving.handleKeyDown(new KeyboardEvent("keydown", { key: "ArrowDown", cancelable: true }));
      expect(roving.getActiveId()).toBe("a");

      // End jumps to last enabled "d"; ArrowLeft moves back to "c"; Home jumps to "a".
      roving.handleKeyDown(new KeyboardEvent("keydown", { key: "End", cancelable: true }));
      expect(roving.getActiveId()).toBe("d");
      roving.handleKeyDown(new KeyboardEvent("keydown", { key: "ArrowLeft", cancelable: true }));
      expect(roving.getActiveId()).toBe("c");
      roving.handleKeyDown(new KeyboardEvent("keydown", { key: "ArrowUp", cancelable: true }));
      expect(roving.getActiveId()).toBe("a");
      roving.handleKeyDown(new KeyboardEvent("keydown", { key: "Home", cancelable: true }));
      expect(roving.getActiveId()).toBe("a");

      roving.destroy();
    });
  });

  describe("createTypeahead", () => {
    it("matches debounced prefixes, cycles repeated letters, skips disabled items, and guards CJK IME", () => {
      vi.useFakeTimers();
      let activeId: string | null = null;
      const matches: string[] = [];

      const typeahead = createTypeahead({
        getItems: () =>
          CITY_OPTIONS.map((o) => ({ id: o.value, label: o.label, disabled: o.disabled })),
        getActiveId: () => activeId,
        timeoutMs: 400,
        onMatch: (item) => {
          activeId = item.id;
          matches.push(item.id);
        },
      });

      // CJK IME isComposing event MUST be ignored completely.
      const imeEvt = dispatchKey(document, "t", { isComposing: true });
      expect(typeahead.handleKeyDown(imeEvt)).toBeNull();
      expect(typeahead.getBuffer()).toBe("");
      expect(matches).toEqual([]);

      // Explicit compositionstart -> compositionend session MUST block keys.
      typeahead.onCompositionStart();
      expect(typeahead.isComposing()).toBe(true);
      expect(typeahead.handleKeyDown(new KeyboardEvent("keydown", { key: "o" }))).toBeNull();
      typeahead.onCompositionEnd();
      expect(typeahead.isComposing()).toBe(false);

      // Prefix typing "tor" jumps Tokyo -> Toronto.
      typeahead.handleKeyDown(new KeyboardEvent("keydown", { key: "t" }));
      expect(activeId).toBe("tokyo");
      typeahead.handleKeyDown(new KeyboardEvent("keydown", { key: "o" }));
      typeahead.handleKeyDown(new KeyboardEvent("keydown", { key: "r" }));
      expect(activeId).toBe("toronto");

      // Debounce expiry resets buffer -> typing "s" skips disabled "Seoul" and matches "Singapore".
      vi.advanceTimersByTime(450);
      expect(typeahead.getBuffer()).toBe("");
      typeahead.handleKeyDown(new KeyboardEvent("keydown", { key: "s" }));
      expect(activeId).toBe("singapore");

      // Repeated single char "t", "t" cycles Tokyo -> Toronto.
      vi.advanceTimersByTime(450);
      typeahead.handleKeyDown(new KeyboardEvent("keydown", { key: "t" }));
      expect(activeId).toBe("tokyo");
      typeahead.handleKeyDown(new KeyboardEvent("keydown", { key: "t" }));
      expect(activeId).toBe("toronto");

      typeahead.destroy();
    });
  });

  describe("createSelection", () => {
    it("supports uncontrolled single/multi selection and controlled external ownership", () => {
      // Uncontrolled single selection
      const singleChanges: (readonly string[])[] = [];
      const single = createSelection({
        mode: "single",
        defaultSelected: ["tokyo"],
        isItemDisabled: (id) => id === "seoul",
        onChange: (next) => singleChanges.push(next),
      });

      expect(single.isControlled()).toBe(false);
      expect(single.getSelected()).toEqual(["tokyo"]);
      expect(single.select("seoul")).toEqual(["tokyo"]); // disabled skipped
      expect(single.select("osaka")).toEqual(["osaka"]);
      expect(single.toggle("osaka")).toEqual([]);
      expect(singleChanges).toEqual([["osaka"], []]);
      single.destroy();

      // Uncontrolled multi selection
      const multi = createSelection({ mode: "multiple", defaultSelected: ["tokyo"] });
      multi.toggle("osaka");
      multi.toggle("toronto");
      expect(multi.getSelected()).toEqual(["tokyo", "osaka", "toronto"]);
      multi.toggle("osaka");
      expect(multi.getSelected()).toEqual(["tokyo", "toronto"]);
      multi.clear();
      expect(multi.getSelected()).toEqual([]);
      multi.destroy();

      // Controlled mode: state remains pinned until owner syncs new controlled value
      const controlledEmits: (readonly string[])[] = [];
      const controlled = createSelection({
        mode: "single",
        selected: ["tokyo"],
        onChange: (next) => controlledEmits.push(next),
      });

      expect(controlled.isControlled()).toBe(true);
      controlled.select("osaka");
      expect(controlledEmits).toEqual([["osaka"]]);
      expect(controlled.getSelected()).toEqual(["tokyo"]); // owner hasn't updated yet
      controlled.syncControlled(["osaka"]);
      expect(controlled.getSelected()).toEqual(["osaka"]);
      controlled.destroy();
    });
  });

  describe("createPopup", () => {
    it("composes createDismissable + createFocusRecovery with ARIA, data-state, and placement metadata", () => {
      const trigger = document.createElement("button");
      const content = document.createElement("div");
      const innerInput = document.createElement("input");
      content.append(innerInput);
      document.body.append(trigger, content);

      const reasons: string[] = [];
      const popup = createPopup({
        id: "demo-popup",
        placement: "top-end",
        sideOffset: 8,
        onOpenChange: (open, reason) => reasons.push(`${open}:${reason}`),
      });
      popup.setTriggerElement(trigger);
      popup.setContentElement(content);

      // Closed state contracts
      expect(popup.getPlacementMeta()).toEqual({
        placement: "top-end",
        side: "top",
        align: "end",
        sideOffset: 8,
      });
      expect(popup.getTriggerProps()["aria-expanded"]).toBe("false");
      expect(popup.getTriggerProps()["aria-controls"]).toBe("demo-popup-content");
      expect(popup.getContentProps()["data-state"]).toBe("closed");
      expect(popup.getContentProps().hidden).toBe(true);

      // Open captures trigger focus and pushes dismissable layer
      trigger.focus();
      popup.open("trigger");
      expect(popup.isOpen()).toBe(true);
      expect(popup.dismissable.isActive()).toBe(true);
      expect(getDismissStackSize()).toBe(1);
      expect(popup.getTriggerProps()["aria-expanded"]).toBe("true");
      expect(popup.getContentProps()["data-state"]).toBe("open");
      expect(popup.getContentProps()["data-side"]).toBe("top");
      expect(popup.getContentProps()["data-align"]).toBe("end");
      expect(popup.getContentProps().hidden).toBe(false);

      // Move focus inside popup, then dismiss with Escape -> closes and restores focus to trigger
      innerInput.focus();
      expect(document.activeElement).toBe(innerInput);
      dispatchKey(document, "Escape");
      expect(popup.isOpen()).toBe(false);
      expect(getDismissStackSize()).toBe(0);
      expect(document.activeElement).toBe(trigger);

      // Reopen and dismiss via outside pointerdown
      const outside = document.createElement("div");
      document.body.append(outside);
      popup.open("trigger");
      expect(popup.isOpen()).toBe(true);
      dispatchPointerDown(outside);
      expect(popup.isOpen()).toBe(false);
      expect(getDismissStackSize()).toBe(0);
      expect(reasons).toEqual([
        "true:trigger",
        "false:escape",
        "true:trigger",
        "false:pointer-outside",
      ]);

      popup.destroy();
    });
  });

  describe("defineTonePrimitive", () => {
    it("compiles a reactive store, composed API, and declarative data-slot/ARIA slot factories", () => {
      const TogglePrimitive = defineTonePrimitive({
        name: "switch",
        options: { defaultPressed: false, label: "Dark mode" },
        state: (opts) => ({ pressed: opts.defaultPressed }),
        api: ({ getState, setState }): { toggle: () => void } => ({
          toggle: () => {
            setState({ pressed: !getState().pressed });
          },
        }),
        slots: {
          root: ({ state, options, api }) => ({
            role: "switch",
            className: "tone-switch",
            "aria-label": options.label,
            "aria-checked": state.pressed ? "true" : "false",
            "data-state": state.pressed ? "checked" : "unchecked",
            onClick: () => api.toggle(),
          }),
        },
      });

      const instance = TogglePrimitive.create({ label: "Reduced motion" });
      const notifications = vi.fn();
      const unsub = instance.subscribe(notifications);

      const before = instance.getSlotProps("root");
      expect(before["data-slot"]).toBe("switch-root");
      expect(before["data-state"]).toBe("unchecked");
      expect(before["aria-checked"]).toBe("false");
      expect(before["aria-label"]).toBe("Reduced motion");

      before.onClick?.(new MouseEvent("click"));
      expect(notifications).toHaveBeenCalledTimes(1);

      const after = instance.getSlotProps("root");
      expect(after["data-state"]).toBe("checked");
      expect(after["aria-checked"]).toBe("true");

      unsub();
      instance.destroy();
      expect(instance.isDestroyed()).toBe(true);
    });
  });
});

describe("Tone UI SDK — Same Composed Primitive Across React 19, Vanilla DOM & Live Agent Bridge", () => {
  let reactContainer: HTMLDivElement;
  let vanillaContainer: HTMLDivElement;
  let reactRoot: Root | null = null;

  beforeEach(() => {
    document.body.innerHTML = "";
    reactContainer = document.createElement("div");
    vanillaContainer = document.createElement("div");
    document.body.append(reactContainer, vanillaContainer);
  });

  afterEach(() => {
    if (reactRoot) {
      act(() => {
        reactRoot?.unmount();
      });
      reactRoot = null;
    }
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("mounts TonePickerPrimitive in React 19 with full keyboard, ARIA, IME safety, search, and selection", () => {
    const onSelectedChange = vi.fn();
    reactRoot = createRoot(reactContainer);

    act(() => {
      reactRoot!.render(
        <ReactPickerHarness
          options={{
            id: "react-city",
            label: "Destination City",
            placeholder: "Select a city...",
            options: CITY_OPTIONS,
            placement: "bottom-start",
            onSelectedChange,
          }}
        />
      );
    });

    const rootEl = reactContainer.querySelector<HTMLElement>('[data-slot="picker-root"]')!;
    const trigger = reactContainer.querySelector<HTMLButtonElement>(
      '[data-slot="picker-trigger"]'
    )!;
    const valueEl = reactContainer.querySelector<HTMLElement>('[data-slot="picker-value"]')!;
    const content = reactContainer.querySelector<HTMLElement>('[data-slot="picker-content"]')!;
    const input = reactContainer.querySelector<HTMLInputElement>('[data-slot="picker-input"]')!;
    const list = reactContainer.querySelector<HTMLElement>('[data-slot="picker-list"]')!;
    const emptyEl = reactContainer.querySelector<HTMLElement>('[data-slot="picker-empty"]')!;

    // Verify Tone semantic classes + closed ARIA contract
    expect(rootEl.className).toContain("tone-picker");
    expect(rootEl.getAttribute("data-state")).toBe("closed");
    expect(trigger.className).toContain("tone-select-trigger");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.getAttribute("aria-controls")).toBe(content.id);
    expect(content.className).toContain("tone-popover-content");
    expect(content.getAttribute("data-tone-glass")).toBe("floating");
    expect(content.getAttribute("data-state")).toBe("closed");
    expect(content.hidden).toBe(true);
    expect(valueEl.textContent).toBe("Select a city...");

    // Click trigger to open
    act(() => {
      trigger.focus();
      trigger.click();
    });

    expect(rootEl.getAttribute("data-state")).toBe("open");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(content.getAttribute("data-state")).toBe("open");
    expect(content.getAttribute("data-placement")).toBe("bottom-start");
    expect(content.hidden).toBe(false);

    // Single Tab stop invariant across options
    const options = Array.from(
      reactContainer.querySelectorAll<HTMLElement>('[data-slot="picker-option"]')
    );
    expect(options).toHaveLength(5);
    const tabStops = options.filter((el) => el.getAttribute("tabindex") === "0");
    expect(tabStops).toHaveLength(1);
    expect(tabStops[0]?.getAttribute("data-value")).toBe("tokyo");

    // ArrowDown on listbox skips disabled "seoul" and focuses "osaka"
    act(() => {
      options[0]!.focus();
      dispatchKey(options[0]!, "ArrowDown");
    });
    const osakaOption = reactContainer.querySelector<HTMLElement>('[data-value="osaka"]')!;
    expect(osakaOption.getAttribute("data-highlighted")).toBe("true");
    expect(osakaOption.getAttribute("tabindex")).toBe("0");
    expect(document.activeElement).toBe(osakaOption);

    // Search input filters options + IME composing Enter does NOT select prematurely
    act(() => {
      input.focus();
      setNativeInputValue(input, "tor");
    });
    const filteredAfterTor = reactContainer.querySelectorAll('[data-slot="picker-option"]');
    expect(filteredAfterTor).toHaveLength(1);
    expect(filteredAfterTor[0]?.getAttribute("data-value")).toBe("toronto");
    expect(emptyEl.hidden).toBe(true);

    // Composing Enter must NOT select or close
    act(() => {
      dispatchKey(input, "Enter", { isComposing: true });
    });
    expect(content.getAttribute("data-state")).toBe("open");
    expect(onSelectedChange).not.toHaveBeenCalled();

    // Non-composing Enter selects "toronto", updates trigger text, closes popup, restores focus
    act(() => {
      dispatchKey(input, "Enter");
    });
    expect(onSelectedChange).toHaveBeenCalledWith(["toronto"]);
    expect(valueEl.textContent).toBe("Toronto");
    expect(content.getAttribute("data-state")).toBe("closed");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(trigger);

    // Reopen and search nonsense -> empty state visible; Escape dismisses and restores focus
    act(() => {
      trigger.click();
    });
    act(() => {
      setNativeInputValue(input, "zzzz-no-match");
    });
    expect(reactContainer.querySelectorAll('[data-slot="picker-option"]')).toHaveLength(0);
    expect(emptyEl.hidden).toBe(false);
    expect(emptyEl.getAttribute("data-state")).toBe("visible");

    act(() => {
      dispatchKey(document, "Escape");
    });
    expect(content.getAttribute("data-state")).toBe("closed");
    expect(document.activeElement).toBe(trigger);
    expect(list.getAttribute("role")).toBe("listbox");

    // Unmounting cleans up dismiss stack cleanly
    act(() => {
      trigger.click();
    });
    expect(getDismissStackSize()).toBe(1);
    act(() => {
      reactRoot!.unmount();
      reactRoot = null;
    });
    expect(getDismissStackSize()).toBe(0);
  });

  it("mounts the EXACT SAME TonePickerPrimitive in Vanilla DOM with full keyboard, pointer, ARIA, and destroy()", () => {
    const onSelectedChange = vi.fn();
    const mounted = mountVanillaPrimitive(TonePickerPrimitive, vanillaContainer, {
      options: {
        id: "vanilla-city",
        label: "Destination City",
        placeholder: "Select a city...",
        options: CITY_OPTIONS,
        selectionMode: "multiple",
        onSelectedChange,
      },
      tree: PICKER_VANILLA_TREE,
    });

    const rootEl = mounted.getElement("root")!;
    const trigger = mounted.getElement("trigger") as HTMLButtonElement;
    const valueEl = mounted.getElement("value")!;
    const content = mounted.getElement("content")!;
    const input = mounted.getElement("input") as HTMLInputElement;
    const list = mounted.getElement("list")!;

    expect(rootEl.getAttribute("data-slot")).toBe("picker-root");
    expect(rootEl.getAttribute("data-selection-mode")).toBe("multiple");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.getAttribute("aria-controls")).toBe(content.id);
    expect(list.getAttribute("aria-multiselectable")).toBe("true");
    expect(content.hidden).toBe(true);

    // Open via ArrowDown on trigger
    trigger.focus();
    dispatchKey(trigger, "ArrowDown");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(content.getAttribute("data-state")).toBe("open");
    expect(content.hidden).toBe(false);

    // Multi-select: click Tokyo and Osaka (keeps popup open in multiple mode)
    const tokyoEl = vanillaContainer.querySelector<HTMLElement>('[data-value="tokyo"]')!;
    const seoulEl = vanillaContainer.querySelector<HTMLElement>('[data-value="seoul"]')!;
    const osakaEl = vanillaContainer.querySelector<HTMLElement>('[data-value="osaka"]')!;

    tokyoEl.click();
    seoulEl.click(); // disabled -> ignored!
    osakaEl.click();

    expect(content.getAttribute("data-state")).toBe("open");
    expect(tokyoEl.getAttribute("aria-selected")).toBe("true");
    expect(tokyoEl.getAttribute("data-state")).toBe("checked");
    expect(seoulEl.getAttribute("aria-selected")).toBe("false");
    expect(osakaEl.getAttribute("aria-selected")).toBe("true");
    expect(valueEl.textContent).toBe("Tokyo, Osaka");
    expect(onSelectedChange).toHaveBeenLastCalledWith(["tokyo", "osaka"]);

    // Typeahead on listbox jumps to Singapore
    tokyoEl.focus();
    dispatchKey(tokyoEl, "s");
    const singaporeEl = vanillaContainer.querySelector<HTMLElement>('[data-value="singapore"]')!;
    expect(singaporeEl.getAttribute("data-highlighted")).toBe("true");
    expect(document.activeElement).toBe(singaporeEl);

    // Active item removal recovery in Vanilla DOM: remove Singapore while focused
    mounted.instance.api.setOptions(CITY_OPTIONS.filter((o) => o.value !== "singapore"));
    expect(vanillaContainer.querySelector('[data-value="singapore"]')).toBeNull();
    const torontoEl = vanillaContainer.querySelector<HTMLElement>('[data-value="toronto"]')!;
    expect(document.activeElement).toBe(torontoEl);

    // Filter in Vanilla DOM input
    input.value = "os";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    expect(mounted.getRepeatedElements("option")).toHaveLength(1);

    // Outside pointerdown closes popup
    const outsideEl = document.createElement("div");
    document.body.append(outsideEl);
    dispatchPointerDown(outsideEl);
    expect(content.getAttribute("data-state")).toBe("closed");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    // Clean destroy removes DOM tree and cleans dismiss stack
    mounted.destroy();
    expect(vanillaContainer.querySelector('[data-slot="picker-root"]')).toBeNull();
    expect(mounted.instance.isDestroyed()).toBe(true);
    expect(getDismissStackSize()).toBe(0);
  });

  it("attaches createToneAgent() directly to live React AND Vanilla DOM instances to snapshot, query, act, and gate approvals", () => {
    const interceptedActions: string[] = [];

    const agent = createToneAgent({
      beforeAct: ({ step, source, risk }) => {
        interceptedActions.push(`${source}:${step.ref}:${step.action}:${risk}`);
        if (source === "agent" && step.action === "clear") {
          return {
            decision: "require_approval",
            reason: "Clearing user selection requires explicit confirmation.",
          };
        }
        if (source === "agent" && step.action === "select" && step.args?.value === "forbidden") {
          return {
            decision: "deny",
            reason: "Blocked by custom agent policy.",
          };
        }
        return "allow";
      },
    });

    // 1. Mount React 19 instance attached to the live agent
    reactRoot = createRoot(reactContainer);
    act(() => {
      reactRoot!.render(
        <ReactPickerHarness
          options={{
            id: "agent-react-picker",
            label: "Primary Region",
            placeholder: "Choose region...",
            options: CITY_OPTIONS,
          }}
          agent={agent}
          agentRef="react-city-picker"
        />
      );
    });

    // 2. Mount Vanilla DOM instance of the EXACT SAME primitive attached to the SAME agent
    const vanillaMounted = mountVanillaPrimitive(TonePickerPrimitive, vanillaContainer, {
      options: {
        id: "agent-vanilla-picker",
        label: "Backup Region",
        placeholder: "Choose backup...",
        options: CITY_OPTIONS,
      },
      tree: PICKER_VANILLA_TREE,
      agent,
      agentRef: "vanilla-city-picker",
    });

    // Snapshot sees BOTH live mounted instances with real DOM telemetry
    const initialSnap = agent.snapshot();
    expect(initialSnap).toHaveLength(2);
    expect(initialSnap.map((n) => `${n.ref}:${n.framework}:${n.dom.connected}`)).toEqual([
      "react-city-picker:react:true",
      "vanilla-city-picker:vanilla:true",
    ]);

    // Query filters live instances & options across frameworks
    const tokyoMatches = agent.query({ optionIncludes: "tok" });
    expect(tokyoMatches).toHaveLength(2);
    expect(tokyoMatches[0]?.matchedOptions?.map((o) => o.value)).toEqual(["tokyo"]);

    const vanillaBackupMatches = agent.query({
      framework: "vanilla",
      labelIncludes: "backup",
    });
    expect(vanillaBackupMatches).toHaveLength(1);
    expect(vanillaBackupMatches[0]?.ref).toBe("vanilla-city-picker");

    // Agent acts on live React mounted component -> mutates REAL rendered React DOM & ARIA!
    act(() => {
      const reactOpenRes = agent.act({
        source: "agent",
        steps: [{ ref: "react-city-picker", action: "open" }],
      });
      expect(reactOpenRes.ok).toBe(true);
    });

    const reactTrigger = reactContainer.querySelector<HTMLElement>('[data-slot="picker-trigger"]')!;
    const reactContent = reactContainer.querySelector<HTMLElement>('[data-slot="picker-content"]')!;
    const reactValue = reactContainer.querySelector<HTMLElement>('[data-slot="picker-value"]')!;
    expect(reactTrigger.getAttribute("aria-expanded")).toBe("true");
    expect(reactContent.getAttribute("data-state")).toBe("open");

    act(() => {
      const reactSelectRes = agent.act({
        source: "agent",
        steps: [{ ref: "react-city-picker", action: "select", args: { value: "tokyo" } }],
      });
      expect(reactSelectRes.ok).toBe(true);
    });

    expect(reactValue.textContent).toBe("Tokyo");
    expect(reactTrigger.getAttribute("aria-expanded")).toBe("false");
    expect(
      reactContainer.querySelector('[data-value="tokyo"]')?.getAttribute("aria-selected")
    ).toBe("true");

    // Agent acts on live Vanilla DOM mounted component -> mutates REAL Vanilla DOM & ARIA!
    const vanillaActRes = agent.act({
      source: "agent",
      steps: [
        { ref: "vanilla-city-picker", action: "open" },
        { ref: "vanilla-city-picker", action: "search", args: { query: "os" } },
        { ref: "vanilla-city-picker", action: "select", args: { value: "osaka" } },
      ],
    });
    expect(vanillaActRes.ok).toBe(true);

    const vanillaInput = vanillaMounted.getElement("input") as HTMLInputElement;
    const vanillaValue = vanillaMounted.getElement("value")!;
    const vanillaTrigger = vanillaMounted.getElement("trigger")!;
    expect(vanillaInput.value).toBe("os");
    expect(vanillaMounted.getRepeatedElements("option")).toHaveLength(1);
    expect(vanillaValue.textContent).toBe("Osaka");
    expect(vanillaTrigger.getAttribute("aria-expanded")).toBe("false");
    expect(
      vanillaContainer.querySelector('[data-value="osaka"]')?.getAttribute("aria-selected")
    ).toBe("true");

    // Intercept hook denies blocked action without mutating DOM
    const deniedRes = agent.act({
      source: "agent",
      steps: [{ ref: "vanilla-city-picker", action: "select", args: { value: "forbidden" } }],
    });
    expect(deniedRes.ok).toBe(false);
    expect(deniedRes.results[0]?.status).toBe("denied");
    expect(vanillaValue.textContent).toBe("Osaka");

    // Intercept hook pauses "clear" behind human approval -> DOM stays untouched until approved!
    const clearRes = agent.act({
      source: "agent",
      steps: [{ ref: "vanilla-city-picker", action: "clear" }],
    });
    expect(clearRes.ok).toBe(false);
    expect(clearRes.results[0]?.status).toBe("awaiting_approval");
    expect(agent.getPendingApprovals()).toHaveLength(1);
    expect(vanillaValue.textContent).toBe("Osaka"); // NOT mutated yet!

    // Approving executes the action on the live Vanilla DOM instance and mutates DOM!
    const approvalId = clearRes.results[0]!.approval!.approvalId;
    const approvedStep = agent.approve(approvalId);
    expect(approvedStep.status).toBe("executed");
    expect(agent.getPendingApprovals()).toHaveLength(0);
    expect(vanillaValue.textContent).toBe("Choose backup...");
    expect(vanillaInput.value).toBe("");
    expect(vanillaMounted.getRepeatedElements("option")).toHaveLength(5);

    // Rejecting a pending approval cancels it cleanly without mutating live DOM
    act(() => {
      const reactClearRes = agent.act({
        source: "agent",
        steps: [{ ref: "react-city-picker", action: "clear" }],
      });
      expect(reactClearRes.results[0]?.status).toBe("awaiting_approval");
      const rejected = agent.reject(reactClearRes.results[0]!.approval!.approvalId);
      expect(rejected?.status).toBe("rejected");
    });
    expect(reactValue.textContent).toBe("Tokyo");

    // Snapshot reflects post-mutation live values from both React and Vanilla
    const finalSnap = agent.snapshot();
    expect(finalSnap.find((n) => n.ref === "react-city-picker")?.value).toBe("tokyo");
    expect(finalSnap.find((n) => n.ref === "vanilla-city-picker")?.value).toBeNull();
    expect(interceptedActions.length).toBeGreaterThanOrEqual(6);
    expect(agent.getAuditLog().some((e) => e.status === "approved")).toBe(true);
    expect(agent.getAuditLog().some((e) => e.status === "rejected")).toBe(true);

    vanillaMounted.destroy();
    expect(agent.getAttachedRefs()).toEqual(["react-city-picker"]);
    expect(getDismissStackSize()).toBe(0);
  });

  it("supports controlled React selection updates and declarative risk-based agent approval gating", () => {
    const onSelectedChange = vi.fn();
    const policyAgent = createToneAgent({
      requireApprovalForRisks: ["confirm", "destructive"],
    });

    reactRoot = createRoot(reactContainer);
    act(() => {
      reactRoot!.render(
        <ReactPickerHarness
          options={{
            id: "controlled-react-picker",
            label: "Controlled City",
            placeholder: "Pick one...",
            options: CITY_OPTIONS,
            selected: ["tokyo"],
            onSelectedChange,
          }}
          agent={policyAgent}
          agentRef="controlled-picker"
        />
      );
    });

    const valueEl = reactContainer.querySelector<HTMLElement>('[data-slot="picker-value"]')!;
    expect(valueEl.textContent).toBe("Tokyo");

    // Clicking Osaka fires onSelectedChange(["osaka"]) while controlled DOM stays "Tokyo" until parent updates
    const trigger = reactContainer.querySelector<HTMLButtonElement>(
      '[data-slot="picker-trigger"]'
    )!;
    act(() => {
      trigger.click();
    });
    const osakaEl = reactContainer.querySelector<HTMLElement>('[data-value="osaka"]')!;
    act(() => {
      osakaEl.click();
    });
    expect(onSelectedChange).toHaveBeenCalledWith(["osaka"]);
    expect(valueEl.textContent).toBe("Tokyo");

    // Parent re-renders with updated controlled `selected` -> DOM syncs immediately
    act(() => {
      reactRoot!.render(
        <ReactPickerHarness
          options={{
            id: "controlled-react-picker",
            label: "Controlled City",
            placeholder: "Pick one...",
            options: CITY_OPTIONS,
            selected: ["osaka"],
            onSelectedChange,
          }}
          agent={policyAgent}
          agentRef="controlled-picker"
        />
      );
    });
    expect(valueEl.textContent).toBe("Osaka");
    expect(policyAgent.snapshot()[0]?.value).toBe("osaka");

    // Declarative risk policy pauses "clear" (risk: "confirm") for source: "agent"
    act(() => {
      const clearAttempt = policyAgent.act({
        source: "agent",
        steps: [{ ref: "controlled-picker", action: "clear" }],
      });
      expect(clearAttempt.ok).toBe(false);
      expect(clearAttempt.results[0]?.status).toBe("awaiting_approval");
    });
    expect(policyAgent.getPendingApprovals()).toHaveLength(1);
    expect(valueEl.textContent).toBe("Osaka");
  });
});
