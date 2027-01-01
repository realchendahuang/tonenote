// @vitest-environment happy-dom

import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  ToneBarChart,
  ToneChartSyncProvider,
  ToneCitationChip,
  ToneComboChart,
  ToneDonutChart,
  ToneLineAreaChart,
  ToneMobileHeader,
  TonePullRefresh,
  ToneSplitPane,
  ToneTokenMeter,
  ToneToolCallCard,
} from "../../../../registry/systems/brands/tone/extensions.tsx";
import { ToneStreamMarkdown } from "../../../../registry/systems/brands/tone/modules/ai-stream.tsx";
import { ToneEditorialPortalBlock } from "../../../../registry/systems/brands/tone/modules/blocks.tsx";
import {
  ToneCascader,
  ToneCheckbox,
  ToneColorPicker,
  ToneCombobox,
  ToneCommandDialog,
  ToneDialog,
  ToneField,
  ToneFileDropzone,
  ToneInput,
  ToneLightbox,
  ToneLocaleProvider,
  ToneLocaleSwitcher,
  ToneRating,
  ToneSelect,
  ToneSheet,
  ToneSlider,
  ToneSwitch,
  ToneTimePicker,
  ToneToaster,
  ToneTreeSelect,
  ToneTreeView,
  ToneWheelPicker,
  toneToast,
} from "../../../../registry/systems/brands/tone/primitives.tsx";

const CJK_RE = /[\u4e00-\u9fff]/;

// happy-dom v21's WAAPI Animation.cancel() rejects unobserved `finished` promises with AbortError
// and stalls motion-dom exit animations. Removing the partial stub lets motion/react use its
// deterministic JS RAF engine (matching jsdom) without leaking unhandled rejections.
const originalAnimateDescriptor =
  typeof Element !== "undefined"
    ? Object.getOwnPropertyDescriptor(Element.prototype, "animate")
    : undefined;

beforeAll(() => {
  if (typeof Element !== "undefined") {
    Object.defineProperty(Element.prototype, "animate", {
      configurable: true,
      writable: true,
      value: undefined,
    });
  }
});

afterAll(() => {
  if (typeof Element !== "undefined" && originalAnimateDescriptor) {
    Object.defineProperty(Element.prototype, "animate", originalAnimateDescriptor);
  }
});

function flushRaf(): Promise<void> {
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => resolve());
    });
  });
}

afterEach(() => {
  toneToast.dismiss();
  cleanup();
  vi.restoreAllMocks();
});

describe("1. ToneInput live error toggle preserves DOM identity, focus, and uncontrolled value", () => {
  it("keeps the same <input> DOM node, focus, and edited defaultValue across error state transitions", async () => {
    const user = userEvent.setup();

    function InputHarness() {
      const [error, setError] = React.useState<string | boolean | undefined>(undefined);
      return (
        <div>
          <ToneInput defaultValue="seed" error={error} placeholder="Workspace name" />
          <button type="button" onClick={() => setError("Name is required")}>
            Set String Error
          </button>
          <button type="button" onClick={() => setError(true)}>
            Set Bool Error
          </button>
          <button type="button" onClick={() => setError(undefined)}>
            Clear Error
          </button>
        </div>
      );
    }

    render(<InputHarness />);

    const inputBefore = screen.getByPlaceholderText<HTMLInputElement>("Workspace name");
    await user.click(inputBefore);
    await user.type(inputBefore, "-edited");
    expect(document.activeElement).toBe(inputBefore);
    expect(inputBefore.value).toBe("seed-edited");

    // Toggle error programmatically without clicking away from the input
    const setErrBtn = screen.getByRole("button", { name: "Set String Error" });
    fireEvent.click(setErrBtn);

    const inputWithError = screen.getByPlaceholderText<HTMLInputElement>("Workspace name");
    expect(inputWithError).toBe(inputBefore);
    expect(document.activeElement).toBe(inputBefore);
    expect(inputWithError.value).toBe("seed-edited");
    expect(inputWithError.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByRole("alert").textContent).toContain("Name is required");

    // Switch to boolean error, then clear error
    fireEvent.click(screen.getByRole("button", { name: "Set Bool Error" }));
    expect(screen.getByPlaceholderText("Workspace name")).toBe(inputBefore);
    expect(document.activeElement).toBe(inputBefore);
    expect(inputBefore.value).toBe("seed-edited");

    fireEvent.click(screen.getByRole("button", { name: "Clear Error" }));
    expect(screen.getByPlaceholderText("Workspace name")).toBe(inputBefore);
    expect(document.activeElement).toBe(inputBefore);
    expect(inputBefore.value).toBe("seed-edited");
    expect(inputBefore.getAttribute("aria-invalid")).toBeNull();
  });
});

describe("2. ToneField exposes label via aria-labelledby without default aria-label overrides", () => {
  it("labels ToneSelect, ToneSwitch, ToneCheckbox, and ToneSlider from <ToneField label>", () => {
    render(
      <ToneLocaleProvider locale="zh">
        <ToneField label="部署区域">
          <ToneSelect
            options={[
              { value: "cn", label: "中国" },
              { value: "us", label: "美国" },
            ]}
          />
        </ToneField>
        <ToneField label="自动同步">
          <ToneSwitch />
        </ToneField>
        <ToneField label="同意协议">
          <ToneCheckbox />
        </ToneField>
        <ToneField label="玻璃雾度">
          <ToneSlider defaultValue={50} />
        </ToneField>
      </ToneLocaleProvider>
    );

    const selectTrigger = screen.getByRole("combobox", { name: "部署区域" });
    expect(selectTrigger.getAttribute("aria-labelledby")).toBeTruthy();
    expect(selectTrigger.getAttribute("aria-label")).toBeNull();
    expect(
      document.getElementById(selectTrigger.getAttribute("aria-labelledby") ?? "")?.textContent
    ).toContain("部署区域");

    const switchEl = screen.getByRole("switch", { name: "自动同步" });
    expect(switchEl.getAttribute("aria-labelledby")).toBeTruthy();
    expect(switchEl.getAttribute("aria-label")).toBeNull();
    expect(
      document.getElementById(switchEl.getAttribute("aria-labelledby") ?? "")?.textContent
    ).toContain("自动同步");

    const checkboxEl = screen.getByRole("checkbox", { name: "同意协议" });
    expect(checkboxEl.getAttribute("aria-labelledby")).toBeTruthy();
    expect(checkboxEl.getAttribute("aria-label")).toBeNull();
    expect(
      document.getElementById(checkboxEl.getAttribute("aria-labelledby") ?? "")?.textContent
    ).toContain("同意协议");

    const sliderEl = screen.getByRole("slider", { name: "玻璃雾度" });
    expect(sliderEl.getAttribute("aria-labelledby")).toBeTruthy();
    expect(sliderEl.getAttribute("aria-label")).toBeNull();
    expect(
      document.getElementById(sliderEl.getAttribute("aria-labelledby") ?? "")?.textContent
    ).toContain("玻璃雾度");
  });
});

