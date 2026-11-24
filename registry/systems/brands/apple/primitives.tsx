import {
  Bell,
  Bookmark,
  Compass,
  Folder,
  Heart,
  Home,
  Layers,
  Lock,
  Play,
  RotateCcw,
  Shield,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room geometric optical aperture mark (zero proprietary Apple logos).
 */
export function AppleApertureMark({ className = "h-4.5 w-4.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="15.8" cy="8.2" r="1.05" fill="currentColor" />
    </svg>
  );
}

/**
 * SF Symbols-calibrated icon wrapper over open-source lucide-react.
 * Matches SF Pro Medium optical weights and supports Apple's signature
 * Inactive Outline -> Active Filled (fill="currentColor") state semantics.
 */
export type AppleIconSize = "xs" | "sm" | "md" | "lg";

const APPLE_ICON_SPECS: Record<AppleIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.9 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function AppleIcon({
  icon: Icon,
  size = "sm",
  filled = false,
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
    fill?: string;
    className?: string;
  }>;
  size?: AppleIconSize;
  filled?: boolean;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = APPLE_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? (filled ? Math.max(1.4, spec.stroke - 0.15) : spec.stroke)}
      fill={filled ? "currentColor" : "none"}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Clean-room Concentric Squircle App & OS Icon Tiles (zero trademarked app icons).
 */
export type AppleSquircleKind =
  | "liquid-glass"
  | "spatial-audio"
  | "focus-shield"
  | "optics-lens"
  | "folio-notes"
  | "intelligence-ring";

export function AppleSquircleGlyph({
  kind,
  className = "h-12 w-12",
}: {
  kind: AppleSquircleKind;
  className?: string;
}) {
  const styles: Record<AppleSquircleKind, { bg: string; fg: string; ring?: boolean }> = {
    "liquid-glass": {
      bg: "linear-gradient(145deg, #38bdf8 0%, #0071e3 55%, #5856d6 100%)",
      fg: "#ffffff",
    },
    "spatial-audio": {
      bg: "linear-gradient(145deg, #ff6482 0%, #ff2d55 55%, #f56300 100%)",
      fg: "#ffffff",
    },
    "focus-shield": {
      bg: "linear-gradient(145deg, #5e5ce6 0%, #3b38b5 100%)",
      fg: "#ffffff",
    },
    "optics-lens": {
      bg: "linear-gradient(145deg, #34c759 0%, #0f9d8c 100%)",
      fg: "#ffffff",
    },
    "folio-notes": {
      bg: "linear-gradient(145deg, #ffcc00 0%, #ff9500 100%)",
      fg: "#ffffff",
    },
    "intelligence-ring": {
      bg: "linear-gradient(145deg, #1d1d1f 0%, #2c2c2e 100%)",
      fg: "#ffffff",
      ring: true,
    },
  };

  const cfg = styles[kind];

  return (
    <span
      style={{
        background: cfg.bg,
        color: cfg.fg,
        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.4), 0 4px 12px -4px rgba(0,0,0,0.22)",
      }}
      className={`inline-flex shrink-0 items-center justify-center rounded-[23%] ${
        cfg.ring ? "apple-intelligence-ring" : ""
      } ${className}`}
      aria-hidden="true"
    >
      {kind === "liquid-glass" ? (
        <svg viewBox="0 0 28 28" fill="none" className="h-[58%] w-[58%]">
          <rect
            x="4"
            y="5.5"
            width="13"
            height="13"
            rx="3.8"
            stroke="currentColor"
            strokeWidth="1.9"
            opacity="0.72"
          />
          <rect
            x="10.5"
            y="9.5"
            width="13.5"
            height="13.5"
            rx="4.2"
            fill="rgba(255,255,255,0.28)"
            stroke="currentColor"
            strokeWidth="1.9"
          />
        </svg>
      ) : kind === "spatial-audio" ? (
        <svg viewBox="0 0 28 28" fill="none" className="h-[58%] w-[58%]">
          <circle cx="14" cy="14" r="3.2" fill="currentColor" />
          <path
            d="M8.5 9.8C6.6 12.2 6.6 15.8 8.5 18.2M19.5 9.8C21.4 12.2 21.4 15.8 19.5 18.2M5.5 7C2.6 10.9 2.6 17.1 5.5 21M22.5 7C25.4 10.9 25.4 17.1 22.5 21"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
        </svg>
      ) : kind === "focus-shield" ? (
        <svg viewBox="0 0 28 28" fill="none" className="h-[58%] w-[58%]">
          <path d="M17.8 7.5A7.2 7.2 0 1 0 20.5 18.2A5.8 5.8 0 1 1 17.8 7.5Z" fill="currentColor" />
        </svg>
      ) : kind === "optics-lens" ? (
        <svg viewBox="0 0 28 28" fill="none" className="h-[58%] w-[58%]">
          <circle cx="14" cy="14" r="8.2" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="14" cy="14" r="3.4" fill="currentColor" opacity="0.9" />
          <path
            d="M14 5.8V9.2M14 18.8V22.2M5.8 14H9.2M18.8 14H22.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      ) : kind === "folio-notes" ? (
        <svg viewBox="0 0 28 28" fill="none" className="h-[58%] w-[58%]">
          <rect
            x="6"
            y="5"
            width="16"
            height="18"
            rx="3.2"
            fill="rgba(255,255,255,0.22)"
            stroke="currentColor"
            strokeWidth="1.85"
          />
          <path
            d="M10 10.5H18M10 14.5H18M10 18.5H15"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 28 28" fill="none" className="h-[60%] w-[60%]">
          <defs>
            <linearGradient id="tn-apple-prismatic" x1="4" y1="4" x2="24" y2="24">
              <stop offset="0%" stopColor="#5ac8fa" />
              <stop offset="50%" stopColor="#bf5af2" />
              <stop offset="100%" stopColor="#ff9f0a" />
            </linearGradient>
          </defs>
          <circle cx="14" cy="14" r="7.8" stroke="url(#tn-apple-prismatic)" strokeWidth="2.6" />
          <circle cx="14" cy="14" r="2.8" fill="#ffffff" />
        </svg>
      )}
    </span>
  );
}

/* ============================================================================
 * Real Snell's Law Convex Squircle Displacement Map Generator (Zero Dependencies)
 * Grounded in Snell-Descartes refraction along a C2 convex squircle bezel:
 *   f(d) = (1 - (1 - d)^4)^(1/4)  |  sin(theta2) = sin(theta1) / IOR
 * Active in Chromium via backdrop-filter: url(#...); seamlessly falls back to
 * Apple's production multi-layer CSS backdrop-filter on Safari and Firefox.
 * ============================================================================ */
const SNELL_MAP_CACHE = new Map<string, string>();

function supportsBackdropSvgFilter(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  return /Chrome|Edg|CriOS/.test(ua) && !/Firefox/.test(ua);
}

