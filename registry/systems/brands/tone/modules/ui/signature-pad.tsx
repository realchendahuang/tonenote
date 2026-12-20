"use client";

import { Check, Eraser, Undo2 } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { useToneLocale } from "../runtime";
import { ToneFieldInlineError, useToneFieldContext, useToneFormError } from "./field";

interface StrokePoint {
  x: number;
  y: number;
  pressure: number;
}

function getCanvasPointerPoint(e: React.PointerEvent<HTMLCanvasElement>): StrokePoint {
  const rect = e.currentTarget.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
    pressure: e.pressure > 0 ? e.pressure : 0.5,
  };
}

export interface ToneSignaturePadProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onChange"
> {
  /** Canvas height in pixels. */
  height?: number;
  /** Base stroke width in CSS pixels. */
  strokeWidth?: number;
  /** Placeholder guide text shown before the first stroke. */
  placeholder?: string;
  /** Show subtle baseline rule. */
  showBaseline?: boolean;
  /** Disable drawing & controls. */
  disabled?: boolean;
  required?: boolean;
  name?: string;
  error?: string | boolean | null;
  /** Optional explicit ink color used for exported PNG (defaults to `--tone-neutral-950` for print/PDF visibility). */
  exportInkColor?: string;
  locale?: ToneLocale;
  /** Called with a PNG data URL (or `null` when cleared) after each stroke commit. */
  onChange?: (dataUrl: string | null) => void;
}

