"use client";

import * as React from "react";
import { toneCn } from "./cn";
import {
  ToneGlassSurfaceContext,
  ToneGlassTierContext,
  resolveToneGlassOptics,
  useToneGlassContext,
  type ToneGlassTier,
} from "./glass";
import {
  isToneLiquidOpticsRestricted,
  type ToneLiquidOptics,
} from "./liquid-engine";
import {
  GlassActionButton,
  type GlassActionState,
  type GlassActionSweep,
} from "./liquid-glass/glass-action-button";
import {
  GlassLayer,
  type GlassDroplet,
  type GlassMaterial,
} from "./liquid-glass/glass-layer";
import { GlassLens } from "./liquid-glass/glass-lens";
import {
  GlassSlideToConfirm,
  type GlassSlideSize,
  type GlassSlideState,
} from "./liquid-glass/glass-slide-to-confirm";
import { toneUpstreamPullPage } from "./liquid-sweep";

export {
  TONE_LIQUID_CAP_SPEC,
  TONE_LIQUID_SLIDER_SPEC,
  TONE_LIQUID_SWITCH_SPEC,
  ToneLiquidCheckbox,
  ToneLiquidSlider,
  ToneLiquidSwitch,
  useToneLiquidCap,
} from "./glass-controls";
export type {
  ToneLiquidCapOptions,
  ToneLiquidCapResult,
  ToneLiquidCheckboxProps,
  ToneLiquidSliderProps,
  ToneLiquidSwitchProps,
} from "./glass-controls";
export {
  TONE_LIQUID_DESIGN_HEIGHT,
  TONE_LIQUID_SPRINGS,
  getToneLiquidEngine,
  isToneLiquidOpticsRestricted,
  onToneGlassTempo,
  setToneGlassTempo,
  stepToneSpring,
  toneGlassTempo,
  toneLiquidClamp,
  toneLiquidLerp,
  toneLiquidSurfaceColorOf,
} from "./liquid-engine";
export type {
  ToneLiquidBendMode,
  ToneLiquidEngine,
  ToneLiquidEngineStats,
  ToneLiquidLensFrame,
  ToneLiquidOptics,
  ToneLiquidRgb,
  ToneLiquidSpring,
  ToneLiquidTempo,
  ToneLiquidView,
} from "./liquid-engine";
export { GlassActionButton } from "./liquid-glass/glass-action-button";
export type {
  GlassActionButtonProps,
  GlassActionState,
  GlassActionSweep,
} from "./liquid-glass/glass-action-button";
export { GlassBadge } from "./liquid-glass/glass-badge";
export type { GlassBadgeProps } from "./liquid-glass/glass-badge";
export { GlassCard } from "./liquid-glass/glass-card";
export type { GlassCardProps } from "./liquid-glass/glass-card";
export {
  GLASS_REVEAL,
  GlassReveal,
  GlassSwap,
  followGlass,
  lightGlass,
  useGlassTempo,
} from "./liquid-glass/glass-layer";
export { GlassLens } from "./liquid-glass/glass-lens";
export {
  GlassPopupAnchor,
  GlassPopupContext,
  GlassPopupSurface,
  useGlassPopup,
} from "./liquid-glass/glass-popup";
export type {
  GlassPopup,
  GlassPopupFrom,
  GlassPopupOpening,
} from "./liquid-glass/glass-popup";
export { GlassSlideToConfirm } from "./liquid-glass/glass-slide-to-confirm";
export type {
  GlassSlideSize,
  GlassSlideState,
  GlassSlideToConfirmProps,
} from "./liquid-glass/glass-slide-to-confirm";
export {
  TONE_SWEEP_DEFAULTS,
  TONE_SWEEP_PALETTES,
  flushToneCssTransitions,
  toneGatherPage,
  toneLeanPage,
  tonePullPage,
  toneSweepFrom,
  toneSweepPage,
  toneUpstreamPullPage,
  toneUpstreamSweepPage,
} from "./liquid-sweep";
export type {
  TonePageGatherOptions,
  TonePagePullHandle,
  TonePagePullOptions,
  TonePageSweepDirection,
  TonePageSweepLook,
  TonePageSweepOptions,
  TonePageSweepPalette,
  ToneSweepFrom,
  ToneSweepPointInput,
} from "./liquid-sweep";