describe("3. ToneTimePicker keyboard navigation skips disabled options and clamps minTime/maxTime", () => {
  it("skips disabled hours via ArrowUp/ArrowDown and clamps minutes/seconds on hour & AM/PM switches", async () => {
    const user = userEvent.setup();
    const onChange24 = vi.fn();

    render(
      <ToneLocaleProvider locale="en">
        <ToneTimePicker
          defaultValue="10:00:00"
          minTime="09:30:15"
          maxTime="14:15:30"
          showSeconds
          minuteStep={15}
          secondStep={15}
          onChange={onChange24}
        />
      </ToneLocaleProvider>
    );

    await user.click(screen.getByRole("button", { name: /10:00:00/ }));

    const hourList = await screen.findByRole("listbox", { name: "Hr" });
    const hour10 = within(hourList).getByRole("option", { name: "10" });
    const hour09 = within(hourList).getByRole("option", { name: "09" });
    const hour08 = within(hourList).getByRole("option", { name: "08" });
    const hour14 = within(hourList).getByRole("option", { name: "14" });
    const hour15 = within(hourList).getByRole("option", { name: "15" });

    expect(hour08.hasAttribute("disabled")).toBe(true);
    expect(hour15.hasAttribute("disabled")).toBe(true);

    // ArrowUp from 10 -> 09: since 09:00:00 < minTime (09:30:15), minutes & seconds clamp to 30 & 15
    hour10.focus();
    fireEvent.keyDown(hour10, { key: "ArrowUp" });
    expect(document.activeElement).toBe(hour09);
    expect(onChange24).toHaveBeenLastCalledWith("09:30:15");

    // ArrowUp from 09 skips disabled 08..00 and 23..15, wrapping directly to 14, and clamps to maxTime 14:15:30
    fireEvent.keyDown(hour09, { key: "ArrowUp" });
    expect(document.activeElement).toBe(hour14);
    expect(onChange24).toHaveBeenLastCalledWith("14:15:30");

    // ArrowDown from 14 skips disabled 15..23 and 00..08, wrapping back to 09 and clamping to minTime 09:30:15
    fireEvent.keyDown(hour14, { key: "ArrowDown" });
    expect(document.activeElement).toBe(hour09);
    expect(onChange24).toHaveBeenLastCalledWith("09:30:15");

    cleanup();

    // 12-hour AM/PM switch clamping
    const onChange12 = vi.fn();
    render(
      <ToneLocaleProvider locale="en">
        <ToneTimePicker
          defaultValue="10:45"
          minTime="09:30"
          maxTime="14:15"
          minuteStep={15}
          use12Hour
          onChange={onChange12}
        />
      </ToneLocaleProvider>
    );

    await user.click(screen.getByRole("button", { name: /10:45 AM/ }));
    const periodList = await screen.findByRole("listbox", { name: "AM/PM" });
    const pmOpt = within(periodList).getByRole("option", { name: "PM" });
    // Switching 10:45 AM -> PM targets 22:45 > maxTime (14:15), so it clamps to 14:15
    await user.click(pmOpt);
    expect(onChange12).toHaveBeenLastCalledWith("14:15");
  });
});

