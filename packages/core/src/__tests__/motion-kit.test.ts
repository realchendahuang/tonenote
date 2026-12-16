// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { TONE_MOTION_SCHEMA } from "../../../tokens/src/schema/motion.ts";
import {
  computeAspectRatioDelta,
  createToneIndicatorTracker,
  TONE_DURATIONS,
  TONE_EASE_DRAWER,
  TONE_EASE_EXIT,
  TONE_EASE_EXIT_SPATIAL,
  TONE_EASE_OUT,
  TONE_PAGE_TRAVEL,
  TONE_PRESS,
  TONE_SPRING_FLUID,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  toneDrag,
  toneEnter,
  toneExit,
  toneFlip,
  toneMorphClip,
  tonePlay,
  tonePress,
  toneRubberBand,
  toneSpring,
  toneStagger,
} from "../web/index.ts";

interface MockAnim {
  playState: AnimationPlayState;
  finished: Promise<Animation>;
  cancel: ReturnType<typeof vi.fn>;
  finishNow: () => void;
  keyframes: Keyframe[];
  options: KeyframeAnimationOptions;
}

function attachMockAnimate(el: HTMLElement): MockAnim[] {
  const created: MockAnim[] = [];
  (el as unknown as { animate: unknown }).animate = vi.fn(
    (keyframes: Keyframe[], options: KeyframeAnimationOptions = {}) => {
      let resolveFinished!: (a: Animation) => void;
      let rejectFinished!: (err: unknown) => void;
      const finished = new Promise<Animation>((resolve, reject) => {
        resolveFinished = resolve;
        rejectFinished = reject;
      });
      // Prevent unhandled rejection noise when callers don't await cancelled animations
      finished.catch(() => {});
      const anim: MockAnim = {
        playState: "running",
        keyframes,
        options,
        cancel: vi.fn(() => {
          if (anim.playState === "running") {
            anim.playState = "idle";
            rejectFinished(new Error("AbortError"));
          }
        }),
        finishNow: () => {
          if (anim.playState === "running") {
            anim.playState = "finished";
            resolveFinished(anim as unknown as Animation);
          }
        },
        finished,
      };
      created.push(anim);
      return anim;
    }
  );
  (el as unknown as { getAnimations: () => Animation[] }).getAnimations = () =>
    created.filter((a) => a.playState === "running") as unknown as Animation[];
  return created;
}