/* ==========================================================================
 * Tone UI · Authentic WebGL2 Liquid Glass Adapters
 *
 * Every optical primitive below delegates directly to the verbatim vendored
 * `bilalgursen/liquid-glass` engine, shader, springs, and components so that
 * refraction, specular highlights, gooey droplets, radial card/dialog rims,
 * travelling lenses, and sweeping waves match upstream pixel for pixel.
 * ========================================================================== */

export type ToneLiquidMaterial = GlassMaterial;
export type ToneLiquidDropletMode = GlassDroplet;
export type ToneLiquidPreset = "clear" | "tinted" | "card" | "dialog" | "pill";

export interface ToneLiquidPresetSpec {
  material: ToneLiquidMaterial;
  tint?: number;
  blur: number;
  swell: boolean;
  pull: boolean;
  cursorLight: boolean;
  optics?: ToneLiquidOptics;
}

const UPSTREAM_CARD_SHADOW =
  "0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)";

/**
 * Exact upstream bilalgursen/liquid-glass optical presets:
 * - `"clear"`: upstream `GlassButton` default clear glass (0 blur, 0 tint, unmodified shader bevel)
 * - `"tinted"`: upstream `GlassButton` tinted glass (inherits host CSS fill, swell + pull + press GLOW)
 * - `"card"`: upstream `GlassCard` (`CARD_OPTICS` — 3px radial frost, 0.85 light / 0.62 dark, zero light rim line)
 * - `"dialog"`: upstream `GlassDialog` (`PANE` — 10.25px radial frost, 0.89 frostMix, 0.3px hairline)
 * - `"pill"`: floating bar/dock/overlay frosted radial glass
 */
export const TONE_LIQUID_PRESETS: Record<ToneLiquidPreset, ToneLiquidPresetSpec> = {
  clear: {
    material: "clear",
    tint: 0,
    blur: 0,
    swell: true,
    pull: true,
    cursorLight: true,
    optics: undefined,
  },
  tinted: {
    material: "tinted",
    tint: undefined,
    blur: 0,
    swell: true,
    pull: true,
    cursorLight: true,
    optics: undefined,
  },
  card: {
    material: "clear",
    tint: 0.85,
    blur: 3,
    swell: false,
    pull: false,
    cursorLight: false,
    optics: {
      bendMode: "radial",
      borderColor: "#000000",
      borderAlpha: 0,
      borderWidth: 0.95,
      outlineColor: "#000000",
      outlineAlpha: 0,
      outlineWidth: 0.1,
      frostMix: 1,
      frostEdge: 1,
      saturation: 1.5,
      refraction: 1,
      bendDepth: 0.7,
      bendCurve: 12,
      dispersion: 0,
      magnify: 0,
      light: 0,
      cursorLight: false,
      shadow: 0,
      dark: {
        tintColor: "#282828",
        tint: 0.62,
        borderColor: "#ffffff",
        borderAlpha: 0.45,
        outlineColor: "#000000",
        outlineAlpha: 0.17,
      },
    },
  },
  dialog: {
    material: "clear",
    tint: 0.6,
    blur: 10.25,
    swell: false,
    pull: false,
    cursorLight: false,
    optics: {
      bendMode: "radial",
      borderColor: "#000000",
      borderAlpha: 0.08,
      borderWidth: 0.3,
      outlineColor: "#000000",
      outlineAlpha: 0,
      outlineWidth: 0.1,
      frostMix: 0.89,
      frostEdge: 1.15,
      saturation: 1.5,
      refraction: 1,
      bendDepth: 0.7,
      bendCurve: 12,
      dispersion: 0,
      magnify: 0,
      light: 0,
      cursorLight: false,
      shadow: 0,
      dark: {
        tintColor: "#000000",
        tint: 0.6,
        borderColor: "#ffffff",
        borderAlpha: 0.79,
        outlineColor: "#000000",
        outlineAlpha: 0.17,
      },
    },
  },
  pill: {
    material: "clear",
    tint: 0.6,
    blur: 8,
    swell: false,
    pull: false,
    cursorLight: false,
    optics: {
      bendMode: "radial",
      borderColor: "#000000",
      borderAlpha: 0.08,
      borderWidth: 0.35,
      frostMix: 0.89,
      frostEdge: 1.1,
      saturation: 1.5,
      refraction: 1,
      bendDepth: 0.7,
      bendCurve: 12,
      dispersion: 0,
      magnify: 0,
      light: 0,
      cursorLight: false,
      shadow: 0,
      dark: {
        tintColor: "#141518",
        tint: 0.58,
        borderColor: "#ffffff",
        borderAlpha: 0.48,
      },
    },
  },
};

