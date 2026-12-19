// @vitest-environment happy-dom

import { ToneStreamMarkdown } from "@registry/systems/brands/tone/modules/ai-stream";
import { ToneAvatar } from "@registry/systems/brands/tone/modules/avatar";
import { ToneEmptyState } from "@registry/systems/brands/tone/modules/empty-state";
import { ToneGlass, ToneGlassPill } from "@registry/systems/brands/tone/modules/glass";
import {
  ToneFloatingDock,
  TonePullRefresh,
  ToneSwipeRow,
} from "@registry/systems/brands/tone/modules/mobile";
import { ToneNotificationCenter } from "@registry/systems/brands/tone/modules/patterns";
import {
  resolveBaseUiButtonTrigger,
  ToneLocaleProvider,
  TonePortalProvider,
} from "@registry/systems/brands/tone/modules/portal";
import {
  ToneGlassSurfaceProvider,
  useToneGlassContext,
} from "@registry/systems/brands/tone/modules/runtime";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneDialog } from "@registry/systems/brands/tone/modules/ui/dialog";
import { ToneKpiCard } from "@registry/systems/brands/tone/modules/ui/kpi-card";
import { ToneMorphCard } from "@registry/systems/brands/tone/modules/ui/morph-card";
import { TonePopover } from "@registry/systems/brands/tone/modules/ui/popover";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSelect } from "@registry/systems/brands/tone/modules/ui/select";
import { ToneStatefulButton } from "@registry/systems/brands/tone/modules/ui/stateful-button";
import { ToneTabs } from "@registry/systems/brands/tone/modules/ui/tabs";
import { ToneTooltip, ToneTooltipProvider } from "@registry/systems/brands/tone/modules/ui/tooltip";
import { ToneWheelPicker } from "@registry/systems/brands/tone/modules/ui/wheel-picker";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";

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

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function flushRaf(): Promise<void> {
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => resolve());
    });
  });
}

describe("1. Modal stack Escape arbitration, IME safety, and Dialog parity", () => {
  it("ignores Escape during active CJK IME composition inside ToneDialog", () => {
    const onClose = vi.fn();
    render(
      <ToneDialog open onClose={onClose} title="IME Dialog">
        <input aria-label="Name" />
      </ToneDialog>
    );

    const imeEsc = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });
    Object.defineProperty(imeEsc, "isComposing", { value: true });
    window.dispatchEvent(imeEsc);

    expect(onClose).not.toHaveBeenCalled();
  });

  it("does not swallow Escape for child controls when closeOnEscape is false", () => {
    const onClose = vi.fn();
    const childEsc = vi.fn();

    render(
      <ToneDialog open onClose={onClose} closeOnEscape={false} title="Locked Dialog">
        <input
          aria-label="Editable"
          onKeyDown={(e) => {
            if (e.key === "Escape") childEsc();
          }}
        />
      </ToneDialog>
    );

    const input = screen.getByLabelText("Editable");
    fireEvent.keyDown(input, { key: "Escape" });

    expect(onClose).not.toHaveBeenCalled();
    expect(childEsc).toHaveBeenCalledTimes(1);
  });

  it("supports onOpenChange(false) alongside onClose and includes keyboard-inset padding", () => {
    const onOpenChange = vi.fn();
    render(
      <ToneDialog open onOpenChange={onOpenChange} title="OpenChange Dialog">
        <p>Body</p>
      </ToneDialog>
    );

    const viewport = document.querySelector(".fixed.inset-0.flex.items-center.justify-center");
    expect(viewport?.className).toContain("--tone-keyboard-inset");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("closes nested TonePopover before parent ToneDialog on Escape", async () => {
    const onDialogClose = vi.fn();
    const onPopoverOpenChange = vi.fn();

    render(
      <ToneDialog open onClose={onDialogClose} title="Parent Modal">
        <TonePopover
          open
          onOpenChange={onPopoverOpenChange}
          trigger={<ToneButton>Open Popover</ToneButton>}
        >
          <div>Popover Content</div>
        </TonePopover>
      </ToneDialog>
    );

    await waitFor(() => {
      expect(screen.getByText("Popover Content")).toBeTruthy();
    });

    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(onDialogClose).not.toHaveBeenCalled();
  });
});