function generateSnellDisplacementMap(
  width: number,
  height: number,
  radius: number,
  bezelWidth: number,
  ior = 1.5
): string | null {
  if (typeof document === "undefined" || width < 16 || height < 16) return null;
  // Render at compact half-resolution (capped to 240px) for <1ms generation & 60fps drag
  const scaleDown = Math.min(1, 240 / Math.max(width, height));
  const cw = Math.max(24, Math.round(width * scaleDown));
  const ch = Math.max(24, Math.round(height * scaleDown));
  const cr = Math.min(cw / 2, ch / 2, Math.max(2, radius * scaleDown));
  const cb = Math.max(3, Math.min(cw / 2, ch / 2, bezelWidth * scaleDown));

  const cacheKey = `${cw}x${ch}:${Math.round(cr)}:${Math.round(cb)}:${ior.toFixed(2)}`;
  const cached = SNELL_MAP_CACHE.get(cacheKey);
  if (cached) return cached;

  // 1D Snell's Law refraction profile along convex squircle bezel d in [0, 1]
  const LUT_LEN = 128;
  const lut = new Float32Array(LUT_LEN);
  let maxMag = 0.0001;
  for (let i = 0; i < LUT_LEN; i++) {
    const d = (i + 0.5) / LUT_LEN;
    const inv = 1 - d;
    const base = Math.max(1e-4, 1 - inv * inv * inv * inv);
    const slope = Math.min(12, (inv * inv * inv) / Math.pow(base, 0.75));
    const theta1 = Math.atan(slope);
    const sinTheta2 = Math.sin(theta1) / ior;
    const theta2 = Math.asin(Math.max(-0.999, Math.min(0.999, sinTheta2)));
    const displacement = Math.tan(theta1 - theta2);
    lut[i] = displacement;
    if (Math.abs(displacement) > maxMag) maxMag = Math.abs(displacement);
  }
  for (let i = 0; i < LUT_LEN; i++) {
    lut[i] /= maxMag;
  }

  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const img = ctx.createImageData(cw, ch);
  const data = img.data;
  const hx = cw / 2;
  const hy = ch / 2;
  const innerX = hx - cr;
  const innerY = hy - cr;

  for (let y = 0; y < ch; y++) {
    const py = y + 0.5 - hy;
    const ay = Math.abs(py);
    const qy = ay - innerY;
    for (let x = 0; x < cw; x++) {
      const px = x + 0.5 - hx;
      const ax = Math.abs(px);
      const qx = ax - innerX;

      let sdf: number;
      let nx = 0;
      let ny = 0;

      if (qx > 0 && qy > 0) {
        const len = Math.hypot(qx, qy);
        sdf = len - cr;
        if (len > 1e-5) {
          nx = (px < 0 ? -1 : 1) * (qx / len);
          ny = (py < 0 ? -1 : 1) * (qy / len);
        }
      } else if (qx > qy) {
        sdf = qx - cr;
        nx = px < 0 ? -1 : 1;
      } else {
        sdf = qy - cr;
        ny = py < 0 ? -1 : 1;
      }

      const distIn = -sdf;
      let rVal = 128;
      let gVal = 128;

      if (distIn > 0 && distIn < cb) {
        const t = distIn / cb;
        const mag = lut[Math.min(LUT_LEN - 1, Math.floor(t * LUT_LEN))];
        // Pull background pixels inward near the convex rim
        rVal = Math.max(0, Math.min(255, Math.round(128 - nx * mag * 127)));
        gVal = Math.max(0, Math.min(255, Math.round(128 - ny * mag * 127)));
      }

      const idx = (y * cw + x) * 4;
      data[idx] = rVal;
      data[idx + 1] = gVal;
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL("image/png");
  if (SNELL_MAP_CACHE.size > 48) {
    const firstKey = SNELL_MAP_CACHE.keys().next().value;
    if (firstKey) SNELL_MAP_CACHE.delete(firstKey);
  }
  SNELL_MAP_CACHE.set(cacheKey, url);
  return url;
}

export interface LiquidGlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "regular" | "clear";
  /**
   * Apple HIG guideline: apply a ~35% dark dimming layer when placing `clear`
   * Liquid Glass over bright photography or bright artwork.
   */
  dimScrim?: boolean;
  /** Enables live pointer-tracking radial specular glint across the lens. */
  interactiveSheen?: boolean;
  /**
   * Optical refraction engine:
   * - `"css"` (default): Apple Web production multi-layer backdrop-filter (100% cross-browser)
   * - `"snell"`: Real Snell's Law SVG feDisplacementMap convex bezel refraction in Chromium
   *   with automatic graceful CSS fallback on Safari/Firefox.
   */
  refraction?: "css" | "snell";
  /** Bezel thickness in px for Snell's Law refraction (default 26) */
  bezelWidth?: number;
  /** Maximum optical displacement strength in px (default 24) */
  refractionStrength?: number;
  /** Surface frost blur stdDeviation inside SVG chain (default 1.5 for clear, 8 for regular) */
  surfaceBlur?: number;
  /** Enables subtle prismatic RGB chromatic dispersion along curved glass bezels */
  chromaticAberration?: boolean;
  /** Legacy alias kept for compatibility */
  refractionEdge?: boolean;
}

export function LiquidGlassSurface({
  variant = "regular",
  dimScrim = false,
  interactiveSheen = true,
  refraction,
  refractionEdge = false,
  bezelWidth = 26,
  refractionStrength = 24,
  surfaceBlur,
  chromaticAberration = false,
  className = "",
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: LiquidGlassSurfaceProps) {
  const mode = refraction ?? (refractionEdge ? "snell" : "css");
  const filterId = `tn-snell-${React.useId().replace(/:/g, "")}`;
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [box, setBox] = React.useState<{ w: number; h: number; r: number }>({
    w: 0,
    h: 0,
    r: 22,
  });
  const [dispUrl, setDispUrl] = React.useState<string | null>(null);
  const [canUseSvgBackdrop] = React.useState<boolean>(() => supportsBackdropSvgFilter());
  const [sheen, setSheen] = React.useState<{ x: number; y: number; active: boolean }>({
    x: 24,
    y: 18,
    active: false,
  });

  React.useLayoutEffect(() => {
    if (mode !== "snell" || !canUseSvgBackdrop) {
      setDispUrl(null);
      return;
    }
    const el = hostRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const cs = window.getComputedStyle(el);
      const parsedRadius = parseFloat(cs.borderTopLeftRadius) || 22;
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      const r = Math.min(w / 2, h / 2, Math.round(parsedRadius));
      setBox((prev) => (prev.w === w && prev.h === h && prev.r === r ? prev : { w, h, r }));
    };

    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [mode, canUseSvgBackdrop]);

  React.useEffect(() => {
    if (mode !== "snell" || !canUseSvgBackdrop || box.w < 16 || box.h < 16) {
      setDispUrl(null);
      return;
    }
    setDispUrl(generateSnellDisplacementMap(box.w, box.h, box.r, bezelWidth, 1.5));
  }, [mode, canUseSvgBackdrop, box.w, box.h, box.r, bezelWidth]);

  const activeSnell = mode === "snell" && canUseSvgBackdrop && Boolean(dispUrl) && box.w > 0;
  const effectiveBlur = surfaceBlur ?? (variant === "clear" ? 1.4 : 7.5);
  const dispScale = Math.max(0, refractionStrength);
  const rgbDelta = chromaticAberration ? Math.max(1.5, dispScale * 0.14) : 0;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (interactiveSheen) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      setSheen({ x, y, active: true });
    }
    onPointerMove?.(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (interactiveSheen) {
      setSheen((prev) => ({ ...prev, active: false }));
    }
    onPointerLeave?.(e);
  };

  const mergedStyle: React.CSSProperties = {
    ...style,
    ...(activeSnell
      ? {
          backdropFilter: `url(#${filterId})`,
          WebkitBackdropFilter: `url(#${filterId})`,
        }
      : {}),
  };

  return (
    <div
      ref={hostRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={mergedStyle}
      className={[
        variant === "clear" ? "apple-lg-clear" : "apple-lg-regular",
        "overflow-hidden",
        className,
      ].join(" ")}
      {...props}
    >
      {/* Procedural Snell's Law SVG Displacement Filter (Chromium native backdrop refraction) */}
      {activeSnell && dispUrl ? (
        <svg
          data-lg-layer="true"
          width="0"
          height="0"
          className="pointer-events-none fixed h-0 w-0 overflow-hidden"
          aria-hidden="true"
        >
          <defs>
            <filter
              id={filterId}
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feImage
                href={dispUrl}
                x="0"
                y="0"
                width={box.w}
                height={box.h}
                preserveAspectRatio="none"
                result="snellMap"
              />
              {chromaticAberration && dispScale > 0 ? (
                <>
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="snellMap"
                    scale={dispScale + rgbDelta}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result="dispR"
                  />
                  <feColorMatrix
                    in="dispR"
                    type="matrix"
                    values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                    result="onlyR"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="snellMap"
                    scale={dispScale}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result="dispG"
                  />
                  <feColorMatrix
                    in="dispG"
                    type="matrix"
                    values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                    result="onlyG"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="snellMap"
                    scale={Math.max(0, dispScale - rgbDelta)}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result="dispB"
                  />
                  <feColorMatrix
                    in="dispB"
                    type="matrix"
                    values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                    result="onlyB"
                  />
                  <feBlend in="onlyR" in2="onlyG" mode="screen" result="rg" />
                  <feBlend in="rg" in2="onlyB" mode="screen" result="refracted" />
                </>
              ) : (
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="snellMap"
                  scale={dispScale}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="refracted"
                />
              )}
              <feColorMatrix
                in="refracted"
                type="saturate"
                values={variant === "clear" ? "1.65" : "1.5"}
                result="vivid"
              />
              <feGaussianBlur in="vivid" stdDeviation={effectiveBlur} />
            </filter>
          </defs>
        </svg>
      ) : null}

      {dimScrim && variant === "clear" ? (
        <div
          data-lg-layer="true"
          aria-hidden="true"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.35)" }}
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
        />
      ) : null}

      {interactiveSheen ? (
        <div
          data-lg-layer="true"
          aria-hidden="true"
          style={{
            background: `radial-gradient(240px circle at ${sheen.x}% ${sheen.y}%, rgba(255,255,255,${
              sheen.active ? (variant === "clear" ? "0.26" : "0.3") : "0.12"
            }), transparent 68%)`,
            transition: sheen.active ? "none" : "opacity 320ms ease",
          }}
          className="pointer-events-none absolute inset-0 z-1 rounded-[inherit]"
        />
      ) : null}

      {children}
    </div>
  );
}

/**
 * Exact apps.apple.com Get/View pill button (.get-button.transparent vs .get-button.gray).
 */
export function AppleGetButton({
  variant = "tinted",
  className = "",
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "tinted" | "translucent" | "blue";
}) {
  const cls =
    variant === "translucent"
      ? "apple-get-translucent"
      : variant === "blue"
        ? "apple-pill-motion bg-[var(--apple-web-blue)] text-white hover:opacity-92"
        : "apple-get-tinted";

  return (
    <button
      type="button"
      style={{ fontFamily: "var(--apple-font-text)" }}
      className={`inline-flex h-7.5 min-w-[60px] shrink-0 items-center justify-center rounded-full px-4 text-[13px] font-semibold whitespace-nowrap ${cls} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

/**
 * Apple HIG Activity Spinner & Skeleton Placeholders (prefers-reduced-motion safe).
 */
export function AppleSpinner({
  size = "sm",
  label = "Loading",
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "md" ? "h-5 w-5" : size === "xs" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-label={label}
      className={`apple-spinner shrink-0 ${dim} ${className}`}
    />
  );
}

export function AppleSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`apple-skeleton ${className}`} />;
}

/**
 * Apple HIG Grouped Text Field with inline validation error & focus ring.
 */
export function AppleTextField({
  id,
  label,
  error,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label?: string;
  error?: string;
}) {
  return (
    <div className="space-y-1.5 text-left">
      {label ? (
        <label
          htmlFor={id}
          style={{ color: "var(--apple-ink-secondary)" }}
          className="block px-1 text-xs font-medium"
        >
          {label}
        </label>
      ) : null}
      <input
        id={id}
        aria-invalid={Boolean(error) || undefined}
        style={{
          backgroundColor: "var(--apple-grouped-card)",
          borderColor: error ? "var(--apple-red)" : "var(--apple-border-strong)",
          color: "var(--apple-ink)",
        }}
        className={`h-11 w-full rounded-[14px] border px-4 text-[15px] placeholder:text-[var(--apple-ink-tertiary)] focus:border-[var(--apple-blue)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--apple-focus-ring)] ${
          error ? "apple-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--apple-red)" }}
          className="px-1 text-xs font-medium leading-snug"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export interface ApplePillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "blue" | "web-blue" | "outline-blue" | "glass" | "monochrome";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function ApplePillButton({
  variant = "blue",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ApplePillButtonProps) {
  const hasHiddenClass = /\bhidden\b/.test(className);
  const displayClass = hasHiddenClass ? "" : "inline-flex";
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-8 px-3.5 text-[13px] gap-1.5"
      : size === "lg"
        ? "h-11 px-6 text-[16px] gap-2 sm:text-[17px]"
        : "h-9.5 px-4.5 text-[14px] gap-1.5";

  if (variant === "glass") {
    return (
      <button
        type="button"
        disabled={isDisabled}
        aria-busy={loading || undefined}
        style={{
          fontFamily: "var(--apple-font-text)",
          color: "var(--apple-ink)",
        }}
        className={[
          "apple-lg-regular apple-pill-motion select-none items-center justify-center rounded-full font-medium whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60",
          displayClass,
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--apple-focus-ring)]",
          sizeClass,
          className,
        ].join(" ")}
        {...props}
      >
        {loading ? <AppleSpinner size="xs" /> : null}
        {children}
      </button>
    );
  }

  const styleMap: Record<
    Exclude<NonNullable<ApplePillButtonProps["variant"]>, "glass">,
    React.CSSProperties
  > = {
    blue: {
      backgroundColor: "var(--apple-blue)",
      color: "#ffffff",
    },
    "web-blue": {
      backgroundColor: "var(--apple-web-blue)",
      color: "#ffffff",
    },
    "outline-blue": {
      backgroundColor: "transparent",
      color: "var(--apple-link)",
      border: "1px solid var(--apple-web-blue)",
    },
    monochrome: {
      backgroundColor: "var(--apple-ink)",
      color: "var(--apple-bg)",
    },
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--apple-font-text)",
        ...styleMap[variant],
      }}
      className={[
        "apple-pill-motion select-none items-center justify-center rounded-full font-medium whitespace-nowrap hover:opacity-92 disabled:cursor-not-allowed disabled:opacity-60",
        displayClass,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--apple-focus-ring)]",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <AppleSpinner size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Transient Liquid Glass Toggle (iOS 26 / macOS Tahoe HIG):
 * Crisp solid white thumb at rest; on press, morphs into a stretched
 * transparent lensing Liquid Glass droplet letting track color refract through.
 */
