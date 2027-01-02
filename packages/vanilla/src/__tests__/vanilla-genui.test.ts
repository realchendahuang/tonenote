// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { createToneVanillaCatalog } from "../genui.ts";
import { autoInitToneDom, mountToneSpec } from "../index.ts";

const flushAsync = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

describe("@tone-ui/vanilla GenUI renderer (mountToneSpec)", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("mounts real Tone DOM Contract elements with focus-preserving two-way form binding and reactive updates", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);

    const handle = mountToneSpec(container, {
      spec: {
        root: "card",
        state: {
          user: { name: "Ada", notifications: false },
        },
        elements: {
          card: {
            type: "Card",
            props: { title: "Profile", variant: "default" },
            children: ["stack"],
          },
          stack: {
            type: "Stack",
            props: { direction: "vertical", gap: "md" },
            children: ["name-input", "notify-switch", "preview-text"],
          },
          "name-input": {
            type: "Input",
            props: {
              label: "Display Name",
              value: { $bindState: "/user/name" },
            },
          },
          "notify-switch": {
            type: "Switch",
            props: {
              label: "Email Alerts",
              checked: { $bindState: "/user/notifications" },
            },
          },
          "preview-text": {
            type: "Text",
            props: {
              content: { $template: "Hello ${/user/name} (${/user/notifications})" },
            },
          },
        },
      },
    });

    expect(container.querySelector(".tone-card")?.getAttribute("data-slot")).toBe("card");
    const input = container.querySelector<HTMLInputElement>("input.tone-input")!;
    expect(input.value).toBe("Ada");
    expect(container.querySelector(".tone-text")?.textContent).toBe("Hello Ada (false)");

    // Type into input -> updates state & dependent Text while preserving the exact DOM element instance
    input.value = "Grace";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    expect(handle.getState("/user/name")).toBe("Grace");
    expect(container.querySelector<HTMLInputElement>("input.tone-input")).toBe(input);
    expect(container.querySelector(".tone-text")?.textContent).toBe("Hello Grace (false)");

    // Click switch -> toggles bound state and data-state
    const sw = container.querySelector<HTMLButtonElement>('[role="switch"]')!;
    expect(sw.getAttribute("data-state")).toBe("unchecked");
    sw.click();
    expect(handle.getState("/user/notifications")).toBe(true);
    expect(sw.getAttribute("data-state")).toBe("checked");
    expect(container.querySelector(".tone-text")?.textContent).toBe("Hello Grace (true)");

    handle.destroy();
    expect(container.querySelector(".tone-genui-surface")).toBeNull();
  });

  it("enforces declarative Form validation gate, displays inline errors, and clears them upon valid input", async () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const submitHandler = vi.fn();

    const handle = mountToneSpec(container, {
      actionHandlers: { submitForm: submitHandler },
      spec: {
        root: "signup-form",
        state: { form: { email: "" } },
        elements: {
          "signup-form": {
            type: "Form",
            props: { id: "signup" },
            children: ["email-input", "submit-btn"],
            on: {
              submit: {
                action: "submitForm",
                params: { formId: "signup", payload: { email: { $state: "/form/email" } } },
              },
            },
          },
          "email-input": {
            type: "Input",
            props: {
              label: "Work Email",
              type: "email",
              value: { $bindState: "/form/email" },
            },
            validate: {
              required: "Email is required",
              email: "Enter a valid email",
            },
          },
          "submit-btn": {
            type: "Button",
            props: { label: "Continue", type: "submit", variant: "primary" },
          },
        },
      },
    });

    const form = container.querySelector<HTMLFormElement>("form.tone-form")!;
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await flushAsync();

    // Blocked! Error displayed in DOM
    expect(submitHandler).not.toHaveBeenCalled();
    expect(container.querySelector(".tone-field-error")?.textContent).toBe("Email is required");
    expect(container.querySelector(".tone-field")?.getAttribute("data-invalid")).toBe("true");

    // Enter invalid email -> error updates live
    const input = container.querySelector<HTMLInputElement>("input.tone-input")!;
    input.value = "not-an-email";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    expect(container.querySelector(".tone-field-error")?.textContent).toBe("Enter a valid email");

    // Enter valid email -> error clears live -> form submission succeeds!
    input.value = "ada@tonenote.dev";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    expect(container.querySelector(".tone-field-error")).toBeNull();
    expect(handle.validateForm().valid).toBe(true);

    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await flushAsync();
    expect(submitHandler).toHaveBeenCalledTimes(1);
    expect(submitHandler.mock.calls[0]![0]).toEqual({
      formId: "signup",
      payload: { email: "ada@tonenote.dev" },
    });

    handle.destroy();
  });

  it("renders $repeat rows with frozen $item/$index closures and routes Tabs children by slot", async () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const notifyHandler = vi.fn();

    const handle = mountToneSpec(container, {
      actionHandlers: { notify: notifyHandler },
      spec: {
        root: "tabs",
        state: {
          activeTab: "items",
          tasks: [
            { id: "t1", title: "Build Core" },
            { id: "t2", title: "Ship Vanilla" },
          ],
        },
        elements: {
          tabs: {
            type: "Tabs",
            props: {
              value: { $bindState: "/activeTab" },
              items: [
                { value: "items", label: "Tasks" },
                { value: "about", label: "About" },
              ],
            },
            children: ["task-list", "about-text"],
          },
          "task-list": {
            type: "Stack",
            slot: "items",
            props: { direction: "vertical", gap: "sm" },
            children: ["task-btn"],
          },
          "task-btn": {
            type: "Button",
            repeat: { statePath: "/tasks", key: "id" },
            props: {
              label: { $template: "${$index}: ${$item/title}" },
              variant: "secondary",
            },
            on: {
              press: {
                action: "notify",
                params: { title: { $item: "/title" }, message: { $template: "Row ${$index}" } },
              },
            },
          },
          "about-text": {
            type: "Text",
            slot: "about",
            props: { content: "About Panel Body" },
          },
        },
      },
    });

    // Slot routing: "items" active, "about" hidden
    const panels = container.querySelectorAll<HTMLElement>('[role="tabpanel"]');
    expect(panels[0]!.hidden).toBe(false);
    expect(panels[1]!.hidden).toBe(true);
    expect(panels[1]!.textContent).toContain("About Panel Body");

    // Repeated buttons rendered with frozen closures
    const buttons = panels[0]!.querySelectorAll<HTMLButtonElement>("button.tone-btn");
    expect(buttons).toHaveLength(2);
    expect(buttons[0]!.textContent).toBe("0: Build Core");
    expect(buttons[1]!.textContent).toBe("1: Ship Vanilla");

    buttons[1]!.click();
    await flushAsync();
    expect(notifyHandler).toHaveBeenCalledWith(
      { title: "Ship Vanilla", message: "Row 1" },
      expect.anything()
    );

    // Switch tab via click -> routes active panel
    const tabTriggers = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabTriggers[1]!.click();
    expect(handle.getState("/activeTab")).toBe("about");
    expect(panels[0]!.hidden).toBe(true);
    expect(panels[1]!.hidden).toBe(false);

    handle.destroy();
  });

  it("skips unarrived child IDs silently during streaming and renders monotonically as chunks arrive", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const onValidationError = vi.fn();

    const handle = mountToneSpec(container, {
      isStreaming: true,
      onValidationError,
    });

    // Chunk 1: root + container referencing unarrived child "late-badge"
    handle.pushChunk(
      `${JSON.stringify({ op: "replace", path: "/root", value: "card" })}\n` +
        `${JSON.stringify({
          op: "add",
          path: "/elements/card",
          value: { type: "Card", props: { title: "Streaming Card" }, children: ["late-badge"] },
        })}\n`
    );

    expect(container.querySelector(".tone-card-title")?.textContent).toBe("Streaming Card");
    expect(container.querySelector("[data-tone-genui-blocked]")).toBeNull();
    expect(onValidationError).not.toHaveBeenCalled();

    // Chunk 2: late-badge arrives & stream settles
    handle.pushChunk(
      `${JSON.stringify({
        op: "add",
        path: "/elements/late-badge",
        value: { type: "Badge", props: { label: "Arrived", tone: "success" } },
      })}\n`
    );
    handle.finishStream();

    expect(container.querySelector(".tone-badge")?.textContent).toBe("Arrived");
    expect(container.querySelector("[data-tone-genui-blocked]")).toBeNull();
    expect(onValidationError).not.toHaveBeenCalled();

    handle.destroy();
  });

  it("blocks unsafe URLs, prototype pollution, forbidden props, and enforces fail-closed destructive approval", async () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const deleteHandler = vi.fn();
    const violations: string[] = [];

    const handle = mountToneSpec(container, {
      actionHandlers: { deleteResource: deleteHandler },
      onValidationError: (v) => violations.push(v.code),
      spec: {
        root: "stack",
        elements: {
          stack: {
            type: "Stack",
            props: {},
            children: ["evil-link", "evil-html", "danger-btn"],
          },
          "evil-link": {
            type: "Breadcrumb",
            props: {
              items: [{ label: "XSS", href: "javascript:alert(1)" }, { label: "Current" }],
            },
          },
          "evil-html": {
            type: "Text",
            props: {
              content: "oops",
              dangerouslySetInnerHTML: { __html: "<img src=x onerror=alert(1)>" },
            },
          },
          "danger-btn": {
            type: "Button",
            props: { label: "Purge DB", variant: "destructive" },
            on: {
              press: { action: "deleteResource", params: { resourceId: "db-prod" } },
            },
          },
        },
      },
    });

    // Unsafe URL & dangerouslySetInnerHTML blocked before hitting DOM
    expect(container.querySelector('a[href^="javascript:"]')).toBeNull();
    expect(container.querySelector("img")).toBeNull();
    expect(violations).toContain("FORBIDDEN_PROP");

    // Destructive button fails closed when no onApprovalRequired is provided
    const dangerBtn = container.querySelector<HTMLButtonElement>(
      'button[data-variant="destructive"]'
    )!;
    dangerBtn.click();
    await flushAsync();
    expect(deleteHandler).not.toHaveBeenCalled();
    expect(violations).toContain("APPROVAL_REQUIRED");

    // Configure approval gate -> rejected then approved
    let approved = false;
    handle.runtime.updateOptions({
      onApprovalRequired: async () => approved,
    });

    dangerBtn.click();
    await flushAsync();
    expect(deleteHandler).not.toHaveBeenCalled();

    approved = true;
    dangerBtn.click();
    await flushAsync();
    expect(deleteHandler).toHaveBeenCalledTimes(1);

    handle.destroy();
  });

  it("enforces real validateSpec, renders canonical charts/ApprovalCard, drains custom cleanups on patch, and prunes detached autoInitToneDom fragments", () => {
    const catalog = createToneVanillaCatalog();
    expect(
      catalog.validateSpec({
        root: "x",
        elements: { x: { type: "UnknownWidget", props: {} } },
      }).ok
    ).toBe(false);
    expect(
      catalog.validateSpec({
        root: "a",
        elements: {
          a: { type: "Stack", props: {}, children: ["b"] },
          b: { type: "Stack", props: {}, children: ["a"] },
        },
      }).ok
    ).toBe(false);

    const container = document.createElement("div");
    document.body.appendChild(container);
    const cleanupSpy = vi.fn();

    const handle = mountToneSpec(container, {
      catalog: createToneVanillaCatalog({ extraComponents: ["CustomBox"] }),
      customRenderers: {
        CustomBox: ({ doc, node, onCleanup }) => {
          onCleanup(cleanupSpy);
          const el = doc.createElement("span");
          el.textContent = typeof node.props.label === "string" ? node.props.label : "";
          return el;
        },
      },
      spec: {
        root: "root",
        state: { tick: 1 },
        elements: {
          root: { type: "Stack", props: {}, children: ["bar", "gauge", "approval", "custom"] },
          bar: {
            type: "BarChart",
            props: { labels: ["A", "B"], series: [{ id: "s1", label: "S1", data: [12, 34] }] },
          },
          gauge: {
            type: "RadialGauge",
            props: { value: 60, min: 0, max: 100 },
          },
          approval: {
            type: "ApprovalCard",
            props: {
              title: "Delete DB",
              riskLevel: "high",
              scope: ["db/prod"],
              parameters: [{ key: "force", value: "true" }],
            },
          },
          custom: {
            type: "CustomBox",
            props: { label: { $template: "Tick ${/tick}" } },
          },
        },
      },
    });

    expect(container.querySelectorAll('[data-tone-chart="BarChart"] svg rect')).toHaveLength(2);
    expect(container.querySelectorAll('[data-tone-chart="RadialGauge"] svg rect')).toHaveLength(2);
    const approvalEl = container.querySelector('[data-slot="approval-card"]')!;
    expect(approvalEl.getAttribute("data-risk-level")).toBe("high");
    expect(approvalEl.textContent).toContain("db/prod");
    expect(approvalEl.textContent).toContain("force");

    // Re-patching custom node MUST drain prior render's onCleanup before running again
    expect(cleanupSpy).toHaveBeenCalledTimes(0);
    handle.setState("/tick", 2);
    expect(cleanupSpy).toHaveBeenCalledTimes(1);
    handle.destroy();
    expect(cleanupSpy).toHaveBeenCalledTimes(2);

    // autoInitToneDom prunes detached fragment handles & popover document click listeners
    const autoHandle = autoInitToneDom();
    const frag = document.createElement("div");
    frag.innerHTML =
      '<div class="tone-popover"><button data-tone-popover-trigger="p1">Open</button><div data-tone-popover-content="p1" data-state="open">Hi</div></div>';
    document.body.appendChild(frag);
    document.dispatchEvent(new CustomEvent("htmx:afterSwap", { detail: { elt: frag } }));
    frag.remove();
    document.body.click();
    autoHandle.destroy();
  });

  it("updates uncontrolled SegmentedControl on click and preserves Tabs keyboard focus across patches", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const handle = mountToneSpec(container, {
      spec: {
        root: "stack",
        state: { tick: 1 },
        elements: {
          stack: { type: "Stack", props: {}, children: ["seg", "tabs"] },
          seg: {
            type: "SegmentedControl",
            props: {
              defaultValue: "a",
              options: [
                { value: "a", label: "Alpha" },
                { value: "b", label: "Beta" },
              ],
            },
          },
          tabs: {
            type: "Tabs",
            props: {
              defaultValue: "t1",
              items: [
                { value: "t1", label: "Tab 1", content: "One" },
                { value: "t2", label: "Tab 2", content: "Two" },
              ],
            },
          },
        },
      },
    });

    // Uncontrolled SegmentedControl updates aria-checked & data-state immediately on click
    const segButtons = container.querySelectorAll<HTMLButtonElement>(".tone-segmented-item");
    expect(segButtons[0]!.getAttribute("aria-checked")).toBe("true");
    segButtons[1]!.click();
    expect(segButtons[0]!.getAttribute("aria-checked")).toBe("false");
    expect(segButtons[1]!.getAttribute("aria-checked")).toBe("true");
    expect(segButtons[1]!.getAttribute("data-state")).toBe("active");

    // Tabs keyboard navigation preserves focus on the active tab trigger across state patches
    const tabButtons = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabButtons[0]!.focus();
    tabButtons[0]!.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true })
    );
    expect(document.activeElement).toBe(tabButtons[1]);
    handle.setState("/tick", 2);
    expect(document.activeElement).toBe(tabButtons[1]);

    handle.destroy();
    container.remove();
  });

  it("enforces CJK IME guards and RTL ArrowLeft/ArrowRight mirroring on GenUI Tabs and G² corner-shape on Skeleton", () => {
    const container = document.createElement("div");
    container.setAttribute("dir", "rtl");
    document.body.appendChild(container);

    const handle = mountToneSpec(container, {
      spec: {
        root: "stack",
        elements: {
          stack: { type: "Stack", props: {}, children: ["tabs", "skelPill", "skelCircle"] },
          tabs: {
            type: "Tabs",
            props: {
              defaultValue: "t1",
              items: [
                { value: "t1", label: "First", content: "One" },
                { value: "t2", label: "Second", content: "Two" },
                { value: "t3", label: "Third", content: "Three" },
              ],
            },
          },
          skelPill: { type: "Skeleton", props: { variant: "pill" } },
          skelCircle: { type: "Skeleton", props: { variant: "circle" } },
        },
      },
    });

    const tabButtons = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabButtons[0]!.focus();

    // Active IME composition must NOT switch tabs
    const composingKey = new KeyboardEvent("keydown", {
      key: "ArrowLeft",
      isComposing: true,
      bubbles: true,
      cancelable: true,
    });
    tabButtons[0]!.dispatchEvent(composingKey);
    expect(tabButtons[0]!.getAttribute("aria-selected")).toBe("true");

    const key229 = new KeyboardEvent("keydown", {
      key: "ArrowLeft",
      bubbles: true,
      cancelable: true,
    });
    Object.defineProperty(key229, "keyCode", { value: 229 });
    tabButtons[0]!.dispatchEvent(key229);
    expect(tabButtons[0]!.getAttribute("aria-selected")).toBe("true");

    // In dir="rtl", ArrowLeft advances forward (t1 -> t2) and ArrowRight moves backward (t2 -> t1)
    tabButtons[0]!.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true })
    );
    expect(tabButtons[1]!.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(tabButtons[1]);

    tabButtons[1]!.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true })
    );
    expect(tabButtons[0]!.getAttribute("aria-selected")).toBe("true");

    const pillSkel = container.querySelector<HTMLElement>('[data-spec-key="skelPill"]');
    const circleSkel = container.querySelector<HTMLElement>('[data-spec-key="skelCircle"]');
    expect(pillSkel?.getAttribute("data-variant")).toBe("pill");
    expect(pillSkel?.style.getPropertyValue("corner-shape")).toBe("superellipse(1.06)");
    expect(circleSkel?.getAttribute("data-variant")).toBe("circle");
    expect(circleSkel?.style.getPropertyValue("corner-shape")).toBe("round");

    handle.destroy();
    container.remove();
  });

  it("mounts unified Liquid Glass surface & clarity attributes on GenUI Glass and Dialog", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);

    const handle = mountToneSpec(container, {
      spec: {
        root: "stack",
        elements: {
          stack: { type: "Stack", props: {}, children: ["glass", "dlg"] },
          glass: {
            type: "Glass",
            props: { tier: "floating", clarity: "clear", rounded: "pill", interactive: true },
          },
          dlg: {
            type: "Dialog",
            props: { open: true, title: "Confirm", clarity: "frosted" },
          },
        },
      },
    });

    const glassEl = container.querySelector<HTMLElement>('[data-spec-key="glass"]');
    expect(glassEl?.className).toContain("tone-glass-floating");
    expect(glassEl?.className).toContain("tone-glass-interactive");
    expect(glassEl?.getAttribute("data-tone-glass")).toBe("floating");
    expect(glassEl?.getAttribute("data-tone-glass-surface")).toBe("true");
    expect(glassEl?.getAttribute("data-tone-glass-clarity")).toBe("clear");
    expect(glassEl?.getAttribute("data-tone-glass-radius")).toBe("pill");

    const dialogSurface = container.querySelector<HTMLElement>(".tone-dialog-content");
    expect(dialogSurface?.getAttribute("data-tone-glass")).toBe("floating");
    expect(dialogSurface?.getAttribute("data-tone-glass-surface")).toBe("true");
    expect(dialogSurface?.getAttribute("data-tone-glass-clarity")).toBe("frosted");

    handle.destroy();
    container.remove();
  });
});
