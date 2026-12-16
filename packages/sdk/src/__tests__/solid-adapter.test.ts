// @vitest-environment happy-dom
import { describe, expect, it, vi } from "vitest";
import { ref as vueRef } from "vue";
import { buildMergedVueProps } from "../adapters/vue.ts";
import {
  createShortcut,
  createSolidPrimitiveFactory,
  createSolidTonePrimitive,
  createToneAgent,
  defineTonePrimitive,
  mountVanillaPrimitive,
  ToneDialogPrimitive,
  toSolidSlotProps,
  type SolidAccessor,
  type SolidReactivePrimitives,
  type SolidSetter,
} from "../index.ts";

function createMockSolidRuntime(): {
  reactive: SolidReactivePrimitives;
  cleanups: Array<() => void>;
  effects: Array<() => void>;
  disposeAll: () => void;
  rerunEffects: () => void;
} {
  const cleanups: Array<() => void> = [];
  const effects: Array<() => void> = [];

  const reactive: SolidReactivePrimitives = {
    createSignal<T>(initial: T): [SolidAccessor<T>, SolidSetter<T>] {
      let current = initial;
      const get: SolidAccessor<T> = () => current;
      const set: SolidSetter<T> = (next) => {
        current = typeof next === "function" ? (next as (prev: T) => T)(current) : next;
        return current;
      };
      return [get, set];
    },
    onCleanup(fn) {
      cleanups.push(fn);
    },
    createEffect(fn) {
      effects.push(fn);
      fn();
    },
  };

  return {
    reactive,
    cleanups,
    effects,
    disposeAll: () => {
      for (const fn of cleanups.splice(0)) fn();
    },
    rerunEffects: () => {
      for (const fn of effects) fn();
    },
  };
}

