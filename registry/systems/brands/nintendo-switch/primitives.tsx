import {
  AlertTriangle,
  BatteryMedium,
  CheckCircle2,
  Gamepad2,
  Image as ImageIcon,
  Info,
  Newspaper,
  Power,
  Settings,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Wifi,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Kibō Pocket OS twin-rail dock emblem
 * (Left Aqua + Right Crimson flanking a matte screen bezel; zero Nintendo trademarks).
 */
export function KiboDockMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect x="2" y="5" width="6.5" height="22" rx="3.25" fill="var(--nsw-brand-aqua)" />
      <rect x="23.5" y="5" width="6.5" height="22" rx="3.25" fill="var(--nsw-brand-crimson)" />
      <rect
        x="10.2"
        y="6.2"
        width="11.6"
        height="19.6"
        rx="2.5"
        fill="var(--nsw-surface)"
        stroke="var(--nsw-border-strong)"
        strokeWidth="1.4"
      />
      <circle cx="5.25" cy="11.5" r="1.4" fill="var(--nsw-ink-on-aqua)" />
      <circle cx="26.75" cy="20.5" r="1.4" fill="var(--nsw-ink-on-primary)" />
    </svg>
  );
}

export type NswIconSize = "xs" | "sm" | "md" | "lg";

const NSW_ICON_SPECS: Record<NswIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.1 },
  sm: { px: 16, stroke: 2 },
  md: { px: 20, stroke: 2 },
  lg: { px: 24, stroke: 1.85 },
};

