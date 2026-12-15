// @vitest-environment happy-dom

import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createToneAgent } from "../../../sdk/src/agent.ts";
import { createToneA2UIAdapter } from "../a2ui/index.ts";
import { toneCatalog } from "../catalog.ts";
import { compileToEmailHtml, decodeTelegramCallbackData } from "../channels/index.ts";
import { deserializeToneMessageState, serializeToneMessageState } from "../chat.tsx";
import { createToneRendererRuntime, setByPointer, type ToneSpec } from "../core/index.ts";
import { fromOpenUIParseResultWithReport } from "../openui/index.ts";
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
});
