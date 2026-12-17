// @vitest-environment happy-dom

import { mount } from "@vue/test-utils";
import { act, StrictMode, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import {
  createReactParts,
  useToneAgent,
  useTonePrimitive as useReactTonePrimitive,
} from "../adapters/react.tsx";
import { mountTonePicker, mountVanillaPrimitive } from "../adapters/vanilla.ts";
import { createVueParts, useTonePrimitive as useVueTonePrimitive } from "../adapters/vue.ts";
import {
  createToneAgent,
  type ToneAgent,
  type WebMCPModelContext,
  type WebMCPToolDefinition,
} from "../agent.ts";
import {
  createApprovalGate,
  createControllableState,
  createDisclosure,
  createDismissable,
  createFocusRecovery,
  createFocusTrap,
  createGridFocus,
  createPopup,
  createReorder,
  createRovingFocus,
  createSelection,
  createShortcut,
  createToastQueue,
  createTypeahead,
  formatShortcut,
  getDismissStackSize,
  getFocusTrapStackSize,
} from "../behaviors/index.ts";
import { defineTonePrimitive } from "../primitive.ts";
import {
  DIALOG_REACT_TAGS,
  DIALOG_VANILLA_TREE,
  PICKER_REACT_TAGS,
  PICKER_VUE_TAGS,
  TABS_REACT_TAGS,
  TABS_VANILLA_TREE,
  TABS_VUE_TAGS,
  ToneDialogPrimitive,
  TonePickerPrimitive,
  ToneTabsPrimitive,
  type TonePickerOption,
  type TonePickerOptions,
  type ToneTabItem,
} from "../primitives/index.ts";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

const CITY_OPTIONS: readonly TonePickerOption[] = [
  { value: "tokyo", label: "Tokyo", keywords: ["jp", "japan"] },
  { value: "seoul", label: "Seoul", disabled: true, keywords: ["kr", "korea"] },
  { value: "osaka", label: "Osaka", keywords: ["jp", "kansai"] },
  { value: "toronto", label: "Toronto", keywords: ["ca", "canada"] },
  { value: "singapore", label: "Singapore", keywords: ["sg"] },
];

const DEMO_TABS: readonly ToneTabItem[] = [
  { value: "overview", label: "Overview", content: "Overview panel body" },
  { value: "locked", label: "Locked", content: "Locked content", disabled: true },
  { value: "tokens", label: "Tokens", content: "Design tokens panel body" },
  { value: "agent", label: "Agent", content: "WebMCP runtime panel body" },
];

const ReactPicker = createReactParts(TonePickerPrimitive, PICKER_REACT_TAGS);
const VuePicker = createVueParts(TonePickerPrimitive, PICKER_VUE_TAGS);
const ReactDialog = createReactParts(ToneDialogPrimitive, DIALOG_REACT_TAGS);
const ReactTabs = createReactParts(ToneTabsPrimitive, TABS_REACT_TAGS);
const VueTabs = createVueParts(ToneTabsPrimitive, TABS_VUE_TAGS);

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

const VuePickerList = defineComponent({
  name: "VuePickerListHarness",
  setup() {
    const { state } = VuePicker.usePrimitive();
    return () =>
      h(VuePicker.List, null, {
        default: () =>
          state.value.filteredOptions.map((opt) =>
            h(VuePicker.Option, { key: opt.value, slotParams: { value: opt.value } })
          ),
      });
  },
});

function createVuePickerHarness(props: {
  options: Partial<TonePickerOptions> & { id?: string };
  agent?: ToneAgent;
  agentRef?: string;
  agentLabel?: string;
}) {
  return defineComponent({
    name: "VuePickerHarness",
    setup() {
      return () =>
        h(
          VuePicker.Root,
          {
            options: props.options,
            agent: props.agent,
            agentRef: props.agentRef,
            agentLabel: props.agentLabel,
          },
          {
            default: () => [
              h(VuePicker.Trigger, null, { default: () => h(VuePicker.Value) }),
              h(VuePicker.Clear),
              h(VuePicker.Content, null, {
                default: () => [h(VuePicker.Input), h(VuePickerList), h(VuePicker.Empty)],
              }),
            ],
          }
        );
    },
  });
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

function dispatchPointerEvent(
  target: EventTarget,
  type: "pointerdown" | "pointermove" | "pointerup",
  coords: { clientX?: number; clientY?: number; button?: number } = {}
): Event {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, "clientX", { value: coords.clientX ?? 0, configurable: true });
  Object.defineProperty(event, "clientY", { value: coords.clientY ?? 0, configurable: true });
  Object.defineProperty(event, "button", { value: coords.button ?? 0, configurable: true });
  target.dispatchEvent(event);
  return event;
}

function makeDomRect(x: number, y: number, width: number, height: number): DOMRect {
  return {
    x,
    y,
    left: x,
    top: y,
    right: x + width,
    bottom: y + height,
    width,
    height,
    toJSON: () => ({ x, y, width, height }),
  };
}

function setNativeInputValue(input: HTMLInputElement, value: string): void {
  const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  descriptor?.set?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

function createMockWebMCPContext(): {
  context: WebMCPModelContext;
  tools: Map<string, WebMCPToolDefinition>;
  registeredNames: string[];
  unregisteredNames: string[];
} {
  const tools = new Map<string, WebMCPToolDefinition>();
  const registeredNames: string[] = [];
  const unregisteredNames: string[] = [];

  const context: WebMCPModelContext = {
    registerTool(tool) {
      tools.set(tool.name, tool);
      registeredNames.push(tool.name);
    },
    unregisterTool(name) {
      tools.delete(name);
      unregisteredNames.push(name);
    },
  };

  return { context, tools, registeredNames, unregisteredNames };
}

describe("@tone-ui/sdk — 14 Atomic Headless Behaviors", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("1. createDismissable: stack-ordered LIFO Escape, IME guard, and pointerdown outside", () => {
    const events: string[] = [];
    const layerAEl = document.createElement("div");
    const layerBEl = document.createElement("div");
    const outside = document.createElement("div");
    document.body.append(layerAEl, layerBEl, outside);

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

    // IME composing Escape must not dismiss.
    dispatchKey(document, "Escape", { isComposing: true });
    dispatchKey(document, "Escape", { keyCode: 229 });
    expect(events).toEqual([]);

    // Inside pointerdown on topmost layer must not dismiss.
    dispatchPointerEvent(layerBEl, "pointerdown");
    expect(events).toEqual([]);

    // LIFO Escape dismisses B first, then pointerdown outside dismisses A.
    dispatchKey(document, "Escape");
    expect(events).toEqual(["B:escape"]);
    expect(getDismissStackSize()).toBe(1);

    dispatchPointerEvent(outside, "pointerdown");
    expect(events).toEqual(["B:escape", "A:pointer-outside"]);
    expect(getDismissStackSize()).toBe(0);

    layerA.destroy();
    layerB.destroy();
  });

  it("2. createFocusRecovery: captures/restores activeElement and recovers on item deletion", async () => {
    const trigger = document.createElement("button");
    const modalBtn = document.createElement("button");
    const fallback = document.createElement("button");
    document.body.append(trigger, modalBtn, fallback);

    const recovery = createFocusRecovery({ fallbackElement: fallback });
    trigger.focus();
    recovery.capture();
    modalBtn.focus();

    expect(recovery.restore()).toBe(trigger);
    expect(document.activeElement).toBe(trigger);

    // Trigger removed before restore -> falls back safely.
    trigger.focus();
    recovery.capture();
    trigger.remove();
    expect(recovery.restore()).toBe(fallback);
    expect(document.activeElement).toBe(fallback);

    // Container MutationObserver recovers focus skipping disabled sibling.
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

    const stop = recovery.observeContainer(list, { itemSelector: '[role="option"]' });
    itemB.focus();
    itemB.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    itemB.remove();
    await Promise.resolve();
    expect(document.activeElement).toBe(itemD);

    stop();
    recovery.destroy();
  });

  it("3. createFocusTrap: cycles Tab/Shift+Tab inside modal container skipping hidden and disabled", () => {
    const outside = document.createElement("button");
    const modal = document.createElement("div");
    const first = document.createElement("button");
    const disabledBtn = document.createElement("button");
    disabledBtn.disabled = true;
    const hiddenBtn = document.createElement("button");
    hiddenBtn.hidden = true;
    const invisibleBtn = document.createElement("button");
    invisibleBtn.style.display = "none";
    const negTab = document.createElement("button");
    negTab.tabIndex = -1;
    const middle = document.createElement("input");
    const last = document.createElement("button");

    modal.append(first, disabledBtn, hiddenBtn, invisibleBtn, negTab, middle, last);
    document.body.append(outside, modal);

    const trap = createFocusTrap({ container: modal });
    trap.activate();

    expect(trap.getFocusableElements()).toEqual([first, middle, last]);
    expect(document.activeElement).toBe(first);

    // Tab cycles forward: first -> middle -> last -> first
    dispatchKey(document, "Tab");
    expect(document.activeElement).toBe(middle);
    dispatchKey(document, "Tab");
    expect(document.activeElement).toBe(last);
    dispatchKey(document, "Tab");
    expect(document.activeElement).toBe(first);

    // Shift+Tab cycles backward: first -> last -> middle
    dispatchKey(document, "Tab", { shiftKey: true });
    expect(document.activeElement).toBe(last);
    dispatchKey(document, "Tab", { shiftKey: true });
    expect(document.activeElement).toBe(middle);

    // Stray focus outside modal is immediately contained back inside.
    outside.focus();
    outside.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    expect(modal.contains(document.activeElement)).toBe(true);

    trap.deactivate();
    trap.destroy();
  });

  it("4. createRovingFocus: maintains single Tab stop (0/-1), Arrow/Home/End, and skips disabled", () => {
    const container = document.createElement("div");
    const btnA = document.createElement("button");
    const btnB = document.createElement("button");
    btnB.disabled = true;
    const btnC = document.createElement("button");
    const btnD = document.createElement("button");
    container.append(btnA, btnB, btnC, btnD);
    document.body.append(container);

    const roving = createRovingFocus({
      orientation: "horizontal",
      loop: true,
      items: [{ id: "a" }, { id: "b", disabled: true }, { id: "c" }, { id: "d" }],
    });
    roving.registerItem("a", btnA);
    roving.registerItem("b", btnB);
    roving.registerItem("c", btnC);
    roving.registerItem("d", btnD);

    expect(btnA.tabIndex).toBe(0);
    expect(btnC.tabIndex).toBe(-1);
    expect(btnD.tabIndex).toBe(-1);

    // Horizontal mode ignores ArrowDown, handles ArrowRight (skipping disabled b)
    expect(roving.handleKeyDown(new KeyboardEvent("keydown", { key: "ArrowDown" }))).toBe(false);
    expect(roving.handleKeyDown(new KeyboardEvent("keydown", { key: "ArrowRight" }))).toBe(true);
    expect(roving.getActiveId()).toBe("c");
    expect(document.activeElement).toBe(btnC);
    expect(btnA.tabIndex).toBe(-1);
    expect(btnC.tabIndex).toBe(0);

    // End -> d, ArrowRight loops -> a, Home -> a
    roving.handleKeyDown(new KeyboardEvent("keydown", { key: "End" }));
    expect(roving.getActiveId()).toBe("d");
    roving.handleKeyDown(new KeyboardEvent("keydown", { key: "ArrowRight" }));
    expect(roving.getActiveId()).toBe("a");
    roving.handleKeyDown(new KeyboardEvent("keydown", { key: "ArrowLeft" }));
    expect(roving.getActiveId()).toBe("d");
    roving.handleKeyDown(new KeyboardEvent("keydown", { key: "Home" }));
    expect(roving.getActiveId()).toBe("a");

    roving.destroy();
  });

  it("5. createGridFocus: 2D row/col arrow navigation, Home/End, Ctrl+Home/End, and disabled skipping", () => {
    const cells: HTMLButtonElement[][] = [];
    const gridEl = document.createElement("div");
    for (let r = 0; r < 3; r += 1) {
      const rowCells: HTMLButtonElement[] = [];
      for (let c = 0; c < 3; c += 1) {
        const cell = document.createElement("button");
        gridEl.append(cell);
        rowCells.push(cell);
      }
      cells.push(rowCells);
    }
    document.body.append(gridEl);

    const grid = createGridFocus({
      rows: 3,
      cols: 3,
      isCellDisabled: ({ row, col }) => row === 0 && col === 1,
    });
    for (let r = 0; r < 3; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        grid.registerCell(r, c, cells[r]![c]!);
      }
    }

    expect(grid.getActiveCoord()).toEqual({ row: 0, col: 0 });
    expect(cells[0]![0]!.tabIndex).toBe(0);

    // ArrowRight skips disabled (0,1) -> lands on (0,2)
    grid.handleKeyDown(new KeyboardEvent("keydown", { key: "ArrowRight" }));
    expect(grid.getActiveCoord()).toEqual({ row: 0, col: 2 });
    expect(document.activeElement).toBe(cells[0]![2]);

    // ArrowDown -> (1,2), Home -> (1,0), End -> (1,2)
    grid.handleKeyDown(new KeyboardEvent("keydown", { key: "ArrowDown" }));
    expect(grid.getActiveCoord()).toEqual({ row: 1, col: 2 });
    grid.handleKeyDown(new KeyboardEvent("keydown", { key: "Home" }));
    expect(grid.getActiveCoord()).toEqual({ row: 1, col: 0 });
    grid.handleKeyDown(new KeyboardEvent("keydown", { key: "End" }));
    expect(grid.getActiveCoord()).toEqual({ row: 1, col: 2 });

    // Ctrl+End -> (2,2), Ctrl+Home -> (0,0)
    grid.handleKeyDown(new KeyboardEvent("keydown", { key: "End", ctrlKey: true }));
    expect(grid.getActiveCoord()).toEqual({ row: 2, col: 2 });
    grid.handleKeyDown(new KeyboardEvent("keydown", { key: "Home", ctrlKey: true }));
    expect(grid.getActiveCoord()).toEqual({ row: 0, col: 0 });

    // Calendar horizontal wrap mode
    const cal = createGridFocus({ rows: 2, cols: 3, wrapRowOnHorizontalEdge: true });
    cal.setActiveCoord({ row: 0, col: 2 });
    cal.move("right");
    expect(cal.getActiveCoord()).toEqual({ row: 1, col: 0 });

    grid.destroy();
    cal.destroy();
  });

  it("6. createTypeahead: debounced prefix search + CJK IME isComposing & keyCode 229 guard", () => {
    vi.useFakeTimers();
    const matched: string[] = [];
    let activeId: string | null = "tokyo";

    const typeahead = createTypeahead({
      timeoutMs: 300,
      getItems: () =>
        CITY_OPTIONS.map((opt) => ({ id: opt.value, label: opt.label, disabled: opt.disabled })),
      getActiveId: () => activeId,
      onMatch: (item) => {
        activeId = item.id;
        matched.push(item.id);
      },
    });

    // IME composing events must be ignored completely.
    expect(typeahead.handleKeyDown({ key: "o", isComposing: true })).toBeNull();
    expect(typeahead.handleKeyDown({ key: "o", keyCode: 229 })).toBeNull();
    expect(typeahead.handleKeyDown({ key: "Process" })).toBeNull();
    typeahead.onCompositionStart();
    expect(typeahead.handleKeyDown({ key: "t" })).toBeNull();
    typeahead.onCompositionEnd();
    expect(matched).toEqual([]);

    // Prefix matching "to" -> Toronto (cycling past active Tokyo -> Toronto, then staying on Toronto).
    typeahead.handleKeyDown({ key: "t" });
    expect(activeId).toBe("toronto");
    typeahead.handleKeyDown({ key: "o" });
    expect(activeId).toBe("toronto");

    // Buffer clears after debounce timeout; typing "s" skips disabled Seoul -> Singapore.
    vi.advanceTimersByTime(350);
    expect(typeahead.getBuffer()).toBe("");
    typeahead.handleKeyDown({ key: "s" });
    expect(activeId).toBe("singapore");

    typeahead.destroy();
  });

  it("7. createSelection: single & multi controlled/uncontrolled + Shift-range + selectAll/clear", () => {
    const changes: Array<{ selected: readonly string[]; action: string }> = [];
    const multi = createSelection({
      mode: "multiple",
      items: ["a", "b", "c", "d", "e"],
      isItemDisabled: (id) => id === "c",
      onChange: (selected, meta) => {
        changes.push({ selected: [...selected], action: meta.action });
      },
    });

    multi.select("a");
    expect(multi.getSelected()).toEqual(["a"]);
    expect(multi.getAnchorId()).toBe("a");

    // Shift-range from anchor "a" to "d" skips disabled "c"
    multi.selectRange("d");
    expect(multi.getSelected()).toEqual(["a", "b", "d"]);
    expect(changes[changes.length - 1]?.action).toBe("range");

    // selectAll selects all enabled items
    multi.selectAll();
    expect(multi.getSelected()).toEqual(["a", "b", "d", "e"]);

    // clear empties selection
    multi.clear();
    expect(multi.getSelected()).toEqual([]);

    // Controlled single selection does not mutate internally until synced
    let controlledVal: readonly string[] = ["a"];
    const onControlled = vi.fn((next: readonly string[]) => {
      controlledVal = next;
    });
    const controlled = createSelection({
      mode: "single",
      getControlledSelected: () => controlledVal,
      onChange: (next) => onControlled(next),
    });
    controlled.select("b");
    expect(onControlled).toHaveBeenCalledWith(["b"]);
    expect(controlled.getValue()).toBe("b");

    multi.destroy();
    controlled.destroy();
  });

  it("8. createPopup: composes dismissable + focusRecovery + viewport collision flip/shift positioning", () => {
    const trigger = document.createElement("button");
    const content = document.createElement("div");
    document.body.append(trigger, content);

    // Place trigger near bottom-right of a 500x400 viewport so bottom-start overflows both bottom and right!
    vi.spyOn(trigger, "getBoundingClientRect").mockReturnValue(makeDomRect(420, 350, 60, 32));
    vi.spyOn(content, "getBoundingClientRect").mockReturnValue(makeDomRect(0, 0, 200, 120));

    const popup = createPopup({
      id: "pos-popup",
      placement: "bottom-start",
      sideOffset: 8,
      collisionPadding: 10,
      getViewport: () => ({ width: 500, height: 400 }),
    });
    popup.setTriggerElement(trigger);
    popup.setContentElement(content);

    trigger.focus();
    popup.open("trigger");

    const pos = popup.getPosition();
    // Bottom overflows (350 + 32 + 8 + 120 = 510 > 390) -> flips to "top" (350 - 120 - 8 = 222)!
    expect(pos.flipped).toBe(true);
    expect(pos.side).toBe("top");
    expect(pos.placement).toBe("top-start");
    expect(pos.y).toBe(222);

    // Right overflows (420 + 200 = 620 > 490) -> shifts x to 500 - 200 - 10 = 290!
    expect(pos.shifted).toBe(true);
    expect(pos.x).toBe(290);
    expect(content.getAttribute("data-flipped")).toBe("true");
    expect(content.getAttribute("data-shifted")).toBe("true");
    expect(content.style.left).toBe("290px");
    expect(content.style.top).toBe("222px");

    // ARIA contract & Escape dismissal + focus recovery
    expect(popup.getTriggerProps()["aria-expanded"]).toBe("true");
    expect(popup.getTriggerProps()["aria-controls"]).toBe("pos-popup-content");
    expect(popup.getContentProps()["data-state"]).toBe("open");

    dispatchKey(document, "Escape");
    expect(popup.isOpen()).toBe(false);
    expect(document.activeElement).toBe(trigger);

    popup.destroy();
  });

  it("9. createControllableState: handles uncontrolled and controlled state cleanly", () => {
    const onUncontrolled = vi.fn();
    const uncontrolled = createControllableState({
      defaultValue: "light",
      onChange: onUncontrolled,
    });
    expect(uncontrolled.isControlled()).toBe(false);
    expect(uncontrolled.get()).toBe("light");
    uncontrolled.set((prev) => (prev === "light" ? "dark" : "light"));
    expect(uncontrolled.get()).toBe("dark");
    expect(onUncontrolled).toHaveBeenCalledWith("dark", "light");

    const onControlled = vi.fn();
    const controlled = createControllableState({
      value: 1,
      defaultValue: 0,
      onChange: onControlled,
    });
    expect(controlled.isControlled()).toBe(true);
    controlled.set(2);
    expect(onControlled).toHaveBeenCalledWith(2, 1);
    // Does not mutate locally until synced
    expect(controlled.get()).toBe(1);
    controlled.syncControlled(2);
    expect(controlled.get()).toBe(2);

    uncontrolled.destroy();
    controlled.destroy();
  });

  it("10. createShortcut: Mod+K, /, Escape ignoring editable inputs & IME composing", () => {
    const fired: string[] = [];
    const input = document.createElement("input");
    const button = document.createElement("button");
    document.body.append(input, button);

    const shortcut = createShortcut({
      platform: "mac",
      bindings: [
        { combo: "Mod+K", handler: () => fired.push("cmd-k"), allowInEditable: true },
        { combo: "/", handler: () => fired.push("slash") },
        { combo: "Escape", handler: () => fired.push("esc"), allowInEditable: true },
      ],
    });

    expect(formatShortcut("Mod+K", "mac")).toBe("⌘K");
    expect(formatShortcut("Mod+K", "other")).toBe("Ctrl+K");

    // Plain "/" on button fires; "/" inside input is ignored
    dispatchKey(button, "/");
    dispatchKey(input, "/");
    expect(fired).toEqual(["slash"]);

    // Mod+K requires Meta on mac (Ctrl+K does not match), works even inside input due to allowInEditable
    dispatchKey(button, "k", { ctrlKey: true });
    dispatchKey(input, "k", { metaKey: true });
    expect(fired).toEqual(["slash", "cmd-k"]);

    // IME composing ignores even Escape
    dispatchKey(input, "Escape", { isComposing: true });
    expect(fired).toEqual(["slash", "cmd-k"]);

    dispatchKey(input, "Escape");
    expect(fired).toEqual(["slash", "cmd-k", "esc"]);

    // Disable suppresses all shortcuts
    shortcut.disable();
    dispatchKey(button, "/");
    expect(fired).toEqual(["slash", "cmd-k", "esc"]);

    shortcut.destroy();
  });

  it("11. createReorder: keyboard Alt+Arrow + pointer drag-and-drop with ARIA live status", () => {
    const reorderEvents: string[] = [];
    const list = document.createElement("ul");
    const elA = document.createElement("li");
    const elB = document.createElement("li");
    const elC = document.createElement("li");
    list.append(elA, elB, elC);
    document.body.append(list);

    vi.spyOn(elA, "getBoundingClientRect").mockReturnValue(makeDomRect(0, 0, 200, 40));
    vi.spyOn(elB, "getBoundingClientRect").mockReturnValue(makeDomRect(0, 40, 200, 40));
    vi.spyOn(elC, "getBoundingClientRect").mockReturnValue(makeDomRect(0, 80, 200, 40));

    const reorder = createReorder({
      items: [
        { id: "a", label: "Alpha" },
        { id: "b", label: "Beta" },
        { id: "c", label: "Gamma" },
      ],
      onReorder: (items, meta) => {
        reorderEvents.push(`${meta.method}:${items.map((i) => i.id).join(",")}`);
      },
    });
    reorder.registerItem("a", elA);
    reorder.registerItem("b", elB);
    reorder.registerItem("c", elC);

    // Keyboard Alt+ArrowUp moves Beta from index 1 -> 0
    const handled = reorder.handleKeyDown(
      "b",
      new KeyboardEvent("keydown", { key: "ArrowUp", altKey: true })
    );
    expect(handled).toBe(true);
    expect(reorder.getItems().map((i) => i.id)).toEqual(["b", "a", "c"]);
    expect(reorder.getLiveRegionProps().role).toBe("status");
    expect(reorder.getLiveAnnouncement()).toContain("Moved Beta to position 1 of 3");

    // Pointer DnD drags "b" (index 0) down past "c" midpoint (y=105) -> index 2
    const downEvt = dispatchPointerEvent(elB, "pointerdown", { clientY: 10 }) as PointerEvent;
    reorder.startPointerDrag("b", downEvt);
    expect(reorder.getDraggingId()).toBe("b");
    expect(reorder.getItemProps("b")["data-dragging"]).toBe("true");

    dispatchPointerEvent(document, "pointermove", { clientY: 105 });
    expect(reorder.getOverIndex()).toBe(2);
    dispatchPointerEvent(document, "pointerup", { clientY: 105 });

    expect(reorder.getDraggingId()).toBeNull();
    expect(reorder.getItems().map((i) => i.id)).toEqual(["a", "c", "b"]);
    expect(reorderEvents).toEqual(["keyboard:b,a,c", "pointer:a,c,b"]);

    // Escape cancels an active pointer drag without mutating order
    reorder.startPointerDrag("a", downEvt);
    dispatchKey(document, "Escape");
    expect(reorder.getDraggingId()).toBeNull();
    expect(reorder.getItems().map((i) => i.id)).toEqual(["a", "c", "b"]);

    reorder.destroy();
  });

  it("12. createDisclosure: expand/collapse with aria-expanded, aria-controls, and data-state", () => {
    const onOpenChange = vi.fn();
    const disclosure = createDisclosure({ id: "faq-1", onOpenChange });

    expect(disclosure.isOpen()).toBe(false);
    expect(disclosure.getTriggerProps()["aria-expanded"]).toBe("false");
    expect(disclosure.getTriggerProps()["aria-controls"]).toBe("faq-1-content");
    expect(disclosure.getContentProps().hidden).toBe(true);
    expect(disclosure.getContentProps()["data-state"]).toBe("closed");

    disclosure.getTriggerProps().onClick();
    expect(disclosure.isOpen()).toBe(true);
    expect(disclosure.getTriggerProps()["aria-expanded"]).toBe("true");
    expect(disclosure.getContentProps().hidden).toBe(false);
    expect(disclosure.getContentProps()["data-state"]).toBe("open");
    expect(onOpenChange).toHaveBeenCalledWith(true);

    // Disabled blocks toggling
    disclosure.setDisabled(true);
    disclosure.toggle();
    expect(disclosure.isOpen()).toBe(true);

    disclosure.destroy();
  });

  it("13. createToastQueue: bounded visibility, pause/resume remaining time, overflow promotion, and Undo", () => {
    vi.useFakeTimers();
    const undoFn = vi.fn();
    const dismissed: string[] = [];

    const queue = createToastQueue({ maxVisible: 2, defaultDurationMs: 1000 });
    const t1 = queue.add({
      id: "t1",
      title: "Archived note",
      durationMs: 1000,
      undo: { label: "Undo", onUndo: undoFn },
      onDismiss: (reason) => dismissed.push(`t1:${reason}`),
    });
    const t2 = queue.add({
      id: "t2",
      title: "Synced tokens",
      durationMs: 1000,
      onDismiss: (reason) => dismissed.push(`t2:${reason}`),
    });
    const t3 = queue.add({
      id: "t3",
      title: "Queued toast",
      durationMs: 1000,
      onDismiss: (reason) => dismissed.push(`t3:${reason}`),
    });

    expect(queue.getVisible().map((t) => t.id)).toEqual(["t1", "t2"]);
    expect(queue.getQueued().map((t) => t.id)).toEqual(["t3"]);

    // Advance 600ms, then pause t2 -> 400ms remaining
    vi.advanceTimersByTime(600);
    queue.pause(t2.id);
    expect(queue.isPaused(t2.id)).toBe(true);
    expect(queue.getRemainingMs(t2.id)).toBe(400);

    // Trigger Undo on t1 -> invokes undoFn, dismisses t1 with "undo", promotes t3!
    expect(queue.triggerUndo(t1.id)).toBe(true);
    expect(undoFn).toHaveBeenCalledTimes(1);
    expect(dismissed).toContain("t1:undo");
    expect(queue.getVisible().map((t) => t.id)).toEqual(["t2", "t3"]);

    // Advance 800ms while t2 is paused -> t2 stays alive!
    vi.advanceTimersByTime(800);
    expect(queue.getVisible().some((t) => t.id === t2.id)).toBe(true);

    // Resume t2 -> expires after its exact 400ms remaining!
    queue.resume(t2.id);
    vi.advanceTimersByTime(399);
    expect(queue.getVisible().some((t) => t.id === t2.id)).toBe(true);
    vi.advanceTimersByTime(2);
    expect(queue.getVisible().some((t) => t.id === t2.id)).toBe(false);
    expect(dismissed).toContain("t2:timeout");

    // t3 finishes too
    vi.advanceTimersByTime(500);
    expect(queue.getVisible()).toHaveLength(0);
    expect(t3.id).toBe("t3");

    // Resuming an auto-dismissable toast paused at remainingMs === 0 dismisses immediately,
    // while a persistent toast (durationMs: 0) remains visible after pause/resume.
    const tZero = queue.add({
      id: "t-zero",
      title: "Edge expiry",
      durationMs: 100,
      onDismiss: (reason) => dismissed.push(`t-zero:${reason}`),
    });
    const tPersist = queue.add({
      id: "t-persist",
      title: "Sticky error",
      durationMs: 0,
    });
    vi.setSystemTime(Date.now() + 100);
    queue.pause(tZero.id);
    expect(queue.getRemainingMs(tZero.id)).toBe(0);
    queue.resume(tZero.id);
    expect(dismissed).toContain("t-zero:timeout");
    expect(queue.getVisible().map((t) => t.id)).toEqual([tPersist.id]);

    queue.pause(tPersist.id);
    queue.resume(tPersist.id);
    expect(queue.getVisible().map((t) => t.id)).toEqual([tPersist.id]);

    queue.destroy();
  });

  it("14. createApprovalGate: Tone AI-Native pending -> approved | rejected state machine", async () => {
    const resolvedLog: string[] = [];
    const gate = createApprovalGate({
      onResolve: (rec) => resolvedLog.push(`${rec.id}:${rec.status}`),
    });

    const req1 = gate.request({
      id: "apr-1",
      title: "Delete staging database",
      action: "drop_staging_db",
      risk: "destructive",
      payload: { env: "staging" },
    });
    const req2 = gate.request({
      id: "apr-2",
      title: "Rotate API key",
      action: "rotate_key",
      risk: "confirm",
    });

    expect(gate.getPending()).toHaveLength(2);
    expect(gate.getStatus("apr-1")).toBe("pending");

    const wait1 = req1.wait();
    const wait2 = req2.wait();

    gate.approve("apr-1", { resolvedBy: "alice", note: "Verified backup" });
    gate.reject("apr-2", { resolvedBy: "alice", note: "Not during peak hours" });

    const [res1, res2] = await Promise.all([wait1, wait2]);
    expect(res1.status).toBe("approved");
    expect(res1.resolvedBy).toBe("alice");
    expect(res1.note).toBe("Verified backup");
    expect(res2.status).toBe("rejected");
    expect(res2.note).toBe("Not during peak hours");
    expect(gate.getPending()).toHaveLength(0);
    expect(gate.getResolved()).toHaveLength(2);
    expect(resolvedLog).toEqual(["apr-1:approved", "apr-2:rejected"]);

    // Already-resolved record cannot be resolved a second time.
    expect(gate.approve("apr-1")).toBeNull();

    gate.destroy();
  });
});