export function LiquidGlassToggle({
  checked,
  onChange,
  label,
  reducedMotion = false,
  onPressChange,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  reducedMotion?: boolean;
  onPressChange?: (pressing: boolean) => void;
}) {
  const [pressing, setPressing] = React.useState(false);

  const updatePress = (next: boolean) => {
    setPressing(next);
    onPressChange?.(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      onPointerDown={() => updatePress(true)}
      onPointerUp={() => updatePress(false)}
      onPointerCancel={() => updatePress(false)}
      onPointerLeave={() => updatePress(false)}
      style={{
        backgroundColor: checked ? "var(--apple-green)" : "var(--apple-bg-quaternary)",
        transition: reducedMotion
          ? "background-color 140ms ease"
          : "background-color 220ms var(--apple-ease-standard)",
      }}
      className="relative inline-flex h-[30px] w-[52px] shrink-0 cursor-pointer items-center rounded-full p-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--apple-focus-ring)]"
    >
      <span
        style={{
          transform: `translateX(${checked ? "22px" : "0px"}) scale(${
            pressing && !reducedMotion ? "1.24, 1.08" : "1, 1"
          })`,
          background:
            pressing && !reducedMotion
              ? "linear-gradient(180deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.16) 100%)"
              : "#ffffff",
          backdropFilter: pressing && !reducedMotion ? "blur(6px) saturate(1.8)" : "none",
          WebkitBackdropFilter: pressing && !reducedMotion ? "blur(6px) saturate(1.8)" : "none",
          boxShadow:
            pressing && !reducedMotion
              ? "inset 0 1px 1px rgba(255,255,255,0.95), inset 0 -1px 1px rgba(255,255,255,0.45), 0 4px 12px rgba(0,0,0,0.22)"
              : "0 2px 6px rgba(0,0,0,0.2), 0 0 0 0.5px rgba(0,0,0,0.06)",
          transition: reducedMotion
            ? "transform 120ms ease, background 120ms ease"
            : "transform var(--apple-dur-spring) var(--apple-spring-fluid), background 140ms ease, box-shadow 140ms ease",
        }}
        className="block h-[26px] w-[26px] rounded-full"
      />
    </button>
  );
}

/**
 * Transient Liquid Glass Slider:
 * Dragging morphs the thumb into a stretched lensing Liquid Glass capsule.
 */
export function LiquidGlassSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  ariaLabel = "Slider",
  trackColor = "var(--apple-blue)",
  reducedMotion = false,
  onDragChange,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  ariaLabel?: string;
  trackColor?: string;
  reducedMotion?: boolean;
  onDragChange?: (dragging: boolean) => void;
}) {
  const [dragging, setDragging] = React.useState(false);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const pct = Math.max(0, Math.min(100, ((value - min) / Math.max(1, max - min)) * 100));

  const updateDrag = (next: boolean) => {
    setDragging(next);
    onDragChange?.(next);
  };

  const updateFromPointer = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    onChange(Math.round(min + ratio * (max - min)));
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          onChange(Math.min(max, value + 4));
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          onChange(Math.max(min, value - 4));
        }
      }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        updateDrag(true);
        updateFromPointer(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) updateFromPointer(e.clientX);
      }}
      onPointerUp={() => updateDrag(false)}
      onPointerCancel={() => updateDrag(false)}
      className="relative flex h-8 w-full cursor-pointer touch-none items-center select-none focus-visible:outline-none"
    >
      <div
        style={{ backgroundColor: "rgba(120, 120, 128, 0.28)" }}
        className="relative h-[6px] w-full overflow-hidden rounded-full"
      >
        <div
          style={{ width: `${pct}%`, backgroundColor: trackColor }}
          className="h-full rounded-full"
        />
      </div>

      <span
        style={{
          left: `calc(${pct}% - 15px)`,
          transform: `scale(${dragging && !reducedMotion ? "1.34, 1.12" : "1, 1"})`,
          background:
            dragging && !reducedMotion
              ? "linear-gradient(180deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.14) 100%)"
              : "#ffffff",
          backdropFilter: dragging && !reducedMotion ? "blur(6px) saturate(2)" : "none",
          WebkitBackdropFilter: dragging && !reducedMotion ? "blur(6px) saturate(2)" : "none",
          boxShadow:
            dragging && !reducedMotion
              ? "inset 0 1px 1.5px rgba(255,255,255,0.98), inset 0 -1px 1px rgba(255,255,255,0.5), 0 6px 16px rgba(0,0,0,0.28)"
              : "0 2px 8px rgba(0,0,0,0.22), 0 0 0 0.5px rgba(0,0,0,0.08)",
          transition: reducedMotion
            ? "transform 100ms ease, background 100ms ease"
            : "transform var(--apple-dur-spring) var(--apple-spring-fluid), background 120ms ease",
        }}
        className="pointer-events-none absolute top-1/2 h-[22px] w-[30px] -translate-y-1/2 rounded-full"
      />
    </div>
  );
}