function mergeToneLiquidOptics(
  base?: ToneLiquidOptics,
  override?: ToneLiquidOptics
): ToneLiquidOptics | undefined {
  if (!base) return override;
  if (!override) return base;
  return {
    ...base,
    ...override,
    dark: base.dark || override.dark ? { ...base.dark, ...override.dark } : undefined,
  };
}

export interface ToneLiquidLayerProps {
  /** Calibrated physical WebGL2 preset (`"clear" | "tinted" | "card" | "dialog" | "pill"`). */
  preset?: ToneLiquidPreset;
  /** `clear`: refracts backdrop behind host; `tinted`: shades host's CSS fill color. */
  material?: ToneLiquidMaterial;
  /** Gooey droplet separation mode for direct `[data-glass-drop]` / `[data-tone-glass-drop]` child. */
  droplet?: ToneLiquidDropletMode;
  /** Tint cover opacity over backdrop (0..1). */
  tint?: number;
  /** Frosted Gaussian blur sigma in CSS px (default 0: sharp optical lens). */
  blur?: number;
  /** Optional continuous Tone frost value (0..100) calibrated with ToneGlass clarity stops. */
  frost?: number;
  /** CSS selector for bounded backdrop root (defaults to page). */
  backdrop?: string;
  /** Optional React ref for bounded backdrop container (kept for API compatibility). */
  backdropRef?: React.RefObject<HTMLElement | null>;
  /** Repaint backdrop every frame when animated content moves behind glass. */
  live?: boolean;
  /** Extra buffer room (px) in backdrop snapshot while glass translates/resizes. */
  slack?: number | { x?: number; y?: number; fixedWidth?: boolean };
  /** CSS selector for elements excluded from backdrop sampling. */
  except?: string;
  /** Disable WebGL2 rendering and keep crisp CSS fallback. */
  disabled?: boolean;
  /** Expressive hover/press liquid drop swell (true for buttons, false for static cards/dialogs). */
  swell?: boolean;
  /** Rubber-band pointer pull & gel stretch on buttons. */
  pull?: boolean;
  /** Cursor-tracked rim specular highlight (default follows preset/swell). */
  cursorLight?: boolean;
  /** Opt-in SDF liquid bridge fusion between adjacent glass siblings. */
  cohesion?: boolean;
  /** Increment to trigger a celebratory swell pulse. */
  pulse?: unknown;
  /** Pulse hold duration in seconds. */
  pulseHold?: number;
  /** Shade the glass as if it were this tall (px). */
  restHeight?: number;
  /** Force light/dark polarity or auto-detect from host backdrop luminance. */
  tone?: "auto" | "light" | "dark";
  /** Allow glass inside elevated floating overlays. */
  allowNested?: boolean;
  /** Kept for compatibility with legacy callers. */
  blobRef?: React.RefObject<unknown>;
  /** Fine-grained optical shader tuning passed straight to upstream `GlassLayer`. */
  optics?: ToneLiquidOptics;
}

/**
 * Headless WebGL2 Liquid Glass layer backed directly by upstream `bilalgursen/liquid-glass`'s
 * `<GlassLayer>`. Mount inside any positioned `data-tone-glass-host` / `data-glass-host` element.
 * Keeps crisp CSS appearance on first paint and hands off seamlessly to WebGL2 on the first frame.
 */