describe("2. Shared pill-scrub hook: idle zero-listeners, touch-pan-y, and deduplicated onChange", () => {
  it("registers zero idle window pointermove listeners and uses touch-pan-y", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const onTabChange = vi.fn();
    const onSegChange = vi.fn();
    const onDockChange = vi.fn();

    render(
      <div>
        <ToneTabs
          value="a"
          onChange={onTabChange}
          items={[
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" },
          ]}
        />
        <ToneSegmentedControl
          value="one"
          onChange={onSegChange}
          options={[
            { value: "one", label: "One" },
            { value: "two", label: "Two" },
          ]}
        />
        <ToneFloatingDock
          activeId="home"
          onChange={onDockChange}
          items={[
            { id: "home", label: "Home", icon: <span /> },
            { id: "inbox", label: "Inbox", icon: <span /> },
          ]}
        />
      </div>
    );

    const pointerMoveCalls = addSpy.mock.calls.filter(([eventName]) => eventName === "pointermove");
    expect(pointerMoveCalls).toHaveLength(0);

    const [tabsList, dockList] = screen.getAllByRole("tablist");
    expect(tabsList?.className).toContain("overflow-x-auto");
    expect(tabsList?.className).not.toContain("touch-pan-y");
    expect(tabsList?.className).not.toContain("touch-none");
    expect(dockList?.className).toContain("touch-pan-y");
    expect(dockList?.className).not.toContain("touch-none");

    const radiogroup = screen.getByRole("radiogroup");
    expect(radiogroup.className).toContain("touch-pan-y");
    expect(radiogroup.className).not.toContain("touch-none");

    fireEvent.click(screen.getByRole("radio", { name: "One" }));
    expect(onSegChange).not.toHaveBeenCalled();
  });
});

describe("3. Unified ToneGlassSurfaceProvider tier resolution", () => {
  it("overrides ancestor bar tier with floating inside nested overlays and drops isInsideLens", () => {
    let observed: Record<string, unknown> | null = null;
    function Probe() {
      const ctx = useToneGlassContext();
      observed = ctx as unknown as Record<string, unknown>;
      return <span data-testid="probe">{ctx.tier}</span>;
    }

    render(
      <ToneGlass tier="bar">
        <ToneGlassSurfaceProvider tier="floating">
          <Probe />
        </ToneGlassSurfaceProvider>
      </ToneGlass>
    );

    expect(screen.getByTestId("probe").textContent).toBe("floating");
    expect(observed).toMatchObject({
      tier: "floating",
      insideGlass: true,
      isInsideBar: false,
      isInsideFloating: true,
    });
    expect("isInsideLens" in (observed ?? {})).toBe(false);
  });
});