export function NswIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NswIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = NSW_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function NswSpinner({ size = 15, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`nsw-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function NswSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--nsw-radius-md)" }}
      className={`nsw-skeleton ${className}`}
    />
  );
}

export type NswTone = "neutral" | "crimson" | "aqua" | "success" | "warning" | "danger";

export interface NswButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "crimson" | "aqua" | "surface" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
}

export function NswButton({
  variant = "crimson",
  size = "md",
  loading = false,
  fullWidth = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: NswButtonProps) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = Boolean(disabled || loading);

  const heightVar =
    size === "sm"
      ? "var(--nsw-control-h-sm)"
      : size === "lg"
        ? "var(--nsw-control-h-lg)"
        : "var(--nsw-control-h)";

  const paddingClass =
    size === "sm" ? "px-3 text-[12px]" : size === "lg" ? "px-5 text-[14px]" : "px-4 text-[13px]";

  const palette = (() => {
    switch (variant) {
      case "aqua":
        return {
          bg: hovered && !isDisabled ? "var(--nsw-aqua-hover)" : "var(--nsw-aqua)",
          color: "var(--nsw-ink-on-aqua)",
          border: "1px solid transparent",
        };
      case "surface":
        return {
          bg: hovered && !isDisabled ? "var(--nsw-surface-hover)" : "var(--nsw-surface)",
          color: "var(--nsw-ink)",
          border: "1px solid var(--nsw-border)",
        };
      case "ghost":
        return {
          bg: hovered && !isDisabled ? "var(--nsw-surface-hover)" : "transparent",
          color: "var(--nsw-ink)",
          border: "1px solid transparent",
        };
      case "danger":
        return {
          bg: hovered && !isDisabled ? "var(--nsw-danger-hover)" : "var(--nsw-danger)",
          color: "var(--nsw-ink-on-danger)",
          border: "1px solid transparent",
        };
      case "crimson":
      default:
        return {
          bg: hovered && !isDisabled ? "var(--nsw-primary-hover)" : "var(--nsw-primary)",
          color: "var(--nsw-ink-on-primary)",
          border: "1px solid transparent",
        };
    }
  })();

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: heightVar,
        backgroundColor: palette.bg,
        color: palette.color,
        border: palette.border,
        borderRadius: "var(--nsw-radius-md)",
        fontFamily: "var(--nsw-font-sans)",
        ...style,
      }}
      className={`nsw-btn-motion nsw-focus-ring inline-flex shrink-0 items-center justify-center gap-2 font-bold whitespace-nowrap ${paddingClass} ${
        fullWidth ? "w-full" : ""
      } ${isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer active:scale-[0.98]"} ${className}`}
      {...props}
    >
      {loading && <NswSpinner size={size === "sm" ? 13 : 15} />}
      {children}
    </button>
  );
}

export function NswBadge({
  tone = "neutral",
  mono = false,
  className = "",
  children,
}: {
  tone?: NswTone;
  mono?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<NswTone, { bg: string; color: string }> = {
    neutral: {
      bg: "var(--nsw-surface-elevated)",
      color: "var(--nsw-ink-secondary)",
    },
    crimson: {
      bg: "var(--nsw-primary-soft)",
      color: "var(--nsw-primary-ink)",
    },
    aqua: {
      bg: "var(--nsw-aqua-soft)",
      color: "var(--nsw-aqua-ink)",
    },
    success: {
      bg: "var(--nsw-success-soft)",
      color: "var(--nsw-success-ink)",
    },
    warning: {
      bg: "var(--nsw-warning-soft)",
      color: "var(--nsw-warning-ink)",
    },
    danger: {
      bg: "var(--nsw-danger-soft)",
      color: "var(--nsw-danger-ink)",
    },
  };

  const t = styles[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        borderRadius: "var(--nsw-radius-pill)",
        fontFamily: mono ? "var(--nsw-font-mono)" : "var(--nsw-font-sans)",
      }}
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function NswCard({
  title,
  subtitle,
  action,
  className = "",
  bodyClassName = "p-4 sm:p-5",
  children,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--nsw-surface)",
        borderColor: "var(--nsw-border)",
        borderRadius: "var(--nsw-radius-tile)",
        boxShadow: "var(--nsw-shadow-tile)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {(title || subtitle || action) && (
        <div
          style={{ borderColor: "var(--nsw-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5"
        >
          <div className="min-w-0">
            {title && (
              <h3 style={{ color: "var(--nsw-ink)" }} className="text-[15px] font-extrabold">
                {title}
              </h3>
            )}
            {subtitle && (
              <p
                style={{ color: "var(--nsw-ink-muted)" }}
                className="mt-0.5 text-[12px] font-medium"
              >
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={`min-w-0 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

export type NswTileArtId =
  | "breeze-island"
  | "prism-kart"
  | "starlight-kitchen"
  | "tidepool-tactics"
  | "acorn-rhythm";

/**
 * Playful clean-room vector box-art covers for rounded-square console tiles.
 */
export function NswTileArt({
  artId,
  className = "h-full w-full",
}: {
  artId: NswTileArtId;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 180 180"
      preserveAspectRatio="xMidYMid slice"
      className={`block ${className}`}
      aria-hidden="true"
    >
      {artId === "breeze-island" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="58%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
          </defs>
          <rect width="180" height="180" fill={`url(#${uid}-bg)`} />
          <circle cx="132" cy="44" r="22" fill="#fef08a" opacity="0.92" />
          <path d="M0 124 Q90 96 180 128 L180 180 L0 180 Z" fill="#10b981" />
          <rect x="64" y="64" width="24" height="58" rx="4" fill="#ffffff" />
          <rect x="60" y="56" width="32" height="12" rx="4" fill="#e60012" />
          <circle cx="76" cy="48" r="6" fill="#fde047" />
          <ellipse cx="42" cy="54" rx="22" ry="9" fill="#ffffff" opacity="0.72" />
          <path d="M0 152 Q45 140 90 152 T180 152 L180 180 L0 180 Z" fill="#0369a1" opacity="0.7" />
        </>
      )}
      {artId === "prism-kart" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e60012" />
              <stop offset="52%" stopColor="#ff7a00" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
          </defs>
          <rect width="180" height="180" fill={`url(#${uid}-bg)`} />
          <path
            d="M-16 156 Q84 58 196 108"
            stroke="#ffffff"
            strokeWidth="30"
            fill="none"
            opacity="0.28"
          />
          <path d="M-16 156 Q84 58 196 108" stroke="#00c3e3" strokeWidth="10" fill="none" />
          <rect x="54" y="84" width="68" height="32" rx="16" fill="#1f2328" />
          <rect x="70" y="70" width="30" height="16" rx="8" fill="#ffffff" />
          <circle cx="66" cy="118" r="10" fill="#ffffff" stroke="#1f2328" strokeWidth="4" />
          <circle cx="110" cy="118" r="10" fill="#ffffff" stroke="#1f2328" strokeWidth="4" />
          <polygon points="128,46 146,38 140,56" fill="#fef08a" />
        </>
      )}
      {artId === "starlight-kitchen" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#312e81" />
              <stop offset="58%" stopColor="#4338ca" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
          </defs>
          <rect width="180" height="180" fill={`url(#${uid}-bg)`} />
          <circle cx="38" cy="36" r="5" fill="#fde047" />
          <circle cx="144" cy="32" r="4" fill="#fde047" />
          <circle cx="122" cy="54" r="2.5" fill="#ffffff" />
          <rect x="26" y="96" width="128" height="48" rx="12" fill="#ff7a00" />
          <rect x="42" y="108" width="28" height="20" rx="4" fill="#fef9c3" />
          <rect x="82" y="108" width="28" height="20" rx="4" fill="#fef9c3" />
          <circle cx="90" cy="70" r="20" fill="#ffffff" />
          <rect x="74" y="82" width="32" height="12" rx="4" fill="#ffffff" />
        </>
      )}
      {artId === "tidepool-tactics" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#065f46" />
              <stop offset="55%" stopColor="#0f766e" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect width="180" height="180" fill={`url(#${uid}-bg)`} />
          <g stroke="#a7f3d0" strokeWidth="2" opacity="0.32" fill="none">
            <rect x="26" y="42" width="38" height="38" rx="6" />
            <rect x="70" y="42" width="38" height="38" rx="6" />
            <rect x="114" y="42" width="38" height="38" rx="6" />
            <rect x="48" y="86" width="38" height="38" rx="6" />
            <rect x="92" y="86" width="38" height="38" rx="6" />
          </g>
          <polygon points="90,46 116,96 64,96" fill="#fef08a" />
          <circle cx="90" cy="112" r="14" fill="#00c3e3" stroke="#ffffff" strokeWidth="3" />
        </>
      )}
      {artId === "acorn-rhythm" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="55%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          <rect width="180" height="180" fill={`url(#${uid}-bg)`} />
          <circle
            cx="90"
            cy="90"
            r="56"
            stroke="#ffffff"
            strokeWidth="3"
            fill="none"
            opacity="0.3"
          />
          <circle
            cx="90"
            cy="90"
            r="38"
            stroke="#fef08a"
            strokeWidth="4"
            fill="none"
            opacity="0.7"
          />
          <rect x="64" y="96" width="12" height="36" rx="6" fill="#ffffff" />
          <rect x="84" y="70" width="12" height="62" rx="6" fill="#fde047" />
          <rect x="104" y="84" width="12" height="48" rx="6" fill="#ff7a00" />
        </>
      )}
    </svg>
  );
}

/**
 * Iconic rounded-square console software tile with signature animated pulsing Aqua focus ring.
 */
export function NswGameTile({
  title,
  tag,
  accentTone = "aqua",
  artId,
  focused = false,
  inserted = false,
  playtime,
  onSelect,
}: {
  title: string;
  tag: string;
  accentTone?: "aqua" | "crimson" | "success" | "warning";
  artId?: NswTileArtId;
  focused?: boolean;
  inserted?: boolean;
  playtime?: string;
  onSelect: () => void;
}) {
  const visual = {
    aqua: {
      wash: "var(--nsw-aqua-soft)",
      accent: "var(--nsw-brand-aqua)",
      ink: "var(--nsw-aqua-ink)",
    },
    crimson: {
      wash: "var(--nsw-primary-soft)",
      accent: "var(--nsw-brand-crimson)",
      ink: "var(--nsw-primary-ink)",
    },
    success: {
      wash: "var(--nsw-success-soft)",
      accent: "var(--nsw-success)",
      ink: "var(--nsw-success-ink)",
    },
    warning: {
      wash: "var(--nsw-warning-soft)",
      accent: "var(--nsw-warning)",
      ink: "var(--nsw-warning-ink)",
    },
  }[accentTone];

  return (
    <button
      type="button"
      aria-pressed={focused}
      onClick={onSelect}
      style={{
        backgroundColor: "var(--nsw-surface)",
        borderColor: focused ? "var(--nsw-border-focus)" : "var(--nsw-border)",
        borderRadius: "var(--nsw-radius-tile)",
        boxShadow: focused ? undefined : "var(--nsw-shadow-tile)",
        transform: focused ? "scale(1.03)" : "scale(1)",
      }}
      className={`nsw-tile-motion nsw-focus-ring group relative flex aspect-square w-full cursor-pointer flex-col justify-between overflow-hidden border-2 text-left ${
        artId ? "p-0" : "p-3"
      } ${focused ? "nsw-aqua-cursor z-10" : "hover:-translate-y-0.5"}`}
    >
      {artId ? (
        <div className="relative flex h-full w-full flex-col justify-between">
          <div className="absolute inset-0">
            <NswTileArt artId={artId} />
            <div
              style={{
                background:
                  "linear-gradient(180deg, rgba(15, 23, 30, 0.16) 0%, transparent 40%, rgba(15, 23, 30, 0.88) 100%)",
              }}
              className="absolute inset-0"
            />
          </div>
          <div className="relative z-10 flex items-center justify-between gap-1 p-2.5">
            <span
              style={{
                backgroundColor: "rgba(15, 23, 30, 0.78)",
                color: "#ffffff",
                fontFamily: "var(--nsw-font-mono)",
              }}
              className="rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase"
            >
              {inserted ? "CARD" : tag}
            </span>
            {playtime && (
              <span
                style={{
                  backgroundColor: "rgba(15, 23, 30, 0.72)",
                  color: "#e2e8f0",
                  fontFamily: "var(--nsw-font-mono)",
                }}
                className="nsw-tabular rounded-full px-1.5 py-0.5 text-[9.5px] font-bold"
              >
                {playtime}
              </span>
            )}
          </div>
          <div className="relative z-10 p-2.5">
            <div
              style={{ color: "#ffffff" }}
              className="line-clamp-2 text-[13px] leading-[1.2] font-extrabold drop-shadow-sm"
            >
              {title}
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            backgroundColor: visual.wash,
            borderRadius: "var(--nsw-radius-md)",
          }}
          className="flex flex-1 flex-col justify-between p-2.5"
        >
          <div className="flex items-center justify-between gap-1">
            <span
              style={{ backgroundColor: visual.accent, borderRadius: "var(--nsw-radius-pill)" }}
              className="h-3 w-3 shrink-0"
            />
            <span
              style={{
                color: visual.ink,
                fontFamily: "var(--nsw-font-mono)",
              }}
              className="text-[10px] font-bold uppercase"
            >
              {inserted ? "CARD" : tag}
            </span>
          </div>

          <div className="space-y-1">
            <div
              style={{ color: "var(--nsw-ink)" }}
              className="line-clamp-2 text-[13px] leading-[1.2] font-extrabold"
            >
              {title}
            </div>
            {playtime && (
              <div
                style={{ color: "var(--nsw-ink-muted)", fontFamily: "var(--nsw-font-mono)" }}
                className="nsw-tabular text-[10px] font-semibold"
              >
                {playtime}
              </div>
            )}
          </div>
        </div>
      )}
    </button>
  );
}