export function ToneLiquidLayer({
  preset,
  material,
  droplet = "none",
  tint,
  blur,
  frost,
  backdrop,
  backdropRef: _backdropRef,
  live = false,
  slack = 0,
  except,
  disabled = false,
  swell,
  pull,
  cursorLight,
  cohesion: _cohesion = false,
  pulse,
  pulseHold,
  restHeight,
  tone = "auto",
  allowNested = false,
  blobRef: _blobRef,
  optics,
}: ToneLiquidLayerProps) {
  void _backdropRef;
  void _cohesion;
  void _blobRef;

  const glassCtx = useToneGlassContext();
  const presetSpec = preset ? TONE_LIQUID_PRESETS[preset] : null;
  const resolvedMaterial: ToneLiquidMaterial = material ?? presetSpec?.material ?? "clear";
  const resolvedSwell = swell ?? presetSpec?.swell ?? true;
  const resolvedPull = pull ?? presetSpec?.pull ?? resolvedSwell;
  const blockedByFloatingNest =
    glassCtx.isInsideFloating && !resolvedSwell && !allowNested && !preset;

  const bridgeRef = React.useRef<HTMLSpanElement | null>(null);
  const [solidOptOut, setSolidOptOut] = React.useState(false);

  // Sync Tone attributes (`data-tone-glass-host`, `data-tone-glass-ready`, `data-tone-glass-tone`,
  // `data-tone-glass-pick` -> `data-glass-pick`) with upstream `GlassLayer` (`data-glass-host`,
  // `data-glass-ready`, `data-glass-tone`) and respect explicit `[data-tone-surface="solid"]`.
  React.useLayoutEffect(() => {
    const bridge = bridgeRef.current;
    const host = bridge?.parentElement;
    if (!host) return;

    const solid = Boolean(host.closest('[data-tone-surface="solid"], [data-tone-surface="crisp"]'));
    setSolidOptOut(solid);
    if (solid) return;

    if (!host.hasAttribute("data-glass-host")) {
      host.setAttribute("data-glass-host", "");
    }
    host.setAttribute("data-tone-glass-layer", "true");

    const syncAttrs = () => {
      if (host.hasAttribute("data-glass-ready")) {
        host.setAttribute("data-tone-glass-ready", "true");
      } else {
        host.removeAttribute("data-tone-glass-ready");
      }
      const glassTone = host.getAttribute("data-glass-tone");
      if (glassTone) {
        host.setAttribute("data-tone-glass-tone", glassTone);
      } else {
        host.removeAttribute("data-tone-glass-tone");
      }
    };

    // Bridge `[data-tone-glass-pick]` / `[data-tone-glass-item]` / `[data-tone-glass-drop]`
    // to upstream's `data-glass-pick` / `data-glass-item` / `data-glass-drop` attributes so
    // Tone Dialog actions and ButtonGroup items illuminate upstream's WebGL2 surface.
    const syncChildren = () => {
      for (const el of host.querySelectorAll("[data-tone-glass-pick]:not([data-glass-pick])")) {
        el.setAttribute("data-glass-pick", "");
      }
      for (const el of host.querySelectorAll("[data-tone-glass-item]:not([data-glass-item])")) {
        el.setAttribute("data-glass-item", "");
      }
      for (const el of host.querySelectorAll("[data-tone-glass-drop]:not([data-glass-drop])")) {
        el.setAttribute("data-glass-drop", "");
      }
      for (const el of document.querySelectorAll("[data-tone-glass-skip]:not([data-glass-skip])")) {
        el.setAttribute("data-glass-skip", "");
      }
    };

    syncAttrs();
    syncChildren();

    const mo = new MutationObserver(() => {
      syncAttrs();
      syncChildren();
    });
    mo.observe(host, {
      attributes: true,
      attributeFilter: ["data-glass-ready", "data-glass-tone", "data-tone-surface"],
      childList: true,
      subtree: true,
    });

    return () => {
      mo.disconnect();
      host.removeAttribute("data-tone-glass-layer");
      host.removeAttribute("data-tone-glass-ready");
      host.removeAttribute("data-tone-glass-tone");
    };
  }, []);

  const frostSpec = React.useMemo(
    () => (frost !== undefined ? resolveToneGlassOptics(frost) : null),
    [frost]
  );

  const resolvedTint =
    tint !== undefined
      ? tint
      : frostSpec
        ? Math.min(0.86, Math.max(0.12, frostSpec.tintPercent / 100))
        : presetSpec
          ? presetSpec.tint
          : undefined;

  const resolvedBlur =
    blur !== undefined
      ? blur
      : frostSpec
        ? Math.max(0, frostSpec.svgBlur * 0.85)
        : (presetSpec?.blur ?? 0);

  const mergedOptics = React.useMemo<ToneLiquidOptics | undefined>(() => {
    const base = mergeToneLiquidOptics(presetSpec?.optics, optics);
    const hasCustomCursor = cursorLight !== undefined && base?.cursorLight === undefined;
    const hasForcedTone = tone !== "auto";
    if (!base && !hasCustomCursor && !hasForcedTone) return undefined;
    const next: ToneLiquidOptics = { ...(base ?? {}) };
    if (hasCustomCursor) next.cursorLight = cursorLight;
    if (tone === "dark" && !next.tintColor) {
      next.tintColor = next.dark?.tintColor ?? "#141518";
    } else if (tone === "light" && !next.tintColor) {
      next.tintColor = "#ffffff";
    }
    return next;
  }, [presetSpec, optics, cursorLight, tone]);

  const effectiveDisabled =
    disabled || solidOptOut || blockedByFloatingNest || isToneLiquidOpticsRestricted();

  const mergedExcept = except ? `${except}, [data-tone-glass-skip]` : "[data-tone-glass-skip]";

  return (
    <>
      <GlassLayer
        material={resolvedMaterial}
        droplet={droplet}
        tint={resolvedTint}
        blur={resolvedBlur}
        backdrop={backdrop}
        live={live}
        slack={slack}
        except={mergedExcept}
        disabled={effectiveDisabled}
        swell={resolvedSwell}
        pull={resolvedPull}
        pulse={pulse}
        pulseHold={pulseHold}
        restHeight={restHeight}
        optics={mergedOptics}
      />
      <span ref={bridgeRef} aria-hidden="true" hidden />
    </>
  );
}