describe("@tone-ui/sdk — 3 Composed Primitives + React/Vue/Vanilla Adapters + Live Agent/WebMCP", () => {
  let reactContainer: HTMLDivElement;
  let vueContainer: HTMLDivElement;
  let vanillaContainer: HTMLDivElement;
  let reactRoot: Root | null = null;

  beforeEach(() => {
    document.body.innerHTML = "";
    reactContainer = document.createElement("div");
    vueContainer = document.createElement("div");
    vanillaContainer = document.createElement("div");
    document.body.append(reactContainer, vueContainer, vanillaContainer);
  });

  afterEach(() => {
    if (reactRoot) {
      act(() => {
        reactRoot?.unmount();
      });
      reactRoot = null;
    }
    document.body.innerHTML = "";
  });

  it("renders the EXACT SAME TonePickerPrimitive across React 19, Vue 3 (@vue/test-utils), and Vanilla DOM", async () => {
    // 1. React 19 adapter (`createReactParts`)
    reactRoot = createRoot(reactContainer);
    act(() => {
      reactRoot!.render(
        <ReactPickerHarness
          options={{
            id: "shared-react-picker",
            label: "Destination",
            placeholder: "Pick city...",
            options: CITY_OPTIONS,
          }}
        />
      );
    });

    // 2. Vue 3 adapter (`createVueParts`) mounted with real @vue/test-utils
    const vueWrapper = mount(
      createVuePickerHarness({
        options: {
          id: "shared-vue-picker",
          label: "Destination",
          placeholder: "Pick city...",
          options: CITY_OPTIONS,
        },
      }),
      { attachTo: vueContainer }
    );

    // 3. Vanilla DOM adapter (`mountTonePicker`)
    const vanillaMounted = mountTonePicker(vanillaContainer, {
      id: "shared-vanilla-picker",
      label: "Destination",
      placeholder: "Pick city...",
      options: CITY_OPTIONS,
    });

    // Assert identical DOM slot & ARIA contract across all 3 frameworks before interaction!
    for (const host of [reactContainer, vueWrapper.element as HTMLElement, vanillaContainer]) {
      const trigger = host.querySelector<HTMLButtonElement>('[data-slot="picker-trigger"]')!;
      const content = host.querySelector<HTMLElement>('[data-slot="picker-content"]')!;
      const value = host.querySelector<HTMLElement>('[data-slot="picker-value"]')!;
      expect(trigger.getAttribute("role")).toBe("combobox");
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
      expect(content.getAttribute("data-state")).toBe("closed");
      expect(value.textContent).toBe("Pick city...");
    }

    // Interact with React 19 picker: open -> filter "os" -> select Osaka
    const reactTrigger = reactContainer.querySelector<HTMLButtonElement>(
      '[data-slot="picker-trigger"]'
    )!;
    const reactInput = reactContainer.querySelector<HTMLInputElement>(
      '[data-slot="picker-input"]'
    )!;
    act(() => {
      reactTrigger.click();
    });
    expect(reactTrigger.getAttribute("aria-expanded")).toBe("true");
    act(() => {
      setNativeInputValue(reactInput, "os");
    });
    expect(reactContainer.querySelectorAll('[data-slot="picker-option"]')).toHaveLength(1);
    act(() => {
      reactContainer.querySelector<HTMLElement>('[data-value="osaka"]')!.click();
    });
    expect(reactContainer.querySelector('[data-slot="picker-value"]')?.textContent).toBe("Osaka");
    expect(reactTrigger.getAttribute("aria-expanded")).toBe("false");

    // Interact with Vue 3 picker via real DOM events & @vue/test-utils: open -> filter "tok" -> select Tokyo
    const vueTrigger = vueWrapper.find('[data-slot="picker-trigger"]');
    await vueTrigger.trigger("click");
    expect(vueTrigger.attributes("aria-expanded")).toBe("true");
    expect(vueWrapper.find('[data-slot="picker-content"]').attributes("data-state")).toBe("open");

    const vueInput = vueWrapper.find<HTMLInputElement>('[data-slot="picker-input"]');
    vueInput.element.value = "tok";
    await vueInput.trigger("input");
    expect(vueWrapper.findAll('[data-slot="picker-option"]')).toHaveLength(1);

    await vueWrapper.find('[data-value="tokyo"]').trigger("click");
    expect(vueWrapper.find('[data-slot="picker-value"]').text()).toBe("Tokyo");
    expect(vueTrigger.attributes("aria-expanded")).toBe("false");
    expect(vueWrapper.find('[data-value="tokyo"]').attributes("aria-selected")).toBe("true");

    // Interact with Vanilla DOM picker: open -> select Singapore
    const vanillaTrigger = vanillaMounted.getElement("trigger")!;
    vanillaTrigger.click();
    expect(vanillaTrigger.getAttribute("aria-expanded")).toBe("true");
    vanillaContainer.querySelector<HTMLElement>('[data-value="singapore"]')!.click();
    expect(vanillaMounted.getElement("value")?.textContent).toBe("Singapore");
    expect(vanillaTrigger.getAttribute("aria-expanded")).toBe("false");

    vueWrapper.unmount();
    vanillaMounted.destroy();
    expect(getDismissStackSize()).toBe(0);
  });

  it("composes ToneDialogPrimitive (focusTrap + dismissable + focusRecovery + approvalGate) in React & Vanilla", async () => {
    const onApprove = vi.fn();
    const onReject = vi.fn();

    // Vanilla DOM dialog with real focusTrap + approvalGate
    const vanillaDialog = mountVanillaPrimitive(ToneDialogPrimitive, vanillaContainer, {
      options: {
        id: "deploy-dialog",
        label: "Deploy Approval",
        title: "Confirm production deploy",
        description: "Deploy v1.0.0 to edge workers?",
        onApprove,
        onReject,
      },
      tree: DIALOG_VANILLA_TREE,
    });

    const trigger = vanillaDialog.getElement("trigger")!;
    const content = vanillaDialog.getElement("content")!;
    const approveBtn = vanillaDialog.getElement("approve") as HTMLButtonElement;
    const rejectBtn = vanillaDialog.getElement("reject") as HTMLButtonElement;
    const closeBtn = vanillaDialog.getElement("close") as HTMLButtonElement;

    trigger.focus();
    const handle = vanillaDialog.instance.api.requestApproval({
      title: "Deploy to Cloudflare",
      description: "Push bundle to 300+ PoPs",
      action: "wrangler_deploy",
      risk: "destructive",
    });

    expect(content.hidden).toBe(false);
    expect(content.getAttribute("role")).toBe("dialog");
    expect(content.getAttribute("aria-modal")).toBe("true");
    expect(vanillaDialog.getElement("title")?.textContent).toBe("Deploy to Cloudflare");
    expect(approveBtn.disabled).toBe(false);

    // FocusTrap cycles strictly inside dialog buttons (approve -> reject -> close -> approve)
    expect(document.activeElement).toBe(approveBtn);
    dispatchKey(document, "Tab");
    expect(document.activeElement).toBe(rejectBtn);
    dispatchKey(document, "Tab");
    expect(document.activeElement).toBe(closeBtn);
    dispatchKey(document, "Tab");
    expect(document.activeElement).toBe(approveBtn);

    // Clicking Approve resolves the gate promise, closes modal, and restores focus to trigger!
    const decisionPromise = handle.wait();
    approveBtn.click();
    const decision = await decisionPromise;
    expect(decision.status).toBe("approved");
    expect(onApprove).toHaveBeenCalledTimes(1);
    expect(content.hidden).toBe(true);
    expect(document.activeElement).toBe(trigger);

    // Escape dismisses a pending request and automatically rejects it
    const handle2 = vanillaDialog.instance.api.requestApproval({
      title: "Purge CDN cache",
      action: "purge_cache",
      risk: "confirm",
    });
    const rejectedPromise = handle2.wait();
    dispatchKey(document, "Escape");
    const rejectedDecision = await rejectedPromise;
    expect(rejectedDecision.status).toBe("rejected");
    expect(onReject).toHaveBeenCalledTimes(1);
    expect(content.hidden).toBe(true);

    // Also render ToneDialogPrimitive in React 19
    reactRoot = createRoot(reactContainer);
    act(() => {
      reactRoot!.render(
        <ReactDialog.Root
          options={{
            id: "react-dialog",
            title: "React Modal",
            description: "Rendered via createReactParts",
          }}
        >
          <ReactDialog.Trigger />
          <ReactDialog.Backdrop />
          <ReactDialog.Content>
            <ReactDialog.Title />
            <ReactDialog.Description />
            <ReactDialog.Close />
          </ReactDialog.Content>
        </ReactDialog.Root>
      );
    });
    const reactTrigger = reactContainer.querySelector<HTMLButtonElement>(
      '[data-slot="dialog-trigger"]'
    )!;
    act(() => {
      reactTrigger.click();
    });
    expect(
      reactContainer.querySelector('[data-slot="dialog-content"]')?.getAttribute("data-state")
    ).toBe("open");
    expect(getDismissStackSize()).toBe(1);

    // Closing the React dialog via its Close button cleans up the dismiss stack too
    act(() => {
      reactContainer.querySelector<HTMLButtonElement>('[data-slot="dialog-close"]')?.click();
    });
    expect(
      reactContainer.querySelector('[data-slot="dialog-content"]')?.getAttribute("data-state")
    ).toBe("closed");

    vanillaDialog.destroy();
    expect(getDismissStackSize()).toBe(0);
  });

  it("composes ToneTabsPrimitive (rovingFocus + selection + controllableState) across React, Vue, and Vanilla", async () => {
    const onReactTabChange = vi.fn();

    // 1. React 19 Tabs
    reactRoot = createRoot(reactContainer);
    act(() => {
      reactRoot!.render(
        <ReactTabs.Root
          options={{
            id: "react-tabs",
            label: "Docs Sections",
            tabs: DEMO_TABS,
            defaultValue: "overview",
            onValueChange: onReactTabChange,
          }}
        >
          <ReactTabs.List>
            {DEMO_TABS.map((t) => (
              <ReactTabs.Tab key={t.value} slotParams={{ value: t.value }} />
            ))}
          </ReactTabs.List>
          <ReactTabs.Panels>
            {DEMO_TABS.map((t) => (
              <ReactTabs.Panel key={t.value} slotParams={{ value: t.value }} />
            ))}
          </ReactTabs.Panels>
        </ReactTabs.Root>
      );
    });

    const reactOverviewTab = reactContainer.querySelector<HTMLButtonElement>(
      '[data-slot="tabs-tab"][data-value="overview"]'
    )!;
    const reactTokensTab = reactContainer.querySelector<HTMLButtonElement>(
      '[data-slot="tabs-tab"][data-value="tokens"]'
    )!;
    expect(reactOverviewTab.getAttribute("aria-selected")).toBe("true");

    // ArrowRight skips disabled "locked" tab and auto-activates "tokens"
    act(() => {
      reactOverviewTab.focus();
      dispatchKey(reactOverviewTab, "ArrowRight");
    });
    expect(reactTokensTab.getAttribute("aria-selected")).toBe("true");
    expect(onReactTabChange).toHaveBeenCalledWith("tokens");
    expect(
      reactContainer.querySelector<HTMLElement>('[data-slot="tabs-panel"][data-value="tokens"]')
        ?.hidden
    ).toBe(false);

    // 2. Vue 3 Tabs via @vue/test-utils (manual activation mode)
    const VueTabsHarness = defineComponent({
      name: "VueTabsHarness",
      setup() {
        return () =>
          h(
            VueTabs.Root,
            {
              options: {
                id: "vue-tabs",
                label: "Vue Sections",
                tabs: DEMO_TABS,
                defaultValue: "overview",
                activationMode: "manual",
              },
            },
            {
              default: () => [
                h(VueTabs.List, null, {
                  default: () =>
                    DEMO_TABS.map((t) =>
                      h(VueTabs.Tab, { key: t.value, slotParams: { value: t.value } })
                    ),
                }),
                h(VueTabs.Panels, null, {
                  default: () =>
                    DEMO_TABS.map((t) =>
                      h(VueTabs.Panel, { key: t.value, slotParams: { value: t.value } })
                    ),
                }),
              ],
            }
          );
      },
    });
    const vueTabsWrapper = mount(VueTabsHarness, { attachTo: vueContainer });
    const vueAgentTab = vueTabsWrapper.find('[data-slot="tabs-tab"][data-value="agent"]');
    await vueAgentTab.trigger("click");
    expect(vueAgentTab.attributes("aria-selected")).toBe("true");
    expect(
      vueTabsWrapper.find('[data-slot="tabs-panel"][data-value="agent"]').attributes("data-state")
    ).toBe("active");

    // 3. Vanilla DOM Tabs
    const vanillaTabs = mountVanillaPrimitive(ToneTabsPrimitive, vanillaContainer, {
      options: {
        id: "vanilla-tabs",
        label: "Vanilla Sections",
        tabs: DEMO_TABS,
        defaultValue: "overview",
      },
      tree: TABS_VANILLA_TREE,
    });
    const vanillaTokensBtn = vanillaContainer.querySelector<HTMLButtonElement>(
      '[data-slot="tabs-tab"][data-value="tokens"]'
    )!;
    vanillaTokensBtn.click();
    expect(vanillaTokensBtn.getAttribute("aria-selected")).toBe("true");
    expect(
      vanillaContainer.querySelector<HTMLElement>('[data-slot="tabs-panel"][data-value="tokens"]')
        ?.textContent
    ).toBe("Design tokens panel body");

    vueTabsWrapper.unmount();
    vanillaTabs.destroy();
  });

  it("supports React useTonePrimitive + useToneAgent hooks and Vue useTonePrimitive composable", async () => {
    const sharedAgent = createToneAgent();

    function ReactHookHarness(): ReactElement {
      const { instance, state, getSlotProps } = useReactTonePrimitive(ToneTabsPrimitive, {
        options: {
          id: "hook-tabs",
          label: "Hook Tabs",
          tabs: DEMO_TABS,
          defaultValue: "overview",
        },
      });
      const { snapshot } = useToneAgent(sharedAgent, instance, { ref: "react-hook-tabs" });

      return (
        <div {...(getSlotProps("root") as Record<string, unknown>)}>
          <div data-testid="hook-val">{state.value}</div>
          <div data-testid="agent-count">{snapshot.length}</div>
        </div>
      );
    }

    reactRoot = createRoot(reactContainer);
    act(() => {
      reactRoot!.render(<ReactHookHarness />);
    });
    expect(reactContainer.querySelector('[data-testid="hook-val"]')?.textContent).toBe("overview");
    expect(reactContainer.querySelector('[data-testid="agent-count"]')?.textContent).toBe("1");

    // Vue 3 composable `useTonePrimitive` with genuine Vue `ref(...)` reactive options
    const reactiveTabOptions = ref({
      id: "vue-hook-tabs",
      label: "Vue Hook Tabs",
      tabs: DEMO_TABS,
      value: "overview",
    });

    const VueComposableHarness = defineComponent({
      name: "VueComposableHarness",
      setup() {
        const { state, api } = useVueTonePrimitive(ToneTabsPrimitive, {
          options: reactiveTabOptions,
          agent: sharedAgent,
          agentRef: "vue-hook-tabs",
        });
        return () =>
          h("div", { "data-testid": "vue-composable" }, [
            h("span", { "data-testid": "vue-tab-val" }, state.value.value ?? ""),
            h(
              "button",
              {
                "data-testid": "vue-switch",
                onClick: () => {
                  reactiveTabOptions.value = {
                    ...reactiveTabOptions.value,
                    value: "agent",
                  };
                },
              },
              "Switch"
            ),
            h(
              "button",
              {
                "data-testid": "vue-select-tokens",
                onClick: () => api.select("tokens"),
              },
              "Select Tokens"
            ),
          ]);
      },
    });

    let vueWrapper!: ReturnType<typeof mount>;
    act(() => {
      vueWrapper = mount(VueComposableHarness, { attachTo: vueContainer });
    });
    expect(vueWrapper.find('[data-testid="vue-tab-val"]').text()).toBe("overview");
    expect(sharedAgent.getAttachedRefs()).toEqual(["react-hook-tabs", "vue-hook-tabs"]);
    expect(reactContainer.querySelector('[data-testid="agent-count"]')?.textContent).toBe("2");

    // Mutating the Vue `ref(...)` options syncs controlled `value` into the live primitive!
    await act(async () => {
      await vueWrapper.find('[data-testid="vue-switch"]').trigger("click");
      await nextTick();
    });
    expect(vueWrapper.find('[data-testid="vue-tab-val"]').text()).toBe("agent");

    // Plain single-key controlled object `{ value: "tokens" }` is NOT misread as a Vue Ref!
    const VuePlainValueOptionHarness = defineComponent({
      name: "VuePlainValueOptionHarness",
      setup() {
        const { state } = useVueTonePrimitive(ToneTabsPrimitive, {
          options: { value: "tokens" },
        });
        return () => h("span", { "data-testid": "plain-val" }, state.value.value ?? "");
      },
    });
    const plainWrapper = mount(VuePlainValueOptionHarness);
    expect(plainWrapper.find('[data-testid="plain-val"]').text()).toBe("tokens");
    plainWrapper.unmount();

    // Live agent mutation updates React hook UI immediately!
    act(() => {
      sharedAgent.act({
        steps: [{ ref: "react-hook-tabs", action: "select_tab", args: { value: "tokens" } }],
      });
    });
    expect(reactContainer.querySelector('[data-testid="hook-val"]')?.textContent).toBe("tokens");

    act(() => {
      vueWrapper.unmount();
    });
    expect(sharedAgent.getAttachedRefs()).toEqual(["react-hook-tabs"]);
    expect(reactContainer.querySelector('[data-testid="agent-count"]')?.textContent).toBe("1");
  });

  it("bridges React + Vue + Vanilla mounted DOM to createToneAgent() and W3C WebMCP syncToWebMCP()", async () => {
    const agent = createToneAgent({
      requireApprovalForRisks: ["confirm", "destructive"],
      beforeAct: ({ step, source, risk }) => {
        if (source === "agent" && step.action === "select" && step.args?.value === "forbidden") {
          return { decision: "deny", reason: "Forbidden city value." };
        }
        if (source === "agent" && (risk === "confirm" || risk === "destructive")) {
          return {
            decision: "require_approval",
            reason: `Action "${step.action}" requires human sign-off.`,
          };
        }
        return "allow";
      },
    });

    const mockWebMCP = createMockWebMCPContext();
    const webMcpHandle = agent.syncToWebMCP(mockWebMCP.context, { prefix: "tone_ui" });

    // Mount all 3 frameworks simultaneously onto the SAME live ToneAgent!
    reactRoot = createRoot(reactContainer);
    act(() => {
      reactRoot!.render(
        <ReactPickerHarness
          options={{
            id: "webmcp-react",
            label: "Primary Region",
            placeholder: "Choose primary...",
            options: CITY_OPTIONS,
          }}
          agent={agent}
          agentRef="react-region"
        />
      );
    });

    const vueWrapper = mount(
      createVuePickerHarness({
        options: {
          id: "webmcp-vue",
          label: "Secondary Region",
          placeholder: "Choose secondary...",
          options: CITY_OPTIONS,
        },
        agent,
        agentRef: "vue-region",
      }),
      { attachTo: vueContainer }
    );

    const vanillaMounted = mountTonePicker(vanillaContainer, {
      id: "webmcp-vanilla",
      label: "Failover Region",
      placeholder: "Choose failover...",
      options: CITY_OPTIONS,
      agent,
      agentRef: "vanilla-region",
    });

    // Snapshot & query inspect all 3 live mounted frameworks
    const snap = agent.snapshot();
    expect(snap).toHaveLength(3);
    expect(snap.map((n) => `${n.ref}:${n.framework}:${n.dom.connected}`)).toEqual([
      "react-region:react:true",
      "vue-region:vue:true",
      "vanilla-region:vanilla:true",
    ]);

    const vueQuery = agent.query({ framework: "vue", optionIncludes: "osa" });
    expect(vueQuery).toHaveLength(1);
    expect(vueQuery[0]?.matchedOptions?.map((o) => o.value)).toEqual(["osaka"]);

    // Verify W3C WebMCP registered discovery tools + live action tools for React, Vue, and Vanilla!
    expect(mockWebMCP.tools.has("tone_ui_snapshot")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_query")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_react_region_select")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_vue_region_select")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_vanilla_region_select")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_vanilla_region_clear")).toBe(true);

    // Execute WebMCP tool -> mutates LIVE mounted React DOM!
    act(() => {
      const reactSelectTool = mockWebMCP.tools.get("tone_ui_react_region_select")!;
      const res = reactSelectTool.execute({ value: "tokyo" }) as { ok: boolean };
      expect(res.ok).toBe(true);
    });
    expect(reactContainer.querySelector('[data-slot="picker-value"]')?.textContent).toBe("Tokyo");

    // Execute WebMCP tool -> mutates LIVE mounted Vue 3 DOM!
    const vueSelectTool = mockWebMCP.tools.get("tone_ui_vue_region_select")!;
    const vueRes = vueSelectTool.execute({ value: "osaka" }) as { ok: boolean };
    expect(vueRes.ok).toBe(true);
    await nextTick();
    expect(vueWrapper.find('[data-slot="picker-value"]').text()).toBe("Osaka");

    // Execute WebMCP tool -> mutates LIVE mounted Vanilla DOM!
    const vanillaSelectTool = mockWebMCP.tools.get("tone_ui_vanilla_region_select")!;
    const vanillaRes = vanillaSelectTool.execute({ value: "singapore" }) as { ok: boolean };
    expect(vanillaRes.ok).toBe(true);
    expect(vanillaMounted.getElement("value")?.textContent).toBe("Singapore");

    // WebMCP discovery tool reflects live mutated values across all 3 frameworks
    const discoveryResult = mockWebMCP.tools.get("tone_ui_snapshot")!.execute({}) as {
      nodes: readonly { ref: string; value: unknown }[];
    };
    expect(discoveryResult.nodes.map((n) => `${n.ref}=${String(n.value)}`)).toEqual([
      "react-region=tokyo",
      "vue-region=osaka",
      "vanilla-region=singapore",
    ]);

    // Policy deny & approval gating via WebMCP tool execution
    const denied = vanillaSelectTool.execute({ value: "forbidden" }) as {
      ok: boolean;
      results: readonly { status: string }[];
    };
    expect(denied.ok).toBe(false);
    expect(denied.results[0]?.status).toBe("denied");
    expect(vanillaMounted.getElement("value")?.textContent).toBe("Singapore");

    const clearRes = mockWebMCP.tools.get("tone_ui_vanilla_region_clear")!.execute({}) as {
      ok: boolean;
      results: readonly { status: string; approval?: { approvalId: string } }[];
    };
    expect(clearRes.ok).toBe(false);
    expect(clearRes.results[0]?.status).toBe("awaiting_approval");
    expect(vanillaMounted.getElement("value")?.textContent).toBe("Singapore");

    // Approving executes the pending WebMCP action and clears Vanilla DOM!
    const approvalId = clearRes.results[0]!.approval!.approvalId;
    const approved = agent.approve(approvalId);
    expect(approved.status).toBe("executed");
    expect(vanillaMounted.getElement("value")?.textContent).toBe("Choose failover...");
    expect(agent.getAuditLog().some((entry) => entry.status === "approved")).toBe(true);

    // Unmounting Vue automatically calls modelContext.unregisterTool for vue-region tools!
    vueWrapper.unmount();
    expect(mockWebMCP.tools.has("tone_ui_vue_region_select")).toBe(false);
    expect(mockWebMCP.unregisteredNames).toContain("tone_ui_vue_region_select");

    // Disposing WebMCP handle unregisters every remaining tool cleanly.
    webMcpHandle.dispose();
    expect(mockWebMCP.tools.size).toBe(0);

    // Zero-arg syncToWebMCP() auto-detects `navigator.modelContext` when present.
    const navMock = createMockWebMCPContext();
    Object.defineProperty(navigator, "modelContext", {
      value: navMock.context,
      configurable: true,
    });
    const autoHandle = agent.syncToWebMCP();
    expect(navMock.tools.has("tone_ui_snapshot")).toBe(true);
    expect(navMock.tools.has("tone_ui_vanilla_region_open")).toBe(true);
    autoHandle.dispose();
    expect(navMock.tools.size).toBe(0);
    Object.defineProperty(navigator, "modelContext", {
      value: undefined,
      configurable: true,
    });

    vanillaMounted.destroy();
    expect(getDismissStackSize()).toBe(0);
  });

  it("stays 100% live and interactive under React 19 <StrictMode> double effect invocation", () => {
    const strictAgent = createToneAgent();

    reactRoot = createRoot(reactContainer);
    act(() => {
      reactRoot!.render(
        <StrictMode>
          <ReactPickerHarness
            options={{
              id: "strict-picker",
              label: "Strict Region",
              placeholder: "Choose region...",
              options: CITY_OPTIONS,
            }}
            agent={strictAgent}
            agentRef="strict-region"
          />
        </StrictMode>
      );
    });

    const snap = strictAgent.snapshot();
    expect(snap).toHaveLength(1);
    expect(snap[0]?.ref).toBe("strict-region");
    expect(snap[0]?.dom.connected).toBe(true);

    const trigger = reactContainer.querySelector<HTMLButtonElement>(
      '[data-slot="picker-trigger"]'
    )!;
    act(() => {
      trigger.click();
    });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    const osakaOption = reactContainer.querySelector<HTMLElement>(
      '[data-slot="picker-option"][data-value="osaka"]'
    )!;
    act(() => {
      osakaOption.click();
    });
    expect(reactContainer.querySelector('[data-slot="picker-value"]')?.textContent).toBe("Osaka");
    expect(strictAgent.snapshot()[0]?.value).toBe("osaka");
  });

  it("manages stacked modals via per-document LIFO focus-trap stack without stealing focus", () => {
    const modalA = document.createElement("div");
    const btnA1 = document.createElement("button");
    btnA1.textContent = "A1";
    const btnA2 = document.createElement("button");
    btnA2.textContent = "A2";
    modalA.append(btnA1, btnA2);

    const modalB = document.createElement("div");
    const btnB1 = document.createElement("button");
    btnB1.textContent = "B1";
    const btnB2 = document.createElement("button");
    btnB2.textContent = "B2";
    modalB.append(btnB1, btnB2);

    document.body.append(modalA, modalB);

    const trapA = createFocusTrap({ container: modalA });
    const trapB = createFocusTrap({ container: modalB });

    trapA.activate();
    expect(getFocusTrapStackSize()).toBe(1);
    expect(document.activeElement).toBe(btnA1);

    // Activate nested modal B on top of A: focus stays in B and A must not steal it back
    trapB.activate();
    expect(getFocusTrapStackSize()).toBe(2);
    expect(document.activeElement).toBe(btnB1);

    // Tab cycles only inside top modal B
    const tabEvent = new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true });
    document.dispatchEvent(tabEvent);
    expect(document.activeElement).toBe(btnB2);

    // Focus entering btnB1 triggers focusin — trapA must stay passive while trapB is on top
    btnB1.focus();
    expect(document.activeElement).toBe(btnB1);

    // Deactivating B restores A as the active top-of-stack trap
    trapB.deactivate();
    expect(getFocusTrapStackSize()).toBe(1);

    btnA1.focus();
    const tabInA = new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true });
    document.dispatchEvent(tabInA);
    expect(document.activeElement).toBe(btnA2);

    trapA.destroy();
    trapB.destroy();
    modalA.remove();
    modalB.remove();
    expect(getFocusTrapStackSize()).toBe(0);
  });

  it("repositions createPopup after rAF commit and tracks capture scroll + window resize until close", () => {
    vi.useFakeTimers();
    try {
      const trigger = document.createElement("button");
      const content = document.createElement("div");
      document.body.append(trigger, content);

      let triggerTop = 100;
      let contentHeight = 0; // Simulates hidden=true (0x0) at initial open before framework commit
      trigger.getBoundingClientRect = () =>
        ({
          top: triggerTop,
          bottom: triggerTop + 32,
          left: 20,
          right: 140,
          width: 120,
          height: 32,
          x: 20,
          y: triggerTop,
          toJSON: () => ({}),
        }) as DOMRect;
      content.getBoundingClientRect = () =>
        ({
          top: 0,
          bottom: contentHeight,
          left: 0,
          right: 200,
          width: 200,
          height: contentHeight,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        }) as DOMRect;

      const popup = createPopup({
        placement: "bottom-start",
        getViewport: () => ({ width: 800, height: 600 }),
      });
      popup.setTriggerElement(trigger);
      popup.setContentElement(content);

      popup.open("trigger");
      // Simulate framework unhiding the popup before rAF runs, near bottom edge so flip is needed
      triggerTop = 540;
      contentHeight = 160;
      vi.advanceTimersByTime(20);
      expect(popup.getPosition().flipped).toBe(true);
      expect(popup.getPosition().side).toBe("top");

      // Scroll moves trigger back near top -> capture scroll listener recalculates without flipping
      triggerTop = 80;
      document.dispatchEvent(new Event("scroll"));
      expect(popup.getPosition().side).toBe("bottom");
      expect(popup.getPosition().y).toBe(118);

      // Resize updates position while open
      triggerTop = 120;
      window.dispatchEvent(new Event("resize"));
      expect(popup.getPosition().y).toBe(158);

      // Closing detaches scroll/resize listeners
      popup.close("programmatic");
      triggerTop = 260;
      document.dispatchEvent(new Event("scroll"));
      expect(popup.getPosition().y).toBe(158);

      popup.destroy();
      trigger.remove();
      content.remove();
    } finally {
      vi.useRealTimers();
    }
  });

  it("deduplicates duplicate toast IDs without leaking timers and promotes unpaused toasts on global resume()", () => {
    vi.useFakeTimers();
    try {
      const dismissedFirst = vi.fn();
      const dismissedSecond = vi.fn();
      const queue = createToastQueue({ maxVisible: 1, defaultDurationMs: 1000 });

      queue.add({ id: "dup", title: "First", durationMs: 500, onDismiss: dismissedFirst });
      queue.add({ id: "dup", title: "Second", durationMs: 2000, onDismiss: dismissedSecond });

      expect(queue.getVisible()).toHaveLength(1);
      expect(queue.getVisible()[0]?.title).toBe("Second");

      // Old 500ms timer must have been cleared
      vi.advanceTimersByTime(600);
      expect(dismissedFirst).not.toHaveBeenCalled();
      expect(queue.getVisible()).toHaveLength(1);

      vi.advanceTimersByTime(1500);
      expect(dismissedSecond).toHaveBeenCalledWith("timeout");
      expect(queue.getVisible()).toHaveLength(0);

      // Global resume(): when a paused toast has 0ms remaining and synchronously promotes a
      // queued toast during resume(), the promoted toast MUST start unpaused and auto-dismiss.
      queue.add({ id: "v3", title: "Visible", durationMs: 100 });
      queue.add({ id: "q3", title: "Queued", durationMs: 400 });
      vi.setSystemTime(Date.now() + 120);
      queue.pause();
      expect(queue.isPaused()).toBe(true);
      expect(queue.getRemainingMs("v3")).toBe(0);

      queue.resume();
      expect(queue.isPaused()).toBe(false);
      expect(queue.getVisible()[0]?.id).toBe("q3");
      expect(queue.getVisible()[0]?.paused).toBe(false);

      vi.advanceTimersByTime(450);
      expect(queue.getVisible()).toHaveLength(0);

      queue.destroy();
    } finally {
      vi.useRealTimers();
    }
  });

  it("forwards arbitrary Vue event listeners, array/object :class bindings, and aligns ToneTabs panel class to .tone-tabs-panel", async () => {
    const onHover = vi.fn();
    const onDouble = vi.fn();

    const VueTabsCustomAttrs = defineComponent({
      name: "VueTabsCustomAttrs",
      setup() {
        return () =>
          h(
            VueTabs.Root,
            {
              options: {
                id: "vue-attrs-tabs",
                label: "Attrs Tabs",
                tabs: DEMO_TABS,
                defaultValue: "overview",
              },
              class: ["custom-root", { "is-elevated": true, "is-hidden": false }],
              onMouseenter: onHover,
              onDblclick: onDouble,
            },
            {
              default: () => [
                h(VueTabs.List, null, {
                  default: () =>
                    DEMO_TABS.map((t) =>
                      h(VueTabs.Tab, { key: t.value, slotParams: { value: t.value } })
                    ),
                }),
                h(VueTabs.Panels, null, {
                  default: () =>
                    DEMO_TABS.map((t) =>
                      h(VueTabs.Panel, { key: t.value, slotParams: { value: t.value } })
                    ),
                }),
              ],
            }
          );
      },
    });

    const wrapper = mount(VueTabsCustomAttrs, { attachTo: vueContainer });
    const rootEl = wrapper.find('[data-slot="tabs-root"]');
    expect(rootEl.classes()).toContain("tone-tabs");
    expect(rootEl.classes()).toContain("custom-root");
    expect(rootEl.classes()).toContain("is-elevated");
    expect(rootEl.classes()).not.toContain("is-hidden");

    await rootEl.trigger("mouseenter");
    await rootEl.trigger("dblclick");
    expect(onHover).toHaveBeenCalledTimes(1);
    expect(onDouble).toHaveBeenCalledTimes(1);

    const panel = wrapper.find('[data-slot="tabs-panel"][data-value="overview"]');
    expect(panel.classes()).toContain("tone-tabs-panel");
    expect(panel.classes()).not.toContain("tone-tabs-content");

    wrapper.unmount();
  });

  it("createApprovalGate handles duplicate ids cleanly and rejects new requests after destroy()", async () => {
    const gate = createApprovalGate();

    // Duplicate id while pending supersedes the first waiter and allows approving the replacement
    const first = gate.request({
      id: "op-dup",
      title: "First request",
      action: "delete_item",
    });
    const firstWait = first.wait();

    const second = gate.request({
      id: "op-dup",
      title: "Replacement request",
      action: "delete_item",
    });
    const superseded = await firstWait;
    expect(superseded.status).toBe("rejected");
    expect(superseded.title).toBe("First request");
    expect(gate.getAll()).toHaveLength(1);
    expect(gate.get("op-dup")?.title).toBe("Replacement request");

    const secondWait = second.wait();
    const approved = gate.approve("op-dup", { resolvedBy: "reviewer" });
    expect(approved?.status).toBe("approved");
    expect((await secondWait).status).toBe("approved");

    // Reusing an already-resolved id replaces it cleanly and does not hang or return stale decision
    const third = gate.request({
      id: "op-dup",
      title: "Third request",
      action: "delete_item",
    });
    expect(gate.getStatus("op-dup")).toBe("pending");
    const thirdWait = third.wait();
    gate.reject("op-dup", { note: "Denied" });
    expect((await thirdWait).status).toBe("rejected");
    expect((await second.wait()).status).toBe("approved");

    // After destroy(), request() immediately returns a rejected record and never hangs
    gate.destroy();
    const afterDestroy = gate.request({
      id: "op-after",
      title: "Post destroy",
      action: "delete_item",
    });
    expect(afterDestroy.record.status).toBe("rejected");
    expect((await afterDestroy.wait()).status).toBe("rejected");
    expect(gate.get("op-after")).toBeNull();
  });

  it("recursively strips prototype-pollution keys inside arrays in ToneAgent args and evicts stale pending approvals", () => {
    let receivedArgs: Record<string, unknown> | undefined;
    const prim = defineTonePrimitive({
      name: "test-sec",
      options: {},
      state: () => ({ count: 0 }),
      api: ({ setState }) => ({
        run: (args?: Record<string, unknown>) => {
          receivedArgs = args;
          setState((s) => ({ count: s.count + 1 }));
        },
      }),
      slots: { root: () => ({}) },
      agent: ({ api, getState }) => ({
        label: "Sec Test",
        getStatus: () => "ready",
        getValue: () => getState().count,
        actions: {
          run: {
            description: "Run action",
            risk: "confirm" as const,
            execute: (args) => {
              api.run(args);
              return { ok: true };
            },
          },
        },
      }),
    });

    const inst = prim.create();
    const agent = createToneAgent({ requireApprovalForRisks: ["confirm"] });
    const detach = agent.attach(inst, { ref: "sec-1" });

    const hostileArgs = JSON.parse(
      '{"items":[{"ok":1,"__proto__":{"polluted":true},"constructor":{"bad":1}}]}'
    ) as Record<string, unknown>;
    const first = agent.act({ steps: [{ ref: "sec-1", action: "run", args: hostileArgs }] });
    expect(first.results[0]?.status).toBe("awaiting_approval");
    const approvalId = first.results[0]!.approval!.approvalId;

    // Approve while mounted -> array nested forbidden keys are stripped
    const approved = agent.approve(approvalId);
    expect(approved.status).toBe("executed");
    const items = receivedArgs?.items as Array<Record<string, unknown>>;
    expect(items).toHaveLength(1);
    expect(items[0]!.ok).toBe(1);
    expect(Object.hasOwn(items[0]!, "__proto__")).toBe(false);
    expect(Object.hasOwn(items[0]!, "constructor")).toBe(false);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();

    // Queue another approval, then destroy target -> approve() must evict stale pending record
    const second = agent.act({ steps: [{ ref: "sec-1", action: "run" }] });
    const staleId = second.results[0]!.approval!.approvalId;
    expect(agent.getPendingApprovals()).toHaveLength(1);
    detach();
    inst.destroy();
    const staleRes = agent.approve(staleId);
    expect(staleRes.status).toBe("error");
    expect(agent.getPendingApprovals()).toHaveLength(0);
  });
});