describe("4. ToneTreeView, ToneTreeSelect, and ToneCascader keyboard skip-disabled, Space check, and zero nested buttons", () => {
  it("navigates ToneTreeView skipping disabled nodes, checks via Space, and renders zero nested <button> elements", () => {
    const onCheckedChange = vi.fn();
    const { container } = render(
      <ToneLocaleProvider locale="en">
        <ToneTreeView
          checkable
          onCheckedChange={onCheckedChange}
          nodes={[
            { id: "n1", label: "First" },
            { id: "n2", label: "Blocked", disabled: true },
            { id: "n3", label: "Third" },
          ]}
        />
      </ToneLocaleProvider>
    );

    expect(container.querySelectorAll("button button")).toHaveLength(0);

    const items = screen.getAllByRole("treeitem");
    expect(items).toHaveLength(3);

    items[0]!.focus();
    fireEvent.keyDown(items[0]!, { key: "ArrowDown" });
    expect(document.activeElement).toBe(items[2]);

    fireEvent.keyDown(items[2]!, { key: "ArrowUp" });
    expect(document.activeElement).toBe(items[0]);

    fireEvent.keyDown(items[0]!, { key: " " });
    expect(onCheckedChange).toHaveBeenCalledWith(["n1"]);
    expect(items[0]!.getAttribute("aria-checked")).toBe("true");
  });

  it("navigates ToneTreeSelect skipping disabled nodes, toggles selection via Space, and has zero nested buttons", async () => {
    const onChange = vi.fn();
    render(
      <ToneLocaleProvider locale="en">
        <ToneTreeSelect
          multiple
          searchable={false}
          onChange={onChange}
          nodes={[
            { value: "a", label: "Alpha" },
            { value: "b", label: "Disabled Branch", disabled: true },
            { value: "c", label: "Gamma" },
          ]}
        />
      </ToneLocaleProvider>
    );

    const trigger = screen.getByRole("combobox");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    const tree = await screen.findByRole("tree");
    await act(async () => {
      await flushRaf();
    });

    expect(document.querySelectorAll("button button")).toHaveLength(0);

    const treeItems = within(tree).getAllByRole("treeitem");
    expect(document.activeElement).toBe(treeItems[0]);

    fireEvent.keyDown(treeItems[0]!, { key: "ArrowDown" });
    expect(document.activeElement).toBe(treeItems[2]);

    fireEvent.keyDown(treeItems[2]!, { key: " " });
    expect(onChange).toHaveBeenCalledWith(["c"]);
    expect(treeItems[2]!.getAttribute("aria-selected")).toBe("true");

    fireEvent.keyDown(treeItems[2]!, { key: "ArrowUp" });
    expect(document.activeElement).toBe(treeItems[0]);
  });

  it("opens ToneCascader via keyboard, skips disabled options across columns, commits leaf, and has zero nested buttons", async () => {
    const onChange = vi.fn();
    render(
      <ToneLocaleProvider locale="en">
        <ToneCascader
          onChange={onChange}
          options={[
            {
              value: "asia",
              label: "Asia",
              children: [
                { value: "disabled-city", label: "Locked City", disabled: true },
                { value: "shanghai", label: "Shanghai" },
              ],
            },
            { value: "blocked", label: "Unavailable Region", disabled: true },
            {
              value: "europe",
              label: "Europe",
              children: [{ value: "berlin", label: "Berlin" }],
            },
          ]}
        />
      </ToneLocaleProvider>
    );

    const trigger = screen.getByRole("combobox");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    const col1 = await screen.findByRole("listbox", { name: "Level 1 options" });
    await act(async () => {
      await flushRaf();
    });

    expect(document.querySelectorAll("button button")).toHaveLength(0);

    const asiaOpt = within(col1).getByRole("option", { name: "Asia" });
    const europeOpt = within(col1).getByRole("option", { name: "Europe" });
    expect(document.activeElement).toBe(asiaOpt);

    // ArrowDown skips disabled "Unavailable Region" to "Europe"
    fireEvent.keyDown(asiaOpt, { key: "ArrowDown" });
    await act(async () => {
      await flushRaf();
    });
    expect(document.activeElement).toBe(europeOpt);

    // ArrowUp returns to "Asia"
    fireEvent.keyDown(europeOpt, { key: "ArrowUp" });
    await act(async () => {
      await flushRaf();
    });
    expect(document.activeElement).toBe(asiaOpt);

    // ArrowRight expands Level 2 and focuses first enabled child ("Shanghai"), skipping "Locked City"
    fireEvent.keyDown(asiaOpt, { key: "ArrowRight" });
    const col2 = await screen.findByRole("listbox", { name: "Level 2 options" });
    await act(async () => {
      await flushRaf();
    });
    const shanghaiOpt = within(col2).getByRole("option", { name: "Shanghai" });
    expect(document.activeElement).toBe(shanghaiOpt);

    // Enter commits ["asia", "shanghai"] and restores focus to trigger
    fireEvent.keyDown(shanghaiOpt, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith(
      ["asia", "shanghai"],
      expect.arrayContaining([
        expect.objectContaining({ value: "asia" }),
        expect.objectContaining({ value: "shanghai" }),
      ])
    );
    expect(document.activeElement).toBe(trigger);
  });
});

describe("5. ToneCombobox & ToneCommandDialog keyboard/ARIA contracts and Escape focus restore", () => {
  it("skips disabled options in ToneCombobox, updates aria-activedescendant, and restores focus on Escape", async () => {
    const user = userEvent.setup();
    render(
      <ToneLocaleProvider locale="en">
        <ToneCombobox
          placeholder="Choose model"
          options={[
            { value: "alpha", label: "Alpha" },
            { value: "beta", label: "Beta", disabled: true },
            { value: "gamma", label: "Gamma" },
          ]}
        />
      </ToneLocaleProvider>
    );

    const trigger = screen.getByRole("combobox", { name: "Choose model" });
    await user.click(trigger);

    const listbox = await screen.findByRole("listbox");
    const options = within(listbox).getAllByRole("option");
    expect(options).toHaveLength(3);

    const searchInput = screen.getByRole("combobox", { name: "Filter..." });
    expect(searchInput.getAttribute("aria-controls")).toBe(listbox.id);
    expect(searchInput.getAttribute("aria-activedescendant")).toBe(options[0]!.id);

    // ArrowDown skips disabled Beta (index 1) -> Gamma (index 2)
    fireEvent.keyDown(searchInput, { key: "ArrowDown" });
    expect(searchInput.getAttribute("aria-activedescendant")).toBe(options[2]!.id);

    // Escape closes and restores focus to trigger
    fireEvent.keyDown(searchInput, { key: "Escape" });
    await act(async () => {
      await flushRaf();
    });
    await waitFor(() => {
      expect(screen.queryByRole("listbox")).toBeNull();
    });
    expect(document.activeElement).toBe(trigger);
  });

  it("exposes listbox/option/aria-activedescendant in ToneCommandDialog and restores focus to trigger on Escape", async () => {
    const user = userEvent.setup();
    const onRunSecond = vi.fn();

    function CommandHarness() {
      const [open, setOpen] = React.useState(false);
      return (
        <ToneLocaleProvider locale="en">
          <button type="button" onClick={() => setOpen(true)}>
            Open Palette
          </button>
          <ToneCommandDialog
            open={open}
            onClose={() => setOpen(false)}
            items={[
              { id: "c1", group: "Nav", label: "Go Home" },
              { id: "c-disabled", group: "Nav", label: "Locked Command", disabled: true },
              { id: "c2", group: "Nav", label: "Open Settings", onSelect: onRunSecond },
            ]}
          />
        </ToneLocaleProvider>
      );
    }

    render(<CommandHarness />);
    const openBtn = screen.getByRole("button", { name: "Open Palette" });
    await user.click(openBtn);

    const listbox = await screen.findByRole("listbox", { name: "Command list" });
    const options = within(listbox).getAllByRole("option");
    expect(options).toHaveLength(3);

    const input = screen.getByRole("combobox", { name: "Search commands..." });
    expect(input.getAttribute("aria-controls")).toBe(listbox.id);
    expect(input.getAttribute("aria-activedescendant")).toBe(options[0]!.id);

    // ArrowDown skips disabled item at index 1 and activates index 2
    fireEvent.keyDown(window, { key: "ArrowDown" });
    expect(input.getAttribute("aria-activedescendant")).toBe(options[2]!.id);

    // Escape closes dialog and restores focus to the trigger button
    fireEvent.keyDown(window, { key: "Escape" });
    await act(async () => {
      await flushRaf();
    });
    await waitFor(() => {
      expect(screen.queryByRole("listbox", { name: "Command list" })).toBeNull();
    });
    expect(document.activeElement).toBe(openBtn);
    expect(onRunSecond).not.toHaveBeenCalled();
  });
});

describe("6. ToneDialog + ToneSheet dynamic modal stack z-index & top-only Escape", () => {
  it("layers Sheet opened above Dialog with strictly higher z-index and Escape only closes the topmost overlay", async () => {
    const onCloseDialog = vi.fn();
    const onCloseSheet = vi.fn();

    function StackHarness() {
      const [dialogOpen, setDialogOpen] = React.useState(true);
      const [sheetOpen, setSheetOpen] = React.useState(false);
      return (
        <ToneLocaleProvider locale="en">
          <ToneDialog
            open={dialogOpen}
            onClose={() => {
              onCloseDialog();
              setDialogOpen(false);
            }}
            title="Base Dialog"
          >
            <button type="button" onClick={() => setSheetOpen(true)}>
              Open Nested Sheet
            </button>
          </ToneDialog>
          <ToneSheet
            open={sheetOpen}
            onClose={() => {
              onCloseSheet();
              setSheetOpen(false);
            }}
            title="Top Sheet"
          >
            <div>Sheet body</div>
          </ToneSheet>
        </ToneLocaleProvider>
      );
    }

    render(<StackHarness />);
    const openSheetBtn = await screen.findByRole("button", { name: "Open Nested Sheet" });
    fireEvent.click(openSheetBtn);

    const sheetEl = await screen.findByRole("dialog", { name: "Top Sheet" });
    const dialogEl = screen.getByRole("dialog", { name: "Base Dialog" });
    const dialogViewport = dialogEl.parentElement as HTMLElement;

    const dialogZ = Number.parseInt(dialogViewport.style.zIndex || "0", 10);
    const sheetZ = Number.parseInt(sheetEl.style.zIndex || "0", 10);
    expect(dialogZ).toBeGreaterThanOrEqual(50);
    expect(sheetZ).toBeGreaterThan(dialogZ);

    // First Escape closes ONLY the top Sheet
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onCloseSheet).toHaveBeenCalledTimes(1);
    expect(onCloseDialog).toHaveBeenCalledTimes(0);

    // Second Escape closes the underlying Dialog
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onCloseDialog).toHaveBeenCalledTimes(1);
  });

  it("layers Dialog opened above Sheet with strictly higher z-index and Escape only closes the top Dialog", async () => {
    const onCloseSheet = vi.fn();
    const onCloseDialog = vi.fn();

    function ReverseStackHarness() {
      const [sheetOpen, setSheetOpen] = React.useState(true);
      const [dialogOpen, setDialogOpen] = React.useState(false);
      return (
        <ToneLocaleProvider locale="en">
          <ToneSheet
            open={sheetOpen}
            onClose={() => {
              onCloseSheet();
              setSheetOpen(false);
            }}
            title="Base Sheet"
          >
            <button type="button" onClick={() => setDialogOpen(true)}>
              Open Nested Dialog
            </button>
          </ToneSheet>
          <ToneDialog
            open={dialogOpen}
            onClose={() => {
              onCloseDialog();
              setDialogOpen(false);
            }}
            title="Top Dialog"
          >
            <div>Dialog body</div>
          </ToneDialog>
        </ToneLocaleProvider>
      );
    }

    render(<ReverseStackHarness />);
    const sheetEl = await screen.findByRole("dialog", { name: "Base Sheet" });
    const openDialogBtn = screen.getByRole("button", { name: "Open Nested Dialog" });
    fireEvent.click(openDialogBtn);

    const dialogEl = await screen.findByRole("dialog", { name: "Top Dialog" });
    const dialogViewport = dialogEl.parentElement as HTMLElement;

    const sheetZ = Number.parseInt(sheetEl.style.zIndex || "0", 10);
    const dialogZ = Number.parseInt(dialogViewport.style.zIndex || "0", 10);
    expect(sheetZ).toBeGreaterThanOrEqual(50);
    expect(dialogZ).toBeGreaterThan(sheetZ);

    // First Escape closes ONLY the top Dialog
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onCloseDialog).toHaveBeenCalledTimes(1);
    expect(onCloseSheet).toHaveBeenCalledTimes(0);

    // Second Escape closes the Sheet
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onCloseSheet).toHaveBeenCalledTimes(1);
  });
});