describe("4. Accessibility: background inert, SwipeRow, PullRefresh, listbox options, and keyboard cards", () => {
  it("sets and restores ref-counted background inert on siblings for ToneMorphCard", async () => {
    function Harness() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <main data-testid="bg-main">Background Content</main>
          <ToneMorphCard
            id="card-1"
            title="Morph"
            summary="Summary"
            detail="Detail"
            open={open}
            onOpenChange={setOpen}
          />
          <button type="button" onClick={() => setOpen((v) => !v)}>
            Toggle Morph
          </button>
        </>
      );
    }

    render(<Harness />);
    const main = screen.getByTestId("bg-main");
    expect(main.getAttribute("aria-hidden")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Toggle Morph" }));
    await act(async () => {
      await flushRaf();
    });
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(main.closest('[aria-hidden="true"]')).toBeTruthy();
    expect(main.closest("[inert]")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /^(?:Close|关闭)$/ }));
    await act(async () => {
      await flushRaf();
    });
    expect(main.closest('[aria-hidden="true"]')).toBeNull();
    expect(main.closest("[inert]")).toBeNull();
  });

  it("renders valid ARIA group semantics on ToneSwipeRow and accessible refresh button on TonePullRefresh", () => {
    const onRefresh = vi.fn();
    render(
      <ToneLocaleProvider locale="en">
        <ToneSwipeRow actions={[{ id: "del", label: "Delete", onClick: vi.fn() }]}>
          <div>Row Body</div>
        </ToneSwipeRow>
        <TonePullRefresh onRefresh={onRefresh}>
          <div>Feed Item</div>
        </TonePullRefresh>
      </ToneLocaleProvider>
    );

    const swipeGroup = screen.getByRole("group");
    expect(swipeGroup.getAttribute("aria-expanded")).toBeNull();

    const refreshBtn = screen.getByRole("button", { name: "Refresh content" });
    fireEvent.click(refreshBtn);
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });

  it("pairs tabIndex=-1 with Arrow/Enter keyboard navigation in mobile ToneSelect and ToneWheelPicker", () => {
    const onSelect = vi.fn();
    render(
      <TonePortalProvider inline>
        <ToneLocaleProvider locale="en">
          <ToneSelect
            forceMobileSheet
            value="a"
            onValueChange={onSelect}
            options={[
              { value: "a", label: "Alpha" },
              { value: "b", label: "Beta" },
            ]}
          />
          <ToneWheelPicker
            columns={[
              {
                id: "col",
                label: "Unit",
                options: [
                  { value: "1", label: "One" },
                  { value: "2", label: "Two" },
                ],
              },
            ]}
          />
        </ToneLocaleProvider>
      </TonePortalProvider>
    );

    const wheelOptions = screen.getAllByRole("option");
    for (const opt of wheelOptions) {
      expect(opt.getAttribute("tabindex")).toBe("-1");
      expect((opt as HTMLElement).style.height).toBe("44px");
    }

    fireEvent.click(screen.getByRole("combobox"));
    const listboxes = screen.getAllByRole("listbox");
    const sheetListbox = listboxes.find((el) => el.getAttribute("aria-label") === "Select...");
    expect(sheetListbox).toBeTruthy();
    expect(sheetListbox?.getAttribute("tabindex")).toBe("0");

    fireEvent.keyDown(sheetListbox!, { key: "ArrowDown" });
    fireEvent.keyDown(sheetListbox!, { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith("b");
  });

  it("supports keyboard Enter activation on ToneNotificationCenter items", async () => {
    const onSelectItem = vi.fn();
    render(
      <ToneLocaleProvider locale="en">
        <ToneNotificationCenter
          onSelectItem={onSelectItem}
          items={[
            {
              id: "n1",
              title: "Build succeeded",
              timestamp: "1m",
              read: false,
              category: "system",
            },
          ]}
        />
      </ToneLocaleProvider>
    );

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Notifications (1 unread)" }));
    const titleEl = await screen.findByText("Build succeeded");
    await act(async () => {
      await flushRaf();
    });
    const itemBtn = titleEl.closest("button");
    expect(itemBtn).toBeTruthy();
    expect(itemBtn?.getAttribute("type")).toBe("button");
    expect(itemBtn?.closest('[role="button"]')).toBeNull();
    itemBtn!.focus();
    expect(document.activeElement).toBe(itemBtn);
    await user.keyboard("{Enter}");
    expect(onSelectItem).toHaveBeenCalledTimes(1);
  });
});

