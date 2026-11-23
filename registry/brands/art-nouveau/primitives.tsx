import {
  AlertCircle,
  BookOpen,
  Compass,
  Feather,
  Flower2,
  Frame,
  Gem,
  Layers,
  Leaf,
  Palette,
  Play,
  RotateCcw,
  ScrollText,
  Sparkles,
  Stamp,
  Sun,
} from "lucide-react";
import * as React from "react";

export type NvuLocale = "zh" | "en";
export type NvuAccent = "sage" | "ochre" | "terracotta";
export type NvuLithoMotif = "iris-dawn" | "lily-halo" | "wisteria-arch" | "poppy-vine";
export type NvuFrameArchStyle = "mucha-halo" | "guimard-arch" | "secession-vine";

export interface NvuLithoLayers {
  keyline?: boolean;
  sage?: boolean;
  ochre?: boolean;
  terracotta?: boolean;
  goldLeaf?: boolean;
}

/**
 * Clean-room Atelier Floréal botanical fleur-de-lis & whiplash iris emblem.
 */
export function NvuBotanicalEmblem({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="17.5"
        stroke="var(--nvu-ochre)"
        strokeWidth="1.2"
        strokeDasharray="2 2.5"
      />
      <circle cx="20" cy="20" r="14.5" stroke="currentColor" strokeWidth="1.1" opacity="0.85" />
      {/* Organic whiplash stem & paired tendrils */}
      <path
        d="M20 31C20 24 20 17 20 9"
        stroke="var(--nvu-sage)"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M20 26C14 25 10.5 21 11.5 16.5C12.2 13.5 15.2 13.5 16 16C16.6 18 14.5 19.5 13 18.8"
        stroke="var(--nvu-sage)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M20 26C26 25 29.5 21 28.5 16.5C27.8 13.5 24.8 13.5 24 16C23.4 18 25.5 19.5 27 18.8"
        stroke="var(--nvu-sage)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Central iris bloom */}
      <path
        d="M20 8.5C17.2 12 16.5 15.5 20 19C23.5 15.5 22.8 12 20 8.5Z"
        fill="var(--nvu-ochre-soft)"
        stroke="var(--nvu-ochre)"
        strokeWidth="1.3"
      />
      <circle cx="20" cy="14.2" r="1.8" fill="var(--nvu-terracotta)" />
    </svg>
  );
}

/**
 * Calibrated 1.45px copperplate-engraved botanical icon wrapper over lucide-react.
 */
export type NvuIconSize = "xs" | "sm" | "md" | "lg";

const NVU_ICON_SPEC: Record<NvuIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.55 },
  sm: { px: 16, stroke: 1.45 },
  md: { px: 18, stroke: 1.45 },
  lg: { px: 22, stroke: 1.35 },
};

export function NvuIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NvuIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = NVU_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Organic Belle Époque whiplash S-curve section divider with central floral medallion.
 */