describe("7. ToneToaster permanent live region and destructive role=alert", () => {
  it("mounts a persistent polite live region immediately and renders destructive toasts with role=alert", async () => {
    render(
      <ToneLocaleProvider locale="en">
        <ToneToaster />
      </ToneLocaleProvider>
    );

    const region = screen.getByRole("region", { name: "Notifications" });
    expect(region).toBeTruthy();
    expect(region.getAttribute("aria-live")).toBe("polite");

    act(() => {
      toneToast.error("Connection lost", { description: "Retrying in 5s" });
    });

    const alertToast = await screen.findByRole("alert");
    expect(alertToast.getAttribute("aria-live")).toBe("assertive");
    expect(alertToast.textContent).toContain("Connection lost");

    act(() => {
      toneToast.success("Synced");
    });
    const statusToast = await screen.findByRole("status");
    expect(statusToast.getAttribute("aria-live")).toBe("polite");
    expect(statusToast.textContent).toContain("Synced");
  });
});

describe("8. ToneFileDropzone triggers hidden file input click() exactly once per click", () => {
  it("fires input.click() once without bubbling re-entry", () => {
    const { container } = render(
      <ToneLocaleProvider locale="en">
        <ToneFileDropzone files={[]} onRemoveFile={() => {}} />
      </ToneLocaleProvider>
    );

    const fileInput = container.querySelector<HTMLInputElement>('input[type="file"]');
    expect(fileInput).not.toBeNull();
    const clickSpy = vi.spyOn(fileInput!, "click").mockImplementation(() => {});

    const dropButton = screen.getByRole("button");
    fireEvent.click(dropButton);

    expect(clickSpy).toHaveBeenCalledTimes(1);
  });
});

describe("9. ToneLightbox passes through Cmd/Ctrl+R and Cmd/Ctrl+0 without preventDefault()", () => {
  it("does not preventDefault on browser reload/zoom shortcuts while handling unmodified shortcuts", () => {
    render(
      <ToneLocaleProvider locale="en">
        <ToneLightbox
          open
          onClose={() => {}}
          items={[{ src: "/sample.png", alt: "Sample preview" }]}
        />
      </ToneLocaleProvider>
    );

    const passthroughEvents = [
      new KeyboardEvent("keydown", { key: "r", metaKey: true, cancelable: true }),
      new KeyboardEvent("keydown", { key: "r", ctrlKey: true, cancelable: true }),
      new KeyboardEvent("keydown", { key: "R", metaKey: true, cancelable: true }),
      new KeyboardEvent("keydown", { key: "0", metaKey: true, cancelable: true }),
      new KeyboardEvent("keydown", { key: "0", ctrlKey: true, cancelable: true }),
    ];

    for (const evt of passthroughEvents) {
      window.dispatchEvent(evt);
      expect(evt.defaultPrevented).toBe(false);
    }

    // Unmodified shortcuts remain handled
    const rotateEvt = new KeyboardEvent("keydown", { key: "r", cancelable: true });
    window.dispatchEvent(rotateEvt);
    expect(rotateEvt.defaultPrevented).toBe(true);

    const resetEvt = new KeyboardEvent("keydown", { key: "0", cancelable: true });
    window.dispatchEvent(resetEvt);
    expect(resetEvt.defaultPrevented).toBe(true);
  });
});