export const ToneSignaturePad = React.forwardRef<HTMLDivElement, ToneSignaturePadProps>(
  function ToneSignaturePad(
    {
      height = 176,
      strokeWidth = 2.2,
      placeholder,
      showBaseline = true,
      disabled: disabledProp = false,
      required: requiredProp,
      name: nameProp,
      error: errorProp,
      exportInkColor,
      locale: localeProp,
      onChange,
      className = "",
      style,
      id: idProp,
      ...rest
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = isToneZhLocale(locale);
    const fieldCtx = useToneFieldContext();
    const resolvedName = nameProp ?? fieldCtx?.name;
    const formError = useToneFormError(resolvedName);
    const disabled = disabledProp || Boolean(fieldCtx?.disabled);
    const required = Boolean(requiredProp ?? fieldCtx?.required);
    const autoId = React.useId();
    const controlId = idProp ?? fieldCtx?.controlId ?? autoId;
    const errorId = `${controlId}-err`;
    const inheritedError = fieldCtx ? undefined : (formError ?? undefined);
    const errorMessage =
      typeof errorProp === "string" && errorProp.length > 0
        ? errorProp
        : errorProp === false
          ? undefined
          : inheritedError;
    const showInlineError = Boolean(errorMessage && !fieldCtx?.errorMessage);
    const hasError = Boolean(errorProp) || Boolean(formError) || Boolean(fieldCtx?.invalid);
    const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
    const strokesRef = React.useRef<StrokePoint[][]>([]);
    const activeStrokeRef = React.useRef<StrokePoint[] | null>(null);
    const [strokeCount, setStrokeCount] = React.useState(0);
    const [signed, setSigned] = React.useState(false);
    const [dataUrlValue, setDataUrlValue] = React.useState("");

    const resolveInkColor = React.useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas || typeof window === "undefined") return "currentColor";
      return window.getComputedStyle(canvas).color || "currentColor";
    }, []);

    const drawStrokes = React.useCallback(
      (ctx: CanvasRenderingContext2D, width: number, drawHeight: number, color: string) => {
        ctx.clearRect(0, 0, width, drawHeight);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = color;
        ctx.fillStyle = color;

        for (const stroke of strokesRef.current) {
          if (stroke.length === 0) continue;
          if (stroke.length === 1) {
            const p = stroke[0]!;
            ctx.beginPath();
            ctx.arc(p.x, p.y, strokeWidth * 0.55, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }
          for (let i = 1; i < stroke.length; i++) {
            const prev = stroke[i - 1]!;
            const curr = stroke[i]!;
            const prevMidX = i === 1 ? prev.x : (stroke[i - 2]!.x + prev.x) / 2;
            const prevMidY = i === 1 ? prev.y : (stroke[i - 2]!.y + prev.y) / 2;
            const midX = i === stroke.length - 1 ? curr.x : (prev.x + curr.x) / 2;
            const midY = i === stroke.length - 1 ? curr.y : (prev.y + curr.y) / 2;
            const weight = Math.max(0.65, Math.min(1.45, 0.75 + curr.pressure * 0.65));
            ctx.lineWidth = strokeWidth * weight;
            ctx.beginPath();
            ctx.moveTo(prevMidX, prevMidY);
            ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
            ctx.stroke();
          }
        }
      },
      [strokeWidth]
    );

    const redraw = React.useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 3) : 1;
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawStrokes(ctx, rect.width, rect.height, resolveInkColor());
    }, [drawStrokes, resolveInkColor]);

    // Observe resize & theme polarity changes so ink stays crisp in Light & Dark modes
    React.useEffect(() => {
      redraw();
      const canvas = canvasRef.current;
      if (!canvas || typeof window === "undefined") return;
      const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => redraw()) : null;
      ro?.observe(canvas);
      const mo =
        typeof MutationObserver !== "undefined" ? new MutationObserver(() => redraw()) : null;
      mo?.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class", "data-theme", "data-tone-mode"],
      });
      return () => {
        ro?.disconnect();
        mo?.disconnect();
      };
    }, [redraw]);

    const emitChange = React.useCallback(() => {
      const hasStrokes = strokesRef.current.length > 0;
      setStrokeCount(strokesRef.current.length);
      setSigned(hasStrokes);
      if (!hasStrokes) {
        setDataUrlValue("");
        onChange?.(null);
        return;
      }
      const canvas = canvasRef.current;
      if (!canvas) {
        onChange?.(null);
        return;
      }
      try {
        const rect = canvas.getBoundingClientRect();
        const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 3) : 1;
        const off = document.createElement("canvas");
        off.width = Math.max(1, Math.round(rect.width * dpr));
        off.height = Math.max(1, Math.round(rect.height * dpr));
        const offCtx = off.getContext("2d");
        const resolvedExportColor =
          exportInkColor ??
          (typeof window !== "undefined"
            ? window
                .getComputedStyle(document.documentElement)
                .getPropertyValue("--tone-neutral-950")
                .trim() || resolveInkColor()
            : resolveInkColor());
        let url: string | null;
        if (offCtx && rect.width > 0 && rect.height > 0) {
          offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          drawStrokes(offCtx, rect.width, rect.height, resolvedExportColor);
          url = off.toDataURL("image/png");
        } else {
          url = canvas.toDataURL("image/png");
        }
        setDataUrlValue(url ?? "");
        onChange?.(url);
      } catch {
        setDataUrlValue("");
        onChange?.(null);
      }
    }, [drawStrokes, exportInkColor, onChange, resolveInkColor]);

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (disabled) return;
      try {
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } catch {
        // Ignore synthetic pointer events
      }
      const pt = getCanvasPointerPoint(e);
      const stroke = [pt];
      activeStrokeRef.current = stroke;
      strokesRef.current.push(stroke);
      redraw();
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (disabled || !activeStrokeRef.current) return;
      const pt = getCanvasPointerPoint(e);
      const prev = activeStrokeRef.current[activeStrokeRef.current.length - 1];
      if (prev && Math.hypot(pt.x - prev.x, pt.y - prev.y) < 1.2) return;
      activeStrokeRef.current.push(pt);
      redraw();
    };

    const finishStroke = () => {
      if (!activeStrokeRef.current) return;
      activeStrokeRef.current = null;
      emitChange();
    };

    const handleUndo = () => {
      if (disabled || strokesRef.current.length === 0) return;
      strokesRef.current.pop();
      redraw();
      emitChange();
    };

    const handleClear = () => {
      if (disabled || strokesRef.current.length === 0) return;
      strokesRef.current = [];
      redraw();
      emitChange();
    };

    const guideText = placeholder ?? (isZh ? "在此手写签名" : "Sign here");
    const isCompact = height < 110;

    return (
      <div className="w-full min-w-0">
        {resolvedName && (
          <input
            type="hidden"
            name={resolvedName}
            value={dataUrlValue}
            disabled={disabled}
            required={required}
          />
        )}
        <div
          ref={ref}
          id={controlId}
          data-slot="signature-pad"
          data-signed={signed ? "true" : "false"}
          data-invalid={hasError ? "true" : undefined}
          data-disabled={disabled ? "true" : undefined}
          aria-invalid={hasError || undefined}
          style={{ fontFamily: "var(--tone-font-sans)", ...style }}
          className={toneCn(
            "tone-field-surface tone-container @container relative flex w-full flex-col overflow-hidden rounded-[var(--tone-radius-lg)]",
            disabled && "pointer-events-none opacity-[var(--tone-opacity-disabled,0.45)]",
            className
          )}
          {...rest}
        >
          <div className="relative w-full" style={{ height }}>
            {showBaseline ? (
              <div
                aria-hidden="true"
                className={toneCn(
                  "pointer-events-none absolute inset-x-5 border-b border-dashed border-[var(--tone-border)]",
                  isCompact ? "bottom-4" : "bottom-8"
                )}
              />
            ) : null}

            {!signed ? (
              <div
                aria-hidden="true"
                className={toneCn(
                  "pointer-events-none absolute inset-0 flex items-center justify-center text-[length:var(--tone-text-caption)] text-[var(--tone-ink-faint)] select-none",
                  isCompact ? "pb-2" : "pb-4"
                )}
              >
                {guideText}
              </div>
            ) : null}

            <canvas
              ref={canvasRef}
              role="img"
              aria-label={isZh ? "手写签名画布" : "Handwritten signature canvas"}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishStroke}
              onPointerCancel={finishStroke}
              className="block h-full w-full cursor-crosshair touch-none text-[var(--tone-ink)]"
            />
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1.5">
            <span className="inline-flex min-w-0 flex-1 items-center gap-1.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
              {signed ? (
                <>
                  <Check
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="shrink-0 text-[var(--tone-ink-secondary)]"
                  />
                  <span className="truncate whitespace-nowrap">
                    {isZh ? `已签名 · ${strokeCount} 笔` : `Signed · ${strokeCount} strokes`}
                  </span>
                </>
              ) : (
                <span className="hidden truncate whitespace-nowrap @[320px]:inline">
                  {isZh ? "支持鼠标、触控与压感笔" : "Mouse, touch & stylus"}
                </span>
              )}
            </span>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                disabled={disabled || !signed}
                onClick={handleUndo}
                aria-label={isZh ? "撤销上一笔" : "Undo last stroke"}
                className="tone-focus tone-pressable inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-[var(--tone-opacity-disabled,0.45)] [@media(hover:none),(pointer:coarse)]:h-10"
              >
                <Undo2
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="shrink-0"
                />
                <span>{isZh ? "撤销" : "Undo"}</span>
              </button>
              <button
                type="button"
                disabled={disabled || !signed}
                onClick={handleClear}
                aria-label={isZh ? "清空签名" : "Clear signature"}
                className="tone-focus tone-pressable inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-[var(--tone-opacity-disabled,0.45)] [@media(hover:none),(pointer:coarse)]:h-10"
              >
                <Eraser
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="shrink-0"
                />
                <span>{isZh ? "清空" : "Clear"}</span>
              </button>
            </div>
          </div>
        </div>
        <ToneFieldInlineError id={errorId} open={showInlineError} message={errorMessage} />
      </div>
    );
  }
);

ToneSignaturePad.displayName = "ToneSignaturePad";

export const SignaturePad = ToneSignaturePad;
export type SignaturePadProps = ToneSignaturePadProps;