/**
 * Circular tactile HOME Menu utility icon button (News, Store, Album, Controllers, Settings, Sleep).
 */
export function NswSystemIconBtn({
  icon,
  label,
  tone = "neutral",
  active = false,
  badgeDot = false,
  onClick,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  label: string;
  tone?: "neutral" | "crimson" | "aqua" | "warning";
  active?: boolean;
  badgeDot?: boolean;
  onClick: () => void;
}) {
  const iconColor =
    tone === "crimson"
      ? "var(--nsw-primary-ink)"
      : tone === "aqua"
        ? "var(--nsw-aqua-ink)"
        : tone === "warning"
          ? "var(--nsw-warning-ink)"
          : "var(--nsw-ink)";

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className="group flex cursor-pointer flex-col items-center gap-1.5"
    >
      <span
        style={{
          backgroundColor: "var(--nsw-surface)",
          borderColor: active ? "var(--nsw-border-focus)" : "var(--nsw-border)",
          color: iconColor,
          borderRadius: "var(--nsw-radius-pill)",
          boxShadow: active ? undefined : "var(--nsw-shadow-tile)",
        }}
        className={`nsw-btn-motion nsw-focus-ring relative flex h-12 w-12 items-center justify-center border-2 ${
          active ? "nsw-aqua-cursor scale-105" : "group-hover:scale-105"
        }`}
      >
        <NswIcon icon={icon} size="md" />
        {badgeDot && (
          <span
            style={{
              backgroundColor: "var(--nsw-brand-crimson)",
              borderColor: "var(--nsw-surface)",
              borderRadius: "var(--nsw-radius-pill)",
            }}
            className="absolute top-0.5 right-0.5 h-3 w-3 border-2"
          />
        )}
      </span>
      <span
        style={{ color: active ? "var(--nsw-aqua-ink)" : "var(--nsw-ink-muted)" }}
        className="text-[11px] font-bold"
      >
        {label}
      </span>
    </button>
  );
}