describe("10. Charts ResizeObserver binding after empty -> populated transition & single-point LineAreaChart", () => {
  it("attaches ResizeObserver to ToneBarChart and ToneComboChart when data transitions from empty to populated", () => {
    const callbacks: Array<{ cb: ResizeObserverCallback; targets: Element[] }> = [];
    const OriginalRO = globalThis.ResizeObserver;

    class MockResizeObserver implements ResizeObserver {
      private entry: { cb: ResizeObserverCallback; targets: Element[] };
      constructor(cb: ResizeObserverCallback) {
        this.entry = { cb, targets: [] };
        callbacks.push(this.entry);
      }
      observe(target: Element) {
        this.entry.targets.push(target);
      }
      unobserve(target: Element) {
        this.entry.targets = this.entry.targets.filter((t) => t !== target);
      }
      disconnect() {
        this.entry.targets = [];
      }
    }

    globalThis.ResizeObserver = MockResizeObserver;
    try {
      // ToneBarChart: empty -> populated
      const barView = render(
        <ToneLocaleProvider locale="en">
          <ToneBarChart labels={[]} series={[]} />
        </ToneLocaleProvider>
      );
      expect(barView.container.textContent).toContain("No data");
      expect(callbacks.flatMap((c) => c.targets)).toHaveLength(0);

      barView.rerender(
        <ToneLocaleProvider locale="en">
          <ToneBarChart
            labels={["Jan", "Feb"]}
            series={[{ id: "rev", label: "Revenue", data: [120, 240] }]}
          />
        </ToneLocaleProvider>
      );

      const barTargets = callbacks.flatMap((c) => c.targets);
      expect(barTargets.length).toBeGreaterThan(0);

      act(() => {
        for (const entry of callbacks) {
          if (entry.targets.length > 0) {
            entry.cb(
              [
                {
                  target: entry.targets[0]!,
                  contentRect: { width: 680, height: 224 } as DOMRectReadOnly,
                } as ResizeObserverEntry,
              ],
              {} as ResizeObserver
            );
          }
        }
      });

      const barSvg = barView.container.querySelector("svg");
      expect(barSvg?.getAttribute("viewBox")).toContain("680");

      barView.unmount();
      callbacks.length = 0;

      // ToneComboChart: empty -> populated
      const comboView = render(
        <ToneLocaleProvider locale="en">
          <ToneComboChart labels={[]} barSeries={[]} lineSeries={[]} />
        </ToneLocaleProvider>
      );
      expect(comboView.container.textContent).toContain("No data");
      expect(callbacks.flatMap((c) => c.targets)).toHaveLength(0);

      comboView.rerender(
        <ToneLocaleProvider locale="en">
          <ToneComboChart
            labels={["Q1", "Q2"]}
            barSeries={[{ id: "vol", label: "Volume", data: [50, 90] }]}
            lineSeries={[{ id: "rate", label: "Rate", data: [0.4, 0.7] }]}
          />
        </ToneLocaleProvider>
      );

      const comboTargets = callbacks.flatMap((c) => c.targets);
      expect(comboTargets.length).toBeGreaterThan(0);

      act(() => {
        for (const entry of callbacks) {
          if (entry.targets.length > 0) {
            entry.cb(
              [
                {
                  target: entry.targets[0]!,
                  contentRect: { width: 720, height: 240 } as DOMRectReadOnly,
                } as ResizeObserverEntry,
              ],
              {} as ResizeObserver
            );
          }
        }
      });

      const comboSvg = comboView.container.querySelector("svg");
      expect(comboSvg?.getAttribute("viewBox")).toContain("720");
    } finally {
      globalThis.ResizeObserver = OriginalRO;
    }
  });

  it("renders a visible <circle> marker for single-point ToneLineAreaChart data", () => {
    const { container } = render(
      <ToneLocaleProvider locale="en">
        <ToneLineAreaChart labels={["Today"]} series={[{ id: "p99", label: "P99", data: [42] }]} />
      </ToneLocaleProvider>
    );

    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    const circle = svg!.querySelector("circle");
    expect(circle).not.toBeNull();
    expect(Number(circle!.getAttribute("r"))).toBeGreaterThan(0);
    expect(Number.isFinite(Number(circle!.getAttribute("cx")))).toBe(true);
    expect(Number.isFinite(Number(circle!.getAttribute("cy")))).toBe(true);
  });

  it("resolves exact tapped index on pointerdown/click without focus jumping to index 0, preserves touch selection, and obeys controlled ToneChartSyncProvider", () => {
    const labels = ["01", "02", "03", "04", "05"];
    const clicked: Array<{ index: number; label: string }> = [];

    function ControlledSyncedPair() {
      const [activeIdx, setActiveIdx] = React.useState<number | null>(null);
      const [pinnedIdx, setPinnedIdx] = React.useState<number | null>(null);
      return (
        <ToneLocaleProvider locale="en">
          <ToneChartSyncProvider
            activeIndex={activeIdx ?? pinnedIdx}
            onActiveIndexChange={(idx) => setActiveIdx(idx)}
          >
            <button type="button" onClick={() => setPinnedIdx(3)}>
              Pin 04
            </button>
            <button
              type="button"
              onClick={() => {
                setPinnedIdx(null);
                setActiveIdx(null);
              }}
            >
              Reset
            </button>
            <ToneLineAreaChart
              ariaLabel="Synced line"
              labels={labels}
              syncId="test-sync"
              series={[
                { id: "p95", label: "P95", data: [78, 70, 62, 54, 46] },
                { id: "p50", label: "P50", data: [44, 40, 36, 32, 28], dashed: true },
              ]}
              onPointClick={(p) => {
                clicked.push({ index: p.index, label: p.label });
                setPinnedIdx(p.index);
              }}
            />
            <ToneBarChart
              ariaLabel="Synced bar"
              labels={labels}
              syncId="test-sync"
              series={[{ id: "ops", label: "OPS", data: [20, 40, 60, 80, 100] }]}
              onPointClick={(p) => {
                clicked.push({ index: p.index, label: p.label });
                setPinnedIdx(p.index);
              }}
            />
          </ToneChartSyncProvider>
        </ToneLocaleProvider>
      );
    }

    const { container } = render(<ControlledSyncedPair />);
    const lineSvg = screen.getByRole("img", { name: "Synced line" });
    const barSvg = screen.getByRole("img", { name: "Synced bar" });

    // Dashed series keeps its stroke-dasharray intact
    const dashedPaths = Array.from(lineSvg.querySelectorAll("path")).filter(
      (p) => p.getAttribute("stroke-dasharray") === "4 4"
    );
    expect(dashedPaths.length).toBeGreaterThan(0);

    // Mock SVG bounding rect so clientX maps deterministically to default width=440 (padLeft=48, plotW=376)
    const mockRect = () =>
      ({
        left: 0,
        top: 0,
        right: 440,
        bottom: 224,
        width: 440,
        height: 224,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }) as DOMRect;
    vi.spyOn(lineSvg, "getBoundingClientRect").mockImplementation(mockRect);
    vi.spyOn(barSvg, "getBoundingClientRect").mockImplementation(mockRect);

    // Touch tap directly at index 3 ("04"): x = padLeft (48) + 3/4 * plotW (376) = 330
    fireEvent.pointerDown(lineSvg, {
      clientX: 330,
      clientY: 80,
      pointerType: "touch",
      pointerId: 1,
    });
    fireEvent.focus(lineSvg);
    fireEvent.pointerUp(lineSvg, { clientX: 330, clientY: 80, pointerType: "touch", pointerId: 1 });
    fireEvent.pointerLeave(lineSvg, {
      clientX: 330,
      clientY: 80,
      pointerType: "touch",
      pointerId: 1,
    });
    fireEvent.click(lineSvg, { clientX: 330, clientY: 80 });

    // Exact tapped point "04" (index 3) is clicked and synced — NOT clobbered to index 0 ("01")
    expect(clicked).toEqual([{ index: 3, label: "04" }]);
    const liveRegions = Array.from(container.querySelectorAll('[aria-live="polite"]')).map(
      (el) => el.textContent
    );
    expect(liveRegions.some((t) => t?.includes("04: P95 54"))).toBe(true);
    expect(liveRegions.some((t) => t?.includes("04: OPS 80"))).toBe(true);

    // Controlled reset clears synced channels even after named channel interaction
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    const clearedRegions = Array.from(container.querySelectorAll('[aria-live="polite"]')).map(
      (el) => el.textContent
    );
    expect(clearedRegions.every((t) => t === "")).toBe(true);

    // Controlled programmatic pin activates synced charts on named channel
    fireEvent.click(screen.getByRole("button", { name: "Pin 04" }));
    const pinnedRegions = Array.from(container.querySelectorAll('[aria-live="polite"]')).map(
      (el) => el.textContent
    );
    expect(pinnedRegions.some((t) => t?.includes("04: P95 54"))).toBe(true);
    expect(pinnedRegions.some((t) => t?.includes("04: OPS 80"))).toBe(true);
  });

  it("toggles active slice inspection on click/tap in ToneDonutChart", () => {
    const { container } = render(
      <ToneLocaleProvider locale="en">
        <ToneDonutChart
          showLegend={false}
          centerValue="90/9/1"
          segments={[
            { id: "canvas", label: "Canvas", value: 90 },
            { id: "ink", label: "Ink", value: 9 },
            { id: "accent", label: "Accent", value: 1 },
          ]}
        />
      </ToneLocaleProvider>
    );

    expect(container.textContent).toContain("90/9/1");
    const circles = container.querySelectorAll("svg circle");
    // circles[0] is background track; circles[2] is second segment ("Ink", value 9)
    fireEvent.click(circles[2]!);
    expect(container.textContent).toContain("Ink");
    expect(container.textContent).toContain("9%");
    // Clicking the same segment again clears inspection back to centerValue
    fireEvent.click(circles[2]!);
    expect(container.textContent).toContain("90/9/1");
  });
});