/* ==========================================================================
 * ToneLiquidSurface — Ready-to-Use WebGL2 Liquid Glass Container
 * ========================================================================== */

export interface ToneLiquidSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  preset?: ToneLiquidPreset;
  tier?: ToneGlassTier;
  material?: ToneLiquidMaterial;
  frost?: number;
  tint?: number;
  blur?: number;
  tone?: "auto" | "light" | "dark";
  interactive?: boolean;
  pull?: boolean;
  cursorLight?: boolean;
  cohesion?: boolean;
  live?: boolean;
  backdrop?: string;
  backdropRef?: React.RefObject<HTMLElement | null>;
  optics?: ToneLiquidOptics;
}

const LIQUID_SURFACE_PRESET_RADIUS: Record<ToneLiquidPreset, string> = {
  clear: "rounded-[var(--tone-radius-pill)]",
  tinted: "rounded-[var(--tone-radius-pill)]",
  card: "rounded-[28px]",
  dialog: "rounded-[38px]",
  pill: "rounded-[var(--tone-radius-pill)]",
};

const LIQUID_SURFACE_TIER_CLASS: Record<ToneGlassTier, string> = {
  substrate: "tone-glass-substrate relative",
  vessel: "tone-glass-vessel relative",
  lens: "tone-glass-lens relative",
  floating: "tone-glass-floating relative",
};

export const ToneLiquidSurface = React.forwardRef<HTMLDivElement, ToneLiquidSurfaceProps>(
  function ToneLiquidSurface(
    {
      preset,
      tier,
      material,
      frost,
      tint,
      blur,
      tone = "auto",
      interactive,
      pull,
      cursorLight,
      cohesion = false,
      live = false,
      backdrop,
      backdropRef,
      optics,
      className = "",
      children,
      ...rest
    },
    ref
  ) {
    const glassCtx = useToneGlassContext();
    const isNested = glassCtx.insideGlass;
    const effectiveTier: ToneGlassTier =
      tier ??
      (preset === "card"
        ? "vessel"
        : preset === "clear" || preset === "tinted"
          ? "lens"
          : "floating");
    const effectiveInteractive = interactive ?? (preset === "clear" || preset === "tinted");
    const effectiveRadius = preset
      ? LIQUID_SURFACE_PRESET_RADIUS[preset]
      : "rounded-[var(--tone-radius-pill)]";
    const useCssShadow = preset === "card" || preset === "dialog" || preset === "pill";

    return (
      <div
        ref={ref}
        data-glass-host=""
        data-tone-glass-host=""
        data-tone-glass-tier={effectiveTier}
        data-tone-glass-preset={preset}
        data-tone-glass-shadow={useCssShadow ? "css" : undefined}
        data-tone-glass-nested={isNested ? "true" : undefined}
        data-tone-glass-surface={effectiveTier === "floating" ? "true" : effectiveTier}
        className={toneCn(
          LIQUID_SURFACE_TIER_CLASS[effectiveTier],
          "overflow-visible border text-[var(--tone-ink)] data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
          effectiveRadius,
          effectiveInteractive && "cursor-pointer",
          className
        )}
        {...rest}
      >
        <ToneLiquidLayer
          preset={preset}
          material={material}
          frost={frost}
          tint={tint}
          blur={blur}
          tone={tone}
          swell={effectiveInteractive}
          pull={pull ?? effectiveInteractive}
          cursorLight={cursorLight}
          cohesion={cohesion}
          live={live}
          backdrop={backdrop}
          backdropRef={backdropRef}
          allowNested={effectiveTier === "lens" || effectiveInteractive || glassCtx.isInsideContainer}
          optics={optics}
        />
        {useCssShadow && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ zIndex: -2, boxShadow: UPSTREAM_CARD_SHADOW }}
          />
        )}
        <ToneGlassTierContext.Provider value={effectiveTier}>
          <ToneGlassSurfaceContext.Provider
            value={effectiveTier === "floating" || glassCtx.isInsideFloating}
          >
            {children}
          </ToneGlassSurfaceContext.Provider>
        </ToneGlassTierContext.Provider>
      </div>
    );
  }
);

