// @vitest-environment happy-dom

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { toneCatalog } from "../../catalog.ts";
import {
  createToneGenUIEventBus,
  createToneRendererRuntime,
  type ToneSpec,
} from "../../core/index.ts";
import {
  chunkStreamInput,
  createMockActionHandler,
  DEFAULT_TONE_DEVTOOLS_PRESETS,
  mulberry32,
  TONE_CHUNK_STRATEGIES,
  ToneGenUIDevtools,
  verifyAllChunkStrategies,
  verifyStreamConvergence,
} from "../index.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function setNativeInputValue(input: HTMLInputElement, value: string): void {
  const descriptor = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value");
  descriptor?.set?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

function setNativeTextareaValue(textarea: HTMLTextAreaElement, value: string): void {
  const descriptor = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value");
  descriptor?.set?.call(textarea, value);
  textarea.dispatchEvent(new Event("input", { bubbles: true }));
  textarea.dispatchEvent(new Event("change", { bubbles: true }));
}

function setNativeSelectValue(select: HTMLSelectElement, value: string): void {
  const descriptor = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, "value");
  descriptor?.set?.call(select, value);
  select.dispatchEvent(new Event("change", { bubbles: true }));
}

async function flushAsync(): Promise<void> {
  await Promise.resolve();
  await Promise.resolve();
  await Promise.resolve();
}