describe("11. AI safety: javascript: href blocking and circular + BigInt ToolCallCard serialization", () => {
  it("blocks javascript: URLs in ToneStreamMarkdown (markdown links & citations) and ToneCitationChip", async () => {
    const user = userEvent.setup();

    const { container } = render(
      <ToneLocaleProvider locale="en">
        <ToneStreamMarkdown
          mode="static"
          linkSafety={{ enabled: false }}
          citations={[
            {
              id: "bad-cite",
              index: 1,
              title: "Malicious Citation",
              domain: "evil.example",
              url: "javascript:alert(1)",
              excerpt: "Should not render an executable link.",
            },
            {
              id: "safe-cite",
              index: 2,
              title: "Safe Spec",
              domain: "tonenote.dev",
              url: "https://tonenote.chendahuang.com/en/guidelines",
              excerpt: "Valid HTTPS citation.",
            },
          ]}
        >
          {
            "Check [Bad Link](javascript:alert(1)) and [Safe Link](https://example.com/docs) [1] [2]"
          }
        </ToneStreamMarkdown>

        <ToneCitationChip
          source={{
            id: "chip-xss",
            index: 3,
            title: "XSS Chip",
            domain: "evil.example",
            url: "javascript:alert(document.cookie)",
            excerpt: "Unsafe protocol blocked",
          }}
        />
      </ToneLocaleProvider>
    );

    // Trigger hover cards on citations [1], [2], and [3] and wait for their portals to render
    await user.hover(screen.getByRole("button", { name: "[1]" }));
    await screen.findByText("Malicious Citation");
    await user.unhover(screen.getByRole("button", { name: "[1]" }));

    await user.hover(screen.getByRole("button", { name: "[3]" }));
    await screen.findByText("XSS Chip");

    const allLinks = Array.from(document.querySelectorAll("a"));
    for (const a of allLinks) {
      const href = (a.getAttribute("href") ?? "").trim().toLowerCase();
      expect(href.startsWith("javascript:")).toBe(false);
    }

    const safeLink = container.querySelector('a[href="https://example.com/docs"]');
    expect(safeLink).not.toBeNull();

    // Hover safe citation [2] and confirm valid https:// link renders inside its hover card
    await user.hover(screen.getByRole("button", { name: "[2]" }));
    await screen.findByText("Safe Spec");
    expect(
      document.querySelector('a[href="https://tonenote.chendahuang.com/en/guidelines"]')
    ).not.toBeNull();
  });

  it("expands ToneToolCallCard JSON payload safely with circular references and BigInt values", async () => {
    const user = userEvent.setup();

    const circularInput: Record<string, unknown> = {
      traceId: 9007199254740993n,
      label: "query",
    };
    circularInput.self = circularInput;

    const circularOutput: Record<string, unknown> = {
      rows: 42n,
    };
    circularOutput.cycle = circularOutput;

    render(
      <ToneLocaleProvider locale="en">
        <ToneToolCallCard
          toolName="inspect_graph"
          status="success"
          input={circularInput}
          output={circularOutput}
          defaultExpanded
        />
      </ToneLocaleProvider>
    );

    const toggleIoBtn = screen.getByRole("button", { name: /Parameters \/ Output \(JSON\)/i });
    await user.click(toggleIoBtn);

    const pres = Array.from(document.querySelectorAll("pre"));
    const combinedText = pres.map((p) => p.textContent ?? "").join("\n");
    expect(combinedText).toContain("[Circular]");
    expect(combinedText).toContain("9007199254740993n");
    expect(combinedText).toContain("42n");
  });
});