/* ==========================================================================
 * ToneLiquidPopup — Frosted Overlay Layer for Popovers, Menus, and Selects
 * ========================================================================== */

export type ToneLiquidPopupMode = "stretch" | "morph" | "grow";

export interface ToneLiquidPopupProps extends Omit<ToneLiquidLayerProps, "preset" | "blobRef"> {
  mode?: ToneLiquidPopupMode;
  open?: boolean;
  anchorRef?: React.RefObject<HTMLElement | null>;
  preset?: ToneLiquidPreset;
}

export function ToneLiquidPopup({
  mode: _mode = "stretch",
  open = true,
  anchorRef: _anchorRef,
  preset = "dialog",
  slack = { x: 48, y: 72 },
  allowNested = true,
  disabled = false,
  ...rest
}: ToneLiquidPopupProps) {
  void _mode;
  void _anchorRef;
  const markRef = React.useRef<HTMLSpanElement | null>(null);

  React.useLayoutEffect(() => {
    const host = markRef.current?.parentElement;
    if (!host) return;
    host.setAttribute("data-glass-skip", "");
    host.setAttribute("data-tone-glass-skip", "");
  }, []);

  return (
    <>
      <ToneLiquidLayer
        preset={preset}
        slack={slack}
        allowNested={allowNested}
        disabled={disabled || !open}
        {...rest}
      />
      <span ref={markRef} aria-hidden="true" hidden />
    </>
  );
}

/* ==========================================================================
 * ToneLiquidLens — Upstream Travelling Glass Lens for Tabs & Segmented Controls
 * ========================================================================== */

export interface ToneLiquidLensProps {
  /** Active value driving spring travel between options. */
  value: string | null | undefined;
  /** Disable WebGL2 lens and preserve crisp flat pill indicator. */
  disabled?: boolean;
}

export function ToneLiquidLens({ value, disabled = false }: ToneLiquidLensProps) {
  const probeRef = React.useRef<HTMLSpanElement | null>(null);
  const [solidOptOut, setSolidOptOut] = React.useState(false);

  React.useLayoutEffect(() => {
    const host = probeRef.current?.parentElement;
    if (!host) return;
    const solid = Boolean(host.closest('[data-tone-surface="solid"], [data-tone-surface="crisp"]'));
    setSolidOptOut(solid);
    if (solid) return;

    if (!host.hasAttribute("data-glass-host")) {
      host.setAttribute("data-glass-host", "");
    }
    const syncHighlight = () => {
      for (const el of host.querySelectorAll(
        "[data-tone-glass-highlight]:not([data-glass-highlight])"
      )) {
        el.setAttribute("data-glass-highlight", "");
      }
      if (host.hasAttribute("data-glass-moving")) {
        host.setAttribute("data-tone-lens-moving", "true");
      } else {
        host.removeAttribute("data-tone-lens-moving");
      }
    };
    syncHighlight();
    const mo = new MutationObserver(syncHighlight);
    mo.observe(host, {
      attributes: true,
      attributeFilter: ["data-glass-moving", "data-glass-traveling"],
      childList: true,
      subtree: true,
    });
    return () => {
      mo.disconnect();
      host.removeAttribute("data-tone-lens-moving");
    };
  }, [value]);

  return (
    <>
      <GlassLens
        value={value ?? null}
        disabled={disabled || solidOptOut || isToneLiquidOpticsRestricted()}
      />
      <span ref={probeRef} aria-hidden="true" hidden />
    </>
  );
}

/* ==========================================================================
 * ToneLiquidSegmentedControl — Standalone Travelling-Lens Segmented Control
 * ========================================================================== */

export interface ToneLiquidSegmentedOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface ToneLiquidSegmentedControlProps<T extends string = string> {
  options: ReadonlyArray<ToneLiquidSegmentedOption<T>>;
  value: T;
  onValueChange: (val: T) => void;
  size?: "sm" | "md" | "lg";
  highlightClassName?: string;
  "aria-label"?: string;
  className?: string;
}

export function ToneLiquidSegmentedControl<T extends string = string>({
  options,
  value,
  onValueChange,
  size = "md",
  highlightClassName = "bg-white dark:bg-neutral-700",
  "aria-label": ariaLabel = "Segmented control",
  className = "",
}: ToneLiquidSegmentedControlProps<T>) {
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const enabledIdx = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (!enabledIdx.length) return;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = enabledIdx[(enabledIdx.indexOf(idx) + 1) % enabledIdx.length] ?? null;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next =
        enabledIdx[(enabledIdx.indexOf(idx) - 1 + enabledIdx.length) % enabledIdx.length] ?? null;
    } else if (e.key === "Home") {
      next = enabledIdx[0] ?? null;
    } else if (e.key === "End") {
      next = enabledIdx[enabledIdx.length - 1] ?? null;
    }
    if (next !== null) {
      e.preventDefault();
      const target = options[next];
      if (target && !target.disabled) {
        onValueChange(target.value);
        btnRefs.current[next]?.focus();
      }
    }
  };

  const sizeCls =
    size === "sm"
      ? "h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2 [&_svg]:size-4"
        : "h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4";

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      data-glass-host=""
      data-tone-glass-host=""
      className={toneCn(
        "relative isolate inline-flex items-center gap-1 rounded-full bg-black/[0.05] p-1 select-none dark:bg-white/[0.08]",
        className
      )}
    >
      <ToneLiquidLens value={value} />
      {options.map((opt, idx) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            disabled={opt.disabled}
            onClick={() => {
              if (!opt.disabled) onValueChange(opt.value);
            }}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={toneCn(
              "tone-focus relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 select-none [[data-glass-moving]_&]:transition-none [&_svg]:shrink-0",
              sizeCls,
              active
                ? "text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white",
              opt.disabled && "cursor-not-allowed opacity-45"
            )}
          >
            {active && (
              <span
                data-glass-highlight=""
                data-tone-glass-highlight=""
                aria-hidden="true"
                className={toneCn(
                  "pointer-events-none absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 [[data-tone-lens-moving='true']_&]:opacity-0",
                  highlightClassName
                )}
              />
            )}
            {opt.icon && <span className="relative z-20 flex">{opt.icon}</span>}
            {opt.label !== undefined && opt.label !== null && opt.label !== "" && (
              <span className="relative z-20">{opt.label}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * ToneLiquidActionButton — Verbatim Upstream Gooey Droplet Async Button
 * ========================================================================== */

export type ToneLiquidActionState = GlassActionState | "error";

export interface ToneLiquidActionButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Async handler; the droplet merges into the pill until settled. */
  onAction: () => unknown | Promise<unknown>;
  onActionError?: (error: unknown) => void;
  pendingLabel?: React.ReactNode;
  successLabel?: React.ReactNode;
  errorLabel?: React.ReactNode;
  /** Milliseconds after success before splitting the droplet apart again (0 = stay merged). */
  resetAfter?: number;
  /** Changing this key resets the button cleanly back to `"idle"`. */
  resetKey?: unknown;
  icon?: React.ReactNode;
  sweep?: boolean | GlassActionSweep;
  material?: ToneLiquidMaterial;
  size?: "sm" | "md" | "lg";
  tint?: number;
  cohesion?: boolean;
  backdropRef?: React.RefObject<HTMLElement | null>;
}

export function ToneLiquidActionButton({
  children,
  onAction,
  onActionError,
  pendingLabel = "Processing…",
  successLabel = "Done",
  errorLabel = "Retry",
  resetAfter = 2400,
  resetKey,
  icon,
  sweep = false,
  material = "tinted",
  size = "md",
  tint,
  cohesion: _cohesion,
  backdropRef: _backdropRef,
  disabled = false,
  className = "",
  ...rest
}: ToneLiquidActionButtonProps) {
  void _cohesion;
  void _backdropRef;
  const defaultTintedFill =
    material === "tinted" && !/(^|\s)bg-/.test(className)
      ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
      : "";

  return (
    <GlassActionButton
      onAction={onAction}
      onActionError={onActionError}
      pendingLabel={pendingLabel}
      successLabel={successLabel}
      errorLabel={errorLabel}
      resetAfter={resetAfter}
      resetKey={resetKey}
      icon={icon}
      sweep={sweep}
      material={material}
      size={size}
      tint={tint}
      disabled={disabled}
      className={toneCn(defaultTintedFill, className)}
      {...rest}
    >
      {children}
    </GlassActionButton>
  );
}

/* ==========================================================================
 * ToneSlideToConfirm — Verbatim Upstream Slide-to-Confirm with Glass Thumb
 * ========================================================================== */

export type ToneSlideConfirmState = GlassSlideState | "error";
export type ToneSlideConfirmSize = "sm" | "md" | "lg" | "xl" | "hero";

export interface ToneSlideToConfirmProps {
  /** Instruction label inside the track (also supported via `children`). */
  label?: string;
  children?: string;
  onConfirm: () => unknown | Promise<unknown>;
  onConfirmError?: (error: unknown) => void;
  pendingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  threshold?: number;
  resetAfter?: number;
  size?: ToneSlideConfirmSize;
  hint?: boolean;
  shimmer?: boolean;
  icon?: React.ReactNode;
  fill?: boolean;
  fillColor?: string;
  fillClassName?: string;
  mirror?: boolean;
  /** Enable page-lean pull & sweep hook while dragging / confirming. */
  sweep?: boolean;
  onPull?: (progress: number, dragging: boolean, trackEl: HTMLDivElement | null) => void;
  onSweep?: (point: { x: number; y: number }, trackEl: HTMLDivElement | null) => void;
  disabled?: boolean;
  className?: string;
}

const SLIDE_WRAP_MAX_WIDTH: Record<ToneSlideConfirmSize, string> = {
  sm: "max-w-[260px]",
  md: "max-w-[300px]",
  lg: "max-w-[340px]",
  xl: "max-w-[384px]",
  hero: "max-w-[384px]",
};

export function ToneSlideToConfirm({
  label,
  children,
  onConfirm,
  onConfirmError,
  pendingLabel = "Confirming…",
  successLabel = "Confirmed",
  errorLabel = "Failed — try again",
  threshold = 0.9,
  resetAfter = 2400,
  size = "md",
  hint = true,
  shimmer = true,
  icon,
  fill: fillProp,
  fillColor,
  fillClassName,
  mirror = false,
  sweep = false,
  onPull,
  onSweep,
  disabled = false,
  className = "",
}: ToneSlideToConfirmProps) {
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const text = label ?? children ?? "Slide to confirm";
  const upstreamSize: GlassSlideSize = size === "hero" ? "xl" : size;
  const showFill = fillProp ?? size !== "hero";

  // Wire upstream's real `pullPage` when `sweep` is enabled on the slide track.
  React.useEffect(() => {
    if (!sweep || disabled) return;
    const pill = wrapRef.current?.querySelector('[role="slider"]');
    if (!pill) return;
    return toneUpstreamPullPage(pill, "center");
  }, [sweep, disabled]);

  const handleConfirm = React.useCallback(async () => {
    const tr = wrapRef.current?.getBoundingClientRect();
    const focal = tr
      ? { x: tr.left + tr.width * 0.5, y: tr.top + tr.height * 0.5 }
      : { x: typeof window !== "undefined" ? window.innerWidth * 0.5 : 640, y: 400 };
    onPull?.(1, false, wrapRef.current);
    onSweep?.(focal, wrapRef.current);
    return onConfirm();
  }, [onConfirm, onPull, onSweep]);

  const resolvedFillClass =
    fillClassName ?? (fillColor ? undefined : "bg-[#3291FF] text-white");

  return (
    <div
      ref={wrapRef}
      data-tone-slide-size={size}
      data-tone-slide-fill={String(showFill)}
      style={size === "hero" ? { height: "96px" } : undefined}
      className={toneCn("w-full", SLIDE_WRAP_MAX_WIDTH[size], className)}
    >
      <GlassSlideToConfirm
        size={upstreamSize}
        fill={showFill}
        fillClassName={resolvedFillClass}
        mirror={mirror}
        hint={hint}
        shimmer={shimmer}
        icon={icon}
        threshold={threshold}
        resetAfter={resetAfter}
        pendingLabel={pendingLabel}
        successLabel={successLabel}
        errorLabel={errorLabel}
        disabled={disabled}
        onConfirm={handleConfirm}
        onConfirmError={onConfirmError}
      >
        {text}
      </GlassSlideToConfirm>
    </div>
  );
}
