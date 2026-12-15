import { describe, expect, it } from "vitest";
import { toneCatalog } from "../../catalog.ts";
import { createToneRendererRuntime, type ToneSpec } from "../../core/index.ts";
import {
  A2UISecurityError,
  buildUserActionMessage,
  createToneA2UIAdapter,
  toneSpecToA2UIMessages,
  type A2UIUserActionMessage,
} from "../index.ts";

describe("@tone-ui/json-render/a2ui: Standard Google A2UI v1.0 bidirectional runtime adapter", () => {
  describe("1. Full lifecycle Agent -> Renderer flow & dual-form component parsing", () => {
    it("processes createSurface -> surfaceUpdate (wrapped + explicit + flat) -> dataModelUpdate -> beginRendering -> deleteSurface", () => {
      const adapter = createToneA2UIAdapter();

      // Step 1: createSurface
      const created = adapter.processMessage({
        version: "1.0",
        createSurface: {
          surfaceId: "checkout-surface",
          catalogId: "urn:tone-ui:a2ui:catalog:tone:1.0.0",
          sendDataModel: true,
        },
      });
      expect(created.ok).toBe(true);
      expect(adapter.getSurface("checkout-surface")?.isReady).toBe(false);
      expect(adapter.getSurfaceSpec("checkout-surface")).toBeNull();

      // Step 2: surfaceUpdate with wrapped A2UI form (`{ id, component: { Card: {...} } }`)
      const update1 = adapter.processMessage({
        version: "1.0",
        surfaceUpdate: {
          surfaceId: "checkout-surface",
          components: [
            {
              id: "root-card",
              component: {
                Card: {
                  title: { literalString: "Billing Settings" },
                  description: { literalString: "Standard A2UI v1.0 wrapped tree" },
                  children: { explicitList: ["email-input", "summary-text", "save-btn"] },
                },
              },
            },
            {
              id: "email-input",
              component: {
                Input: {
                  label: { literalString: "Invoice Email" },
                  value: { path: "/billing/email", literalString: "billing@tone.dev" },
                },
              },
            },
          ],
        },
      });
      expect(update1.ok).toBe(true);

      // Step 3: updateComponents alias mixing explicit `{ id, type, props, children }` and flat discriminator `{ id, component: "Button", ... }`
      const update2 = adapter.processMessage({
        version: "1.0",
        updateComponents: {
          surfaceId: "checkout-surface",
          components: [
            {
              id: "summary-text",
              type: "Text",
              props: {
                content: { path: "/billing/email" },
                variant: "muted",
              },
            },
            {
              id: "save-btn",
              component: "Button",
              label: "Save Billing",
              variant: "primary",
              action: {
                name: "submitForm",
                context: [
                  { key: "formId", value: { literalString: "billing" } },
                  { key: "email", value: { path: "/billing/email" } },
                ],
              },
            },
          ],
        },
      });
      expect(update2.ok).toBe(true);

      // Step 4: dataModelUpdate (RFC 6901 JSON Pointer) + updateDataModel (v0.8 contents)
      const data1 = adapter.processMessage({
        version: "1.0",
        dataModelUpdate: {
          surfaceId: "checkout-surface",
          path: "/billing/plan",
          value: "enterprise",
        },
      });
      expect(data1.ok).toBe(true);

      const data2 = adapter.processMessage({
        version: "1.0",
        updateDataModel: {
          surfaceId: "checkout-surface",
          path: "/billing",
          contents: [
            { key: "seats", valueNumber: 25 },
            { key: "autoRenew", valueBoolean: true },
            {
              key: "meta",
              valueMap: [{ key: "region", valueString: "us-west" }],
            },
          ],
        },
      });
      expect(data2.ok).toBe(true);

      // Still not active until beginRendering
      expect(adapter.getSurfaceSpec("checkout-surface")).toBeNull();

      // Step 5: beginRendering sets root and activates surface
      const ready = adapter.processMessage({
        version: "1.0",
        beginRendering: {
          surfaceId: "checkout-surface",
          root: "root-card",
        },
      });
      expect(ready.ok).toBe(true);

      const spec = adapter.getSurfaceSpec("checkout-surface");
      expect(spec).not.toBeNull();
      expect(spec!.root).toBe("root-card");
      expect(spec!.elements["root-card"]?.type).toBe("Card");
      expect(spec!.elements["root-card"]?.props.title).toBe("Billing Settings");
      expect(spec!.elements["root-card"]?.children).toEqual([
        "email-input",
        "summary-text",
        "save-btn",
      ]);
      // Input.value bound via $bindState, Text.content bound via $state
      expect(spec!.elements["email-input"]?.props.value).toEqual({
        $bindState: "/billing/email",
      });
      expect(spec!.elements["summary-text"]?.props.content).toEqual({
        $state: "/billing/email",
      });
      // Standard A2UI Button.action normalized to element.on.press
      expect(spec!.elements["save-btn"]?.on?.press).toEqual({
        action: "submitForm",
        params: {
          formId: "billing",
          email: { $state: "/billing/email" },
        },
      });
      // Combined default + incremental updates present in state
      expect(spec!.state).toEqual({
        billing: {
          email: "billing@tone.dev",
          plan: "enterprise",
          seats: 25,
          autoRenew: true,
          meta: { region: "us-west" },
        },
      });

      // Step 6: deleteSurface cleanly removes surface
      const deleted = adapter.processMessage({
        version: "1.0",
        deleteSurface: { surfaceId: "checkout-surface" },
      });
      expect(deleted.ok).toBe(true);
      expect(adapter.getSurface("checkout-surface")).toBeUndefined();
      expect(adapter.getSurfaceSpec("checkout-surface")).toBeNull();
    });

    it("supports A2UI template repeat children and incremental JSONL stream chunks", () => {
      const adapter = createToneA2UIAdapter();
      const jsonl = [
        JSON.stringify({
          createSurface: { surfaceId: "list-surface" },
        }),
        JSON.stringify({
          updateComponents: {
            surfaceId: "list-surface",
            components: [
              {
                id: "list-card",
                component: {
                  Card: {
                    title: { literalString: "Tasks" },
                    child: "task-stack",
                  },
                },
              },
              {
                id: "task-stack",
                component: {
                  Stack: {
                    children: {
                      template: {
                        dataBinding: "/tasks",
                        componentId: "task-item",
                        key: "id",
                      },
                    },
                  },
                },
              },
              {
                id: "task-item",
                type: "Text",
                props: { content: { $item: "/title" } },
              },
            ],
          },
        }),
        JSON.stringify({
          updateDataModel: {
            surfaceId: "list-surface",
            path: "/tasks",
            value: [
              { id: "t1", title: "Ship A2UI v1.0" },
              { id: "t2", title: "Verify security" },
            ],
          },
        }),
        JSON.stringify({
          beginRendering: { surfaceId: "list-surface", root: "list-card" },
        }),
      ].join("\r\n");

      // Stream in tiny 11-char chunks across CRLF boundaries
      for (let i = 0; i < jsonl.length; i += 11) {
        adapter.pushChunk(jsonl.slice(i, i + 11));
      }
      const endRes = adapter.endStream();
      expect(endRes.ok).toBe(true);

      const spec = adapter.getSurfaceSpec("list-surface");
      expect(spec).not.toBeNull();
      expect(spec!.elements["list-card"]?.children).toEqual(["task-stack"]);
      expect(spec!.elements["task-stack"]?.children).toEqual(["task-item"]);
      expect(spec!.elements["task-item"]?.repeat).toEqual({
        statePath: "/tasks",
        key: "id",
      });
    });
  });

  describe("2. Security guardrails: prototype pollution & unsafe URL interception", () => {
    it("strictly blocks /__proto__/polluted, /constructor/prototype, and forbidden payload keys", () => {
      const adapter = createToneA2UIAdapter();
      adapter.processMessage({ createSurface: { surfaceId: "sec" } });

      // Attack 1: RFC 6901 pointer `/__proto__/polluted`
      const r1 = adapter.processMessage({
        dataModelUpdate: {
          surfaceId: "sec",
          path: "/__proto__/polluted",
          value: "pwned",
        },
      });
      expect(r1.ok).toBe(false);
      expect(r1.diagnostics[0]?.code).toBe("PROTOTYPE_POLLUTION");
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();

      // Attack 2: `/constructor/prototype/polluted`
      const r2 = adapter.processMessage({
        updateDataModel: {
          surfaceId: "sec",
          path: "/constructor/prototype/polluted",
          value: true,
        },
      });
      expect(r2.ok).toBe(false);
      expect(r2.diagnostics[0]?.code).toBe("PROTOTYPE_POLLUTION");
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();

      // Attack 3: v0.8 contents key `__proto__`
      const r3 = adapter.processMessage({
        dataModelUpdate: {
          surfaceId: "sec",
          contents: [{ key: "__proto__", valueString: "polluted" }],
        },
      });
      expect(r3.ok).toBe(false);
      expect(r3.diagnostics[0]?.code).toBe("PROTOTYPE_POLLUTION");

      // Attack 4: JSON-parsed own `"__proto__"` key inside nested payload value
      const parsedAttack = JSON.parse(
        '{"updateDataModel":{"surfaceId":"sec","path":"/safe","value":{"__proto__":{"polluted":true}}}}'
      ) as unknown;
      const r4 = adapter.processMessage(parsedAttack);
      expect(r4.ok).toBe(false);
      expect(r4.diagnostics[0]?.code).toBe("PROTOTYPE_POLLUTION");
      expect(adapter.getSurface("sec")?.state).toEqual({});
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();

      // Attack 5: Forbidden component id & binding pointer
      const r5 = adapter.processMessage({
        surfaceUpdate: {
          surfaceId: "sec",
          components: [
            {
              id: "bad-bind",
              component: {
                Text: { content: { path: "/__proto__/toString" } },
              },
            },
          ],
        },
      });
      expect(r5.ok).toBe(false);
      expect(r5.diagnostics[0]?.code).toBe("PROTOTYPE_POLLUTION");
      expect(adapter.getSurface("sec")?.spec.elements["bad-bind"]).toBeUndefined();
    });

    it("intercepts javascript:, data:, vbscript:, and control-char obfuscated URLs across components & userAction", () => {
      const adapter = createToneA2UIAdapter();
      adapter.processMessage({ createSurface: { surfaceId: "url-sec" } });

      const res = adapter.processMessage({
        surfaceUpdate: {
          surfaceId: "url-sec",
          components: [
            {
              id: "safe-avatar",
              type: "Avatar",
              props: { name: "Ada", src: "https://tonenote.chendahuang.com/avatar.png" },
            },
            {
              id: "xss-avatar",
              type: "Avatar",
              props: { name: "Bad", src: "javascript:alert(1)" },
            },
            {
              id: "obfuscated-avatar",
              type: "Avatar",
              props: { name: "Obf", src: "java\tscript:alert(2)" },
            },
            {
              id: "data-avatar",
              type: "Avatar",
              props: { name: "Data", src: "data:text/html,<script>alert(1)</script>" },
            },
            {
              id: "evil-open-url",
              component: {
                Button: {
                  label: "Open",
                  action: { openUrl: { url: "javascript:void(0)" } },
                },
              },
            },
          ],
        },
      });

      expect(res.ok).toBe(false);
      expect(res.diagnostics.filter((d) => d.code === "UNSAFE_URL")).toHaveLength(4);
      const elements = adapter.getSurface("url-sec")!.spec.elements;
      expect(elements["safe-avatar"]).toBeDefined();
      expect(elements["xss-avatar"]).toBeUndefined();
      expect(elements["obfuscated-avatar"]).toBeUndefined();
      expect(elements["data-avatar"]).toBeUndefined();
      expect(elements["evil-open-url"]).toBeUndefined();

      // buildUserActionMessage rejects unsafe URLs directly and when resolved from state
      expect(() =>
        buildUserActionMessage("url-sec", "btn-1", "navigate", {
          to: "javascript:alert(1)",
        })
      ).toThrowError(A2UISecurityError);

      expect(() =>
        buildUserActionMessage(
          "url-sec",
          "btn-1",
          "navigate",
          { href: { path: "/target" } },
          { target: "data:text/html,<svg onload=alert(1)>" }
        )
      ).toThrowError(A2UISecurityError);

      // Safe URLs pass cleanly
      const safeAction = buildUserActionMessage(
        "url-sec",
        "btn-1",
        "navigate",
        { to: "https://tonenote.chendahuang.com/docs" },
        {}
      );
      expect(safeAction.userAction.context.to).toBe("https://tonenote.chendahuang.com/docs");
    });
  });

  describe("3. Multi-surface isolation & Renderer -> Agent userAction round-trip", () => {
    it("isolates multiple concurrent surfaces completely", () => {
      const adapter = createToneA2UIAdapter();

      adapter.processMessages([
        { createSurface: { surfaceId: "surface-a", sendDataModel: true } },
        { createSurface: { surfaceId: "surface-b", sendDataModel: false } },
        {
          surfaceUpdate: {
            surfaceId: "surface-a",
            components: [{ id: "root-a", type: "Text", props: { content: "Surface A" } }],
          },
        },
        {
          surfaceUpdate: {
            surfaceId: "surface-b",
            components: [{ id: "root-b", type: "Text", props: { content: "Surface B" } }],
          },
        },
        { dataModelUpdate: { surfaceId: "surface-a", path: "/count", value: 10 } },
        { dataModelUpdate: { surfaceId: "surface-b", path: "/count", value: 99 } },
        { beginRendering: { surfaceId: "surface-a", root: "root-a" } },
        { beginRendering: { surfaceId: "surface-b", root: "root-b" } },
      ]);

      expect(adapter.listSurfaces()).toHaveLength(2);
      expect(adapter.getSurfaceSpec("surface-a")?.state).toEqual({ count: 10 });
      expect(adapter.getSurfaceSpec("surface-b")?.state).toEqual({ count: 99 });

      // Deleting surface-a must not impact surface-b
      adapter.processMessage({ deleteSurface: { surfaceId: "surface-a" } });
      expect(adapter.getSurface("surface-a")).toBeUndefined();
      expect(adapter.getSurfaceSpec("surface-b")?.root).toBe("root-b");
      expect(adapter.getSurfaceSpec("surface-b")?.state).toEqual({ count: 99 });
    });

    it("completes a full Agent -> Runtime -> User -> userAction -> Agent round-trip with sendDataModel support", async () => {
      const sentToAgent: A2UIUserActionMessage[] = [];
      const adapter = createToneA2UIAdapter({
        nowIso: () => "2026-12-15T10:30:00.000Z",
        onClientMessage: (msg) => sentToAgent.push(msg),
      });

      // 1. Agent creates surface with sendDataModel: true
      adapter.processMessages([
        {
          version: "1.0",
          createSurface: {
            surfaceId: "order-panel",
            sendDataModel: true,
          },
        },
        {
          version: "1.0",
          surfaceUpdate: {
            surfaceId: "order-panel",
            components: [
              {
                id: "order-card",
                component: {
                  Card: {
                    title: { literalString: "Order Confirmation" },
                    children: { explicitList: ["note-input", "confirm-btn"] },
                  },
                },
              },
              {
                id: "note-input",
                component: {
                  Input: {
                    label: { literalString: "Delivery Note" },
                    value: { path: "/order/note", literalString: "Leave at lobby" },
                  },
                },
              },
              {
                id: "confirm-btn",
                component: {
                  Button: {
                    label: { literalString: "Confirm Order" },
                    variant: { literalString: "primary" },
                    action: {
                      name: "submitForm",
                      context: [
                        { key: "formId", value: { literalString: "order-confirm" } },
                        { key: "payload", value: { path: "/order" } },
                      ],
                    },
                  },
                },
              },
            ],
          },
        },
        {
          version: "1.0",
          beginRendering: { surfaceId: "order-panel", root: "order-card" },
        },
      ]);

      const spec = adapter.getSurfaceSpec("order-panel")!;
      expect(spec).not.toBeNull();

      // 2. Mount into framework-agnostic ToneRendererRuntime with A2UI action handlers
      const runtime = createToneRendererRuntime({
        spec,
        catalog: toneCatalog,
        actionHandlers: adapter.createSurfaceActionHandlers("order-panel", "confirm-btn"),
      });

      // 3. User edits delivery note and presses Confirm Order
      runtime.setState("/order/note", "Ring bell twice");
      const snap = runtime.getSnapshot();
      const confirmNode = snap.tree?.children.find((c) => c.elementKey === "confirm-btn");
      expect(confirmNode).toBeDefined();
      await confirmNode!.emit("press");

      // 4. Verify standard A2UI userAction message emitted to Agent with dataModel snapshot
      expect(sentToAgent).toHaveLength(1);
      const emitted = sentToAgent[0]!;
      expect(emitted.version).toBe("1.0");
      expect(emitted.userAction).toEqual({
        name: "submitForm",
        surfaceId: "order-panel",
        sourceComponentId: "confirm-btn",
        timestamp: "2026-12-15T10:30:00.000Z",
        context: {
          formId: "order-confirm",
          payload: { note: "Ring bell twice" },
        },
      });
      expect(emitted.dataModel).toEqual({
        order: { note: "Ring bell twice" },
      });
      expect(emitted.metadata?.a2uiClientDataModel.surfaces["order-panel"]).toEqual({
        order: { note: "Ring bell twice" },
      });

      // 5. Verify privacy default when sendDataModel is false
      const privateMsg = buildUserActionMessage(
        "order-panel",
        "confirm-btn",
        "notify",
        { title: "Done" },
        { secret: "do-not-leak" },
        { sendDataModel: false, timestamp: "2026-12-15T10:31:00.000Z" }
      );
      expect(privateMsg.dataModel).toBeUndefined();
      expect(privateMsg.metadata).toBeUndefined();

      // 6. Verify ToneSpec -> A2UI -> ToneSpec round-trip
      const originalSpec: ToneSpec = {
        root: "card-rt",
        state: { status: "ready" },
        elements: {
          "card-rt": {
            type: "Card",
            props: { title: "Round Trip" },
            children: ["text-rt"],
          },
          "text-rt": {
            type: "Text",
            props: { content: { $state: "/status" } },
          },
        },
      };
      const exportedMsgs = toneSpecToA2UIMessages("rt-surface", originalSpec);
      const rtAdapter = createToneA2UIAdapter();
      expect(rtAdapter.processMessages(exportedMsgs).ok).toBe(true);
      expect(rtAdapter.getSurfaceSpec("rt-surface")).toEqual(originalSpec);
    });
  });
});