/**
 * DOM-measured Sliding Liquid Glass Segmented Control (SwiftUI Fluid Spring).
 */
export function LiquidGlassSegmentedControl<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (val: T) => void;
  options: Array<{ value: T; label: string }>;
}) {
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const btnRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumb, setThumb] = React.useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const labelsKey = options.map((o) => `${o.value}:${o.label}`).join("|");

  const measure = React.useCallback(() => {
    const track = trackRef.current;
    const btn = btnRefs.current[value];
    if (!track || !btn) return;
    const tRect = track.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    setThumb({
      left: bRect.left - tRect.left,
      width: bRect.width,
    });
  }, [value]);

  React.useLayoutEffect(() => {
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measure()) : null;
    if (ro && trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, labelsKey]);

  return (
    <LiquidGlassSurface
      variant="regular"
      interactiveSheen={false}
      className="inline-flex max-w-full rounded-full p-1"
    >
      <div ref={trackRef} className="relative flex items-center gap-0.5" role="tablist">
        {thumb.width > 0 ? (
          <span
            aria-hidden="true"
            style={{
              width: `${thumb.width}px`,
              transform: `translateX(${thumb.left}px)`,
              backgroundColor: "var(--apple-grouped-card)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.14), 0 0 0 0.5px var(--apple-border)",
            }}
            className="apple-segmented-thumb pointer-events-none absolute top-0 bottom-0 left-0 rounded-full"
          />
        ) : null}

        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              ref={(el) => {
                btnRefs.current[opt.value] = el;
              }}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(opt.value)}
              style={{
                color: active ? "var(--apple-ink)" : "var(--apple-ink-secondary)",
              }}
              className="relative z-10 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-150 sm:px-3.5"
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </LiquidGlassSurface>
  );
}

/**
 * Interactive Optics (Snell's Law Physics + CSS Fallback), App Store Controls,
 * SF Symbols Iconography & Motion Lab ("Primitives" tab)
 */
