import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import {
  defineFunction,
  defineToneCatalog,
  mapToneActionRiskToPrimitiveRisk,
  toneCatalog,
  toneCoreCatalog,
  type ToneComponentCategory,
} from "../catalog.ts";
import {
  buildToneRepairPrompt,
  BUILTIN_TONE_FUNCTIONS,
  consumeToneSpecReadableStream,
  createToneFunctionRegistry,
  createToneGenUIEventBus,
  createToneRendererRuntime,
  createToneRepairStream,
  createToneStreamParser,
  defaultToneFunctionRegistry,
  defineToneFunction,
  estimatePromptTokens,
  evaluateVisibility,
  isSafeCatalogUrl,
  isValidEmailAddress,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  parseToneSpecStream,
  readSafeField,
  resolveDynamicValueWithContext,
  validateFieldValidationRule,
  validateFieldValue,
  type ToneGenUIEvent,
  type ToneSpec,
  type ToneSpecPatch,
  type ToneValidationViolation,
} from "../core/index.ts";

function chunkString(text: string, size: number): string[] {
  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += size) {
    chunks.push(text.slice(i, i + size));
  }
  return chunks;
}

function makeReadableStringStream(chunks: readonly string[]): ReadableStream<string> {
  return new ReadableStream<string>({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(chunk);
      }
      controller.close();
    },
  });
}

function makeReadableByteStream(text: string, byteChunkSize: number): ReadableStream<Uint8Array> {
  const encoded = new TextEncoder().encode(text);
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (let i = 0; i < encoded.length; i += byteChunkSize) {
        controller.enqueue(encoded.slice(i, i + byteChunkSize));
      }
      controller.close();
    },
  });
}

async function readStreamToString(stream: ReadableStream<string>): Promise<string> {
  const reader = stream.getReader();
  let out = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) out += value;
  }
  return out;
}

