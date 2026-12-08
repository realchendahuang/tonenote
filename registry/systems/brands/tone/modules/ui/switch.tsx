"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import {
  PRESS,
  TONE_LIQUID_SWITCH_SPEC,
  cssVar,
  drawTrack,
  glassTokens,
  pressedLens,
  saturate,
  scaleOptics,
  sliderOptics,
  stepSpring,
  toneGlassTheme,
  useGlassCanvas,
  type Spring,
} from "../glass-controls";
import { isToneLiquidOpticsRestricted } from "../liquid-engine";
import { triggerToneHaptic } from "../portal";
import { useToneFieldContext, useToneFormError } from "./field";

export interface ToneSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  tone?: "primary" | "accent";
  disabled?: boolean;
  haptic?: boolean;
  sound?: boolean;
  ariaLabel?: string;
  id?: string;
  name?: string;
  value?: string;
  required?: boolean;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

export const ToneSwitch = React.forwardRef<HTMLButtonElement, ToneSwitchProps>(function ToneSwitch(
  {
    checked: controlledChecked,
    defaultChecked = false,
    onCheckedChange,
    label,
    description,
    tone = "accent",
    disabled: disabledProp,
    haptic = true,
    sound = true,
    ariaLabel,
    id: idProp,
    name,
    value,
    required: requiredProp,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  },
  forwardedRef
) {
  const fieldCtx = useToneFieldContext();
  const resolvedName = name ?? fieldCtx?.name;
  const formError = useToneFormError(resolvedName);
  const autoId = React.useId();
  const switchId = idProp ?? fieldCtx?.controlId ?? autoId;
  const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
  const effectiveRequired = Boolean(requiredProp ?? fieldCtx?.required);
  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = isAriaInvalid || Boolean(fieldCtx?.invalid) || Boolean(!fieldCtx && formError);
  const describedBy =
    [ariaDescribedbyProp, fieldCtx?.descriptionId, fieldCtx?.errorId].filter(Boolean).join(" ") ||
    undefined;

  const [uncontrolledChecked, setUncontrolledChecked] = React.useState<boolean>(defaultChecked);
  const [pressed, setPressed] = React.useState(false);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : uncontrolledChecked;

  const wrapRef = React.useRef<HTMLSpanElement | null>(null);
  const checkedRef = React.useRef(checked);
  checkedRef.current = checked;
  const pressedRef = React.useRef(pressed);
  pressedRef.current = pressed;
  const dragRef = React.useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startChecked: boolean;
    moved: boolean;
    pos: number;
    samples: Array<{ x: number; t: number }>;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startChecked: false,
    moved: false,
    pos: checked ? 1 : 0,
    samples: [],
  });
  const suppressClickRef = React.useRef(false);

  const commitChecked = React.useCallback(
    (next: boolean) => {
      if (effectiveDisabled) return;
      if (next !== checkedRef.current) {
        if (haptic) triggerToneHaptic("selection");
        if (sound) triggerToneSound(next ? "toggle-on" : "toggle-off");
      }
      if (!isControlled) setUncontrolledChecked(next);
      onCheckedChange?.(next);
    },
    [effectiveDisabled, haptic, isControlled, onCheckedChange, sound]
  );

  React.useEffect(() => {
    if (!pressed) return;
    const finishPointer = (e: PointerEvent) => {
      const d = dragRef.current;
      if (d.active && (d.pointerId === null || e.pointerId === d.pointerId)) {
        const wasMoved = d.moved;
        d.active = false;
        d.pointerId = null;
        d.moved = false;
        if (wasMoved) {
          suppressClickRef.current = true;
          window.setTimeout(() => {
            suppressClickRef.current = false;
          }, 80);
          const now = performance.now();
          const recent = d.samples.filter((s) => now - s.t <= 80);
          let nextVal = d.pos >= 0.5;
          if (recent.length >= 2) {
            const first = recent[0]!;
            const last = recent[recent.length - 1]!;
            const vx = (last.x - first.x) / Math.max(1, last.t - first.t);
            if (Math.abs(vx) >= 0.11) {
              nextVal = vx > 0;
            }
          }
          commitChecked(nextVal);
        }
      }
      setPressed(false);
    };
    window.addEventListener("pointerup", finishPointer, { passive: true });
    window.addEventListener("pointercancel", finishPointer, { passive: true });
    return () => {
      window.removeEventListener("pointerup", finishPointer);
      window.removeEventListener("pointercancel", finishPointer);
    };
  }, [pressed, commitChecked]);

  /* ------------------------------------------------------------------
   * The glass: upstream's knob, on upstream's renderer.
   * ------------------------------------------------------------------ */

  const glassOn = React.useMemo(
    () => !effectiveDisabled && !isToneLiquidOpticsRestricted(),
    [effectiveDisabled]
  );
  const glassOnRef = React.useRef(glassOn);
  glassOnRef.current = glassOn;

  const sim = React.useRef<{ pos: Spring; press: Spring }>({
    pos: { x: checked ? 1 : 0, v: 0 },
    press: { x: 0, v: 0 },
  });

  // Upstream's exact 137 × 60 iOS proportions scaled to 28px CSS height.
  const trackH = 28;
  const unit = trackH / TONE_LIQUID_SWITCH_SPEC.trackH;
  const trackW = TONE_LIQUID_SWITCH_SPEC.trackW * unit;
  const designW = TONE_LIQUID_SWITCH_SPEC.trackW;
  const knobW = TONE_LIQUID_SWITCH_SPEC.knobW;
  const knobH = TONE_LIQUID_SWITCH_SPEC.knobH;
  const pad = TONE_LIQUID_SWITCH_SPEC.pad;
  const travelDesign = designW - knobW - pad * 2;
  const canvasW = (designW + TONE_LIQUID_SWITCH_SPEC.marginX * 2) * unit;
  const canvasH =
    (TONE_LIQUID_SWITCH_SPEC.trackH +
      TONE_LIQUID_SWITCH_SPEC.marginTop +
      TONE_LIQUID_SWITCH_SPEC.marginBottom) *
    unit;

  const { canvasRef } = useGlassCanvas({
    width: canvasW,
    height: canvasH,
    unit,
    cursorLight: true,
    step(dt: number, reduced: boolean) {
      const s = sim.current;
      const d = dragRef.current;
      const isDragging = d.active && d.moved;
      const tx = isDragging ? d.pos : checkedRef.current ? 1 : 0;
      if (reduced) {
        s.pos = { x: tx, v: 0 };
        s.press = { x: pressedRef.current ? 1 : 0, v: 0 };
        return false;
      }
      // The knob swells into the clear lens while it crosses the track, then settles.
      const travelling = Math.abs(s.pos.x - tx) > 0.08;
      const a = isDragging
        ? stepSpring(s.pos, tx, 40, 1, dt)
        : stepSpring(s.pos, tx, 15, 1 - TONE_LIQUID_SWITCH_SPEC.knobBounce, dt);
      const b = stepSpring(
        s.press,
        pressedRef.current || travelling ? 1 : 0,
        PRESS.omega,
        PRESS.zeta,
        dt
      );
      return a || b;
    },
    draw(bg: CanvasRenderingContext2D) {
      const wrap = wrapRef.current;
      const s = sim.current;
      if (!wrap || !glassOnRef.current) {
        return {
          x: 0,
          y: 0,
          hx: 0.5,
          hy: 0.5,
          radius: 0,
          bevel: 2,
          refract: 0,
          mag: 0,
          disp: 0,
          blurCenter: 0.35,
          blurEdge: 2.2,
          frost: 0,
          rim: 0,
          caustic: 0,
          inner: 0,
          topRefl: 0,
          shadowOpacity: 0,
          shadowSoftness: 34,
          shadowOffset: 22,
          stretchX: 1,
          stretchY: 1,
          shiftX: 0,
        };
      }
      const look = glassTokens[toneGlassTheme(wrap)];
      const accent =
        tone === "accent"
          ? look.accent
          : toneGlassTheme(wrap) === "dark"
            ? "#fafafa"
            : "#09090b";

      // The track and the fill, both beneath the glass.
      drawTrack(bg, {
        x: TONE_LIQUID_SWITCH_SPEC.marginX * unit,
        y: (TONE_LIQUID_SWITCH_SPEC.marginTop + TONE_LIQUID_SWITCH_SPEC.trackH / 2) * unit,
        length: trackW,
        height: trackH,
        fillEnd: (TONE_LIQUID_SWITCH_SPEC.marginX + designW) * unit,
        track: look.track,
        accent,
        fillOpacity: saturate(s.pos.x),
      });

      const k = (knobH * TONE_LIQUID_SWITCH_SPEC.heldScale) / 120;
      const optics = {
        ...scaleOptics(sliderOptics, k),
        refraction: TONE_LIQUID_SWITCH_SPEC.refract,
        cornerRadius: 999,
      };
      const lens = pressedLens(
        s.press.x,
        { w: knobW, h: knobH },
        {
          w: knobW * TONE_LIQUID_SWITCH_SPEC.heldScale,
          h: knobH * TONE_LIQUID_SWITCH_SPEC.heldScale,
        },
        1,
        optics
      );
      if (!wrap.dataset.toneSwitchReady) wrap.dataset.toneSwitchReady = "true";
      return {
        ...lens,
        x:
          TONE_LIQUID_SWITCH_SPEC.marginX +
          pad +
          knobW / 2 +
          s.pos.x * travelDesign,
        y: TONE_LIQUID_SWITCH_SPEC.marginTop + TONE_LIQUID_SWITCH_SPEC.trackH / 2,
        stretchX: 1,
        stretchY: 1,
        shiftX: 0,
        // The resting knob stays a white pill in both themes.
        frostCenter: "#ffffff",
        frostEdge: "#e9ebef",
      };
    },
  });

  // The canvas is the knob's own surface: it reaches past the track so the overhang and
  // the shadow have room.
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.style.width = `${canvasW}px`;
    canvas.style.height = `${canvasH}px`;
    canvas.style.left = `${-TONE_LIQUID_SWITCH_SPEC.marginX * unit}px`;
    canvas.style.top = `${-TONE_LIQUID_SWITCH_SPEC.marginTop * unit}px`;
    canvas.style.display = glassOn ? "" : "none";
    if (!glassOn && wrapRef.current) delete wrapRef.current.dataset.toneSwitchReady;
  }, [canvasW, canvasH, unit, glassOn, canvasRef]);

  const toggleButton = (
    <span
      ref={wrapRef}
      className={toneCn("relative inline-flex shrink-0 items-center overflow-visible", !label && className)}
    >
      <canvas
        ref={canvasRef}
        data-tone-glass-skip=""
        aria-hidden="true"
        style={{
          position: "absolute",
          zIndex: 15,
          maxWidth: "none",
          pointerEvents: "none",
          width: 0,
          height: 0,
        }}
      />
      <BaseSwitch.Root
        ref={forwardedRef as React.Ref<HTMLElement>}
        render={<button type="button" />}
        nativeButton={true}
        id={switchId}
        data-tone={tone}
        checked={checked}
        disabled={effectiveDisabled}
        required={effectiveRequired}
        aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : (ariaLabel ?? label ?? "Toggle")}
        aria-labelledby={ariaLabelledbyProp}
        aria-describedby={describedBy}
        aria-invalid={hasError ? true : ariaInvalidProp}
        onPointerDown={(e) => {
          if (effectiveDisabled || e.button !== 0) return;
          dragRef.current = {
            active: true,
            pointerId: e.pointerId,
            startX: e.clientX,
            startChecked: checkedRef.current,
            moved: false,
            pos: checkedRef.current ? 1 : 0,
            samples: [{ x: e.clientX, t: performance.now() }],
          };
          setPressed(true);
        }}
        onPointerMove={(e) => {
          const d = dragRef.current;
          if (!d.active || d.pointerId !== e.pointerId) return;
          const dx = e.clientX - d.startX;
          if (!d.moved && Math.abs(dx) >= 4) {
            d.moved = true;
            e.currentTarget.setPointerCapture?.(e.pointerId);
          }
          if (d.moved) {
            const btnW = e.currentTarget.offsetWidth || 60;
            const travel = Math.max(14, btnW - 36);
            d.pos = Math.min(1, Math.max(0, (d.startChecked ? 1 : 0) + dx / travel));
            const now = performance.now();
            d.samples.push({ x: e.clientX, t: now });
            if (d.samples.length > 16) d.samples.shift();
          }
        }}
        onKeyDown={(e) => {
          if (!effectiveDisabled && (e.key === " " || e.key === "Enter")) setPressed(true);
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") setPressed(false);
        }}
        onBlur={() => setPressed(false)}
        onCheckedChange={(next) => {
          if (effectiveDisabled || suppressClickRef.current) return;
          commitChecked(next);
        }}
        style={{ width: trackW, height: trackH }}
        className={toneCn(
          "tone-switch tone-focus tone-touch-target shrink-0 touch-none rounded-full border !p-[2px] transition-colors duration-200",
          checked
            ? tone === "accent"
              ? "border-transparent bg-[var(--tone-control-accent,#3291ff)]"
              : "border-transparent bg-[var(--tone-primary)]"
            : hasError
              ? "border-[var(--tone-danger)] bg-[var(--tone-switch-track)]"
              : "border-transparent bg-[var(--tone-switch-track)]",
          "[[data-tone-switch-ready='true']_&]:!border-transparent [[data-tone-switch-ready='true']_&]:!bg-transparent",
          effectiveDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        )}
      >
        <BaseSwitch.Thumb
          aria-hidden="true"
          className={toneCn(
            "tone-switch-thumb !h-[24px] !w-[34px] [[data-tone-switch-ready='true']_&]:opacity-0",
            checked ? "!translate-x-[22px]" : "!translate-x-0"
          )}
        />
      </BaseSwitch.Root>
    </span>
  );

  const hiddenInput =
    resolvedName && checked ? (
      <input type="hidden" name={resolvedName} value={value ?? "on"} disabled={effectiveDisabled} />
    ) : null;

  if (!label) {
    if (!hiddenInput) return toggleButton;
    return (
      <>
        {hiddenInput}
        {toggleButton}
      </>
    );
  }

  return (
    <div
      className={toneCn(
        "inline-flex min-w-0 gap-2.5",
        description ? "items-start" : "items-center",
        className
      )}
    >
      {hiddenInput}
      <span className={description ? "mt-0.5 inline-flex" : "inline-flex"}>{toggleButton}</span>
      <label
        htmlFor={switchId}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "min-w-0 select-none",
          effectiveDisabled
            ? "cursor-not-allowed text-[var(--tone-ink-faint)]"
            : "cursor-pointer text-[var(--tone-ink)]"
        )}
      >
        <span className="block truncate text-[length:var(--tone-text-caption)] font-medium">
          {label}
        </span>
        {description && (
          <span className="block text-[length:var(--tone-text-xs)] leading-relaxed text-[var(--tone-ink-muted)]">
            {description}
          </span>
        )}
      </label>
    </div>
  );
});

export const Switch = ToneSwitch;
export type SwitchProps = ToneSwitchProps;