/**
 * Crisp matte console controller-button footer legend (A/B/X/Y/+ glyphs).
 */
export function NswActionLegend({
  leftNote,
  items,
}: {
  leftNote?: string;
  items: Array<{ keyCap: string; label: string }>;
}) {
  return (
    <footer
      style={{
        borderColor: "var(--nsw-divider)",
        color: "var(--nsw-ink)",
      }}
      className="flex flex-wrap items-center justify-between gap-3 border-t-2 pt-3"
    >
      <div className="flex items-center gap-2">
        <KiboDockMark className="h-5 w-5" />
        {leftNote && (
          <span
            style={{ color: "var(--nsw-ink-muted)", fontFamily: "var(--nsw-font-mono)" }}
            className="text-[11px] font-semibold"
          >
            {leftNote}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {items.map((item) => (
          <div key={`${item.keyCap}-${item.label}`} className="flex items-center gap-1.5">
            <span
              style={{
                backgroundColor: "var(--nsw-ink)",
                color: "var(--nsw-bg)",
                borderRadius: "var(--nsw-radius-pill)",
                fontFamily: "var(--nsw-font-mono)",
              }}
              className="inline-flex h-5 min-w-5 items-center justify-center px-1.5 text-[10px] font-bold"
            >
              {item.keyCap}
            </span>
            <span style={{ color: "var(--nsw-ink)" }} className="text-[12px] font-bold">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </footer>
  );
}

export function NswSwitch({
  checked,
  onChange,
  label,
  description,
  accent = "aqua",
  statusLabel,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  accent?: "aqua" | "crimson";
  statusLabel?: string;
}) {
  const id = React.useId();
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0 flex-1">
        <label
          htmlFor={id}
          style={{ color: "var(--nsw-ink)" }}
          className="block cursor-pointer text-[13.5px] font-bold"
        >
          {label}
        </label>
        {description && (
          <p
            style={{ color: "var(--nsw-ink-muted)" }}
            className="mt-0.5 text-[12px] leading-[1.55] font-medium"
          >
            {description}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2 pt-0.5">
        {statusLabel && (
          <span
            style={{
              color: checked
                ? accent === "crimson"
                  ? "var(--nsw-primary-ink)"
                  : "var(--nsw-aqua-ink)"
                : "var(--nsw-ink-muted)",
              fontFamily: "var(--nsw-font-mono)",
            }}
            className="text-[11px] font-bold uppercase"
          >
            {statusLabel}
          </span>
        )}
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          style={{
            backgroundColor: checked
              ? accent === "crimson"
                ? "var(--nsw-primary)"
                : "var(--nsw-aqua)"
              : "var(--nsw-surface-elevated)",
            borderColor: checked ? "transparent" : "var(--nsw-border-strong)",
            borderRadius: "var(--nsw-radius-pill)",
          }}
          className="nsw-btn-motion nsw-focus-ring relative inline-flex h-[26px] w-[48px] shrink-0 cursor-pointer items-center border p-[3px]"
        >
          <span
            style={{
              backgroundColor: checked
                ? accent === "crimson"
                  ? "var(--nsw-ink-on-primary)"
                  : "var(--nsw-ink-on-aqua)"
                : "var(--nsw-surface)",
              borderRadius: "var(--nsw-radius-pill)",
              transform: checked ? "translateX(22px)" : "translateX(0px)",
              transition: "transform var(--nsw-dur-snap) var(--nsw-ease-snap)",
            }}
            className="block h-[18px] w-[18px] shadow-xs"
          />
        </button>
      </div>
    </div>
  );
}

export function NswInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  mono = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  mono?: boolean;
}) {
  const id = React.useId();
  const errId = `${id}-err`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--nsw-ink-secondary)" }}
        className="block text-[12.5px] font-bold"
      >
        {label}
      </label>
      <div
        style={{
          backgroundColor: "var(--nsw-surface-inset)",
          borderColor: error ? "var(--nsw-danger)" : "var(--nsw-border-strong)",
          borderRadius: "var(--nsw-radius-md)",
        }}
        className={`nsw-input-shell flex items-center border-2 ${error ? "nsw-input-error" : ""}`}
      >
        <input
          id={id}
          type="text"
          value={value}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          onChange={(e) => onChange(e.target.value)}
          style={{
            height: "var(--nsw-control-h-lg)",
            color: "var(--nsw-ink)",
            fontFamily: mono ? "var(--nsw-font-mono)" : "var(--nsw-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent px-3.5 text-[14px] font-semibold outline-none"
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--nsw-danger-ink)" }}
          className="flex items-center gap-1.5 text-[12px] font-bold"
        >
          <NswIcon icon={ShieldAlert} size="xs" />
          <span>{error}</span>
        </p>
      ) : (
        helperText && (
          <p style={{ color: "var(--nsw-ink-muted)" }} className="text-[12px] font-medium">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}

export function NswAlert({
  tone = "aqua",
  title,
  children,
}: {
  tone?: "aqua" | "crimson" | "success" | "warning";
  title: string;
  children: React.ReactNode;
}) {
  const cfg = {
    aqua: {
      bg: "var(--nsw-aqua-soft)",
      ink: "var(--nsw-aqua-ink)",
      border: "var(--nsw-brand-aqua)",
      icon: Info,
    },
    crimson: {
      bg: "var(--nsw-primary-soft)",
      ink: "var(--nsw-primary-ink)",
      border: "var(--nsw-brand-crimson)",
      icon: AlertTriangle,
    },
    success: {
      bg: "var(--nsw-success-soft)",
      ink: "var(--nsw-success-ink)",
      border: "var(--nsw-success)",
      icon: CheckCircle2,
    },
    warning: {
      bg: "var(--nsw-warning-soft)",
      ink: "var(--nsw-warning-ink)",
      border: "var(--nsw-warning)",
      icon: Sparkles,
    },
  }[tone];

  return (
    <div
      role={tone === "crimson" ? "alert" : "status"}
      style={{
        backgroundColor: cfg.bg,
        borderLeft: `4px solid ${cfg.border}`,
        borderRadius: "var(--nsw-radius-md)",
      }}
      className="flex items-start gap-3 p-3.5"
    >
      <span style={{ color: cfg.ink }} className="mt-0.5 shrink-0">
        <NswIcon icon={cfg.icon} size="sm" />
      </span>
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: cfg.ink }} className="text-[13px] font-extrabold">
          {title}
        </div>
        <div
          style={{ color: "var(--nsw-ink-secondary)" }}
          className="text-[12.5px] leading-[1.55] font-medium"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default function NintendoSwitchPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [focusedTile, setFocusedTile] = React.useState<"breeze" | "prism">("breeze");
  const [activeDock, setActiveDock] = React.useState("store");
  const [hdRumble, setHdRumble] = React.useState(true);
  const [friendCode, setFriendCode] = React.useState("KB-4820-9173-6504");
  const [codeError, setCodeError] = React.useState("");
  const [launching, setLaunching] = React.useState(false);

  const handleCodeChange = (next: string) => {
    setFriendCode(next);
    if (!/^KB-\d{4}-\d{4}-\d{4}$/.test(next.trim())) {
      setCodeError(
        isZh
          ? "好友码需符合 KB-4820-9173-6504 格式（12 位数字）。"
          : "Friend Code must follow KB-4820-9173-6504 (12 digits)."
      );
    } else {
      setCodeError("");
    }
  };

  const triggerLaunch = () => {
    setLaunching(true);
    window.setTimeout(() => setLaunching(false), 750);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nsw-bg)",
        color: "var(--nsw-ink)",
        fontFamily: "var(--nsw-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Handheld OS Status Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <KiboDockMark className="h-9 w-9" />
            <div className="min-w-0">
              <h1 className="text-[20px] font-extrabold tracking-[-0.02em] sm:text-[22px]">
                {isZh ? "Kibō Pocket OS 触感原语实验室" : "Kibō Pocket OS Primitives Lab"}
              </h1>
              <div style={{ color: "var(--nsw-ink-muted)" }} className="text-[12px] font-semibold">
                {isZh
                  ? "基本白/基本黑哑光画布 · 呼吸水蓝焦点环 · Joy-Con 双色系统"
                  : "Basic White/Black Matte Canvas · Pulsing Aqua Cursor · Dual Joy-Con Accents"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              style={{ color: "var(--nsw-ink)", fontFamily: "var(--nsw-font-mono)" }}
              className="nsw-tabular text-[13px] font-bold"
            >
              19:42
            </span>
            <NswIcon icon={Wifi} size="sm" />
            <span
              style={{
                backgroundColor: "var(--nsw-surface)",
                borderColor: "var(--nsw-border)",
                borderRadius: "var(--nsw-radius-pill)",
                fontFamily: "var(--nsw-font-mono)",
              }}
              className="nsw-tabular inline-flex items-center gap-1 border px-2.5 py-0.5 text-[11px] font-bold"
            >
              <NswIcon icon={BatteryMedium} size="xs" />
              86%
            </span>
          </div>
        </header>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* 1. Dual Joy-Con Button Matrix & Pulsing Aqua Game Tiles */}
          <NswCard
            className="lg:col-span-7"
            title={
              isZh
                ? "1. 双色 Joy-Con 按钮与呼吸水蓝游戏磁贴"
                : "1. Dual Joy-Con Buttons & Pulsing Aqua Tiles"
            }
            subtitle={
              isZh
                ? "点击任意游戏磁贴即可移动标志性 3px 呼吸水蓝焦点外环"
                : "Click either tile to move the signature pulsing 3px Aqua focus ring"
            }
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <NswButton variant="crimson" size="md" loading={launching} onClick={triggerLaunch}>
                  {isZh ? "启动游戏" : "Start Software"}
                </NswButton>
                <NswButton variant="aqua" size="md">
                  {isZh ? "配对手柄" : "Pair Grip"}
                </NswButton>
                <NswButton variant="surface" size="md">
                  {isZh ? "软件选项" : "Options"}
                </NswButton>
                <NswButton variant="ghost" size="md">
                  {isZh ? "返回" : "Back"}
                </NswButton>
                <NswButton variant="crimson" size="sm" disabled>
                  {isZh ? "离线不可用" : "Offline"}
                </NswButton>
              </div>

              <div className="grid max-w-md grid-cols-2 gap-4 p-1.5">
                <NswGameTile
                  title={isZh ? "微风岛物语 DX" : "Breeze Island DX"}
                  tag="RPG"
                  accentTone="aqua"
                  inserted
                  playtime="42h"
                  focused={focusedTile === "breeze"}
                  onSelect={() => setFocusedTile("breeze")}
                />
                <NswGameTile
                  title={isZh ? "棱镜卡丁车 极速" : "Prism Kart Turbo"}
                  tag="RACE"
                  accentTone="crimson"
                  playtime="18h"
                  focused={focusedTile === "prism"}
                  onSelect={() => setFocusedTile("prism")}
                />
              </div>

              {/* Circular HOME System Dock Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <NswSystemIconBtn
                  icon={Newspaper}
                  label={isZh ? "新闻" : "News"}
                  badgeDot
                  active={activeDock === "news"}
                  onClick={() => setActiveDock("news")}
                />
                <NswSystemIconBtn
                  icon={ShoppingBag}
                  label={isZh ? "商店" : "Store"}
                  tone="crimson"
                  active={activeDock === "store"}
                  onClick={() => setActiveDock("store")}
                />
                <NswSystemIconBtn
                  icon={ImageIcon}
                  label={isZh ? "相册" : "Album"}
                  tone="aqua"
                  active={activeDock === "album"}
                  onClick={() => setActiveDock("album")}
                />
                <NswSystemIconBtn
                  icon={Gamepad2}
                  label={isZh ? "手柄" : "Grips"}
                  active={activeDock === "grips"}
                  onClick={() => setActiveDock("grips")}
                />
                <NswSystemIconBtn
                  icon={Settings}
                  label={isZh ? "设置" : "Settings"}
                  active={activeDock === "settings"}
                  onClick={() => setActiveDock("settings")}
                />
                <NswSystemIconBtn
                  icon={Power}
                  label={isZh ? "休眠" : "Sleep"}
                  active={activeDock === "sleep"}
                  onClick={() => setActiveDock("sleep")}
                />
              </div>
            </div>
          </NswCard>

          {/* 2. Validated Friend Code Input, Capsule Switch & Skeletons */}
          <NswCard
            className="lg:col-span-5"
            title={
              isZh ? "2. 好友码校验、震动开关与骨架屏" : "2. Friend Code, Rumble Switch & Skeleton"
            }
            subtitle={
              isZh
                ? "完整无障碍 aria-invalid + role=alert 校验"
                : "Accessible aria-invalid + role=alert validation"
            }
          >
            <div className="space-y-4">
              <NswInput
                label={isZh ? "主机好友码 (Friend Code)" : "Console Friend Code"}
                value={friendCode}
                onChange={handleCodeChange}
                mono
                error={codeError}
                helperText={
                  isZh
                    ? "删去任意数字以检验红色告警与水蓝聚焦外环。"
                    : "Remove a digit to inspect inline red validation and Aqua focus halo."
                }
              />

              <div style={{ borderColor: "var(--nsw-divider)" }} className="border-t pt-4">
                <NswSwitch
                  checked={hdRumble}
                  onChange={setHdRumble}
                  accent="aqua"
                  label={
                    isZh ? "启用手柄触感震动 (Tactile Rumble)" : "Enable Controller Tactile Rumble"
                  }
                  statusLabel={hdRumble ? "ON" : "OFF"}
                  description={
                    isZh
                      ? "在卡扣安装与游戏内互动时提供轻快细腻的震动反馈。"
                      : "Delivers crisp haptic clicks during rail attachment and in-game cues."
                  }
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <NswBadge tone="crimson">{isZh ? "限时 7 折" : "-30% SALE"}</NswBadge>
                <NswBadge tone="aqua">{isZh ? "左轨已连" : "L-GRIP READY"}</NswBadge>
                <NswBadge tone="success">{isZh ? "云存档同步" : "CLOUD SYNCED"}</NswBadge>
                <NswBadge tone="warning">{isZh ? "电量低" : "LOW BATTERY"}</NswBadge>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <NswSkeleton className="h-7" />
                <NswSkeleton className="h-7" />
                <NswSkeleton className="h-7" />
              </div>
            </div>
          </NswCard>

          {/* 3. Four-Tone Console Alerts */}
          <NswCard
            className="lg:col-span-12"
            title={isZh ? "3. 四态掌机通知横幅" : "3. Four-Tone Handheld System Notices"}
            bodyClassName="grid gap-3 p-4 sm:grid-cols-2"
          >
            <NswAlert
              tone="aqua"
              title={isZh ? "左/右分体手柄已卡入主机" : "Twin Grips Snapped On"}
            >
              {isZh
                ? "左水蓝与右绯红手柄已进入掌机便携模式，可随时切换桌面双人模式。"
                : "Left Aqua and Right Crimson grips locked into handheld mode; detach anytime for tabletop co-op."}
            </NswAlert>
            <NswAlert
              tone="success"
              title={isZh ? "《微风岛物语 DX》更新下载完成" : "Breeze Island DX Ready"}
            >
              {isZh
                ? "Ver. 2.1.0 补丁已安装至 microSD 卡，按下 A 键即可立即开始冒险。"
                : "Ver. 2.1.0 update installed to microSD card. Press A to launch immediately."}
            </NswAlert>
            <NswAlert tone="warning" title={isZh ? "主机剩余电量 15%" : "Console Battery at 15%"}>
              {isZh
                ? "请将主机插回底座或连接 USB-C 适配器，避免多人联机中途休眠。"
                : "Dock the console or connect USB-C power soon to prevent sleep during co-op play."}
            </NswAlert>
            <NswAlert
              tone="crimson"
              title={isZh ? "家长控制 PIN 输入有误" : "Incorrect Parental Control PIN"}
            >
              {isZh
                ? "请输入正确的 4 位数字密码以解锁商店购买与软件时长限制。"
                : "Enter the registered 4-digit PIN to unlock eShop purchases and playtime limits."}
            </NswAlert>
          </NswCard>
        </div>

        {/* Crisp Matte Controller-Button Footer Legend */}
        <NswActionLegend
          leftNote="KIBŌ OS · VER. 19.2.0"
          items={[
            { keyCap: "A", label: isZh ? "确定" : "OK" },
            { keyCap: "B", label: isZh ? "返回" : "Back" },
            { keyCap: "+", label: isZh ? "选项" : "Options" },
          ]}
        />
      </div>
    </div>
  );
}