describe("12. English locale full-chain zero-CJK verification", () => {
  it("renders all 8 localized widgets under <ToneLocaleProvider locale='en'> with zero Chinese characters", async () => {
    const user = userEvent.setup();

    const { container } = render(
      <ToneLocaleProvider locale="en">
        <ToneFileDropzone
          files={[
            { id: "f1", name: "spec.pdf", size: "1.2 MB", progress: 100, status: "done" },
            { id: "f2", name: "draft.png", size: "420 KB", progress: 0, status: "queued" },
            {
              id: "f3",
              name: "broken.csv",
              size: "80 KB",
              progress: 12,
              status: "error",
              error: "Upload failed",
            },
          ]}
          maxSizeBytes={5 * 1024 * 1024}
          maxFiles={5}
          onRemoveFile={() => {}}
          onRetryFile={() => {}}
        />
        <ToneCombobox
          multiple
          options={[
            { value: "en1", label: "Design Tokens" },
            { value: "en2", label: "Spatial Motion" },
          ]}
          defaultValue={["en1"]}
        />
        <TonePullRefresh onRefresh={() => {}}>
          <p>Feed item content</p>
        </TonePullRefresh>
        <ToneSplitPane
          collapsible
          firstLabel="Navigation"
          secondLabel="Canvas"
          first={<div>Sidebar content</div>}
          second={<div>Main panel content</div>}
        />
        <ToneMobileHeader title="Overview" subtitle="Live telemetry" onBack={() => {}} />
        <ToneTokenMeter
          usedTokens={32_000}
          maxTokens={128_000}
          cacheHitRate={0.85}
          estimatedCostUsd={0.14}
        />
        <ToneRating defaultValue={4} showValue />
        <ToneEditorialPortalBlock />
      </ToneLocaleProvider>
    );

    // Open the combobox so portalized search input / listbox strings are also audited
    const comboboxTrigger = screen.getByRole("combobox");
    await user.click(comboboxTrigger);
    await screen.findByRole("listbox");

    // Audit visible text content across document.body (includes portals)
    const bodyText = document.body.textContent ?? "";
    expect(bodyText).not.toMatch(CJK_RE);

    // Audit accessibility & user-facing attributes across every element in document.body
    const attrsToCheck = ["aria-label", "placeholder", "title", "alt"];
    for (const el of Array.from(document.body.querySelectorAll("*"))) {
      for (const attr of attrsToCheck) {
        const val = el.getAttribute(attr);
        if (val) {
          expect(val, `Unexpected CJK in ${el.tagName}[${attr}="${val}"]`).not.toMatch(CJK_RE);
        }
      }
    }

    expect(container.textContent).toContain("Drop files here or click to browse");
  });
});

describe("13. ToneWheelPicker pointer drag, desktop wheel stepping, gentle trackpad nudges & keyboard navigation", () => {
  const wheelColumns = [
    {
      id: "hour",
      label: "Hour",
      options: [
        { value: "07", label: "07" },
        { value: "08", label: "08" },
        { value: "09", label: "09" },
        { value: "10", label: "10", disabled: true },
        { value: "11", label: "11" },
        { value: "12", label: "12" },
      ],
    },
  ] as const;

  it("supports discrete mouse wheel notches, gentle trackpad nudges, pointer drag, clicks, and keyboard skipping disabled items", async () => {
    const onChange = vi.fn();
    render(
      <ToneLocaleProvider locale="en">
        <ToneWheelPicker
          columns={wheelColumns}
          defaultValue={["09"]}
          itemHeight={34}
          visibleCount={5}
          haptic={false}
          onChange={onChange}
        />
      </ToneLocaleProvider>
    );

    const listbox = screen.getByRole("listbox", { name: "Hour" });
    // Regression guard: never pair scroll-smooth with snap-y snap-mandatory
    expect(listbox.className).not.toContain("scroll-smooth");
    expect(listbox.className).toContain("cursor-grab");
    expect(listbox.scrollTop).toBe(68); // index 2 * 34px

    // 1. Discrete mouse wheel notch down (+100px) skips disabled "10" and lands on "11"
    const wheelDown = new WheelEvent("wheel", {
      deltaY: 100,
      deltaMode: 0,
      bubbles: true,
      cancelable: true,
    });
    act(() => {
      listbox.dispatchEvent(wheelDown);
    });
    expect(wheelDown.defaultPrevented).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(["11"], 0);

    // 2. Discrete mouse wheel notch up (-100px) skips disabled "10" back to "09"
    act(() => {
      listbox.dispatchEvent(
        new WheelEvent("wheel", { deltaY: -100, deltaMode: 0, bubbles: true, cancelable: true })
      );
    });
    expect(onChange).toHaveBeenLastCalledWith(["09"], 0);

    // 3. Gentle trackpad nudge (-10px < half row 17px) settles 1 step up to "08" instead of snapping back
    vi.useFakeTimers();
    try {
      listbox.scrollTop = 68;
      act(() => {
        listbox.dispatchEvent(
          new WheelEvent("wheel", { deltaY: -10, deltaMode: 0, bubbles: true, cancelable: true })
        );
      });
      act(() => {
        vi.advanceTimersByTime(140);
      });
      expect(onChange).toHaveBeenLastCalledWith(["08"], 0);
    } finally {
      vi.useRealTimers();
    }

    // 4. Desktop mouse pointer drag up (-102px => +3 rows from index 1 -> index 4 "11")
    listbox.scrollTop = 34;
    act(() => {
      fireEvent.pointerDown(listbox, {
        button: 0,
        pointerId: 1,
        pointerType: "mouse",
        clientY: 200,
      });
      window.dispatchEvent(
        new PointerEvent("pointermove", {
          pointerId: 1,
          pointerType: "mouse",
          clientY: 98,
          bubbles: true,
          cancelable: true,
        })
      );
      window.dispatchEvent(
        new PointerEvent("pointerup", {
          pointerId: 1,
          pointerType: "mouse",
          clientY: 98,
          bubbles: true,
        })
      );
    });
    expect(onChange).toHaveBeenLastCalledWith(["11"], 0);

    // 5. Keyboard ArrowUp / ArrowDown / Home / End skip disabled option cleanly
    fireEvent.keyDown(listbox, { key: "ArrowUp" });
    expect(onChange).toHaveBeenLastCalledWith(["09"], 0);

    fireEvent.keyDown(listbox, { key: "ArrowDown" });
    expect(onChange).toHaveBeenLastCalledWith(["11"], 0);

    fireEvent.keyDown(listbox, { key: "Home" });
    expect(onChange).toHaveBeenLastCalledWith(["07"], 0);

    fireEvent.keyDown(listbox, { key: "End" });
    expect(onChange).toHaveBeenLastCalledWith(["12"], 0);
  });
});