describe("@tone-ui/sdk SolidJS adapter", () => {
  it("maps SlotProps className -> class, merges style/events/ref cleanly", () => {
    const calls: string[] = [];
    const slotRef = vi.fn();
    const userRef = vi.fn();

    const solidProps = toSolidSlotProps(
      {
        role: "button",
        "data-slot": "trigger",
        className: "tone-btn",
        style: { opacity: "1" },
        ref: slotRef,
        onClick: () => calls.push("slot"),
      },
      {
        class: "extra-class",
        style: { color: "var(--tone-ink)" },
        ref: userRef,
        onClick: () => calls.push("user"),
        "data-testid": "open-btn",
      }
    );

    expect(solidProps.class).toBe("tone-btn extra-class");
    expect(solidProps.className).toBeUndefined();
    expect(solidProps.role).toBe("button");
    expect(solidProps["data-slot"]).toBe("trigger");
    expect(solidProps["data-testid"]).toBe("open-btn");
    expect(solidProps.style).toEqual({ opacity: "1", color: "var(--tone-ink)" });

    (solidProps.onClick as (e: Event) => void)(new MouseEvent("click"));
    expect(calls).toEqual(["slot", "user"]);

    const btn = document.createElement("button");
    (solidProps.ref as (el: HTMLElement | null) => void)(btn);
    expect(slotRef).toHaveBeenCalledWith(btn);
    expect(userRef).toHaveBeenCalledWith(btn);
  });

  it("bridges ToneDialogPrimitive with reactive signal updates, ToneAgent, and onCleanup", () => {
    const rt = createMockSolidRuntime();
    const agent = createToneAgent();
    const useTonePrimitive = createSolidPrimitiveFactory(rt.reactive);

    let defaultOpen = false;
    const dialog = useTonePrimitive(ToneDialogPrimitive, {
      options: () => ({ defaultOpen }),
      agent,
      agentRef: "settings-dialog",
      agentLabel: "Settings Dialog",
    });

    expect(dialog.state().open).toBe(false);
    const attached = agent.snapshot().find((e) => e.ref === "settings-dialog");
    expect(attached?.framework).toBe("solid");

    const triggerProps = dialog.getSlotProps("trigger", undefined, { class: "custom-trigger" });
    expect(triggerProps.class).toContain("custom-trigger");
    expect(triggerProps["aria-expanded"]).toBe("false");

    dialog.api.open();
    expect(dialog.state().open).toBe(true);
    expect(dialog.getSlotProps("trigger")["aria-expanded"]).toBe("true");

    // Reactive option updates flow through createEffect after initial mount
    defaultOpen = true;
    rt.rerunEffects();

    dialog.api.close();
    expect(dialog.state().open).toBe(false);

    // Direct createSolidTonePrimitive also registers cleanup cleanly
    const standalone = createSolidTonePrimitive(ToneDialogPrimitive, rt.reactive, {
      options: { defaultOpen: true },
    });
    expect(standalone.state().open).toBe(true);

    rt.disposeAll();
    expect(agent.snapshot().some((e) => e.ref === "settings-dialog")).toBe(false);
  });

  it("does not double-fire lowercase Solid events, supports Mod++ shortcuts, cleans Vanilla styles, composes Vue refs, and hardens ToneAgent", () => {
    // 1. SolidJS lowercase onclick must not be copied alongside mapped onClick
    const solidClicks: string[] = [];
    const solidProps = toSolidSlotProps(
      { onClick: () => solidClicks.push("slot") },
      { onclick: () => solidClicks.push("user") }
    );
    expect(solidProps.onclick).toBeUndefined();
    (solidProps.onClick as (e: Event) => void)(new MouseEvent("click"));
    expect(solidClicks).toEqual(["slot", "user"]);

    // 2. Shortcut Mod++ parses literal "+" key cleanly
    const zoomIn = vi.fn();
    const shortcut = createShortcut({
      platform: "mac",
      target: null,
    });
    shortcut.register({ combo: "Mod++", handler: zoomIn });
    const handled = shortcut.handleKeyDown(
      new KeyboardEvent("keydown", { key: "+", metaKey: true, shiftKey: true })
    );
    expect(handled).toBe(true);
    expect(zoomIn).toHaveBeenCalledTimes(1);
    shortcut.destroy();

    // 3. Vue adapter composes user function ref & Vue Ref with slotProps.ref
    const slotRefSpy = vi.fn();
    const userFnRefSpy = vi.fn();
    const el = document.createElement("button");
    const vueMergedFn = buildMergedVueProps({ ref: slotRefSpy }, { ref: userFnRefSpy });
    (vueMergedFn.ref as (n: unknown) => void)(el);
    expect(slotRefSpy).toHaveBeenCalledWith(el);
    expect(userFnRefSpy).toHaveBeenCalledWith(el);

    const userObjRef = vueRef<unknown>(null);
    const vueMergedRef = buildMergedVueProps({ ref: slotRefSpy }, { ref: userObjRef });
    (vueMergedRef.ref as (n: unknown) => void)(el);
    expect(userObjRef.value).toBe(el);

    // 4. Vanilla adapter clears stale inline styles (both standard CSS props and CSS custom vars) across syncs
    const StyledPrimitive = defineTonePrimitive({
      name: "styled-demo",
      state: () => ({ mode: "both" as "both" | "opacityOnly" | "none" }),
      api: (ctx) => ({
        setMode(mode: "both" | "opacityOnly" | "none") {
          ctx.setState({ mode });
        },
      }),
      slots: {
        root: ({ state }) => ({
          style:
            state.mode === "both"
              ? { opacity: "0.5", "--tone-demo-flag": "1" }
              : state.mode === "opacityOnly"
                ? { opacity: "0.8" }
                : undefined,
        }),
      },
    });
    const host = document.createElement("div");
    const vanilla = mountVanillaPrimitive(StyledPrimitive, host, {
      tree: { slot: "root", tag: "div" },
    });
    const rootEl = vanilla.getElement("root")!;
    expect(rootEl.style.opacity).toBe("0.5");
    expect(rootEl.style.getPropertyValue("--tone-demo-flag")).toBe("1");

    vanilla.instance.api.setMode("opacityOnly");
    expect(rootEl.style.opacity).toBe("0.8");
    expect(rootEl.style.getPropertyValue("--tone-demo-flag")).toBe("");

    vanilla.instance.api.setMode("none");
    expect(rootEl.style.opacity).toBe("");
    vanilla.destroy();

    // 5. ToneAgent: Object.hasOwn blocks "toString", audit entries carry unique ids, WebMCP sets readOnlyHint & dedupes colliding names
    const agent = createToneAgent({ requireApprovalForRisks: ["destructive"] });
    const rt = createMockSolidRuntime();
    const useTonePrimitive = createSolidPrimitiveFactory(rt.reactive);
    useTonePrimitive(ToneDialogPrimitive, { agent, agentRef: "a-b" });
    useTonePrimitive(ToneDialogPrimitive, { agent, agentRef: "a_b" });

    const protoRes = agent.act({ steps: [{ ref: "a-b", action: "toString" }] });
    expect(protoRes.ok).toBe(false);
    expect(protoRes.results[0]?.status).toBe("error");
    expect(agent.getAuditLog()[0]?.id).toMatch(/^tone-audit-/);

    const registeredTools: Array<{
      name: string;
      annotations?: Record<string, unknown>;
      inputSchema?: { properties?: { framework?: { enum?: string[] } } };
    }> = [];
    const handle = agent.syncToWebMCP({
      registerTool(tool) {
        registeredTools.push(tool);
      },
      unregisterTool() {},
    });
    const queryTool = registeredTools.find((t) => t.name.endsWith("_query"));
    expect(queryTool?.inputSchema?.properties?.framework?.enum).toContain("solid");
    const openTools = registeredTools.filter((t) => t.name.includes("_open"));
    expect(new Set(openTools.map((t) => t.name)).size).toBe(openTools.length);
    handle.dispose();
    rt.disposeAll();
  });
});
