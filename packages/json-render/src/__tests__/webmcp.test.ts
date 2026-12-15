// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createToneAgent,
  type WebMCPModelContext,
  type WebMCPToolDefinition,
} from "../../../sdk/src/agent.ts";
import {
  createToneRendererRuntime,
  findForbiddenPropViolation,
  isPlainObject,
  mapToneActionRiskToPrimitiveRisk,
  type ToneActionRisk,
  type ToneCatalogLike,
  type ToneSpec,
} from "../core/index.ts";
import {
  attachToneSpecToAgent,
  createToneSpecPrimitiveAdapter,
  type ToneSpecSurfaceSnapshot,
} from "../webmcp.ts";

function createTestCatalog(): ToneCatalogLike & {
  toJsonSchema: () => {
    actions: Record<
      string,
      { description: string; risk: ToneActionRisk; paramsSchema: Record<string, unknown> }
    >;
  };
} {
  const components = new Set(["Card", "Stack", "Text", "Form", "Input", "Switch", "Button"]);
  const actions: Record<
    string,
    { description: string; risk: ToneActionRisk; paramsSchema: Record<string, unknown> }
  > = {
    notify: {
      description: "Emit a non-destructive host notification.",
      risk: "read",
      paramsSchema: {
        type: "object",
        required: ["title"],
        properties: {
          title: { type: "string" },
          tone: { type: "string" },
        },
      },
    },
    submitForm: {
      description: "Submit structured form payload to host app.",
      risk: "write",
      paramsSchema: {
        type: "object",
        required: ["formId"],
        properties: {
          formId: { type: "string" },
          payload: { type: "object" },
        },
      },
    },
    deleteResource: {
      description: "Permanently delete a remote resource.",
      risk: "destructive",
      paramsSchema: {
        type: "object",
        required: ["resourceId"],
        properties: {
          resourceId: { type: "string" },
          resourceType: { type: "string" },
        },
      },
    },
  };

  return {
    name: "Tone Test Catalog",
    version: "1.1.0",
    actions,
    hasComponent: (name) => components.has(name),
    hasAction: (name) => Object.hasOwn(actions, name),
    getActionRisk: (name) => actions[name]?.risk,
    validateProps: (componentType, props) => {
      if (!components.has(componentType)) {
        return {
          ok: false,
          code: "UNKNOWN_COMPONENT",
          message: `Unknown component "${componentType}"`,
          issues: [],
        };
      }
      if (!isPlainObject(props)) {
        return {
          ok: false,
          code: "INVALID_PROPS",
          message: "Props must be an object.",
          issues: [],
        };
      }
      const forbidden = findForbiddenPropViolation(props);
      if (forbidden) {
        return { ok: false, code: "FORBIDDEN_PROP", message: forbidden, issues: [forbidden] };
      }
      return { ok: true, data: props };
    },
    validateActionParams: (actionName, params) => {
      if (!Object.hasOwn(actions, actionName)) {
        return {
          ok: false,
          code: "UNKNOWN_ACTION",
          message: `Unknown action "${actionName}"`,
          issues: [],
        };
      }
      if (!isPlainObject(params)) {
        return {
          ok: false,
          code: "INVALID_ACTION_PARAMS",
          message: "Params must be an object.",
          issues: [],
        };
      }
      const forbidden = findForbiddenPropViolation(params);
      if (forbidden) {
        return { ok: false, code: "FORBIDDEN_PROP", message: forbidden, issues: [forbidden] };
      }
      return { ok: true, data: params };
    },
    validateSpec: (spec) => ({ ok: true, data: spec }),
    toJsonSchema: () => ({ actions }),
  };
}

const toneCatalog = createTestCatalog();