export function NvuWhiplashDivider({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 180 18"
        fill="none"
        className="h-4 flex-1 text-[var(--nvu-rule-strong)]"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M2 10C34 10 42 3 76 5C108 7 132 15 178 9"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M118 9C128 4 142 3 154 7"
          stroke="var(--nvu-ochre)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex shrink-0 items-center gap-2">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M12 3C9.5 7 9.5 11 12 14C14.5 11 14.5 7 12 3Z"
            stroke="var(--nvu-ochre)"
            strokeWidth="1.25"
            fill="var(--nvu-ochre-soft)"
          />
          <path
            d="M4 13C7.5 11 10 12 12 15C14 12 16.5 11 20 13"
            stroke="var(--nvu-sage)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="18.5" r="1.5" fill="var(--nvu-terracotta)" />
        </svg>
        {label ? (
          <span className="nvu-engraved text-[10px] font-semibold text-[var(--nvu-ochre-text)]">
            {label}
          </span>
        ) : null}
      </div>
      <svg
        viewBox="0 0 180 18"
        fill="none"
        className="h-4 flex-1 -scale-x-100 text-[var(--nvu-rule-strong)]"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M2 10C34 10 42 3 76 5C108 7 132 15 178 9"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M118 9C128 4 142 3 154 7"
          stroke="var(--nvu-ochre)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Corner botanical whiplash tendril SVG ornament mirrored cleanly across corners.
 */
function NvuCornerTendril({
  position,
  strokeColor,
}: {
  position: "tl" | "tr" | "bl" | "br";
  strokeColor: string;
}) {
  const posClass =
    position === "tl"
      ? "top-2 left-2"
      : position === "tr"
        ? "top-2 right-2 -scale-x-100"
        : position === "bl"
          ? "bottom-2 left-2 -scale-y-100"
          : "bottom-2 right-2 -scale-x-100 -scale-y-100";

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      className={`pointer-events-none absolute h-9 w-9 opacity-85 ${posClass}`}
      aria-hidden="true"
    >
      <path
        d="M3 40C3 20 7 9 20 5C28 2.5 36 3 41 3"
        stroke={strokeColor}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M7 31C8 19 14 11 26 9C31 8.2 33 11.2 29.5 13.5C26.8 15.2 23.5 13.2 25 10.6"
        stroke="var(--nvu-ochre)"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M11 22C14.5 18 17 16 18 12.5"
        stroke="var(--nvu-sage)"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <circle cx="9.5" cy="9.5" r="2" fill="var(--nvu-terracotta)" opacity="0.82" />
    </svg>
  );
}

/**
 * Signature Art Nouveau Organic Whiplash SVG Arch & Corner Tendril Frame.
 * Distinctly curved botanical S-curves and arched canopy — never straight Art Deco geometry.
 */
export function NvuWhiplashFrame({
  variant = "arch",
  accent = "ochre",
  eyebrow,
  footerNote,
  showCorners = true,
  children,
  className = "",
}: {
  variant?: "arch" | "cartouche" | "conservatory";
  accent?: NvuAccent;
  eyebrow?: string;
  footerNote?: string;
  showCorners?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const accentColor =
    accent === "sage"
      ? "var(--nvu-sage)"
      : accent === "terracotta"
        ? "var(--nvu-terracotta)"
        : "var(--nvu-ochre)";
  const accentText =
    accent === "sage"
      ? "var(--nvu-sage-text)"
      : accent === "terracotta"
        ? "var(--nvu-terracotta-text)"
        : "var(--nvu-ochre-text)";

  return (
    <div
      style={{
        backgroundColor: "var(--nvu-bg-elevated)",
        borderColor: "var(--nvu-rule-strong)",
        boxShadow: "var(--nvu-shadow-card)",
        borderRadius:
          variant === "arch"
            ? "28px 28px 16px 16px"
            : variant === "conservatory"
              ? "36px 36px 18px 18px"
              : "18px",
      }}
      className={`nvu-parchment relative min-w-0 overflow-hidden border-[1.5px] ${className}`}
    >
      {/* Inner recessed hairline border */}
      <div
        style={{
          borderColor: "var(--nvu-rule)",
          borderRadius:
            variant === "arch"
              ? "22px 22px 11px 11px"
              : variant === "conservatory"
                ? "30px 30px 13px 13px"
                : "13px",
        }}
        className="pointer-events-none absolute inset-[5px] border"
        aria-hidden="true"
      />

      {/* Organic Whiplash Arch Canopy SVG at top */}
      {variant !== "cartouche" ? (
        <div className="relative z-10 px-4 pt-3 sm:px-6">
          <svg
            viewBox="0 0 420 56"
            fill="none"
            className="mx-auto h-10 w-full max-w-[380px] sm:h-12"
            aria-hidden="true"
          >
            {/* Outer flowing Belle Époque arch */}
            <path
              d="M12 50C38 18 118 6 210 6C302 6 382 18 408 50"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Secondary interlaced whiplash vine */}
            <path
              d="M36 48C78 24 142 15 210 15C278 15 342 24 384 48"
              stroke="var(--nvu-sage)"
              strokeWidth="1.15"
              strokeLinecap="round"
              opacity="0.88"
            />
            {/* Left & Right curling tendril volutes */}
            <path
              d="M66 42C82 32 104 33 112 24C118 17 108 12 102 18C97 23 103 28 109 26"
              stroke="var(--nvu-ochre)"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M354 42C338 32 316 33 308 24C302 17 312 12 318 18C323 23 317 28 311 26"
              stroke="var(--nvu-ochre)"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            {/* Central lotus-iris medallion */}
            <circle
              cx="210"
              cy="22"
              r="11"
              fill="var(--nvu-bg-elevated)"
              stroke={accentColor}
              strokeWidth="1.2"
            />
            <path
              d="M210 13.5C207.2 17.5 207.2 21.5 210 25.5C212.8 21.5 212.8 17.5 210 13.5Z"
              fill="var(--nvu-terracotta-soft)"
              stroke="var(--nvu-terracotta)"
              strokeWidth="1.1"
            />
            <circle cx="210" cy="27.8" r="1.6" fill="var(--nvu-ochre)" />
          </svg>
        </div>
      ) : null}

      {/* Four Corner Botanical Tendrils */}
      {showCorners ? (
        <>
          <NvuCornerTendril position="tl" strokeColor={accentColor} />
          <NvuCornerTendril position="tr" strokeColor={accentColor} />
          <NvuCornerTendril position="bl" strokeColor={accentColor} />
          <NvuCornerTendril position="br" strokeColor={accentColor} />
        </>
      ) : null}

      {/* Optional Engraved Eyebrow Banner */}
      {eyebrow ? (
        <div className="relative z-10 px-6 pt-2 text-center">
          <span
            style={{ color: accentText }}
            className="nvu-engraved inline-block text-[10px] font-semibold"
          >
            {eyebrow}
          </span>
        </div>
      ) : null}

      {/* Main Content */}
      <div className="relative z-10 min-w-0 px-5 py-5 sm:px-7 sm:py-6">{children}</div>

      {/* Optional Footer Archival Line */}
      {footerNote ? (
        <div
          style={{ borderColor: "var(--nvu-rule-faint)" }}
          className="relative z-10 flex items-center justify-between gap-2 border-t px-6 py-2.5"
        >
          <span className="nvu-mono text-[10px] tracking-[0.12em] uppercase text-[var(--nvu-ink-muted)]">
            {footerNote}
          </span>
          <span
            style={{ backgroundColor: accentColor }}
            className="h-1.5 w-1.5 rounded-full"
            aria-hidden="true"
          />
        </div>
      ) : null}
    </div>
  );
}

/**
 * Clean-room Belle Époque Botanical Lithograph Specimen SVG with toggleable
 * color-separation ink layers (keyline, sage, ochre, terracotta, goldLeaf).
 */
export function NvuLithoSpecimen({
  motif = "iris-dawn",
  frameStyle = "mucha-halo",
  layers = { keyline: true, sage: true, ochre: true, terracotta: true, goldLeaf: true },
  title,
  editionCode = "PL. IV · 1898",
  className = "",
}: {
  motif?: NvuLithoMotif;
  frameStyle?: NvuFrameArchStyle;
  layers?: NvuLithoLayers;
  title?: string;
  editionCode?: string;
  className?: string;
}) {
  const showKey = layers.keyline !== false;
  const showSage = layers.sage !== false;
  const showOchre = layers.ochre !== false;
  const showTerra = layers.terracotta !== false;
  const showGold = layers.goldLeaf !== false;

  return (
    <div
      style={{
        backgroundColor: "var(--nvu-bg-surface)",
        borderColor: "var(--nvu-rule-strong)",
      }}
      className={`relative overflow-hidden rounded-[22px] border p-3 ${className}`}
    >
      <svg
        viewBox="0 0 280 340"
        fill="none"
        className="h-auto w-full rounded-[16px]"
        role="img"
        aria-label={title ?? `Botanical lithograph specimen ${motif}`}
      >
        {/* Warm vellum paper backing */}
        <rect x="0" y="0" width="280" height="340" rx="16" fill="var(--nvu-bg-elevated)" />

        {/* Soft tinted botanical ground wash */}
        {showSage ? (
          <path
            d="M22 140C22 64 74 22 140 22C206 22 258 64 258 140V314H22V140Z"
            fill="var(--nvu-sage-soft)"
          />
        ) : null}

        {/* Frame Style Variants: Organic Whiplash Archways */}
        {frameStyle === "mucha-halo" ? (
          <>
            {showOchre ? (
              <circle
                cx="140"
                cy="118"
                r="74"
                fill="var(--nvu-ochre-soft)"
                stroke="var(--nvu-ochre)"
                strokeWidth="2"
              />
            ) : null}
            {showGold ? (
              <circle
                cx="140"
                cy="118"
                r="63"
                stroke="var(--nvu-ochre)"
                strokeWidth="1.2"
                strokeDasharray="3 4"
                className="nvu-gild-shimmer"
              />
            ) : null}
            {showKey ? (
              <path
                d="M24 312V132C24 66 76 22 140 22C204 22 256 66 256 132V312H24Z"
                stroke="var(--nvu-ink)"
                strokeWidth="1.6"
                opacity="0.72"
              />
            ) : null}
          </>
        ) : frameStyle === "guimard-arch" ? (
          <>
            {showOchre ? (
              <path
                d="M34 310C34 226 18 164 48 92C68 44 104 22 140 22C176 22 212 44 232 92C262 164 246 226 246 310Z"
                fill="var(--nvu-ochre-soft)"
                stroke="var(--nvu-ochre)"
                strokeWidth="1.8"
              />
            ) : null}
            {showKey ? (
              <path
                d="M20 314C24 218 8 158 42 84C64 36 102 16 140 16C178 16 216 36 238 84C272 158 256 218 260 314"
                stroke="var(--nvu-ink)"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.75"
              />
            ) : null}
            {showGold ? (
              <path
                d="M52 104C76 62 108 42 140 42C172 42 204 62 228 104"
                stroke="var(--nvu-ochre)"
                strokeWidth="1.3"
                strokeDasharray="4 3"
                className="nvu-gild-shimmer"
              />
            ) : null}
          </>
        ) : (
          <>
            {showOchre ? (
              <path
                d="M28 54C28 34 46 22 140 22C234 22 252 34 252 54V286C252 304 236 314 140 314C44 314 28 304 28 286V54Z"
                fill="var(--nvu-ochre-soft)"
                stroke="var(--nvu-ochre)"
                strokeWidth="1.8"
              />
            ) : null}
            {showKey ? (
              <path
                d="M18 62C18 32 46 14 140 14C234 14 262 32 262 62V278C262 306 234 322 140 322C46 322 18 306 18 278V62Z"
                stroke="var(--nvu-ink)"
                strokeWidth="1.5"
                opacity="0.72"
              />
            ) : null}
            {showGold ? (
              <>
                <circle cx="52" cy="52" r="9" stroke="var(--nvu-ochre)" strokeWidth="1.2" />
                <circle cx="228" cy="52" r="9" stroke="var(--nvu-ochre)" strokeWidth="1.2" />
              </>
            ) : null}
          </>
        )}

        {/* Motif 1: Iris of Dawn */}
        {motif === "iris-dawn" ? (
          <g>
            {showSage ? (
              <>
                <path
                  d="M140 286C136 230 156 188 140 124"
                  stroke="var(--nvu-sage)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M140 278C96 254 74 206 96 164C108 140 124 164 114 188"
                  stroke="var(--nvu-sage)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M140 272C186 248 206 198 184 158C172 136 156 160 166 184"
                  stroke="var(--nvu-sage)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M140 248C104 228 70 242 54 274C88 268 118 262 140 248Z"
                  fill="var(--nvu-sage)"
                  opacity="0.34"
                />
                <path
                  d="M140 248C176 228 210 242 226 274C192 268 162 262 140 248Z"
                  fill="var(--nvu-sage)"
                  opacity="0.34"
                />
              </>
            ) : null}
            {showTerra ? (
              <>
                <path
                  d="M140 124C116 112 96 126 100 150C104 170 128 164 140 146C152 164 176 170 180 150C184 126 164 112 140 124Z"
                  fill="var(--nvu-terracotta)"
                  opacity="0.78"
                />
                <path
                  d="M140 72C122 92 122 118 140 136C158 118 158 92 140 72Z"
                  fill="var(--nvu-terracotta)"
                  opacity="0.92"
                />
              </>
            ) : null}
            {showOchre ? (
              <path
                d="M140 84C132 102 132 120 140 132C148 120 148 102 140 84Z"
                fill="var(--nvu-ochre)"
                opacity="0.88"
              />
            ) : null}
            {showKey ? (
              <>
                <path
                  d="M140 72C122 92 122 118 140 136C158 118 158 92 140 72Z"
                  stroke="var(--nvu-ink)"
                  strokeWidth="1.5"
                />
                <path
                  d="M140 124C116 112 96 126 100 150C104 170 128 164 140 146C152 164 176 170 180 150C184 126 164 112 140 124Z"
                  stroke="var(--nvu-ink)"
                  strokeWidth="1.4"
                />
              </>
            ) : null}
          </g>
        ) : motif === "lily-halo" ? (
          <g>
            {showSage ? (
              <>
                <path
                  d="M140 290C122 232 162 182 140 116"
                  stroke="var(--nvu-sage)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M138 232C94 218 76 184 62 166C96 176 124 196 138 232Z"
                  fill="var(--nvu-sage)"
                  opacity="0.45"
                />
                <path
                  d="M142 214C186 200 204 166 218 148C184 158 156 178 142 214Z"
                  fill="var(--nvu-sage)"
                  opacity="0.45"
                />
              </>
            ) : null}
            {showOchre ? (
              <>
                <path
                  d="M140 124C108 112 92 84 106 66C122 76 134 96 140 124Z"
                  fill="var(--nvu-ochre)"
                  opacity="0.72"
                />
                <path
                  d="M140 124C172 112 188 84 174 66C158 76 146 96 140 124Z"
                  fill="var(--nvu-ochre)"
                  opacity="0.72"
                />
              </>
            ) : null}
            {showTerra ? (
              <path
                d="M140 62C126 86 126 116 140 144C154 116 154 86 140 62Z"
                fill="var(--nvu-terracotta)"
                opacity="0.82"
              />
            ) : null}
            {showKey ? (
              <path
                d="M140 62C126 86 126 116 140 144C154 116 154 86 140 62ZM140 124C108 112 92 84 106 66C122 76 134 96 140 124ZM140 124C172 112 188 84 174 66C158 76 146 96 140 124Z"
                stroke="var(--nvu-ink)"
                strokeWidth="1.4"
              />
            ) : null}
          </g>
        ) : motif === "wisteria-arch" ? (
          <g>
            {showSage ? (
              <>
                <path
                  d="M44 92C96 54 184 54 236 92"
                  stroke="var(--nvu-sage)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M66 84C72 132 58 188 76 238"
                  stroke="var(--nvu-sage)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M214 84C208 132 222 188 204 238"
                  stroke="var(--nvu-sage)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M140 66C136 126 150 182 140 256"
                  stroke="var(--nvu-sage)"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </>
            ) : null}
            {showTerra
              ? [102, 126, 152, 178, 204].map((cy, idx) => (
                  <g key={cy}>
                    <ellipse
                      cx={140 + (idx % 2 === 0 ? -11 : 11)}
                      cy={cy}
                      rx={14 - idx * 1.4}
                      ry={9 - idx * 0.6}
                      fill="var(--nvu-terracotta)"
                      opacity={0.78 - idx * 0.08}
                    />
                    <ellipse
                      cx={70 + (idx % 2 === 0 ? 6 : -6)}
                      cy={cy + 8}
                      rx={9 - idx * 0.8}
                      ry={6.5}
                      fill="var(--nvu-peacock)"
                      opacity="0.62"
                    />
                    <ellipse
                      cx={210 + (idx % 2 === 0 ? -6 : 6)}
                      cy={cy + 8}
                      rx={9 - idx * 0.8}
                      ry={6.5}
                      fill="var(--nvu-peacock)"
                      opacity="0.62"
                    />
                  </g>
                ))
              : null}
            {showOchre ? (
              <circle
                cx="140"
                cy="258"
                r="14"
                fill="var(--nvu-ochre-soft)"
                stroke="var(--nvu-ochre)"
                strokeWidth="1.6"
              />
            ) : null}
            {showKey ? (
              <path
                d="M44 92C96 54 184 54 236 92"
                stroke="var(--nvu-ink)"
                strokeWidth="1.2"
                strokeDasharray="6 4"
              />
            ) : null}
          </g>
        ) : (
          <g>
            {/* Motif 4: Poppy & Autumn Vine */}
            {showSage ? (
              <>
                <path
                  d="M140 288C116 244 166 200 132 142"
                  stroke="var(--nvu-sage)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M140 264C186 246 212 204 196 164C184 134 158 158 172 184"
                  stroke="var(--nvu-sage)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M132 230C88 220 62 190 76 154C88 128 112 150 98 176"
                  stroke="var(--nvu-sage)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </>
            ) : null}
            {showTerra ? (
              <>
                <circle cx="132" cy="116" r="34" fill="var(--nvu-terracotta)" opacity="0.86" />
                <circle cx="106" cy="108" r="20" fill="var(--nvu-terracotta)" opacity="0.72" />
                <circle cx="158" cy="110" r="20" fill="var(--nvu-terracotta)" opacity="0.72" />
                <circle cx="192" cy="164" r="16" fill="var(--nvu-terracotta)" opacity="0.76" />
              </>
            ) : null}
            {showOchre ? (
              <>
                <circle cx="132" cy="116" r="11" fill="var(--nvu-ochre)" />
                <circle cx="192" cy="164" r="5" fill="var(--nvu-ochre)" />
              </>
            ) : null}
            {showKey ? (
              <>
                <circle cx="132" cy="116" r="34" stroke="var(--nvu-ink)" strokeWidth="1.4" />
                <circle cx="132" cy="116" r="6" fill="var(--nvu-ink)" opacity="0.8" />
              </>
            ) : null}
          </g>
        )}

        {/* Gold-leaf ornamental starlets & whiplash base flourish */}
        {showGold ? (
          <g className="nvu-gild-shimmer">
            <circle cx="64" cy="76" r="3" fill="var(--nvu-ochre)" />
            <circle cx="216" cy="76" r="3" fill="var(--nvu-ochre)" />
            <path
              d="M66 292C102 276 178 276 214 292"
              stroke="var(--nvu-ochre)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        ) : null}

        {/* Bottom Cartouche Plate Label */}
        <text
          x="140"
          y="306"
          textAnchor="middle"
          fill="var(--nvu-ink-muted)"
          fontSize="9"
          letterSpacing="2.2"
          style={{ fontFamily: "var(--nvu-font-engraved)" }}
        >
          {editionCode}
        </text>
      </svg>
    </div>
  );
}

/**
 * Botanical Petal-Orbit Loader (honors prefers-reduced-motion).
 */
export function NvuLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "xs" ? "h-3.5 w-3.5" : size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 text-xs font-medium text-[var(--nvu-ochre-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`nvu-petal-orbit shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1.8"
        />
        <path
          d="M12 3C16.97 3 21 7.03 21 12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Belle Époque Botanical Button with full 7-state boundaries (loading, aria-busy, disabled, focus-visible).
 */
export interface NvuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "sage" | "ochre" | "terracotta" | "vellum" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function NvuButton({
  variant = "sage",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...props
}: NvuButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-sm gap-2"
        : "h-9 px-4 text-xs sm:text-sm gap-2";

  const styleByVariant: Record<NonNullable<NvuButtonProps["variant"]>, React.CSSProperties> = {
    sage: {
      backgroundColor: "var(--nvu-sage-fill)",
      color: "var(--nvu-on-sage)",
      borderColor: "var(--nvu-sage-fill)",
      borderRadius: "var(--nvu-radius-control)",
    },
    ochre: {
      backgroundColor: "var(--nvu-ochre-fill)",
      color: "var(--nvu-on-ochre)",
      borderColor: "var(--nvu-ochre-fill)",
      borderRadius: "var(--nvu-radius-control)",
    },
    terracotta: {
      backgroundColor: "var(--nvu-terracotta-fill)",
      color: "var(--nvu-on-terracotta)",
      borderColor: "var(--nvu-terracotta-fill)",
      borderRadius: "var(--nvu-radius-control)",
    },
    vellum: {
      backgroundColor: "var(--nvu-bg-elevated)",
      color: "var(--nvu-ink)",
      borderColor: "var(--nvu-rule-strong)",
      borderRadius: "var(--nvu-radius-control)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--nvu-ink-secondary)",
      borderColor: "transparent",
      borderRadius: "var(--nvu-radius-control)",
    },
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={styleByVariant[variant]}
      className={[
        "nvu-transition inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium whitespace-nowrap",
        "hover:brightness-95 active:translate-y-[1px]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nvu-ochre)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <NvuLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Parchment Form Input with accessible error state (aria-invalid & role="alert").
 */
export interface NvuInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function NvuInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: NvuInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="nvu-engraved mb-1.5 block text-[10px] font-semibold text-[var(--nvu-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--nvu-terracotta)" : "var(--nvu-rule-strong)",
          backgroundColor: "var(--nvu-bg-elevated)",
          color: "var(--nvu-ink)",
          borderRadius: "var(--nvu-radius-control)",
        }}
        className={[
          "nvu-transition h-10 w-full border px-3.5 text-sm placeholder:text-[var(--nvu-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nvu-ochre)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "nvu-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--nvu-terracotta-text)]"
        >
          <NvuIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--nvu-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Calibrated Botanical Medallion Badge (AA >= 5.5:1 on both Light & Dark).
 */
export function NvuBadge({
  tone = "sage",
  children,
  className = "",
}: {
  tone?: "sage" | "ochre" | "terracotta" | "peacock" | "vellum";
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: Record<string, React.CSSProperties> = {
    sage: {
      backgroundColor: "var(--nvu-sage-soft)",
      color: "var(--nvu-sage-text)",
      borderColor: "var(--nvu-sage)",
    },
    ochre: {
      backgroundColor: "var(--nvu-ochre-soft)",
      color: "var(--nvu-ochre-text)",
      borderColor: "var(--nvu-ochre)",
    },
    terracotta: {
      backgroundColor: "var(--nvu-terracotta-soft)",
      color: "var(--nvu-terracotta-text)",
      borderColor: "var(--nvu-terracotta)",
    },
    peacock: {
      backgroundColor: "var(--nvu-peacock-soft)",
      color: "var(--nvu-peacock-text)",
      borderColor: "var(--nvu-peacock)",
    },
    vellum: {
      backgroundColor: "var(--nvu-bg-surface)",
      color: "var(--nvu-ink-secondary)",
      borderColor: "var(--nvu-rule-strong)",
    },
  };

  return (
    <span
      style={{
        ...toneStyle[tone],
        borderRadius: "var(--nvu-radius-pill)",
      }}
      className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium tracking-[0.04em] ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Curved Belle Époque Tab Bar (accessible role="tablist").
 */
export interface NvuTabOption<T extends string> {
  value: T;
  label: string;
}

export function NvuTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = "",
}: {
  options: Array<NvuTabOption<T>>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--nvu-bg-surface)",
        borderColor: "var(--nvu-rule)",
        borderRadius: "var(--nvu-radius-pill)",
      }}
      className={`inline-flex flex-wrap items-center gap-1 border p-1 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={
              active
                ? {
                    backgroundColor: "var(--nvu-sage-fill)",
                    color: "var(--nvu-on-sage)",
                    borderRadius: "var(--nvu-radius-pill)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--nvu-ink-secondary)",
                    borderRadius: "var(--nvu-radius-pill)",
                  }
            }
            className="nvu-transition cursor-pointer px-3 py-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nvu-ochre)]"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Botanical Brass-and-Sage Toggle Switch (role="switch").
 */
export function NvuToggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  const id = React.useId();
  return (
    <div className="flex min-w-0 items-start justify-between gap-4">
      <div className="min-w-0">
        <label
          htmlFor={id}
          className="block cursor-pointer text-sm font-medium text-[var(--nvu-ink)]"
        >
          {label}
        </label>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--nvu-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--nvu-sage-fill)" : "var(--nvu-bg-recessed)",
          borderColor: checked ? "var(--nvu-sage-fill)" : "var(--nvu-rule-strong)",
        }}
        className="nvu-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nvu-ochre)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--nvu-on-sage)" : "var(--nvu-bg-elevated)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="nvu-transition block h-4 w-4 rounded-full shadow-xs"
        />
      </button>
    </div>
  );
}

/* ==========================================================================
 * Interactive Bilingual Primitives Lab (Default Export)
 * ========================================================================== */

const PIGMENT_SWATCHES = [
  {
    name: { zh: "暖象牙羊皮纸", en: "Ivory Parchment" },
    token: "--nvu-bg",
    hex: "#F7F1E3 / #161A17",
    bgVar: "var(--nvu-bg)",
  },
  {
    name: { zh: "陈年牛皮纸", en: "Aged Vellum" },
    token: "--nvu-bg-surface",
    hex: "#EDE3CC / #202721",
    bgVar: "var(--nvu-bg-surface)",
  },
  {
    name: { zh: "鼠尾草绿", en: "Botanical Sage" },
    token: "--nvu-sage",
    hex: "#4A6B53 / #7AA887",
    bgVar: "var(--nvu-sage)",
  },
  {
    name: { zh: "古赭金叶", en: "Antique Ochre" },
    token: "--nvu-ochre",
    hex: "#B88B32 / #D4A94E",
    bgVar: "var(--nvu-ochre)",
  },
  {
    name: { zh: "威尼斯赤陶", en: "Venetian Terracotta" },
    token: "--nvu-terracotta",
    hex: "#A64636 / #E07D6A",
    bgVar: "var(--nvu-terracotta)",
  },
  {
    name: { zh: "孔雀铜绿", en: "Peacock Verdigris" },
    token: "--nvu-peacock",
    hex: "#355D63 / #6CA8AE",
    bgVar: "var(--nvu-peacock)",
  },
];

export function ArtNouveauPrimitivesDemo({ locale = "zh" }: { locale?: NvuLocale }) {
  const isZh = locale === "zh";
  const [frameVariant, setFrameVariant] = React.useState<"arch" | "cartouche" | "conservatory">(
    "arch"
  );
  const [activeMotif, setActiveMotif] = React.useState<NvuLithoMotif>("iris-dawn");
  const [goldShimmer, setGoldShimmer] = React.useState(true);
  const [cornersOn, setCornersOn] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [bloomOpen, setBloomOpen] = React.useState(true);
  const [bloomRun, setBloomRun] = React.useState(0);

  const motionTracks = [
    {
      id: "fast",
      code: "--nvu-dur-fast",
      label: isZh ? "叶脉轻触悬停" : "Tendril Hover Glide",
      spec: `${180 * slowFactor}ms · cubic-bezier(0.22, 1, 0.36, 1)`,
      durationMs: 180 * slowFactor,
      accent: "var(--nvu-sage)",
    },
    {
      id: "base",
      code: "--nvu-dur-base",
      label: isZh ? "拱门徽章切换" : "Medallion & Arch Glide",
      spec: `${320 * slowFactor}ms · cubic-bezier(0.22, 1, 0.36, 1)`,
      durationMs: 320 * slowFactor,
      accent: "var(--nvu-ochre)",
    },
    {
      id: "bloom",
      code: "--nvu-dur-bloom",
      label: isZh ? "石版纸墨韵舒展" : "Lithograph Bloom Reveal",
      spec: `${520 * slowFactor}ms · cubic-bezier(0.22, 1, 0.36, 1)`,
      durationMs: 520 * slowFactor,
      accent: "var(--nvu-terracotta)",
    },
  ];

  return (
    <div className="nvu-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Masthead */}
        <header className="mb-10">
          <NvuWhiplashFrame
            variant={frameVariant}
            accent="ochre"
            eyebrow={
              isZh
                ? "ATELIER FLORÉAL · 花韵版画馆 · 原语标本室"
                : "ATELIER FLORÉAL · PARIS 1898 · PRIMITIVES SPECIMEN"
            }
            footerNote={
              isZh
                ? "TN-BRAND-058 · 鞭梢有机曲线 × 美好年代石版画"
                : "TN-BRAND-058 · WHIPLASH BOTANICAL CURVES × BELLE ÉPOQUE LITHOGRAPHY"
            }
            showCorners={cornersOn}
          >
            <div className="flex flex-col items-center text-center">
              <NvuBotanicalEmblem className="mb-3 h-12 w-12 text-[var(--nvu-ink)]" />
              <h1 className="nvu-display text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.04] font-semibold text-[var(--nvu-ink)]">
                {isZh ? "新艺术藤蔓与羊皮纸原语库" : "Organic Whiplash & Parchment Primitives"}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--nvu-ink-secondary)]">
                {isZh
                  ? "以巴黎铁艺拱门与穆夏石版画的 S 形鞭梢曲线为骨，以暖象牙羊皮纸、鼠尾草绿、古赭金与威尼斯赤陶为墨，构建明暗双模式 WCAG AA 级有机组件体系。"
                  : "Rooted in Parisian botanical ironwork and Belle Époque stone lithography — pairing flowing whiplash SVG arches with AA-calibrated mineral pigments across Ivory Parchment and Midnight Botanical modes."}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <NvuTabs
                  ariaLabel={isZh ? "拱框形态" : "Frame architecture"}
                  value={frameVariant}
                  onChange={setFrameVariant}
                  options={[
                    { value: "arch", label: isZh ? "鸢尾拱门" : "Iris Arch" },
                    { value: "conservatory", label: isZh ? "温室穹顶" : "Conservatory" },
                    { value: "cartouche", label: isZh ? "雕花铭牌" : "Cartouche" },
                  ]}
                />
              </div>
            </div>
          </NvuWhiplashFrame>
        </header>

        {/* SECTION 01: Organic Whiplash Arch & Lithograph Specimen */}
        <section className="mb-12">
          <NvuWhiplashDivider
            label={isZh ? "01 · 鞭梢拱框与石版画样本" : "01 · WHIPLASH ARCH & LITHO SPECIMENS"}
            className="mb-6"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <NvuLithoSpecimen
                motif={activeMotif}
                frameStyle={
                  frameVariant === "conservatory"
                    ? "guimard-arch"
                    : frameVariant === "cartouche"
                      ? "secession-vine"
                      : "mucha-halo"
                }
                layers={{
                  keyline: true,
                  sage: true,
                  ochre: true,
                  terracotta: true,
                  goldLeaf: goldShimmer,
                }}
                editionCode="ATELIER FLORÉAL · NO. 58"
              />
            </div>

            <div className="min-w-0 lg:col-span-7">
              <NvuWhiplashFrame
                variant="cartouche"
                accent="sage"
                showCorners={cornersOn}
                className="h-full"
              >
                <div className="space-y-5">
                  <div>
                    <NvuBadge tone="sage">
                      <NvuIcon icon={Flower2} size="xs" />
                      <span>{isZh ? "有机曲线法则" : "ORGANIC WHIPLASH DOCTRINE"}</span>
                    </NvuBadge>
                    <h2 className="nvu-display mt-2 text-2xl font-semibold text-[var(--nvu-ink)]">
                      {isZh
                        ? "自然生长的 S 形藤蔓，而非机械折线"
                        : "Living Botanical S-Curves, Never Rigid Stepped Corners"}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--nvu-ink-secondary)]">
                      {isZh
                        ? "切换不同植物石版母题与金箔微光开关，观察拱框顶冠、四角卷须与三色矿石油墨如何协同呼应。"
                        : "Cycle through four clean-room botanical lithograph plates and toggle corner tendrils or gold-leaf dust to inspect organic arch harmony."}
                    </p>
                  </div>

                  <div>
                    <div className="nvu-engraved mb-2 text-[10px] font-semibold text-[var(--nvu-ink-muted)]">
                      {isZh ? "选择植物石版母题" : "SELECT BOTANICAL MOTIF"}
                    </div>
                    <NvuTabs
                      ariaLabel={isZh ? "植物母题" : "Botanical motif"}
                      value={activeMotif}
                      onChange={setActiveMotif}
                      options={[
                        { value: "iris-dawn", label: isZh ? "晨曦鸢尾" : "Iris" },
                        { value: "lily-halo", label: isZh ? "金环百合" : "Lily" },
                        { value: "wisteria-arch", label: isZh ? "紫藤花廊" : "Wisteria" },
                        { value: "poppy-vine", label: isZh ? "秋藤虞美人" : "Poppy" },
                      ]}
                    />
                  </div>

                  <div
                    style={{ borderColor: "var(--nvu-rule-faint)" }}
                    className="space-y-3 border-t pt-4"
                  >
                    <NvuToggle
                      checked={goldShimmer}
                      onChange={setGoldShimmer}
                      label={isZh ? "古赭金箔光环层" : "Antique Ochre Gold-Leaf Halo"}
                      description={
                        isZh
                          ? "在石版印样顶部叠加细密虚线金环与星点微光。"
                          : "Applies delicate dashed ochre gilt rings and starlet accents to the plate."
                      }
                    />
                    <NvuToggle
                      checked={cornersOn}
                      onChange={setCornersOn}
                      label={isZh ? "四角鸢尾藤蔓卷饰" : "Four-Corner Iris Tendril Scrolls"}
                      description={
                        isZh
                          ? "为拱框容器启用对称镜像手绘 SVG 藤蔓角花。"
                          : "Enables mirrored organic corner tendrils inside whiplash frames."
                      }
                    />
                  </div>
                </div>
              </NvuWhiplashFrame>
            </div>
          </div>
        </section>

        {/* SECTION 02: Mineral Pigment Swatches & Calligraphic Typography */}
        <section className="mb-12">
          <NvuWhiplashDivider
            label={
              isZh ? "02 · 矿石植物色谱与书法排印" : "02 · MINERAL PIGMENTS & SERIF TYPOGRAPHY"
            }
            className="mb-6"
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
              {PIGMENT_SWATCHES.map((sw) => (
                <div
                  key={sw.token}
                  style={{
                    borderColor: "var(--nvu-rule)",
                    backgroundColor: "var(--nvu-bg-elevated)",
                  }}
                  className="min-w-0 rounded-[14px] border p-3"
                >
                  <div
                    style={{
                      backgroundColor: sw.bgVar,
                      borderColor: "var(--nvu-rule)",
                    }}
                    className="mb-2.5 h-14 w-full rounded-[10px] border"
                  />
                  <div className="text-xs font-semibold text-[var(--nvu-ink)]">
                    {isZh ? sw.name.zh : sw.name.en}
                  </div>
                  <div className="nvu-mono mt-0.5 truncate text-[10px] text-[var(--nvu-ink-muted)]">
                    {sw.token}
                  </div>
                  <div className="nvu-mono text-[10px] text-[var(--nvu-ochre-text)]">{sw.hex}</div>
                </div>
              ))}
            </div>

            <div
              style={{
                borderColor: "var(--nvu-rule-strong)",
                backgroundColor: "var(--nvu-bg-elevated)",
              }}
              className="nvu-parchment min-w-0 space-y-4 rounded-[16px] border p-5 lg:col-span-5"
            >
              <div className="nvu-engraved text-[10px] font-semibold text-[var(--nvu-ochre-text)]">
                {isZh ? "雕版书法字阶标本" : "BELLE ÉPOQUE TYPE HIERARCHY"}
              </div>
              <div>
                <div className="nvu-display text-3xl leading-tight font-semibold italic text-[var(--nvu-ink)]">
                  Fleurs &amp; Lithographie
                </div>
                <div className="nvu-mono mt-0.5 text-[10px] text-[var(--nvu-ink-muted)]">
                  Cormorant Garamond Italic · Display Title
                </div>
              </div>
              <div style={{ borderColor: "var(--nvu-rule-faint)" }} className="border-t pt-3">
                <div className="nvu-engraved text-sm font-semibold text-[var(--nvu-sage-text)]">
                  EXPOSITION DE PRINTEMPS · MDCCCXCVIII
                </div>
                <div className="nvu-mono mt-0.5 text-[10px] text-[var(--nvu-ink-muted)]">
                  Cinzel Capitals · Archway Banners &amp; Seals
                </div>
              </div>
              <div style={{ borderColor: "var(--nvu-rule-faint)" }} className="border-t pt-3">
                <p className="text-xs leading-relaxed text-[var(--nvu-ink-secondary)]">
                  {isZh
                    ? "正文采用 Plus Jakarta Sans 与 Noto Sans SC 混排，兼顾长篇版画策展注记与移动端表单清晰度。"
                    : "Body copy pairs Plus Jakarta Sans with Noto Sans SC for crisp collector cataloging and bilingual exhibition notes."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: 7-State Controls & 1.45px Copperplate Icon Matrix */}
        <section className="mb-12">
          <NvuWhiplashDivider
            label={
              isZh ? "03 · 七态交互原语与 1.45PX 雕版图标" : "03 · 7-STATE CONTROLS & 1.45PX ICONS"
            }
            className="mb-6"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              style={{
                borderColor: "var(--nvu-rule)",
                backgroundColor: "var(--nvu-bg-surface)",
              }}
              className="min-w-0 space-y-4 rounded-[16px] border p-5 lg:col-span-6"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <NvuButton variant="sage">
                  <NvuIcon icon={Stamp} size="xs" />
                  <span>{isZh ? "压印校样" : "Pull Proof"}</span>
                </NvuButton>
                <NvuButton variant="ochre">
                  <NvuIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "烫金签章" : "Gild Edition"}</span>
                </NvuButton>
                <NvuButton variant="terracotta">
                  <span>{isZh ? "赤陶封蜡" : "Wax Seal"}</span>
                </NvuButton>
                <NvuButton variant="vellum" loading>
                  <span>{isZh ? "润湿棉纸中" : "Dampening..."}</span>
                </NvuButton>
                <NvuButton variant="vellum" disabled>
                  <span>{isZh ? "母版已封存" : "Archived"}</span>
                </NvuButton>
              </div>

              <div
                style={{ borderColor: "var(--nvu-rule-faint)" }}
                className="space-y-3 border-t pt-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <NvuLoader
                    size="sm"
                    label={
                      isZh ? "巴伐利亚石灰岩母版润湿中…" : "Dampening Bavarian limestone plate..."
                    }
                  />
                  <div className="flex flex-wrap gap-1.5">
                    <NvuBadge tone="sage">14 / 60</NvuBadge>
                    <NvuBadge tone="ochre">24K GILT</NvuBadge>
                    <NvuBadge tone="terracotta">PROOF</NvuBadge>
                  </div>
                </div>

                <NvuInput
                  label={
                    isZh ? "馆藏版次编码（错误态校验示例）" : "EDITION FOLIO CODE (ERROR STATE)"
                  }
                  value="FLR-??"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "版次编号须以 FLR- 开头并附带 4 位年份或序列号（如 FLR-1898）。"
                      : "Edition code must begin with FLR- followed by 4 digits (e.g. FLR-1898)."
                  }
                />
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--nvu-rule)",
                backgroundColor: "var(--nvu-bg-surface)",
              }}
              className="min-w-0 rounded-[16px] border p-5 lg:col-span-6"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="nvu-engraved text-[10px] font-semibold text-[var(--nvu-ink-muted)]">
                  {isZh ? "1.45PX 铜版植物细线图标矩阵" : "1.45PX COPPERPLATE ENGRAVED ICONS"}
                </span>
                <span className="nvu-mono text-[11px] text-[var(--nvu-ochre-text)]">
                  STROKE 1.45PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Flower2, label: "FLORA" },
                  { icon: Leaf, label: "VINE" },
                  { icon: Frame, label: "ARCH" },
                  { icon: Palette, label: "INK" },
                  { icon: Feather, label: "QUILL" },
                  { icon: ScrollText, label: "FOLIO" },
                  { icon: Stamp, label: "SEAL" },
                  { icon: Gem, label: "GILT" },
                  { icon: Layers, label: "PLATE" },
                  { icon: Compass, label: "CURVE" },
                  { icon: BookOpen, label: "SALON" },
                  { icon: Sun, label: "HALO" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--nvu-rule-faint)",
                      backgroundColor: "var(--nvu-bg-elevated)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[12px] border py-3"
                  >
                    <NvuIcon icon={item.icon} size="md" className="text-[var(--nvu-sage-text)]" />
                    <span className="nvu-mono text-[9px] text-[var(--nvu-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Unfurling Botanical Motion Lab */}
        <section>
          <NvuWhiplashDivider
            label={isZh ? "04 · 藤蔓舒展动效试验台" : "04 · UNFURLING BOTANICAL MOTION LAB"}
            className="mb-6"
          />

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[var(--nvu-ink-secondary)]">
              {isZh
                ? "有机减速曲线 (--nvu-ease-whiplash) 赋予拱框与墨色平滑舒展，拒绝生硬弹簧抖动。"
                : "Organic whiplash deceleration (--nvu-ease-whiplash) glides without elastic wobble or mechanical shock."}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <NvuButton
                size="sm"
                variant={slowFactor === 2 ? "ochre" : "vellum"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× NATURAL"}</span>
              </NvuButton>
              <NvuButton
                size="sm"
                variant="sage"
                onClick={() => {
                  setBloomOpen((v) => !v);
                  setBloomRun((r) => r + 1);
                }}
              >
                <NvuIcon icon={bloomOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "演示藤蔓舒展" : "Replay Unfurl"}</span>
              </NvuButton>
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--nvu-rule)",
              backgroundColor: "var(--nvu-bg-surface)",
            }}
            className="mb-6 divide-y rounded-[16px] border"
          >
            {motionTracks.map((track) => (
              <div
                key={`${track.id}-${bloomRun}`}
                style={{ borderColor: "var(--nvu-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="nvu-mono text-xs font-semibold text-[var(--nvu-ochre-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--nvu-ink)]">{track.label}</span>
                  </div>
                  <div className="nvu-mono mt-0.5 text-[11px] text-[var(--nvu-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--nvu-rule)",
                      backgroundColor: "var(--nvu-bg-elevated)",
                    }}
                    className="h-5 w-full overflow-hidden rounded-full border p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: bloomOpen ? "88%" : "14%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div
              style={{
                borderColor: "var(--nvu-rule)",
                borderTopColor: "var(--nvu-sage)",
                backgroundColor: "var(--nvu-bg-elevated)",
              }}
              className="min-w-0 rounded-[14px] border border-t-2 p-5"
            >
              <div className="nvu-engraved mb-2 text-[11px] font-semibold text-[var(--nvu-sage-text)]">
                {isZh ? "花韵法则 · DO" : "ATELIER CRAFT · DO"}
              </div>
              <p className="text-sm leading-relaxed text-[var(--nvu-ink-secondary)]">
                {isZh
                  ? "使用连续流动的 SVG 鞭梢拱门与植物角饰，在暖羊皮纸与深温室双模式下始终以 --nvu-sage-text / --nvu-ochre-text 保证 AA 对比度。"
                  : "Frame key exhibits with flowing whiplash SVG arches and corner tendrils, using calibrated --nvu-*-text tokens for >= 4.5:1 legibility in both modes."}
              </p>
            </div>
            <div
              style={{
                borderColor: "var(--nvu-rule)",
                borderTopColor: "var(--nvu-terracotta)",
                backgroundColor: "var(--nvu-bg-elevated)",
              }}
              className="min-w-0 rounded-[14px] border border-t-2 p-5"
            >
              <div className="nvu-engraved mb-2 text-[11px] font-semibold text-[var(--nvu-terracotta-text)]">
                {isZh ? "审美红线 · DON'T" : "ANTI-SLOP · DON'T"}
              </div>
              <p className="text-sm leading-relaxed text-[var(--nvu-ink-secondary)]">
                {isZh
                  ? "切勿混用装饰艺术（Art Deco）的 90° 阶梯直角与放射射线，切勿在浅羊皮纸上直接书写低对比亮金色小字，也不要引入荧光霓虹渐变。"
                  : "Never mix Art Deco straight stepped corners or sunburst rays, never set raw gold (#b88b32) body copy on ivory parchment, and ban neon glassmorphism."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ArtNouveauPrimitivesDemo;