describe("5. ToneButton render prop, ToneTooltip stability, ref forwarding, and ToneStreamMarkdown stability", () => {
  it("merges refs, blocks disabled link activation, supports render callbacks, and uses ToneSpinner", () => {
    const outerRef = React.createRef<HTMLButtonElement>();
    const innerRef = React.createRef<HTMLAnchorElement>();
    const linkClick = vi.fn();

    render(
      <div>
        <ToneButton
          ref={outerRef}
          disabled
          render={
            <a ref={innerRef} href="https://example.com" onClick={linkClick}>
              Disabled Link
            </a>
          }
        />
        <ToneButton
          loading
          render={(props, state) => (
            <div data-testid="fn-render" data-state-loading={String(state.loading)} {...props} />
          )}
        >
          Saving
        </ToneButton>
      </div>
    );

    expect(outerRef.current).toBeInstanceOf(HTMLAnchorElement);
    expect(innerRef.current).toBe(outerRef.current);
    expect(innerRef.current?.getAttribute("href")).toBeNull();
    expect(innerRef.current?.getAttribute("tabindex")).toBe("-1");

    fireEvent.click(innerRef.current!);
    expect(linkClick).not.toHaveBeenCalled();

    const fnNode = screen.getByTestId("fn-render");
    expect(fnNode.getAttribute("data-state-loading")).toBe("true");
    expect(fnNode.querySelector("svg.tone-spinner")).toBeTruthy();
  });

  it("keeps child DOM node identity across ToneTooltip disabled toggles", () => {
    function Harness() {
      const [disabled, setDisabled] = React.useState(true);
      return (
        <ToneTooltipProvider>
          <ToneTooltip disabled={disabled} content="Helpful hint">
            <input data-testid="stable-input" defaultValue="keep-me" />
          </ToneTooltip>
          <button type="button" onClick={() => setDisabled((v) => !v)}>
            Toggle Tooltip
          </button>
        </ToneTooltipProvider>
      );
    }

    render(<Harness />);
    const inputBefore = screen.getByTestId("stable-input");
    fireEvent.click(screen.getByRole("button", { name: "Toggle Tooltip" }));
    const inputAfter = screen.getByTestId("stable-input");
    expect(inputAfter).toBe(inputBefore);
  });

  it("forwards refs across core primitives and recognizes Copy/Stateful buttons in trigger resolver", () => {
    const avatarRef = React.createRef<HTMLSpanElement>();
    const copyRef = React.createRef<HTMLButtonElement>();
    const statefulRef = React.createRef<HTMLButtonElement>();
    const kpiRef = React.createRef<HTMLDivElement>();
    const emptyRef = React.createRef<HTMLDivElement>();
    const pillRef = React.createRef<HTMLDivElement>();

    render(
      <div>
        <ToneAvatar ref={avatarRef} name="Ada Lovelace" />
        <ToneCopyButton ref={copyRef} value="hello" label="Copy" />
        <ToneStatefulButton ref={statefulRef} idleLabel="Deploy" status="loading" />
        <ToneKpiCard ref={kpiRef} label="Latency" value="12ms" />
        <ToneEmptyState ref={emptyRef} title="No data" />
        <ToneGlassPill ref={pillRef}>Pill</ToneGlassPill>
      </div>
    );

    expect(avatarRef.current).toBeInstanceOf(HTMLSpanElement);
    expect(copyRef.current).toBeInstanceOf(HTMLButtonElement);
    expect(statefulRef.current).toBeInstanceOf(HTMLButtonElement);
    expect(statefulRef.current?.querySelector("svg.tone-spinner")).toBeTruthy();
    expect(kpiRef.current).toBeInstanceOf(HTMLDivElement);
    expect(emptyRef.current).toBeInstanceOf(HTMLDivElement);
    expect(pillRef.current).toBeInstanceOf(HTMLDivElement);

    expect(resolveBaseUiButtonTrigger(<ToneCopyButton value="x" />).nativeButton).toBe(true);
    expect(resolveBaseUiButtonTrigger(<ToneStatefulButton idleLabel="Go" />).nativeButton).toBe(
      true
    );
  });

  it("keeps cited paragraph DOM node mounted when inline components object changes", () => {
    const citations = [
      {
        id: "c1",
        index: 1,
        title: "Spec",
        domain: "example.com",
        url: "https://example.com",
        excerpt: "Excerpt text",
      },
    ];

    function Harness({ tick }: { tick: number }) {
      return (
        <ToneStreamMarkdown
          citations={citations}
          components={{
            a: ({ children, ...props }) => (
              <a data-tick={tick} {...props}>
                {children}
              </a>
            ),
          }}
        >
          {"Fact one [1]"}
        </ToneStreamMarkdown>
      );
    }

    const { rerender, container } = render(<Harness tick={1} />);
    const pBefore = container.querySelector("p");
    expect(pBefore).toBeTruthy();

    rerender(<Harness tick={2} />);
    const pAfter = container.querySelector("p");
    expect(pAfter).toBe(pBefore);
  });
});