describe("@tonenote/core/motion-kit zero-dependency WAAPI primitives", () => {
  afterEach(() => {
    document.documentElement.removeAttribute("data-tone-motion");
    delete (window as unknown as { __toneSlow?: number }).__toneSlow;
    document.body.innerHTML = "";
  });

  it("solves analytical springs across presets, response/bounce, and initial velocity", () => {
    const snappy = toneSpring({ preset: "snappy" });
    const gentle = toneSpring({ preset: "gentle" });
    expect(snappy.durationMs).toBeLessThan(gentle.durationMs);
    expect(snappy.easing.startsWith("linear(0,")).toBe(true);
    expect(snappy.easing.endsWith(", 1)")).toBe(true);
    expect(snappy.at(0)).toBe(0);
    expect(snappy.at(snappy.durationMs / 1000)).toBeCloseTo(1, 2);

    const fromApple = toneSpring({ response: 0.25, bounce: 0.2 });
    expect(fromApple.durationMs).toBeGreaterThanOrEqual(160);
    expect(fromApple.at(0.12)).toBeGreaterThan(0.5);

    const staticStart = toneSpring({ preset: "fluid", velocity: 0 });
    const flungStart = toneSpring({ preset: "fluid", velocity: 10 });
    expect(flungStart.at(0.016)).toBeGreaterThan(staticStart.at(0.016) * 2);
  });

  it("implements property-scoped WAAPI interruption without cancelling sibling properties", async () => {
    const el = document.createElement("div");
    document.body.appendChild(el);
    const anims = attachMockAnimate(el);

    const opHandle = tonePlay(el, { opacity: 0.5 }, { duration: 200, mode: "normal" });
    const trHandle = tonePlay(
      el,
      { transform: "translate3d(20px, 0, 0)" },
      { duration: 200, mode: "normal" }
    );
    expect(anims).toHaveLength(2);
    expect(anims[0]!.cancel).not.toHaveBeenCalled();

    // Interrupt transform only — opacity animation must remain running untouched
    const trHandle2 = tonePlay(
      el,
      { transform: "translate3d(0, 0, 0)" },
      { duration: 160, mode: "normal" }
    );
    expect(anims[1]!.cancel).toHaveBeenCalledTimes(1);
    expect(anims[0]!.cancel).not.toHaveBeenCalled();
    expect(anims).toHaveLength(3);

    anims[0]!.finishNow();
    anims[2]!.finishNow();
    await Promise.all([opHandle.finished, trHandle.finished, trHandle2.finished]);
    expect(el.style.opacity).toBe("0.5");
    expect(el.style.transform).toBe("translate3d(0, 0, 0)");
  });

  it("degrades tonePlay cleanly across reduced (strip spatial, keep 120ms opacity) and instant (0ms sync)", () => {
    const el = document.createElement("div");
    document.body.appendChild(el);
    const anims = attachMockAnimate(el);

    tonePlay(el, { opacity: 0, transform: "translate3d(0, 12px, 0)" }, { mode: "reduced" });
    expect(el.style.transform).toBe("translate3d(0, 12px, 0)");
    expect(anims).toHaveLength(1);
    expect(anims[0]!.options.duration).toBe(120);
    expect(anims[0]!.keyframes[1]).toEqual({ opacity: "0" });

    tonePlay(el, { opacity: 1, transform: "none" }, { mode: "instant" });
    expect(anims).toHaveLength(1); // zero new animations in instant mode
    expect(el.style.opacity).toBe("1");
    expect(el.style.transform).toBe("none");
  });

  it("handles interruptible CSS-driven toneExit on transitionend without premature cutoff", async () => {
    const el = document.createElement("div");
    el.style.transitionDuration = "140ms";
    document.body.appendChild(el);

    const onDone = vi.fn();
    const exitA = toneExit(el, { cssDriven: true, mode: "normal", onComplete: onDone });
    expect(exitA.sync).toBe(false);
    expect(onDone).not.toHaveBeenCalled();

    // Interrupt before transitionend (e.g. rapid 60ms reopen) -> callback must NEVER fire
    exitA.cancel();
    el.dispatchEvent(new Event("transitionend"));
    expect(await exitA.finished).toBe(false);
    expect(onDone).not.toHaveBeenCalled();

    // Second close completes cleanly on transitionend
    const exitB = toneExit(el, { cssDriven: true, mode: "normal", onComplete: onDone });
    el.dispatchEvent(new Event("transitionend"));
    expect(await exitB.finished).toBe(true);
    expect(onDone).toHaveBeenCalledTimes(1);

    // Instant mode completes synchronously
    const onInstant = vi.fn();
    const exitInstant = toneExit(el, { cssDriven: true, mode: "instant", onComplete: onInstant });
    expect(exitInstant.sync).toBe(true);
    expect(onInstant).toHaveBeenCalledTimes(1);
  });

  it("enforces bounded stagger cap <= 160ms and 0ms under reduced/instant", () => {
    const els = Array.from({ length: 10 }, () => document.createElement("div"));
    const normalDelays: number[] = [];
    toneStagger(els, (_el, delayMs) => normalDelays.push(delayMs), { mode: "normal" });
    expect(normalDelays[0]).toBe(0);
    expect(normalDelays[1]).toBe(40);
    expect(Math.max(...normalDelays)).toBeLessThanOrEqual(160);

    const reducedDelays: number[] = [];
    toneStagger(els, (_el, delayMs) => reducedDelays.push(delayMs), { mode: "reduced" });
    expect(reducedDelays.every((d) => d === 0)).toBe(true);
  });

  it("auto-switches toneFlip to distortion-free toneMorphClip when aspectRatioDelta > 1.25", () => {
    expect(
      computeAspectRatioDelta({ width: 320, height: 120 }, { width: 448, height: 420 })
    ).toBeGreaterThan(1.25);
    expect(
      computeAspectRatioDelta({ width: 200, height: 150 }, { width: 240, height: 180 })
    ).toBeCloseTo(1, 3);

    const el = document.createElement("div");
    document.body.appendChild(el);
    const anims = attachMockAnimate(el);

    let box = { left: 20, top: 20, width: 320, height: 100 };
    el.getBoundingClientRect = () =>
      ({
        ...box,
        right: box.left + box.width,
        bottom: box.top + box.height,
        x: box.left,
        y: box.top,
        toJSON: () => ({}),
      }) as DOMRect;

    // 1. Wide strip (3.2:1) -> tall modal (1.0:1): delta = 3.2 > 1.25 => must use clipPath + uniform scale(0.96)
    toneFlip(
      el,
      () => {
        box = { left: 100, top: 80, width: 400, height: 400 };
      },
      { mode: "normal" }
    );
    expect(anims).toHaveLength(1);
    expect(String(anims[0]!.keyframes[0]?.clipPath)).toContain("inset(");
    expect(String(anims[0]!.keyframes[0]?.transform)).toContain("scale(0.96)");

    // 2. Similar aspect ratio (1.0:1 -> 1.0:1): delta = 1.0 <= 1.25 => standard FLIP scale + translate
    toneFlip(
      el,
      () => {
        box = { left: 160, top: 120, width: 300, height: 300 };
      },
      { mode: "normal" }
    );
    expect(anims).toHaveLength(2);
    expect(anims[1]!.keyframes[0]?.clipPath).toBeUndefined();
    expect(String(anims[1]!.keyframes[0]?.transform)).toContain("scale(");

    // Direct toneMorphClip produces clipPath keyframes
    const clipHandle = toneMorphClip(
      el,
      { left: 10, top: 10, width: 120, height: 80 },
      { left: 50, top: 50, width: 400, height: 320 },
      { mode: "normal" }
    );
    expect(clipHandle.animations).toHaveLength(1);
    expect(String(anims[2]!.keyframes[0]?.clipPath)).toContain("inset(");
  });

  it("supports rubber-band bounds, click suppression, velocity snap, tonePress, toneEnter & indicator tracker", () => {
    expect(toneRubberBand(50, 100)).toBe(50);
    expect(toneRubberBand(200, 100, 0.32)).toBeGreaterThan(100);
    expect(toneRubberBand(200, 100, 0.32)).toBeLessThan(150);

    const card = document.createElement("div");
    document.body.appendChild(card);
    attachMockAnimate(card);

    const onRelease = vi.fn();
    const stopDrag = toneDrag(card, {
      axis: "x",
      bounds: { minX: 0, maxX: 200 },
      snapPoints: [0, 200],
      onRelease,
    });
    const clickSpy = vi.fn();
    card.addEventListener("click", clickSpy);

    card.dispatchEvent(
      new PointerEvent("pointerdown", { button: 0, clientX: 0, clientY: 0, pointerId: 1 })
    );
    card.dispatchEvent(new PointerEvent("pointermove", { clientX: 140, clientY: 0, pointerId: 1 }));
    card.dispatchEvent(new PointerEvent("pointerup", { clientX: 140, clientY: 0, pointerId: 1 }));
    expect(onRelease).toHaveBeenCalledTimes(1);
    expect(onRelease.mock.calls[0]?.[0]?.targetX).toBe(200);

    // Post-drag accidental click must be suppressed
    card.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    expect(clickSpy).not.toHaveBeenCalled();
    stopDrag();

    // toneEnter & tonePress smoke checks
    const btn = document.createElement("button");
    document.body.appendChild(btn);
    const btnAnims = attachMockAnimate(btn);
    toneEnter(btn, { mode: "normal" });
    expect(btnAnims.length).toBeGreaterThanOrEqual(1);
    const stopPress = tonePress(btn);
    btn.dispatchEvent(new PointerEvent("pointerdown"));
    btn.dispatchEvent(new PointerEvent("pointerup"));
    stopPress();

    // createToneIndicatorTracker publishes --tone-indicator-* & data-tone-indicator="ready"
    const list = document.createElement("div");
    const tab = document.createElement("button");
    tab.setAttribute("data-state", "active");
    list.appendChild(tab);
    document.body.appendChild(list);
    const tracker = createToneIndicatorTracker(list);
    expect(list.getAttribute("data-tone-indicator")).toBe("ready");
    expect(list.style.getPropertyValue("--tone-indicator-opacity")).toBe("1");
    tracker.destroy();
    expect(list.getAttribute("data-tone-indicator")).toBeNull();
  });

  it("createToneIndicatorTracker accounts for clientLeft/clientTop/scrollLeft when offsetLeft is 0", () => {
    const list = document.createElement("div");
    const firstTab = document.createElement("button");
    firstTab.setAttribute("data-state", "active");
    list.appendChild(firstTab);
    document.body.appendChild(list);

    Object.defineProperty(list, "clientLeft", { configurable: true, value: 1 });
    Object.defineProperty(list, "clientTop", { configurable: true, value: 2 });
    Object.defineProperty(list, "scrollLeft", { configurable: true, value: 24 });
    Object.defineProperty(list, "scrollTop", { configurable: true, value: 6 });
    Object.defineProperty(firstTab, "offsetLeft", { configurable: true, value: 0 });
    Object.defineProperty(firstTab, "offsetTop", { configurable: true, value: 0 });
    list.getBoundingClientRect = () =>
      ({
        left: 100,
        top: 50,
        width: 300,
        height: 40,
        right: 400,
        bottom: 90,
        x: 100,
        y: 50,
        toJSON: () => ({}),
      }) as DOMRect;
    firstTab.getBoundingClientRect = () =>
      ({
        left: 101,
        top: 52,
        width: 88.5,
        height: 32,
        right: 189.5,
        bottom: 84,
        x: 101,
        y: 52,
        toJSON: () => ({}),
      }) as DOMRect;

    const tracker = createToneIndicatorTracker(list);
    // left = 101 - 100 - 1 + 24 = 24, top = 52 - 50 - 2 + 6 = 6
    expect(list.style.getPropertyValue("--tone-indicator-x")).toBe("24px");
    expect(list.style.getPropertyValue("--tone-indicator-y")).toBe("6px");
    expect(list.style.getPropertyValue("--tone-indicator-w")).toBe("88.5px");
    expect(list.style.getPropertyValue("--tone-indicator-h")).toBe("32px");
    tracker.destroy();
  });

  it("enforces 1:1 parity between core/web/motion.ts constants and TONE_MOTION_SCHEMA", () => {
    expect(TONE_EASE_OUT).toEqual(TONE_MOTION_SCHEMA.easings.out);
    expect(TONE_EASE_EXIT).toEqual(TONE_MOTION_SCHEMA.easings.exit);
    expect(TONE_EASE_EXIT_SPATIAL).toEqual(TONE_MOTION_SCHEMA.easings.exitSpatial);
    expect(TONE_EASE_DRAWER).toEqual(TONE_MOTION_SCHEMA.easings.drawer);
    expect(TONE_PAGE_TRAVEL).toBe(TONE_MOTION_SCHEMA.pageTravelPx);
    expect(TONE_PRESS).toEqual(TONE_MOTION_SCHEMA.pressScale);
    expect(TONE_DURATIONS.instant).toBe(TONE_MOTION_SCHEMA.durationsMs.instant / 1000);
    expect(TONE_DURATIONS.micro).toBe(TONE_MOTION_SCHEMA.durationsMs.micro / 1000);
    expect(TONE_DURATIONS.control).toBe(TONE_MOTION_SCHEMA.durationsMs.control / 1000);
    expect(TONE_DURATIONS.surface).toBe(TONE_MOTION_SCHEMA.durationsMs.surface / 1000);
    expect(TONE_DURATIONS.sheet).toBe(TONE_MOTION_SCHEMA.durationsMs.sheet / 1000);
    expect(TONE_DURATIONS.roll).toBe(TONE_MOTION_SCHEMA.durationsMs.roll / 1000);
    expect(TONE_DURATIONS.pageExit).toBe(TONE_MOTION_SCHEMA.durationsMs.pageExit / 1000);
    expect(TONE_DURATIONS.pageEnter).toBe(TONE_MOTION_SCHEMA.durationsMs.pageEnter / 1000);
    expect({
      stiffness: TONE_SPRING_SNAPPY.stiffness,
      damping: TONE_SPRING_SNAPPY.damping,
      mass: TONE_SPRING_SNAPPY.mass,
    }).toEqual(TONE_MOTION_SCHEMA.springs.snappy);
    expect({
      stiffness: TONE_SPRING_TACTILE.stiffness,
      damping: TONE_SPRING_TACTILE.damping,
      mass: TONE_SPRING_TACTILE.mass,
    }).toEqual(TONE_MOTION_SCHEMA.springs.tactile);
    expect({
      stiffness: TONE_SPRING_FLUID.stiffness,
      damping: TONE_SPRING_FLUID.damping,
      mass: TONE_SPRING_FLUID.mass,
    }).toEqual(TONE_MOTION_SCHEMA.springs.fluid);
    expect({
      stiffness: TONE_SPRING_GENTLE.stiffness,
      damping: TONE_SPRING_GENTLE.damping,
      mass: TONE_SPRING_GENTLE.mass,
    }).toEqual(TONE_MOTION_SCHEMA.springs.gentle);
  });
});
