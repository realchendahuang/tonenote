import { MotionConfig } from "motion/react";
import * as React from "react";

export const TONE_EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const TONE_SPRING_SNAPPY = {
  type: "spring",
  stiffness: 520,
  damping: 38,
  mass: 0.9,
} as const;

export const TONE_SPRING_GENTLE = {
  type: "spring",
  stiffness: 360,
  damping: 32,
  mass: 1,
} as const;

export function ToneMotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Zero-rerender pointer specular glint handler for Liquid Glass controls.
 */
export function useToneGlassGlint(enabled = true) {
  const onPointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled || e.pointerType !== "mouse") return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
      const y = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
      el.style.setProperty("--tone-glint-x", `${x}%`);
      el.style.setProperty("--tone-glint-y", `${y}%`);
      el.style.setProperty("--tone-glint-o", "1");
    },
    [enabled]
  );

  const onPointerLeave = React.useCallback((e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--tone-glint-o", "0");
  }, []);

  return { onPointerMove, onPointerLeave };
}

/* Zero-dependency Snell's Law convex bezel displacement map (Chromium native backdrop refraction) */
const CHROME_SNELL_CACHE = new Map<string, string>();
let CHROME_SNELL_LUT: Float32Array | null = null;

function getChromeSnellLut(): Float32Array {
  if (CHROME_SNELL_LUT) return CHROME_SNELL_LUT;
  const n = 64;
  const lut = new Float32Array(n);
  let maxM = 1e-4;
  for (let i = 0; i < n; i++) {
    const inv = 1 - (i + 0.5) / n;
    const base = Math.max(1e-4, 1 - inv ** 4);
    const t1 = Math.atan(Math.min(12, inv ** 3 / base ** 0.75));
    const t2 = Math.asin(Math.max(-0.999, Math.min(0.999, Math.sin(t1) / 1.52)));
    lut[i] = Math.tan(t1 - t2);
    if (Math.abs(lut[i]) > maxM) maxM = Math.abs(lut[i]);
  }
  for (let i = 0; i < n; i++) lut[i] /= maxM;
  CHROME_SNELL_LUT = lut;
  return lut;
}

function canUseChromeSvgBackdrop(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-transparency: reduce)").matches) return false;
  const ua = navigator.userAgent;
  return /Chrome|Edg/.test(ua) && !/Firefox|CriOS|FxiOS|EdgiOS|iPhone|iPad|iPod/i.test(ua);
}