describe("ToneLocaleSwitcher centered dialog, menu, and inline selection", () => {
  it("opens the centered dialog with script glyph tiles, switches locale on click, and stays free of search clutter by default", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    function LocaleHarness() {
      const [val, setVal] = React.useState("zh");
      return (
        <ToneLocaleSwitcher
          value={val}
          onValueChange={(next) => {
            setVal(next);
            onValueChange(next);
          }}
          variant="outline"
          presentation="dialog"
          triggerDataId="test"
          panelDataId="test"
        />
      );
    }

    render(<LocaleHarness />);
    const trigger = screen.getByRole("button");
    expect(trigger.textContent).toContain("简体中文");

    await user.click(trigger);

    const jaOption = await screen.findByRole("radio", { name: "日本語" });
    expect(screen.queryByRole("textbox")).toBeNull();

    await user.click(jaOption);
    expect(onValueChange).toHaveBeenCalledWith("ja");
    await waitFor(() => {
      expect(trigger.textContent).toContain("日本語");
    });
  });

  it("supports anchored menu presentation when presentation='menu' is requested", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <ToneLocaleSwitcher
        defaultValue="en"
        onValueChange={onValueChange}
        variant="ghost"
        presentation="menu"
      />
    );

    await user.click(screen.getByRole("button"));
    const koOption = await screen.findByRole("menuitemradio", { name: "한국어" });
    await user.click(koOption);
    expect(onValueChange).toHaveBeenCalledWith("ko");
  });

  it("supports anchored non-modal dropdown popover presentation", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <ToneLocaleSwitcher
        defaultValue="zh"
        onValueChange={onValueChange}
        variant="glyph"
        presentation="popover"
      />
    );

    const trigger = screen.getByRole("button");
    expect(trigger.textContent).toContain("简");
    await user.click(trigger);

    const deOption = await screen.findByRole("radio", { name: "Deutsch" });
    await user.click(deOption);
    expect(onValueChange).toHaveBeenCalledWith("de");
    await waitFor(() => {
      expect(trigger.textContent).toContain("ß");
    });
  });

  it("supports segmented direct toggle without opening a modal", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <ToneLocaleSwitcher defaultValue="en" onValueChange={onValueChange} variant="segmented" />
    );

    const zhRadio = screen.getByRole("radio", { name: "中" });
    await user.click(zhRadio);
    expect(onValueChange).toHaveBeenCalledWith("zh");
    expect(zhRadio.getAttribute("aria-checked")).toBe("true");
  });

  it("supports inline radiogroup switching without a popup", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(<ToneLocaleSwitcher defaultValue="en" onValueChange={onValueChange} variant="inline" />);
    const frRadio = screen.getByRole("radio", { name: "Français" });
    await user.click(frRadio);

    expect(onValueChange).toHaveBeenCalledWith("fr");
    expect(frRadio.getAttribute("aria-checked")).toBe("true");
  });
});

describe("ToneColorPicker format switching (HEX / RGB / OKLCH)", () => {
  it("switches between HEX, RGB, and OKLCH formats and commits values in the active format", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <ToneLocaleProvider locale="en">
        <ToneColorPicker
          defaultValue="#F76B15"
          defaultFormat="hex"
          showAlpha={false}
          showCopy={false}
          swatches={[]}
          onChange={onChange}
          aria-label="Custom OKLCH color"
        />
      </ToneLocaleProvider>
    );

    const trigger = screen.getByRole("button", { name: "Custom OKLCH color" });
    expect(trigger.textContent).toContain("#F76B15");

    await user.click(trigger);

    const hexRadio = await screen.findByRole("radio", { name: "HEX" });
    const rgbRadio = screen.getByRole("radio", { name: "RGB" });
    const oklchRadio = screen.getByRole("radio", { name: "OKLCH" });
    const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Color value input" });

    expect(hexRadio.getAttribute("aria-checked")).toBe("true");
    expect(input.value).toBe("#F76B15");

    await user.click(rgbRadio);
    expect(rgbRadio.getAttribute("aria-checked")).toBe("true");
    expect(input.value).toBe("rgb(247, 107, 21)");
    expect(trigger.textContent).toContain("rgb(247, 107, 21)");

    await user.click(oklchRadio);
    expect(oklchRadio.getAttribute("aria-checked")).toBe("true");
    expect(input.value).toMatch(/^oklch\(/);

    fireEvent.change(input, { target: { value: "rgb(11, 127, 255)" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange).toHaveBeenLastCalledWith(expect.stringMatching(/^oklch\(/));
  });

  it("never freezes format switching if format is passed without onFormatChange, and hides switcher for single-item formats", async () => {
    const user = userEvent.setup();

    render(
      <ToneLocaleProvider locale="en">
        <ToneColorPicker
          defaultValue="#F76B15"
          format="hex"
          showAlpha={false}
          aria-label="Fallback format picker"
        />
        <ToneColorPicker
          defaultValue="#F76B15"
          formats={["hex"]}
          showAlpha={false}
          aria-label="Hex only picker"
        />
      </ToneLocaleProvider>
    );

    const fallbackTrigger = screen.getByRole("button", { name: "Fallback format picker" });
    await user.click(fallbackTrigger);

    const rgbRadio = await screen.findByRole("radio", { name: "RGB" });
    await user.click(rgbRadio);
    expect(rgbRadio.getAttribute("aria-checked")).toBe("true");
    expect(fallbackTrigger.textContent).toContain("rgb(247, 107, 21)");

    // Close first popover and open hex-only picker
    await user.click(fallbackTrigger);
    const hexOnlyTrigger = screen.getByRole("button", { name: "Hex only picker" });
    await user.click(hexOnlyTrigger);
    expect(screen.queryByRole("radiogroup", { name: "Color format" })).toBeNull();
  });
});
