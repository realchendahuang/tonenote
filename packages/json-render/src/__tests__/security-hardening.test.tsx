// @vitest-environment happy-dom

import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createToneAgent } from "../../../sdk/src/agent.ts";
import { createToneA2UIAdapter } from "../a2ui/index.ts";
import { applyAgUiStateDelta, createToneAgUiAdapter } from "../ag-ui/index.ts";
import { toneCatalog } from "../catalog.ts";
import { compileToEmailHtml, decodeTelegramCallbackData } from "../channels/index.ts";
import { deserializeToneMessageState, serializeToneMessageState } from "../chat.tsx";
import {
  applySpecPatch,
  createToneRendererRuntime,
  createToneRepairStream,
  createToneStreamParser,
  deepEqual,
  findForbiddenPropViolation,
  isSafeCatalogUrl,
  parseJsonPointer,
  setByPointer,
  type ToneSpec,
} from "../core/index.ts";
import {
  fromOpenUIParseResultWithReport,
  sanitizeOpenUIAction,
  sanitizeOpenUIRenderProps,
} from "../openui/index.ts";
import { toneRegistry } from "../registry.tsx";
import { ToneSpecRenderer } from "../renderer.tsx";
import { attachToneSpecToAgent } from "../webmcp.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe("@tone-ui/json-render security hardening & regression suite", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("1. blocks __proto__/constructor/prototype hijacking in serializeToneMessageState & deserializeToneMessageState", () => {
    const rawEvil =
      '{"version":1,"messageId":"m1","statesBySegment":{"__proto__":{"polluted":true},"constructor":{"polluted":true},"seg-1":{"safe":1,"__proto__":{"nested":true}}},"promptSubmissions":{"__proto__":{"promptId":"p","status":"submitted","formState":{},"submittedAt":1},"p-1":{"promptId":"p-1","status":"submitted","formState":{"name":"ok","__proto__":{"bad":true}},"submittedAt":10}}}';

    const restored = deserializeToneMessageState(rawEvil);
    expect(restored).not.toBeNull();
    expect(Object.getPrototypeOf(restored!.statesBySegment)).toBe(Object.prototype);
    expect((restored!.statesBySegment as Record<string, unknown>).polluted).toBeUndefined();
    expect(Object.hasOwn(restored!.statesBySegment, "__proto__")).toBe(false);
    expect(Object.hasOwn(restored!.statesBySegment, "constructor")).toBe(false);
    expect(restored!.statesBySegment["seg-1"]).toEqual({ safe: 1 });
    expect(Object.hasOwn(restored!.statesBySegment["seg-1"]!, "__proto__")).toBe(false);

    expect(restored!.promptSubmissions).toBeDefined();
    expect(Object.getPrototypeOf(restored!.promptSubmissions)).toBe(Object.prototype);
    expect((restored!.promptSubmissions as Record<string, unknown>).status).toBeUndefined();
    expect(Object.hasOwn(restored!.promptSubmissions!, "__proto__")).toBe(false);
    expect(restored!.promptSubmissions!["p-1"]?.formState).toEqual({ name: "ok" });

    // Also verify serializeToneMessageState strips forbidden outer keys directly
    const evilStateObj = JSON.parse(rawEvil) as Parameters<typeof serializeToneMessageState>[0];
    const serialized = serializeToneMessageState(evilStateObj);
    const reparsed = JSON.parse(serialized) as Record<string, Record<string, unknown>>;
    expect(Object.hasOwn(reparsed.statesBySegment!, "__proto__")).toBe(false);
    expect(Object.hasOwn(reparsed.statesBySegment!, "constructor")).toBe(false);
    expect(Object.hasOwn(reparsed.promptSubmissions!, "__proto__")).toBe(false);
    expect(reparsed.statesBySegment!["seg-1"]).toEqual({ safe: 1 });
  });

  it("2. blocks Form 2 flat A2UI __proto__ props, forbidden watch pointers, and unsafe watch params", () => {
    const adapter = createToneA2UIAdapter();

    // Form 2 flat component carrying own __proto__ property
    const form2Evil = JSON.parse(
      '{"surfaceUpdate":{"surfaceId":"s1","components":[{"id":"t1","component":"Text","content":"hi","__proto__":{"polluted":true}}]}}'
    );
    const resForm2 = adapter.processMessage(form2Evil);
    expect(resForm2.ok).toBe(false);
    expect(resForm2.diagnostics.some((d) => d.code === "PROTOTYPE_POLLUTION")).toBe(true);

    // Watch path targeting /__proto__/polluted
    const watchEvil = JSON.parse(
      '{"surfaceUpdate":{"surfaceId":"s2","components":[{"id":"i1","component":"Input","label":"Name","watch":{"/__proto__/polluted":{"action":"submitForm"}}}]}}'
    );
    const resWatch = adapter.processMessage(watchEvil);
    expect(resWatch.ok).toBe(false);
    expect(resWatch.diagnostics.some((d) => d.code === "PROTOTYPE_POLLUTION")).toBe(true);

    // Watch action params containing javascript: URL
    const watchUrlEvil = {
      surfaceUpdate: {
        surfaceId: "s3",
        components: [
          {
            id: "i2",
            component: "Input",
            label: "URL",
            watch: {
              "/url": {
                action: "navigate",
                params: { to: "javascript:alert(1)" },
              },
            },
          },
        ],
      },
    };
    const resWatchUrl = adapter.processMessage(watchUrlEvil);
    expect(resWatchUrl.ok).toBe(false);
    expect(resWatchUrl.diagnostics.some((d) => d.code === "UNSAFE_URL")).toBe(true);

    // Forbidden slot key in A2UI component
    const slotEvil = {
      surfaceUpdate: {
        surfaceId: "s4",
        components: [{ id: "c1", component: "Text", content: "hi", slot: "__proto__" }],
      },
    };
    const resSlot = adapter.processMessage(slotEvil);
    expect(resSlot.ok).toBe(false);
    expect(resSlot.diagnostics.some((d) => d.code === "PROTOTYPE_POLLUTION")).toBe(true);
  });

  it("3. sanitizes untrusted values in setByPointer, runtime.setState, Telegram t1j callback, and OpenUI compat bridge", () => {
    const evilVal = JSON.parse('{"name":"tone","__proto__":{"polluted":true}}') as Record<
      string,
      unknown
    >;

    const nextNested = setByPointer<Record<string, unknown>>({}, "/user", evilVal);
    expect(nextNested.user).toEqual({ name: "tone" });
    expect(Object.hasOwn(nextNested.user as object, "__proto__")).toBe(false);

    const nextRoot = setByPointer<Record<string, unknown>>({}, "", evilVal);
    expect(nextRoot).toEqual({ name: "tone" });
    expect(Object.hasOwn(nextRoot, "__proto__")).toBe(false);

    const runtime = createToneRendererRuntime({
      spec: {
        root: "t1",
        elements: { t1: { type: "Text", props: { content: "ok" } } },
      },
      catalog: toneCatalog,
    });
    runtime.setState("/user", evilVal);
    const storedUser = runtime.getState("/user") as Record<string, unknown>;
    expect(storedUser).toEqual({ name: "tone" });
    expect(Object.hasOwn(storedUser, "__proto__")).toBe(false);
    runtime.dispose();

    // Telegram `t1j:` callback extra payload sanitization
    const tg = decodeTelegramCallbackData(
      't1j:{"a":"approve","e":{"ok":1,"__proto__":{"polluted":true}}}'
    );
    expect(tg).toBeDefined();
    expect(tg?.extra).toEqual({ ok: 1 });
    expect(Object.hasOwn(tg!.extra!, "__proto__")).toBe(false);

    // OpenUI compat bridge records top-level __proto__ security block
    const openUiResult = JSON.parse(
      '{"root":{"type":"element","typeName":"TextContent","props":{"text":"Hello","__proto__":{"polluted":true}},"partial":false},"meta":{"incomplete":false,"unresolved":[],"statementCount":1,"errors":[]}}'
    );
    const report = fromOpenUIParseResultWithReport(openUiResult);
    expect(report.securityBlocks.some((b) => b.reason === "FORBIDDEN_KEY")).toBe(true);
    const rootEl = report.spec.elements[report.spec.root];
    expect(Object.hasOwn(rootEl?.props ?? {}, "__proto__")).toBe(false);
  });

  it("4. prevents model-controlled slot prototype-key DoS in renderer/Tabs and validates slot/watch pointers in catalog", () => {
    const slotCollisionSpec: ToneSpec = {
      root: "root-tabs",
      elements: {
        "root-tabs": {
          type: "Tabs",
          props: {
            defaultValue: "overview",
            items: [{ value: "overview", label: "Overview" }],
          },
          children: ["panel-ok", "panel-tostring", "panel-proto", "panel-ctor"],
        },
        "panel-ok": {
          type: "Text",
          slot: "overview",
          props: { content: "Safe tab content" },
        },
        "panel-tostring": {
          type: "Text",
          slot: "toString",
          props: { content: "Prototype method slot name" },
        },
        "panel-proto": {
          type: "Text",
          slot: "__proto__",
          props: { content: "Proto slot" },
        },
        "panel-ctor": {
          type: "Text",
          slot: "constructor",
          props: { content: "Constructor slot" },
        },
      },
    };

    expect(() => {
      act(() => {
        root.render(<ToneSpecRenderer spec={slotCollisionSpec} registry={toneRegistry} />);
      });
    }).not.toThrow();
    expect(container.textContent).toContain("Safe tab content");

    // Static catalog.validateSpec blocks forbidden slot keys and watch prototype pointers
    const badSlotCheck = toneCatalog.validateSpec({
      root: "c1",
      elements: {
        c1: { type: "Text", slot: "__proto__", props: { content: "x" } },
      },
    });
    expect(badSlotCheck.ok).toBe(false);
    if (!badSlotCheck.ok) {
      expect(badSlotCheck.code).toBe("FORBIDDEN_PROP");
    }

    const badWatchCheck = toneCatalog.validateSpec({
      root: "c1",
      elements: {
        c1: {
          type: "Input",
          props: { label: "Name" },
          watch: {
            "/__proto__/polluted": { action: "trackChange" },
          },
        },
      },
    });
    expect(badWatchCheck.ok).toBe(false);
    if (!badWatchCheck.ok) {
      expect(badWatchCheck.code).toBe("FORBIDDEN_PROP");
    }
  });

  it("5. isolates WebMCP one-time approval tickets so concurrent unapproved destructive dispatches still fail closed", async () => {
    let markFirstStarted!: () => void;
    const firstStarted = new Promise<void>((resolve) => {
      markFirstStarted = resolve;
    });
    let releaseFirst!: () => void;
    const executedIds: string[] = [];
    const deleteHandler = vi.fn(
      (params: Record<string, unknown>) =>
        new Promise<void>((resolve) => {
          executedIds.push(String(params.resourceId));
          if (params.resourceId === "rel-42") {
            markFirstStarted();
            releaseFirst = resolve;
          } else {
            resolve();
          }
        })
    );

    const runtime = createToneRendererRuntime({
      spec: {
        root: "b1",
        elements: {
          b1: {
            type: "Button",
            props: { label: "Delete", variant: "destructive" },
            on: {
              press: {
                action: "deleteResource",
                params: { resourceType: "release", resourceId: "rel-42" },
              },
            },
          },
        },
      },
      catalog: toneCatalog,
      actionHandlers: { deleteResource: deleteHandler },
    });

    const agent = createToneAgent({ requireApprovalForRisks: ["destructive"] });
    const attachment = attachToneSpecToAgent(runtime, agent, {
      ref: "release-gate",
      catalog: toneCatalog,
    });

    // Request destructive action via agent -> awaiting_approval
    const step = agent.act({
      source: "agent",
      steps: [
        {
          ref: "release-gate",
          action: "deleteResource",
          args: { resourceType: "release", resourceId: "rel-42" },
        },
      ],
    });
    expect(step.results[0]?.status).toBe("awaiting_approval");

    // Human approves `rel-42` -> starts async execution
    const approved = agent.approve(step.results[0]!.approval!.approvalId);
    expect(approved.status).toBe("executed");
    const firstPromise = (approved.output as { promise: Promise<void> }).promise;

    // Wait until `rel-42` is actively in-flight inside `deleteHandler`
    await firstStarted;
    expect(executedIds).toEqual(["rel-42"]);

    // Queue an unapproved concurrent destructive dispatch while `rel-42` is still in-flight!
    const concurrentUnapproved = runtime.dispatchAction({
      action: "deleteResource",
      params: { resourceType: "database", resourceId: "prod-db" },
    });

    // Release first action and await both -> `prod-db` MUST fail closed and never execute
    releaseFirst();
    await Promise.all([firstPromise, concurrentUnapproved]);
    expect(executedIds).toEqual(["rel-42"]);

    // Subsequent unapproved calls after completion must also remain fail-closed
    await runtime.dispatchAction({
      action: "deleteResource",
      params: { resourceType: "database", resourceId: "prod-db-2" },
    });
    expect(executedIds).toEqual(["rel-42"]);

    attachment.detach();
    runtime.dispose();
  });

  it("6. aligns Email inline-CSS typography to Tone >= 12px floor, 400-600 weights, and zero uppercase eyebrows", () => {
    const res = compileToEmailHtml(
      {
        root: "card",
        elements: {
          card: {
            type: "Card",
            props: { title: "Weekly Summary", description: "Typography check" },
            children: ["kpi", "tbl", "sep", "bdg"],
          },
          kpi: {
            type: "KpiCard",
            props: { label: "Uptime", value: "99.98%", delta: "+0.02%" },
          },
          tbl: {
            type: "DataTable",
            props: {
              columns: [{ key: "name", label: "Service" }],
              rows: [{ name: "API" }],
            },
          },
          sep: {
            type: "Separator",
            props: { label: "Details" },
          },
          bdg: {
            type: "Badge",
            props: { label: "Healthy", tone: "success" },
          },
        },
      },
      { theme: "light" }
    );

    expect(res.payload.html).not.toContain("font-size:11px");
    expect(res.payload.html).not.toContain("text-transform:uppercase");
    expect(res.payload.html).not.toContain("font-weight:700");
  });

  it("7. blocks lowercase HTML event handlers (XSS), /\\evil.com redirects, and Markdown image link injection", () => {
    expect(findForbiddenPropViolation({ onclick: "alert(1)" })).toContain("Inline event prop");
    expect(findForbiddenPropViolation({ onanimationstart: "alert(1)" })).toContain(
      "Inline event prop"
    );
    expect(findForbiddenPropViolation({ ONERROR: "alert(1)" })).toContain("Inline event prop");
    expect(isSafeCatalogUrl("/\\evil.com")).toBe(false);
    expect(isSafeCatalogUrl("//evil.com")).toBe(false);
    expect(isSafeCatalogUrl("/safe/path")).toBe(true);

    const blocks: string[] = [];
    const safeVueProps = sanitizeOpenUIRenderProps(
      { label: "Click", onclick: "alert(1)", onmouseover: "alert(2)" },
      "Button",
      (ev) => blocks.push(`${ev.reason}:${ev.path}`)
    );
    expect(safeVueProps).toEqual({ label: "Click" });
    expect(blocks.some((b) => b.includes("onclick"))).toBe(true);

    // ActionPlan sibling fields are recursively sanitized
    const safeAction = sanitizeOpenUIAction(
      {
        steps: [{ type: "continue_conversation", message: "ok" }],
        onclick: "alert(1)",
        nested: { href: "javascript:alert(1)" },
      },
      "Button"
    ) as Record<string, unknown>;
    expect(safeAction.onclick).toBeUndefined();
    expect((safeAction.nested as Record<string, unknown>)?.href).toBeUndefined();

    // OpenUI Image blocks Markdown link breakout URLs
    const imgReport = fromOpenUIParseResultWithReport({
      type: "element",
      typeName: "Image",
      props: {
        alt: "Photo",
        src: "https://a.com/x.png) [Click](javascript:alert(1)",
      },
      partial: false,
    });
    const imgEl = Object.values(imgReport.spec.elements)[0]!;
    expect(imgEl.type).toBe("Text");
    expect(imgReport.securityBlocks.some((b) => b.reason === "UNSAFE_URL")).toBe(true);

    // A2UI blocks lowercase event handler props too
    const a2ui = createToneA2UIAdapter();
    const a2uiRes = a2ui.processMessage({
      surfaceUpdate: {
        surfaceId: "s-xss",
        components: [{ id: "b1", component: "Button", label: "Hi", onclick: "alert(1)" }],
      },
    });
    expect(a2uiRes.diagnostics.some((d) => d.code === "FORBIDDEN_PROP")).toBe(true);
  });

  it("8. blocks JSON Pointer depth/sparse-array OOM bombs, cyclic deepEqual/OpenUI, and corrupt root patches", () => {
    const deepPtr = `/${Array.from({ length: 40 }, () => "a").join("/")}`;
    expect(() => parseJsonPointer(deepPtr)).toThrow(/maximum depth/i);
    expect(() => setByPointer({ items: [] }, "/items/100000000", "boom")).toThrow(/array index/i);
    expect(() => setByPointer({ items: ["a"] }, "/items/1e4", "boom")).toThrow(/array index/i);

    const cycA: Record<string, unknown> = {};
    cycA.self = cycA;
    const cycB: Record<string, unknown> = {};
    cycB.self = cycB;
    expect(deepEqual(cycA, cycB)).toBe(true);

    // applySpecPatch refuses to corrupt top-level root/elements invariants
    const baseSpec: ToneSpec = {
      root: "r",
      elements: { r: { type: "Text", props: { content: "ok" } } },
    };
    expect(() => applySpecPatch(baseSpec, { op: "replace", path: "", value: { foo: 1 } })).toThrow(
      /root/i
    );
    expect(() => applySpecPatch(baseSpec, { op: "remove", path: "/elements" })).toThrow(
      /elements/i
    );

    // Cyclic FormControl and Accordion content terminate safely without stack overflow
    const cyclicForm: Record<string, unknown> = {
      type: "element",
      typeName: "FormControl",
      props: { label: "Loop" },
      partial: false,
    };
    (cyclicForm.props as Record<string, unknown>).input = cyclicForm;
    const formReport = fromOpenUIParseResultWithReport(cyclicForm as never);
    expect(formReport.securityBlocks.some((b) => b.reason === "CYCLE_DETECTED")).toBe(true);

    const cyclicAccItem: Record<string, unknown> = {
      type: "element",
      typeName: "TextContent",
      props: { text: "Hi", children: [] },
      partial: false,
    };
    ((cyclicAccItem.props as Record<string, unknown>).children as unknown[]).push(cyclicAccItem);
    const accReport = fromOpenUIParseResultWithReport({
      type: "element",
      typeName: "Accordion",
      props: { items: [{ id: "a1", title: "T", content: [cyclicAccItem] }] },
      partial: false,
    });
    expect(accReport.nodeCount).toBeGreaterThan(0);
  });

  it("9. handles malformed LLM specs, prototype-name components, and deep persisted chat state without uncaught crashes", () => {
    const badSpec = {
      root: "r",
      elements: {
        r: {
          type: "Stack",
          props: {},
          visible: { $state: "invalid-no-slash" },
          children: ["null-el", "bad-children"],
        },
        "null-el": null,
        "bad-children": { type: "Stack", props: {}, children: 123 },
      },
    } as unknown as ToneSpec;

    const validated = toneCatalog.validateSpec(badSpec);
    expect(validated.ok).toBe(false);

    const rt = createToneRendererRuntime({ spec: badSpec, catalog: toneCatalog });
    const snap = rt.getSnapshot();
    expect(snap.violations.length).toBeGreaterThan(0);
    rt.dispose();

    // OpenUI & A2UI prototype-named component types (toString/constructor) never crash
    const protoOpenUi = fromOpenUIParseResultWithReport({
      type: "element",
      typeName: "toString",
      props: {},
      partial: false,
    });
    expect(protoOpenUi.mappedComponents["toString"]).toBe(1);

    const a2ui = createToneA2UIAdapter();
    expect(() =>
      a2ui.processMessage({
        surfaceUpdate: {
          surfaceId: "s-proto",
          components: [{ id: "p1", component: "toString", value: { path: "/x" } }],
        },
      })
    ).not.toThrow();

    // Deeply nested persisted message state returns null instead of throwing
    let deepObj: Record<string, unknown> = { leaf: 1 };
    for (let i = 0; i < 40; i += 1) deepObj = { nested: deepObj };
    const serialized = JSON.stringify({
      version: 1,
      messageId: "m1",
      statesBySegment: { s1: deepObj },
      updatedAt: 1,
    });
    expect(deserializeToneMessageState(serialized)).toBeNull();
  });

  it("10. survives React 19 <StrictMode> remount without freezing and executes resetState/resetForm via Core Runtime", async () => {
    const spec: ToneSpec = {
      root: "card",
      state: { count: 0 },
      elements: {
        card: { type: "Stack", props: {}, children: ["label", "inc", "reset"] },
        label: { type: "Text", props: { content: { $template: "Count=${/count}" } } },
        inc: {
          type: "Button",
          props: { label: "Inc" },
          on: { press: { action: "setState", params: { statePath: "/count", value: 5 } } },
        },
        reset: {
          type: "Button",
          props: { label: "Reset" },
          on: { press: { action: "resetState", params: {} } },
        },
      },
    };

    act(() => {
      root.render(
        <React.StrictMode>
          <ToneSpecRenderer spec={spec} registry={toneRegistry} />
        </React.StrictMode>
      );
    });

    expect(container.textContent).toContain("Count=0");

    const incBtn =
      container.querySelector<HTMLButtonElement>('[data-spec-key="inc"] button') ??
      container.querySelector<HTMLButtonElement>('[data-spec-key="inc"]');
    act(() => {
      incBtn?.click();
    });
    expect(container.textContent).toContain("Count=5");

    const resetBtn =
      container.querySelector<HTMLButtonElement>('[data-spec-key="reset"] button') ??
      container.querySelector<HTMLButtonElement>('[data-spec-key="reset"]');
    act(() => {
      resetBtn?.click();
    });
    expect(container.textContent).toContain("Count=0");
  });

  it("11. preserves host runtime onApprovalRequired across WebMCP attachment & destroy()", async () => {
    const hostGate = vi.fn(async () => ({ approved: true, reason: "Host gate approved" }));
    const deleteHandler = vi.fn();

    const runtime = createToneRendererRuntime({
      spec: {
        root: "b1",
        elements: {
          b1: {
            type: "Button",
            props: { label: "Delete", variant: "destructive" },
            on: {
              press: {
                action: "deleteResource",
                params: { resourceType: "item", resourceId: "x-1" },
              },
            },
          },
        },
      },
      catalog: toneCatalog,
      actionHandlers: { deleteResource: deleteHandler },
      onApprovalRequired: hostGate,
    });

    const agent = createToneAgent({ requireApprovalForRisks: ["destructive"] });
    const attachment = attachToneSpecToAgent(runtime, agent, {
      ref: "host-preserve",
      catalog: toneCatalog,
    });

    const req = agent.act({
      source: "agent",
      steps: [
        {
          ref: "host-preserve",
          action: "deleteResource",
          args: { resourceType: "item", resourceId: "x-1" },
        },
      ],
    });
    const approved = agent.approve(req.results[0]!.approval!.approvalId);
    await (approved.output as { promise: Promise<void> }).promise;
    expect(deleteHandler).toHaveBeenCalledTimes(1);

    // Host gate MUST still be intact on runtime (never wiped to undefined!)
    expect(runtime.getApprovalHandler()).toBe(hostGate);
    attachment.detach();
    expect(runtime.getApprovalHandler()).toBe(hostGate);

    await runtime.dispatchAction({
      action: "deleteResource",
      params: { resourceType: "item", resourceId: "x-2" },
    });
    expect(hostGate).toHaveBeenCalledTimes(1);
    expect(deleteHandler).toHaveBeenCalledTimes(2);
    runtime.dispose();
  });

  it("12. enforces AG-UI RFC 6902 move/test atomicity, non-dirty remove sync, stream-parser buffer limit, and multi-block repair", async () => {
    // Move with failing target must NOT delete source
    const failedMove = applyAgUiStateDelta({ src: 42, arr: [1] }, [
      { op: "move", from: "/src", path: "/arr/999" },
    ]);
    expect(failedMove.errors.length).toBeGreaterThan(0);
    expect(failedMove.state.src).toBe(42);

    // Failed test op aborts entire batch atomically (RFC 6902 §4.6)
    const failedTest = applyAgUiStateDelta({ a: 1, b: 2 }, [
      { op: "replace", path: "/a", value: 99 },
      { op: "test", path: "/b", value: 999 },
      { op: "replace", path: "/b", value: 100 },
    ]);
    expect(failedTest.errors.length).toBeGreaterThan(0);
    expect(failedTest.state).toEqual({ a: 1, b: 2 });

    // AG-UI remove genuinely deletes key in runtime without marking user-dirty
    const rt = createToneRendererRuntime({
      spec: { root: "", elements: {} },
      catalog: toneCatalog,
    });
    const agui = createToneAgUiAdapter({ runtime: rt });
    agui.pushEvent({ type: "STATE_SNAPSHOT", snapshot: { a: 1, b: 2 } });
    agui.pushEvent({ type: "STATE_DELTA", delta: [{ op: "remove", path: "/a" }] });
    expect(Object.hasOwn(rt.getState() as Record<string, unknown>, "a")).toBe(false);
    expect(rt.getDirtyPaths().size).toBe(0);
    rt.dispose();

    // Stream parser maxBufferBytes drops oversized lines safely & applyPatch stays synced
    const parser = createToneStreamParser({ maxBufferBytes: 128 });
    parser.push("x".repeat(256) + "\n");
    const snapBuf = parser.end();
    expect(snapBuf.diagnostics.some((d) => d.message.includes("maxBufferBytes"))).toBe(true);

    const patchParser = createToneStreamParser();
    patchParser.applyPatch({ op: "replace", path: "/root", value: "manual" });
    patchParser.push(
      '{"op":"add","path":"/elements/manual","value":{"type":"Text","props":{"content":"kept"}}}\n'
    );
    expect(patchParser.end().spec.root).toBe("manual");

    // Multi-spec stream-repair flushes first block and repairs second block cleanly
    const repairStream = createToneRepairStream({
      catalog: toneCatalog,
      onRepair: async () => [
        {
          op: "add",
          path: "/elements/child2",
          value: { type: "Text", props: { content: "Fixed" } },
        },
      ],
    });
    const writer = repairStream.writable.getWriter();
    const reader = repairStream.readable.getReader();
    const readAll = (async () => {
      let out = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        out += value;
      }
      return out;
    })();
    await writer.write(
      [
        "```tone-ui",
        '{"op":"replace","path":"/root","value":"r1"}',
        '{"op":"add","path":"/elements/r1","value":{"type":"Text","props":{"content":"Block1"}}}',
        "```",
        "Middle markdown",
        "```tone-ui",
        '{"op":"replace","path":"/root","value":"r2"}',
        '{"op":"add","path":"/elements/r2","value":{"type":"Stack","props":{},"children":["child2"]}}',
        "```",
        "",
      ].join("\n")
    );
    await writer.close();
    const repairedText = await readAll;
    const secondFenceIdx = repairedText.indexOf("Middle markdown");
    const repairPatchIdx = repairedText.indexOf("child2");
    expect(secondFenceIdx).toBeGreaterThan(-1);
    expect(repairedText.lastIndexOf('"Fixed"')).toBeGreaterThan(secondFenceIdx);
    expect(repairPatchIdx).toBeGreaterThan(secondFenceIdx);
  });

  it("13. rebinds $bindState and $template cleanly after React 19 StrictMode remount and no-ops disposed runtimes", async () => {
    const runtimes: Array<ReturnType<typeof createToneRendererRuntime>> = [];
    const notify = vi.fn();
    const spec: ToneSpec = {
      root: "root-stack",
      state: { release: { version: "v1.0-rc1" } },
      elements: {
        "root-stack": {
          type: "Stack",
          props: { gap: "sm" },
          children: ["version-input", "version-preview"],
        },
        "version-input": {
          type: "Input",
          props: {
            label: "Release Version",
            value: { $bindState: "/release/version" },
          },
          watch: {
            "/release/version": {
              action: "notify",
              params: { title: { $template: "Changed: ${/release/version}" } },
            },
          },
        },
        "version-preview": {
          type: "Text",
          props: { content: { $template: "Release: ${/release/version}" } },
        },
      },
    };

    await act(async () => {
      root.render(
        <React.StrictMode>
          <ToneSpecRenderer
            spec={spec}
            registry={toneRegistry}
            actionHandlers={{ notify }}
            onRuntimeReady={(rt) => runtimes.push(rt)}
          />
        </React.StrictMode>
      );
    });

    expect(container.textContent).toContain("Release: v1.0-rc1");
    expect(runtimes.length).toBeGreaterThanOrEqual(2);
    const disposedRuntime = runtimes[0]!;
    const liveRuntime = runtimes.at(-1)!;
    expect(disposedRuntime.isDisposed()).toBe(true);
    expect(liveRuntime.isDisposed()).toBe(false);

    const inputEl = container.querySelector("input") as HTMLInputElement;
    expect(inputEl).toBeTruthy();

    const valueDesc = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value");
    await act(async () => {
      valueDesc?.set?.call(inputEl, "v2.0-ga");
      inputEl.dispatchEvent(new Event("input", { bubbles: true }));
      inputEl.dispatchEvent(new Event("change", { bubbles: true }));
    });

    expect(liveRuntime.getState("/release/version")).toBe("v2.0-ga");
    expect(container.textContent).toContain("Release: v2.0-ga");
    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify).toHaveBeenCalledWith(
      expect.objectContaining({ title: "Changed: v2.0-ga" }),
      expect.anything()
    );

    // Disposed runtime mutators & actions must strictly no-op
    disposedRuntime.setState("/release/version", "ghost-v0");
    await disposedRuntime.dispatchAction({ action: "notify", params: { title: "ghost" } });
    expect(disposedRuntime.getState("/release/version")).toBe("v1.0-rc1");
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it("strips control characters in normalizeSafeCatalogUrl/sanitizeChannelUrl and enforces strict array indices & RFC 6902 replace", async () => {
    const { normalizeSafeCatalogUrl, readSafeField } = await import("../core/index.ts");
    const { sanitizeChannelUrl } = await import("../channels/core.ts");

    // Control chars stripped from returned safe URL
    expect(normalizeSafeCatalogUrl("\u0000https://example.com\r\n/docs")).toBe(
      "https://example.com/docs"
    );
    expect(sanitizeChannelUrl("https://example.com\r\n/path")).toBe("https://example.com/path");
    expect(sanitizeChannelUrl("java\tscript:alert(1)")).toBeUndefined();

    // readSafeField must not coerce "" or whitespace to array index 0
    expect(readSafeField(["secret"], "/")).toBeUndefined();
    expect(readSafeField(["secret"], "/ 0 ")).toBeUndefined();
    expect(readSafeField(["secret"], "/0")).toBe("secret");

    // AG-UI replace must reject missing targets per RFC 6902 §4.3 and reject non-canonical array indices
    const res = applyAgUiStateDelta({ items: ["a"] }, [
      { op: "replace", path: "/missingKey", value: "x" },
      { op: "add", path: "/items/ 0 ", value: "bad" },
      { op: "replace", path: "/items/0", value: "updated" },
    ]);
    expect(res.errors.length).toBeGreaterThanOrEqual(2);
    expect(res.state.missingKey).toBeUndefined();
    expect(res.state.items).toEqual(["updated"]);
  });
});