function buildChromeSnellMap(w: number, h: number, r: number, bezel: number): string | null {
  if (typeof document === "undefined" || w < 18 || h < 18) return null;
  const s = Math.min(1, 160 / Math.max(w, h));
  const cw = Math.max(20, Math.round(w * s));
  const ch = Math.max(20, Math.round(h * s));
  const cr = Math.min(cw / 2, ch / 2, Math.max(2, r * s));
  const cb = Math.max(3, Math.min(cw / 2, ch / 2, bezel * s));
  const key = `${cw}x${ch}:${Math.round(cr)}:${Math.round(cb)}`;
  const hit = CHROME_SNELL_CACHE.get(key);
  if (hit) return hit;

  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const lut = getChromeSnellLut();
  const img = ctx.createImageData(cw, ch);
  const d = img.data;
  const hx = cw / 2;
  const hy = ch / 2;
  const ix = hx - cr;
  const iy = hy - cr;

  for (let y = 0; y < ch; y++) {
    const py = y + 0.5 - hy;
    const qy = Math.abs(py) - iy;
    for (let x = 0; x < cw; x++) {
      const px = x + 0.5 - hx;
      const qx = Math.abs(px) - ix;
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
      let rv = 128;
      let gv = 128;
      if (distIn > 0 && distIn < cb) {
        const mag = lut[Math.min(lut.length - 1, Math.floor((distIn / cb) * lut.length))];
        rv = Math.max(0, Math.min(255, Math.round(128 - nx * mag * 127)));
        gv = Math.max(0, Math.min(255, Math.round(128 - ny * mag * 127)));
      }
      const o = (y * cw + x) * 4;
      d[o] = rv;
      d[o + 1] = gv;
      d[o + 2] = 128;
      d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL("image/png");
  if (CHROME_SNELL_CACHE.size > 40) {
    const first = CHROME_SNELL_CACHE.keys().next().value;
    if (first) CHROME_SNELL_CACHE.delete(first);
  }
  CHROME_SNELL_CACHE.set(key, url);
  return url;
}

export function useToneLiquidRefraction(
  ref: React.RefObject<HTMLElement | null>,
  options: {
    enabled?: boolean;
    variant?: "regular" | "clear" | "elevated";
    bezelWidth?: number;
  } = {}
) {
  const { enabled = true, variant = "regular", bezelWidth = 26 } = options;
  const filterId = `tn-ch-lg-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [box, setBox] = React.useState({ w: 0, h: 0, r: 20 });
  const [dispUrl, setDispUrl] = React.useState<string | null>(null);
  const [supported, setSupported] = React.useState(canUseChromeSvgBackdrop);

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia("(prefers-reduced-transparency: reduce)");
    const sync = () => setSupported(canUseChromeSvgBackdrop());
    sync();
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", sync);
      return () => mql.removeEventListener("change", sync);
    }
    mql.addListener(sync);
    return () => mql.removeListener(sync);
  }, []);

  React.useEffect(() => {
    if (!enabled || !supported) {
      setDispUrl(null);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      const pr = parseFloat(window.getComputedStyle(el).borderTopLeftRadius) || 20;
      const r = Math.min(w / 2, h / 2, Math.round(pr));
      setBox((p) => (p.w === w && p.h === h && p.r === r ? p : { w, h, r }));
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [enabled, supported, ref]);

  React.useEffect(() => {
    if (!enabled || !supported || box.w < 18 || box.h < 18) {
      setDispUrl(null);
      return;
    }
    setDispUrl(buildChromeSnellMap(box.w, box.h, box.r, bezelWidth));
  }, [enabled, supported, box.w, box.h, box.r, bezelWidth]);

  const active = Boolean(enabled && supported && dispUrl && box.w > 0);
  const spec =
    variant === "clear"
      ? { scale: 26, blur: 1.2, dispersion: 3.0, sat: "1.85" }
      : variant === "elevated"
        ? { scale: 14, blur: 5.5, dispersion: 0.6, sat: "1.65" }
        : { scale: 20, blur: 3.5, dispersion: 1.8, sat: "1.8" };
  const rScale = Math.max(0, Number((spec.scale - spec.dispersion).toFixed(2)));
  const bScale = Number((spec.scale + spec.dispersion).toFixed(2));

  const backdropStyle: React.CSSProperties | undefined = active
    ? { backdropFilter: `url(#${filterId})`, WebkitBackdropFilter: `url(#${filterId})` }
    : undefined;

  const filterNode =
    active && dispUrl ? (
      <svg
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
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={rScale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="dR"
            />
            <feColorMatrix
              in="dR"
              type="matrix"
              values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
              result="cR"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={spec.scale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="dG"
            />
            <feColorMatrix
              in="dG"
              type="matrix"
              values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"
              result="cG"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={bScale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="dB"
            />
            <feColorMatrix
              in="dB"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"
              result="cB"
            />
            <feBlend in="cR" in2="cG" mode="screen" result="cRG" />
            <feBlend in="cRG" in2="cB" mode="screen" result="disp" />
            <feColorMatrix in="disp" type="saturate" values={spec.sat} result="sat" />
            <feGaussianBlur in="sat" stdDeviation={spec.blur} edgeMode="duplicate" />
          </filter>
        </defs>
      </svg>
    ) : null;

  return { backdropStyle, filterNode, active };
}

export interface ToneScrollHeaderProps extends React.HTMLAttributes<HTMLElement> {
  threshold?: number;
  sticky?: boolean;
  children: React.ReactNode;
}

/**
 * Scroll-aware header: flush and borderless against the canvas at rest,
 * smoothly floating into Apple Liquid Glass once scrolled past `threshold`.
 */
export function ToneScrollHeader({
  threshold = 8,
  sticky = true,
  className = "",
  children,
  ...rest
}: ToneScrollHeaderProps) {
  const headerRef = React.useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const computeScrolled = (): boolean => {
      if (typeof window !== "undefined" && window.scrollY > threshold) return true;
      let el = headerRef.current?.parentElement ?? null;
      while (el && el !== document.documentElement) {
        if (el.scrollTop > threshold) return true;
        el = el.parentElement;
      }
      return false;
    };

    const sync = () => {
      const next = computeScrolled();
      setScrolled((prev) => (prev === next ? prev : next));
    };

    sync();

    const onCaptureScroll = (e: Event) => {
      const target = e.target;
      if (
        target === document ||
        target === document.documentElement ||
        target === document.body ||
        target === window ||
        (target instanceof HTMLElement &&
          headerRef.current !== null &&
          target.contains(headerRef.current))
      ) {
        sync();
      }
    };

    window.addEventListener("scroll", sync, { passive: true });
    document.addEventListener("scroll", onCaptureScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      document.removeEventListener("scroll", onCaptureScroll, { capture: true });
    };
  }, [threshold]);

  return (
    <header
      ref={headerRef}
      data-scrolled={scrolled ? "true" : "false"}
      data-tone-glass-surface={scrolled ? "true" : undefined}
      className={["tone-scroll-header z-40 w-full", sticky ? "sticky top-0" : "", className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </header>
  );
}

export type ToneStatusDotTone = "success" | "warning" | "danger" | "info" | "neutral";

const DOT_TONE_VAR: Record<ToneStatusDotTone, string> = {
  success: "var(--tone-success)",
  warning: "var(--tone-warning)",
  danger: "var(--tone-danger)",
  info: "var(--tone-info)",
  neutral: "var(--tone-ink-muted)",
};

export function ToneStatusPill({
  tone = "neutral",
  title,
  className = "",
  children,
}: {
  tone?: ToneStatusDotTone;
  title?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      title={title}
      className={[
        "tone-tabular inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: DOT_TONE_VAR[tone] }}
        className="h-1.5 w-1.5 shrink-0 rounded-full"
      />
      <span>{children}</span>
    </span>
  );
}

/**
 * Minimalist vector empty-search illustration consuming pure --tone-* semantic tokens.
 */
export function ToneEmptySearchIllustration({ className = "" }: { className?: string }) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg
      viewBox="0 0 80 56"
      fill="none"
      aria-hidden="true"
      className={["h-14 w-20 shrink-0", className].filter(Boolean).join(" ")}
    >
      <defs>
        <radialGradient id={`tn-empty-${uid}`} cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="var(--tone-accent)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--tone-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="36" cy="26" r="18" fill={`url(#tn-empty-${uid})`} />
      <rect
        x="10"
        y="10"
        width="46"
        height="32"
        rx="8"
        fill="var(--tone-bg-surface)"
        stroke="var(--tone-border)"
      />
      <line
        x1="18"
        y1="20"
        x2="36"
        y2="20"
        stroke="var(--tone-border-strong)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="18"
        y1="28"
        x2="30"
        y2="28"
        stroke="var(--tone-border)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="47"
        cy="29"
        r="10.5"
        fill="var(--tone-bg-surface)"
        stroke="var(--tone-ink-muted)"
        strokeWidth="1.5"
      />
      <circle cx="47" cy="29" r="6" fill="var(--tone-accent-soft)" />
      <line
        x1="54.8"
        y1="36.8"
        x2="63"
        y2="45"
        stroke="var(--tone-ink)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