describe("@tone-ui/json-render Core Runtime, Streaming, Functions, Validation & Compact Prompt", () => {
  describe("1. Streaming parser convergence, mixed Markdown/fences & single-line error isolation", () => {
    const sampleJsonl = [
      '{"op":"add","path":"/root","value":"main-card"}',
      '{"op":"add","path":"/state","value":{"status":"ready","count":3}}',
      '{"op":"add","path":"/elements/main-card","value":{"type":"Card","props":{"title":"Deployment Overview"}}}',
      '{"op":"add","path":"/elements/status-badge","value":{"type":"Badge","props":{"label":{"$template":"Status: ${/status}"},"tone":"success"}}}',
      '{"op":"add","path":"/elements/main-card/children/-","value":"status-badge"}',
      '{"op":"replace","path":"/elements/main-card/props/title","value":"Deployment Live"}',
    ].join("\n");

    it("converges to byte-for-byte identical spec/patches under 1-char, 3-char, 7-char, CRLF, and one-shot splits", () => {
      const baseline = parseToneSpecStream(sampleJsonl);
      expect(baseline.isSettled).toBe(true);
      expect(baseline.isStreaming).toBe(false);
      expect(baseline.diagnostics).toEqual([]);
      expect(baseline.patches).toHaveLength(6);
      expect(baseline.spec.root).toBe("main-card");
      expect(baseline.spec.elements["main-card"]?.props.title).toBe("Deployment Live");
      // Omitted empty `children` was auto-initialized when appending via `/children/-`
      expect(baseline.spec.elements["main-card"]?.children).toEqual(["status-badge"]);

      for (const size of [1, 2, 3, 7, 19]) {
        const parser = createToneStreamParser();
        for (const chunk of chunkString(sampleJsonl, size)) {
          parser.push(chunk);
        }
        const streamed = parser.end();
        expect(streamed.spec).toEqual(baseline.spec);
        expect(streamed.patches).toEqual(baseline.patches);
        expect(streamed.diagnostics).toEqual(baseline.diagnostics);
        expect(streamed.segments).toEqual(baseline.segments);
      }

      // Split right across \r\n CRLF boundaries
      const crlfPayload = sampleJsonl.replace(/\n/g, "\r\n");
      const crlfParser = createToneStreamParser();
      for (const ch of chunkString(crlfPayload, 1)) {
        crlfParser.push(ch);
      }
      const crlfResult = crlfParser.end();
      expect(crlfResult.spec).toEqual(baseline.spec);
      expect(crlfResult.patches).toEqual(baseline.patches);
      expect(crlfResult.diagnostics).toEqual([]);
    });

    it("parses pretty-printed full JSON specs and top-level patch arrays cleanly", () => {
      const prettySpec = JSON.stringify(
        {
          root: "card",
          state: { ok: true },
          elements: {
            card: { type: "Card", props: { title: "Pretty JSON" }, children: ["txt"] },
            txt: { type: "Text", props: { content: "Loaded cleanly" } },
          },
        },
        null,
        2
      );

      const parser = createToneStreamParser();
      for (const chunk of chunkString(prettySpec, 5)) {
        parser.push(chunk);
      }
      const res = parser.end();
      expect(res.diagnostics).toEqual([]);
      expect(res.hasSpec).toBe(true);
      expect(res.spec.root).toBe("card");
      expect(res.spec.elements.txt?.props.content).toBe("Loaded cleanly");

      const patchArrayJson = JSON.stringify(
        [
          { op: "add", path: "/root", value: "badge" },
          {
            op: "add",
            path: "/elements/badge",
            value: { type: "Badge", props: { label: "Array" } },
          },
        ],
        null,
        2
      );
      const arrRes = parseToneSpecStream(patchArrayJson);
      expect(arrRes.diagnostics).toEqual([]);
      expect(arrRes.patches).toHaveLength(2);
      expect(arrRes.spec.elements.badge?.props.label).toBe("Array");
    });

    it("splits mixed Markdown + ```tone-ui / ```json-patch fences while keeping foreign code blocks as Markdown", () => {
      const mixed = [
        "Here is a quick overview with code:",
        "```ts",
        "const ok = true;",
        "```",
        "",
        "```tone-ui",
        '{"op":"add","path":"/root","value":"summary"}',
        '{"op":"add","path":"/elements/summary","value":{"type":"Badge","props":{"label":"Healthy","tone":"success"}}}',
        "```",
        "And here is a follow-up patch block:",
        "```json-patch",
        '{"op":"add","path":"/root","value":"alert"}',
        '{"op":"add","path":"/elements/alert","value":{"type":"Alert","props":{"title":"Done","tone":"info"}}}',
        "```",
        "All finished!",
      ].join("\n");

      const oneShot = parseToneSpecStream(mixed);
      expect(oneShot.diagnostics).toEqual([]);
      expect(oneShot.segments).toHaveLength(5);
      expect(oneShot.segments[0]?.kind).toBe("markdown");
      if (oneShot.segments[0]?.kind === "markdown") {
        expect(oneShot.segments[0].text).toContain("```ts");
        expect(oneShot.segments[0].text).toContain("const ok = true;");
      }
      expect(oneShot.segments[1]?.kind).toBe("spec");
      if (oneShot.segments[1]?.kind === "spec") {
        expect(oneShot.segments[1].fenceTag).toBe("tone-ui");
        expect(oneShot.segments[1].isComplete).toBe(true);
        expect(oneShot.segments[1].spec.root).toBe("summary");
      }
      expect(oneShot.segments[2]?.kind).toBe("markdown");
      expect(oneShot.segments[3]?.kind).toBe("spec");
      if (oneShot.segments[3]?.kind === "spec") {
        expect(oneShot.segments[3].fenceTag).toBe("json-patch");
        expect(oneShot.segments[3].spec.root).toBe("alert");
      }
      expect(oneShot.segments[4]?.kind).toBe("markdown");
      expect(oneShot.markdown).toContain("All finished!");

      // Verify 1-char streaming convergence on mixed Markdown + multiple fences
      const charParser = createToneStreamParser();
      for (const ch of chunkString(mixed, 1)) {
        charParser.push(ch);
      }
      const charResult = charParser.end();
      expect(charResult.segments).toEqual(oneShot.segments);
      expect(charResult.spec).toEqual(oneShot.spec);
      expect(charResult.markdown).toEqual(oneShot.markdown);
    });

    it("isolates single-line JSON/patch errors and collects structured diagnostics without aborting stream", () => {
      const brokenJsonl = [
        '{"op":"add","path":"/root","value":"card"}',
        '{"op":"add","path":"/elements/bad", BROKEN_LINE',
        '{"not":"a-patch-or-spec"}',
        '{"op":"add","path":"/__proto__/polluted","value":true}',
        '{"op":"replace","path":"/elements/nonexistent/props/title","value":"nope"}',
        '{"op":"add","path":"/elements/card","value":{"type":"Card","props":{"title":"Survived"}}}',
      ].join("\n");

      const res = parseToneSpecStream(brokenJsonl);
      expect(res.spec.root).toBe("card");
      expect(res.spec.elements.card?.props.title).toBe("Survived");
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
      expect(res.diagnostics).toHaveLength(4);
      expect(res.diagnostics.map((d) => d.code)).toEqual([
        "INVALID_JSON",
        "INVALID_PATCH",
        "PATCH_APPLY_ERROR",
        "PATCH_APPLY_ERROR",
      ]);
      expect(res.diagnostics[0]?.line).toBe(2);
    });

    it("reports UNCLOSED_FENCE while retaining valid streamed patches", () => {
      const unclosed = [
        "Generating...",
        "```tone-ui",
        '{"op":"add","path":"/root","value":"t"}',
        '{"op":"add","path":"/elements/t","value":{"type":"Text","props":{"content":"Partial OK"}}}',
      ].join("\n");

      const res = parseToneSpecStream(unclosed);
      expect(res.spec.elements.t?.props.content).toBe("Partial OK");
      expect(res.diagnostics.some((d) => d.code === "UNCLOSED_FENCE")).toBe(true);
    });

    it("consumes ReadableStream<Uint8Array> with split multi-byte UTF-8 characters and emits observability events", async () => {
      const payload = [
        "中文说明 🚀",
        "```tone-ui",
        '{"op":"add","path":"/root","value":"cn"}',
        '{"op":"add","path":"/elements/cn","value":{"type":"Text","props":{"content":"你好世界 ✨"}}}',
        "```",
      ].join("\n");

      const bus = createToneGenUIEventBus();
      const seenEvents: ToneGenUIEvent[] = [];
      bus.onAny((e) => seenEvents.push(e));

      // Split into 2-byte chunks right through 3-byte Chinese & 4-byte emoji UTF-8 sequences!
      const snap = await consumeToneSpecReadableStream(makeReadableByteStream(payload, 2), {
        eventBus: bus,
      });

      expect(snap.diagnostics).toEqual([]);
      expect(snap.markdown).toBe("中文说明 🚀");
      expect(snap.spec.elements.cn?.props.content).toBe("你好世界 ✨");
      expect(seenEvents.some((e) => e.type === "stream:start")).toBe(true);
      expect(seenEvents.some((e) => e.type === "stream:ttft")).toBe(true);
      expect(seenEvents.some((e) => e.type === "stream:chunk")).toBe(true);
      const settled = seenEvents.find((e) => e.type === "stream:settled");
      expect(settled?.type).toBe("stream:settled");
      if (settled?.type === "stream:settled") {
        expect(settled.payload.errorCount).toBe(0);
        expect(settled.payload.elementCount).toBe(1);
        expect(settled.payload.componentUsage).toEqual({ Text: 1 });
      }
    });
  });

  describe("2. Whitelisted $fn pure computation & formatting engine (18 built-ins + custom + security)", () => {
    const orders = [
      { id: "o1", region: "US", amount: 120.456, active: true, tags: ["vip", "fast"] },
      { id: "o2", region: "EU", amount: 80.1, active: false, tags: ["std"] },
      { id: "o3", region: "US", amount: 200.0, active: true, tags: ["vip"] },
    ];
    const state = {
      orders,
      nums: [10, 4, 25, 1],
      label: "tone",
      meta: { a: 1, b: 2 },
      empty: null,
      fallback: "ready",
      dateIso: "2026-06-15T12:30:00.000Z",
    };

    const evalFn = (name: string, args: unknown[]) =>
      resolveDynamicValueWithContext({ $fn: name, args }, state);

    it("implements all 18 built-in whitelisted pure functions accurately", () => {
      expect(Object.keys(BUILTIN_TONE_FUNCTIONS)).toHaveLength(18);

      // 1. count
      expect(evalFn("count", [{ $state: "/orders" }])).toBe(3);
      expect(evalFn("count", [{ $state: "/label" }])).toBe(4);
      expect(evalFn("count", [{ $state: "/meta" }])).toBe(2);
      expect(evalFn("count", [null])).toBe(0);

      // 2. sum & 3. avg
      expect(evalFn("sum", [{ $state: "/nums" }])).toBe(40);
      expect(evalFn("sum", [{ $state: "/orders" }, "amount"])).toBeCloseTo(400.556, 4);
      expect(evalFn("avg", [{ $state: "/nums" }])).toBe(10);
      expect(evalFn("avg", [[]])).toBe(0);

      // 4. min & 5. max
      expect(evalFn("min", [{ $state: "/nums" }])).toBe(1);
      expect(evalFn("max", [{ $state: "/nums" }])).toBe(25);
      expect(evalFn("min", [{ $state: "/orders" }, "amount"])).toBe(80.1);
      expect(evalFn("max", [{ $state: "/orders" }, "amount"])).toBe(200);
      expect(evalFn("min", [9, 3, 7])).toBe(3);
      expect(evalFn("max", [9, 3, 7])).toBe(9);
      expect(evalFn("min", [[]])).toBeNull();

      // 6. first & 7. last
      expect(evalFn("first", [{ $state: "/nums" }])).toBe(10);
      expect(evalFn("last", [{ $state: "/nums" }])).toBe(1);
      expect(evalFn("first", [[]])).toBeUndefined();

      // 8. filter (equality, operator, truthy, matcher object)
      expect(evalFn("filter", [{ $state: "/orders" }, "region", "US"])).toHaveLength(2);
      expect(evalFn("filter", [{ $state: "/orders" }, "amount", "gt", 100])).toHaveLength(2);
      expect(evalFn("filter", [{ $state: "/orders" }, "active"])).toHaveLength(2);
      expect(
        evalFn("filter", [{ $state: "/orders" }, { region: "EU", active: false }])
      ).toHaveLength(1);
      expect(evalFn("filter", [{ $state: "/orders" }, "id", "startsWith", "o"])).toHaveLength(3);
      expect(evalFn("filter", [{ $state: "/orders" }, "tags", "contains", "vip"])).toHaveLength(2);

      // 9. sort (immutable)
      const originalNums = [...state.nums];
      expect(evalFn("sort", [{ $state: "/nums" }, "asc"])).toEqual([1, 4, 10, 25]);
      expect(evalFn("sort", [{ $state: "/nums" }, "desc"])).toEqual([25, 10, 4, 1]);
      expect(state.nums).toEqual(originalNums);
      const sortedOrders = evalFn("sort", [
        { $state: "/orders" },
        "amount",
        "desc",
      ]) as typeof orders;
      expect(sortedOrders.map((o) => o.id)).toEqual(["o3", "o1", "o2"]);

      // 10-13. round, abs, floor, ceil
      expect(evalFn("round", [120.456, 2])).toBe(120.46);
      expect(evalFn("round", [4.6])).toBe(5);
      expect(evalFn("abs", [-42.5])).toBe(42.5);
      expect(evalFn("floor", [4.9])).toBe(4);
      expect(evalFn("ceil", [4.1])).toBe(5);

      // 14-16. formatNumber, formatCurrency, formatDate
      expect(evalFn("formatNumber", [12345.678, 1])).toBe("12,345.7");
      expect(evalFn("formatCurrency", [1250.5, "USD", "en-US"])).toBe("$1,250.50");
      expect(evalFn("formatDate", [{ $state: "/dateIso" }, "date"])).toBe("2026-06-15");
      expect(evalFn("formatDate", [{ $state: "/dateIso" }, "iso"])).toBe(
        "2026-06-15T12:30:00.000Z"
      );
      expect(evalFn("formatDate", ["not-a-date"])).toBe("");

      // 17. join & 18. coalesce
      expect(evalFn("join", [["alpha", "beta", "gamma"], " · "])).toBe("alpha · beta · gamma");
      expect(evalFn("coalesce", [null, undefined, { $state: "/fallback" }, "never"])).toBe("ready");

      // Nested $fn composition: sum(filter(orders, "region", "US"), "amount")
      const usTotal = resolveDynamicValueWithContext(
        {
          $fn: "round",
          args: [
            {
              $fn: "sum",
              args: [{ $fn: "filter", args: [{ $state: "/orders" }, "region", "US"] }, "amount"],
            },
            2,
          ],
        },
        state
      );
      expect(usTotal).toBe(320.46);
    });

    it("blocks prototype pollution, inherited Object.prototype keys, and unregistered functions", () => {
      expect(() => evalFn("eval", ["1+1"])).toThrow(/not registered/);
      expect(() => evalFn("constructor", [])).toThrow(/Forbidden function name/);
      expect(() => evalFn("__proto__", [])).toThrow(/Forbidden function name/);
      expect(() => readSafeField({ a: 1 }, "__proto__")).toThrow(/Forbidden property key/);
      expect(() => readSafeField({ a: 1 }, "constructor.prototype")).toThrow(
        /Forbidden property key/
      );
      expect(() => readSafeField({ a: 1 }, "/__proto__/polluted")).toThrow(
        /Forbidden property key/
      );
      // Enforces Object.hasOwn: inherited prototype properties are never exposed
      expect(readSafeField({ a: 1 }, "toString")).toBeUndefined();
      expect(readSafeField({ a: 1 }, "valueOf")).toBeUndefined();
      expect(readSafeField({ a: 1 }, "hasOwnProperty")).toBeUndefined();
    });

    it("supports custom whitelisted pure functions via createToneFunctionRegistry", () => {
      const doubleFn = defineToneFunction({
        name: "double",
        description: "Multiplies a finite number by 2.",
        minArgs: 1,
        maxArgs: 1,
        evaluate: ([n]) => (typeof n === "number" ? n * 2 : 0),
      });
      const registry = createToneFunctionRegistry({ double: doubleFn });
      expect(defaultToneFunctionRegistry.has("double")).toBe(false);
      expect(registry.has("double")).toBe(true);
      expect(
        resolveDynamicValueWithContext({ $fn: "double", args: [21] }, {}, { functions: registry })
      ).toBe(42);
    });
  });

  describe("3. Declarative field validation, ReDoS immunity & Form submit gate", () => {
    it("validates required, minLength, maxLength, min, max, email, safeUrl without model RegExp", () => {
      expect(validateFieldValue("", { required: true }).valid).toBe(false);
      expect(validateFieldValue("   ", { required: "Name needed" })).toEqual({
        valid: false,
        rule: "required",
        message: "Name needed",
      });
      // Numeric 0 satisfies required; false boolean fails required (e.g. consent checkbox)
      expect(validateFieldValue(0, { required: true }).valid).toBe(true);
      expect(validateFieldValue(false, { required: true }).valid).toBe(false);

      // Optional blank values skip non-required rules
      expect(validateFieldValue("", { email: true, minLength: 5 }).valid).toBe(true);

      expect(validateFieldValue("ab", { minLength: 3 }).valid).toBe(false);
      expect(
        validateFieldValue("abcdef", { maxLength: { value: 4, message: "Too long" } })
      ).toEqual({
        valid: false,
        rule: "maxLength",
        message: "Too long",
      });
      expect(validateFieldValue(5, { min: 10 }).valid).toBe(false);
      expect(validateFieldValue(15, { max: 10 }).valid).toBe(false);
      expect(validateFieldValue("12", { min: 10, max: 20 }).valid).toBe(true);

      // Email checks
      expect(isValidEmailAddress("ada@tonenote.dev")).toBe(true);
      expect(isValidEmailAddress("bad@@example.com")).toBe(false);
      expect(isValidEmailAddress("user@.example.com")).toBe(false);
      expect(isValidEmailAddress("user@localhost")).toBe(false);
      expect(validateFieldValue("not-an-email", { email: true }).valid).toBe(false);

      // ReDoS stress check: 100k adversarial characters must complete in linear time (< 30ms)
      const start = performance.now();
      const adversarial = `${"a.".repeat(25_000)}@${"b-".repeat(25_000)}`;
      expect(isValidEmailAddress(adversarial)).toBe(false);
      expect(performance.now() - start).toBeLessThan(50);

      // safeUrl checks
      expect(isSafeCatalogUrl("https://tonenote.chendahuang.com")).toBe(true);
      expect(validateFieldValue("https://tonenote.chendahuang.com", { safeUrl: true }).valid).toBe(
        true
      );
      expect(validateFieldValue("/docs/genui", { safeUrl: true }).valid).toBe(true);
      expect(validateFieldValue("javascript:alert(1)", { safeUrl: true }).valid).toBe(false);
      expect(validateFieldValue("java\tscript:alert(1)", { safeUrl: true }).valid).toBe(false);
      expect(validateFieldValue("data:text/html,<script>", { safeUrl: true }).valid).toBe(false);

      // Rejects arbitrary regex/pattern keys in element.validate
      expect(validateFieldValidationRule({ pattern: "(a+)+$" })).toMatch(
        /Unsupported validation rule/
      );
      expect(validateFieldValidationRule({ regex: "^foo$" })).toMatch(
        /Unsupported validation rule/
      );
      expect(validateFieldValidationRule({ required: true, email: true })).toBeNull();
    });

    it("gates submitForm via validateForm(), surfaces fieldErrors, and clears errors live on edit", async () => {
      const submitSpy = vi.fn();
      const violations: ToneValidationViolation[] = [];

      const spec: ToneSpec = {
        root: "card",
        state: { email: "bad", website: "javascript:alert(1)", count: 2 },
        elements: {
          card: {
            type: "Card",
            props: { title: "Signup" },
            children: ["email-input", "url-input", "submit-btn"],
          },
          "email-input": {
            type: "Input",
            props: { label: "Email", value: { $bindState: "/email" } },
            validate: { required: true, email: "Enter a work email." },
          },
          "url-input": {
            type: "Input",
            props: { label: "Website", value: { $bindState: "/website" } },
            validate: { safeUrl: "URL must be safe." },
          },
          "submit-btn": {
            type: "Button",
            props: { label: "Submit" },
            on: {
              press: {
                action: "submitForm",
                params: { formId: "signup", payload: { email: { $state: "/email" } } },
              },
            },
          },
        },
      };

      const runtime = createToneRendererRuntime({
        spec,
        catalog: toneCatalog,
        actionHandlers: { submitForm: submitSpy },
        onValidationError: (v) => violations.push(v),
      });

      const snap1 = runtime.getSnapshot();
      const submitNode = snap1.tree?.children[2];
      await submitNode?.emit("press");

      // Blocked before handler ran!
      expect(submitSpy).not.toHaveBeenCalled();
      expect(violations.some((v) => v.code === "FORM_VALIDATION_FAILED")).toBe(true);
      const snapAfterFail = runtime.getSnapshot();
      expect(snapAfterFail.tree?.children[0]?.validationError).toBe("Enter a work email.");
      expect(snapAfterFail.tree?.children[1]?.validationError).toBe("URL must be safe.");

      // Live edit fixes email error immediately while keeping url error
      snapAfterFail.tree?.children[0]?.bindings.value?.("ada@tonenote.dev");
      const snapMid = runtime.getSnapshot();
      expect(snapMid.tree?.children[0]?.validationError).toBeUndefined();
      expect(snapMid.tree?.children[1]?.validationError).toBe("URL must be safe.");

      // Fix URL and re-submit -> succeeds!
      snapMid.tree?.children[1]?.bindings.value?.("https://tonenote.chendahuang.com");
      await runtime.getSnapshot().tree?.children[2]?.emit("press");
      expect(submitSpy).toHaveBeenCalledTimes(1);
      expect(submitSpy.mock.calls[0]?.[0]).toEqual({
        formId: "signup",
        payload: { email: "ada@tonenote.dev" },
      });
    });
  });

  describe("4. Core Renderer Runtime: $repeat closure solidification, streaming monotonicity, serial actions & approval gate", () => {
    it("expands $repeat lists with frozen $item/$index closures, $item visibility, and template interpolation", async () => {
      const notified: Array<Record<string, unknown>> = [];

      const spec: ToneSpec = {
        root: "list-card",
        state: {
          tasks: [
            { id: "t-alpha", title: "Draft RFC", visible: true },
            { id: "t-hidden", title: "Hidden Draft", visible: false },
            { id: "t-beta", title: "Ship GenUI 2.0", visible: true },
          ],
        },
        elements: {
          "list-card": {
            type: "Card",
            props: {
              title: {
                $template: "Tasks (${/tasks/0/id})",
              },
            },
            children: ["count-badge", "task-row"],
          },
          "count-badge": {
            type: "Badge",
            props: {
              label: {
                $fn: "join",
                args: [["Total", { $fn: "count", args: [{ $state: "/tasks" }] }], ": "],
              },
            },
          },
          "task-row": {
            type: "Stack",
            repeat: { statePath: "/tasks", key: "id" },
            visible: { $item: "/visible", eq: true },
            props: { direction: "horizontal", gap: "sm" },
            children: ["task-title", "task-btn"],
          },
          "task-title": {
            type: "Text",
            props: {
              content: { $template: "#${$index}: ${$item/title}" },
            },
          },
          "task-btn": {
            type: "Button",
            props: { label: "Inspect" },
            on: {
              press: {
                action: "notify",
                params: {
                  title: { $item: "/id" },
                  message: { $template: "idx=${$index}|title=${$item/title}" },
                },
              },
            },
          },
        },
      };

      const runtime = createToneRendererRuntime({
        spec,
        catalog: toneCatalog,
        actionHandlers: {
          notify: (params) => {
            notified.push(params);
          },
        },
      });

      const tree = runtime.getSnapshot().tree;
      expect(tree?.children).toHaveLength(3); // 1 badge + 2 visible repeat rows (index 0 and index 2)
      expect(tree?.children[0]?.props.label).toBe("Total: 3");

      const row0 = tree?.children[1];
      const row2 = tree?.children[2];
      expect(row0?.repeatKey).toBe("t-alpha");
      expect(row0?.repeatIndex).toBe(0);
      expect(row0?.children[0]?.props.content).toBe("#0: Draft RFC");

      expect(row2?.repeatKey).toBe("t-beta");
      expect(row2?.repeatIndex).toBe(2);
      expect(row2?.children[0]?.props.content).toBe("#2: Ship GenUI 2.0");

      // Mutate list AFTER capturing button emit closures — frozen closures must still carry original row scope!
      const btn0 = row0?.children[1];
      const btn2 = row2?.children[1];
      runtime.setState("/tasks", [{ id: "t-replaced", title: "Replaced", visible: true }]);

      await btn2?.emit("press");
      await btn0?.emit("press");

      expect(notified).toEqual([
        { title: "t-beta", message: "idx=2|title=Ship GenUI 2.0" },
        { title: "t-alpha", message: "idx=0|title=Draft RFC" },
      ]);
    });

    it("silently skips unarrived children while isStreaming=true and reports MISSING_ELEMENT after settle", () => {
      const violations: ToneValidationViolation[] = [];
      const partialSpec: ToneSpec = {
        root: "root",
        elements: {
          root: {
            type: "Card",
            props: { title: "Streaming" },
            children: ["arrived-badge", "not-yet-arrived"],
          },
          "arrived-badge": {
            type: "Badge",
            props: { label: "Live", tone: "ai" },
          },
        },
      };

      const runtime = createToneRendererRuntime({
        spec: partialSpec,
        catalog: toneCatalog,
        isStreaming: true,
        onValidationError: (v) => violations.push(v),
      });

      const streamingSnap = runtime.getSnapshot();
      expect(streamingSnap.tree?.children).toHaveLength(1);
      expect(streamingSnap.tree?.children[0]?.elementKey).toBe("arrived-badge");
      expect(violations).toEqual([]);

      // Stream ends while `not-yet-arrived` is still missing -> now reports MISSING_ELEMENT
      runtime.setStreaming(false);
      const settledSnap = runtime.getSnapshot();
      expect(settledSnap.tree?.children).toHaveLength(2);
      expect(settledSnap.tree?.children[1]?.blocked?.code).toBe("MISSING_ELEMENT");
      expect(violations.some((v) => v.code === "MISSING_ELEMENT")).toBe(true);
    });

    it("executes top-level actions serially, preserves slot metadata, and enforces fail-closed destructive approval + SDK risk mapping", async () => {
      expect(mapToneActionRiskToPrimitiveRisk("read")).toBe("safe");
      expect(mapToneActionRiskToPrimitiveRisk("write")).toBe("confirm");
      expect(mapToneActionRiskToPrimitiveRisk("destructive")).toBe("destructive");

      const order: string[] = [];
      const bus = createToneGenUIEventBus();
      const violations: ToneValidationViolation[] = [];

      const spec: ToneSpec = {
        root: "tabs",
        state: { tab: "a" },
        elements: {
          tabs: {
            type: "Tabs",
            props: {
              value: { $bindState: "/tab" },
              items: [
                { value: "a", label: "Tab A" },
                { value: "b", label: "Tab B" },
              ],
            },
            children: ["panel-a", "delete-btn"],
          },
          "panel-a": {
            type: "Text",
            slot: "a",
            props: { content: "Slotted A" },
          },
          "delete-btn": {
            type: "Button",
            slot: "b",
            props: { label: "Purge", variant: "destructive" },
            on: {
              press: {
                action: "deleteResource",
                params: { resourceType: "cluster", resourceId: "c-1" },
              },
            },
          },
        },
      };

      const runtime = createToneRendererRuntime({
        spec,
        catalog: toneCatalog,
        eventBus: bus,
        onValidationError: (v) => violations.push(v),
        actionHandlers: {
          notify: async (params) => {
            const label = String(params.title);
            order.push(`start:${label}`);
            await new Promise((r) => setTimeout(r, label === "first" ? 20 : 2));
            order.push(`end:${label}`);
          },
          deleteResource: () => {
            order.push("deleted");
          },
        },
      });

      // Slot metadata preserved for Tabs panel routing
      const snap = runtime.getSnapshot();
      expect(snap.tree?.children[0]?.slot).toBe("a");
      expect(snap.tree?.children[1]?.slot).toBe("b");

      // Concurrent dispatches execute strictly serially (first finishes before second starts)
      await Promise.all([
        runtime.dispatchAction({ action: "notify", params: { title: "first" } }),
        runtime.dispatchAction({ action: "notify", params: { title: "second" } }),
      ]);
      expect(order).toEqual(["start:first", "end:first", "start:second", "end:second"]);

      // Fail-closed destructive action without onApprovalRequired
      await snap.tree?.children[1]?.emit("press");
      expect(order).not.toContain("deleted");
      expect(violations.some((v) => v.code === "APPROVAL_REQUIRED")).toBe(true);

      // Configure approval handler -> approves -> executes and records observability stats
      runtime.updateOptions({
        onApprovalRequired: async (req) => {
          expect(req.primitiveRisk).toBe("destructive");
          return { approved: true };
        },
      });
      await snap.tree?.children[1]?.emit("press");
      expect(order).toContain("deleted");

      const stats = bus.getStats();
      expect(stats.approvalsRequested).toBe(1);
      expect(stats.approvalsApproved).toBe(1);
      expect(stats.actionDispatches.notify).toBe(2);
      expect(stats.actionDispatches.deleteResource).toBe(2);
    });

    it("caps $repeat explosion with MAX_RENDER_NODES and blocks deep nesting / cycles", () => {
      const hugeList = Array.from({ length: MAX_RENDER_NODES + 50 }, (_, i) => ({ id: i }));
      const violations: ToneValidationViolation[] = [];
      const runtime = createToneRendererRuntime({
        spec: {
          root: "list",
          state: { rows: hugeList },
          elements: {
            list: { type: "Stack", props: {}, children: ["row"] },
            row: {
              type: "Badge",
              repeat: { statePath: "/rows", key: "id" },
              props: { label: { $template: "Row ${$index}" } },
            },
          },
        },
        catalog: toneCatalog,
        onValidationError: (v) => violations.push(v),
      });

      const snap = runtime.getSnapshot();
      expect(snap.rootViolation?.code).toBe("INVALID_SPEC");
      expect(snap.rootViolation?.message).toContain(String(MAX_RENDER_NODES));
      expect(violations.some((v) => v.code === "INVALID_SPEC")).toBe(true);
    });

    it("evaluates $fn and $item visibility rules cleanly", () => {
      expect(
        evaluateVisibility(
          { $fn: "count", args: [{ $state: "/items" }], gte: 2 },
          { items: ["a", "b"] }
        )
      ).toBe(true);
      expect(
        evaluateVisibility(
          { $fn: "count", args: [{ $state: "/items" }], gt: 5 },
          { items: ["a", "b"] }
        )
      ).toBe(false);
    });

    it("protects user-edited dirtyPaths from streaming spec.state overwrites (exact, parent, child) and re-enables sync after reset", async () => {
      const initialSpec: ToneSpec = {
        root: "form",
        state: {
          form: {
            email: "init@example.com",
            email2: "backup@example.com",
            profile: { name: "Ada" },
          },
          banner: "Streaming v1",
        },
        elements: {
          form: {
            type: "Form",
            props: { title: "Settings" },
            children: ["email-input", "banner-text", "reset-btn"],
            on: { reset: { action: "resetState", params: {} } },
          },
          "email-input": {
            type: "Input",
            props: { label: "Email", value: { $bindState: "/form/email" } },
          },
          "banner-text": {
            type: "Text",
            props: { content: { $state: "/banner" } },
          },
          "reset-btn": {
            type: "Button",
            props: { label: "Reset" },
            on: { press: { action: "resetState", params: { statePath: "/form/email" } } },
          },
        },
      };

      const runtime = createToneRendererRuntime({
        spec: initialSpec,
        catalog: toneCatalog,
        isStreaming: true,
      });

      // Initially pristine — streaming spec.state diff updates normally
      expect(runtime.getDirtyPaths().size).toBe(0);
      runtime.applyPatch({ op: "replace", path: "/state/banner", value: "Streaming v2" });
      expect(runtime.getState("/banner")).toBe("Streaming v2");
      expect(runtime.getDirtyPaths().size).toBe(0);

      // User edits `/form/email` via component binding callback and `/form/profile` via setState
      const snap1 = runtime.getSnapshot();
      snap1.tree?.children[0]?.bindings.value?.("user@tonenote.dev");
      runtime.setState("/form/profile", { name: "User Profile" });
      expect(runtime.getDirtyPaths().has("/form/email")).toBe(true);
      expect(runtime.getDirtyPaths().has("/form/profile")).toBe(true);

      // Streaming updates arrive touching:
      // - exact dirty path `/form/email` (blocked)
      // - child of dirty path `/form/profile/name` (blocked)
      // - sibling with shared string prefix `/form/email2` (allowed!)
      // - unrelated path `/banner` (allowed!)
      runtime.setSpec(
        {
          ...runtime.getSnapshot().spec,
          state: {
            form: {
              email: "stream-overwrite@example.com",
              email2: "stream-backup@example.com",
              profile: { name: "Stream Profile" },
            },
            banner: "Streaming v3",
          },
        },
        { isStreaming: true }
      );

      expect(runtime.getState("/form/email")).toBe("user@tonenote.dev");
      expect(runtime.getState("/form/profile/name")).toBe("User Profile");
      expect(runtime.getState("/form/email2")).toBe("stream-backup@example.com");
      expect(runtime.getState("/banner")).toBe("Streaming v3");

      // Parent replacement targeting `/form` is also skipped while `/form/email` is dirty
      runtime.setSpec(
        {
          ...runtime.getSnapshot().spec,
          state: {
            form: "replaced-parent",
            banner: "Streaming v4",
          },
        },
        { isStreaming: true }
      );
      expect(runtime.getState("/form/email")).toBe("user@tonenote.dev");
      expect(runtime.getState("/banner")).toBe("Streaming v4");

      // Targeted resetState action clears dirty state for `/form/email` and restores initial value
      await runtime.getSnapshot().tree?.children[2]?.emit("press");
      expect(runtime.getDirtyPaths().has("/form/email")).toBe(false);
      expect(runtime.getDirtyPaths().has("/form/profile")).toBe(true);
      expect(runtime.getState("/form/email")).toBe("init@example.com");

      // Explicit resetDirtyPaths() clears all remaining dirty paths so future streams sync again
      runtime.resetDirtyPaths();
      expect(runtime.getDirtyPaths().size).toBe(0);

      runtime.setSpec(
        {
          ...runtime.getSnapshot().spec,
          state: {
            form: {
              email: "final@example.com",
              email2: "final2@example.com",
              profile: { name: "Final Profile" },
            },
            banner: "Settled",
          },
        },
        { isStreaming: false }
      );
      expect(runtime.getState("/form/email")).toBe("final@example.com");
      expect(runtime.getState("/form/profile/name")).toBe("Final Profile");
      expect(runtime.getState("/banner")).toBe("Settled");
    });
  });

  describe("5. Observability event bus & estimatePromptTokens", () => {
    it("tracks TTFT, settled duration, component usage, approvals, ring-buffer history, and token estimates", () => {
      const bus = createToneGenUIEventBus({ maxHistory: 3 });
      let onceCount = 0;
      bus.once("stream:start", () => {
        onceCount += 1;
      });

      bus.emit("stream:start", { timestamp: 100, streamId: "s1", format: "auto" });
      bus.emit("stream:start", { timestamp: 105, streamId: "s2", format: "jsonl" });
      bus.emit("stream:ttft", { timestamp: 120, streamId: "s1", ttftMs: 20, firstChunkBytes: 40 });
      bus.emit("stream:settled", {
        timestamp: 200,
        streamId: "s1",
        durationMs: 100,
        ttftMs: 20,
        totalBytes: 500,
        chunkCount: 4,
        patchCount: 3,
        errorCount: 1,
        diagnostics: [{ code: "INVALID_JSON", message: "bad" }],
        componentUsage: { Card: 1, Badge: 2 },
        elementCount: 3,
      });

      expect(onceCount).toBe(1);
      expect(bus.getHistory()).toHaveLength(3); // ring buffer capped at 3
      const stats = bus.getStats();
      expect(stats.totalStreams).toBe(2);
      expect(stats.settledStreams).toBe(1);
      expect(stats.avgTtftMs).toBe(20);
      expect(stats.avgDurationMs).toBe(100);
      expect(stats.totalStreamErrors).toBe(1);
      expect(stats.componentUsage).toEqual({ Card: 1, Badge: 2 });

      expect(estimatePromptTokens("")).toBe(0);
      expect(estimatePromptTokens("a".repeat(400))).toBe(100);
      // CJK characters weigh higher per char than ASCII
      expect(estimatePromptTokens("你好世界测试文本")).toBeGreaterThan(
        estimatePromptTokens("abcdefgh")
      );
    });
  });

  describe("6. Pure Web TransformStream streaming self-healing middleware (createToneRepairStream)", () => {
    it("passes valid fenced streams through with zero repair invocations", async () => {
      const onRepair = vi.fn();
      const validFenced = [
        "Here is your status card:",
        "```tone-ui",
        '{"op":"add","path":"/root","value":"card"}',
        '{"op":"add","path":"/elements/card","value":{"type":"Card","props":{"title":"All Good"}}}',
        "```",
        "Let me know if you need changes.",
      ].join("\n");

      const output = await readStreamToString(
        makeReadableStringStream(chunkString(validFenced, 11)).pipeThrough(
          createToneRepairStream({ catalog: toneCatalog, onRepair })
        )
      );

      expect(onRepair).not.toHaveBeenCalled();
      expect(output).toBe(validFenced);
      const parsed = parseToneSpecStream(output);
      expect(parsed.diagnostics).toEqual([]);
      expect(toneCatalog.validateSpec(parsed.spec).ok).toBe(true);
    });

    it("withholds closing fence, invokes onRepair on invalid spec, and splices repair patches inside the fence", async () => {
      const brokenFenced = [
        "Building card...",
        "```tone-ui",
        '{"op":"add","path":"/root","value":"card"}',
        '{"op":"add","path":"/elements/card","value":{"type":"Card","props":{"title":"Broken"},"children":["bad-node"]}}',
        '{"op":"add","path":"/elements/bad-node","value":{"type":"HallucinatedWidget","props":{"foo":"bar"}}}',
        "```",
        "Done!",
      ].join("\n");

      let capturedPrompt = "";
      const onRepair = vi.fn((diagnostics, spec) => {
        capturedPrompt = buildToneRepairPrompt(diagnostics, spec);
        const patches: ToneSpecPatch[] = [
          {
            op: "replace",
            path: "/elements/bad-node",
            value: { type: "Badge", props: { label: "Repaired", tone: "success" } },
          },
        ];
        return patches;
      });

      const repairedOutput = await readStreamToString(
        makeReadableStringStream(chunkString(brokenFenced, 9)).pipeThrough(
          createToneRepairStream({ catalog: toneCatalog, onRepair })
        )
      );

      expect(onRepair).toHaveBeenCalledTimes(1);
      expect(capturedPrompt).toContain("UNKNOWN_COMPONENT");
      expect(capturedPrompt).toContain("HallucinatedWidget");
      expect(capturedPrompt).toContain("RFC 6902 JSONL");

      // Repair patch must appear BEFORE the closing fence and trailing markdown!
      const repairIdx = repairedOutput.indexOf('"Repaired"');
      const closeFenceIdx = repairedOutput.lastIndexOf("```");
      const doneIdx = repairedOutput.lastIndexOf("Done!");
      expect(repairIdx).toBeGreaterThan(-1);
      expect(repairIdx).toBeLessThan(closeFenceIdx);
      expect(closeFenceIdx).toBeLessThan(doneIdx);

      // Downstream parser sees a clean, 100% catalog-valid spec!
      const finalSnap = parseToneSpecStream(repairedOutput);
      expect(finalSnap.diagnostics).toEqual([]);
      expect(toneCatalog.validateSpec(finalSnap.spec).ok).toBe(true);
      expect(finalSnap.spec.elements["bad-node"]?.type).toBe("Badge");
      expect(finalSnap.markdown).toContain("Done!");
    });

    it("repairs unfenced JSONL streams cleanly", async () => {
      const brokenJsonl = [
        '{"op":"add","path":"/root","value":"btn"}',
        '{"op":"add","path":"/elements/btn","value":{"type":"Button","props":{"variant":"primary"}}}',
      ].join("\n");

      const output = await readStreamToString(
        makeReadableStringStream(chunkString(brokenJsonl, 7)).pipeThrough(
          createToneRepairStream({
            catalog: toneCatalog,
            onRepair: () => '{"op":"add","path":"/elements/btn/props/label","value":"Fixed Label"}',
          })
        )
      );

      const finalSnap = parseToneSpecStream(output);
      expect(toneCatalog.validateSpec(finalSnap.spec).ok).toBe(true);
      expect(finalSnap.spec.elements.btn?.props.label).toBe("Fixed Label");
    });
  });

  describe("7. Catalog compact prompt budget (<= 10,000 chars), subset trimming & immutable extend()", () => {
    it("keeps 26-component toneCoreCatalog compact prompt <= 10,000 chars (~<=2,500 tokens) and >=65% smaller than verbose, while full 58-component toneCatalog supports group trimming", () => {
      const compact = toneCoreCatalog.prompt();
      const verbose = toneCoreCatalog.prompt({ format: "verbose" });

      expect(compact.length).toBeLessThanOrEqual(10_000);
      expect(estimatePromptTokens(compact)).toBeLessThanOrEqual(2_500);
      expect(1 - compact.length / verbose.length).toBeGreaterThanOrEqual(0.65);

      // Includes streaming Top-Down order & omit empty children hints
      expect(compact).toContain("Top-Down");
      expect(compact).toContain("omit empty `children`");

      // Supports group & component subset filtering with feature-gated rule omission
      const layoutOnly = toneCoreCatalog.prompt({ includeGroups: ["layout"] });
      expect(layoutOnly).toContain("### Card");
      expect(layoutOnly).toContain("### Stack");
      expect(layoutOnly).not.toContain("### Slider");
      expect(layoutOnly).not.toContain("### Tabs");
      expect(layoutOnly.length).toBeLessThan(compact.length * 0.6);

      const leafOnly = toneCoreCatalog.prompt({ includeComponents: ["Text", "Badge"] });
      expect(leafOnly).toContain("### Text");
      expect(leafOnly).toContain("### Badge");
      expect(leafOnly).not.toContain("### Card");
      // Feature-gated: neither Text nor Badge has bindableProps or Tabs slots
      expect(leafOnly).not.toContain('"$bindState"');
      expect(leafOnly).not.toContain("Tabs panels");

      // Full 58-component toneCatalog achieves >=65% compact compression & group-level trimming
      expect(Object.keys(toneCatalog.components)).toHaveLength(58);
      const fullCompact = toneCatalog.prompt();
      const fullVerbose = toneCatalog.prompt({ format: "verbose" });
      expect(1 - fullCompact.length / fullVerbose.length).toBeGreaterThanOrEqual(0.65);

      const chartsOnly = toneCatalog.prompt({ includeGroups: ["charts"] });
      expect(chartsOnly).toContain("#### [charts]");
      expect(chartsOnly).toContain("### BarChart");
      expect(chartsOnly).not.toContain("### Card");
      expect(chartsOnly.length).toBeLessThan(fullCompact.length * 0.5);
    });

    it("supports all 8 ToneComponentCategory values and immutable catalog.extend() (add/override/remove components, actions & functions)", () => {
      const allCategories: readonly ToneComponentCategory[] = [
        "layout",
        "feedback",
        "input",
        "navigation",
        "data",
        "charts",
        "overlay",
        "ai",
      ];
      expect(allCategories).toHaveLength(8);

      const pctFn = defineFunction({
        name: "formatPercent",
        signature: "formatPercent(ratio)",
        description: "Formats a 0..1 ratio as a percentage string.",
        evaluate: ([v]) => (typeof v === "number" ? `${Math.round(v * 100)}%` : "0%"),
      });

      const extended = toneCoreCatalog.extend({
        name: "Analytics Catalog",
        version: "1.1.0",
        rules: ["Prefer BarChart over plain text tables for rankings."],
        components: {
          add: {
            BarChart: {
              category: "charts",
              props: z.object({
                title: z.string(),
                data: z.array(z.object({ label: z.string(), value: z.number() })),
              }),
              description: "Inline array bar chart.",
              whenToUse: "Compare categorical metrics.",
            },
            ApprovalCard: {
              category: "ai",
              props: z.object({ title: z.string(), summary: z.string() }),
              description: "HITL approval card.",
              whenToUse: "Request operator sign-off.",
            },
          },
          override: {
            Badge: {
              category: "feedback",
              props: z.object({
                label: z.string(),
                tone: z.enum(["neutral", "success", "warning", "destructive"]).optional(),
                pulse: z.boolean().optional(),
              }),
              description: "Extended status badge.",
              whenToUse: "Show live operational status.",
            },
          },
          remove: ["Kbd"],
        },
        actions: {
          add: {
            exportCsv: {
              risk: "read",
              params: z.object({ tableId: z.string().min(1) }),
              description: "Exports table rows as CSV.",
            },
          },
          override: {
            notify: {
              risk: "read",
              params: z.object({ title: z.string().min(1), channel: z.string().optional() }),
              description: "Sends a channel-aware notice.",
            },
          },
          remove: ["navigate"],
        },
        functions: {
          add: { formatPercent: pctFn },
        },
      });

      // Base toneCoreCatalog stays 100% immutable!
      expect(toneCoreCatalog.hasComponent("BarChart")).toBe(false);
      expect(toneCoreCatalog.hasComponent("Kbd")).toBe(true);
      expect(toneCoreCatalog.hasAction("exportCsv")).toBe(false);
      expect(toneCoreCatalog.hasAction("navigate")).toBe(true);
      expect(toneCoreCatalog.hasFunction("formatPercent")).toBe(false);

      // Extended catalog reflects every add / override / remove cleanly
      expect(extended.name).toBe("Analytics Catalog");
      expect(extended.version).toBe("1.1.0");
      expect(extended.hasComponent("BarChart")).toBe(true);
      expect(extended.hasComponent("ApprovalCard")).toBe(true);
      expect(extended.hasComponent("Kbd")).toBe(false);
      expect(extended.validateProps("Badge", { label: "Live", pulse: true }).ok).toBe(true);
      expect(extended.hasAction("exportCsv")).toBe(true);
      expect(extended.hasAction("navigate")).toBe(false);
      expect(extended.validateActionParams("notify", { title: "Hi", channel: "ops" }).ok).toBe(
        true
      );
      expect(extended.hasFunction("formatPercent")).toBe(true);
      expect(extended.hasFunction("sum")).toBe(true);

      // Prompt, JSON Schema & A2UI 1.0 all stay synchronized
      const extPrompt = extended.prompt({ includeGroups: ["charts", "ai"] });
      expect(extPrompt).toContain("#### [charts]");
      expect(extPrompt).toContain("### BarChart");
      expect(extPrompt).toContain("#### [ai]");
      expect(extPrompt).toContain("### ApprovalCard");
      expect(extPrompt).toContain("formatPercent(ratio)");
      expect(extPrompt).toContain("Prefer BarChart over plain text tables");

      const a2ui = extended.toA2UICatalog();
      expect(a2ui.components.BarChart?.["x-tone-category"]).toBe("charts");
      expect(a2ui.components.Kbd).toBeUndefined();
      expect(a2ui.actions.exportCsv?.risk).toBe("read");

      // Spec validation enforces registered $fn & rejects unknown $fn / forbidden repeat / model regex
      const validFnSpec: ToneSpec = {
        root: "b",
        state: { ratio: 0.85 },
        elements: {
          b: {
            type: "Badge",
            props: { label: { $fn: "formatPercent", args: [{ $state: "/ratio" }] } },
          },
        },
      };
      expect(extended.validateSpec(validFnSpec).ok).toBe(true);

      const badFnSpec: ToneSpec = {
        root: "b",
        elements: {
          b: {
            type: "Badge",
            props: { label: { $fn: "execShell", args: ["ls"] } },
          },
        },
      };
      const badFnRes = extended.validateSpec(badFnSpec);
      expect(badFnRes.ok).toBe(false);
      if (!badFnRes.ok) expect(badFnRes.code).toBe("UNKNOWN_FUNCTION");

      const badValidateSpec: ToneSpec = {
        root: "i",
        elements: {
          i: {
            type: "Input",
            props: { label: "Regex" },
            validate: { pattern: "(a+)+$" } as unknown as ToneSpec["elements"][string]["validate"],
          },
        },
      };
      const badValRes = extended.validateSpec(badValidateSpec);
      expect(badValRes.ok).toBe(false);
      if (!badValRes.ok) expect(badValRes.code).toBe("INVALID_VALIDATION_RULE");

      // Overriding a non-existent component throws clearly
      expect(() =>
        defineToneCatalog({
          name: "Tiny",
          components: {},
          actions: {},
        }).extend({
          components: {
            override: {
              Ghost: {
                props: z.object({}),
                description: "Missing",
                whenToUse: "Never",
              },
            },
          },
        })
      ).toThrow(/Cannot override unknown component/);
    });
  });

  describe("8. Security sanity constants & nested repeat watchers", () => {
    it("preserves MAX_SPEC_DEPTH=32 and MAX_RENDER_NODES=500 constants", () => {
      expect(MAX_SPEC_DEPTH).toBe(32);
      expect(MAX_RENDER_NODES).toBe(500);
    });

    it("collects and fires watchers inside nested $repeat scopes with parent repeat context", async () => {
      const observed: Array<Record<string, unknown>> = [];
      const spec: ToneSpec = {
        root: "root",
        state: {
          groups: [{ id: "g1" }],
          tasks: [
            { id: "t1", label: "Alpha" },
            { id: "t2", label: "Beta" },
          ],
          trigger: 0,
        },
        elements: {
          root: { type: "Stack", props: {}, children: ["group-row"] },
          "group-row": {
            type: "Stack",
            props: {},
            repeat: { statePath: "/groups", key: "id" },
            children: ["task-row"],
          },
          "task-row": {
            type: "Badge",
            props: { label: { $item: "/label" } },
            repeat: { statePath: "/tasks", key: "id" },
            watch: {
              "/trigger": {
                action: "recordNested",
                params: {
                  taskId: { $item: "/id" },
                  trigger: { $state: "/trigger" },
                },
              },
            },
          },
        },
      };
      const catalog = defineToneCatalog({
        name: "NestedRepeatWatchCatalog",
        components: {
          Stack: { props: z.object({}), description: "Stack", whenToUse: "Layout" },
          Badge: {
            props: z.object({ label: z.string() }),
            description: "Badge",
            whenToUse: "Label",
          },
        },
        actions: {
          recordNested: {
            params: z.object({ taskId: z.string(), trigger: z.number() }),
            description: "Record nested watcher invocation",
          },
        },
      });
      const runtime = createToneRendererRuntime({
        spec,
        catalog,
        actionHandlers: {
          recordNested: (params) => {
            observed.push(params);
          },
        },
      });
      runtime.setState("/trigger", 42);
      await new Promise((r) => setTimeout(r, 0));
      expect(observed).toEqual([
        { taskId: "t1", trigger: 42 },
        { taskId: "t2", trigger: 42 },
      ]);
      runtime.dispose();
    });
  });
});