function createMockWebMCPContext() {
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

function createCheckoutSpec(): ToneSpec {
  return {
    root: "root-card",
    state: {
      form: {
        email: "",
        autoRollout: false,
      },
      internal: {
        isAdmin: false,
      },
    },
    elements: {
      "root-card": {
        type: "Card",
        props: { title: "Release Console" },
        children: ["email-input", "rollout-switch", "notify-btn", "delete-btn"],
      },
      "email-input": {
        type: "Input",
        props: {
          label: "Release Contact Email",
          placeholder: "ops@tonenote.dev",
          value: { $bindState: "/form/email" },
        },
        validate: {
          required: "Contact email is required.",
          email: "Must be a valid email address.",
        },
      },
      "rollout-switch": {
        type: "Switch",
        props: {
          label: "Enable Auto Rollout",
          checked: { $bindState: "/form/autoRollout" },
        },
      },
      "notify-btn": {
        type: "Button",
        props: { label: "Ping Team", variant: "secondary" },
        on: {
          press: {
            action: "notify",
            params: { title: "Release Ping", tone: "info" },
          },
        },
      },
      "delete-btn": {
        type: "Button",
        props: { label: "Delete Release", variant: "destructive" },
        on: {
          press: {
            action: "deleteResource",
            params: { resourceId: "rel-42", resourceType: "release" },
          },
        },
      },
    },
  };
}

describe("@tone-ui/json-render × @tone-ui/sdk W3C WebMCP bridge", () => {
  afterEach(() => {
    Object.defineProperty(navigator, "modelContext", {
      value: undefined,
      configurable: true,
    });
  });

  it("completes the full GenUI -> ToneAgent -> navigator.modelContext -> fail-closed approve -> detach loop", async () => {
    const notifyHandler = vi.fn();
    const deleteHandler = vi.fn();
    const submitHandler = vi.fn();

    const runtime = createToneRendererRuntime({
      spec: createCheckoutSpec(),
      catalog: toneCatalog,
      actionHandlers: {
        notify: notifyHandler,
        deleteResource: deleteHandler,
        submitForm: submitHandler,
      },
    });

    const agent = createToneAgent({
      requireApprovalForRisks: ["destructive"],
    });

    // Wire mocked W3C `navigator.modelContext` and sync via zero-arg `agent.syncToWebMCP()`
    const mockWebMCP = createMockWebMCPContext();
    Object.defineProperty(navigator, "modelContext", {
      value: mockWebMCP.context,
      configurable: true,
    });
    const webMcpHandle = agent.syncToWebMCP();

    // Explicit opt-in at Surface level
    const rootEl = document.createElement("div");
    rootEl.setAttribute("data-slot", "genui-surface");
    document.body.appendChild(rootEl);

    const attachment = attachToneSpecToAgent(runtime, agent, {
      ref: "checkout",
      label: "Release Console Surface",
      framework: "headless",
      catalog: toneCatalog,
      getRootElement: () => rootEl,
    });

    // 1. Verify W3C WebMCP auto-registered discovery, Surface, and Catalog Action tools
    expect(mockWebMCP.tools.has("tone_ui_snapshot")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_query")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_checkout_snapshot")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_checkout_setfield")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_checkout_validateform")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_checkout_notify")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_checkout_submitform")).toBe(true);
    expect(mockWebMCP.tools.has("tone_ui_checkout_deleteresource")).toBe(true);

    // Verify risk mapping (`read -> safe`, `write -> confirm`, `destructive -> destructive`)
    const agentNode = agent.snapshot().find((n) => n.ref === "checkout")!;
    expect(agentNode).toBeDefined();
    expect(agentNode.dom.connected).toBe(true);
    const riskByAction = Object.fromEntries(agentNode.actions.map((a) => [a.name, a.risk]));
    expect(riskByAction.notify).toBe(mapToneActionRiskToPrimitiveRisk("read"));
    expect(riskByAction.notify).toBe("safe");
    expect(riskByAction.submitForm).toBe(mapToneActionRiskToPrimitiveRisk("write"));
    expect(riskByAction.submitForm).toBe("confirm");
    expect(riskByAction.deleteResource).toBe(mapToneActionRiskToPrimitiveRisk("destructive"));
    expect(riskByAction.deleteResource).toBe("destructive");
    expect(
      mockWebMCP.tools.get("tone_ui_checkout_deleteresource")?.annotations?.destructiveHint
    ).toBe(true);
    expect(mockWebMCP.tools.get("tone_ui_checkout_notify")?.annotations?.destructiveHint).toBe(
      false
    );

    // 2. Agent inspects surface snapshot via WebMCP
    const snapRes = mockWebMCP.tools.get("tone_ui_checkout_snapshot")!.execute({}) as {
      ok: boolean;
      results: readonly { status: string; output: ToneSpecSurfaceSnapshot }[];
    };
    expect(snapRes.ok).toBe(true);
    const surfaceSnap = snapRes.results[0]!.output;
    expect(surfaceSnap.root).toBe("root-card");
    expect(surfaceSnap.renderedComponentCount).toBe(5);
    expect(surfaceSnap.bindableFields.map((f) => f.statePath)).toEqual([
      "/form/email",
      "/form/autoRollout",
    ]);

    // 3. Agent runs form validation -> detects empty required email
    const invalidFormRes = mockWebMCP.tools.get("tone_ui_checkout_validateform")!.execute({}) as {
      ok: boolean;
      results: readonly { output: { valid: boolean; errors: Record<string, string> } }[];
    };
    expect(invalidFormRes.ok).toBe(true);
    expect(invalidFormRes.results[0]!.output.valid).toBe(false);
    expect(Object.values(invalidFormRes.results[0]!.output.errors)).toContain(
      "Contact email is required."
    );

    // 4. Agent fills bound fields safely via `setField`, while unbound/prototype paths are blocked
    const tamperedUnbound = mockWebMCP.tools.get("tone_ui_checkout_setfield")!.execute({
      statePath: "/internal/isAdmin",
      value: true,
    }) as { ok: boolean; results: readonly { status: string; error?: string }[] };
    expect(tamperedUnbound.ok).toBe(false);
    expect(tamperedUnbound.results[0]!.status).toBe("error");
    expect(runtime.getState("/internal/isAdmin")).toBe(false);

    const tamperedProto = mockWebMCP.tools.get("tone_ui_checkout_setfield")!.execute({
      statePath: "/__proto__/polluted",
      value: true,
    }) as { ok: boolean; results: readonly { status: string }[] };
    expect(tamperedProto.ok).toBe(false);
    expect(tamperedProto.results[0]!.status).toBe("error");

    const fillEmailRes = mockWebMCP.tools.get("tone_ui_checkout_setfield")!.execute({
      statePath: "/form/email",
      value: "ops@tonenote.dev",
    }) as { ok: boolean; results: readonly { status: string }[] };
    expect(fillEmailRes.ok).toBe(true);
    expect(runtime.getState("/form/email")).toBe("ops@tonenote.dev");

    const fillSwitchRes = mockWebMCP.tools.get("tone_ui_checkout_setfield")!.execute({
      statePath: "/form/autoRollout",
      value: true,
    }) as { ok: boolean };
    expect(fillSwitchRes.ok).toBe(true);
    expect(runtime.getState("/form/autoRollout")).toBe(true);

    const validFormRes = mockWebMCP.tools.get("tone_ui_checkout_validateform")!.execute({}) as {
      ok: boolean;
      results: readonly { output: { valid: boolean } }[];
    };
    expect(validFormRes.results[0]!.output.valid).toBe(true);

    // 5. Agent triggers safe read action (`notify`) via WebMCP -> executes cleanly
    const notifyRes = mockWebMCP.tools.get("tone_ui_checkout_notify")!.execute({
      title: "Ready for release",
      tone: "success",
    }) as {
      ok: boolean;
      results: readonly { status: string; output: { promise: Promise<void> } }[];
    };
    expect(notifyRes.ok).toBe(true);
    await notifyRes.results[0]!.output.promise;
    expect(notifyHandler).toHaveBeenCalledTimes(1);
    expect(notifyHandler.mock.calls[0]![0]).toEqual({
      title: "Ready for release",
      tone: "success",
    });

    // 6. Agent triggers `destructive` action (`deleteResource`) -> intercepted fail-closed!
    const deleteAttempt1 = mockWebMCP.tools.get("tone_ui_checkout_deleteresource")!.execute({
      resourceId: "rel-42",
      resourceType: "release",
    }) as {
      ok: boolean;
      results: readonly {
        status: string;
        approval?: { approvalId: string; risk: string; action: string };
      }[];
    };
    expect(deleteAttempt1.ok).toBe(false);
    expect(deleteAttempt1.results[0]!.status).toBe("awaiting_approval");
    expect(deleteAttempt1.results[0]!.approval?.risk).toBe("destructive");
    expect(deleteHandler).not.toHaveBeenCalled();

    // Human rejects first attempt -> never executes
    const rejected = agent.reject(deleteAttempt1.results[0]!.approval!.approvalId);
    expect(rejected?.status).toBe("rejected");
    expect(deleteHandler).not.toHaveBeenCalled();

    // Agent retries -> human approves -> executes cleanly!
    const deleteAttempt2 = mockWebMCP.tools.get("tone_ui_checkout_deleteresource")!.execute({
      resourceId: "rel-42",
      resourceType: "release",
    }) as {
      ok: boolean;
      results: readonly { status: string; approval?: { approvalId: string } }[];
    };
    expect(deleteAttempt2.results[0]!.status).toBe("awaiting_approval");
    const approvalId = deleteAttempt2.results[0]!.approval!.approvalId;

    const approvedStep = agent.approve(approvalId);
    expect(approvedStep.status).toBe("executed");
    const approvedOutput = approvedStep.output as { promise: Promise<void> };
    await approvedOutput.promise;
    expect(deleteHandler).toHaveBeenCalledTimes(1);
    expect(deleteHandler.mock.calls[0]![0]).toEqual({
      resourceId: "rel-42",
      resourceType: "release",
    });

    // 7. Detaching unregisters all surface tools from `navigator.modelContext` automatically
    attachment.detach();
    expect(mockWebMCP.tools.has("tone_ui_checkout_snapshot")).toBe(false);
    expect(mockWebMCP.tools.has("tone_ui_checkout_setfield")).toBe(false);
    expect(mockWebMCP.tools.has("tone_ui_checkout_deleteresource")).toBe(false);
    expect(mockWebMCP.unregisteredNames).toContain("tone_ui_checkout_deleteresource");

    webMcpHandle.dispose();
    runtime.dispose();
    rootEl.remove();
  });

  it("enforces fail-closed blocking even if ToneAgent was created without requireApprovalForRisks or called directly", async () => {
    const deleteHandler = vi.fn();
    const onValidationError = vi.fn();

    const runtime = createToneRendererRuntime({
      spec: createCheckoutSpec(),
      catalog: toneCatalog,
      actionHandlers: { deleteResource: deleteHandler },
      onValidationError,
    });

    // Intentionally omit `requireApprovalForRisks` to verify ZERO bypass path!
    const unguardedAgent = createToneAgent();
    const mockWebMCP = createMockWebMCPContext();
    const webMcpHandle = unguardedAgent.syncToWebMCP(mockWebMCP.context);
    const attachment = attachToneSpecToAgent(runtime, unguardedAgent, {
      ref: "unguarded",
      catalog: toneCatalog,
    });

    // 1. WebMCP / Agent attempt MUST fail closed
    const webMcpRes = mockWebMCP.tools.get("tone_ui_unguarded_deleteresource")!.execute({
      resourceId: "prod-db",
    }) as { ok: boolean; results: readonly { status: string; error?: string }[] };
    expect(webMcpRes.ok).toBe(false);
    expect(webMcpRes.results[0]!.status).toBe("error");
    expect(webMcpRes.results[0]!.error).toContain("APPROVAL_REQUIRED");

    // Let any queued runtime block events flush
    await Promise.resolve();
    await Promise.resolve();
    expect(deleteHandler).not.toHaveBeenCalled();
    expect(onValidationError).toHaveBeenCalledWith(
      expect.objectContaining({ code: "APPROVAL_REQUIRED", actionName: "deleteResource" })
    );

    // 2. Direct primitive adapter invocation MUST ALSO fail closed
    const standaloneAdapter = createToneSpecPrimitiveAdapter(runtime, { catalog: toneCatalog });
    expect(() =>
      standaloneAdapter
        .getAgentDescriptor()!
        .actions.deleteResource!.execute({ resourceId: "prod-db" }, { source: "agent" })
    ).toThrow(/APPROVAL_REQUIRED/);
    expect(deleteHandler).not.toHaveBeenCalled();

    // 3. Direct user UI click via runtime.dispatchAction MUST ALSO fail closed
    await runtime.dispatchAction({
      action: "deleteResource",
      params: { resourceId: "prod-db" },
    });
    expect(deleteHandler).not.toHaveBeenCalled();

    standaloneAdapter.destroy();
    attachment.detach();
    webMcpHandle.dispose();
    runtime.dispose();
  });

  it("shares a unified onApprovalRequired gate across UI user actions and WebMCP agent actions without double-prompting approved tickets", async () => {
    const deleteHandler = vi.fn();
    let allowUserPrompt = false;
    const approvalGate = vi.fn(async () => ({
      approved: allowUserPrompt,
      reason: allowUserPrompt ? "User confirmed" : "User declined",
    }));

    const runtime = createToneRendererRuntime({
      spec: createCheckoutSpec(),
      catalog: toneCatalog,
      actionHandlers: { deleteResource: deleteHandler },
    });

    const agent = createToneAgent({
      requireApprovalForRisks: ["destructive"],
    });

    const attachment = attachToneSpecToAgent(runtime, agent, {
      ref: "unified",
      catalog: toneCatalog,
      onApprovalRequired: approvalGate,
    });

    // User click -> rejected by shared gate
    await runtime.dispatchAction({
      action: "deleteResource",
      params: { resourceId: "item-1" },
    });
    expect(approvalGate).toHaveBeenCalledTimes(1);
    expect(deleteHandler).not.toHaveBeenCalled();

    // User click -> approved by shared gate
    allowUserPrompt = true;
    await runtime.dispatchAction({
      action: "deleteResource",
      params: { resourceId: "item-1" },
    });
    expect(approvalGate).toHaveBeenCalledTimes(2);
    expect(deleteHandler).toHaveBeenCalledTimes(1);

    // Agent triggers destructive -> paused by ToneAgent -> human approves via `agent.approve()`
    // One-time ticket prevents double-prompting `approvalGate`!
    const actRes = agent.act({
      source: "agent",
      steps: [{ ref: "unified", action: "deleteResource", args: { resourceId: "item-2" } }],
    });
    expect(actRes.results[0]!.status).toBe("awaiting_approval");
    const approved = agent.approve(actRes.results[0]!.approval!.approvalId);
    expect(approved.status).toBe("executed");
    await (approved.output as { promise: Promise<void> }).promise;

    expect(deleteHandler).toHaveBeenCalledTimes(2);
    expect(approvalGate).toHaveBeenCalledTimes(2); // No redundant double prompt!

    attachment.detach();
    runtime.dispose();
  });

  it("reflects live streaming and spec updates in ToneAgent snapshots", () => {
    const runtime = createToneRendererRuntime({
      spec: { root: "", elements: {} },
      catalog: toneCatalog,
      isStreaming: true,
    });
    const agent = createToneAgent();
    const attachment = attachToneSpecToAgent(runtime, agent, {
      ref: "stream-surface",
      catalog: toneCatalog,
    });

    expect(agent.snapshot()[0]?.status).toBe("streaming");
    expect(attachment.getSnapshot().renderedComponentCount).toBe(0);

    runtime.setSpec(createCheckoutSpec(), { isStreaming: false });
    expect(agent.snapshot()[0]?.status).toBe("ready");
    expect(attachment.getSnapshot().renderedComponentCount).toBe(5);

    attachment.detach();
    runtime.dispose();
  });
});