export function ApplePrimitivesDemo({ locale = "en" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Snell's Law Physics Liquid Glass Lab state
  const [glassTab, setGlassTab] = React.useState<"snell" | "regular" | "scrim">("snell");
  const [refractionStrength, setRefractionStrength] = React.useState(26);
  const [chromaticOn, setChromaticOn] = React.useState(true);
  const [lensPos, setLensPos] = React.useState({ x: 50, y: 50 });
  const [draggingLens, setDraggingLens] = React.useState(false);
  const stageRef = React.useRef<HTMLDivElement | null>(null);

  // Controls & boundary states
  const [toggleA, setToggleA] = React.useState(true);
  const [toggleB, setToggleB] = React.useState(false);
  const [sliderVal, setSliderVal] = React.useState(64);
  const [gotDemo, setGotDemo] = React.useState(false);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [demoField, setDemoField] = React.useState("invalid-id");

  // Iconography spec state
  const [iconState, setIconState] = React.useState<"filled" | "outline">("filled");
  const [strokeMode, setStrokeMode] = React.useState<"sf" | "default">("sf");
  const [selectedIconId, setSelectedIconId] = React.useState<string>("bookmark");

  // Motion Lab state
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);
  const [sheetKey, setSheetKey] = React.useState(0);
  const [dropletPressing, setDropletPressing] = React.useState(false);
  const [dropletDragging, setDropletDragging] = React.useState(false);
  const [labToggle, setLabToggle] = React.useState(true);
  const [labSlider, setLabSlider] = React.useState(72);

  const moveLabLens = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const halfX = Math.min(36, (124 / Math.max(1, r.width)) * 100);
    const halfY = Math.min(32, (66 / Math.max(1, r.height)) * 100);
    const x = Math.max(
      halfX,
      Math.min(100 - halfX, ((clientX - r.left) / Math.max(1, r.width)) * 100)
    );
    const y = Math.max(
      halfY,
      Math.min(100 - halfY, ((clientY - r.top) / Math.max(1, r.height)) * 100)
    );
    setLensPos({ x, y });
  };

  const replayRacetrack = React.useCallback(() => {
    setRaceActive(false);
    setRaceRunId((n) => n + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setRaceActive(true);
      });
    });
  }, []);

  const systemColors = [
    { name: "HIG Blue", token: "--apple-sys-blue", light: "#007aff / #0a84ff" },
    { name: "HIG Green", token: "--apple-green", light: "#34c759 / #30d158" },
    { name: "HIG Orange", token: "--apple-orange", light: "#ff9500 / #ff9f0a" },
    { name: "HIG Red", token: "--apple-red", light: "#ff3b30 / #ff453a" },
    { name: "HIG Indigo", token: "--apple-indigo", light: "#5856d6 / #5e5ce6" },
    { name: "HIG Purple", token: "--apple-purple", light: "#af52de / #bf5af2" },
    { name: "HIG Pink", token: "--apple-pink", light: "#ff2d55 / #ff375f" },
    { name: "HIG Teal", token: "--apple-teal", light: "#30b0c7 / #40c8e0" },
    { name: "HIG Cyan", token: "--apple-cyan", light: "#32ade6 / #64d2ff" },
    { name: "Web CTA Blue", token: "--apple-web-blue", light: "apple.com #0071e3" },
  ];

  const sfIcons = [
    { id: "home", label: isZh ? "主页" : "Home", role: "Tab Bar · Filled on active", icon: Home },
    {
      id: "compass",
      label: isZh ? "探索" : "Explore",
      role: "App Store · Solid Blue",
      icon: Compass,
    },
    {
      id: "bookmark",
      label: isZh ? "书签" : "Bookmarks",
      role: "Tab Bar · Outline→Fill",
      icon: Bookmark,
    },
    {
      id: "heart",
      label: isZh ? "喜爱" : "Favorites",
      role: "Media HUD · Tactile Fill",
      icon: Heart,
    },
    { id: "bell", label: isZh ? "通知" : "Alerts", role: "Sheet Header · Badge", icon: Bell },
    {
      id: "folder",
      label: isZh ? "文件夹" : "Folders",
      role: "Sidebar · Solid Blue",
      icon: Folder,
    },
    {
      id: "layers",
      label: isZh ? "材质层" : "Materials",
      role: "Inspector · Layer Stack",
      icon: Layers,
    },
    { id: "play", label: isZh ? "播放" : "Playback", role: "Clear HUD · Solid Fill", icon: Play },
    { id: "star", label: isZh ? "精选" : "Featured", role: "Rating · System Yellow", icon: Star },
    {
      id: "lock",
      label: isZh ? "隐私锁" : "Privacy",
      role: "Account Sheet · Security",
      icon: Lock,
    },
    { id: "shield", label: isZh ? "防护" : "Focus", role: "Control Tile · Indigo", icon: Shield },
    {
      id: "sliders",
      label: isZh ? "调节" : "Controls",
      role: "Toolbar · 1.75px",
      icon: SlidersHorizontal,
    },
  ];

  const squircles: {
    kind: AppleSquircleKind;
    zh: string;
    en: string;
    descZh: string;
    descEn: string;
  }[] = [
    {
      kind: "liquid-glass",
      zh: "液态材质",
      en: "Materials",
      descZh: "光学分层标徽",
      descEn: "Optical layer badge",
    },
    {
      kind: "spatial-audio",
      zh: "空间音频",
      en: "Spatial Audio",
      descZh: "无损媒体控制",
      descEn: "Lossless media tile",
    },
    {
      kind: "focus-shield",
      zh: "专注模式",
      en: "Focus Mode",
      descZh: "勿扰与过滤状态",
      descEn: "DND & filter state",
    },
    {
      kind: "optics-lens",
      zh: "光学取景",
      en: "Optics Lens",
      descZh: "色彩与折射校准",
      descEn: "Refraction calibration",
    },
    {
      kind: "folio-notes",
      zh: "备忘文档",
      en: "Folio Notes",
      descZh: "实心内容工作区",
      descEn: "Solid content notes",
    },
    {
      kind: "intelligence-ring",
      zh: "智能光环",
      en: "Intelligence",
      descZh: "棱彩外环规范",
      descEn: "Prismatic halo rim",
    },
  ];

  const motionTracks = [
    {
      id: "standard",
      name: isZh ? "Apple 官网标准减速" : "Apple.com Standard Ease",
      curveLabel: "cubic-bezier(0.28, 0.11, 0.32, 1)",
      durationMs: 150,
      easing: "cubic-bezier(0.28, 0.11, 0.32, 1)",
      accent: "var(--apple-ink)",
      note: isZh ? "apple.com OS 胶囊与按钮悬停" : "Live apple.com OS pills & hover",
    },
    {
      id: "store",
      name: isZh ? "App Store Web 利落位移" : "App Store Web Snap",
      curveLabel: "cubic-bezier(0.04, 0.04, 0.12, 0.96)",
      durationMs: 180,
      easing: "cubic-bezier(0.04, 0.04, 0.12, 0.96)",
      accent: "var(--apple-teal)",
      note: isZh ? "实测 apps.apple.com 卡片与列表位移" : "Measured apps.apple.com transform",
    },
    {
      id: "spring",
      name: isZh ? "SwiftUI 18 点液态弹簧" : "SwiftUI 18-Pt Liquid Spring",
      curveLabel: "linear(...) · ~5% settle",
      durationMs: 420,
      easing: "var(--apple-spring-fluid)",
      accent: "var(--apple-blue)",
      note: isZh ? "分段玻璃滑块与瞬变水滴回弹" : "Segmented pill & droplet snap (~5% settle)",
    },
    {
      id: "sheet",
      name: isZh ? "HIG 浮层面板入场" : "HIG Sheet Reveal",
      curveLabel: "cubic-bezier(0.23, 1, 0.32, 1)",
      durationMs: 520,
      easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      accent: "var(--apple-purple)",
      note: isZh ? "登录浮层与移动侧栏展开" : "Floating sign-in sheet & sidebar drawer",
    },
  ];

  const activeIconMeta = sfIcons.find((i) => i.id === selectedIconId) ?? sfIcons[2];
  const speedMultiplier = slowMo ? 3 : 1;

  return (
    <div
      style={{
        backgroundColor: "var(--apple-bg)",
        color: "var(--apple-ink)",
        fontFamily: "var(--apple-font-text)",
      }}
      className="min-h-full p-5 sm:p-10"
    >
      <div className="mx-auto max-w-4xl space-y-12">
        {/* ====================================================================
         * 1. Real Snell's Law Liquid Glass Optics Lab (Drag Over Grid & Type!)
         * ==================================================================== */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{
                  color: "var(--apple-ink-secondary)",
                  fontFamily: "var(--apple-font-mono)",
                }}
                className="text-[11px] uppercase tracking-wider"
              >
                {isZh
                  ? "01 · 斯涅尔定律物理液态玻璃（SVG feDisplacementMap + CSS 降级）"
                  : "01 · Real Snell's Law Liquid Glass (SVG Refraction + CSS Fallback)"}
              </span>
              <h2
                style={{ fontFamily: "var(--apple-font-display)", letterSpacing: "-0.02em" }}
                className="mt-0.5 text-2xl font-semibold sm:text-3xl"
              >
                {isZh ? "凸透镜边缘物理折射实验室" : "Convex Bezel Refraction Lab"}
              </h2>
              <p style={{ color: "var(--apple-ink-secondary)" }} className="mt-1 text-sm">
                {isZh
                  ? "拖动下方玻璃胶囊掠过网格与大字：Chromium 启用斯涅尔定律实时物理位移折射（含可选 RGB 色散），Safari/Firefox 自动降级为 Apple 官方多层 backdrop-filter。"
                  : "Drag the glass capsule across the grid and typography: Chromium runs procedural Snell's Law SVG displacement (+ optional RGB dispersion) with seamless CSS fallback on Safari/Firefox."}
              </p>
            </div>
            <LiquidGlassSegmentedControl
              value={glassTab}
              onChange={setGlassTab}
              options={[
                { value: "snell", label: isZh ? "Snell 真折射" : "Snell Lens" },
                { value: "regular", label: isZh ? "常规 CSS" : "Regular CSS" },
                { value: "scrim", label: isZh ? "通透 + 35%" : "Clear + 35%" },
              ]}
            />
          </div>

          <div
            ref={stageRef}
            onPointerMove={(e) => {
              if (draggingLens) moveLabLens(e.clientX, e.clientY);
            }}
            onPointerUp={() => setDraggingLens(false)}
            onPointerCancel={() => setDraggingLens(false)}
            onPointerLeave={() => setDraggingLens(false)}
            style={{
              background:
                "radial-gradient(circle at 18% 22%, #60a5fa 0%, transparent 45%), radial-gradient(circle at 82% 28%, #fbbf24 0%, transparent 44%), radial-gradient(circle at 52% 84%, #34d399 0%, transparent 50%), linear-gradient(135deg, #0f172a 0%, #1d4ed8 46%, #f59e0b 100%)",
            }}
            className="relative h-[280px] select-none overflow-hidden rounded-[26px] touch-none sm:h-[310px]"
          >
            {/* High-Contrast Optical Calibration Grid + Bold Typography so edge bending is unmistakable */}
            <div
              aria-hidden="true"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
              className="pointer-events-none absolute inset-0"
            />
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 text-white sm:p-8">
              <div className="flex items-center justify-between text-[11px] font-medium opacity-85">
                <span>SNELL–DESCARTES · n₁=1.0 → n₂=1.5</span>
                <span style={{ fontFamily: "var(--apple-font-mono)" }}>IOR 1.50</span>
              </div>
              <div
                style={{ fontFamily: "var(--apple-font-display)", letterSpacing: "-0.03em" }}
                className="text-4xl font-bold leading-none sm:text-6xl"
              >
                Liquid Glass
                <br />
                Optics 2026
              </div>
            </div>

            {/* Draggable Physics Lens */}
            <div
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setDraggingLens(true);
                moveLabLens(e.clientX, e.clientY);
              }}
              style={{
                left: `${lensPos.x}%`,
                top: `${lensPos.y}%`,
                transform: `translate(-50%, -50%) scale(${draggingLens ? 1.03 : 1})`,
                transition: draggingLens
                  ? "transform 160ms var(--apple-spring-fluid)"
                  : "left 340ms var(--apple-spring-fluid), top 340ms var(--apple-spring-fluid), transform 340ms var(--apple-spring-fluid)",
              }}
              className="absolute w-[236px] cursor-grab active:cursor-grabbing sm:w-[320px]"
            >
              <LiquidGlassSurface
                variant={glassTab === "regular" ? "regular" : "clear"}
                dimScrim={glassTab === "scrim"}
                refraction={glassTab === "snell" ? "snell" : "css"}
                refractionStrength={refractionStrength}
                chromaticAberration={chromaticOn}
                surfaceBlur={glassTab === "snell" ? 0.9 : undefined}
                bezelWidth={28}
                className="rounded-[24px] p-5"
              >
                <div
                  style={{
                    color: glassTab === "regular" ? "var(--apple-ink)" : "#ffffff",
                    textShadow: glassTab === "regular" ? "none" : "0 1px 4px rgba(0,0,0,0.45)",
                  }}
                  className="space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-wider opacity-85">
                    <span>
                      {glassTab === "snell"
                        ? "Snell's Law Lens"
                        : glassTab === "regular"
                          ? "Regular CSS Glass"
                          : "Clear + 35% Scrim"}
                    </span>
                    <span>{isZh ? "拖动" : "Drag"}</span>
                  </div>
                  <div
                    style={{ fontFamily: "var(--apple-font-display)" }}
                    className="text-base font-semibold sm:text-lg"
                  >
                    {isZh ? "边缘凸透镜折射" : "Curved Bezel Bending"}
                  </div>
                  <p className="text-xs leading-relaxed opacity-92">
                    {glassTab === "snell"
                      ? isZh
                        ? "留意胶囊边缘的网格线与文字弯折，中心区保持澄明锐利。"
                        : "Watch grid lines and letters bend smoothly along the convex rim while the center stays clear."
                      : glassTab === "regular"
                        ? isZh
                          ? "Safari/Firefox 与文本工具栏的 Apple 官方高可读降级层。"
                          : "Apple's cross-browser production fallback for text-heavy toolbars."
                        : isZh
                          ? "明亮照片上自动压暗 35%，确保白色前景对比度。"
                          : "Adds 35% dimming over daylight media for white control legibility."}
                  </p>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>

          {/* Live Snell Optics Sliders */}
          {glassTab === "snell" ? (
            <div
              style={{
                backgroundColor: "var(--apple-bg-tertiary)",
                borderColor: "var(--apple-border)",
              }}
              className="grid gap-4 rounded-[18px] border p-4 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: "var(--apple-ink-secondary)" }}>
                    {isZh ? "边缘折射位移强度 (scale)" : "Bezel Refraction Scale"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--apple-font-mono)" }}
                    className="font-medium tabular-nums"
                  >
                    {refractionStrength}px
                  </span>
                </div>
                <LiquidGlassSlider
                  value={refractionStrength}
                  onChange={setRefractionStrength}
                  min={4}
                  max={44}
                  ariaLabel="Refraction strength"
                />
              </div>
              <div className="flex items-center justify-between gap-3 sm:border-l sm:border-[var(--apple-border)] sm:pl-4">
                <span className="text-xs font-medium">
                  {isZh ? "RGB 边缘色散" : "RGB Dispersion"}
                </span>
                <LiquidGlassToggle
                  checked={chromaticOn}
                  onChange={setChromaticOn}
                  label="RGB Dispersion"
                />
              </div>
            </div>
          ) : null}
        </section>

        {/* ====================================================================
         * 2. Transient Droplet Controls + Real App Store Web Get Pills
         * ==================================================================== */}
        <section className="grid gap-6 md:grid-cols-2">
          <div
            style={{
              backgroundColor: "var(--apple-bg-tertiary)",
              borderColor: "var(--apple-border)",
            }}
            className="min-w-0 space-y-5 rounded-[22px] border p-5 sm:p-6"
          >
            <div>
              <div className="text-sm font-semibold">
                {isZh ? "02 · 瞬变液态玻璃控件" : "02 · Transient Liquid Glass Controls"}
              </div>
              <p style={{ color: "var(--apple-ink-secondary)" }} className="mt-0.5 text-xs">
                {isZh
                  ? "长按开关或拖动滑块，静止实心白钮会瞬间拉伸为透明折射液滴。"
                  : "Press and hold the toggle or drag the slider to watch thumbs stretch into translucent lensing droplets."}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">
                {isZh ? "空间折射" : "Spatial Refraction"}
              </span>
              <LiquidGlassToggle
                checked={toggleA}
                onChange={setToggleA}
                label="Spatial Refraction"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">
                {isZh ? "自适应压暗遮罩" : "Adaptive Dimming Scrim"}
              </span>
              <LiquidGlassToggle checked={toggleB} onChange={setToggleB} label="Adaptive Scrim" />
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: "var(--apple-ink-secondary)" }}>
                  {isZh ? "屏幕亮度" : "Display Brightness"}
                </span>
                <span
                  style={{ fontFamily: "var(--apple-font-mono)" }}
                  className="font-medium tabular-nums"
                >
                  {sliderVal}%
                </span>
              </div>
              <LiquidGlassSlider value={sliderVal} onChange={setSliderVal} ariaLabel="Brightness" />
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--apple-bg-tertiary)",
              borderColor: "var(--apple-border)",
            }}
            className="flex min-w-0 flex-col justify-between space-y-5 rounded-[22px] border p-5 sm:p-6"
          >
            <div>
              <div className="text-sm font-semibold">
                {isZh ? "三栖按钮语法（官网 / App Store / 玻璃）" : "Tri-Register Apple Buttons"}
              </div>
              <p style={{ color: "var(--apple-ink-secondary)" }} className="mt-0.5 text-xs">
                {isZh
                  ? "官网用扁平 #0071e3 胶囊；App Store 榜单用低调淡蓝灰「查看」胶囊；大图上用磨砂透光胶囊。"
                  : "Flat #0071e3 web pills on apple.com; quiet tinted Get pills on apps.apple.com shelves; translucent glass pills over art."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <ApplePillButton variant="web-blue" loading={loadingDemo}>
                {loadingDemo
                  ? isZh
                    ? "同步中..."
                    : "Syncing..."
                  : isZh
                    ? "apple.com 胶囊"
                    : "apple.com CTA"}
              </ApplePillButton>
              <ApplePillButton variant="blue" onClick={() => setLoadingDemo((v) => !v)}>
                {loadingDemo
                  ? isZh
                    ? "结束加载态"
                    : "Reset Loading"
                  : isZh
                    ? "HIG 加载态"
                    : "Preview Loading"}
              </ApplePillButton>
              <AppleGetButton variant="tinted" onClick={() => setGotDemo((v) => !v)}>
                {gotDemo ? (isZh ? "打开" : "Open") : isZh ? "查看" : "Get"}
              </AppleGetButton>
              <ApplePillButton variant="glass">{isZh ? "玻璃操作" : "Glass"}</ApplePillButton>
            </div>

            {loadingDemo ? (
              <div
                style={{
                  backgroundColor: "var(--apple-grouped-card)",
                  borderColor: "var(--apple-border)",
                }}
                className="space-y-2 rounded-[14px] border p-3"
              >
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--apple-ink-secondary)]">
                  <AppleSpinner size="xs" />
                  <span>{isZh ? "正在刷新设备同步列表" : "Refreshing synced devices"}</span>
                </div>
                <AppleSkeleton className="h-3.5 w-3/4" />
                <AppleSkeleton className="h-3.5 w-1/2" />
              </div>
            ) : (
              <AppleTextField
                id="apple-prim-error-field"
                label={
                  isZh
                    ? "表单校验边界态（输入有效邮箱清除报错）"
                    : "Field Validation Boundary State"
                }
                value={demoField}
                onChange={(e) => setDemoField(e.target.value)}
                error={
                  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(demoField.trim())
                    ? undefined
                    : isZh
                      ? "请输入有效的电子邮箱地址（--apple-red #ff3b30 / #ff453a）。"
                      : "Enter a valid email address (--apple-red #ff3b30 / #ff453a)."
                }
              />
            )}

            <div
              style={{
                backgroundColor: "var(--apple-bg)",
                borderColor: "var(--apple-border)",
              }}
              className="rounded-[22px] border p-[10px]"
            >
              <div
                style={{ backgroundColor: "var(--apple-bg-tertiary)" }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] px-4 py-3 text-xs"
              >
                <span className="font-medium">{isZh ? "同心嵌套法则" : "Concentric Formula"}</span>
                <span style={{ fontFamily: "var(--apple-font-mono)", color: "var(--apple-link)" }}>
                  R_out (22) = R_in (12) + Pad (10)
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 3. 10-Hue HIG Adaptive System Palette + Real App Store Surface Ladder
         * ==================================================================== */}
        <section style={{ borderColor: "var(--apple-border)" }} className="space-y-4 border-t pt-9">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              style={{ color: "var(--apple-ink-secondary)", fontFamily: "var(--apple-font-mono)" }}
              className="text-[11px] uppercase tracking-wider"
            >
              {isZh ? "03 · 10 色 HIG 自适应系统色板" : "03 · 10-Hue HIG Adaptive System Palette"}
            </span>
            <span className="text-xs text-[var(--apple-ink-secondary)]">
              {isZh
                ? "亮/暗模式自动校准饱和度与对比"
                : "Auto-calibrated vibrancy across Light & Dark"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {systemColors.map((c) => (
              <div
                key={c.name}
                style={{
                  backgroundColor: "var(--apple-bg-tertiary)",
                  borderColor: "var(--apple-border)",
                }}
                className="flex items-center gap-2.5 rounded-[14px] border p-2.5"
              >
                <span
                  style={{ backgroundColor: `var(${c.token})` }}
                  className="h-7 w-7 shrink-0 rounded-full shadow-xs"
                />
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold">{c.name}</div>
                  <div
                    style={{
                      fontFamily: "var(--apple-font-mono)",
                      color: "var(--apple-ink-secondary)",
                    }}
                    className="truncate text-[10px]"
                  >
                    {c.light}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ====================================================================
         * 4. SF Symbols Iconography Spec & Concentric Squircle Glyphs
         * ==================================================================== */}
        <section style={{ borderColor: "var(--apple-border)" }} className="space-y-6 border-t pt-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <span
                style={{
                  color: "var(--apple-ink-secondary)",
                  fontFamily: "var(--apple-font-mono)",
                }}
                className="text-[11px] uppercase tracking-wider"
              >
                {isZh
                  ? "04 · SF Symbols 图标语义（Outline → Filled）与同心角徽标"
                  : "04 · SF Symbols Semantics (Outline → Filled) & Squircle Glyphs"}
              </span>
              <h3
                style={{ fontFamily: "var(--apple-font-display)" }}
                className="text-xl font-semibold tracking-tight"
              >
                {isZh
                  ? "1.75px 线宽匹配 + 选中实心切换"
                  : "Weight-Matched 1.75px Outlines + Active Solid Fill"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <LiquidGlassSegmentedControl
                value={iconState}
                onChange={setIconState}
                options={[
                  { value: "outline", label: isZh ? "静息描边" : "Rest Outline" },
                  { value: "filled", label: isZh ? "激活实心" : "Active Filled" },
                ]}
              />
              <LiquidGlassSegmentedControl
                value={strokeMode}
                onChange={setStrokeMode}
                options={[
                  { value: "sf", label: "SF 1.75px" },
                  { value: "default", label: isZh ? "默认 2.0px" : "Default 2.0px" },
                ]}
              />
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
            <div
              style={{
                backgroundColor: "var(--apple-bg-tertiary)",
                borderColor: "var(--apple-border)",
              }}
              className="space-y-2.5 rounded-[18px] border p-4"
            >
              <div className="text-xs font-semibold">
                {isZh ? "SF 光学尺寸阶梯" : "SF Optical Size Ladder"}
              </div>
              {(
                [
                  { key: "xs", px: "14px", sw: 1.9, desc: isZh ? "顶栏 / 徽章" : "Global Nav" },
                  { key: "sm", px: "16px", sw: 1.75, desc: isZh ? "工具栏胶囊" : "Toolbar Pill" },
                  {
                    key: "md",
                    px: "18px",
                    sw: 1.75,
                    desc: isZh ? "侧栏 / Dock" : "Sidebar / Dock",
                  },
                  { key: "lg", px: "22px", sw: 1.6, desc: isZh ? "控制中心磁贴" : "Control Tile" },
                ] as const
              ).map((step) => {
                const appliedStroke = strokeMode === "sf" ? step.sw : 2.0;
                return (
                  <div
                    key={step.key}
                    style={{
                      backgroundColor: "var(--apple-grouped-card)",
                      borderColor: "var(--apple-border)",
                    }}
                    className="flex items-center justify-between rounded-[12px] border px-3 py-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        style={{
                          backgroundColor: "var(--apple-bg-tertiary)",
                          color: iconState === "filled" ? "var(--apple-blue)" : "var(--apple-ink)",
                        }}
                        className="flex h-7 w-7 items-center justify-center rounded-[8px]"
                      >
                        <AppleIcon
                          icon={activeIconMeta.icon}
                          size={step.key}
                          filled={iconState === "filled"}
                          strokeWidth={appliedStroke}
                        />
                      </span>
                      <div>
                        <div className="text-xs font-semibold">
                          {step.key.toUpperCase()} · {step.px}
                        </div>
                        <div
                          style={{ color: "var(--apple-ink-secondary)" }}
                          className="text-[11px]"
                        >
                          {step.desc}
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--apple-font-mono)",
                        color: "var(--apple-ink-secondary)",
                      }}
                      className="text-[11px]"
                    >
                      {appliedStroke}px
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: "var(--apple-bg-tertiary)",
                borderColor: "var(--apple-border)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-[18px] border p-4"
            >
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {sfIcons.map((item) => {
                  const selected = item.id === selectedIconId;
                  const showFilled = selected || iconState === "filled";
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIconId(item.id)}
                      style={{
                        backgroundColor: selected ? "var(--apple-grouped-card)" : "transparent",
                        borderColor: selected ? "var(--apple-blue)" : "var(--apple-border)",
                        color: showFilled ? "var(--apple-blue)" : "var(--apple-ink-secondary)",
                      }}
                      className="apple-pill-motion flex flex-col items-center gap-1.5 rounded-[12px] border px-2 py-2.5 text-center"
                    >
                      <AppleIcon
                        icon={item.icon}
                        size="md"
                        filled={showFilled}
                        strokeWidth={strokeMode === "sf" ? undefined : 2.0}
                      />
                      <span
                        style={{
                          color: selected ? "var(--apple-ink)" : "var(--apple-ink-secondary)",
                        }}
                        className="truncate text-[11px] font-medium"
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--apple-grouped-card)",
                  borderColor: "var(--apple-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border px-3.5 py-2 text-xs"
              >
                <div className="flex items-center gap-2">
                  <AppleIcon
                    icon={activeIconMeta.icon}
                    size="sm"
                    filled={iconState === "filled"}
                    className="text-[var(--apple-blue)]"
                  />
                  <span className="font-semibold">{activeIconMeta.label}</span>
                  <span style={{ color: "var(--apple-ink-secondary)" }}>
                    · {activeIconMeta.role}
                  </span>
                </div>
                <span
                  style={{ fontFamily: "var(--apple-font-mono)", color: "var(--apple-link)" }}
                  className="text-[11px]"
                >
                  {iconState === "filled" ? 'fill="currentColor"' : 'fill="none"'} ·{" "}
                  {strokeMode === "sf" ? "1.75px" : "2.0px"}
                </span>
              </div>
            </div>
          </div>

          {/* 6 Clean-Room Concentric Squircle OS Glyphs */}
          <div className="space-y-3">
            <div className="text-xs font-semibold">
              {isZh
                ? "洁净室同心圆角 App / OS 徽标（连续超椭圆比例 + 光学系统渐变，零版权图标）"
                : "Clean-Room Concentric Squircle Glyphs (Zero Proprietary App Icons)"}
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {squircles.map((s) => (
                <div
                  key={s.kind}
                  style={{
                    backgroundColor: "var(--apple-bg-tertiary)",
                    borderColor: "var(--apple-border)",
                  }}
                  className="flex flex-col items-center gap-2.5 rounded-[16px] border p-3.5 text-center"
                >
                  <AppleSquircleGlyph kind={s.kind} className="h-12 w-12" />
                  <div className="space-y-0.5">
                    <div className="text-xs font-semibold">{isZh ? s.zh : s.en}</div>
                    <div
                      style={{ color: "var(--apple-ink-secondary)" }}
                      className="text-[10.5px] leading-tight"
                    >
                      {isZh ? s.descZh : s.descEn}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 5. Apple Web + App Store + SwiftUI Motion Lab
         * ==================================================================== */}
        <section style={{ borderColor: "var(--apple-border)" }} className="space-y-6 border-t pt-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <span
                style={{
                  color: "var(--apple-ink-secondary)",
                  fontFamily: "var(--apple-font-mono)",
                }}
                className="text-[11px] uppercase tracking-wider"
              >
                {isZh
                  ? "05 · 流体弹簧与官方曲线实验室（apple.com + apps.apple.com + SwiftUI）"
                  : "05 · Apple Web, App Store & SwiftUI Fluid Motion Lab"}
              </span>
              <h3
                style={{ fontFamily: "var(--apple-font-display)" }}
                className="text-xl font-semibold tracking-tight"
              >
                {isZh
                  ? "官网柔缓减速 × App Store 利落触发 × 18 点液态弹簧"
                  : "Apple.com Ease × App Store Snap × 18-Pt Liquid Spring"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <LiquidGlassSegmentedControl
                value={slowMo ? "3x" : "1x"}
                onChange={(v) => setSlowMo(v === "3x")}
                options={[
                  { value: "1x", label: isZh ? "1× 实速" : "1× Real" },
                  { value: "3x", label: isZh ? "3× 慢放" : "3× Slow-Mo" },
                ]}
              />
              <ApplePillButton variant="outline-blue" size="sm" onClick={replayRacetrack}>
                <AppleIcon icon={Play} size="xs" filled />
                <span>{isZh ? "重播赛道" : "Replay"}</span>
              </ApplePillButton>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--apple-bg-tertiary)",
              borderColor: "var(--apple-border)",
            }}
            className="space-y-4 rounded-[20px] border p-5"
          >
            {motionTracks.map((track) => {
              const effMs = track.durationMs * speedMultiplier;
              return (
                <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{track.name}</span>
                      <span
                        style={{ color: "var(--apple-ink-secondary)" }}
                        className="hidden sm:inline"
                      >
                        · {track.note}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--apple-font-mono)",
                        color: "var(--apple-ink-secondary)",
                      }}
                      className="text-[11px]"
                    >
                      {effMs}ms · {track.curveLabel}
                    </span>
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--apple-grouped-card)",
                      borderColor: "var(--apple-border)",
                    }}
                    className="h-8 rounded-full border px-2 py-1.5"
                  >
                    <div
                      style={{ containerType: "inline-size" }}
                      className="relative flex h-full w-full items-center"
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          left: "88%",
                          backgroundColor: "var(--apple-border-strong)",
                        }}
                        className="pointer-events-none absolute top-0 bottom-0 w-px -translate-x-px"
                      />
                      <span
                        style={{
                          backgroundColor: track.accent,
                          transform: raceActive
                            ? "translateX(calc(88cqi - 16px))"
                            : "translateX(0px)",
                          transition: raceActive ? `transform ${effMs}ms ${track.easing}` : "none",
                        }}
                        className="block h-4 w-4 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2 Interactive Micro-Motion Sandboxes */}
          <div className="grid gap-5 md:grid-cols-2">
            <div
              style={{
                backgroundColor: "var(--apple-bg-tertiary)",
                borderColor: "var(--apple-border)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-[20px] border p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold">
                    {isZh ? "HIG 浮层面板入场 (520ms)" : "HIG Sheet Reveal (520ms)"}
                  </div>
                  <div style={{ color: "var(--apple-ink-secondary)" }} className="text-[11px]">
                    {isZh ? "12px 上浮 + 0.975→1 光学落位" : "12px float + scale 0.975→1"}
                  </div>
                </div>
                <ApplePillButton
                  variant="glass"
                  size="sm"
                  onClick={() => setSheetKey((k) => k + 1)}
                >
                  <AppleIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重播" : "Replay"}</span>
                </ApplePillButton>
              </div>

              <div
                style={{
                  background:
                    "radial-gradient(circle at 20% 25%, rgba(0,113,227,0.22), transparent 55%), radial-gradient(circle at 80% 75%, rgba(175,82,222,0.22), transparent 55%), var(--apple-grouped-card)",
                  borderColor: "var(--apple-border)",
                }}
                className="flex min-h-[144px] items-center justify-center rounded-[14px] border p-4"
              >
                <LiquidGlassSurface
                  key={sheetKey}
                  variant="regular"
                  style={{ animationDuration: `${520 * speedMultiplier}ms` }}
                  className="apple-sheet-enter flex w-full max-w-xs items-center gap-3 rounded-[18px] p-3.5"
                >
                  <AppleSquircleGlyph kind="intelligence-ring" className="h-10 w-10" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold">
                      {isZh ? "空间音频已连接" : "Spatial Audio Connected"}
                    </div>
                    <div
                      style={{ color: "var(--apple-ink-secondary)" }}
                      className="truncate text-[11px]"
                    >
                      {isZh ? "自适应头部追踪 · 无损" : "Adaptive Head Tracking · Lossless"}
                    </div>
                  </div>
                </LiquidGlassSurface>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--apple-bg-tertiary)",
                borderColor: "var(--apple-border)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-[20px] border p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold">
                    {isZh ? "瞬变液滴按压态监测" : "Transient Droplet State Inspector"}
                  </div>
                  <div style={{ color: "var(--apple-ink-secondary)" }} className="text-[11px]">
                    {isZh
                      ? "按住开关或拖动滑块触发折射拉伸"
                      : "Hold toggle or drag slider to inspect"}
                  </div>
                </div>
                <span
                  style={{
                    backgroundColor:
                      dropletPressing || dropletDragging
                        ? "color-mix(in srgb, var(--apple-blue) 16%, transparent)"
                        : "var(--apple-grouped-card)",
                    color:
                      dropletPressing || dropletDragging
                        ? "var(--apple-blue)"
                        : "var(--apple-ink-secondary)",
                    fontFamily: "var(--apple-font-mono)",
                  }}
                  className="rounded-full px-2.5 py-0.5 text-[10.5px] font-medium"
                >
                  {dropletDragging
                    ? "Lensing 1.34×"
                    : dropletPressing
                      ? "Droplet 1.24×"
                      : isZh
                        ? "实心静息 1.0×"
                        : "Solid Rest 1.0×"}
                </span>
              </div>

              <div
                style={{
                  backgroundColor: "var(--apple-grouped-card)",
                  borderColor: "var(--apple-border)",
                }}
                className="min-h-[144px] space-y-4 rounded-[14px] border p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium">
                    {isZh ? "长按触发液态折射钮" : "Hold for Lensing Thumb"}
                  </span>
                  <LiquidGlassToggle
                    checked={labToggle}
                    onChange={setLabToggle}
                    onPressChange={setDropletPressing}
                    label="Droplet lab toggle"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span style={{ color: "var(--apple-ink-secondary)" }}>
                      {isZh ? "拖动触发胶囊折射" : "Drag for Capsule Stretch"}
                    </span>
                    <span style={{ fontFamily: "var(--apple-font-mono)" }}>{labSlider}%</span>
                  </div>
                  <LiquidGlassSlider
                    value={labSlider}
                    onChange={setLabSlider}
                    onDragChange={setDropletDragging}
                    ariaLabel="Droplet lab slider"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ApplePrimitivesDemo;