describe("@tone-ui/json-render/devtools: chunker, Proxy mock-actions & offline 5-panel DevTools", () => {
  describe("1. mulberry32 deterministic chunker & stream-vs-batch convergence verification", () => {
    it("mulberry32 produces identical sequences for identical seeds and distinct sequences for different seeds", () => {
      const a1 = mulberry32(42);
      const a2 = mulberry32(42);
      const b1 = mulberry32(99);

      const seqA1 = Array.from({ length: 12 }, () => a1());
      const seqA2 = Array.from({ length: 12 }, () => a2());
      const seqB1 = Array.from({ length: 12 }, () => b1());

      expect(seqA1).toEqual(seqA2);
      expect(seqA1).not.toEqual(seqB1);
      for (const n of seqA1) {
        expect(n).toBeGreaterThanOrEqual(0);
        expect(n).toBeLessThan(1);
      }
    });

    it("implements all 4 chunking strategies with exact reconstruction and strategy-specific guarantees", () => {
      const sample = [
        '{"op":"add","path":"/root","value":"card-1"}',
        '{"op":"add","path":"/elements/card-1","value":{"type":"Card","props":{"title":"你好 Tone 🚀"}}}',
      ].join("\r\n");

      // llm-like deterministic for same seed
      const llmRun1 = chunkStreamInput(sample, "llm-like", 1337);
      const llmRun2 = chunkStreamInput(sample, "llm-like", 1337);
      expect(llmRun1).toEqual(llmRun2);
      expect(llmRun1.map((c) => c.text).join("")).toBe(sample);
      expect(llmRun1.length).toBeGreaterThan(3);

      // fixed-24 slices every non-final chunk to exact length 24
      const fixedChunks = chunkStreamInput(sample, "fixed-24", 42);
      expect(fixedChunks.map((c) => c.text).join("")).toBe(sample);
      for (let i = 0; i < fixedChunks.length - 1; i += 1) {
        expect(fixedChunks[i]!.text.length).toBe(24);
      }

      // per-line preserves CRLF terminators
      const lineChunks = chunkStreamInput(sample, "per-line", 42);
      expect(lineChunks).toHaveLength(2);
      expect(lineChunks[0]!.text.endsWith("\r\n")).toBe(true);
      expect(lineChunks.map((c) => c.text).join("")).toBe(sample);

      // per-char preserves Unicode code points including astral emoji
      const charChunks = chunkStreamInput(sample, "per-char", 42);
      expect(charChunks.map((c) => c.text).join("")).toBe(sample);
      expect(charChunks.some((c) => c.text === "🚀")).toBe(true);
    });

    it("verifies strict batch-vs-stream convergence across all 4 strategies for JSON, JSONL & mixed Markdown", () => {
      const jsonPreset = DEFAULT_TONE_DEVTOOLS_PRESETS[0]!.source;
      const jsonlPreset = DEFAULT_TONE_DEVTOOLS_PRESETS[1]!.source;
      const mixedPreset = DEFAULT_TONE_DEVTOOLS_PRESETS[2]!.source;

      for (const input of [jsonPreset, jsonlPreset, mixedPreset]) {
        const results = verifyAllChunkStrategies(input, 2026);
        expect(results).toHaveLength(TONE_CHUNK_STRATEGIES.length);
        for (const res of results) {
          expect(res.status).toBe("converged");
          expect(res.converged).toBe(true);
          expect(res.diffs).toEqual([]);
          expect(res.timeline.length).toBe(res.chunkCount);
          expect(res.streamedSnapshot.spec).toEqual(res.batchSnapshot.spec);
          expect(res.streamedSnapshot.markdown).toBe(res.batchSnapshot.markdown);
        }
      }

      // Also verify malformed isolated JSONL line converges identically between chunked & batch
      const noisyJsonl = [
        '{"op":"add","path":"/root","value":"c1"}',
        "{BROKEN LINE",
        '{"op":"add","path":"/elements/c1","value":{"type":"Text","props":{"content":"ok"}}}',
      ].join("\n");
      for (const strategy of TONE_CHUNK_STRATEGIES) {
        const res = verifyStreamConvergence(noisyJsonl, strategy, 7);
        expect(res.status).toBe("converged");
        expect(res.streamedSnapshot.diagnostics).toHaveLength(1);
        expect(res.streamedSnapshot.spec.elements.c1?.props.content).toBe("ok");
      }
    });
  });

  describe("2. JS Proxy mock-actions sandbox (createMockActionHandler)", () => {
    it("intercepts arbitrary declared/ad-hoc actions via Proxy, supports delayMs & overrides, and logs full metadata", async () => {
      const overrideSpy = vi.fn(async (params: Record<string, unknown>) => ({
        saved: true,
        echo: params.formId,
      }));
      const sandbox = createMockActionHandler({
        delayMs: 12,
        catalog: toneCatalog,
        overrides: {
          submitForm: overrideSpy,
        },
      });

      // Proxy must not look like a Promise thenable or expose prototype keys
      expect((sandbox.handlers as Record<string, unknown>).then).toBeUndefined();
      expect((sandbox.handlers as Record<string, unknown>).__proto__).toBeUndefined();

      // Call overridden action
      const res1 = await sandbox.invoke("submitForm", {
        formId: "billing",
        payload: { plan: "pro" },
      });
      expect(overrideSpy).toHaveBeenCalledTimes(1);
      expect(res1.status).toBe("completed");
      expect(res1.risk).toBe("write");
      expect(res1.approvalResult).toBe("not-required");
      expect(res1.overridden).toBe(true);
      expect(res1.simulatedDelayMs).toBe(12);
      expect(res1.result).toEqual({ saved: true, echo: "billing" });

      // Call un-registered ad-hoc action directly through Proxy
      const adHocHandler = sandbox.handlers.syncExternalCrm;
      expect(typeof adHocHandler).toBe("function");
      await adHocHandler!(
        { recordId: "crm-42" },
        {
          state: {},
          getState: () => ({}),
          setState: () => {},
          dispatch: async () => {},
        }
      );

      const logs = sandbox.getLogs();
      expect(logs).toHaveLength(2);
      expect(logs[1]!.action).toBe("syncExternalCrm");
      expect(logs[1]!.status).toBe("completed");
      expect(logs[1]!.params).toEqual({ recordId: "crm-42" });
      expect(logs[1]!.overridden).toBe(false);
    });

    it("enforces fail-closed approval for destructive actions and integrates cleanly with createToneRendererRuntime", async () => {
      const spec: ToneSpec = {
        root: "card",
        state: { enabled: false },
        elements: {
          card: {
            type: "Card",
            props: { title: "Test" },
            children: ["toggle-btn", "delete-btn"],
          },
          "toggle-btn": {
            type: "Button",
            props: { label: "Toggle" },
            on: { press: { action: "toggleState", params: { statePath: "/enabled" } } },
          },
          "delete-btn": {
            type: "Button",
            props: { label: "Delete", variant: "destructive" },
            on: {
              press: {
                action: "deleteResource",
                params: { resourceType: "key", resourceId: "k-1" },
              },
            },
          },
        },
      };

      const sandbox = createMockActionHandler({ catalog: toneCatalog });
      const runtime = createToneRendererRuntime({
        spec,
        catalog: toneCatalog,
        actionHandlers: sandbox.handlers,
        onApprovalRequired: sandbox.onApprovalRequired,
      });

      // Built-in toggleState mutates live state AND logs in sandbox
      await runtime.dispatchAction({ action: "toggleState", params: { statePath: "/enabled" } });
      expect(runtime.getState("/enabled")).toBe(true);
      expect(sandbox.getLogs()).toHaveLength(1);
      expect(sandbox.getLogs()[0]!.action).toBe("toggleState");

      // Destructive action is rejected fail-closed by default
      await runtime.dispatchAction({
        action: "deleteResource",
        params: { resourceType: "key", resourceId: "k-1" },
      });
      const rejectedLog = sandbox.getLogs()[1]!;
      expect(rejectedLog.action).toBe("deleteResource");
      expect(rejectedLog.risk).toBe("destructive");
      expect(rejectedLog.approvalResult).toBe("rejected");
      expect(rejectedLog.status).toBe("rejected");

      // Approving allows execution and logs approvalResult === "approved"
      sandbox.setApprovalHandler(async () => ({ approved: true, reason: "Verified in test" }));
      await runtime.dispatchAction({
        action: "deleteResource",
        params: { resourceType: "key", resourceId: "k-1" },
      });
      const approvedLog = sandbox.getLogs()[2]!;
      expect(approvedLog.action).toBe("deleteResource");
      expect(approvedLog.risk).toBe("destructive");
      expect(approvedLog.approvalResult).toBe("approved");
      expect(approvedLog.approvalReason).toBe("Verified in test");
      expect(approvedLog.status).toBe("completed");
    });
  });

  describe("3. ToneGenUIDevtools 5-panel rendering & interactions", () => {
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

    it("renders Render panel with live state editing, Proxy action log, and interactive destructive approval", async () => {
      const bus = createToneGenUIEventBus();
      act(() => {
        root.render(<ToneGenUIDevtools eventBus={bus} />);
      });

      expect(container.querySelector('[data-tone-devtools-panel="render"]')).not.toBeNull();
      expect(
        container.querySelector('[data-tone-devtools-convergence-badge="converged"]')
      ).not.toBeNull();

      // Edit live email input inside built-in preview
      const emailInput = container.querySelector<HTMLInputElement>('input[type="email"]');
      expect(emailInput).not.toBeNull();
      act(() => {
        setNativeInputValue(emailInput!, "release@tone.dev");
      });
      const statePre = container.querySelector('[data-tone-devtools-state="json"]');
      expect(statePre?.textContent).toContain("release@tone.dev");

      // Click primary Approve Release button -> logs submitForm in Proxy Action Log
      const buttons = Array.from(
        container.querySelectorAll<HTMLButtonElement>('[data-tone-preview-type="Button"]')
      );
      const submitBtn = buttons.find((b) => b.textContent?.includes("Approve Release"));
      expect(submitBtn).toBeDefined();
      await act(async () => {
        submitBtn!.click();
        await flushAsync();
      });

      const logTable = container.querySelector('[data-tone-devtools-action-log="table"]');
      expect(logTable?.textContent).toContain("submitForm");
      expect(logTable?.textContent).toContain("release@tone.dev");

      // Click destructive Purge Deployment button -> shows interactive Approval Required prompt
      const deleteBtn = buttons.find((b) => b.textContent?.includes("Purge Deployment"));
      expect(deleteBtn).toBeDefined();
      await act(async () => {
        deleteBtn!.click();
        await flushAsync();
      });

      const approvalBanner = container.querySelector(
        '[data-tone-devtools-approval-prompt="active"]'
      );
      expect(approvalBanner).not.toBeNull();
      expect(approvalBanner?.textContent).toContain("deleteResource");

      const approveBtn = container.querySelector<HTMLButtonElement>(
        '[data-tone-devtools-approve="true"]'
      );
      await act(async () => {
        approveBtn!.click();
        await flushAsync();
      });

      expect(container.querySelector('[data-tone-devtools-approval-prompt="active"]')).toBeNull();
      expect(
        container.querySelector('[data-tone-devtools-action-log="table"]')?.textContent
      ).toContain("approved");
      expect(bus.getStats().approvalsApproved).toBe(1);
    });

    it("supports custom renderPreview injection without hard-coupling external renderer", () => {
      const renderPreview = vi.fn(({ spec, isStreaming }) => (
        <div data-custom-preview="true">
          Custom:{spec.root}:{String(isStreaming)}
        </div>
      ));

      act(() => {
        root.render(<ToneGenUIDevtools renderPreview={renderPreview} />);
      });

      expect(renderPreview).toHaveBeenCalled();
      expect(container.querySelector('[data-custom-preview="true"]')?.textContent).toBe(
        "Custom:release-card:false"
      );
    });

    it("exercises Stream panel controls (strategy, seed, Step, Run to End, Reset) & convergence badge", () => {
      const bus = createToneGenUIEventBus();
      act(() => {
        root.render(<ToneGenUIDevtools eventBus={bus} initialTab="stream" />);
      });

      // Switch to JSONL preset
      const jsonlPresetBtn = container.querySelector<HTMLButtonElement>(
        '[data-tone-devtools-preset="jsonl-stream"]'
      );
      act(() => {
        jsonlPresetBtn!.click();
      });

      expect(
        container.querySelector('[data-tone-devtools-stream-convergence="converged"]')
      ).not.toBeNull();

      // Change strategy to per-line and seed to 77
      const strategySelect = container.querySelector<HTMLSelectElement>(
        '[data-tone-devtools-strategy="select"]'
      );
      const seedInput = container.querySelector<HTMLInputElement>(
        '[data-tone-devtools-seed="input"]'
      );
      act(() => {
        setNativeSelectValue(strategySelect!, "per-line");
        setNativeInputValue(seedInput!, "77");
      });

      const timelineRows = container.querySelectorAll(
        '[data-tone-devtools-timeline="table"] tbody tr'
      );
      expect(timelineRows.length).toBe(6);

      // Step once -> progress moves to Step 1 / 6
      const stepBtn = container.querySelector<HTMLButtonElement>(
        '[data-tone-devtools-replay-step="true"]'
      );
      act(() => {
        stepBtn!.click();
      });
      expect(
        container.querySelector('[data-tone-devtools-replay-progress="text"]')?.textContent
      ).toContain("Step 1 / 6");

      // Run to End -> settles and records stream telemetry in EventBus
      const runEndBtn = container.querySelector<HTMLButtonElement>(
        '[data-tone-devtools-replay-end="true"]'
      );
      act(() => {
        runEndBtn!.click();
      });
      expect(
        container.querySelector('[data-tone-devtools-replay-progress="text"]')?.textContent
      ).toContain("Step 6 / 6");
      expect(bus.getStats().settledStreams).toBeGreaterThanOrEqual(1);

      // Reset replay
      const resetBtn = container.querySelector<HTMLButtonElement>(
        '[data-tone-devtools-replay-reset="true"]'
      );
      act(() => {
        resetBtn!.click();
      });
      expect(
        container.querySelector('[data-tone-devtools-replay-progress="text"]')?.textContent
      ).toContain("Step 6 / 6");
    });

    it("exercises Tree panel collapsible nodes, slot/repeat/visible/binding badges, and node inspector", () => {
      const slotSpec: ToneSpec = {
        root: "tabs-root",
        state: { tab: "general", items: [{ id: "i1", name: "Item 1" }] },
        elements: {
          "tabs-root": {
            type: "Tabs",
            props: {
              value: { $bindState: "/tab" },
              items: [{ value: "general", label: "General" }],
            },
            children: ["panel-general"],
          },
          "panel-general": {
            type: "Stack",
            slot: "general",
            visible: { $state: "/tab", eq: "general" },
            props: { direction: "vertical" },
            children: ["row-item"],
          },
          "row-item": {
            type: "Text",
            repeat: { statePath: "/items", key: "id" },
            props: { content: { $item: "/name" } },
          },
        },
      };

      act(() => {
        root.render(<ToneGenUIDevtools initialSpec={slotSpec} initialTab="tree" />);
      });

      const treePanel = container.querySelector('[data-tone-devtools-panel="tree"]');
      expect(treePanel?.textContent).toContain("tabs-root");
      expect(treePanel?.textContent).toContain("slot:general");
      expect(treePanel?.textContent).toContain("repeat:/items");
      expect(treePanel?.textContent).toContain("visible:true");
      expect(treePanel?.textContent).toContain("$bindState:value=/tab");

      // Collapse root hides child nodes
      const collapseBtn = container.querySelector<HTMLButtonElement>(
        'button[aria-label="Collapse tabs-root"]'
      );
      act(() => {
        collapseBtn!.click();
      });
      expect(container.querySelector('[data-tone-tree-node="row-item"]')).toBeNull();

      // Expand root restores child nodes
      const expandBtn = container.querySelector<HTMLButtonElement>(
        'button[aria-label="Expand tabs-root"]'
      );
      act(() => {
        expandBtn!.click();
      });
      expect(container.querySelector('[data-tone-tree-node="row-item"]')).not.toBeNull();
    });

    it("exercises Validation panel detecting forbidden props, unsafe URLs, missing elements, cycles & form errors", () => {
      act(() => {
        root.render(<ToneGenUIDevtools initialTab="validation" />);
      });

      // Default preset is valid
      expect(
        container.querySelector('[data-tone-devtools-validation-empty="true"]')
      ).not.toBeNull();

      // Switch to Security Audit preset -> flags FORBIDDEN_PROP, UNSAFE_URL, MISSING_ELEMENT
      const auditPresetBtn = container.querySelector<HTMLButtonElement>(
        '[data-tone-devtools-preset="security-audit"]'
      );
      act(() => {
        auditPresetBtn!.click();
      });
      expect(
        container.querySelector('[data-tone-devtools-finding-code="FORBIDDEN_PROP"]')
      ).not.toBeNull();
      expect(
        container.querySelector('[data-tone-devtools-finding-code="UNSAFE_URL"]')
      ).not.toBeNull();
      expect(
        container.querySelector('[data-tone-devtools-finding-code="MISSING_ELEMENT"]')
      ).not.toBeNull();

      // Inject cyclic spec via editor -> flags CYCLE_DETECTED
      const editor = container.querySelector<HTMLTextAreaElement>(
        '[data-tone-devtools-editor="source"]'
      );
      const cyclicSpec: ToneSpec = {
        root: "a",
        elements: {
          a: { type: "Stack", props: {}, children: ["b"] },
          b: { type: "Stack", props: {}, children: ["a"] },
        },
      };
      act(() => {
        setNativeTextareaValue(editor!, JSON.stringify(cyclicSpec));
      });
      expect(
        container.querySelector('[data-tone-devtools-finding-code="CYCLE_DETECTED"]')
      ).not.toBeNull();

      // Test form validation error surfacing
      const formInvalidSpec: ToneSpec = {
        root: "email-field",
        state: { email: "not-an-email" },
        elements: {
          "email-field": {
            type: "Input",
            props: { label: "Email", value: { $bindState: "/email" } },
            validate: { required: true, email: "Invalid email format" },
          },
        },
      };
      act(() => {
        setNativeTextareaValue(editor!, JSON.stringify(formInvalidSpec));
      });
      const validateFormBtn = container.querySelector<HTMLButtonElement>(
        '[data-tone-devtools-validate-form="true"]'
      );
      act(() => {
        validateFormBtn!.click();
      });
      expect(
        container.querySelector('[data-tone-devtools-finding-code="FORM_VALIDATION_FAILED"]')
      ).not.toBeNull();
    });

    it("exercises Prompt panel (group filtering, compact vs verbose token savings, and EventBus telemetry)", () => {
      const bus = createToneGenUIEventBus();
      bus.emit("stream:start", { timestamp: 100, streamId: "s-1", format: "jsonl" });
      bus.emit("stream:ttft", { timestamp: 145, streamId: "s-1", ttftMs: 45, firstChunkBytes: 32 });
      bus.emit("stream:settled", {
        timestamp: 320,
        streamId: "s-1",
        durationMs: 220,
        ttftMs: 45,
        totalBytes: 512,
        chunkCount: 14,
        patchCount: 6,
        errorCount: 0,
        diagnostics: [],
        componentUsage: { Card: 1, Button: 2, Input: 1 },
        elementCount: 4,
      });

      act(() => {
        root.render(<ToneGenUIDevtools eventBus={bus} initialTab="prompt" />);
      });

      const compactTokens = Number(
        container.querySelector('[data-tone-devtools-prompt-tokens="value"]')?.textContent ?? "0"
      );
      const savingsText =
        container.querySelector('[data-tone-devtools-prompt-savings="value"]')?.textContent ?? "";
      expect(compactTokens).toBeGreaterThan(0);
      expect(parseFloat(savingsText)).toBeGreaterThan(50);

      // Toggle verbose -> tokens increase dramatically and savings drop to 0%
      const verboseBtn = container.querySelector<HTMLButtonElement>(
        '[data-tone-devtools-prompt-format="verbose"]'
      );
      act(() => {
        verboseBtn!.click();
      });
      const verboseTokens = Number(
        container.querySelector('[data-tone-devtools-prompt-tokens="value"]')?.textContent ?? "0"
      );
      expect(verboseTokens).toBeGreaterThan(compactTokens * 2);

      // Switch back to compact and uncheck `input` group -> further reduces token count
      const compactBtn = container.querySelector<HTMLButtonElement>(
        '[data-tone-devtools-prompt-format="compact"]'
      );
      const inputCheckbox = container.querySelector<HTMLInputElement>(
        '[data-tone-devtools-group="input"]'
      );
      act(() => {
        compactBtn!.click();
        inputCheckbox!.click();
      });
      const filteredTokens = Number(
        container.querySelector('[data-tone-devtools-prompt-tokens="value"]')?.textContent ?? "0"
      );
      expect(filteredTokens).toBeLessThan(compactTokens);

      // Verify EventBus telemetry card renders TTFT, Duration, and component usage bars
      const telemetryCard = container.querySelector('[data-tone-devtools-telemetry="card"]');
      expect(telemetryCard?.textContent).toContain("45ms");
      expect(telemetryCard?.textContent).toContain("220ms");
      expect(container.querySelector('[data-tone-devtools-usage-bar="Button"]')).not.toBeNull();
    });

    it("supports locale='zh' UI strings and keeps JSON editor lines un-wrapped (whiteSpace: pre)", () => {
      act(() => {
        root.render(<ToneGenUIDevtools locale="zh" />);
      });

      const headerText = container.querySelector("header")?.textContent ?? "";
      expect(headerText).toContain("Tone GenUI 调试台");
      expect(headerText).toContain("已收敛");
      expect(headerText).toContain("校验通过");
      expect(container.querySelector('[data-tone-devtools-tab="render"]')?.textContent).toBe(
        "预览"
      );
      expect(container.querySelector('[data-tone-devtools-tab="stream"]')?.textContent).toBe(
        "流回放"
      );

      const editor = container.querySelector<HTMLTextAreaElement>(
        '[data-tone-devtools-editor="source"]'
      );
      expect(editor?.style.whiteSpace).toBe("pre");
      expect(editor?.style.overflowX).toBe("auto");
    });
  });

  describe("4. Static Pure-Offline & Tone Design System Redline Audit", () => {
    it("contains zero hardcoded hex/rgb/hsl colors, zero CDN/network calls, zero Radix UI, and zero transition-all", () => {
      const devtoolsDir = resolve(import.meta.dirname, "..");
      const files = ["chunker.ts", "mock-actions.ts", "ToneGenUIDevtools.tsx", "index.ts"];

      for (const file of files) {
        const content = readFileSync(resolve(devtoolsDir, file), "utf8");
        expect(content, `${file} must not contain hardcoded hex colors`).not.toMatch(
          /#[0-9a-fA-F]{3,8}\b/
        );
        expect(content, `${file} must not contain rgb()/rgba()`).not.toMatch(/\brgba?\s*\(/i);
        expect(content, `${file} must not contain hsl()/hsla()`).not.toMatch(/\bhsla?\s*\(/i);
        expect(content, `${file} must not contain transition-all`).not.toMatch(
          /transition-all|transition\s*:\s*["']all\b/i
        );
        expect(content, `${file} must not import @radix-ui`).not.toContain("@radix-ui");
        expect(
          content,
          `${file} must not import external CDN or perform network requests`
        ).not.toMatch(
          /esm\.sh|unpkg\.com|jsdelivr\.net|cdnjs\.cloudflare|\bfetch\s*\(|sendBeacon|XMLHttpRequest|new\s+WebSocket/i
        );
        expect(content, `${file} must not contain purple/violet AI glow styling`).not.toMatch(
          /purple|violet|fuchsia|neon/i
        );
      }

      const jsonRenderSrcDir = resolve(import.meta.dirname, "../..");
      for (const rel of [
        "registry.tsx",
        "renderer.tsx",
        "chat.tsx",
        "devtools/ToneGenUIDevtools.tsx",
      ]) {
        const content = readFileSync(resolve(jsonRenderSrcDir, rel), "utf8");
        expect(content, `${rel} must not contain raw Tailwind rectangular radii`).not.toMatch(
          /\brounded(?:-[tlbrse]{1,2})?-(?:xs|sm|md|lg|xl|2xl|3xl)\b/
        );
        expect(content, `${rel} must not contain raw arbitrary pixel radii`).not.toMatch(
          /\brounded(?:-[tlbrse]{1,2})?-\[(?!0px\])\d+(?:\.\d+)?(?:px|rem)\]/
        );
        expect(content, `${rel} must not contain raw pixel inline borderRadius`).not.toMatch(
          /borderRadius\s*:\s*(?:["']\d|\d)/
        );
      }

      const devtoolsSrc = readFileSync(resolve(devtoolsDir, "ToneGenUIDevtools.tsx"), "utf8");
      expect(devtoolsSrc).toContain('cornerShape: "superellipse(1.06)"');
      expect(devtoolsSrc).toContain('cornerShape: "inherit"');
      // Round 6 RTL logical alignment & indentation parity
      expect(devtoolsSrc).not.toMatch(/textAlign\s*:\s*["'](?:left|right)["']/);
      expect(devtoolsSrc).not.toMatch(/\bpaddingLeft\s*:/);
      expect(devtoolsSrc).toContain('textAlign: "start"');
      expect(devtoolsSrc).toContain('textAlign: "end"');
      expect(devtoolsSrc).toContain("paddingInlineStart:");
    });
  });
});
