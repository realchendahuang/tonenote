// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  computeAspectRatioDelta,
  createToneIndicatorTracker,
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
});
